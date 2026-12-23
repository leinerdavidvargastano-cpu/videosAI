# Measures when each word is really spoken (faster-whisper, on this computer) and rewrites
# seconds + words in src/voiceover-NAME.json. VoiceStudio's own word times are estimates.
#   python -I scripts/alinear.py tanosoft-editar [scenes...]     then scripts/boca.py
import difflib, json, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

sys.stdout.reconfigure(encoding="utf-8")
name = sys.argv[1]
only = [int(x) for x in sys.argv[2:]]
cfg = json.load(open(f"voz-{name}.json", encoding="utf8"))
path = f"src/voiceover-{name}.json"
vo = json.load(open(path, encoding="utf8"))
norm = lambda w: re.sub(r"\W", "", w.lower())

def shown(text):
    """The caption words: the script with its phonetic spellings turned back into real names."""
    for k, v in sorted((cfg.get("pantalla") or {}).items(), key=lambda kv: -len(kv[0])):
        text = re.sub(rf"(?<!\w){re.escape(k)}(?!\w)", v, text)
    return text.split()

model = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=8)
for i, esc in enumerate(cfg["escenas"]):
    if only and i + 1 not in only:
        continue
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"public/voiceover/{name}/escena-{i+1}.mp3", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    dur = len(a) / 16000
    segs, _ = model.transcribe(a, language="es", word_timestamps=True, beam_size=1)
    heard = [w for s in segs for w in s.words]
    words = shown(esc["texto"])
    t = [None] * len(words)
    sm = difflib.SequenceMatcher(None, [norm(w) for w in words], [norm(w.word) for w in heard], autojunk=False)
    for tag, a0, a1, b0, b1 in sm.get_opcodes():
        if tag == "equal" or (tag == "replace" and a1 - a0 == b1 - b0):
            for k in range(a1 - a0):
                t[a0 + k] = (heard[b0 + k].start, heard[b0 + k].end)
    lost = [w for w, x in zip(words, t) if x is None]
    k = 0
    while k < len(t):  # words it did not recognise share the gap between their neighbours
        if t[k] is not None:
            k += 1
            continue
        j = k
        while j < len(t) and t[j] is None:
            j += 1
        lo = t[k - 1][1] if k else 0.0
        hi = t[j][0] if j < len(t) else dur
        step = max(hi - lo, 0.0) / (j - k)
        for q in range(k, j):
            t[q] = (lo + step * (q - k), lo + step * (q - k + 1))
        k = j
    vo["seconds"][i] = round(dur, 2)
    vo["words"][i] = [{"w": w, "start": round(float(x[0]), 3), "end": round(float(x[1]), 3)} for w, x in zip(words, t)]
    print(i + 1, round(dur, 2), "s", "sin reconocer:" if lost else "todo reconocido", " ".join(lost), "| oído:", " ".join(w.word.strip() for w in heard), flush=True)
json.dump(vo, open(path, "w", encoding="utf8", newline="\n"), ensure_ascii=False, indent=2)
