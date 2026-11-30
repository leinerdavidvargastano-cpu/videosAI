"""Genera la voz en off (ElevenLabs) de este video, reutilizando voz_elevenlabs.py del video de fotocopiadoras.

Uso (desde la raíz del repositorio):
    python videos/eday-copy-insumos/voz.py
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "eday-copy-fotocopiadoras"))
import voz_elevenlabs as v  # noqa: E402

ESCENAS = [
    "¿Sabías que tu fotocopiadora te avisa antes de dañarse? Casi nadie sabe leer las señales.",
    "Te digo cuándo cambiar cada insumo y cada repuesto, para que no se te pare en el peor momento.",
    "Primero, el tóner o la tinta. Cámbialo cuando la máquina te avise o cuando las copias empiecen a salir claras. "
    "Y ten siempre uno de repuesto: quedarte sin tóner a mitad de un trabajo sale caro.",
    "Pero el tóner no es lo que más se gasta en silencio…",
    "Es el tambor y su cuchilla de limpieza. El tambor suele durar lo que varios tóneres, y la cuchilla se cambia con él. "
    "¿La señal? Fondo gris, rayas finas, o una mancha que se repite en el mismo lugar de cada hoja.",
    "Y hay unas piezas pequeñitas que causan muchos de los atascos…",
    "Los rodillos. Con el uso se ponen lisos y dejan de agarrar el papel: toman dos hojas, ninguna, o la meten torcida. "
    "Revisa el contador de copias: ahí sabes cuándo toca cada cambio.",
    "En Eday Copy Digital llevamos más de seis años prestando servicio, y somos distribuidores de Ricoh, HP, Epson, "
    "Toshiba y más. Tenemos tóner, tintas, repuestos, cuchillas y rodillos para tu máquina. "
    "Contáctanos por WhatsApp desde el enlace del perfil.",
]

if __name__ == "__main__":
    v.HERE = HERE
    v.ESCENAS = ESCENAS
    v.main()
