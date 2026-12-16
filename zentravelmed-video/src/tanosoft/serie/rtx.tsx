// TanoSoft: ¿Cómo leer el nombre de una RTX? (user's request, 2026-12-16). Warning hook + topic question.
// Teaching path (comprehension first): clay T-shirts with a tag = year of the collection + size → the name RTX 40 70:
// 40 = generation (year), 70 = tier (size), RTX/Ti/SUPER = letters → TANIX's error (3080 vs 4060) → mid-video reward:
// the laptop trap (4090 Laptop ≈ 4070 Ti desktop) → Task Manager → FAQ → sale → cheat sheet → challenge 5050 vs 4070.
// One colour per idea in every shot: generation blue, tier orange, letters green, laptop trap red. Brands only as names and colours.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-rtx.json";
import { clamp, TanoMark } from "../gitgithub";

const L = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
const px = loadPixel("normal", { weights: ["700"], ...L }).fontFamily;
const clay = loadFredoka("normal", { weights: ["700"], ...L }).fontFamily;

const INK = "#07060A";
const WINE = "#7B1E33";
const YEL = "#FFC72C";
const RED = "#E8262B";
const PAPER = "#F7F3EA";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const RTX_TOTAL = VOICE_END + END_HOLD;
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
  significan: cue("significan"), numeros: cue("números"), n4060: cue("¿4060"), n5070: cue("5070"), cual: cue("cuál"), chuleta: cue("chuleta"),
  amigo: cue("amigo"), n3080: cue("3080"), n4060b: cue("4060"), pense: cue("pensé"), cuarenta0: cue("Cuarenta"), verdad: cue("¿verdad"),
  equivoque: cue("equivoqué"), portatiles0: cue("portátiles"), trampa0: cue("trampa"),
  imagina: cue("Imagina"), ano0: cue("año"), talla0: cue("talla."), una: cue("Una"), s0: cue("S,"), pequena: cue("pequeña"), ser: cue("Ser"),
  tarjetas: cue("tarjetas"), n4070a: cue("4070"), primeros: cue("primeros"), generacion: cue("generación"),
  veinte: cue("veinte"), treinta: cue("treinta"), cuarenta1: cue("cuarenta"), cincuenta0: cue("cincuenta"),
  ultimos: cue("últimos"), setenta0: cue("setenta,"), gama: cue("gama"),
  cincuenta1: cue("Cincuenta"), sesenta0: cue("sesenta"), setenta1: cue("setenta"), ochenta0: cue("ochenta"), noventa: cue("noventa"),
  letras: cue("¿Y"), nucleos: cue("núcleos"), trazado: cue("trazado"), luces: cue("luces"), sombras: cue("sombras"), reflejos: cue("reflejos"),
  ti: cue("Ti"), reforzadas: cue("reforzadas"), n4070ti: cue("4070"), n4070n: cue("4070"),
  guarda: cue("Guarda"), portatiles1: cue("portátiles"),
  volvamos: cue("Volvamos"), n3080b: cue("3080"), vieja: cue("vieja"), ochenta1: cue("ochenta"), n4060c: cue("4060"), sesenta1: cue("sesenta"),
  pruebas: cue("pruebas"), veinticuatro: cue("veinticuatro"), eso: cue("Eso"), energia0: cue("energía"), leccion: cue("Lección"), talla1: cue("talla,"), ano1: cue("año."),
  ahora: cue("ahora"), etiqueta: cue("etiqueta"), n4090: cue("4090"), chip: cue("chip"), energia1: cue("energía"), parecido: cue("parecido"), nombre: cue("nombre"), laptop: cue("Laptop"),
  tienes: cue("tienes"), windows: cue("Windows"), control: cue("control"), shift: cue("shift"), escape: cue("escape"), entra: cue("Entra"), rendimiento: cue("Rendimiento"), gpu: cue("GPU"), arriba: cue("Arriba"),
  preguntas: cue("preguntas"), sesenta2: cue("sesenta"), no1: cue("No"), gtx: cue("GTX"), no2: cue("No"),
  tanosoft: cue("TanoSoft"), grande: cue("grande"), necesita: cue("necesita"), medida: cue("medida"),
  aqui: cue("Aquí"), captura: cue("captura"),
  reto: cue("Reto"), n5050: cue("5050"), n4070r: cue("4070"), potente: cue("potente"), comentarios: cue("comentarios"),
  cuentame: cue("cuéntame"), escribe: cue("Escribe"), ano2: cue("año"), sigueme: cue("Sígueme"),
};

const POSES: [number, number][] = [
  [0, 9], [T.significan, 11], [T.cual, 5], [T.chuleta, 22], [T.amigo, 4], [T.pense, 12], [T.equivoque, 9],
  [T.imagina, 6], [T.ser, 12], [T.letras, 11], [T.guarda, 18], [T.volvamos, 5], [T.leccion, 13], [T.ahora, 9],
  [T.tienes, 4], [T.preguntas, 11], [T.tanosoft, 17], [T.aqui, 22], [T.reto, 2], [T.cuentame, 6], [T.sigueme, 18], [VOICE_END, 21],
];
const poseFor = (f: number) => {
  let cur = { from: 0, pose: 11 };
  for (const [from, pose] of POSES) if (f >= from - 3) cur = { from: from - 3, pose };
  return cur;
};
const Tanix: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 1.4 }) => {
  const cur = poseFor(f);
  const t = f - cur.from;
  const pp = Math.exp(-t / 5) * Math.cos(t * 0.8);
  const o = openAt(f);
  const bob = -o * 14 + Math.sin(f / 14) * 3;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: "absolute", left: -55 * s, top: -8 * s, width: 110 * s, height: 14 * s, borderRadius: "50%", background: "rgba(0,0,0,0.35)" }} />
      <Img src={staticFile(`tanix/v2/pose-${String(cur.pose).padStart(2, "0")}.png`)} style={{ position: "absolute", bottom: -bob, left: 0, translate: "-50% 0", scale: `${s * (1 - 0.1 * pp)} ${s * (1 + 0.1 * pp)}`, transformOrigin: "50% 100%", rotate: `${Math.sin(f / 11) * 1.5 + o * 1.5}deg`, imageRendering: "pixelated" }} />
    </div>
  );
};

const pop = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const vis = (p: number) => (p > 0.02 ? 1 : 0);
const PopIn: React.FC<{ f: number; at: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ f, at, style, children }) => {
  const p = pop(f, at);
  return <div style={{ position: "absolute", ...style, scale: String(p), opacity: vis(p) }}>{children}</div>;
};

const Title: React.FC<{ f: number; at: number; text: string; top: number; size?: number; color?: string; font?: string }> = ({ f, at, text, top, size = 80, color = "#FFFFFF", font = px }) => {
  const p = pop(f, at, 8);
  return <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: "center", fontFamily: font, fontSize: size, lineHeight: 1.05, color, textShadow: `6px 6px 0 ${INK}`, scale: String(p), opacity: vis(p) }}>{text}</div>;
};

