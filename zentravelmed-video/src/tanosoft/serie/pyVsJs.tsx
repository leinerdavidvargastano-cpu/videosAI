// TanoSoft: Python vs JavaScript, line by line (user's request, 2026-12-13): what they're for,
// variables, quotes and signs, functions and the colon, Python's indentation (the surprise),
// difficulty ("5" + 3), verdict, sale and a 3-question exam. Every snippet and error message on
// screen was run with Python 3.12 and Node 26 before recording (see voz-tanosoft-py-vs-js.json).
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import * as sunburst from "pixelfx/fx/holy/sunburst";
import { CommentBubble } from "../../efectos/efectos";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-py-vs-js.json";
import { clamp, TanoMark } from "../gitgithub";

const mono = loadJetBrains("normal", { weights: ["500"], subsets: ["latin", "latin-ext"] }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const PYB = "#3776AB";
const PYY = "#FFD43B";
const JSY = "#F7DF1E";
const INK = "#07060A";
const WINE = "#7B1E33";
const RED = "#FF4A4A";
const GREEN = "#3CF08A";
const CYAN = "#3CE0FF";
const KW = "#FF79C6"; // keywords
const STR = "#A5E36B"; // strings
const NUM = "#BD93F9";
const FN = "#62D6FF";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const PY_VS_JS_TOTAL = VOICE_END + END_HOLD;
const openAt = (f: number) => boca.open[f] ?? 0;
const cue = (() => {
  let last = 0;
  return (start: string) => {
    const i = boca.words.findIndex((w, k) => k >= last && w.w.startsWith(start));
    if (i < 0) throw new Error(`cue no encontrada: ${start}`);
    last = i + 1;
    return Math.round(boca.words[i].start * FPS);
  };
})();

const T = {
  py0: cue("Python"), js0: cue("JavaScript"), lado: cue("lado"), examen: cue("examen"),
  y1: cue("Y"), error1: cue("error"), espacios: cue("espacios"),
  primero: cue("Primero"), js1: cue("JavaScript"), botones: cue("botones"), formularios: cue("formularios"), animaciones: cue("animaciones"),
  py1: cue("Python"), datos: cue("datos"), ia: cue("inteligencia"), automatizar: cue("automatizar"), servidor: cue("servidor"),
  variables: cue("variables"), nombre1: cue("nombre"), ana: cue("Ana"), listo: cue("listo"), js2: cue("JavaScript"), let: cue("let"), konst: cue("const"),
  sabe: cue("sabe"), texto: cue("texto"), numero: cue("número"),
  comillas: cue("comillas"), dobles: cue("dobles"), pero: cue("Pero"), tercera: cue("tercera"), invertida: cue("invertida"), py2: cue("Python"), efe: cue("efe"),
  punto: cue("punto"), js3: cue("JavaScript"), opcional: cue("opcional"), py3: cue("Python"),
  funciones: cue("funciones"), def: cue("def"), parentesis: cue("paréntesis"), dos1: cue("dos"), bloque: cue("bloque"), js4: cue("JavaScript"), func: cue("function"), llaves1: cue("llaves"),
  prometi: cue("prometí"), espacios2: cue("espacios"), llaves2: cue("llaves"), si1: cue("Si"), ret: cue("return"), sangria: cue("sangría"), dejas: cue("dejas"), falla: cue("falla"),
  js5: cue("JavaScript"), izquierda: cue("izquierda"), igual: cue("igual"),
  estas: cue("estás"), sigue: cue("sigue"),
  cual: cue("cuál"), mira: cue("Mira"), py4: cue("Python"), seco: cue("seco"), js6: cue("JavaScript"), cincuenta: cue("cincuenta"),
  porEso: cue("Por"), ingles: cue("inglés"), avisa: cue("avisa"),
  consejo: cue("consejo"), paginas: cue("páginas"), datos2: cue("datos"), logica: cue("lógica"),
  negocio: cue("negocio"), medida: cue("medida"),
  ahora: cue("Ahora"), uno: cue("Uno"), dos2: cue("Dos"), tres: cue("Tres"), responde: cue("Responde"),
  fijo: cue("fijo"), letra: cue("letra"), dale: cue("Dale"),
};

const POSES: [number, number][] = [
  [0, 13], [T.examen, 2], [T.y1, 9], [T.primero, 6], [T.py1, 5], [T.variables, 6], [T.sabe, 12], [T.comillas, 6], [T.pero, 13],
  [T.punto, 11], [T.funciones, 5], [T.prometi, 9], [T.js5, 4], [T.estas, 18], [T.cual, 8], [T.cincuenta, 7], [T.porEso, 12],
  [T.consejo, 6], [T.negocio, 17], [T.ahora, 2], [T.responde, 22], [T.fijo, 6], [T.dale, 4], [VOICE_END, 21],
];
const poseFor = (f: number) => {
  let cur = { from: 0, pose: 13 };
  for (const [from, pose] of POSES) if (f >= from - 3) cur = { from: from - 3, pose };
  return cur;
};

const Tanix: React.FC<{ f: number; x: number; y: number; s?: number; flip?: boolean }> = ({ f, x, y, s = 1.5, flip }) => {
  const cur = poseFor(f);
  const t = f - cur.from;
  const pp = Math.exp(-t / 5) * Math.cos(t * 0.8);
  const o = openAt(f);
  const bob = -o * 14 + Math.sin(f / 14) * 3;
  const tilt = Math.sin(f / 11) * 1.5 + o * 1.5;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: "absolute", left: -55 * s, top: -8 * s, width: 110 * s, height: 14 * s, borderRadius: "50%", background: "rgba(0,0,0,0.35)" }} />
      <Img
        src={staticFile(`tanix/v2/pose-${String(cur.pose).padStart(2, "0")}.png`)}
        style={{ position: "absolute", bottom: -bob, left: 0, translate: "-50% 0", scale: `${s * (flip ? -1 : 1) * (1 - 0.1 * pp)} ${s * (1 + 0.1 * pp)}`, transformOrigin: "50% 100%", rotate: `${tilt}deg`, imageRendering: "pixelated" }}
      />
    </div>
  );
};

const pop = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const ease = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const vis = (p: number) => (p > 0.02 ? 1 : 0);

const Title: React.FC<{ f: number; at: number; text: string; top: number; size?: number; color?: string; align?: "center" | "left" }> = ({ f, at, text, top, size = 84, color = "#FFFFFF", align = "center" }) => {
  const p = pop(f, at, 8);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: align, fontFamily: px, fontWeight: 700, fontSize: size, lineHeight: 1.05, color, textShadow: `7px 7px 0 ${INK}`, scale: String(p), transformOrigin: align === "left" ? "0 50%" : "50% 50%", opacity: vis(p) }}>
      {text}
    </div>
  );
};

