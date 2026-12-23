# Joins a video's voice scenes into one track (sped up like the template) and measures, frame by
# frame, how loud the voice is: that number opens TANIX's mouth.
#   python -I scripts/boca.py tanosoft-tanix-habla [rate] [start] [gap]
import json, os, re, subprocess, sys
import numpy as np
name = sys.argv[1]
rate = float(sys.argv[2]) if len(sys.argv) > 2 else 1.2
start = float(sys.argv[3]) if len(sys.argv) > 3 else 0.4
gap = float(sys.argv[4]) if len(sys.argv) > 4 else 0.3
FPS, SR = 30, 48000
vo = json.load(open(f"src/voiceover-{name}.json", encoding="utf8"))
n = len(vo["seconds"])
# "pausas" in voz-NAME.json: silence after a word of a scene, with a clip (meme) shown in that gap.
cfg = json.load(open(f"voz-{name}.json", encoding="utf8")) if os.path.exists(f"voz-{name}.json") else {}
pauses = []
# "limpieza": true in voz-NAME.json masters the voice: rumble and hiss out, less mud, more presence, air
# (new harmonics above 6 kHz, which phone recordings lack), softer "s", even volume.
master = ("highpass=f=75,afftdn=nr=8:nf=-45,equalizer=f=280:t=q:w=1.1:g=-2.5,equalizer=f=3200:t=q:w=1:g=2.5,"
          "aexciter=amount=1.6:drive=6:freq=6000:blend=0,deesser=i=0.25,treble=g=2:f=8000,"
          "acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5") if cfg.get("limpieza") else ""
# "respiros" in voz-NAME.json, e.g. {".": 0.45, ",": 0.22}: shortest silence after each mark (seconds, final speed).
breaths = cfg.get("respiros") or {}

def breathe(a, ws):
    """Lengthens the pauses at punctuation that the voice rushed; cuts only where the audio is already quiet."""
    h = SR // 100
    for k in range(len(ws) - 1):
        mark = re.sub(r'["»)]+$', "", ws[k][0])[-1]
        need = breaths.get("," if mark in ",;:" else "." if mark in ".?!…" else "", 0)
        if not need:
            continue
        lv = np.array([np.sqrt(np.mean(a[j:j+h] ** 2)) for j in range(0, len(a) - h, h)])
        lo = max(0, int((ws[k][2] - 0.18) * 100))
        hi = min(len(lv), int((ws[k + 1][1] + 0.18) * 100) + 1)
        if hi <= lo:
            continue
        q = lo + int(lv[lo:hi].argmin())
        floor = max(0.012, 0.06 * np.percentile(lv, 90))
        if lv[q] > floor * 2:
            print("  sin silencio donde cortar:", ws[k][0], ws[k + 1][0])
            continue
        b = e = q
        while b > 0 and lv[b - 1] < floor: b -= 1
        while e < len(lv) - 1 and lv[e + 1] < floor: e += 1
        add = need - (e - b + 1) / 100
        if add <= 0.02:
            continue
        cut = q * h + h // 2
        a = np.concatenate([a[:cut], np.zeros(int(add * SR), np.float32), a[cut:]])
        ws[k][2] = min(ws[k][2], cut / SR)
        for w in ws[k + 1:]:
            w[1] += add
            w[2] += add
    return a
bare = lambda w: re.sub(r"\W", "", w.lower())
track = [np.zeros(int(start * SR), np.float32)]
t = start
words, starts = [], []
for i in range(n):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"public/voiceover/{name}/escena-{i+1}.mp3", "-af", f"aresample={SR},atempo={rate}" + ("," + master if master else ""), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    starts.append(t)
    ws = [[w["w"], w["start"] / rate, w["end"] / rate] for w in vo["words"][i]]
    a = breathe(a, ws) if breaths else a
    for p in [p for p in cfg.get("pausas", []) if p["escena"] == i + 1]:
        k = next(k for k, w in enumerate(ws) if bare(w[0]) == bare(p["tras"]))
        at = (ws[k][2] + ws[k + 1][1]) / 2 if k + 1 < len(ws) else len(a) / SR
        cut = int(at * SR)
        a = np.concatenate([a[:cut], np.zeros(int(p["seg"] * SR), np.float32), a[cut:]])
        for w in ws[k + 1:]:
            w[1] += p["seg"]
            w[2] += p["seg"]
        pauses.append({"start": round(t + at, 3), "seconds": p["seg"], "clip": p["clip"], "text": p.get("texto", "")})
    for w in ws:
        words.append({"w": w[0], "start": round(t + w[1], 3), "end": round(t + w[2], 3)})
    track.append(a)
    t += len(a) / SR
    track.append(np.zeros(int(gap * SR), np.float32))
    t += gap
y = np.concatenate(track)
pcm = (np.clip(y, -1, 1) * 32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", *(["-af", "loudnorm=I=-15:TP=-1.5:LRA=8", "-ar", str(SR)] if master else []), f"public/voiceover/{name}/voz.wav"], input=pcm, check=True)
hop = SR // FPS
frames = len(y) // hop + 1
rms = np.array([np.sqrt(np.mean(y[k*hop:(k+1)*hop] ** 2)) if k*hop < len(y) else 0 for k in range(frames)])
ref = np.percentile(rms[rms > 0.005], 90) if (rms > 0.005).any() else 1
o = np.clip((rms - 0.012) / (ref - 0.012), 0, 1)
o = np.convolve(o, [0.25, 0.5, 0.25], mode="same")
json.dump({"fps": FPS, "seconds": round(len(y) / SR, 3), "starts": [round(s, 3) for s in starts], "open": [round(float(v), 3) for v in o], "words": words, **({"pauses": pauses} if pauses else {})}, open(f"src/boca-{name}.json", "w", encoding="utf8"), ensure_ascii=False)
print(round(len(y) / SR, 2), "s", frames, "cuadros")