const Subtitulos: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const ws = boca.words;
  const i = ws.findIndex((w) => t >= w.start - 0.05 && t < w.end + 0.25);
  if (i < 0) return null;
  const g0 = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1610, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 58, lineHeight: 1.15, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}, -2px -2px 0 ${INK}, 0 0 14px ${INK}` }}>
      {ws.slice(g0, g0 + 4).map((w, k) => <span key={k} style={{ color: g0 + k === i ? YEL : "#FFFFFF" }}>{w.w} </span>)}
    </div>
  );
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.3 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

const Bg: React.FC<{ f: number; tone: string }> = ({ f, tone }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 28%, ${tone} 0%, #06070B 80%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.04) 2px, transparent 2px)", backgroundSize: "60px 60px", translate: `0 ${(f * 0.7) % 60}px` }} />
  </AbsoluteFill>
);


// one colour per idea, the same in every shot: generation = blue, tier (talla) = orange, letters = green, laptop trap = red
const GEN = "#3C8CFF";
const GAMA = "#FF8A1F";
const LET = "#76B900";
const CARD = "#2B2F3A";

type Shot = { from: number; draw: (f: number) => React.ReactNode };

// a name split into coloured pieces; dim pieces fade back so one piece is explained at a time
const NamePlate: React.FC<{ segs: [string, string][]; size?: number; top: number; lit?: number[]; f?: number; at?: number }> = ({ segs, size = 150, top, lit, f = 0, at = -99 }) => {
  const p = pop(f, at, 8);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", gap: size * 0.2, justifyContent: "center", fontFamily: clay, fontSize: size, lineHeight: 1, scale: String(p), opacity: vis(p) }}>
      {segs.map(([t, c], i) => {
        const on = !lit || lit.includes(i);
        return (
          <span key={i} style={{ color: c, textShadow: `${size * 0.05}px ${size * 0.05}px 0 ${INK}`, opacity: on ? 1 : 0.22, padding: "4px 18px", borderRadius: 20, border: on && lit ? `6px solid ${c}` : "6px solid transparent", background: on && lit ? "rgba(255,255,255,0.06)" : "transparent" }}>{t}</span>
        );
      })}
    </div>
  );
};

// clay graphics card with spinning fans and a paper label
const GpuCard: React.FC<{ f: number; x: number; y: number; w?: number; label: React.ReactNode; tone?: string; fans?: number; at?: number }> = ({ f, x, y, w = 440, label, tone = CARD, fans = 2, at = -99 }) => {
  const h = w * 0.42;
  const d = h * 0.66;
  const p = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, scale: String(p), opacity: vis(p) }}>
      <div style={{ position: "absolute", inset: 0, background: tone, border: `8px solid ${INK}`, borderRadius: w * 0.05, boxShadow: `12px 12px 0 ${INK}, inset -14px -14px 0 rgba(0,0,0,0.2)` }} />
      {Array.from({ length: fans }, (_, i) => (
        <div key={i} style={{ position: "absolute", top: h * 0.12, left: (w / fans) * i + (w / fans - d) / 2, width: d, height: d, borderRadius: "50%", background: "#11131A", border: `6px solid ${INK}`, overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, rotate: `${f * 14 + i * 40}deg`, background: "conic-gradient(#6B7286 0 22deg, transparent 22deg 72deg, #6B7286 72deg 94deg, transparent 94deg 144deg, #6B7286 144deg 166deg, transparent 166deg 216deg, #6B7286 216deg 238deg, transparent 238deg 288deg, #6B7286 288deg 310deg, transparent 310deg)" }} />
          <div style={{ position: "absolute", left: "36%", top: "36%", width: "28%", height: "28%", borderRadius: "50%", background: "#9AA0AE", border: `4px solid ${INK}` }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: w * 0.08, right: w * 0.08, top: h + 22, textAlign: "center", padding: "10px 0", background: PAPER, border: `6px solid ${INK}`, borderRadius: 14, fontFamily: clay, fontSize: w * 0.13, color: INK, boxShadow: `6px 6px 0 ${INK}` }}>{label}</div>
    </div>
  );
};

// clay T-shirt: the tag carries the year (blue) and the size (orange)
const SHIRT = "M60 22 L86 10 Q100 30 114 10 L140 22 L192 58 L166 96 L150 84 L150 192 L50 192 L50 84 L34 96 L8 58 Z";
const Shirt: React.FC<{ x: number; y: number; s: number; color: string; year?: string; size?: string; at?: number; f?: number; crossed?: number }> = ({ x, y, s, color, year, size, at = -99, f = 0, crossed = 0 }) => {
  const p = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x - 100 * s, top: y - 200 * s, width: 200 * s, height: 200 * s, scale: String(p), opacity: vis(p), transformOrigin: "50% 100%" }}>
      <svg viewBox="0 0 200 200" width={200 * s} height={200 * s} style={{ overflow: "visible" }}>
        <path d={SHIRT} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M58 180 L142 180" stroke="rgba(0,0,0,0.18)" strokeWidth={10} />
        {year ? (
          <g>
            <rect x={62} y={70} width={76} height={34} rx={8} fill={GEN} stroke={INK} strokeWidth={4} />
            <text x={100} y={96} textAnchor="middle" fontFamily={clay} fontSize={24} fill="#FFFFFF">{year}</text>
          </g>
        ) : null}
        {size ? (
          <g>
            <rect x={70} y={112} width={60} height={34} rx={8} fill={GAMA} stroke={INK} strokeWidth={4} />
            <text x={100} y={138} textAnchor="middle" fontFamily={clay} fontSize={24} fill={INK}>{size}</text>
          </g>
        ) : null}
        {crossed > 0 ? <path d="M20 20 L180 180 M180 20 L20 180" stroke={RED} strokeWidth={16} strokeLinecap="round" strokeDasharray={460} strokeDashoffset={460 * (1 - crossed)} /> : null}
      </svg>
    </div>
  );
};

// arrow that draws itself from (x1,y1) to (x2,y2)
const Arrow: React.FC<{ f: number; at: number; x1: number; y1: number; x2: number; y2: number; color: string }> = ({ f, at, x1, y1, x2, y2, color }) => {
  const p = interpolate(f, [at, at + 10], [0, 1], clamp);
  if (p <= 0) return null;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const hx = (a: number) => ex - 34 * Math.cos(ang + a);
  const hy = (a: number) => ey - 34 * Math.sin(ang + a);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={INK} strokeWidth={20} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={10} strokeLinecap="round" />
      <path d={`M${hx(0.5)} ${hy(0.5)} L${ex} ${ey} L${hx(-0.5)} ${hy(-0.5)}`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// simple label box
const Tag: React.FC<{ f: number; at: number; x: number; y: number; w: number; color: string; text: React.ReactNode; size?: number; dark?: boolean }> = ({ f, at, x, y, w, color, text, size = 46, dark }) => (
  <PopIn f={f} at={at} style={{ left: x, top: y }}>
    <div style={{ width: w, padding: "16px 10px", boxSizing: "border-box", textAlign: "center", background: color, border: `7px solid ${INK}`, borderRadius: 20, boxShadow: `9px 9px 0 ${INK}`, fontFamily: clay, fontSize: size, lineHeight: 1.1, color: dark ? INK : "#FFFFFF" }}>{text}</div>
  </PopIn>
);

// horizontal bar that grows to its value
const Bar: React.FC<{ f: number; at: number; y: number; label: string; value: number; max: number; color: string; text: string }> = ({ f, at, y, label, value, max, color, text }) => {
  const p = interpolate(f, [at, at + 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const w = 640 * (value / max) * p;
  return (
    <div style={{ position: "absolute", left: 70, top: y, opacity: f >= at - 2 ? 1 : 0 }}>
      <div style={{ fontFamily: clay, fontSize: 54, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}`, marginBottom: 10 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: Math.max(20, w), height: 90, background: color, border: `7px solid ${INK}`, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}` }} />
        <div style={{ fontFamily: px, fontSize: 56, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}`, opacity: p > 0.9 ? 1 : 0 }}>{text}</div>
      </div>
    </div>
  );
};