const Subtitulos: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const ws = boca.words;
  const i = ws.findIndex((w) => t >= w.start - 0.05 && t < w.end + 0.25);
  if (i < 0) return null;
  const g0 = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1610, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 58, lineHeight: 1.15, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}, -2px -2px 0 ${INK}, 0 0 14px ${INK}` }}>
      {ws.slice(g0, g0 + 4).map((w, k) => (
        <span key={k} style={{ color: g0 + k === i ? PYY : "#FFFFFF" }}>{w.w} </span>
      ))}
    </div>
  );
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.3 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

// ---- backgrounds ----
const Desk: React.FC<{ f: number; tone?: string }> = ({ f, tone = "#15202E" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 25%, ${tone} 0%, #06080C 80%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 2px, transparent 2px)", backgroundSize: "40px 40px", translate: `${(f * 0.5) % 40}px 0` }} />
  </AbsoluteFill>
);
// half blue (Python) / half yellow-black (JavaScript)
const Duel: React.FC<{ f: number; at?: number }> = ({ f, at = 0 }) => {
  const g = ease(f, at, at + 10);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: INK }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 960, background: `linear-gradient(135deg, ${PYB} 0%, #1D3F63 100%)`, translate: `${(1 - g) * -1080}px 0` }} />
      <div style={{ position: "absolute", left: 0, top: 960, width: 1080, height: 960, background: "linear-gradient(135deg, #2A2608 0%, #111 100%)", translate: `${(1 - g) * 1080}px 0` }} />
      <div style={{ position: "absolute", left: -100, top: 930, width: 1300, height: 60, background: INK, rotate: "-3deg" }} />
    </AbsoluteFill>
  );
};

// ---- code ----
type Seg = [string, string?];
const Line: React.FC<{ segs: Seg[]; size: number }> = ({ segs, size }) => (
  <div style={{ fontFamily: mono, fontSize: size, lineHeight: 1.5, whiteSpace: "pre", color: "#EDEAF5", fontVariantLigatures: "none", fontFeatureSettings: "\"calt\" 0, \"liga\" 0" }}>
    {segs.map(([t, c], i) => <span key={i} style={{ color: c ?? "#EDEAF5" }}>{t}</span>)}
  </div>
);

const Editor: React.FC<{
  f: number; at: number; x: number; y: number; w: number; lang: "py" | "js"; file?: string;
  lines: { at: number; segs: Seg[]; dx?: number }[]; size?: number; out?: { at: number; text: string; ok?: boolean }; dots?: boolean;
}> = ({ f, at, x, y, w, lang, file, lines, size = 40, out, dots }) => {
  const p = pop(f, at, 10);
  const tab = lang === "py" ? PYB : JSY;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, scale: String(p), opacity: vis(p), background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, boxShadow: `12px 12px 0 ${INK}`, overflow: "hidden" }}>
      <div style={{ height: 56, background: "#0C0B12", display: "flex", alignItems: "center", gap: 14, padding: "0 18px", borderBottom: `4px solid ${tab}` }}>
        <div style={{ padding: "4px 14px", background: tab, color: lang === "py" ? "#FFFFFF" : INK, fontFamily: px, fontSize: 28 }}>{lang === "py" ? "PYTHON" : "JAVASCRIPT"}</div>
        <div style={{ fontFamily: mono, fontSize: 24, color: "#8A8799" }}>{file ?? (lang === "py" ? "main.py" : "main.js")}</div>
      </div>
      <div style={{ padding: "18px 26px 22px", position: "relative" }}>
        {lines.map((l, i) => {
          const shown = f >= l.at;
          return (
            <div key={i} style={{ opacity: shown ? 1 : 0, translate: `${(l.dx ?? 0) + interpolate(f, [l.at, l.at + 6], [-20, 0], clamp)}px 0`, position: "relative" }}>
              {dots && l.segs[0]?.[0]?.startsWith(" ") ? (
                <div style={{ position: "absolute", left: 0, top: 0, fontFamily: mono, fontSize: size, lineHeight: 1.5, color: PYY, whiteSpace: "pre" }}>
                  {l.segs[0][0].replace(/[^ ].*$/, "").replace(/ /g, "·")}
                </div>
              ) : null}
              <Line segs={l.segs} size={size} />
            </div>
          );
        })}
        {out ? (
          <div style={{ marginTop: 14, padding: "12px 18px", background: out.ok === false ? "#3A0D12" : "#0C1A12", border: `4px solid ${out.ok === false ? RED : GREEN}`, fontFamily: mono, fontSize: size * 0.8, color: out.ok === false ? "#FFB3B3" : GREEN, opacity: f >= out.at ? 1 : 0, scale: String(f >= out.at ? pop(f, out.at, 8) : 0), transformOrigin: "0 50%", whiteSpace: "pre-wrap" }}>
            {out.ok === false ? "✘ " : "▶ "}{out.text}
          </div>
        ) : null}
      </div>
    </div>
  );
};

// a labelled box for a variable
const Box: React.FC<{ f: number; at: number; x: number; y: number; label: string; value: string; color: string; tag?: string; tagAt?: number }> = ({ f, at, x, y, label, value, color, tag, tagAt = 0 }) => {
  const p = pop(f, at, 12);
  const drop = interpolate(f, [at + 8, at + 22], [-260, 0], { ...clamp, easing: Easing.bounce });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 380, height: 320, scale: String(p), opacity: vis(p) }}>
      <div style={{ position: "absolute", left: 90, top: 30 + drop, width: 200, height: 100, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 12, fontFamily: mono, fontSize: 44, fontWeight: 500, color: INK, display: "flex", alignItems: "center", justifyContent: "center", opacity: f >= at + 8 ? 1 : 0 }}>{value}</div>
      <div style={{ position: "absolute", left: 0, top: 110, width: 380, height: 210, background: "#C08A4E", border: `6px solid ${INK}`, borderRadius: 10, boxShadow: `10px 10px 0 ${INK}, inset 0 -18px 0 rgba(0,0,0,0.2)` }}>
        <div style={{ position: "absolute", left: 60, right: 60, top: 60, padding: "8px 0", background: "#FFF6DC", border: `4px solid ${INK}`, fontFamily: mono, fontSize: 40, color: INK, textAlign: "center" }}>{label}</div>
      </div>
      {tag && f >= tagAt ? <div style={{ position: "absolute", left: 230, top: 250, padding: "6px 18px", background: color, border: `4px solid ${INK}`, fontFamily: px, fontSize: 34, color: INK, rotate: "-6deg", scale: String(pop(f, tagAt)) }}>{tag}</div> : null}
    </div>
  );
};

