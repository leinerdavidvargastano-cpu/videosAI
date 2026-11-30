"""Video vertical "¿Cuándo cambiar insumos y repuestos?" para Eday Copy Digital.

Reutiliza el motor de videos/eday-copy-fotocopiadoras/render.py (fondo, textos, cámara, audio)
y define aquí sus propias escenas. Antes, genera la voz con voz.py.

Uso (desde la raíz del repositorio):
    python videos/eday-copy-insumos/voz.py      # solo si quieres regenerar la voz
    python videos/eday-copy-insumos/render.py
"""
import json
import math
import os
import sys

from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
import importlib.util  # noqa: E402

_spec = importlib.util.spec_from_file_location(
    "motor", os.path.join(HERE, "..", "eday-copy-fotocopiadoras", "render.py"))
r = importlib.util.module_from_spec(_spec)
sys.modules["motor"] = r
_spec.loader.exec_module(r)
from motor import (  # noqa: E402
    BG, CYAN, MAG, YEL, WHITE, GREY, RED, GREEN, F_BOLD, F_SEMI, F_BLACK, W, H,
    clamp, ease_out, ease_back, prog, paste, pop_text, slide_text, rounded, glow_rect, pill,
    check_item, text_img, copier_img, warn_icon, font,
)

VOZ_SPEED = 1.12
_c = [x / VOZ_SPEED for x in json.load(open(os.path.join(HERE, "voz_cortes.json")))["cortes"]]
_c[-1] += 2.0
SC = [(_c[i], _c[i + 1]) for i in range(8)]
DUR = SC[-1][1]
# Duraciones aproximadas (s): 5.6 | 5.0 | 12.0 | 2.6 | 12.0 | 3.8 | 12.3 | 18.3

MARCAS = ["RICOH", "HP", "EPSON", "TOSHIBA", "Y MÁS"]
PRODUCTOS = ["Tóner", "Tintas", "Repuestos", "Cuchillas", "Rodillos"]


# ---------- ilustraciones ----------
def toner_img(level):
    w, h = 560, 200
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 30, w - 1, h - 31), 40, fill=(34, 38, 52), outline=(90, 96, 116), width=5)
    d.rounded_rectangle((w - 70, 55, w - 20, h - 56), 14, fill=(60, 66, 86))
    col = GREEN if level > 0.5 else (YEL if level > 0.2 else RED)
    fw = int((w - 120) * level)
    if fw > 0:
        d.rounded_rectangle((30, 60, 30 + fw, h - 61), 18, fill=col)
    f = font(F_BLACK, 46)
    d.text(((w - 70) / 2, h / 2), f"{int(level * 100)}%", font=f, fill=WHITE, anchor="mm")
    return im


def drum_img(t):
    w, h = 640, 260
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # cilindro verde (tambor) con franjas que se mueven = rota
    d.rounded_rectangle((20, 40, w - 20, h - 40), 90, fill=(20, 120, 80), outline=(10, 70, 50), width=5)
    off = (t * 220) % 60
    for k in range(-1, 12):
        x = 60 + k * 60 + off
        if 40 < x < w - 60:
            d.line([(x, 52), (x - 20, h - 52)], fill=(40, 170, 110), width=6)
    d.ellipse((0, 40, 70, h - 40), fill=(10, 80, 56))
    # cuchilla de limpieza
    d.polygon([(40, 18), (w - 40, 18), (w - 40, 34), (40, 42)], fill=(200, 205, 214))
    d.line([(40, 42), (w - 40, 34)], fill=CYAN, width=4)
    return im


