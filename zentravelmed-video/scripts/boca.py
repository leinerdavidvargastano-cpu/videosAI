# Joins a video's voice scenes into one track (sped up like the template) and measures, frame by
# frame, how loud the voice is: that number opens TANIX's mouth.
#   python -I scripts/boca.py tanosoft-tanix-habla [rate] [start] [gap]
import json, subprocess, sys
import numpy as np
name = sys.argv[1]
rate = float(sys.argv[2]) if len(sys.argv) > 2 else 1.2
start = float(sys.argv[3]) if len(sys.argv) > 3 else 0.4
gap = float(sys.argv[4]) if len(sys.argv) > 4 else 0.3
FPS, SR = 30, 16000
vo = json.load(open(f"src/voiceover-{name}.json", encoding="utf8"))
n = len(vo["seconds"])
track = [np.zeros(int(start * SR), np.float32)]
t = start
words, starts = [], []
for i in range(n):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"public/voiceover/{name}/escena-{i+1}.mp3", "-af", f"atempo={rate}", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32)
    starts.append(t)
    for w in vo["words"][i]:
        words.append({"w": w["w"], "start": round(t + w["start"] / rate, 3), "end": round(t + w["end"] / rate, 3)})
    track.append(a)
    t += len(a) / SR
    track.append(np.zeros(int(gap * SR), np.float32))
    t += gap
y = np.concatenate(track)
pcm = (np.clip(y, -1, 1) * 32767).astype("<i2").tobytes()
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", f"public/voiceover/{name}/voz.wav"], input=pcm, check=True)
hop = SR // FPS
frames = len(y) // hop + 1
rms = np.array([np.sqrt(np.mean(y[k*hop:(k+1)*hop] ** 2)) if k*hop < len(y) else 0 for k in range(frames)])
ref = np.percentile(rms[rms > 0.005], 90) if (rms > 0.005).any() else 1
o = np.clip((rms - 0.012) / (ref - 0.012), 0, 1)
o = np.convolve(o, [0.25, 0.5, 0.25], mode="same")
json.dump({"fps": FPS, "seconds": round(len(y) / SR, 3), "starts": [round(s, 3) for s in starts], "open": [round(float(v), 3) for v in o], "words": words}, open(f"src/boca-{name}.json", "w", encoding="utf8"), ensure_ascii=False)
print(round(len(y) / SR, 2), "s", frames, "cuadros")