// clay laptop and desktop tower
const Laptop: React.FC<{ x: number; y: number; w?: number; label?: React.ReactNode }> = ({ x, y, w = 420, label }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 0.78 }}>
    <div style={{ position: "absolute", left: w * 0.08, top: 0, width: w * 0.84, height: w * 0.56, background: "#3A3F4E", border: `8px solid ${INK}`, borderRadius: 18 }}>
      <div style={{ position: "absolute", inset: 14, background: "linear-gradient(160deg, #1D2B4A, #0D1324)", borderRadius: 8 }} />
    </div>
    <div style={{ position: "absolute", left: 0, top: w * 0.56, width: w, height: w * 0.1, background: "#9AA0AE", border: `8px solid ${INK}`, borderRadius: "0 0 24px 24px" }} />
    {label ? <div style={{ position: "absolute", left: 0, right: 0, top: w * 0.72, textAlign: "center", fontFamily: clay, fontSize: w * 0.1, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>{label}</div> : null}
  </div>
);
const Tower: React.FC<{ f: number; x: number; y: number; h?: number; label?: React.ReactNode }> = ({ f, x, y, h = 460, label }) => (
  <div style={{ position: "absolute", left: x, top: y, width: h * 0.55, height: h }}>
    <div style={{ position: "absolute", inset: 0, background: "#3A3F4E", border: `8px solid ${INK}`, borderRadius: 22, boxShadow: `10px 10px 0 ${INK}` }} />
    {[0, 1].map((i) => (
      <div key={i} style={{ position: "absolute", left: h * 0.1, top: h * 0.12 + i * h * 0.36, width: h * 0.3, height: h * 0.3, borderRadius: "50%", background: "#11131A", border: `5px solid ${INK}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, rotate: `${f * 14}deg`, background: "conic-gradient(#6B7286 0 30deg, transparent 30deg 120deg, #6B7286 120deg 150deg, transparent 150deg 240deg, #6B7286 240deg 270deg, transparent 270deg)" }} />
      </div>
    ))}
    {label ? <div style={{ position: "absolute", left: -60, right: -60, top: h + 24, textAlign: "center", fontFamily: clay, fontSize: 48, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>{label}</div> : null}
  </div>
);

// energy meter in watts
const Watts: React.FC<{ f: number; at: number; x: number; y: number; value: number; max: number; text: string; color: string }> = ({ f, at, x, y, value, max, text, color }) => {
  const p = interpolate(f, [at, at + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 120, height: 420, opacity: f >= at - 2 ? 1 : 0 }}>
      <div style={{ position: "absolute", inset: 0, background: "#1A1C24", border: `7px solid ${INK}`, borderRadius: 24 }} />
      <div style={{ position: "absolute", left: 12, right: 12, bottom: 12, height: (420 - 24) * (value / max) * p, background: color, borderRadius: 14 }} />
      <div style={{ position: "absolute", left: -80, right: -80, top: 440, textAlign: "center", fontFamily: px, fontSize: 48, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>⚡ {text}</div>
    </div>
  );
};

// keyboard key
const Key: React.FC<{ f: number; at: number; x: number; y: number; w: number; label: string }> = ({ f, at, x, y, w, label }) => {
  const down = f >= at && f < at + 10;
  const p = pop(f, T.windows);
  return (
    <div style={{ position: "absolute", left: x, top: y + (down ? 14 : 0), width: w, height: 170, scale: String(p), opacity: vis(p) }}>
      <div style={{ position: "absolute", inset: 0, background: f >= at ? YEL : "#E6E2D8", border: `8px solid ${INK}`, borderRadius: 26, boxShadow: down ? `0 4px 0 ${INK}` : `0 18px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: clay, fontSize: 60, color: INK }}>{label}</div>
    </div>
  );
};

const Chuleta: React.FC<{ blur?: number }> = ({ blur = 0 }) => (
  <div style={{ position: "absolute", left: 80, top: 230, width: 920, background: PAPER, border: `9px solid ${INK}`, borderRadius: 26, boxShadow: `16px 16px 0 ${INK}`, padding: "34px 40px", boxSizing: "border-box", filter: blur ? `blur(${blur}px)` : undefined, rotate: "-1deg" }}>
    <div style={{ fontFamily: px, fontSize: 56, color: INK, textAlign: "center", marginBottom: 22 }}>CÓMO LEER UNA RTX</div>
    <div style={{ display: "flex", justifyContent: "center", gap: 18, fontFamily: clay, fontSize: 110, lineHeight: 1, marginBottom: 26 }}>
      <span style={{ color: LET, textShadow: `4px 4px 0 ${INK}` }}>RTX</span>
      <span style={{ color: GEN, textShadow: `4px 4px 0 ${INK}` }}>40</span>
      <span style={{ color: GAMA, textShadow: `4px 4px 0 ${INK}` }}>70</span>
      <span style={{ color: LET, textShadow: `4px 4px 0 ${INK}` }}>Ti</span>
    </div>
    {[
      [GEN, "40 = año (generación)", "20 · 2018   30 · 2020   40 · 2022   50 · 2025"],
      [GAMA, "70 = talla (gama)", "50 básica · 60 popular · 70/80 fuertes · 90 tope"],
      [LET, "RTX · Ti · SUPER", "trazado de rayos · versión reforzada"],
      [RED, "⚠ «Laptop GPU»", "la de portátil rinde menos que la de escritorio"],
    ].map(([c, a, b], i) => (
      <div key={i} style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 20 }}>
        <div style={{ width: 34, height: 34, marginTop: 8, borderRadius: 10, background: c, border: `5px solid ${INK}`, flex: "none" }} />
        <div>
          <div style={{ fontFamily: clay, fontSize: 46, color: INK }}>{a}</div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#4A4554" }}>{b}</div>
        </div>
      </div>
    ))}
    <div style={{ fontFamily: clay, fontSize: 44, color: WINE, textAlign: "center", marginTop: 6 }}>1.º mira la talla · 2.º mira el año</div>
  </div>
);

const SHOTS: Shot[] = [
  {
    from: 0, // hook (warning): before buying, look at this
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A1016" />
        <PopIn f={f} at={0} style={{ left: 290, top: 170 }}>
          <div style={{ width: 500, height: 500, background: RED, border: `12px solid ${INK}`, clipPath: "polygon(30% 0, 70% 0, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0 70%, 0 30%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 130, color: "#FFFFFF" }}>¡ALTO!</div>
        </PopIn>
        <GpuCard f={f} x={300} y={760} w={480} at={20} label="$$$ 🛒" />
        <Title f={f} at={34} top={1140} size={66} color={YEL} text="ANTES DE COMPRAR, MIRA ESTO" />
        <Tanix f={f} x={170} y={1560} s={0.9} />
      </>
    ),
  },
  {
    from: T.significan - 3, // what do the numbers and letters mean?
    draw: (f) => (
      <>
        <Bg f={f} tone="#10203A" />
        <Title f={f} at={T.significan} top={210} size={72} text="¿QUÉ SIGNIFICA CADA PARTE?" />
        <NamePlate f={f} at={T.significan + 4} top={520} size={190} segs={[["RTX", LET], ["40", GEN], ["60", GAMA]]} />
        {[0, 1, 2].map((i) => (
          <PopIn key={i} f={f} at={T.numeros + i * 5} style={{ left: [175, 505, 750][i], top: 800 }}>
            <div style={{ fontFamily: px, fontSize: 130, color: [LET, GEN, GAMA][i], textShadow: `6px 6px 0 ${INK}`, rotate: `${Math.sin(f / 6 + i) * 8}deg` }}>?</div>
          </PopIn>
        ))}
        <Tanix f={f} x={540} y={1560} s={1} />
      </>
    ),
  },
  {
    from: T.n4060 - 3, // which one is better?
    draw: (f) => (
      <>
        <Bg f={f} tone="#1D1236" />
        <GpuCard f={f} x={60} y={330} w={440} at={T.n4060} label={<><span style={{ color: GEN }}>40</span><span style={{ color: GAMA }}>60</span></>} />
        <GpuCard f={f} x={580} y={330} w={440} at={T.n5070} label={<><span style={{ color: GEN }}>50</span><span style={{ color: GAMA }}>70</span> <span style={{ color: LET }}>Ti</span></>} />
        <Title f={f} at={T.cual} top={820} size={100} color={YEL} text="¿CUÁL ES MEJOR?" />
        <Tanix f={f} x={540} y={1560} s={1} />
      </>
    ),
  },
  {
    from: T.chuleta - 3, // gift announced
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A2410" />
        <div style={{ scale: String(0.78), position: "absolute", inset: 0, translate: "0 -60px" }}>
          <Chuleta blur={10} />
        </div>
        <Title f={f} at={T.chuleta + 4} top={1220} size={76} color={YEL} text="🎁 LA CHULETA, AL FINAL" />
      </>
    ),
  },
  {
    from: T.amigo - 3, // story: a friend's two options
    draw: (f) => (
      <>
        <Bg f={f} tone="#123024" />
        <PopIn f={f} at={T.amigo} style={{ left: 120, top: 170 }}>
          <div style={{ width: 840, padding: "24px 30px", boxSizing: "border-box", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: "30px 30px 30px 6px", fontFamily: sans, fontWeight: 700, fontSize: 46, color: INK, boxShadow: `9px 9px 0 ${INK}` }}>💬 Amigo: ¿cuál compro?</div>
        </PopIn>
        <GpuCard f={f} x={60} y={430} w={440} at={T.n3080} tone="#4A3F35" label={<><span style={{ color: GEN }}>30</span><span style={{ color: GAMA }}>80</span> · usada</>} />
        <GpuCard f={f} x={580} y={430} w={440} at={T.n4060b} label={<><span style={{ color: GEN }}>40</span><span style={{ color: GAMA }}>60</span> · nueva</>} />
        <Tanix f={f} x={540} y={1560} s={1.05} />
      </>
    ),
  },
  {
    from: T.pense - 3, // TANIX's wrong rule
    draw: (f) => (
      <>
        <Bg f={f} tone="#10203A" />
        <PopIn f={f} at={T.pense} style={{ left: 140, top: 330 }}>
          <div style={{ width: 800, textAlign: "center", fontFamily: clay, fontSize: 210, color: "#FFFFFF", textShadow: `8px 8px 0 ${INK}` }}><span style={{ color: GEN }}>40</span> &gt; <span style={{ color: GEN }}>30</span></div>
        </PopIn>
        <Title f={f} at={T.cuarenta0} top={640} size={80} color={LET} text="¿FÁCIL?" />
        <Title f={f} at={T.verdad} top={780} size={60} text="«más número = mejor»" font={clay} />
        <Tanix f={f} x={540} y={1560} s={1.2} />
      </>
    ),
  },
  {
    from: T.equivoque - 3, // wrong + the laptop trap teaser
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A1016" />
        <div style={{ position: "absolute", left: 140, top: 230, width: 800, textAlign: "center", fontFamily: clay, fontSize: 170, color: "#FFFFFF", textShadow: `8px 8px 0 ${INK}`, opacity: 0.5 }}>40 &gt; 30</div>
        <PopIn f={f} at={T.equivoque} style={{ left: 250, top: 200 }}>
          <div style={{ padding: "10px 40px", border: `12px solid ${RED}`, borderRadius: 20, fontFamily: px, fontSize: 130, color: RED, rotate: "-10deg", background: "rgba(0,0,0,0.4)" }}>ERROR</div>
        </PopIn>
        <PopIn f={f} at={T.portatiles0} style={{ left: 330, top: 640 }}>
          <Laptop x={0} y={0} w={420} />
        </PopIn>
        <Tag f={f} at={T.trampa0} x={290} y={1020} w={500} color={RED} text="⚠ trampa peor" />
      </>
    ),
  },
  {
    from: T.imagina - 3, // level 1 (plastilina): a shirt tag has the year and the size
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A2A10" />
        <Shirt f={f} at={T.imagina} x={540} y={1000} s={3.2} color="#E86A8A" year="2026" size="M" />
        <Arrow f={f} at={T.ano0} x1={180} y1={330} x2={400} y2={560} color={GEN} />
        <Tag f={f} at={T.ano0} x={30} y={190} w={480} color={GEN} size={52} text="año de la colección" />
        <Arrow f={f} at={T.talla0} x1={900} y1={780} x2={680} y2={700} color={GAMA} />
        <Tag f={f} at={T.talla0} x={700} y={800} w={330} color={GAMA} dark size={60} text="talla" />
        <Tanix f={f} x={150} y={1560} s={0.9} />
      </>
    ),
  },
  {
    from: T.s0 - 18, // new but small is still small (cut late so the size tag stays readable)
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A2A10" />
        <Shirt f={f} at={T.una} x={270} y={1050} s={1.6} color="#7FD36B" year="2026" size="S" />
        <Shirt f={f} at={T.pequena} x={760} y={1150} s={3.0} color="#6BC5FF" year="2020" size="XL" />
        <Title f={f} at={T.una + 8} top={1110} size={44} font={clay} color={GEN} text="nueva ✔" />
        <div style={{ position: "absolute", left: 80, top: 1180, width: 380, textAlign: "center", fontFamily: clay, fontSize: 52, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}`, opacity: f >= T.s0 ? 1 : 0 }}>pero pequeña</div>
        <Title f={f} at={T.ser} top={230} size={62} color={YEL} text="NUEVA ≠ MÁS GRANDE" />
      </>
    ),
  },
  {
    from: T.tarjetas - 3, // level 2-3: the name has the same two data; first the generation
    draw: (f) => {
      const step = f >= T.ultimos ? 2 : f >= T.primeros ? 1 : 0;
      return (
        <>
          <Bg f={f} tone="#0E1A30" />
          <Title f={f} at={T.tarjetas} top={180} size={60} text="EN LA TARJETA, IGUAL" />
          <NamePlate f={f} at={T.tarjetas + 8} top={380} size={190} segs={[["RTX", LET], ["40", GEN], ["70", GAMA]]} lit={step === 0 ? undefined : step === 1 ? [1] : [2]} />
          <Shirt f={f} at={T.n4070a} x={540} y={1330} s={2.4} color="#9B5CF6" year="40" size="70" />
          {step === 1 ? <Arrow f={f} at={T.primeros} x1={540} y1={640} x2={520} y2={920} color={GEN} /> : null}
          {step === 1 ? <Tag f={f} at={T.generacion} x={580} y={660} w={470} color={GEN} size={50} text="generación = el año" /> : null}
        </>
      );
    },
  },
  {
    from: T.veinte - 3, // generation timeline
    draw: (f) => (
      <>
        <Bg f={f} tone="#0E1A30" />
        <Title f={f} at={T.veinte} top={170} size={66} color={GEN} text="GENERACIÓN = AÑO" />
        <div style={{ position: "absolute", left: 120, top: 760, width: 840, height: 16, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 8 }} />
        {[["20", "2018", T.veinte], ["30", "2020", T.treinta], ["40", "2022", T.cuarenta1], ["50", "2025", T.cincuenta0]].map(([g, y, at], i) => (
          <PopIn key={i} f={f} at={at as number} style={{ left: 90 + i * 230, top: 480 }}>
            <div style={{ width: 200, textAlign: "center" }}>
              <div style={{ height: 200, background: GEN, border: `8px solid ${INK}`, borderRadius: 26, boxShadow: `9px 9px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: clay, fontSize: 110, color: "#FFFFFF" }}>{g}</div>
              <div style={{ marginTop: 120, fontFamily: px, fontSize: 56, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>{y}</div>
            </div>
          </PopIn>
        ))}
        <Arrow f={f} at={T.cincuenta0 + 6} x1={150} y1={1120} x2={930} y2={1120} color={GEN} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1170, textAlign: "center", fontFamily: clay, fontSize: 48, color: "#FFFFFF", opacity: f >= T.cincuenta0 + 12 ? 1 : 0 }}>más nueva →</div>
      </>
    ),
  },
  {
    from: T.ultimos - 3, // the last two digits = the size
    draw: (f) => (
      <>
        <Bg f={f} tone="#30180A" />
        <NamePlate f={f} top={260} size={190} segs={[["RTX", LET], ["40", GEN], ["70", GAMA]]} lit={[2]} />
        <Arrow f={f} at={T.setenta0} x1={760} y1={520} x2={700} y2={800} color={GAMA} />
        <Tag f={f} at={T.gama} x={200} y={840} w={680} color={GAMA} dark size={60} text="gama = la talla" />
        <Shirt f={f} at={T.gama + 6} x={540} y={1440} s={2.0} color="#9B5CF6" size="70" />
      </>
    ),
  },
  {
    from: T.cincuenta1 - 3, // the size ladder 50..90
    draw: (f) => {
      const sizes: [string, string, number, string, number][] = [["50", "S", 0.95, "básica", T.cincuenta1], ["60", "M", 1.15, "popular", T.sesenta0], ["70", "L", 1.3, "fuerte", T.setenta1], ["80", "XL", 1.45, "fuerte", T.ochenta0], ["90", "XXL", 1.5, "la más potente", T.noventa]];
      return (
        <>
          <Bg f={f} tone="#30180A" />
          <Title f={f} at={T.cincuenta1} top={170} size={66} color={GAMA} text="GAMA = TALLA" />
          {sizes.map(([n, s, sc, txt, at], i) => (
            <React.Fragment key={i}>
              <Shirt f={f} at={at} x={115 + i * 200} y={1000} s={sc} color={["#7FD36B", "#6BC5FF", "#FFB347", "#FF8FB1", "#E8262B"][i]} size={s} />
              <PopIn f={f} at={at + 2} style={{ left: 45 + i * 200, top: 1030 }}>
                <div style={{ width: 140, textAlign: "center" }}>
                  <div style={{ fontFamily: clay, fontSize: 76, color: GAMA, textShadow: `5px 5px 0 ${INK}` }}>{n}</div>
                  <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 30, color: "#FFFFFF", textShadow: `3px 3px 0 ${INK}` }}>{txt}</div>
                </div>
              </PopIn>
            </React.Fragment>
          ))}
          <Arrow f={f} at={T.noventa + 6} x1={90} y1={1260} x2={990} y2={1260} color={GAMA} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: clay, fontSize: 46, color: "#FFFFFF", opacity: f >= T.noventa + 12 ? 1 : 0 }}>más potencia →</div>
        </>
      );
    },
  },
  {
    from: T.letras - 3, // RTX = ray tracing: light rays bounce, make shadow and reflection
    draw: (f) => {
      const rp = (at: number) => interpolate(f, [at, at + 14], [0, 1], clamp);
      return (
        <>
          <Bg f={f} tone="#14260A" />
          <NamePlate f={f} top={150} size={150} segs={[["RTX", LET], ["40", GEN], ["70", GAMA]]} lit={[0]} />
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            <rect x={60} y={1260} width={960} height={40} rx={14} fill="#4A3F35" stroke={INK} strokeWidth={6} />
            <circle cx={180} cy={520} r={70} fill={YEL} stroke={INK} strokeWidth={8} />
            {/* ray: lamp → ball */}
            <line x1={230} y1={570} x2={230 + (560 - 230) * rp(T.nucleos)} y2={570 + (1010 - 570) * rp(T.nucleos)} stroke={YEL} strokeWidth={10} strokeDasharray="22 14" />
            {/* ray: lamp → floor → bounce up (reflection) */}
            <line x1={210} y1={590} x2={210 + (430 - 210) * rp(T.trazado)} y2={590 + (1260 - 590) * rp(T.trazado)} stroke={YEL} strokeWidth={10} strokeDasharray="22 14" />
            <line x1={430} y1={1260} x2={430 + (620 - 430) * rp(T.reflejos)} y2={1260 + (980 - 1260) * rp(T.reflejos)} stroke={YEL} strokeWidth={10} strokeDasharray="22 14" opacity={0.8} />
            <ellipse cx={700} cy={1258} rx={160 * rp(T.sombras)} ry={26} fill="rgba(0,0,0,0.55)" />
            <ellipse cx={640} cy={1290} rx={90} ry={16} fill="rgba(255,255,255,0.35)" opacity={rp(T.reflejos)} />
            <circle cx={640} cy={1080} r={130} fill={LET} stroke={INK} strokeWidth={8} />
            <circle cx={600} cy={1040} r={30} fill="rgba(255,255,255,0.6)" opacity={rp(T.luces)} />
          </svg>
          <Tag f={f} at={T.nucleos} x={560} y={430} w={460} color={LET} size={40} text="núcleos RT: calculan cada rayo de luz" />
          {[["luz", T.luces, 560, 860], ["sombra", T.sombras, 820, 1160], ["reflejo", T.reflejos, 300, 1330]].map(([t, at, x, y], i) => (
            <PopIn key={i} f={f} at={at as number} style={{ left: x as number, top: y as number }}>
              <div style={{ padding: "8px 22px", background: PAPER, border: `6px solid ${INK}`, borderRadius: 14, fontFamily: clay, fontSize: 42, color: INK }}>{t as string}</div>
            </PopIn>
          ))}
        </>
      );
    },
  },
  {
    from: T.ti - 3, // Ti and SUPER = reinforced version of the same number
    draw: (f) => (
      <>
        <Bg f={f} tone="#14260A" />
        <NamePlate f={f} at={T.ti} top={170} size={140} segs={[["Ti", LET], ["SUPER", LET]]} />
        <Title f={f} at={T.reforzadas} top={370} size={58} text="= VERSIÓN REFORZADA" font={clay} color={YEL} />
        <Bar f={f} at={T.n4070ti} y={600} label="4070 Ti" value={1.22} max={1.3} color={LET} text="💪" />
        <Bar f={f} at={T.n4070n} y={880} label="4070 normal" value={1} max={1.3} color={GAMA} text="" />
        <div style={{ position: "absolute", left: 70, right: 70, top: 1180, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 36, color: "#CFCBD8", opacity: f >= T.n4070n + 20 ? 1 : 0 }}>mismo año y misma talla… con un extra</div>
      </>
    ),
  },
  {
    from: T.guarda - 3, // MID-VIDEO REWARD: the laptop trap is coming
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A1016" />
        <PopIn f={f} at={T.guarda} style={{ left: 150, top: 200 }}>
          <div style={{ width: 780, textAlign: "center", fontFamily: clay, fontSize: 80, color: "#FFFFFF", textShadow: `6px 6px 0 ${INK}` }}>📌 regla guardada</div>
        </PopIn>
        <div style={{ position: "absolute", left: 330, top: 520, rotate: `${Math.sin(f / 5) * 4}deg` }}>
          <Laptop x={0} y={0} w={420} />
        </div>
        <PopIn f={f} at={T.portatiles1} style={{ left: 640, top: 440 }}>
          <div style={{ fontFamily: px, fontSize: 160, color: RED, textShadow: `6px 6px 0 ${INK}` }}>?</div>
        </PopIn>
        <Title f={f} at={T.portatiles1 + 6} top={950} size={64} color={YEL} text="NO TE VAYAS: LA TRAMPA DEL PORTÁTIL" />
        <Tanix f={f} x={540} y={1560} s={1} />
      </>
    ),
  },
  {
    from: T.volvamos - 3, // the error explained with year + size
    draw: (f) => (
      <>
        <Bg f={f} tone="#10203A" />
        <Title f={f} at={T.volvamos} top={150} size={64} text="MI ERROR, CON TALLAS" />
        <Shirt f={f} at={T.volvamos + 6} x={290} y={1000} s={2.5} color="#6BC5FF" year="30" size="80" />
        <Shirt f={f} at={T.n4060c} x={790} y={1000} s={1.7} color="#7FD36B" year="40" size="60" />
        <Tag f={f} at={T.vieja} x={60} y={1050} w={460} color={GEN} size={38} text="más vieja…" />
        <Tag f={f} at={T.ochenta1} x={60} y={1170} w={460} color={GAMA} dark size={38} text="…pero talla fuerte" />
        <Tag f={f} at={T.n4060c + 4} x={580} y={1050} w={440} color={GEN} size={38} text="más nueva…" />
        <Tag f={f} at={T.sesenta1} x={580} y={1170} w={440} color={GAMA} dark size={38} text="…pero talla media" />
      </>
    ),
  },
  {
    from: T.pruebas - 3, // the measured result
    draw: (f) => (
      <>
        <Bg f={f} tone="#10203A" />
        <Title f={f} at={T.pruebas} top={180} size={64} text="PRUEBAS EN JUEGOS" />
        <Bar f={f} at={T.pruebas + 8} y={420} label="RTX 3080 (usada)" value={124} max={130} color={GAMA} text="124" />
        <Bar f={f} at={T.pruebas + 20} y={700} label="RTX 4060 (nueva)" value={100} max={130} color={GEN} text="100" />
        <Title f={f} at={T.veinticuatro} top={1000} size={110} color={YEL} text="+24 %" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1150, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 30, color: "#9A96A8", opacity: f >= T.veinticuatro ? 1 : 0 }}>rendimiento en juegos a 1080p · fuente: Technical City</div>
      </>
    ),
  },
  {
    from: T.eso - 3, // but the 4060 uses far less energy
    draw: (f) => (
      <>
        <Bg f={f} tone="#14260A" />
        <Title f={f} at={T.eso} top={180} size={64} text="EN CAMBIO, LA ENERGÍA" />
        <Watts f={f} at={T.eso + 6} x={250} y={420} value={320} max={340} text="320 W" color={RED} />
        <Watts f={f} at={T.eso + 18} x={710} y={420} value={115} max={340} text="115 W" color={LET} />
        <div style={{ position: "absolute", left: 160, top: 960, width: 300, textAlign: "center", fontFamily: clay, fontSize: 50, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>3080</div>
        <div style={{ position: "absolute", left: 620, top: 960, width: 300, textAlign: "center", fontFamily: clay, fontSize: 50, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>4060</div>
        <Title f={f} at={T.energia0} top={1110} size={56} color={LET} text="LA 4060 GASTA MUCHO MENOS" />
      </>
    ),
  },
  {
    from: T.leccion - 3, // the lesson
    draw: (f) => (
      <>
        <Bg f={f} tone="#123024" />
        <Title f={f} at={T.leccion} top={200} size={90} color={YEL} text="LECCIÓN" />
        <Tag f={f} at={T.talla1} x={140} y={420} w={800} color={GAMA} dark size={70} text="1.º mira la TALLA" />
        <Tag f={f} at={T.ano1} x={140} y={640} w={800} color={GEN} size={70} text="2.º mira el AÑO" />
        <Tanix f={f} x={540} y={1500} s={1.3} />
      </>
    ),
  },
  {
    from: T.ahora - 3, // the trap: same label, laptop vs desktop
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A1016" />
        <Title f={f} at={T.ahora} top={170} size={80} color={RED} text="⚠ LA TRAMPA" />
        <PopIn f={f} at={T.ahora + 12} style={{ left: 80, top: 520 }}>
          <Tower f={f} x={0} y={0} h={420} label="4090 escritorio" />
        </PopIn>
        <PopIn f={f} at={T.etiqueta} style={{ left: 500, top: 640 }}>
          <Laptop x={0} y={0} w={460} label="4090 portátil" />
        </PopIn>
        <Title f={f} at={T.n4090 - 4} top={1200} size={60} color={YEL} text="MISMA ETIQUETA ≠ MISMA POTENCIA" />
      </>
    ),
  },
  {
    from: T.chip - 3, // smaller chip, much less energy
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A1016" />
        <Title f={f} at={T.chip} top={160} size={60} text="POR DENTRO" />
        <PopIn f={f} at={T.chip} style={{ left: 110, top: 330 }}>
          <div style={{ width: 340, height: 340, background: "#2E3A2A", border: `9px solid ${INK}`, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 52, color: LET }}>chip grande</div>
        </PopIn>
        <PopIn f={f} at={T.chip + 8} style={{ left: 640, top: 400 }}>
          <div style={{ width: 240, height: 240, background: "#2E3A2A", border: `9px solid ${INK}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 40, color: LET, textAlign: "center" }}>chip más pequeño</div>
        </PopIn>
        <div style={{ position: "absolute", left: 110, top: 700, width: 340, textAlign: "center", fontFamily: clay, fontSize: 44, color: "#FFFFFF" }}>escritorio</div>
        <div style={{ position: "absolute", left: 580, top: 700, width: 360, textAlign: "center", fontFamily: clay, fontSize: 44, color: "#FFFFFF" }}>portátil</div>
        <Watts f={f} at={T.energia1 - 10} x={220} y={800} value={450} max={470} text="450 W" color={RED} />
        <Watts f={f} at={T.energia1} x={700} y={800} value={150} max={470} text="80–150 W" color={YEL} />
      </>
    ),
  },
  {
    from: T.parecido - 3, // laptop 4090 ≈ desktop 4070 Ti
    draw: (f) => (
      <>
        <Bg f={f} tone="#30180A" />
        <Laptop x={60} y={420} w={420} label="4090 portátil" />
        <PopIn f={f} at={T.parecido} style={{ left: 480, top: 470 }}>
          <div style={{ fontFamily: clay, fontSize: 170, color: YEL, textShadow: `7px 7px 0 ${INK}` }}>≈</div>
        </PopIn>
        <PopIn f={f} at={T.parecido + 10} style={{ left: 640, top: 330 }}>
          <Tower f={f} x={0} y={0} h={420} label="4070 Ti escritorio" />
        </PopIn>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 30, color: "#9A96A8", opacity: f >= T.parecido + 20 ? 1 : 0 }}>rendimiento parecido · fuente: Notebookcheck</div>
      </>
    ),
  },
  {
    from: T.nombre - 3, // read the word "Laptop" in the name
    draw: (f) => {
      const hi = f >= T.laptop;
      return (
        <>
          <Bg f={f} tone="#3A1016" />
          <Title f={f} at={T.nombre} top={220} size={60} text="LEE EL NOMBRE COMPLETO" />
          <PopIn f={f} at={T.nombre + 4} style={{ left: 60, top: 520 }}>
            <div style={{ width: 960, padding: "40px 20px", boxSizing: "border-box", background: PAPER, border: `9px solid ${INK}`, borderRadius: 26, boxShadow: `12px 12px 0 ${INK}`, textAlign: "center", fontFamily: clay, fontSize: 74, lineHeight: 1.2, color: INK }}>
              GeForce <span style={{ color: LET }}>RTX</span> <span style={{ color: GEN }}>40</span><span style={{ color: GAMA }}>90</span>{" "}
              <span style={{ color: hi ? "#FFFFFF" : INK, background: hi ? RED : "transparent", borderRadius: 14, padding: "0 14px", border: hi ? `6px solid ${INK}` : "6px solid transparent" }}>Laptop GPU</span>
            </div>
          </PopIn>
          <Title f={f} at={T.laptop + 4} top={900} size={66} color={RED} text="= VERSIÓN DE PORTÁTIL" />
        </>
      );
    },
  },
  {
    from: T.tienes - 3, // practice: open Task Manager
    draw: (f) => (
      <>
        <Bg f={f} tone="#0E1A30" />
        <Title f={f} at={T.tienes} top={200} size={66} text="¿CUÁL TIENES TÚ?" />
        <Title f={f} at={T.windows} top={330} size={46} font={clay} color="#9FC3FF" text="en Windows, presiona a la vez:" />
        <Key f={f} at={T.control} x={60} y={600} w={300} label="Ctrl" />
        <Key f={f} at={T.shift} x={390} y={600} w={300} label="Shift" />
        <Key f={f} at={T.escape} x={720} y={600} w={300} label="Esc" />
        <Title f={f} at={T.escape + 8} top={900} size={50} font={clay} color={YEL} text="se abre el Administrador de tareas" />
      </>
    ),
  },
  {
    from: T.entra - 3, // Task Manager mock-up: Performance → GPU → name top right
    draw: (f) => {
      const onRend = f >= T.rendimiento;
      const onGpu = f >= T.gpu;
      const onName = f >= T.arriba;
      return (
        <>
          <Bg f={f} tone="#0E1A30" />
          <div style={{ position: "absolute", left: 40, top: 230, width: 1000, height: 900, background: "#202020", border: `8px solid ${INK}`, borderRadius: 18, boxShadow: `14px 14px 0 ${INK}`, overflow: "hidden" }}>
            <div style={{ height: 70, background: "#2B2B2B", fontFamily: sans, fontSize: 30, color: "#FFFFFF", padding: "18px 24px", boxSizing: "border-box" }}>Administrador de tareas</div>
            <div style={{ position: "absolute", left: 0, top: 70, width: 300, bottom: 0, background: "#1A1A1A", padding: 16, boxSizing: "border-box" }}>
              {["Procesos", "Rendimiento", "Historial", "Inicio"].map((t, i) => (
                <div key={i} style={{ fontFamily: sans, fontSize: 32, color: "#FFFFFF", padding: "14px 16px", marginBottom: 10, borderRadius: 10, background: i === 1 && onRend ? "#3A3A3A" : "transparent", border: i === 1 && onRend ? `5px solid ${YEL}` : "5px solid transparent" }}>{t}</div>
              ))}
            </div>
            {onRend ? (
              <div style={{ position: "absolute", left: 316, top: 90, width: 250 }}>
                {["CPU", "Memoria", "Disco 0", "GPU 0"].map((t, i) => (
                  <div key={i} style={{ fontFamily: sans, fontSize: 30, color: "#FFFFFF", padding: "16px 14px", marginBottom: 12, borderRadius: 10, background: i === 3 && onGpu ? "#2D3A55" : "#262626", border: i === 3 && onGpu ? `5px solid ${YEL}` : "5px solid transparent" }}>{t}</div>
                ))}
              </div>
            ) : null}
            {onGpu ? (
              <div style={{ position: "absolute", left: 590, top: 100, right: 20 }}>
                <div style={{ fontFamily: sans, fontSize: 46, color: "#FFFFFF" }}>GPU</div>
                <div style={{ marginTop: 10, fontFamily: sans, fontSize: 28, color: "#FFFFFF", textAlign: "right", padding: "8px 10px", borderRadius: 10, border: onName ? `5px solid ${YEL}` : "5px solid transparent", background: onName ? "rgba(255,199,44,0.12)" : "transparent" }}>NVIDIA GeForce RTX 4060</div>
                <div style={{ marginTop: 30, height: 360, border: "3px solid #3B6DB3", background: "repeating-linear-gradient(0deg, transparent 0 59px, #22324D 59px 60px)" }} />
              </div>
            ) : null}
          </div>
          {[["1 · Rendimiento", T.rendimiento], ["2 · GPU", T.gpu], ["3 · el nombre, arriba a la derecha", T.arriba]].map(([t, at], i) => (
            <PopIn key={i} f={f} at={at as number} style={{ left: 60, top: 1160 + i * 80 }}>
              <div style={{ fontFamily: clay, fontSize: 46, color: YEL, textShadow: `4px 4px 0 ${INK}` }}>{t as string}</div>
            </PopIn>
          ))}
        </>
      );
    },
  },
  {
    from: T.preguntas - 3, // FAQ 1: is the 60 series out?
    draw: (f) => (
      <>
        <Bg f={f} tone="#1D1236" />
        <Title f={f} at={T.preguntas} top={170} size={62} text="PREGUNTAS RÁPIDAS" />
        <Tag f={f} at={T.sesenta2 - 10} x={90} y={380} w={900} color="#3A3550" size={56} text="¿Ya salió la serie 60?" />
        <Tag f={f} at={T.no1} x={90} y={620} w={900} color={RED} size={56} text="NO · la más nueva es la 50" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#9A96A8", opacity: f >= T.no1 + 10 ? 1 : 0 }}>NVIDIA no ha anunciado la serie 60 (diciembre de 2026)</div>
        <Tanix f={f} x={540} y={1560} s={1} />
      </>
    ),
  },
  {
    from: T.gtx - 3, // FAQ 2: GTX vs RTX
    draw: (f) => (
      <>
        <Bg f={f} tone="#1D1236" />
        <Tag f={f} at={T.gtx} x={90} y={180} w={900} color="#3A3550" size={56} text="¿GTX es lo mismo que RTX?" />
        <GpuCard f={f} x={60} y={520} w={440} at={T.gtx + 6} tone="#4A4A4A" label={<span style={{ color: "#777" }}>GTX</span>} />
        <GpuCard f={f} x={580} y={520} w={440} at={T.gtx + 12} label={<span style={{ color: LET }}>RTX ✦ RT</span>} />
        <Tag f={f} at={T.no2} x={90} y={1000} w={900} color={RED} size={48} text="NO · la GTX no trae núcleos de trazado de rayos" />
      </>
    ),
  },
  {
    from: T.tanosoft - 3, // sale: made to measure
    draw: (f) => (
      <>
        <Bg f={f} tone={WINE} />
        <PopIn f={f} at={T.tanosoft} style={{ left: 410, top: 170 }}>
          <TanoMark size={260} />
        </PopIn>
        <Shirt f={f} at={T.grande - 6} x={290} y={1100} s={2.4} color="#6B7286" size="XXL" crossed={interpolate(f, [T.grande, T.grande + 12], [0, 1], clamp)} />
        <Shirt f={f} at={T.necesita} x={790} y={1100} s={1.9} color={YEL} size="✔" />
        <Title f={f} at={T.medida} top={1180} size={84} color={YEL} text="SOFTWARE A TU MEDIDA" />
      </>
    ),
  },
  {
    from: T.aqui - 3, // gift: the cheat sheet
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A2410" />
        <PopIn f={f} at={T.aqui} style={{ left: 0, top: 0, width: 1080, height: 1500 }}>
          <Chuleta />
        </PopIn>
        <Title f={f} at={T.captura} top={1330} size={64} color={YEL} text="📸 TÓMALE CAPTURA" />
      </>
    ),
  },
  {
    from: T.reto - 3, // challenge
    draw: (f) => (
      <>
        <Bg f={f} tone="#123024" />
        <Title f={f} at={T.reto} top={170} size={110} color={YEL} text="RETO" />
        <GpuCard f={f} x={60} y={420} w={440} at={T.n5050} label={<><span style={{ color: GEN }}>50</span><span style={{ color: GAMA }}>50</span></>} />
        <GpuCard f={f} x={580} y={420} w={440} at={T.n4070r} label={<><span style={{ color: GEN }}>40</span><span style={{ color: GAMA }}>70</span></>} />
        <Title f={f} at={T.potente} top={860} size={74} text="¿CUÁL ES MÁS POTENTE?" />
        <Title f={f} at={T.comentarios} top={1020} size={56} color={YEL} font={clay} text="💬 te leo en los comentarios" />
        <Tanix f={f} x={540} y={1560} s={1} />
      </>
    ),
  },
  {
    from: T.cuentame - 3, // comment question + follow
    draw: (f) => {
      const txt = "Tengo una RTX ";
      const n = Math.max(0, Math.min(txt.length, Math.floor((f - T.escribe) / 2)));
      return (
        <>
          <Bg f={f} tone="#10203A" />
          <Title f={f} at={T.cuentame} top={180} size={72} text="¿QUÉ TARJETA TIENES TÚ?" />
          <PopIn f={f} at={T.escribe - 4} style={{ left: 80, top: 440 }}>
            <div style={{ width: 920, padding: "26px 30px", boxSizing: "border-box", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 24, boxShadow: `9px 9px 0 ${INK}`, fontFamily: sans, fontWeight: 700, fontSize: 48, color: INK }}>💬 {txt.slice(0, n)}<span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0 }}>|</span></div>
          </PopIn>
          <Tag f={f} at={T.ano2} x={140} y={680} w={380} color={GEN} size={48} text="año" />
          <Tag f={f} at={T.ano2 + 6} x={560} y={680} w={380} color={GAMA} dark size={48} text="talla" />
          <PopIn f={f} at={T.sigueme} style={{ left: 290, top: 960 }}>
            <div style={{ width: 500, padding: "26px 0", textAlign: "center", background: RED, border: `8px solid ${INK}`, borderRadius: 60, boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 70, color: "#FFFFFF", scale: String(1 + Math.max(0, Math.sin((f - T.sigueme) / 5)) * 0.05) }}>+ SEGUIR</div>
          </PopIn>
          <Tanix f={f} x={540} y={1560} s={1.1} />
          {f >= T.sigueme ? <PixelFx fx={confetti} x={540} y={400} scale={7} at={T.sigueme} /> : null}
        </>
      );
    },
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: a graphics-card fan spins in from the centre, covers the screen and spins away
const FanCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -6 || t > 6) return null;
  const c = t < 0 ? interpolate(t, [-6, 0], [0, 1], { easing: Easing.in(Easing.quad) }) : interpolate(t, [0, 6], [1, 0], { easing: Easing.out(Easing.quad) });
  const d = 2400 * c;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 540 - d / 2, top: 960 - d / 2, width: d, height: d, borderRadius: "50%", background: "#11131A", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, rotate: `${f * 30}deg`, background: `conic-gradient(${LET} 0 24deg, #2B2F3A 24deg 72deg, ${LET} 72deg 96deg, #2B2F3A 96deg 144deg, ${LET} 144deg 168deg, #2B2F3A 168deg 216deg, ${LET} 216deg 240deg, #2B2F3A 240deg 288deg, ${LET} 288deg 312deg, #2B2F3A 312deg)` }} />
      </div>
    </AbsoluteFill>
  );
};

export const RtxVideo: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <FanCut key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-rtx/voz.wav")} />
      <Audio src={staticFile("music/circuit.mp3")} volume={(fr) => interpolate(fr, [0, 20, RTX_TOTAL - 50, RTX_TOTAL], [0, 0.06, 0.06, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 4} src="whoosh_1.wav" volume={0.12} />)}
      <Sfx at={0} src="impact_1.wav" volume={0.35} />
      <Sfx at={T.equivoque} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.ser} src="pop_1.wav" volume={0.3} />
      <Sfx at={T.guarda} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.veinticuatro} src="riser_2.wav" volume={0.25} />
      <Sfx at={T.ahora} src="subdrop_1.wav" volume={0.35} />
      <Sfx at={T.laptop} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.control} src="click_1.wav" volume={0.45} />
      <Sfx at={T.shift} src="click_1.wav" volume={0.45} />
      <Sfx at={T.escape} src="click_1.wav" volume={0.45} />
      <Sfx at={T.grande} src="swipe_1.wav" volume={0.3} />
      <Sfx at={T.aqui} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.escribe} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.sigueme} src="click_1.wav" volume={0.45} />
    </AbsoluteFill>
  );
};

