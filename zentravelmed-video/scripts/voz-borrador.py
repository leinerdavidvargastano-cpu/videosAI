# Free DRAFT voice (Windows es-MX "Raul") with word timings, same output as voz.mjs, for when ElevenLabs has no credits.
# Not for publishing: regenerate with `npm run voz` and every shot re-times itself through its cues.
#   python -I scripts/voz-borrador.py tanosoft-editar
import json, os, re, subprocess, sys, tempfile
name = sys.argv[1]
cfg = json.load(open(f"voz-{name}.json", encoding="utf8"))
out = f"public/voiceover/{name}"
os.makedirs(out, exist_ok=True)
tmp = tempfile.mkdtemp()
subprocess.run(["powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", "scripts/voz-borrador.ps1", "-Json", os.path.abspath(f"voz-{name}.json"), "-Out", tmp], check=True)
strip = lambda w: re.sub(r"[¿?¡!.,:;…]+", "", w)
pant = cfg.get("pantalla", {})
man = {"seconds": [], "words": [], "voiceId": "borrador-windows-raul"}
for i, e in enumerate(cfg["escenas"], 1):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", f"{tmp}/escena-{i}.wav", "-b:a", "160k", f"{out}/escena-{i}.mp3"], check=True)
    sec = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{out}/escena-{i}.mp3"], capture_output=True, text=True).stdout)
    cues = json.load(open(f"{tmp}/words-{i}.json", encoding="utf-8-sig"))
    ws = []
    for m in re.finditer(r"\S+", e["texto"]):
        c = [c["t"] for c in cues if m.start() <= c["a"] < m.end()]
        ws.append({"w": m.group(), "start": c[0] if c else (ws[-1]["start"] if ws else 0)})
    for k, w in enumerate(ws):
        w["end"] = round((ws[k + 1]["start"] if k + 1 < len(ws) else sec) - 0.03, 3)
        w["start"] = round(w["start"], 3)
    for key, to in pant.items():
        parts = key.lower().split()
        j = 0
        while j + len(parts) <= len(ws):
            run = ws[j:j + len(parts)]
            if [strip(w["w"]).lower() for w in run] == parts:
                head = re.match(r"^[¿¡]*", run[0]["w"]).group()
                tail = re.search(r"[?!.,:;…]*$", run[-1]["w"]).group()
                ws[j:j + len(parts)] = [{"w": head + to + tail, "start": run[0]["start"], "end": run[-1]["end"]}]
            j += 1
    man["seconds"].append(round(sec, 2))
    man["words"].append(ws)
json.dump(man, open(f"src/voiceover-{name}.json", "w", encoding="utf8"), ensure_ascii=False, indent=2)
print("borrador:", round(sum(man["seconds"]), 1), "s")
