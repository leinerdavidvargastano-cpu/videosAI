"""Genera el video vertical "3 fallas de tu fotocopiadora" para Eday Copy Digital.

Uso (desde la raíz del repositorio):
    python videos/eday-copy-fotocopiadoras/render.py

Necesita Pillow, NumPy y FFmpeg. Los sonidos salen de sonidos/ (pack Earshot, CC0/uso comercial).
"""
import math
import os
import subprocess
import tempfile
import wave
from functools import lru_cache

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
SND = os.path.join(ROOT, "sonidos")
OUT = os.path.join(HERE, "eday-copy-fotocopiadoras.mp4")

W, H, FPS = 1080, 1920, 30

# Marca: colores del tóner (CMYK)
BG = (12, 14, 22)
CYAN = (0, 190, 240)
MAG = (236, 0, 140)
YEL = (255, 222, 0)
WHITE = (245, 247, 250)
GREY = (150, 158, 172)
RED = (255, 64, 64)
GREEN = (40, 220, 120)

MARCA = "EDAY COPY DIGITAL"
SERVICIOS = [
    "Venta de fotocopiadoras",
    "Tóner y repuestos",
    "Mantenimiento y reparación",
]
CTA = "ESCRÍBENOS POR WHATSAPP"
CTA_SUB = "Enlace en el perfil"

FONT_DIR = "/usr/share/fonts/opentype/inter"
F_BLACK = os.path.join(FONT_DIR, "Inter-ExtraBold.otf")
F_BOLD = os.path.join(FONT_DIR, "Inter-Bold.otf")
F_SEMI = os.path.join(FONT_DIR, "Inter-SemiBold.otf")
for f in (F_BLACK, F_BOLD, F_SEMI):
    if not os.path.exists(f):  # respaldo en otros sistemas
        F_BLACK = F_BOLD = F_SEMI = "DejaVuSans-Bold.ttf"
        break

# Línea de tiempo de diseño (s): las animaciones de cada escena están escritas para estas duraciones
ORIG_SC = [(0, 3), (3, 7), (7, 15), (15, 18), (18, 27), (27, 30), (30, 39), (39, 50)]

# Voz en off (Higgsfield, Seed Audio, voz "Juan"). Cortes = inicio de cada pieza dentro de voz.wav,
# ubicados por las pausas del audio. La voz se acelera con VOZ_SPEED y las escenas se estiran para seguirla.
VOZ = os.path.join(HERE, "voz.wav")
VOZ_SPEED = 1.15
VOZ_CORTES = [0, 4.95, 10.34, 23.1, 27.3, 42.95, 46.5, 62.35, 77.0]
# Si existe voz_cortes.json (lo crea voz_elevenlabs.py, un audio por escena), se usan sus cortes exactos.
_json = os.path.join(HERE, "voz_cortes.json")
if os.path.exists(_json):
    import json

    VOZ_CORTES = json.load(open(_json))["cortes"]
    VOZ_SPEED = 1.12
COLA = 2.0  # segundos extra al final para la llamada a la acción
_c = [x / VOZ_SPEED for x in VOZ_CORTES]
_c[-1] += COLA
SC = [(_c[i], _c[i + 1]) for i in range(8)]
DUR = SC[-1][1]


def remap(t_old):
    """Pasa un tiempo de la línea de diseño a la línea final (sincronizada con la voz)."""
    for (oa, ob), (a, b) in zip(ORIG_SC, SC):
        if oa <= t_old < ob:
            return a + (t_old - oa) * (b - a) / (ob - oa)
    return t_old


# ---------- utilidades ----------
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def ease_out(x):
    x = clamp(x)
    return 1 - (1 - x) ** 3


def ease_back(x):
    x = clamp(x)
    c1, c3 = 1.70158, 2.70158
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2


def prog(t, t0, d=0.35):
    return clamp((t - t0) / d)


@lru_cache(maxsize=None)
def font(path, size):
    return ImageFont.truetype(path, size)


