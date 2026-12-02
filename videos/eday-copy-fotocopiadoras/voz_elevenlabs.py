"""Genera la voz en off con ElevenLabs: un audio por escena, unidos en voz.wav, y voz_cortes.json.

Uso (desde la raíz del repositorio):
    ELEVENLABS_API_KEY=sk_... python videos/eday-copy-fotocopiadoras/voz_elevenlabs.py
Luego:
    python videos/eday-copy-fotocopiadoras/render.py
"""
import json
import os
import subprocess
import tempfile
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
VOICE_ID = os.environ.get("VOICE_ID", "nPczCjzI2devNBz1zQrb")  # "Brian" (voz prediseñada de ElevenLabs)
MODEL = "eleven_multilingual_v2"
SPEED = 1.08
PAUSA = 0.25  # silencio entre escenas (s)

ESCENAS = [
    "¿Tu fotocopiadora te odia? Spoiler: casi nunca es culpa de ella.",
    "Te muestro las tres fallas más comunes y cómo arreglarlas tú mismo, sin pagar un técnico.",
    "Falla uno: el atasco de papel. Casi siempre es el papel: húmedo o pegado. Airea la resma antes de cargarla, "
    "guárdala cerrada y, si se atasca, saca la hoja en el sentido en que avanza, nunca hacia atrás.",
    "Pero hay una falla que arruina todas tus copias… y la causa es diminuta.",
    "Falla dos: una raya negra en cada copia. Si usas el alimentador automático, la culpa suele ser un cristal "
    "estrechito al lado del cristal grande. Una gota de corrector o polvo ahí raya todas las hojas. "
    "Límpialo con un paño de microfibra y alcohol isopropílico, sin rociar directo.",
    "Y la tercera… si la ignoras, te sale carísima.",
    "Falla tres: copias claras o que se borran al pasar el dedo. Si salen claras, el tóner está bajo: "
    "sácalo y agítalo suave de lado a lado. Pero si el tóner se borra con el dedo, falla el fusor, "
    "la pieza que lo derrite sobre el papel. Esa no la toques: está caliente y es trabajo de técnico.",
    "Ahí entramos nosotros. En Eday Copy Digital vendemos fotocopiadoras, tóner y repuestos, "
    "y hacemos mantenimiento y reparación. Escríbenos por WhatsApp desde el enlace del perfil, "
    "y guarda este video para cuando lo necesites.",
]


def tts(text, prev, nxt, out):
    body = {
        "text": text,
        "model_id": MODEL,
        "previous_text": prev,
        "next_text": nxt,
        "voice_settings": {"stability": 0.45, "similarity_boost": 0.8, "style": 0.35, "use_speaker_boost": True, "speed": SPEED},
    }
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}?output_format=mp3_44100_128",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "xi-api-key": os.environ.get("ELEVENLABS_API_KEY", "proxy-injected")},
    )
    with urllib.request.urlopen(req, timeout=120) as r, open(out, "wb") as f:
        f.write(r.read())


def dur(path):
    return float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]).decode())


def main():
    tmp = tempfile.mkdtemp()
    parts, cortes, t = [], [0.0], 0.0
    for i, txt in enumerate(ESCENAS):
        mp3 = os.path.join(tmp, f"e{i}.mp3")
        wav = os.path.join(tmp, f"e{i}.wav")
        tts(txt, " ".join(ESCENAS[:i])[-500:], " ".join(ESCENAS[i + 1:])[:500], mp3)
        # recorta silencios al inicio/fin y añade la pausa entre escenas
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-af",
                        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                        f"apad=pad_dur={PAUSA}", "-ar", "48000", "-ac", "2", wav], check=True)
        d = dur(wav)
        t += d
        cortes.append(round(t, 3))
        parts.append(wav)
        print(f"escena {i + 1}: {d:.2f} s")
    lst = os.path.join(tmp, "lista.txt")
    with open(lst, "w") as f:
        f.writelines(f"file '{p}'\n" for p in parts)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst,
                    os.path.join(HERE, "voz.wav")], check=True)
    with open(os.path.join(HERE, "voz_cortes.json"), "w") as f:
        json.dump({"proveedor": "ElevenLabs", "voice_id": VOICE_ID, "modelo": MODEL, "velocidad": 1.0, "cortes": cortes}, f, indent=2)
    print("Listo: voz.wav,", cortes[-1], "s")


if __name__ == "__main__":
    main()