def rollers_img(t):
    w, h = 640, 360
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    # hoja que avanza
    px = -280 + ((t * 260) % 900)
    d.polygon([(px, 168), (px + 300, 168), (px + 300, 192), (px, 192)], fill=WHITE)
    for cx, cy in ((220, 110), (420, 110), (220, 250), (420, 250)):
        d.ellipse((cx - 70, cy - 70, cx + 70, cy + 70), fill=(40, 44, 56), outline=(110, 116, 132), width=6)
        ang = t * 6 * (1 if cy < 180 else -1)
        for k in range(3):
            a = ang + k * 2.094
            d.line([(cx, cy), (cx + math.cos(a) * 52, cy + math.sin(a) * 52)], fill=(150, 156, 170), width=6)
        d.ellipse((cx - 14, cy - 14, cx + 14, cy + 14), fill=YEL)
    return im


def counter(c, t, t0, cy, target=125430):
    p = ease_out(prog(t, t0, 1.6))
    if p <= 0:
        return
    n = int(target * p)
    s = f"{n:,}".replace(",", ".")
    paste(c, rounded(760, 160, 30, (10, 12, 18, 255), outline=YEL + (255,), width=5), W / 2, cy, scale=ease_back(prog(t, t0, 0.4)))
    paste(c, text_img(s, 96, YEL, fpath="/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf"), W / 2, cy + 4,
          scale=ease_back(prog(t, t0, 0.4)))


def tag(c, t, label, col, title, title_size=96):
    pill(c, t, 0.0, label, col, 260, w=440, h=100, size=48)
    pop_text(c, t, 0.2, title, title_size, WHITE, 420, max_w=1000)


# ---------- escenas (tiempos en segundos reales de cada escena) ----------
def s1(c, t):
    slide_text(c, t, 0.0, "¿Sabías que tu fotocopiadora", 64, WHITE, 470, fpath=F_BOLD, max_w=1000)
    pop_text(c, t, 0.5, "TE AVISA", 180, YEL, 640)
    slide_text(c, t, 1.2, "antes de dañarse?", 80, WHITE, 800, fpath=F_BOLD)
    slide_text(c, t, 3.4, "Casi nadie sabe leer las señales", 52, GREY, 940, fpath=F_SEMI)
    paste(c, copier_img(False), W / 2, 1450, scale=0.85 * ease_back(prog(t, 0.6, 0.5)))
    for i, (dx, dy, t0) in enumerate(((-330, -260, 1.6), (330, -300, 2.2), (0, -390, 2.8))):
        p = ease_back(prog(t, t0, 0.35))
        if p > 0:
            paste(c, warn_icon(130), W / 2 + dx, 1450 + dy + math.sin(t * 5 + i) * 10, scale=p)


def s2(c, t):
    slide_text(c, t, 0.0, "Te digo", 64, GREY, 470, fpath=F_BOLD)
    pop_text(c, t, 0.2, "CUÁNDO CAMBIAR", 96, CYAN, 610, max_w=1040)
    slide_text(c, t, 0.6, "cada insumo y cada repuesto", 60, WHITE, 740, fpath=F_BOLD)
    items = [("1", CYAN, "Tóner / tinta"), ("2", MAG, "Tambor + cuchilla"), ("3", YEL, "Rodillos")]
    for i, (n, col, lab) in enumerate(items):
        p = prog(t, 1.4 + i * 0.5, 0.4)
        if p <= 0:
            continue
        y = 960 + i * 190
        s, a = ease_back(p), clamp(p * 3)
        paste(c, rounded(880, 160, 36, (26, 30, 44, 255), outline=col + (255,), width=4), W / 2, y, scale=s, alpha=a)
        paste(c, text_img(n, 100, col), 230, y, scale=s, alpha=a)
        paste(c, text_img(lab, 60, WHITE, fpath=F_BOLD), 610, y + 4, scale=s, alpha=a)
    slide_text(c, t, 3.4, "para que no se pare en el peor momento", 46, GREY, 1560, fpath=F_SEMI)