@lru_cache(maxsize=None)
def text_img(text, size, color, fpath=F_BLACK, max_w=940, stroke=0, stroke_color=(0, 0, 0), spacing=1.08):
    f = font(fpath, size)
    words, lines, cur = text.split(" "), [], ""
    for w_ in words:
        test = (cur + " " + w_).strip()
        if f.getlength(test) <= max_w or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = w_
    lines.append(cur)
    lh = int(size * spacing)
    widths = [int(f.getlength(l)) for l in lines]
    iw = max(widths) + stroke * 2 + 8
    ih = lh * len(lines) + stroke * 2 + int(size * 0.3)
    im = Image.new("RGBA", (iw, ih), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for i, l in enumerate(lines):
        x = (iw - widths[i]) // 2
        d.text((x, stroke + i * lh), l, font=f, fill=color, stroke_width=stroke, stroke_fill=stroke_color)
    return im


def paste(canvas, im, cx, cy, scale=1.0, alpha=1.0, rot=0.0):
    if alpha <= 0.01 or scale <= 0.01:
        return
    if scale != 1.0:
        im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.BILINEAR)
    if rot:
        im = im.rotate(rot, resample=Image.BILINEAR, expand=True)
    if alpha < 1.0:
        a = im.getchannel("A").point(lambda v: int(v * alpha))
        im = im.copy()
        im.putalpha(a)
    canvas.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))


def pop_text(canvas, t, t0, text, size, color, cy, cx=W / 2, **kw):
    p = prog(t, t0, 0.4)
    if p <= 0:
        return
    paste(canvas, text_img(text, size, color, **kw), cx, cy, scale=ease_back(p), alpha=clamp(p * 3))


def slide_text(canvas, t, t0, text, size, color, cy, cx=W / 2, dy=60, **kw):
    p = prog(t, t0, 0.45)
    if p <= 0:
        return
    paste(canvas, text_img(text, size, color, **kw), cx, cy + dy * (1 - ease_out(p)), alpha=ease_out(p))


@lru_cache(maxsize=None)
def rounded(w, h, r, fill, outline=None, width=0):
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ImageDraw.Draw(im).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=fill, outline=outline, width=width)
    return im


@lru_cache(maxsize=None)
def glow_rect(w, h, r, color, blur=30):
    pad = blur * 3
    im = Image.new("RGBA", (w + pad * 2, h + pad * 2), (0, 0, 0, 0))
    ImageDraw.Draw(im).rounded_rectangle((pad, pad, pad + w, pad + h), r, fill=color + (150,))
    return im.filter(ImageFilter.GaussianBlur(blur))


