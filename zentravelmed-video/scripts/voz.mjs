// Generates the voiceover of each scene with ElevenLabs.
//
//   npm run voz              -> generates every scene from voz.json
//   npm run voz -- 3         -> regenerates only scene 3
//   npm run voz -- --voces   -> lists the voices in your ElevenLabs account
//
// Reads ELEVENLABS_API_KEY (required) and ELEVENLABS_VOICE_ID (optional) from .env.
// Writes public/voiceover/escena-N.mp3 and src/voiceover.json (seconds per scene),
// which the video uses to stretch each scene to fit its voice.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Local VoiceStudio on CPU can take more than 5 minutes per scene, longer than fetch's
// headers timeout, so local requests use node:http with no timeout.
import { request as httpRequest } from "node:http";
const slowFetch = (url, { method, headers, body }) =>
  new Promise((resolve, reject) => {
    const req = httpRequest(url, { method, headers, timeout: 0 }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const buf = Buffer.concat(chunks);
        resolve({ ok: res.statusCode >= 200 && res.statusCode < 300, status: res.statusCode, text: async () => buf.toString("utf8"), json: async () => JSON.parse(buf.toString("utf8")), arrayBuffer: async () => buf });
      });
    });
    req.on("error", reject);
    req.end(body);
  });

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function readEnv() {
  const env = { ...process.env };
  const file = join(root, ".env");
  if (existsSync(file)) {
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/);
      if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  }
  return env;
}

const env = readEnv();
// `--local` (or VOZ_BASE_URL) sends the requests to VoiceStudio's ElevenLabs-compatible API on this
// computer instead of ElevenLabs: free, no credits. Its voice ids are VoiceStudio's (default, or a
// profile from `npm run voz -- --local --voces`); "voz_local" in the voz-*.json picks one.
const local = process.argv.includes("--local");
const base = env.VOZ_BASE_URL || (local ? "http://127.0.0.1:3900/elevenlabs" : "https://api.elevenlabs.io");
const key = local ? "local" : env.ELEVENLABS_API_KEY;
if (!key) {
  console.error(
    "Falta ELEVENLABS_API_KEY. Copia .env.example como .env y pega tu clave de https://elevenlabs.io/app/settings/api-keys",
  );
  process.exit(1);
}
// Default: "Sarah", one of ElevenLabs' premade voices; it speaks Spanish with the
// multilingual model. Choose a Spanish voice with --voces and set ELEVENLABS_VOICE_ID.
const voiceId = env.ELEVENLABS_VOICE_ID || "EXAVITQu4vr4xnSDxMaL";

if (process.argv.includes("--voces")) {
  const r = await fetch(`${base}/v1/voices`, { headers: local ? {} : { "xi-api-key": key } });
  if (!r.ok) {
    console.error(`ElevenLabs respondió ${r.status}: ${(await r.text()).slice(0, 300)}`);
    process.exit(1);
  }
  const { voices } = await r.json();
  for (const v of voices) {
    const l = v.labels || {};
    console.log(`${v.voice_id}  ${v.name}  [${[l.gender, l.accent, l.age, l.use_case].filter(Boolean).join(", ")}]`);
  }
  process.exit(0);
}

// `--video NAME` uses voz-NAME.json, public/voiceover/NAME/ and src/voiceover-NAME.json.
// Without it: voz.json, public/voiceover/ and src/voiceover.json (the ZenTravelMed ad).
const args = process.argv.slice(2).filter((a) => a !== "--local");
const videoFlag = args.indexOf("--video");
const video = videoFlag >= 0 ? args[videoFlag + 1] : null;
if (videoFlag >= 0 && !/^[a-z0-9-]+$/.test(video ?? "")) {
  console.error("Uso: npm run voz -- --video nombre [escenas...]  (nombre en minúsculas, sin espacios)");
  process.exit(1);
}
const config = JSON.parse(readFileSync(join(root, video ? `voz-${video}.json` : "voz.json"), "utf8"));
// "voz": "env:NAME" reads the voice id from NAME in .env, so a personal voice's id stays out of the public repo.
const voiceLabel = (local ? config.voz_local : config.voz) || (local ? "default" : voiceId);
const useVoice = voiceLabel.startsWith("env:") ? env[voiceLabel.slice(4)] : voiceLabel;
if (!useVoice) {
  console.error(`Falta ${voiceLabel.slice(4)} en .env (el ID de la voz en ElevenLabs).`);
  process.exit(1);
}
const only = args
  .filter((_, i) => videoFlag < 0 || (i !== videoFlag && i !== videoFlag + 1))
  .map(Number)
  .filter((n) => n >= 1);
const outDir = video ? join(root, "public", "voiceover", video) : join(root, "public", "voiceover");
mkdirSync(outDir, { recursive: true });

const manifestPath = join(root, "src", video ? `voiceover-${video}.json` : "voiceover.json");
const manifest = existsSync(manifestPath)
  ? JSON.parse(readFileSync(manifestPath, "utf8"))
  : { seconds: [] };