def s3(c, t):
    tag(c, t, "INSUMO 1", CYAN, "TÓNER Y TINTA")
    lvl = 1.0 - 0.92 * ease_out(prog(t, 1.0, 4.0))
    a = ease_out(prog(t, 0.4, 0.5))
    paste(c, toner_img(lvl), W / 2, 680, alpha=a)
    if lvl < 0.2 and int(t * 4) % 2 == 0:
        paste(c, text_img("¡TÓNER BAJO!", 50, RED), W / 2, 830)
    check_item(c, t, 2.6, "Cuando la máquina te avise", 1010)
    check_item(c, t, 4.6, "Cuando las copias salgan claras", 1170)
    check_item(c, t, 7.0, "Ten siempre uno de repuesto", 1330, color=YEL, mark="+")
    slide_text(c, t, 8.8, "Quedarte sin tóner a mitad de un trabajo sale caro", 50, YEL, 1540, fpath=F_BOLD, max_w=900)


def s4(c, t):
    slide_text(c, t, 0.0, "Pero el tóner", 80, WHITE, 640, fpath=F_BOLD)
    pop_text(c, t, 0.4, "NO ES LO QUE", 110, MAG, 800, max_w=1020)
    pop_text(c, t, 0.7, "MÁS SE GASTA", 120, MAG, 940, max_w=1020)
    slide_text(c, t, 1.3, "en silencio…", 76, YEL, 1120, fpath=F_BOLD)


def s5(c, t):
    tag(c, t, "REPUESTO 2", MAG, "TAMBOR + CUCHILLA", title_size=88)
    paste(c, drum_img(t), W / 2, 680, alpha=ease_out(prog(t, 0.4, 0.5)))
    slide_text(c, t, 1.4, "Cuchilla de limpieza", 40, CYAN, 530, cx=W / 2, fpath=F_BOLD)
    # "dura lo que varios tóneres"
    slide_text(c, t, 2.4, "Dura lo que varios tóneres", 56, WHITE, 900, fpath=F_BOLD)
    for i in range(4):
        p = ease_back(prog(t, 3.0 + i * 0.25, 0.3))
        if p > 0:
            paste(c, rounded(150, 60, 18, (34, 38, 52, 255), outline=CYAN + (255,), width=4), W / 2 - 255 + i * 170, 1000, scale=p)
            paste(c, text_img("TÓNER", 28, CYAN), W / 2 - 255 + i * 170, 1002, scale=p)
    slide_text(c, t, 4.6, "y la cuchilla se cambia con él", 46, GREY, 1090, fpath=F_SEMI)
    slide_text(c, t, 6.6, "LAS SEÑALES:", 52, YEL, 1200, fpath=F_BLACK)
    check_item(c, t, 7.2, "Fondo gris en las copias", 1330, color=YEL, mark="!")
    check_item(c, t, 8.2, "Rayas finas", 1490, color=YEL, mark="!")
    check_item(c, t, 9.1, "Una mancha que se repite", 1650, color=YEL, mark="!")


def s6(c, t):
    slide_text(c, t, 0.0, "Y hay unas piezas", 76, WHITE, 640, fpath=F_BOLD)
    pop_text(c, t, 0.5, "PEQUEÑITAS", 140, YEL, 800, max_w=1020)
    slide_text(c, t, 1.4, "que causan muchos de los atascos…", 60, WHITE, 960, fpath=F_BOLD, max_w=900)
    p = ease_back(prog(t, 1.8, 0.4))
    if p > 0:
        paste(c, warn_icon(220), W / 2, 1300, scale=p * (1 + 0.06 * math.sin(t * 12)))


def s7(c, t):
    tag(c, t, "REPUESTO 3", YEL, "RODILLOS")
    paste(c, rollers_img(t), W / 2, 700, scale=0.9, alpha=ease_out(prog(t, 0.4, 0.5)))
    slide_text(c, t, 1.4, "Con el uso se ponen lisos y dejan de agarrar el papel", 46, GREY, 930, fpath=F_SEMI, max_w=900)
    check_item(c, t, 3.6, "Toma dos hojas", 1080, color=RED, mark="!")
    check_item(c, t, 4.4, "No toma ninguna", 1230, color=RED, mark="!")
    check_item(c, t, 5.2, "La mete torcida", 1380, color=RED, mark="!")
    slide_text(c, t, 7.4, "Revisa el CONTADOR DE COPIAS", 52, WHITE, 1530, fpath=F_BLACK)
    counter(c, t, 7.8, 1680)