const ErrorBox: React.FC<{ f: number; at: number; y: number; title: string; msg: string }> = ({ f, at, y, title, msg }) => {
  const p = pop(f, at, 8);
  const shake = f >= at && f < at + 10 ? Math.sin(f * 3) * 10 : 0;
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top: y, padding: "22px 28px", background: "#2A070C", border: `6px solid ${RED}`, boxShadow: `0 0 40px ${RED}88, 10px 10px 0 ${INK}`, scale: String(p), opacity: vis(p), translate: `${shake}px 0` }}>
      <div style={{ fontFamily: mono, fontSize: 40, color: RED, fontWeight: 500 }}>{title}</div>
      <div style={{ fontFamily: mono, fontSize: 30, color: "#FFC9C9", marginTop: 8 }}>{msg}</div>
    </div>
  );
};

const Key: React.FC<{ f: number; at: number; x: number; y: number; w: number; label: string; press?: number }> = ({ f, at, x, y, w, label, press = -99 }) => {
  const down = f >= press && f < press + 6;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 150, scale: String(pop(f, at)), opacity: vis(pop(f, at)) }}>
      <div style={{ position: "absolute", inset: 0, top: 18, background: "#8C8F99", borderRadius: 20, border: `5px solid ${INK}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: down ? 16 : 0, height: 130, background: "#E8EAF0", borderRadius: 20, border: `5px solid ${INK}`, fontFamily: mono, fontSize: label.length < 3 ? 130 : 64, color: INK, display: "flex", alignItems: "center", justifyContent: "center" }}>{label}</div>
    </div>
  );
};

const Word: React.FC<{ f: number; at: number; text: string; bg: string; color: string; x: number; y: number; size?: number; tilt?: number; from?: number }> = ({ f, at, text, bg, color, x, y, size = 110, tilt = 0, from = 0 }) => {
  const slide = interpolate(f, [at, at + 10], [from, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: `calc(-50% + ${slide}px) 0`, padding: "8px 34px", background: bg, color, fontFamily: px, fontSize: size, border: `9px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, rotate: `${tilt}deg`, opacity: f >= at ? 1 : 0 }}>{text}</div>
  );
};

const SAL_PY: Seg[][] = [[["def", KW], [" "], ["saludar", FN], ["(nombre):"]], [["    return", KW], [" "], ['f"Hola, {nombre}"', STR]]];
const SAL_JS: Seg[][] = [[["function", KW], [" "], ["saludar", FN], ["(nombre) {"]], [["  return", KW], [" "], ["`Hola, ${nombre}`", STR], [";"]], [["}"]]];