def pill(canvas, t, t0, text, color, cy, w=860, h=120, txt_color=BG, size=50, cx=W / 2):
    p = prog(t, t0, 0.4)
    if p <= 0:
        return
    s = ease_back(p)
    paste(canvas, glow_rect(w, h, h // 2, color), cx, cy, scale=s, alpha=0.6 * clamp(p * 2))
    paste(canvas, rounded(w, h, h // 2, color + (255,)), cx, cy, scale=s, alpha=clamp(p * 3))
    paste(canvas, text_img(text, size, txt_color, max_w=w - 60), cx, cy + 4, scale=s, alpha=clamp(p * 3))


def check_item(canvas, t, t0, text, cy, color=GREEN, mark="✓"):
    p = prog(t, t0, 0.4)
    if p <= 0:
        return
    x0 = 90 + 80 * (1 - ease_out(p))
    a = ease_out(p)
    card = rounded(900, 130, 28, (28, 32, 46, 255), outline=(60, 66, 86, 255), width=3)
    paste(canvas, card, x0 + 450, cy, alpha=a)
    circ = Image.new("RGBA", (84, 84), (0, 0, 0, 0))
    ImageDraw.Draw(circ).ellipse((0, 0, 83, 83), fill=color + (255,))
    paste(canvas, circ, x0 + 70, cy, scale=ease_back(prog(t, t0 + 0.15, 0.35)), alpha=a)
    paste(canvas, text_img(mark, 52, BG, fpath=F_BLACK), x0 + 70, cy + 2, scale=ease_back(prog(t, t0 + 0.15, 0.35)), alpha=a)
    ti = text_img(text, 44, WHITE, fpath=F_BOLD, max_w=730)
    paste(canvas, ti, x0 + 135 + ti.width / 2, cy + 2, alpha=a)


# ---------- fondo ----------
def make_bg():
    y = np.linspace(0, 1, H)[:, None]
    base = np.array(BG, dtype=np.float32)
    top = np.array((20, 26, 44), dtype=np.float32)
    arr = (top * (1 - y[..., None]) + base * y[..., None]).repeat(W, axis=1)
    return Image.fromarray(arr.astype(np.uint8), "RGB").convert("RGBA")


BG_IMG = None


@lru_cache(maxsize=None)
def blob(color, r):
    im = Image.new("RGBA", (r * 4, r * 4), (0, 0, 0, 0))
    ImageDraw.Draw(im).ellipse((r, r, r * 3, r * 3), fill=color + (70,))
    return im.filter(ImageFilter.GaussianBlur(r * 0.6))


def background(t):
    c = BG_IMG.copy()
    for i, col in enumerate((CYAN, MAG, YEL)):
        ang = t * 0.25 + i * 2.1
        cx = W / 2 + math.cos(ang) * 380
        cy = H / 2 + math.sin(ang * 1.3) * 700
        paste(c, blob(col, 220), cx, cy)
    # puntos de trama (halftone) sutiles
    return c


@lru_cache(maxsize=1)
def halftone():
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for yy in range(0, H, 48):
        for xx in range((yy // 48 % 2) * 24, W, 48):
            d.ellipse((xx - 2, yy - 2, xx + 2, yy + 2), fill=(255, 255, 255, 18))
    return im


# ---------- ilustraciones ----------
@lru_cache(maxsize=None)
def copier_img(jam=False):
    w, h = 620, 560
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # alimentador (ADF)
    d.rounded_rectangle((90, 20, 530, 95), 18, fill=(205, 210, 220), outline=(120, 126, 140), width=4)
    d.rectangle((150, 0, 470, 30), fill=(250, 250, 250))
    # cuerpo
    d.rounded_rectangle((40, 90, 580, 470), 30, fill=(230, 234, 240), outline=(120, 126, 140), width=5)
    # panel
    d.rounded_rectangle((400, 120, 550, 190), 12, fill=(30, 36, 52))
    d.rectangle((415, 135, 500, 175), fill=CYAN if not jam else RED)
    # bandejas
    for k in range(2):
        y0 = 300 + k * 80
        d.rounded_rectangle((80, y0, 540, y0 + 60), 12, fill=(200, 205, 214), outline=(140, 146, 160), width=3)
        d.rounded_rectangle((270, y0 + 22, 350, y0 + 36), 6, fill=(120, 126, 140))
    # bandeja de salida
    d.polygon([(40, 220), (-0, 250), (0, 262), (40, 240)], fill=(180, 186, 196))
    # base
    d.rounded_rectangle((60, 470, 560, 520), 10, fill=(70, 76, 92))
    for x in (90, 510):
        d.ellipse((x - 18, 512, x + 18, 548), fill=(40, 44, 56))
    # franja CMYK
    for i, col in enumerate((CYAN, MAG, YEL, (20, 20, 20))):
        d.rectangle((60 + i * 40, 230, 96 + i * 40, 244), fill=col)
    if jam:
        # hoja atascada arrugada saliendo por el costado
        d.polygon([(560, 250), (640 - 30, 225), (615, 280), (600, 300), (608, 340), (560, 330)], fill=WHITE, outline=(170, 170, 170))
        d.line([(575, 260), (598, 300), (580, 325)], fill=(170, 170, 170), width=3)
    return im


@lru_cache(maxsize=None)
def sheet_img():
    w, h = 520, 700
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w - 1, h - 1), 14, fill=(250, 250, 248))
    d.rounded_rectangle((50, 60, 330, 90), 8, fill=(40, 44, 56))
    for k in range(11):
        y = 140 + k * 44
        d.rounded_rectangle((50, y, 470 - (k % 3) * 60, y + 16), 6, fill=(190, 194, 204))
    return im


def warn_icon(size, color=YEL):
    im = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.polygon([(size / 2, 4), (size - 4, size - 8), (4, size - 8)], fill=color)
    f = font(F_BLACK, int(size * 0.55))
    d.text((size / 2, size * 0.62), "!", font=f, fill=BG, anchor="mm")
    return im


# ---------- escenas ----------
def s1_gancho(c, t):
    # ERROR parpadeando
    blink = 1.0 if int(t * 6) % 2 == 0 else 0.35
    paste(c, rounded(520, 130, 22, (60, 10, 14, 255), outline=RED + (255,), width=5), W / 2, 560, scale=ease_back(prog(t, 0.0, 0.3)), alpha=blink)
    paste(c, text_img("ERROR E-201", 64, RED, fpath=F_BLACK), W / 2, 562, scale=ease_back(prog(t, 0.0, 0.3)), alpha=blink)
    pop_text(c, t, 0.15, "¿TU FOTOCOPIADORA", 84, WHITE, 860, max_w=1020)
    pop_text(c, t, 0.45, "TE ODIA?", 170, YEL, 1010)
    slide_text(c, t, 1.4, "Spoiler: casi nunca es culpa de ella", 50, GREY, 1220, fpath=F_SEMI)
    paste(c, copier_img(True), W / 2, 1560, scale=0.75 * ease_back(prog(t, 0.8, 0.4)), rot=math.sin(t * 40) * 2 * clamp(1 - t))


def s2_intro(c, t):
    slide_text(c, t, 0.0, "Las", 70, GREY, 470, fpath=F_BOLD)
    pop_text(c, t, 0.15, "3 FALLAS", 170, CYAN, 620)
    pop_text(c, t, 0.35, "MÁS COMUNES", 96, WHITE, 770)
    slide_text(c, t, 0.7, "y cómo arreglarlas tú mismo, sin pagar un técnico", 52, GREY, 900, fpath=F_SEMI, max_w=860)
    labels = [("1", CYAN, "Atascos"), ("2", MAG, "Rayas negras"), ("3", YEL, "Copias claras")]
    for i, (n, col, lab) in enumerate(labels):
        t0 = 1.3 + i * 0.5
        p = prog(t, t0, 0.4)
        if p <= 0:
            continue
        y = 1130 + i * 190
        paste(c, rounded(880, 160, 36, (26, 30, 44, 255), outline=col + (255,), width=4), W / 2, y, scale=ease_back(p), alpha=clamp(p * 3))
        paste(c, text_img(n, 100, col), 230, y, scale=ease_back(p), alpha=clamp(p * 3))
        paste(c, text_img(lab, 64, WHITE, fpath=F_BOLD), 600, y + 4, scale=ease_back(p), alpha=clamp(p * 3))


def tag(c, t, n, col, title):
    pill(c, t, 0.0, f"FALLA {n}", col, 260, w=380, h=100, size=50)
    pop_text(c, t, 0.2, title, 96, WHITE, 420)


def s3_cuerpo1(c, t):
    tag(c, t, 1, CYAN, "ATASCO DE PAPEL")
    shake = math.sin(t * 30) * 4 * clamp(1.5 - t)
    paste(c, copier_img(True), W / 2 + shake, 780, scale=0.85 * ease_out(prog(t, 0.3, 0.5)), alpha=ease_out(prog(t, 0.3, 0.5)))
    slide_text(c, t, 1.2, "Culpable #1: papel húmedo o pegado", 54, YEL, 1110, fpath=F_BOLD)
    check_item(c, t, 2.4, "Airea la resma antes de cargarla", 1290)
    check_item(c, t, 3.8, "Guarda el papel en su empaque cerrado", 1450)
    check_item(c, t, 5.2, "Saca la hoja en el sentido en que avanza", 1610)
    slide_text(c, t, 6.4, "Nunca la jales hacia atrás", 50, RED, 1760, fpath=F_BOLD)


def s4_bucle1(c, t):
    slide_text(c, t, 0.0, "Pero hay una falla que", 72, WHITE, 640, fpath=F_BOLD)
    pop_text(c, t, 0.4, "ARRUINA", 140, MAG, 800)
    pop_text(c, t, 0.7, "TODAS TUS COPIAS", 96, MAG, 950, max_w=1020)
    slide_text(c, t, 1.4, "…y la causa es diminuta", 72, YEL, 1140, fpath=F_BOLD)
    # lupa
    p = ease_back(prog(t, 1.6, 0.5))
    if p > 0:
        im = Image.new("RGBA", (300, 300), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.ellipse((20, 20, 190, 190), outline=WHITE, width=16)
        d.line([(170, 170), (270, 270)], fill=WHITE, width=30)
        d.ellipse((95, 95, 115, 115), fill=YEL)
        paste(c, im, W / 2, 1450, scale=p, rot=math.sin(t * 3) * 8)


def s5_cuerpo2(c, t):
    tag(c, t, 2, MAG, "RAYAS NEGRAS")
    # hoja con raya que se limpia
    sh = sheet_img().copy()
    d = ImageDraw.Draw(sh)
    wipe = ease_out(prog(t, 5.8, 1.6))  # el paño limpia de arriba a abajo
    y_clean = int(wipe * 700)
    if y_clean < 700:
        d.rectangle((300, y_clean, 312, 699), fill=(25, 25, 25))
    a = ease_out(prog(t, 0.3, 0.5))
    cx, cy = 330, 870
    paste(c, sh, cx, cy, scale=0.8, alpha=a, rot=-3)
    if 5.6 < t < 7.6:
        cloth = rounded(170, 110, 26, CYAN + (255,))
        paste(c, cloth, cx + 10, cy - 280 + y_clean * 0.8, alpha=1.0)
    if t > 7.4:
        pop_text(c, t, 7.4, "✓ LIMPIA", 58, GREEN, cy + 330)
    # explicación a la derecha
    slide_text(c, t, 1.0, "Si usas el alimentador…", 46, GREY, 640, cx=790, fpath=F_SEMI, max_w=470)
    slide_text(c, t, 1.8, "la culpa es un cristal estrechito", 56, WHITE, 800, cx=790, fpath=F_BOLD, max_w=470)
    slide_text(c, t, 3.0, "Una gota de corrector o polvo ahí = una raya en TODAS las copias", 44, YEL, 1010, cx=790, fpath=F_SEMI, max_w=470)
    check_item(c, t, 4.3, "Paño de microfibra + alcohol isopropílico", 1440)
    check_item(c, t, 5.3, "Sin rociar directo sobre el cristal", 1600)


def s6_bucle2(c, t):
    slide_text(c, t, 0.0, "Y la tercera…", 80, WHITE, 700, fpath=F_BOLD)
    pop_text(c, t, 0.8, "SI LA IGNORAS,", 96, RED, 900, max_w=1020)
    pop_text(c, t, 1.2, "TE SALE CARA", 120, RED, 1050, max_w=1020)
    p = ease_back(prog(t, 1.6, 0.4))
    if p > 0:
        paste(c, warn_icon(260), W / 2, 1360, scale=p * (1 + 0.06 * math.sin(t * 12)))


def card(c, t, t0, cy, col, title, cause, fix, warn=False):
    p = prog(t, t0, 0.45)
    if p <= 0:
        return
    s, a = ease_back(p), clamp(p * 3)
    paste(c, rounded(920, 440, 40, (26, 30, 44, 255), outline=col + (255,), width=5), W / 2, cy, scale=s, alpha=a)
    paste(c, text_img(title, 64, col), W / 2, cy - 150, scale=s, alpha=a)
    paste(c, text_img(cause, 50, WHITE, fpath=F_BOLD, max_w=820), W / 2, cy - 50, scale=s, alpha=a)
    paste(c, text_img(fix, 42, GREY, fpath=F_SEMI, max_w=820), W / 2, cy + 90, scale=s, alpha=a)
    if warn:
        paste(c, warn_icon(100), W / 2 + 340, cy - 50, scale=s * (1 + 0.08 * math.sin(t * 10)), alpha=a)


def s7_cuerpo3(c, t):
    tag(c, t, 3, YEL, "COPIAS CLARAS O QUE SE BORRAN")
    card(c, t, 1.0, 900, CYAN, "SALEN CLARAS", "Tóner bajo", "Sácalo y agítalo suave de lado a lado")
    card(c, t, 3.6, 1400, RED, "SE BORRAN CON EL DEDO", "Falla el fusor", "No lo toques: está caliente. Es trabajo de técnico", warn=True)


def s8_cta(c, t):
    slide_text(c, t, 0.0, "Ahí entramos nosotros", 64, GREY, 330, fpath=F_BOLD)
    p = ease_back(prog(t, 0.4, 0.5))
    if p > 0:
        paste(c, glow_rect(900, 260, 50, CYAN, 50), W / 2, 560, scale=p, alpha=0.55)
        paste(c, rounded(900, 260, 50, (16, 20, 32, 255), outline=CYAN + (255,), width=6), W / 2, 560, scale=p)
        paste(c, text_img("EDAY", 120, WHITE), W / 2, 505, scale=p)
        paste(c, text_img("COPY DIGITAL", 70, CYAN), W / 2, 615, scale=p)
        for i, col in enumerate((CYAN, MAG, YEL, WHITE)):
            paste(c, rounded(60, 14, 7, col + (255,)), W / 2 - 105 + i * 70, 718, scale=p)
    cols = (CYAN, MAG, YEL)
    for i, s in enumerate(SERVICIOS):
        check_item(c, t, 1.6 + i * 0.7, s, 900 + i * 165, color=cols[i % 3])
    p = prog(t, 4.0, 0.45)
    if p > 0:
        pulse = 1 + 0.035 * math.sin((t - 4) * 6)
        pill(c, t, 4.0, CTA, GREEN, 1480, w=940, h=150, size=54)
        if t > 4.5:
            paste(c, rounded(940, 150, 75, GREEN + (255,)), W / 2, 1480, scale=pulse, alpha=0.0)
    slide_text(c, t, 4.6, CTA_SUB, 48, WHITE, 1610, fpath=F_SEMI)
    pop_text(c, t, 6.5, "Guarda este video para cuando lo necesites", 46, YEL, 1760, fpath=F_BOLD, max_w=900)


SCENES = [s1_gancho, s2_intro, s3_cuerpo1, s4_bucle1, s5_cuerpo2, s6_bucle2, s7_cuerpo3, s8_cta]

# Digital zoom (golpes de zoom) y sacudidas: (tiempo, intensidad)
PUNCH = [(remap(t), k) for t, k in [(0.45, 0.10), (3.15, 0.05), (15.0, 0.08), (16.4, 0.06), (27.8, 0.10), (28.2, 0.08), (39.0, 0.06)]]


def camera(frame, t):
    z, sx, sy = 1.0, 0, 0
    for t0, k in PUNCH:
        if t0 <= t < t0 + 0.5:
            z += k * (1 - ease_out((t - t0) / 0.5))
    # zoom through al entrar en cada escena
    for a, _ in SC[1:]:
        if a <= t < a + 0.3:
            z += 0.12 * (1 - ease_out((t - a) / 0.3))
    if t < 1.0:
        sx, sy = math.sin(t * 55) * 12 * (1 - t), math.cos(t * 47) * 12 * (1 - t)
    t_sh = remap(27.8)
    if t_sh <= t < t_sh + 0.8:
        k = 1 - (t - t_sh) / 0.8
        sx, sy = math.sin(t * 60) * 10 * k, math.cos(t * 50) * 10 * k
    if z == 1.0 and sx == 0 and sy == 0:
        return frame
    if sx or sy:
        z = max(z, 1.03)  # margen para que la sacudida no muestre bordes
    cw, ch = W / z, H / z
    x0 = clamp((W - cw) / 2 + sx, 0, W - cw)
    y0 = clamp((H - ch) / 2 + sy, 0, H - ch)
    return frame.resize((W, H), Image.BILINEAR, box=(x0, y0, x0 + cw, y0 + ch))


def overlays(c, t):
    # barra de progreso CMYK arriba (retención)
    p = t / DUR
    bw = int(W * p)
    if bw > 0:
        bar = Image.new("RGBA", (bw, 12))
        d = ImageDraw.Draw(bar)
        seg = W / 4
        for i, col in enumerate((CYAN, MAG, YEL, WHITE)):
            d.rectangle((int(i * seg), 0, int((i + 1) * seg), 12), fill=col + (255,))
        c.alpha_composite(bar, (0, 0))
    # marca pequeña abajo (no en la CTA)
    if t < SC[7][0]:
        paste(c, text_img(MARCA, 34, WHITE, fpath=F_BOLD), W / 2, H - 70, alpha=0.55)


def flash(c, t):
    for a, _ in SC[1:]:
        if a <= t < a + 0.12:
            k = 1 - (t - a) / 0.12
            c.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(110 * k))))


def render_frame(t):
    c = background(t)
    c.alpha_composite(halftone())
    for i, (a, b) in enumerate(SC):
        if a <= t < b:
            oa, ob = ORIG_SC[i]
            SCENES[i](c, (t - a) * (ob - oa) / (b - a))
            break
    flash(c, t)
    c = camera(c, t)
    overlays(c, t)
    return c.convert("RGB")


# ---------- audio ----------
SFX = [
    (0.0, "impact/impact_1.wav", 1.0), (0.05, "glitch/glitch_1.wav", 0.7), (0.45, "impact/impact_2.wav", 0.6),
    (3.0, "whoosh/swipe_1.wav", 0.8), (4.3, "pop/pop_1.wav", 0.8), (4.8, "pop/pop_2.wav", 0.8), (5.3, "pop/pop_3.wav", 0.8),
    (7.0, "whoosh/swipe_2.wav", 0.8), (9.4, "ui/click_1.wav", 0.9), (10.8, "ui/click_2.wav", 0.9), (12.2, "ui/click_3.wav", 0.9),
    (13.4, "glitch/glitch_2.wav", 0.5),
    (15.0, "whoosh/swipe_3.wav", 0.8), (15.2, "riser/riser_1.wav", 0.55), (16.4, "impact/impact_3.wav", 0.6),
    (18.0, "impact/subdrop_1.wav", 0.6), (22.3, "ui/click_1.wav", 0.9), (23.3, "ui/click_2.wav", 0.9),
    (23.8, "whoosh/whoosh_1.wav", 0.5), (25.4, "pop/pop_1.wav", 0.9),
    (27.0, "whoosh/swipe_1.wav", 0.8), (27.0, "riser/riser_2.wav", 0.5), (27.8, "impact/impact_1.wav", 0.9), (28.2, "impact/impact_2.wav", 0.7),
    (30.0, "whoosh/swipe_2.wav", 0.8), (31.0, "pop/pop_2.wav", 0.8), (33.6, "glitch/glitch_1.wav", 0.6), (33.7, "impact/impact_3.wav", 0.6),
    (39.0, "whoosh/whoosh_2.wav", 0.7), (39.4, "impact/subdrop_2.wav", 0.7), (40.6, "pop/pop_1.wav", 0.8), (41.3, "pop/pop_2.wav", 0.8),
    (42.0, "pop/pop_3.wav", 0.8), (43.0, "ui/notify_1.wav", 0.8), (45.5, "pop/pop_1.wav", 0.7),
]


def make_beat(path):
    sr = 48000
    n = int(sr * DUR)
    out = np.zeros(n, dtype=np.float32)
    bpm = 104
    beat = 60 / bpm
    rng = np.random.default_rng(7)
    kt = np.arange(int(sr * 0.25)) / sr
    kick = np.sin(2 * np.pi * (45 + 90 * np.exp(-kt * 30)) * kt) * np.exp(-kt * 9)
    ht = np.arange(int(sr * 0.05)) / sr
    hat = rng.standard_normal(len(ht)).astype(np.float32) * np.exp(-ht * 80)
    hat = np.diff(hat, prepend=0)
    # bajo suave (notas de la escala menor)
    notes = [55.0, 55.0, 65.41, 49.0]
    i = 0
    tt = 0.0
    while tt < DUR:
        s = int(tt * sr)
        quiet = SC[5][0] <= tt < SC[5][1] or SC[3][0] <= tt < SC[3][1]  # bucles abiertos: solo tensión
        if not quiet or i % 2 == 0:
            e = min(n, s + len(kick))
            out[s:e] += 0.55 * kick[: e - s]
        hs = int((tt + beat / 2) * sr)
        e = min(n, hs + len(hat))
        if hs < n:
            out[hs:e] += 0.12 * hat[: e - hs]
        if i % 4 == 0:
            f = notes[(i // 4) % 4]
            bl = int(beat * 4 * sr)
            bt = np.arange(bl) / sr
            bass = 0.10 * np.sin(2 * np.pi * f * bt) * np.minimum(1, bt * 20) * np.exp(-bt * 0.6)
            e = min(n, s + bl)
            out[s:e] += bass[: e - s].astype(np.float32)
        i += 1
        tt += beat
    # fade in/out
    fade = int(sr * 1.5)
    out[-fade:] *= np.linspace(1, 0, fade)
    out = np.clip(out * 0.6, -1, 1)
    pcm = (out * 32767).astype(np.int16)
    st = np.stack([pcm, pcm], axis=1)
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(st.tobytes())


def main():
    global BG_IMG
    BG_IMG = make_bg()
    tmp = tempfile.mkdtemp()
    silent = os.path.join(tmp, "video.mp4")
    beat = os.path.join(tmp, "beat.wav")

    nframes = int(DUR * FPS)
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
         "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", silent],
        stdin=subprocess.PIPE,
    )
    for f in range(nframes):
        ff.stdin.write(render_frame(f / FPS).tobytes())
        if f % 150 == 0:
            print(f"frame {f}/{nframes}", flush=True)
    ff.stdin.close()
    ff.wait()

    make_beat(beat)
    cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", silent, "-i", beat, "-i", VOZ]
    for _, fn, _ in SFX:
        cmd += ["-i", os.path.join(SND, fn)]
    parts = [
        "[1:a]volume=0.35[b]",
        f"[2:a]aresample=48000,aformat=channel_layouts=stereo,atempo={VOZ_SPEED},"
        "highpass=f=80,acompressor=threshold=0.1:ratio=3:attack=5:release=80,volume=1.6[v]",
    ]
    labels = ["[b]", "[v]"]
    for k, (t0, _, vol) in enumerate(SFX):
        ms = int(remap(t0) * 1000)
        parts.append(f"[{k + 3}:a]aresample=48000,aformat=channel_layouts=stereo,adelay={ms}|{ms},volume={vol * 0.6:.2f}[s{k}]")
        labels.append(f"[s{k}]")
    parts.append("".join(labels) + f"amix=inputs={len(labels)}:normalize=0:duration=first,alimiter=limit=0.9[a]")
    cmd += ["-filter_complex", ";".join(parts), "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
            "-t", str(DUR), "-movflags", "+faststart", OUT]
    subprocess.run(cmd, check=True)
    print("Listo:", OUT)


if __name__ == "__main__":
    main()