def s8(c, t):
    p = ease_back(prog(t, 0.0, 0.5))
    if p > 0:
        paste(c, glow_rect(900, 240, 50, CYAN, 50), W / 2, 330, scale=p, alpha=0.55)
        paste(c, rounded(900, 240, 50, (16, 20, 32, 255), outline=CYAN + (255,), width=6), W / 2, 330, scale=p)
        paste(c, text_img("EDAY", 110, WHITE), W / 2, 280, scale=p)
        paste(c, text_img("COPY DIGITAL", 64, CYAN), W / 2, 385, scale=p)
    # +6 años (contador)
    pa = prog(t, 1.0, 1.4)
    if pa > 0:
        n = int(round(6 * ease_out(pa)))
        paste(c, text_img(f"+{n}", 200, YEL), W / 2 - 180, 600, scale=ease_back(prog(t, 1.0, 0.4)))
        paste(c, text_img("AÑOS", 84, WHITE), W / 2 + 160, 570, scale=ease_back(prog(t, 1.2, 0.4)))
        paste(c, text_img("prestando servicio", 40, GREY, fpath=F_SEMI), W / 2 + 160, 650, scale=ease_back(prog(t, 1.4, 0.4)))
    slide_text(c, t, 4.4, "DISTRIBUIDORES DE", 48, GREY, 790, fpath=F_BOLD)
    cols = (CYAN, MAG, YEL, WHITE, GREEN)
    pos = [(W / 2 - 260, 900), (W / 2, 900), (W / 2 + 260, 900), (W / 2 - 140, 1010), (W / 2 + 140, 1010)]
    for i, (m, (x, y)) in enumerate(zip(MARCAS, pos)):
        pp = prog(t, 5.0 + i * 0.4, 0.35)
        if pp > 0:
            paste(c, rounded(240, 90, 24, (26, 30, 44, 255), outline=cols[i] + (255,), width=4), x, y, scale=ease_back(pp))
            paste(c, text_img(m, 40 if len(m) < 7 else 34, WHITE), x, y + 3, scale=ease_back(pp))
    slide_text(c, t, 8.4, "Tenemos para tu máquina:", 48, GREY, 1130, fpath=F_BOLD)
    for i, prod in enumerate(PRODUCTOS):
        pp = prog(t, 8.9 + i * 0.45, 0.35)
        if pp > 0:
            x = W / 2 + (i - 1) * 290 if i < 3 else W / 2 + (i - 3.5) * 290
            y = 1230 if i < 3 else 1330
            paste(c, rounded(270, 80, 40, cols[i] + (255,)), x, y, scale=ease_back(pp))
            paste(c, text_img(prod, 38, BG), x, y + 3, scale=ease_back(pp))
    pill(c, t, 13.2, "CONTÁCTANOS POR WHATSAPP", GREEN, 1510, w=960, h=150, size=52)
    slide_text(c, t, 13.8, "Enlace en el perfil", 48, WHITE, 1640, fpath=F_SEMI)


# Golpes de zoom y sacudidas (tiempos absolutos)
PUNCH = [(SC[0][0] + 0.5, 0.10), (SC[1][0] + 0.2, 0.05), (SC[3][0] + 0.4, 0.08), (SC[3][0] + 0.7, 0.06),
         (SC[5][0] + 0.5, 0.09), (SC[7][0] + 1.0, 0.07)]