type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // VS
    draw: (f) => (
      <>
        <Duel f={f} />
        <Word f={f} at={0} text="PYTHON" bg={PYY} color={PYB} x={540} y={330} size={150} tilt={-4} from={-900} />
        <Word f={f} at={T.js0} text="JAVASCRIPT" bg={JSY} color={INK} x={540} y={1130} size={120} tilt={3} from={900} />
        <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", fontFamily: px, fontSize: 200, color: "#FFFFFF", textShadow: `10px 10px 0 ${INK}`, scale: String(pop(f, T.js0 + 4, 8)) }}>VS</div>
      </>
    ),
  },
  {
    from: T.lado - 3, // side by side, line by line
    draw: (f) => (
      <>
        <Duel f={f} />
        <Editor f={f} at={T.lado - 3} x={60} y={250} w={960} lang="py" lines={[{ at: T.lado, segs: [["print", FN], ["("], ['"Hola"', STR], [")"]] }]} out={{ at: T.lado + 20, text: "Hola" }} size={50} />
        <Editor f={f} at={T.lado + 2} x={60} y={1010} w={960} lang="js" lines={[{ at: T.lado + 6, segs: [["console", FN], ["."], ["log", FN], ["("], ['"Hola"', STR], [");"]] }]} out={{ at: T.lado + 26, text: "Hola" }} size={50} />
        <Title f={f} at={T.lado} top={110} size={64} text="LÍNEA POR LÍNEA" />
      </>
    ),
  },
  {
    from: T.examen - 3, // the exam promise
    draw: (f) => (
      <>
        <Desk f={f} tone="#2A2410" />
        <div style={{ position: "absolute", left: 160, top: 230, width: 760, height: 920, background: "#FFFDF4", border: `8px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}`, rotate: "-3deg", scale: String(pop(f, T.examen, 12)) }}>
          <div style={{ fontFamily: px, fontSize: 80, color: INK, textAlign: "center", marginTop: 40 }}>EXAMEN</div>
          {[1, 2, 3].map((n) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 30, margin: "60px 60px 0" }}>
              <div style={{ width: 90, height: 90, border: `7px solid ${INK}`, fontFamily: px, fontSize: 60, color: RED, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
              <div style={{ flex: 1, height: 14, background: "#C9C3B0" }} />
            </div>
          ))}
        </div>
        <Tanix f={f} x={800} y={1560} s={1.4} />
      </>
    ),
  },
  {
    from: T.y1 - 3, // the curiosity: an error with spaces
    draw: (f) => (
      <>
        <Desk f={f} tone="#3A0A10" />
        <div style={{ filter: f < T.espacios ? "blur(10px)" : "blur(6px)" }}>
          <ErrorBox f={f} at={T.error1} y={300} title="IndentationError" msg="expected an indented block…" />
        </div>
        <div style={{ position: "absolute", left: 300, top: 340, width: 480, height: 90, background: RED, fontFamily: px, fontSize: 64, color: "#FFFFFF", textAlign: "center", lineHeight: "90px", rotate: "-5deg", opacity: f >= T.error1 + 6 ? 1 : 0, border: `6px solid ${INK}` }}>CENSURADO</div>
        <Key f={f} at={T.espacios - 4} x={140} y={720} w={800} label="ESPACIO" press={T.espacios + 4} />
        <Title f={f} at={T.espacios} top={940} size={70} color={PYY} text="¿LOS ESPACIOS?" />
        <Tanix f={f} x={540} y={1560} s={1.4} />
      </>
    ),
  },
  {
    from: T.primero - 3, // JavaScript: the browser
    draw: (f) => {
      const ball = Math.abs(Math.sin((f - T.animaciones) / 6)) * 160;
      return (
        <>
          <Desk f={f} tone="#2A2608" />
          <Title f={f} at={T.primero} top={130} size={80} text="¿PARA QUÉ SIRVEN?" />
          <div style={{ position: "absolute", left: 80, top: 300, width: 920, height: 900, background: "#FFFFFF", border: `7px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, borderRadius: 12, overflow: "hidden", scale: String(pop(f, T.js1)), opacity: vis(pop(f, T.js1)) }}>
            <div style={{ height: 56, background: JSY, borderBottom: `5px solid ${INK}`, fontFamily: px, fontSize: 32, lineHeight: "56px", paddingLeft: 20, color: INK }}>JAVASCRIPT EN EL NAVEGADOR</div>
            {f >= T.botones ? <div style={{ position: "absolute", left: 60, top: 120, padding: "24px 44px", background: "#2D7FF9", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 44, borderRadius: 14, scale: String(pop(f, T.botones) * (Math.floor((f - T.botones) / 12) % 2 ? 0.94 : 1)) }}>Botón</div> : null}
            {f >= T.formularios ? (
              <div style={{ position: "absolute", left: 60, top: 300, width: 520, scale: String(pop(f, T.formularios)) }}>
                {["Nombre", "Correo"].map((l, i) => <div key={l} style={{ height: 80, border: "4px solid #999", borderRadius: 10, marginBottom: 20, fontFamily: sans, fontSize: 36, color: "#777", lineHeight: "72px", paddingLeft: 20 }}>{i === 0 ? "Ana".slice(0, Math.max(0, Math.floor((f - T.formularios) / 4))) || l : l}</div>)}
              </div>
            ) : null}
            {f >= T.animaciones ? <div style={{ position: "absolute", left: 660, top: 640 - ball, width: 140, height: 140, borderRadius: "50%", background: "#FF5C9A", border: `5px solid ${INK}` }} /> : null}
          </div>
        </>
      );
    },
  },
  {
    from: T.py1 - 3, // Python: data, AI, automation
    draw: (f) => (
      <>
        <Desk f={f} tone="#10263E" />
        <Word f={f} at={T.py1} text="PYTHON" bg={PYB} color={PYY} x={540} y={140} size={90} />
        {f >= T.datos ? (
          <div style={{ position: "absolute", left: 80, top: 360, width: 440, height: 380, background: "#0E1A2A", border: `6px solid ${PYY}`, display: "flex", alignItems: "flex-end", gap: 18, padding: 26, boxSizing: "border-box" }}>
            {[40, 70, 55, 90, 120].map((h, i) => <div key={i} style={{ flex: 1, height: h * 2.2 * ease(f, T.datos + i * 3, T.datos + i * 3 + 12), background: PYY }} />)}
            <div style={{ position: "absolute", left: 20, top: 10, fontFamily: px, fontSize: 38, color: "#FFFFFF" }}>DATOS</div>
          </div>
        ) : null}
        {f >= T.ia ? (
          <div style={{ position: "absolute", left: 560, top: 360, width: 440, height: 380, background: "#0E1A2A", border: `6px solid ${CYAN}`, scale: String(pop(f, T.ia)) }}>
            <div style={{ position: "absolute", left: 20, top: 10, fontFamily: px, fontSize: 38, color: "#FFFFFF" }}>IA</div>
            <svg width="440" height="380">
              {[[80, 120], [80, 260], [220, 90], [220, 190], [220, 290], [360, 190]].map(([x, y], i, a) => (
                <g key={i}>
                  {a.slice(i + 1).filter(([x2]) => x2 > x).map(([x2, y2], k) => <line key={k} x1={x} y1={y} x2={x2} y2={y2} stroke={CYAN} strokeOpacity={0.4 + 0.4 * Math.sin(f / 5 + i + k)} strokeWidth={4} />)}
                  <circle cx={x} cy={y} r={20} fill={CYAN} />
                </g>
              ))}
            </svg>
          </div>
        ) : null}
        {f >= T.automatizar ? (
          <div style={{ position: "absolute", left: 80, top: 800, width: 920, padding: 26, background: "#0E1A2A", border: `6px solid ${GREEN}`, scale: String(pop(f, T.automatizar)) }}>
            <div style={{ fontFamily: px, fontSize: 38, color: "#FFFFFF", marginBottom: 12 }}>TAREAS AUTOMÁTICAS</div>
            {["Renombrar 500 fotos", "Llenar el Excel", "Enviar los reportes"].map((t, i) => (
              <div key={t} style={{ fontFamily: sans, fontSize: 40, color: f >= T.automatizar + 8 + i * 6 ? GREEN : "#888", marginTop: 6 }}>{f >= T.automatizar + 8 + i * 6 ? "✔" : "☐"} {t}</div>
            ))}
          </div>
        ) : null}
        <Tanix f={f} x={860} y={1560} s={1.2} />
      </>
    ),
  },
  {
    from: T.servidor - 18, // both on the server
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0A1018 0%, #05070A 100%)" }} />
        {[0, 1, 2].map((r) => (
          <div key={r} style={{ position: "absolute", left: 240, top: 340 + r * 220, width: 600, height: 180, background: "#1C222C", border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}` }}>
            {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ position: "absolute", left: 40 + i * 40, top: 70, width: 18, height: 18, borderRadius: "50%", background: (Math.floor(f / 4) + i + r) % 3 === 0 ? GREEN : "#2E3A48" }} />)}
            <div style={{ position: "absolute", right: 30, top: 50, padding: "6px 16px", background: r === 1 ? JSY : PYB, color: r === 1 ? INK : PYY, fontFamily: px, fontSize: 34 }}>{r === 1 ? "JS" : "PY"}</div>
          </div>
        ))}
        <Title f={f} at={T.servidor - 15} top={150} size={74} text="Y EN EL SERVIDOR" />
      </>
    ),
  },
  {
    from: T.variables - 3, // variables: python box
    draw: (f) => (
      <>
        <Desk f={f} tone="#1A2A3E" />
        <Title f={f} at={T.variables} top={120} size={90} color={PYY} text="VARIABLES" />
        <Editor f={f} at={T.variables + 4} x={60} y={260} w={960} lang="py" size={52} lines={[{ at: T.nombre1, segs: [["nombre"], [" = "], ...(f >= T.ana ? ([['"Ana"', STR]] as Seg[]) : [])] }]} />
        <Box f={f} at={T.nombre1} x={350} y={620} label="nombre" value='"Ana"' color={STR} />
        {f >= T.listo ? <Title f={f} at={T.listo} top={1040} size={80} color={GREEN} text="¡Y LISTO!" /> : null}
        <Tanix f={f} x={880} y={1560} s={1.2} />
      </>
    ),
  },
  {
    from: T.js2 - 6, // variables: let / const
    draw: (f) => (
      <>
        <Desk f={f} tone="#2A2608" />
        <Editor
          f={f}
          at={T.js2 - 6}
          x={60}
          y={200}
          w={960}
          lang="js"
          size={50}
          lines={[
            { at: T.let, segs: [["let", KW], [" nombre = "], ['"Ana"', STR], [";"]] },
            { at: T.konst, segs: [["const", KW], [" edad = "], ["20", NUM], [";"]] },
          ]}
        />
        {f >= T.let ? <div style={{ position: "absolute", left: 100, top: 520, padding: "10px 24px", background: KW, color: INK, fontFamily: px, fontSize: 44, border: `5px solid ${INK}`, scale: String(pop(f, T.let)) }}>let = puede cambiar</div> : null}
        {f >= T.konst ? <div style={{ position: "absolute", left: 100, top: 640, padding: "10px 24px", background: "#FFFFFF", color: INK, fontFamily: px, fontSize: 44, border: `5px solid ${INK}`, scale: String(pop(f, T.konst)) }}>🔒 const = nunca cambia</div> : null}
        <Box f={f} at={T.konst + 4} x={350} y={820} label="edad" value="20" color={NUM} />
      </>
    ),
  },
  {
    from: T.sabe - 25, // the variable knows its type
    draw: (f) => (
      <>
        <Desk f={f} tone="#20183A" />
        <Title f={f} at={T.sabe - 20} top={130} size={64} text="LA VARIABLE SABE SOLA" />
        <Box f={f} at={T.sabe - 16} x={60} y={420} label="nombre" value='"Ana"' color={STR} tag="TEXTO" tagAt={T.texto} />
        <Box f={f} at={T.sabe - 10} x={640} y={420} label="edad" value="20" color={NUM} tag="NÚMERO" tagAt={T.numero} />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.comillas - 6, // double or single quotes: same thing
    draw: (f) => (
      <>
        <Duel f={f} at={T.comillas - 6} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
          <div style={{ padding: "10px 30px", background: "#FFFFFF", border: `8px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, fontFamily: mono, fontSize: 96, color: INK, scale: String(pop(f, T.dobles)), opacity: vis(pop(f, T.dobles)) }}>"Hola"</div>
          <div style={{ fontFamily: px, fontSize: 130, color: PYY, textShadow: `8px 8px 0 ${INK}`, scale: String(pop(f, T.dobles + 8)), opacity: vis(pop(f, T.dobles + 8)) }}>=</div>
          <div style={{ padding: "10px 30px", background: "#FFFFFF", border: `8px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, fontFamily: mono, fontSize: 96, color: INK, scale: String(pop(f, T.dobles + 12)), opacity: vis(pop(f, T.dobles + 12)) }}>'Hola'</div>
        </div>
        <Editor f={f} at={T.dobles} x={60} y={620} w={960} lang="py" size={44} lines={[{ at: T.dobles + 4, segs: [["print", FN], ["("], ["'Hola'", STR], [" == "], ['"Hola"', STR], [")"]] }]} out={{ at: T.dobles + 18, text: "True" }} />
        <Editor f={f} at={T.dobles + 6} x={60} y={1030} w={960} lang="js" size={44} lines={[{ at: T.dobles + 10, segs: [["console", FN], [".log("], ["'Hola'", STR], [" === "], ['"Hola"', STR], [");"]] }]} out={{ at: T.dobles + 24, text: "true" }} />
      </>
    ),
  },
  {
    from: T.pero - 3, // the backtick
    draw: (f) => (
      <>
        <Desk f={f} tone="#2A2608" />
        <Title f={f} at={T.tercera} top={120} size={70} color={JSY} text="LA TERCERA COMILLA" />
        <Key f={f} at={T.tercera} x={390} y={260} w={300} label="`" press={T.invertida} />
        <Editor
          f={f}
          at={T.invertida}
          x={60}
          y={500}
          w={960}
          lang="js"
          size={46}
          lines={[
            { at: T.invertida, segs: [["let", KW], [" nombre = "], ['"Ana"', STR], [";"]] },
            { at: T.invertida + 10, segs: [["console", FN], [".log("], ["`Hola, ", STR], ["${nombre}", PYY], ["`", STR], [");"]] },
          ]}
          out={{ at: T.invertida + 30, text: "Hola, Ana" }}
        />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.py2 - 3, // Python's f-string
    draw: (f) => (
      <>
        <Desk f={f} tone="#10263E" />
        <Title f={f} at={T.py2} top={120} size={70} color={PYY} text="PYTHON: UNA EFE" />
        <div style={{ position: "absolute", left: 540, top: 250, translate: "-50% 0", width: 220, height: 220, background: PYY, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: mono, fontSize: 180, color: PYB, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.efe)) }}>f</div>
        <Editor
          f={f}
          at={T.py2}
          x={60}
          y={560}
          w={960}
          lang="py"
          size={46}
          lines={[
            { at: T.py2 + 2, segs: [["nombre = "], ['"Ana"', STR]] },
            { at: T.efe, segs: [["print", FN], ["("], ["f", PYY], ['"Hola, ', STR], ["{nombre}", PYY], ['"', STR], [")"]] },
          ]}
          out={{ at: T.efe + 24, text: "Hola, Ana" }}
        />
      </>
    ),
  },
  {
    from: T.punto - 6, // the semicolon
    draw: (f) => (
      <>
        <Duel f={f} at={T.punto - 6} />
        <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", fontFamily: mono, fontSize: 300, color: JSY, textShadow: `12px 12px 0 ${INK}`, scale: String(pop(f, T.punto, 10)), rotate: `${Math.sin(f / 6) * 6}deg` }}>;</div>
        {f >= T.opcional ? <div style={{ position: "absolute", left: 620, top: 300, padding: "8px 22px", background: "#FFFFFF", border: `5px solid ${INK}`, fontFamily: px, fontSize: 46, color: INK, rotate: "8deg", scale: String(pop(f, T.opcional)) }}>OPCIONAL</div> : null}
        <Editor
          f={f}
          at={T.js3}
          x={60}
          y={1010}
          w={960}
          lang="js"
          size={44}
          lines={[
            { at: T.js3, segs: [["let", KW], [" a = "], ["5", NUM], [";", JSY]] },
            { at: T.js3 + 6, segs: [["let", KW], [" b = "], ["3", NUM], [f >= T.opcional ? "   // sin ; también corre" : ";", f >= T.opcional ? "#777" : JSY]] },
          ]}
        />
        {f >= T.py3 ? <div style={{ position: "absolute", left: 60, top: 560, width: 960, scale: String(pop(f, T.py3)) }}>
          <Editor f={f} at={T.py3} x={0} y={0} w={960} lang="py" size={44} lines={[{ at: T.py3, segs: [["a = "], ["5", NUM]] }, { at: T.py3 + 4, segs: [["b = "], ["3", NUM], ["   # sin punto y coma", "#777"]] }]} />
        </div> : null}
      </>
    ),
  },
  {
    from: T.funciones - 3, // Python function: def ... :
    draw: (f) => {
      const colon = f >= T.dos1;
      const block = f >= T.bloque;
      return (
        <>
          <Desk f={f} tone="#10263E" />
          <Title f={f} at={T.funciones} top={120} size={86} color={PYY} text="FUNCIONES" />
          <Editor
            f={f}
            at={T.funciones}
            x={60}
            y={300}
            w={960}
            lang="py"
            size={50}
            lines={[
              { at: T.def, segs: [["def", KW], [f >= T.def + 10 ? " saludar" : "", FN], [f >= T.parentesis ? "(nombre)" : ""], [colon ? ":" : "", PYY]] },
              { at: T.bloque, segs: [["    return", KW], [" "], ['f"Hola, {nombre}"', STR]] },
            ]}
          />
          {colon ? <div style={{ position: "absolute", left: 640, top: 360, width: 110, height: 110, borderRadius: "50%", border: `8px solid ${PYY}`, boxShadow: `0 0 30px ${PYY}`, scale: String(pop(f, T.dos1)) }} /> : null}
          {colon ? <Title f={f} at={T.dos1} top={640} size={70} color={PYY} text="LOS DOS PUNTOS" /> : null}
          {block ? <div style={{ position: "absolute", left: 90, top: 820, padding: "12px 26px", background: PYB, border: `5px solid ${INK}`, fontFamily: px, fontSize: 46, color: "#FFFFFF", scale: String(pop(f, T.bloque)) }}>AQUÍ EMPIEZA UN BLOQUE ↓</div> : null}
          <Tanix f={f} x={860} y={1560} s={1.2} />
        </>
      );
    },
  },
  {
    from: T.js4 - 3, // JavaScript function: braces
    draw: (f) => {
      const glow = f >= T.llaves1 ? 0.6 + 0.4 * Math.sin(f / 3) : 0;
      return (
        <>
          <Desk f={f} tone="#2A2608" />
          <Editor
            f={f}
            at={T.js4}
            x={60}
            y={300}
            w={960}
            lang="js"
            size={50}
            lines={[
              { at: T.func, segs: [["function", KW], [" saludar", FN], ["(nombre) "], ["{", glow ? JSY : "#EDEAF5"]] },
              { at: T.func + 8, segs: [["  return", KW], [" "], ["`Hola, ${nombre}`", STR], [";"]] },
              { at: T.func + 12, segs: [["}", glow ? JSY : "#EDEAF5"]] },
            ]}
          />
          {f >= T.llaves1 ? <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: mono, fontSize: 220, color: JSY, textShadow: `0 0 ${40 * glow}px ${JSY}, 10px 10px 0 ${INK}`, scale: String(pop(f, T.llaves1)) }}>{"{ }"}</div> : null}
          <Title f={f} at={T.llaves1} top={1080} size={70} color={JSY} text="ENTRE LLAVES" />
        </>
      );
    },
  },
  {
    from: T.prometi - 12, // indentation = Python's braces
    draw: (f) => (
      <>
        <Desk f={f} tone="#3A0A10" />
        <Title f={f} at={T.prometi - 8} top={110} size={70} color={RED} text="EL ERROR PROMETIDO" />
        <Editor f={f} at={T.espacios2 - 10} x={60} y={260} w={960} lang="py" size={50} dots lines={SAL_PY.map((segs, i) => ({ at: T.espacios2 - 6 + i * 4, segs }))} />
        {f >= T.espacios2 ? <div style={{ position: "absolute", left: 80, top: 430, width: 150, height: 80, border: `6px solid ${PYY}`, borderRadius: 10, scale: String(pop(f, T.espacios2)) }} /> : null}
        {f >= T.espacios2 + 6 ? <div style={{ position: "absolute", left: 90, top: 560, fontFamily: px, fontSize: 48, color: PYY, scale: String(pop(f, T.espacios2 + 6)) }}>↑ 4 ESPACIOS</div> : null}
        {f >= T.llaves2 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", scale: String(pop(f, T.llaves2)) }}>
            <span style={{ fontFamily: mono, fontSize: 120, color: PYY }}>····</span>
            <span style={{ fontFamily: px, fontSize: 120, color: "#FFFFFF" }}> = </span>
            <span style={{ fontFamily: mono, fontSize: 120, color: JSY }}>{"{ }"}</span>
          </div>
        ) : null}
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.si1 - 3, // return not indented → IndentationError
    draw: (f) => {
      const dx = -interpolate(f, [T.ret, T.ret + 12], [0, 4 * 30], clamp);
      return (
        <>
          <Desk f={f} tone="#3A0A10" />
          <Editor
            f={f}
            at={T.si1 - 3}
            x={60}
            y={200}
            w={960}
            lang="py"
            size={50}
            out={{ at: T.sangria - 4, text: "IndentationError", ok: false }}
            lines={[{ at: 0, segs: SAL_PY[0] }, { at: 0, segs: SAL_PY[1], dx }]}
          />
          <ErrorBox f={f} at={T.sangria} y={700} title="IndentationError:" msg={"expected an indented block\nafter function definition on line 1"} />
          <Title f={f} at={T.sangria + 4} top={1020} size={68} color={RED} text="ERROR DE SANGRÍA" />
        </>
      );
    },
  },
  {
    from: T.dejas - 6, // an extra space where it doesn't go → unexpected indent
    draw: (f) => (
      <>
        <Desk f={f} tone="#3A0A10" />
        <Editor
          f={f}
          at={T.dejas - 6}
          x={60}
          y={200}
          w={960}
          lang="py"
          size={52}
          dots
          lines={[
            { at: 0, segs: [["x = "], ["1", NUM]] },
            { at: 0, segs: [[f >= T.dejas + 4 ? "  print" : "print", FN], ["(x)"]] },
          ]}
        />
        {f >= T.dejas + 4 ? <div style={{ position: "absolute", left: 80, top: 345, width: 90, height: 80, border: `6px solid ${RED}`, borderRadius: 10, scale: String(pop(f, T.dejas + 4)) }} /> : null}
        <ErrorBox f={f} at={T.falla} y={620} title="IndentationError:" msg="unexpected indent" />
        <Tanix f={f} x={540} y={1560} s={1.4} />
      </>
    ),
  },
  {
    from: T.js5 - 6, // JavaScript doesn't care
    draw: (f) => (
      <>
        <Desk f={f} tone="#0A2A18" />
        <Editor
          f={f}
          at={T.js5 - 6}
          x={60}
          y={220}
          w={960}
          lang="js"
          size={48}
          lines={SAL_JS.map((segs, i) => ({ at: 0, segs: i === 1 ? [[segs[0][0].trim(), KW], ...segs.slice(1)] : segs, dx: i === 1 ? -interpolate(f, [T.izquierda - 20, T.izquierda], [0, 0], clamp) : 0 }))}
          out={{ at: T.igual - 10, text: "Hola, Ana" }}
        />
        <Title f={f} at={T.izquierda} top={760} size={64} color={JSY} text="TODO PEGADO A LA IZQUIERDA" />
        {f >= T.igual ? <Title f={f} at={T.igual} top={900} size={90} color={GREEN} text="¡Y CORRE!" /> : null}
        <Tanix f={f} x={540} y={1560} s={1.4} />
      </>
    ),
  },
  {
    from: T.estas - 6, // follow
    draw: (f) => {
      const done = f >= T.sigue + 8;
      return (
        <>
          <Duel f={f} at={T.estas - 6} />
          <div style={{ position: "absolute", left: 190, top: 420, width: 700, height: 180, borderRadius: 90, background: done ? "#2A2A33" : JSY, color: done ? "#FFFFFF" : INK, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 84, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.estas) * (f >= T.sigue && f < T.sigue + 8 ? 0.93 : 1)) }}>{done ? "SIGUIENDO ✔" : "SEGUIR"}</div>
          <Title f={f} at={T.estas} top={200} size={68} text="SIGUE A TANOSOFT" />
          <Tanix f={f} x={540} y={1450} s={2.0} />
        </>
      );
    },
  },
  {
    from: T.cual - 3, // which is harder?
    draw: (f) => (
      <>
        <Desk f={f} tone="#2A1A3A" />
        <Title f={f} at={T.cual} top={300} size={100} text="¿CUÁL ES" />
        <Title f={f} at={T.cual + 6} top={420} size={110} color={RED} text="MÁS DIFÍCIL?" />
        <Tanix f={f} x={540} y={1450} s={2.0} />
      </>
    ),
  },
  {
    from: T.mira - 3, // "5" + 3
    draw: (f) => (
      <>
        <Duel f={f} />
        <Editor f={f} at={T.mira} x={60} y={200} w={960} lang="py" size={50} lines={[{ at: T.mira + 4, segs: [["print", FN], ["("], ['"5"', STR], [" + "], ["3", NUM], [")"]] }]} out={{ at: T.seco, text: "TypeError: can only concatenate\nstr (not \"int\") to str", ok: false }} />
        {f >= T.seco ? <div style={{ position: "absolute", left: 800, top: 120, width: 200, height: 200, background: RED, clipPath: "polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)", fontFamily: px, fontSize: 52, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.seco)) }}>ALTO</div> : null}
        <Editor f={f} at={T.js6} x={60} y={1000} w={960} lang="js" size={50} lines={[{ at: T.js6 + 4, segs: [["console", FN], [".log("], ['"5"', STR], [" + "], ["3", NUM], [");"]] }]} out={{ at: T.cincuenta, text: "53   🤨" }} />
      </>
    ),
  },
  {
    from: T.porEso - 3, // Python reads like simple English
    draw: (f) => (
      <>
        <Desk f={f} tone="#10263E" />
        <Title f={f} at={T.porEso} top={120} size={60} text="PARA EMPEZAR, SUELEN RECOMENDAR" />
        <Word f={f} at={T.porEso + 6} text="PYTHON" bg={PYB} color={PYY} x={540} y={240} size={90} />
        <Editor
          f={f}
          at={T.ingles - 6}
          x={60}
          y={460}
          w={960}
          lang="py"
          size={46}
          lines={[
            { at: T.ingles - 4, segs: [["if", KW], [" edad > "], ["18", NUM], [":"]] },
            { at: T.ingles, segs: [["    print", FN], ["("], ['"Puedes entrar"', STR], [")"]] },
          ]}
        />
        {f >= T.ingles + 6 ? <div style={{ position: "absolute", left: 80, top: 760, width: 920, fontFamily: sans, fontWeight: 700, fontSize: 46, color: "#FFFFFF", fontStyle: "italic", opacity: pop(f, T.ingles + 6) }}>«si edad mayor que 18: muestra "Puedes entrar"»</div> : null}
        {f >= T.avisa ? <div style={{ position: "absolute", left: 80, top: 900, padding: "14px 28px", background: PYY, border: `5px solid ${INK}`, fontFamily: px, fontSize: 48, color: INK, scale: String(pop(f, T.avisa)) }}>⚠ TE AVISA SI ALGO NO CUADRA</div> : null}
        <Tanix f={f} x={860} y={1560} s={1.2} />
      </>
    ),
  },
  {
    from: T.consejo - 3, // verdict: the fork in the road
    draw: (f) => {
      const join = ease(f, T.logica, T.logica + 20);
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #7FB3D5 0%, #CFE6F2 55%, #5E8C3A 55%, #3F6B26 100%)" }} />
          <svg width="1080" height="1920" style={{ position: "absolute" }}>
            <path d={`M540 1920 L540 1400 L${300 + 240 * join} 1060`} stroke="#555" strokeWidth={140} fill="none" />
            <path d={`M540 1400 L${780 - 240 * join} 1060`} stroke="#555" strokeWidth={140} fill="none" />
          </svg>
          {[["PÁGINAS Y APPS", "JavaScript", JSY, INK, 130, T.paginas, -4], ["DATOS E IA", "Python", PYB, PYY, 600, T.datos2, 4]].map(([a, b, bg, c, x, at, r]) => (
            <div key={a as string} style={{ position: "absolute", left: x as number, top: 640, width: 360, padding: 20, background: bg as string, border: `7px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, rotate: `${r}deg`, scale: String(pop(f, at as number)), textAlign: "center", opacity: 1 - join * 0.6 }}>
              <div style={{ fontFamily: px, fontSize: 40, color: c as string }}>{a as string}</div>
              <div style={{ fontFamily: px, fontSize: 56, color: c as string }}>→ {b as string}</div>
            </div>
          ))}
          <Title f={f} at={T.consejo} top={150} size={80} color={INK} text="MI CONSEJO" />
          {f >= T.logica ? <Title f={f} at={T.logica} top={960} size={66} text="LA LÓGICA ES LA MISMA" /> : null}
        </>
      );
    },
  },
  {
    from: T.negocio - 6, // sale
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={sunburst} x={540} y={560} scale={9} at={T.negocio} opts={{ palette: ["#3a0c18", WINE, "#a8344f", PYB, PYY, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", scale: String(pop(f, T.negocio, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}>
            <TanoMark size={240} />
          </div>
        </div>
        <Title f={f} at={T.negocio} top={150} size={60} text="¿TU NEGOCIO NECESITA UN PROGRAMA?" />
        <Title f={f} at={T.medida} top={860} size={84} color={PYY} text="SOFTWARE A TU MEDIDA" />
        <Title f={f} at={T.medida + 10} top={980} size={50} text="tanosoft.onrender.com" />
        <Tanix f={f} x={540} y={1560} s={1.4} />
      </>
    ),
  },
  {
    from: T.ahora - 3, // the exam, question by question, then all three held
    draw: (f) => {
      const qs: [number, string, React.ReactNode][] = [
        [T.uno, "¿Qué muestra en JavaScript?", <Line key="1" size={40} segs={[["console", FN], [".log("], ['"2"', STR], [" + "], ["2", NUM], [");"]]} />],
        [T.dos2, "¿Qué le falta a esta línea de Python?", <Line key="2" size={40} segs={[["if", KW], [" edad > "], ["18", NUM], ["  ", "#FFFFFF"], ["?", RED]]} />],
        [T.tres, "¿Qué palabra crea una función en Python?", <Line key="3" size={40} segs={[["___", RED], [" saludar", FN], ["(nombre):"]]} />],
      ];
      return (
        <>
          <Desk f={f} tone="#2A2410" />
          <Title f={f} at={T.ahora} top={110} size={84} color={PYY} text="EXAMEN" />
          {qs.map(([at, q, code], i) => (
            <div key={i} style={{ position: "absolute", left: 50, top: 260 + i * 390, width: 980, height: 350, background: "#FFFDF4", border: `7px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, opacity: f >= at ? 1 : 0, scale: String(pop(f, at)), padding: "22px 30px", boxSizing: "border-box" }}>
              <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                <div style={{ width: 80, height: 80, background: RED, color: "#FFFFFF", fontFamily: px, fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center", border: `5px solid ${INK}` }}>{i + 1}</div>
                <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 44, color: INK, flex: 1, lineHeight: 1.1 }}>{q}</div>
              </div>
              <div style={{ marginTop: 26, padding: "14px 22px", background: "#14121C", borderRadius: 10 }}>{code}</div>
            </div>
          ))}
          {f >= T.responde ? <div style={{ position: "absolute", left: 0, right: 0, top: 1440, textAlign: "center", fontFamily: px, fontSize: 56, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}`, scale: String(pop(f, T.responde)) }}>RESPONDE: 1… 2… 3…</div> : null}
        </>
      );
    },
  },
  {
    from: T.fijo - 15, // comments + next episode + like
    draw: (f) => (
      <>
        <Desk f={f} tone="#2A0A18" />
        <CommentBubble text="1) ___  2) ___  3) ___" user="tu_examen" x={540} y={300} at={T.fijo - 10} color={PYY} tilt={-2} width={820} />
        {f >= T.letra - 25 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", scale: String(pop(f, T.letra - 25)) }}>
            <div style={{ fontFamily: px, fontSize: 52, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>PRÓXIMO VIDEO</div>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 190, color: PYY, lineHeight: 1.1, textShadow: `8px 8px 0 ${INK}` }}>Aa</div>
            <div style={{ fontFamily: px, fontSize: 62, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>LA LETRA TAMBIÉN VENDE</div>
          </div>
        ) : null}
        {f >= T.dale ? <Title f={f} at={T.dale} top={1130} size={68} color={PYY} text="¡LIKE Y SÍGUENOS!" /> : null}
        <Tanix f={f} x={540} y={1560} s={1.2} />
      </>
    ),
  },
  {
    from: VOICE_END,
    draw: (f) => (
      <>
        <Duel f={f} at={VOICE_END} />
        <PixelFx fx={sunburst} x={540} y={760} scale={9} at={VOICE_END} opts={{ palette: ["#1d3f63", PYB, "#6fa8dc", JSY, "#fff3a0", "#fffbe0", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", scale: String(pop(f, VOICE_END, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={260} />
          </div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={70} text="¿PYTHON O JAVASCRIPT?" />
        <Title f={f} at={VOICE_END + 16} top={1000} size={64} color={JSY} text="CUÉNTAME CUÁL ELEGISTE" />
        <PixelFx fx={confetti} x={540} y={900} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1580} s={1.1} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: a code bracket that slams shut and opens again
const Slam: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -4 || t > 5) return null;
  const close = t < 0 ? interpolate(t, [-4, 0], [0, 1]) : interpolate(t, [0, 5], [1, 0]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540 * close, height: 1920, background: PYB, borderRight: `14px solid ${PYY}` }} />
      <div style={{ position: "absolute", right: 0, top: 0, width: 540 * close, height: 1920, background: "#1A1A1A", borderLeft: `14px solid ${JSY}` }} />
    </AbsoluteFill>
  );
};

export const PyVsJs: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <Slam key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-py-vs-js/voz.wav")} />
      <Audio src={staticFile("music/tech.mp3")} volume={(fr) => interpolate(fr, [0, 20, PY_VS_JS_TOTAL - 50, PY_VS_JS_TOTAL], [0, 0.08, 0.08, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 3} src="whoosh_1.wav" volume={0.14} />)}
      <Sfx at={T.js0} src="impact_1.wav" volume={0.35} />
      <Sfx at={T.examen} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.error1} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.espacios + 4} src="click_1.wav" volume={0.45} />
      <Sfx at={T.nombre1} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.invertida} src="click_1.wav" volume={0.4} />
      <Sfx at={T.def} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.dos1} src="pop_2.wav" volume={0.4} />
      <Sfx at={T.sangria} src="subdrop_1.wav" volume={0.35} />
      <Sfx at={T.falla} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.igual} src="pop_3.wav" volume={0.4} />
      <Sfx at={T.sigue} src="click_1.wav" volume={0.45} />
      <Sfx at={T.seco} src="impact_1.wav" volume={0.35} />
      <Sfx at={T.cincuenta} src="pop_1.wav" volume={0.4} />
      <Sfx at={T.uno} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.dos2} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.tres} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.fijo - 10} src="notify_2.wav" volume={0.35} />
    </AbsoluteFill>
  );
};

// First frame (cover)
export const MiniPyVsJs: React.FC = () => (
  <AbsoluteFill>
    <Duel f={30} />
    <div style={{ position: "absolute", left: 540, top: 300, translate: "-50% 0", padding: "8px 34px", background: PYY, color: PYB, fontFamily: px, fontSize: 140, border: `9px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, rotate: "-4deg" }}>PYTHON</div>
    <div style={{ position: "absolute", left: 540, top: 1100, translate: "-50% 0", padding: "8px 34px", background: JSY, color: INK, fontFamily: px, fontSize: 116, border: `9px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, rotate: "3deg" }}>JAVASCRIPT</div>
    <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", fontFamily: px, fontSize: 200, color: "#FFFFFF", textShadow: `10px 10px 0 ${INK}` }}>VS</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: px, fontSize: 70, color: "#FFFFFF", textShadow: `6px 6px 0 ${INK}` }}>¿CUÁL APRENDO?</div>
    <Img src={staticFile("tanix/v2/pose-11.png")} style={{ position: "absolute", left: 540, bottom: 120, translate: "-50% 0", scale: "1.5", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