manifest.seconds = config.escenas.map((_, i) => manifest.seconds?.[i] ?? null);

let chars = 0;
for (const [i, escena] of config.escenas.entries()) {
  const n = i + 1;
  if (only.length && !only.includes(n)) continue;
  const file = join(outDir, `escena-${n}.mp3`);
  process.stdout.write(`Escena ${n} (${escena.pieza})... `);
  // With "timestamps": true the API also returns when each character is spoken,
  // which becomes word timings for synced captions (manifest.words[i]).
  const withTimes = config.timestamps === true;
  const send = () => (local ? slowFetch : fetch)(
    `${base}/v1/text-to-speech/${useVoice}${withTimes ? "/with-timestamps" : ""}`,
    {
      method: "POST",
      headers: { ...(local ? {} : { "xi-api-key": key }), "Content-Type": "application/json", Accept: withTimes ? "application/json" : "audio/mpeg" },
      body: JSON.stringify({ text: escena.texto, model_id: config.modelo, voice_settings: config.ajustes, ...(local ? { language_code: "es" } : {}) }),
    },
  );
  let r = await send();
  // VoiceStudio does one request at a time and keeps working on cancelled ones: wait for its turn.
  for (let k = 0; local && r.status === 429 && k < 20; k++) {
    await new Promise((ok) => setTimeout(ok, 30000));
    r = await send();
  }
  if (!r.ok) {
    console.error(`\nElevenLabs respondió ${r.status}: ${(await r.text()).slice(0, 300)}`);
    process.exit(1);
  }
  if (withTimes) {
    const data = await r.json();
    writeFileSync(file, Buffer.from(data.audio_base64, "base64"));
    const a = data.alignment || data.normalized_alignment;
    const words = [];
    let cur = null;
    a.characters.forEach((ch, k) => {
      if (/\s/.test(ch)) {
        if (cur) words.push(cur);
        cur = null;
        return;
      }
      if (!cur) cur = { w: "", start: a.character_start_times_seconds[k], end: 0 };
      cur.w += ch;
      cur.end = a.character_end_times_seconds[k];
    });
    if (cur) words.push(cur);
    // "pantalla" maps a phonetic spelling (written so the voice says it in Spanish)
    // back to the real name for the captions: {"Edai": "EdayCopy", "Copi": ""}.
    // An empty string merges that word into the previous one.
    // A key with spaces is a phrase: {"hache te eme ele": "HTML"} joins those words into one.
    const pantalla = config.pantalla || {};
    const strip = (w) => w.replace(/[¿?¡!.,:;…]+/g, "");
    const phrases = Object.keys(pantalla)
      .filter((k) => k.includes(" "))
      .map((k) => ({ parts: k.toLowerCase().split(/\s+/), to: pantalla[k] }));
    const spoken = words.filter((x) => !/^\[.*\]$/.test(x.w));
    for (let j = 0; j < spoken.length; j++) {
      for (const ph of phrases) {
        const run = spoken.slice(j, j + ph.parts.length);
        if (run.length === ph.parts.length && run.every((x, k) => strip(x.w).toLowerCase() === ph.parts[k])) {
          const last = run[run.length - 1];
          const head = run[0].w.match(/^[¿¡]*/)[0];
          const tail = last.w.match(/[?!.,:;…]*$/)[0];
          spoken.splice(j, run.length, { w: head + ph.to + tail, start: run[0].start, end: last.end, fixed: true });
          break;
        }
      }
    }
    const shown = [];
    for (const x of spoken) {
      if (x.fixed) {
        shown.push(x);
        continue;
      }
      const bare = strip(x.w);
      if (bare in pantalla) {
        if (pantalla[bare] === "" && shown.length) {
          shown[shown.length - 1].end = x.end;
          continue;
        }
        x.w = x.w.replace(bare, pantalla[bare]);
      }
      shown.push(x);
    }
    manifest.words = manifest.words || [];
    manifest.words[i] = shown.map((x) => ({
      w: x.w,
      start: Math.round(x.start * 1000) / 1000,
      end: Math.round(x.end * 1000) / 1000,
    }));
  } else {
    writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  }
  chars += escena.texto.length;

  const probe = spawnSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file],
    { encoding: "utf8" },
  );
  const seconds = Number(probe.stdout.trim());
  if (!Number.isFinite(seconds) || seconds <= 0) {
    console.error(`\nNo pude medir ${file} con ffprobe: ${probe.stderr || probe.error}`);
    process.exit(1);
  }
  manifest.seconds[i] = Math.round(seconds * 100) / 100;
  console.log(`${manifest.seconds[i]} s`);
  // Save after every scene, so a quota error halfway does not lose the scenes already paid for.
  manifest.voiceId = voiceLabel;
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
}

manifest.voiceId = voiceLabel;
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(local ? `Listo. ${chars} caracteres con la voz local, sin gastar cuota.` : `Listo. ${chars} caracteres usados de tu cuota de ElevenLabs.`);