def camera(frame, t):
    z, sx, sy = 1.0, 0, 0
    for t0, k in PUNCH:
        if t0 <= t < t0 + 0.5:
            z += k * (1 - ease_out((t - t0) / 0.5))
    for a, _ in SC[1:]:
        if a <= t < a + 0.3:
            z += 0.12 * (1 - ease_out((t - a) / 0.3))
    if t < 0.8:
        sx, sy = math.sin(t * 55) * 10 * (1 - t / 0.8), math.cos(t * 47) * 10 * (1 - t / 0.8)
    if z == 1.0 and sx == 0 and sy == 0:
        return frame
    if sx or sy:
        z = max(z, 1.03)
    cw, ch = W / z, H / z
    x0 = clamp((W - cw) / 2 + sx, 0, W - cw)
    y0 = clamp((H - ch) / 2 + sy, 0, H - ch)
    return frame.resize((W, H), Image.BILINEAR, box=(x0, y0, x0 + cw, y0 + ch))


def at(i, dt):
    return SC[i][0] + dt


SFX = [
    (at(0, 0.0), "impact/impact_1.wav", 1.0), (at(0, 0.5), "impact/impact_2.wav", 0.6),
    (at(0, 1.6), "pop/pop_1.wav", 0.8), (at(0, 2.2), "pop/pop_2.wav", 0.8), (at(0, 2.8), "glitch/glitch_1.wav", 0.6),
    (at(1, 0.0), "whoosh/swipe_1.wav", 0.8), (at(1, 1.4), "pop/pop_1.wav", 0.8), (at(1, 1.9), "pop/pop_2.wav", 0.8), (at(1, 2.4), "pop/pop_3.wav", 0.8),
    (at(2, 0.0), "whoosh/swipe_2.wav", 0.8), (at(2, 1.0), "riser/riser_2.wav", 0.35), (at(2, 2.6), "ui/click_1.wav", 0.9),
    (at(2, 4.6), "ui/click_2.wav", 0.9), (at(2, 7.0), "ui/click_3.wav", 0.9),
    (at(3, 0.0), "whoosh/swipe_3.wav", 0.8), (at(3, 0.0), "riser/riser_1.wav", 0.5), (at(3, 0.4), "impact/impact_3.wav", 0.6),
    (at(4, 0.0), "impact/subdrop_1.wav", 0.6), (at(4, 3.0), "pop/pop_1.wav", 0.7), (at(4, 3.5), "pop/pop_2.wav", 0.7),
    (at(4, 7.2), "ui/click_1.wav", 0.9), (at(4, 8.2), "ui/click_2.wav", 0.9), (at(4, 9.1), "ui/click_3.wav", 0.9),
    (at(5, 0.0), "whoosh/swipe_1.wav", 0.8), (at(5, 0.5), "impact/impact_1.wav", 0.9), (at(5, 1.8), "glitch/glitch_2.wav", 0.6),
    (at(6, 0.0), "whoosh/swipe_2.wav", 0.8), (at(6, 3.6), "ui/click_1.wav", 0.9), (at(6, 4.4), "ui/click_2.wav", 0.9),
    (at(6, 5.2), "ui/click_3.wav", 0.9), (at(6, 7.8), "ui/typing_1.wav", 0.6),
    (at(7, 0.0), "whoosh/whoosh_2.wav", 0.7), (at(7, 0.3), "impact/subdrop_2.wav", 0.7), (at(7, 1.0), "impact/impact_2.wav", 0.6),
    (at(7, 5.0), "pop/pop_1.wav", 0.7), (at(7, 5.4), "pop/pop_2.wav", 0.7), (at(7, 5.8), "pop/pop_3.wav", 0.7),
    (at(7, 6.2), "pop/pop_1.wav", 0.7), (at(7, 6.6), "pop/pop_2.wav", 0.7), (at(7, 13.2), "ui/notify_1.wav", 0.8),
]

# Conecta las escenas al motor del primer video
r.SC = r.ORIG_SC = SC
r.DUR = DUR
r.SCENES = [s1, s2, s3, s4, s5, s6, s7, s8]
r.camera = camera
r.SFX = SFX
r.VOZ = os.path.join(HERE, "voz.wav")
r.VOZ_SPEED = VOZ_SPEED
r.OUT = os.path.join(HERE, "eday-copy-insumos.mp4")

if __name__ == "__main__":
    r.main()