export const MiniRtx: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #1D3A10 0%, #06070B 80%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: px, fontSize: 96, color: "#FFFFFF", textShadow: `7px 7px 0 ${INK}` }}>¿CÓMO SE LEE?</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", gap: 30, fontFamily: clay, fontSize: 200, lineHeight: 1 }}>
      <span style={{ color: LET, textShadow: `9px 9px 0 ${INK}` }}>RTX</span>
      <span style={{ color: GEN, textShadow: `9px 9px 0 ${INK}` }}>40</span>
      <span style={{ color: GAMA, textShadow: `9px 9px 0 ${INK}` }}>70</span>
    </div>
    <div style={{ position: "absolute", left: 100, top: 620, padding: "12px 30px", background: GEN, border: `7px solid ${INK}`, fontFamily: clay, fontSize: 58, color: "#FFFFFF", rotate: "-4deg" }}>40 = año</div>
    <div style={{ position: "absolute", left: 600, top: 620, padding: "12px 30px", background: GAMA, border: `7px solid ${INK}`, fontFamily: clay, fontSize: 58, color: INK, rotate: "4deg" }}>70 = talla</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: px, fontSize: 60, color: YEL, textShadow: `6px 6px 0 ${INK}` }}>ANTES DE COMPRAR</div>
    <Img src={staticFile("tanix/v2/pose-12.png")} style={{ position: "absolute", left: 540, bottom: 140, translate: "-50% 0", scale: "1.5", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
