// TanoSoft · ¿Con qué programa edito mis videos? ¿Y Claude los puede hacer? (user's request, 2026-12-21). Comparison hook.
// Kitchen in clay (editing = chopping footage you have, Claude = dictating the recipe) → CapCut / DaVinci / Premiere →
// Claude writes code, Remotion turns it into video → mid-video reward: this very video changes with its code → TANIX's vague
// prompt → 4 steps → FAQ → sale → prompt to copy → challenge. Brands only as names and colours; every screen is a recreation.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-editar.json";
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
export const EDITAR_TOTAL = VOICE_END + END_HOLD;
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
  verdad: cue("verdad"),
  final: cue("final"),
  piensa: cue("Piensa"),
  editar: cue("Editar"),
  picar: cue("picar"),
  tienes: cue("tienes"),
  hacerlo: cue("Hacerlo"),
  dictarle: cue("dictarle"),
  cocina2: cue("cocina"),
  cero: cue("cero"),
  si: cue("Si"),
  tres: cue("tres"),
  capcut: cue("CapCut"),
  rapido: cue("rápido"),
  ojo: cue("ojo"),
  davinci: cue("DaVinci"),
  gratis: cue("gratis"),
  k4: cue("4K"),
  pide: cue("pide"),
  premiere: cue("Premiere"),
  usado: cue("usado"),
  paga: cue("paga"),
  siNo: cue("¿Y"),
  entra: cue("entra"),
  filma: cue("filma"),
  escribe: cue("escribe"),
  remotion: cue("Remotion"),
  convierte: cue("convierte"),
  video1: cue("video"),
  crees: cue("¿No"),
  palabra: cue("palabra"),
  verde: cue("verde"),
  numero: cue("número"),
  crezco: cue("crezco"),
  eso: cue("Eso"),
  falle: cue("fallé"),
  hazme: cue("hazme"),
  salio: cue("salió"),
  cosa: cue("cosa"),
  adivina: cue("adivina"),
  tema: cue("tema"),
  duracion: cue("duración"),
  formato: cue("formato"),
  escena: cue("escena"),
  son: cue("Son"),
  uno: cue("Uno"),
  node: cue("dos"),
  ccode: cue("pantalla"),
  gratis2: cue("gratis"),
  dos: cue("Dos"),
  tresP: cue("Tres"),
  cuatroP: cue("Cuatro"),
  revisa: cue("revisa"),
  corrige: cue("corrige"),
  exporta: cue("expórtalo"),
  mp4: cue("MP4"),
  necesito: cue("¿Necesito"),
  empezar: cue("empezar"),
  revisa2: cue("revisa"),
  sirve: cue("¿Sirve"),
  mejor: cue("mejor"),
  capcut2: cue("CapCut"),
  davinci2: cue("DaVinci"),
  falta: cue("falta"),
  tanosoft: cue("TanoSoft"),
  medida: cue("medida"),
  prometido: cue("prometido"),
  cambia: cue("cambia"),
  reto: cue("reto"),
  veinte: cue("veinte"),
  hoy: cue("hoy"),
  capcut3: cue("¿CapCut"),
  claude3: cue("Claude"),
  dime: cue("Dime"),
  que2: cue("qué"),
  digo: cue("digo"),
  sigueme: cue("Sígueme"),
};

const POSES: [number, number][] = [
  [0, 11], [T.final, 6], [T.piensa, 4], [T.hacerlo, 6], [T.si, 11], [T.siNo, 5], [T.entra, 6], [T.crees, 11], [T.crezco, 21], [T.eso, 12], [T.salio, 9],
  [T.son, 4], [T.gratis2, 13], [T.tresP, 6], [T.necesito, 5], [T.revisa2, 13], [T.sirve, 11], [T.capcut2, 6], [T.dime, 6], [T.sigueme, 18], [VOICE_END, 21],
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

const Title: React.FC<{ f: number; at: number; text: string; top: number; size?: number; color?: string; font?: string; dark?: boolean }> = ({ f, at, text, top, size = 80, color = "#FFFFFF", font = clay, dark }) => {
  const p = pop(f, at, 8);
  return <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: "center", fontFamily: font, fontSize: size, lineHeight: 1.05, color: dark ? INK : color, textShadow: dark ? "none" : `6px 6px 0 ${INK}`, scale: String(p), opacity: vis(p) }}>{text}</div>;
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
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 3px, transparent 3px)", backgroundSize: "54px 54px", translate: `${(f * 0.4) % 54}px 0` }} />
  </AbsoluteFill>
);


// ---------- helpers ----------
const EDIT = "#3C8CFF"; // editing what you already filmed
const CLAUDE = "#E07B53"; // asking Claude
const CODE = "#7FE3A1"; // code
const mono = "Consolas, 'Courier New', monospace";
const ease = (f: number, a: number, b: number, from: number, to: number) => interpolate(f, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const typed = (f: number, at: number, text: string, speed = 1.2) => text.slice(0, Math.max(0, Math.floor((f - at) * speed)));
const Txt: React.FC<{ f: number; at: number; x: number; y: number; w: number; text: React.ReactNode; size?: number; color?: string; align?: "left" | "center" }> = ({ f, at, x, y, w, text, size = 56, color = "#FFFFFF", align = "center" }) => (
  <div style={{ position: "absolute", left: x, top: y + (1 - pop(f, at)) * 40, width: w, textAlign: align, fontFamily: clay, fontSize: size, lineHeight: 1.12, color, textShadow: color === INK ? "none" : `4px 4px 0 ${INK}`, opacity: interpolate(f, [at, at + 5], [0, 1], clamp) }}>{text}</div>
);
const Win: React.FC<{ x: number; y: number; w: number; h: number; title: string; bar?: string; bg?: string; children?: React.ReactNode }> = ({ x, y, w, h, title, bar = "#2B2F3A", bg = "#12141B", children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: bg, border: `7px solid ${INK}`, borderRadius: 22, boxShadow: `12px 12px 0 rgba(0,0,0,0.55)`, overflow: "hidden", boxSizing: "border-box" }}>
    <div style={{ height: 64, background: bar, display: "flex", alignItems: "center", padding: "0 24px", fontFamily: clay, fontSize: 36, color: "#FFFFFF" }}>{title}</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 64, bottom: 0 }}>{children}</div>
  </div>
);
// a little picture used as "footage": hills and a sun; hue changes the grade
const Scene: React.FC<{ w: number; h: number; k?: number; hue?: number; sat?: number }> = ({ w, h, k = 0, hue = 0, sat = 1 }) => (
  <svg width={w} height={h} viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice" style={{ display: "block", filter: `hue-rotate(${hue}deg) saturate(${sat})` }}>
    <rect width={200} height={120} fill={["#7CC7F2", "#F6B26B", "#8E7CC3"][k % 3]} />
    <circle cx={150 - (k % 3) * 40} cy={34} r={15} fill="#FFE27A" />
    <path d="M0 95 L50 48 L95 92 L135 55 L200 100 V120 H0Z" fill="#3E8E5A" />
    <path d="M0 108 Q60 88 120 106 T200 102 V120 H0Z" fill="#2C6B43" />
  </svg>
);
const Clip: React.FC<{ x: number; y: number; w: number; h: number; k: number; rot?: number; color?: string }> = ({ x, y, w, h, k, rot = 0, color = EDIT }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, border: `6px solid ${color}`, borderRadius: 12, overflow: "hidden", rotate: `${rot}deg`, boxSizing: "border-box", background: INK }}><Scene w={w} h={h} k={k} /></div>
);
const Track: React.FC<{ x: number; y: number; w: number; h: number; cuts: number[]; off?: number; color: string }> = ({ x, y, w, h, cuts, off = 0, color }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden" }}>
    {cuts.map((c, i) => { const next = cuts[i + 1] ?? 1; return <div key={c} style={{ position: "absolute", left: c * w - off, width: (next - c) * w - 8, top: 0, height: h, background: color, opacity: 0.75 + (i % 2) * 0.25, borderRadius: 10 }} />; })}
  </div>
);
const Lock: React.FC<{ s: number }> = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 50 50"><path d="M14 24 V16 a11 11 0 0 1 22 0 V24" fill="none" stroke={YEL} strokeWidth={6} /><rect x={8} y={22} width={34} height={24} rx={5} fill={YEL} /><circle cx={25} cy={34} r={4} fill={INK} /></svg>
);
const Camera: React.FC<{ s: number; color?: string }> = ({ s, color = "#D7DBE6" }) => (
  <svg width={s} height={s * 0.7} viewBox="0 0 100 70"><rect x={4} y={16} width={64} height={48} rx={9} fill={color} stroke={INK} strokeWidth={4} /><path d="M70 34 L95 20 V60 L70 46Z" fill={color} stroke={INK} strokeWidth={4} /><circle cx={24} cy={12} r={9} fill={color} stroke={INK} strokeWidth={4} /><circle cx={46} cy={12} r={9} fill={color} stroke={INK} strokeWidth={4} /></svg>
);
const Cross: React.FC<{ f: number; at: number; x: number; y: number; size: number }> = ({ f, at, x, y, size }) => {
  if (f < at) return null;
  const p = interpolate(f, [at, at + 8], [0, 1], clamp);
  return (
    <svg style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible" }} width={size} height={size}>
      <line x1={0} y1={0} x2={size * p} y2={size * p} stroke={RED} strokeWidth={size * 0.1} strokeLinecap="round" />
      <line x1={size} y1={0} x2={size - size * p} y2={size * p} stroke={RED} strokeWidth={size * 0.1} strokeLinecap="round" />
    </svg>
  );
};
const CodeLines: React.FC<{ lines: [string, string][]; size?: number; n?: number }> = ({ lines, size = 38, n = 999 }) => {
  let left = n;
  return (
    <div style={{ padding: "22px 28px", fontFamily: mono, fontWeight: 700, fontSize: size, lineHeight: 1.45, whiteSpace: "pre" }}>
      {lines.map(([t, c], i) => { const s = t.slice(0, Math.max(0, left)); left -= t.length; return <div key={i} style={{ color: c, minHeight: size * 1.45 }}>{s}</div>; })}
    </div>
  );
};

// the sample video used everywhere: a cup that fills, a price list, an address
const Cup: React.FC<{ f: number; at: number; w: number; h: number; label?: string }> = ({ f, at, w, h, label = "Café" }) => {
  const k = interpolate(f, [at, at + 40], [0, 1], clamp);
  return (
    <svg width={w} height={h} viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
      <rect x={-100} width={300} height={150} fill="#F3DDB8" />
      <text x={50} y={34} textAnchor="middle" fontFamily={clay} fontSize={22} fill="#5B3420">{label}</text>
      <g transform="translate(4 12) scale(0.86)">
      <clipPath id="taza"><path d="M24 66 H70 V104 Q70 118 56 118 H38 Q24 118 24 104Z" /></clipPath>
      <path d="M70 76 H80 Q88 76 88 88 Q88 100 72 100" fill="none" stroke="#FFFFFF" strokeWidth={7} />
      <path d="M24 66 H70 V104 Q70 118 56 118 H38 Q24 118 24 104Z" fill="#FFFFFF" />
      <rect x={20} y={118 - 44 * k} width={56} height={60} fill="#7A4526" clipPath="url(#taza)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${36 + i * 11} 60 q4 -6 0 -12`} stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={k > 0.9 ? 0.5 + 0.5 * Math.sin(f / 6 + i) : 0} />)}
      </g>
    </svg>
  );
};
const Menu: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice"><rect x={-100} width={300} height={150} fill="#5B3420" />{["Tinto", "Latte", "Pan"].map((t, i) => <text key={t} x={50} y={50 + i * 32} textAnchor="middle" fontFamily={clay} fontSize={22} fill="#F3DDB8">{t}</text>)}</svg>
);
const Dir: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} viewBox="0 0 100 150" preserveAspectRatio="xMidYMid slice"><rect x={-100} width={300} height={150} fill="#F3DDB8" /><path d="M50 104 Q26 74 26 58 A24 24 0 0 1 74 58 Q74 74 50 104Z" fill="#E8262B" /><circle cx={50} cy={58} r={9} fill="#FFFFFF" /><text x={50} y={128} textAnchor="middle" fontFamily={clay} fontSize={16} fill="#5B3420">Visítanos</text></svg>
);
const Step: React.FC<{ f: number; at: number; n: number }> = ({ f, at, n }) => (
  <>
    {[1, 2, 3, 4].map((i) => { const p = pop(f, at + i * 4); return <div key={i} style={{ position: "absolute", left: 130 + (i - 1) * 220, top: 140, width: 150, height: 150, borderRadius: 30, background: i === n ? YEL : i < n ? "#3FBF63" : "#3A4258", border: `8px solid ${INK}`, boxSizing: "border-box", textAlign: "center", fontFamily: clay, fontSize: 96, lineHeight: "130px", color: i <= n ? INK : "#8C95AD", scale: String(p), opacity: vis(p) }}>{i}</div>; })}
  </>
);

type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  { // hook: editing timeline against a code window, both fill the same screen
    from: 0,
    draw: (f) => {
      const c = f >= T.verdad - 8;
      return (
        <>
          <Bg f={f} tone="#22304F" />
          <Title f={99} at={0} top={140} size={92} text={c ? "¿Y SI LO HACE CLAUDE?" : "¿CON QUÉ EDITO MIS VIDEOS?"} />
          <div style={{ opacity: c ? 0.35 : 1 }}>
            <Win x={60} y={400} w={960} h={400} title="Editar" bar={EDIT}>
              {[0, 1, 2].map((i) => <Clip key={i} x={30 + i * 300} y={26} w={285} h={160} k={i} />)}
              <Track x={30} y={210} w={890} h={44} cuts={[0, 0.3, 0.55, 0.8]} color={EDIT} />
              <Track x={30} y={264} w={890} h={36} cuts={[0, 0.45]} color="#7FB2FF" />
              <div style={{ position: "absolute", left: 40 + ((f * 6) % 860), top: 196, width: 6, height: 116, background: "#FFFFFF" }} />
            </Win>
          </div>
          <div style={{ opacity: c ? 1 : 0.35 }}>
            <Win x={60} y={840} w={960} h={330} title="Claude Code" bar={CLAUDE}>
              <CodeLines n={c ? Math.floor((f - T.verdad + 8) * 1.8) : 0} lines={[["> hazme un video de mi cafetería", "#FFFFFF"], ["  Escribiendo las escenas…", CLAUDE], ["  <Escena titulo=\"Café\" />", CODE]]} size={42} />
            </Win>
          </div>
          {f >= T.final ? <PopIn f={f} at={T.final} style={{ left: 640, top: 1080, rotate: "6deg" }}>
            <div style={{ width: 340, height: 420, background: PAPER, border: `7px solid ${INK}`, borderRadius: 12, padding: 28, boxSizing: "border-box", fontFamily: clay, fontSize: 44, lineHeight: 1.1, color: INK }}>Instrucción para copiar{[0.9, 0.6, 0.8, 0.5].map((w, i) => <div key={i} style={{ height: 20, width: `${w * 100}%`, background: i % 2 ? YEL : "#CFC8B8", marginTop: 20 }} />)}</div>
          </PopIn> : null}
          <Tanix f={f} x={300} y={1570} s={1.15} />
        </>
      );
    },
  },
  { // clay kitchen 1: chopping footage
    from: T.piensa - 4,
    draw: (f) => {
      const n = Math.max(0, Math.min(4, Math.floor((f - T.picar) / 11) + 1));
      const k = f >= T.picar ? Math.abs(Math.sin(((f - T.picar) / 11) * Math.PI)) : 1;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(#F2C98A 0 62%, #8A5A34 62%)" }} />
          <Title f={f} at={T.editar - 4} top={150} size={104} dark text="EDITAR = PICAR" />
          <PopIn f={f} at={T.piensa - 2} style={{ left: 90, top: 640 }}>
            <div style={{ width: 900, height: 480, background: "#D9A066", border: `10px solid ${INK}`, borderRadius: 60, boxShadow: `0 26px 0 #A8713F` }} />
          </PopIn>
          {f >= T.piensa ? [0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 160 + i * 150 + Math.min(i, n) * 12, top: 770, width: 150, height: 210, background: INK, padding: "26px 0", boxSizing: "border-box", rotate: `${i < n ? (i % 2 ? 3 : -3) : 0}deg` }}><Scene w={150} h={158} k={i} /></div>) : null}
          {f >= T.editar ? <svg style={{ position: "absolute", left: 270 + Math.min(n, 4) * 162 - 162 + (n === 0 ? 162 : 0), top: 430 + (1 - k) * 230 }} width={120} height={430} viewBox="0 0 60 215"><path d="M10 90 H50 V200 Q18 190 10 90Z" fill="#E6EAF2" stroke={INK} strokeWidth={4} /><rect x={18} y={4} width={24} height={88} rx={10} fill={RED} stroke={INK} strokeWidth={4} /></svg> : null}
          <Txt f={f} at={T.tienes - 6} x={90} y={1190} w={900} size={66} text="con lo que ya grabaste" />
          <Tanix f={f} x={540} y={1590} s={0.95} />
        </>
      );
    },
  },
  { // clay kitchen 2: dictating the recipe
    from: T.hacerlo - 4,
    draw: (f) => {
      const out = pop(f, T.cero);
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(#F2B49A 0 62%, #8A5A34 62%)" }} />
          <Title f={f} at={T.hacerlo - 2} top={150} size={92} dark text="CLAUDE = LA RECETA" />
          <PopIn f={f} at={T.hacerlo} style={{ left: 70, top: 380, rotate: "-3deg" }}>
            <div style={{ width: 460, height: 520, background: PAPER, border: `8px solid ${INK}`, padding: 34, boxSizing: "border-box", fontFamily: clay, fontSize: 48, lineHeight: 1.35, color: INK }}>{typed(f, T.dictarle - 4, "Tú dictas: 30 segundos, una taza que se llena y mi dirección al final", 1.4)}</div>
          </PopIn>
          <svg style={{ position: "absolute", left: 560, top: 790 }} width={440} height={340} viewBox="0 0 220 170">
            {f >= T.cocina2 ? [0, 1, 2].map((i) => <circle key={i} cx={70 + i * 40} cy={40 - ((f * 1.6 + i * 14) % 44)} r={9 + i * 2} fill="#FFFFFF" opacity={0.75} />) : null}
            <rect x={20} y={56} width={180} height={104} rx={26} fill="#4B5163" stroke={INK} strokeWidth={5} /><rect x={8} y={48} width={204} height={18} rx={9} fill="#6B7288" stroke={INK} strokeWidth={5} />
            <text x={110} y={122} textAnchor="middle" fontFamily={clay} fontSize={32} fill={CLAUDE}>Claude</text>
          </svg>
          {f >= T.cero ? <div style={{ position: "absolute", left: 620, top: 440 + (1 - out) * 300, width: 320, height: 330, border: `10px solid ${INK}`, borderRadius: 20, overflow: "hidden", background: INK, scale: String(0.4 + out * 0.6) }}><Cup f={f} at={T.cero} w={300} h={310} /></div> : null}
          <Txt f={f} at={T.cero} x={90} y={1200} w={900} size={66} text="el video sale desde cero" />
          <Tanix f={f} x={540} y={1590} s={0.95} />
        </>
      );
    },
  },
  { // signpost with three ways
    from: T.si - 4,
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(#8FD0F5 0 70%, #58A55C 70%)" }} />
        <Title f={f} at={T.si - 2} top={150} size={92} dark text="¿YA GRABASTE?" />
        <div style={{ position: "absolute", left: 515, top: 420, width: 50, height: 930, background: "#8A5A34", border: `7px solid ${INK}` }} />
        {([["CapCut", "#15171F", -1], ["DaVinci Resolve", "#C2413B", 1], ["Premiere", "#6B4BD8", -1]] as [string, string, number][]).map(([t, c, d], i) => (
          <PopIn key={t} f={f} at={T.tres - 4 + i * 7} style={{ left: d < 0 ? 110 : 250, top: 470 + i * 220 }}>
            <div style={{ width: 720, height: 160, background: c, clipPath: d < 0 ? "polygon(10% 0,100% 0,100% 100%,10% 100%,0 50%)" : "polygon(0 0,90% 0,100% 50%,90% 100%,0 100%)", fontFamily: clay, fontSize: 82, lineHeight: "156px", textAlign: "center", color: "#FFFFFF" }}>{t}</div>
          </PopIn>
        ))}
        <Tanix f={f} x={260} y={1580} s={1.05} />
      </>
    ),
  },
  { // CapCut: a phone timeline that runs; then the Pro locks
    from: T.capcut - 4,
    draw: (f) => {
      const cap = ["así", "de", "rápido"][Math.floor(f / 9) % 3];
      const pro = f >= T.ojo;
      return (
        <>
          <Bg f={f} tone="#3B3F4C" />
          <Title f={f} at={T.capcut - 3} top={130} size={110} text="CAPCUT" />
          <div style={{ position: "absolute", left: 250, top: 300, width: 580, height: 1080, borderRadius: 64, background: "#0B0C10", border: `12px solid #C9CEDA`, overflow: "hidden", boxSizing: "border-box" }}>
            <div style={{ margin: "40px auto 0", width: 330, height: 520, overflow: "hidden", borderRadius: 14, position: "relative" }}>
              <Scene w={330} h={520} k={Math.floor(f / 20)} />
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 60, textAlign: "center", fontFamily: clay, fontSize: 70, color: YEL, textShadow: `4px 4px 0 ${INK}` }}>{cap}</div>
            </div>
            <Track x={0} y={620} w={900} h={90} cuts={[0, 0.2, 0.38, 0.6, 0.8]} off={(f * 4) % 180} color="#4AD6D9" />
            <Track x={0} y={724} w={900} h={50} cuts={[0, 0.3, 0.7]} off={(f * 4) % 180} color={YEL} />
            <div style={{ position: "absolute", left: 275, top: 600, width: 6, height: 190, background: "#FFFFFF" }} />
            <div style={{ position: "absolute", left: 24, right: 24, bottom: 50, display: "flex", justifyContent: "space-between" }}>
              {["Cortar", "Texto", "Efecto", "Voz"].map((t, i) => <div key={t} style={{ width: 118, height: 130, borderRadius: 18, background: "#262A35", textAlign: "center", fontFamily: clay, fontSize: 32, color: "#FFFFFF", paddingTop: 12, boxSizing: "border-box" }}>{t}<div>{pro && i > 1 ? <Lock s={64} /> : <div style={{ width: 46, height: 46, borderRadius: 12, background: "#4AD6D9", margin: "10px auto" }} />}</div></div>)}
            </div>
          </div>
          <Txt f={f} at={T.rapido} x={90} y={1410} w={900} size={64} text={pro ? <span style={{ color: YEL }}>ojo: unas funciones son de pago</span> : "rápido y desde el celular"} />
        </>
      );
    },
  },
  { // DaVinci: colour grading demo, 4K, needs a strong computer
    from: T.davinci - 4,
    draw: (f) => {
      const g = ease(f, T.davinci + 10, T.gratis, 0, 1);
      const pc = f >= T.pide + 6;
      return (
        <>
          <Bg f={f} tone="#4A1F25" />
          <Title f={f} at={T.davinci - 3} top={130} size={100} text="DAVINCI RESOLVE" />
          <Win x={60} y={300} w={960} h={740} title="Color" bar="#1D1F27">
            <div style={{ position: "absolute", left: 30, top: 24 }}><Scene w={888} h={400} k={1} sat={0.25 + g * 1.35} hue={g * -14} /></div>
            {["#E8262B", "#3FBF63", "#3C8CFF"].map((c, i) => (
              <div key={c} style={{ position: "absolute", left: 90 + i * 280, top: 450, width: 190, height: 190, borderRadius: 95, border: `16px solid ${c}`, boxSizing: "border-box" }}>
                <div style={{ position: "absolute", left: 65 + Math.cos(g * 3 + i * 2) * 44 * g, top: 65 + Math.sin(g * 3 + i * 2) * 44 * g, width: 28, height: 28, borderRadius: 14, background: "#FFFFFF" }} />
              </div>
            ))}
          </Win>
          {!pc ? <><Txt f={f} at={T.gratis} x={90} y={1080} w={900} size={84} color="#7FE3A1" text="versión gratis" /><Txt f={f} at={T.k4} x={90} y={1200} w={900} size={150} text="4K" /><Txt f={f} at={T.k4 + 6} x={90} y={1380} w={900} size={48} text="3840 × 2160, hasta 60 cuadros por segundo" /></> : (
            <>
              <div style={{ position: "absolute", left: 150, top: 1100, width: 250, height: 400, background: "#20242F", border: `9px solid ${INK}`, borderRadius: 20 }}>
                {[0, 1].map((i) => <svg key={i} style={{ position: "absolute", left: 40, top: 24 + i * 180 }} width={155} height={155} viewBox="-50 -50 100 100"><circle r={47} fill="#0C0D12" stroke="#7D869C" strokeWidth={5} /><g transform={`rotate(${f * 34})`}>{[0, 1, 2, 3].map((b) => <path key={b} d="M0 0 Q24 -8 38 -20 Q32 6 0 0Z" transform={`rotate(${b * 90})`} fill={RED} />)}</g></svg>)}
              </div>
              <Txt f={f} at={T.pide + 6} x={450} y={1190} w={560} size={76} align="left" text={<>pide un buen computador</>} />
            </>
          )}
        </>
      );
    },
  },
  { // Premiere: many tracks; the calendar pays every month
    from: T.premiere - 5,
    draw: (f) => {
      const m = Math.max(0, Math.floor((f - T.paga) / 9));
      return (
        <>
          <Bg f={f} tone="#3A2470" />
          <Title f={f} at={T.premiere - 4} top={130} size={110} text="PREMIERE" />
          <Win x={60} y={300} w={960} h={760} title="Línea de tiempo" bar="#4B33A6">
            <div style={{ position: "absolute", left: 200, top: 20, border: `6px solid #9E8BFF` }}><Scene w={540} h={280} k={Math.floor(f / 24)} /></div>
            {[0, 1, 2, 3, 4].map((i) => <Track key={i} x={24} y={340 + i * 66} w={900} h={54} cuts={[[0, 0.3, 0.7], [0.1, 0.4, 0.55], [0, 0.5], [0.2, 0.6, 0.85], [0, 0.25, 0.8]][i]} color={["#9E8BFF", "#C58BFF", "#4AD6D9", "#7FE3A1", "#FFC72C"][i]} />)}
            <div style={{ position: "absolute", left: 30 + ((f * 5) % 880), top: 330, width: 6, height: 330, background: "#FFFFFF" }} />
          </Win>
          {f < T.paga ? <Txt f={f} at={T.usado} x={90} y={1130} w={900} size={74} text="muy usado por profesionales" /> : (
            <>
              <div style={{ position: "absolute", left: 130, top: 1110, width: 330, height: 330, background: "#FFFFFF", border: `9px solid ${INK}`, borderRadius: 24, overflow: "hidden", textAlign: "center", fontFamily: clay, color: INK }}>
                <div style={{ height: 88, background: RED, color: "#FFFFFF", fontSize: 50, lineHeight: "84px" }}>pago</div>
                <div style={{ fontSize: 110, lineHeight: "220px" }}>{["ene", "feb", "mar", "abr", "may", "jun"][Math.min(m, 5)]}</div>
              </div>
              <Txt f={f} at={T.paga} x={500} y={1180} w={520} size={80} align="left" color={YEL} text="se paga por suscripción" />
            </>
          )}
        </>
      );
    },
  },
  { // nothing filmed: empty timeline
    from: T.siNo - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#22304F" />
        <Title f={f} at={T.siNo - 3} top={150} size={92} text="¿NO GRABASTE NADA?" />
        <Win x={60} y={420} w={960} h={620} title="0 videos" bar="#4B5163">
          {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 40, top: 60 + i * 150, width: 866, height: 110, border: "6px dashed #5B6378", borderRadius: 16 }} />)}
        </Win>
        {f >= T.entra ? <PopIn f={f} at={T.entra} style={{ left: 190, top: 610 }}><div style={{ width: 700, height: 260, background: CLAUDE, border: `10px solid ${INK}`, borderRadius: 34, fontFamily: clay, fontSize: 150, lineHeight: "234px", textAlign: "center", color: "#FFFFFF" }}>Claude</div></PopIn> : null}
        <Tanix f={f} x={540} y={1580} s={1.3} />
      </>
    ),
  },
  { // code → Remotion → video
    from: T.filma - 8,
    draw: (f) => {
      const r = ease(f, T.convierte, T.convierte + 26, 0, 1);
      return (
        <>
          <Bg f={f} tone="#3A2A20" />
          {f < T.escribe ? <><Title f={f} at={T.filma - 6} top={200} size={130} text="NO FILMA" /><div style={{ position: "absolute", left: 270, top: 620 }}><Camera s={540} /></div><Cross f={f} at={T.filma + 4} x={540} y={810} size={480} /></> : (
            <>
              <Title f={f} at={T.escribe} top={130} size={96} text="ESCRIBE CÓDIGO" />
              <Win x={60} y={290} w={960} h={410} title="Claude Code" bar={CLAUDE}>
                <CodeLines n={Math.floor((f - T.escribe) * 2.6)} size={42} lines={[["<Video segundos={30}>", CODE], ["  <Taza seLlena />", "#FFFFFF"], ["  <Texto>Café recién hecho</Texto>", "#FFFFFF"], ["</Video>", CODE]]} />
              </Win>
              {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 540 - 140 + (i - 1) * 320 * r, top: 760 + 220 * r, width: 280, height: 460, border: `9px solid ${INK}`, borderRadius: 18, overflow: "hidden", opacity: r > 0.02 ? 1 : 0 }}><Cup f={f} at={T.convierte - 6 + i * 12} w={280} h={460} /></div>)}
              <PopIn f={f} at={T.remotion} style={{ left: 290, top: 750 }}>
                <div style={{ width: 500, height: 170, background: "#1C6FE8", border: `9px solid ${INK}`, borderRadius: 26, textAlign: "center", fontFamily: clay, fontSize: 88, lineHeight: "150px", color: "#FFFFFF", translate: r > 0 && r < 1 ? `${Math.sin(f * 2) * 6}px 0` : "0 0" }}>Remotion</div>
              </PopIn>
              <Txt f={f} at={T.video1} x={90} y={1470} w={900} size={72} text="código → video" />
            </>
          )}
        </>
      );
    },
  },
  { // mid-video reward: this very video changes when its code changes
    from: T.crees - 8,
    draw: (f) => {
      const green = f >= T.verde;
      const big = f >= T.crezco;
      const s = 1.15 + 0.85 * pop(f, T.crezco, 14);
      const hot = (on: boolean) => ({ background: on ? YEL : "transparent", color: on ? INK : "#FFFFFF", padding: "0 10px" });
      return (
        <>
          <Bg f={f} tone={green ? "#15803D" : "#1D4ED8"} />
          <Title f={f} at={T.crees - 6} top={130} size={80} text="ESTE VIDEO ES CÓDIGO" />
          <Win x={60} y={280} w={960} h={330} title="editar.tsx" bar="#2B2F3A">
            <div style={{ padding: "34px 30px", fontFamily: mono, fontWeight: 700, fontSize: 50, lineHeight: 1.7, whiteSpace: "pre", color: "#FFFFFF" }}>
              <div>{"<Fondo color=\""}<span style={hot(f >= T.palabra && f < T.numero)}>{f >= T.verde - 8 ? typed(f, T.verde - 8, "verde", 1) : "azul"}</span>{"\" />"}</div>
              <div>{"<Tanix tamaño={"}<span style={hot(f >= T.numero)}>{big ? "2" : "1"}</span>{"} />"}</div>
            </div>
          </Win>
          <Tanix f={f} x={540} y={1580} s={s} />
        </>
      );
    },
  },
  { // error: a vague request
    from: T.eso - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#4A1F25" />
        <Title f={f} at={T.falle - 14} top={140} size={104} text="MI ERROR" color="#FF8C8F" />
        <PopIn f={f} at={T.hazme - 8} style={{ left: 90, top: 330 }}><div style={{ width: 900, padding: "36px 40px", boxSizing: "border-box", background: CLAUDE, border: `8px solid ${INK}`, borderRadius: "34px 34px 6px 34px", fontFamily: clay, fontSize: 70, color: "#FFFFFF" }}>{typed(f, T.hazme, "hazme un video bonito", 0.8)}</div></PopIn>
        {f >= T.salio ? <PopIn f={f} at={T.salio} style={{ left: 140, top: 580 }}><div style={{ width: 800, height: 460, background: "#B9BDC9", border: `9px solid ${INK}`, overflow: "hidden", position: "relative", fontFamily: "Arial", color: "#555B6B" }}>
          <div style={{ position: "absolute", left: 60, top: 60, fontSize: 80, rotate: "-7deg" }}>Video bonito</div>
          <div style={{ position: "absolute", right: 40, bottom: 40, fontSize: 40 }}>Texto de ejemplo</div>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: 60 + i * 150 + Math.sin(f / 5 + i) * 30, top: 240 + Math.cos(f / 6 + i * 2) * 60, width: 90, height: 90, background: ["#FF6BD6", "#6BFFB0", "#FFE66B", "#6BB5FF", "#FF7A6B"][i], borderRadius: i % 2 ? 45 : 0 }} />)}
        </div></PopIn> : null}
        <Cross f={f} at={T.cosa} x={540} y={810} size={380} />
        <Tanix f={f} x={540} y={1580} s={1.25} />
      </>
    ),
  },
  { // the fix: every detail changes the preview
    from: T.adivina - 14,
    draw: (f) => {
      const v = ease(f, T.formato, T.formato + 16, 0, 1);
      const w = 560 - 190 * v;
      const h = 330 + 330 * v;
      const rows: [number, string, string][] = [[T.tema, "Tema", "mi cafetería"], [T.duracion, "Duración", "30 segundos"], [T.formato, "Formato", "vertical"], [T.escena, "Escenas", "taza, precios, dirección"]];
      return (
        <>
          <Bg f={f} tone="#14432A" />
          <Title f={f} at={T.adivina - 12} top={130} size={92} text="DILE LOS DETALLES" />
          <div style={{ position: "absolute", left: 540 - w / 2, top: 290 + (660 - h) / 2, width: w, height: h, background: "#B9BDC9", border: `9px solid ${INK}`, borderRadius: 18, overflow: "hidden" }}>
            {f >= T.tema ? (f >= T.escena + 14 ? [<Cup key={0} f={f} at={T.escena} w={w} h={h} />, <Menu key={1} w={w} h={h} />, <Dir key={2} w={w} h={h} />][Math.min(2, Math.floor((f - T.escena) / 16) % 3)] : <Cup f={f} at={T.tema} w={w} h={h} />) : null}
          </div>
          {rows.map(([at, a, b], i) => <div key={a} style={{ position: "absolute", left: 80, top: 1000 + i * 122, width: 920, height: 104, borderBottom: `5px solid rgba(255,255,255,0.35)`, display: "flex", alignItems: "center", fontFamily: clay, fontSize: 54, color: "#FFFFFF" }}><span style={{ width: 300, color: f >= at ? YEL : "#8FA79A" }}>{a}</span><span style={{ fontSize: 50 }}>{typed(f, at, b, 1.3)}</span></div>)}
        </>
      );
    },
  },
  { // steps 1 and 2: installing
    from: T.son - 4,
    draw: (f) => {
      const two = f >= T.dos - 3;
      return (
        <>
          <Bg f={f} tone="#22304F" />
          <Step f={f} at={T.son - 2} n={two ? 2 : f >= T.uno - 3 ? 1 : 0} />
          <Title f={f} at={two ? T.dos - 2 : T.uno - 2} top={330} size={92} text={two ? "CREA EL PROYECTO" : "INSTALA"} />
          {!two ? (
            <>
              {([["Node", "#3FA34D", T.node], ["Claude Code", CLAUDE, T.ccode]] as [string, string, number][]).map(([t, c, at], i) => <PopIn key={t} f={f} at={at} style={{ left: 120, top: 500 + i * 230 }}><div style={{ width: 840, height: 190, background: c, border: `9px solid ${INK}`, borderRadius: 26, fontFamily: clay, fontSize: 104, lineHeight: "168px", textAlign: "center", color: "#FFFFFF" }}>{t}</div></PopIn>)}
              <PopIn f={f} at={T.gratis2 - 8} style={{ left: 120, top: 1000 }}><div style={{ width: 840, display: "flex", alignItems: "center", gap: 30, fontFamily: clay, fontSize: 62, lineHeight: 1.1, color: YEL, textShadow: `4px 4px 0 ${INK}` }}><Lock s={150} />el plan gratis de Claude no lo incluye</div></PopIn>
              <Tanix f={f} x={540} y={1580} s={1} />
            </>
          ) : (
            <Win x={50} y={500} w={980} h={640} title="Terminal" bar="#2B2F3A">
              <CodeLines n={Math.floor((f - T.dos) * 2.8)} size={43} lines={[["> npx create-video@latest", CODE], ["    --yes --blank mi-video", CODE], ["> cd mi-video", "#FFFFFF"], ["> npx remotion skills add", CODE], ["> npm run dev", "#FFFFFF"], ["  Remotion Studio abierto", "#8FB4FF"]]} />
            </Win>
          )}
        </>
      );
    },
  },
  { // steps 3 and 4: ask, review, export
    from: T.tresP - 4,
    draw: (f) => {
      const four = f >= T.cuatroP - 3;
      const fixed = f >= T.corrige + 6;
      const p = ease(f, T.exporta, T.mp4 + 12, 0, 1);
      return (
        <>
          <Bg f={f} tone="#22304F" />
          <Step f={f} at={T.tresP - 60} n={four ? 4 : 3} />
          <Title f={f} at={four ? T.cuatroP - 2 : T.tresP - 2} top={330} size={92} text={four ? "REVISA Y EXPORTA" : "PIDE TU VIDEO"} />
          {!four ? <><Win x={50} y={500} w={980} h={440} title="Terminal" bar={CLAUDE}><CodeLines n={Math.floor((f - T.tresP) * 2)} size={43} lines={[["> claude", CODE], ["", INK], ["> Crea un video vertical de", "#FFFFFF"], ["  30 segundos sobre mi café", "#FFFFFF"]]} /></Win><Tanix f={f} x={540} y={1580} s={1.2} /></> : (
            <>
              <div style={{ position: "absolute", left: 340, top: 480, width: 400, height: 700, border: `10px solid ${INK}`, borderRadius: 24, overflow: "hidden" }}>
                <Cup f={f} at={T.cuatroP - 40} w={400} h={700} label={fixed ? "Café" : "Cfaé"} />
              </div>
              {!fixed && f >= T.revisa ? <div style={{ position: "absolute", left: 390, top: 530, width: 300, height: 160, border: `10px solid ${RED}`, borderRadius: 70 }} /> : null}
              <div style={{ position: "absolute", left: 90, top: 1240, width: 900, height: 90, border: `8px solid ${INK}`, borderRadius: 20, background: "#2B2F3A", overflow: "hidden" }}><div style={{ width: `${p * 100}%`, height: "100%", background: "#3FBF63" }} /></div>
              <Txt f={f} at={T.exporta} x={90} y={1360} w={900} size={84} text={p >= 1 ? "video.mp4 listo" : `exportando ${Math.round(p * 100)} %`} />
            </>
          )}
        </>
      );
    },
  },
  { // FAQ
    from: T.necesito - 4,
    draw: (f) => {
      const b = f >= T.sirve - 4;
      return (
        <>
          <Bg f={f} tone={b ? "#22304F" : "#3A2470"} />
          <Title f={f} at={b ? T.sirve - 3 : T.necesito - 3} top={170} size={88} text={b ? "¿SIRVE PARA EDITAR MI PASEO?" : "¿NECESITO PROGRAMAR?"} />
          {!b ? (
            <>
              <Txt f={f} at={T.empezar - 6} x={90} y={440} w={900} size={104} color={CODE} text="Para empezar, no" />
              {f >= T.revisa2 - 4 ? <><div style={{ position: "absolute", left: 290, top: 720, width: 500, height: 320, border: `10px solid ${INK}`, borderRadius: 20, overflow: "hidden" }}><Scene w={500} h={320} k={0} /></div><svg style={{ position: "absolute", left: 330 + ((Math.sin(f / 12) + 1) / 2) * 260, top: 760 }} width={260} height={300} viewBox="0 0 130 150"><circle cx={52} cy={52} r={42} fill="rgba(255,255,255,0.35)" stroke={YEL} strokeWidth={12} /><line x1={84} y1={86} x2={118} y2={136} stroke={YEL} strokeWidth={16} strokeLinecap="round" /></svg><Txt f={f} at={T.revisa2} x={90} y={1090} w={900} size={70} text="pero revisa siempre el resultado" /></> : null}
              <Tanix f={f} x={540} y={1590} s={0.95} />
            </>
          ) : (
            <>
              {[0, 1, 2].map((i) => { const go = ease(f, T.mejor, T.capcut2 + 6, 0, 1); return <Clip key={i} x={110 + i * 300} y={480 + go * 240} w={270} h={180} k={i} rot={(i - 1) * 5 * (1 - go)} />; })}
              {([["CapCut", "#15171F", T.capcut2], ["DaVinci", "#C2413B", T.davinci2]] as [string, string, number][]).map(([t, c, at], i) => <PopIn key={t} f={f} at={at} style={{ left: 80 + i * 470, top: 950 }}><div style={{ width: 450, height: 220, background: c, border: `9px solid #FFFFFF`, borderRadius: 28, boxSizing: "border-box", fontFamily: clay, fontSize: 98, lineHeight: "200px", textAlign: "center", color: "#FFFFFF" }}>{t}</div></PopIn>)}
              <Tanix f={f} x={540} y={1590} s={1} />
            </>
          )}
        </>
      );
    },
  },
  { // sale: a business program tailored to the shop
    from: T.falta - 26,
    draw: (f) => {
      const k = ease(f, T.tanosoft, T.medida, 0, 1);
      return (
        <>
          <Bg f={f} tone="#5A1626" />
          <Title f={f} at={T.falta - 24} top={150} size={92} text="¿Y PARA TU NEGOCIO?" />
          <Win x={90 + (1 - k) * 90} y={400} w={900 - (1 - k) * 180} h={640} title={k > 0.5 ? "Cafetería El Mirador" : "Sistema genérico"} bar={k > 0.5 ? WINE : "#6B7288"} bg="#F4F5F8">
            {["Ventas de hoy", "Inventario", "Clientes"].map((t, i) => <div key={t} style={{ position: "absolute", left: 40, right: 40, top: 40 + i * 170, height: 140, borderRadius: 18, background: k > i * 0.3 + 0.1 ? [RED, "#3FBF63", YEL][i] : "#D3D7E0", fontFamily: clay, fontSize: 62, lineHeight: "140px", paddingLeft: 36, color: k > i * 0.3 + 0.1 ? (i === 2 ? INK : "#FFFFFF") : "#9AA0AE" }}>{t}</div>)}
          </Win>
          <PopIn f={f} at={T.tanosoft} style={{ left: 420, top: 1100 }}><TanoMark size={240} /></PopIn>
          <Txt f={f} at={T.medida - 6} x={60} y={1370} w={960} size={62} text="TanoSoft: software a tu medida" />
          <Txt f={f} at={T.medida + 2} x={60} y={1470} w={960} size={52} color={YEL} text="tanosoft.onrender.com" />
        </>
      );
    },
  },
  { // gift: the prompt, to pause and copy
    from: T.prometido - 8,
    draw: (f) => {
      const y = (t: string) => <span style={{ background: f >= T.cambia ? YEL : "#FFE9A8" }}>{t}</span>;
      return (
        <>
          <Bg f={f} tone="#14432A" />
          <Title f={f} at={T.prometido - 6} top={130} size={92} text="PAUSA Y COPIA" />
          <PopIn f={f} at={T.prometido - 4} style={{ left: 60, top: 270 }}>
            <div style={{ width: 960, height: 1280, background: PAPER, border: `9px solid ${INK}`, borderRadius: 20, padding: "44px 48px", boxSizing: "border-box", fontFamily: sans, fontWeight: 700, fontSize: 54, lineHeight: 1.36, color: INK }}>
              Crea con Remotion un video vertical (1080×1920) de {y("30 segundos")} sobre {y("mi cafetería")}.
              <div style={{ height: 22 }} />Escena 1: {y("una taza que se llena")}.
              <br />Escena 2: {y("tres productos con su precio")}.
              <br />Escena 3: {y("dirección y WhatsApp")}.
              <div style={{ height: 22 }} />Colores: {y("café y crema")}. Textos grandes, en español y sin errores.
              <div style={{ height: 22 }} />Muéstramelo en Remotion Studio antes de exportarlo a MP4.
            </div>
          </PopIn>
        </>
      );
    },
  },
  { // challenge: 20 photos
    from: T.reto - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A2470" />
        <Title f={f} at={T.reto - 3} top={130} size={120} text="RETO" color={YEL} />
        {Array.from({ length: 20 }, (_, i) => { const p = pop(f, T.veinte - 6 + i); return <div key={i} style={{ position: "absolute", left: 90 + (i % 5) * 184, top: 320 + Math.floor(i / 5) * 170, width: 168, height: 152, background: "#FFFFFF", padding: 9, boxSizing: "border-box", rotate: `${((i * 7) % 5) - 2}deg`, scale: String(p), opacity: vis(p) }}><Scene w={150} h={134} k={i} /></div>; })}
        <Txt f={f} at={T.hoy - 6} x={90} y={1020} w={900} size={74} color={YEL} text="para hoy mismo" />
        {([["CapCut", "#15171F", T.capcut3], ["Claude", CLAUDE, T.claude3]] as [string, string, number][]).map(([t, c, at], i) => <PopIn key={t} f={f} at={at} style={{ left: 80 + i * 470, top: 1170 }}><div style={{ width: 450, height: 250, background: c, border: `9px solid #FFFFFF`, borderRadius: 28, boxSizing: "border-box", fontFamily: clay, fontSize: 104, lineHeight: "232px", textAlign: "center", color: "#FFFFFF" }}>{t}</div></PopIn>)}
      </>
    ),
  },
  { // comment question + follow
    from: T.dime - 6,
    draw: (f) => (
      <>
        <Bg f={f} tone="#22304F" />
        <Title f={f} at={T.dime - 5} top={170} size={92} text="¿QUÉ VIDEO QUIERES HACER?" />
        <PopIn f={f} at={T.dime + 8} style={{ left: 80, top: 460 }}><div style={{ width: 920, height: 150, padding: "0 40px", boxSizing: "border-box", background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 28, fontFamily: sans, fontWeight: 700, fontSize: 52, lineHeight: "134px", color: INK }}>{typed(f, T.que2, "Uno para mi peluquería", 0.9)}<span style={{ opacity: Math.floor(f / 8) % 2 }}>|</span></div></PopIn>
        <PopIn f={f} at={T.digo} style={{ left: 200, top: 650 }}><div style={{ width: 800, height: 150, padding: "0 40px", boxSizing: "border-box", background: WINE, border: `8px solid ${INK}`, borderRadius: 28, fontFamily: sans, fontWeight: 700, fontSize: 48, lineHeight: "134px", color: "#FFFFFF" }}>TanoSoft: empieza con…</div></PopIn>
        <PopIn f={f} at={T.sigueme} style={{ left: 265, top: 880 }}><div style={{ width: 550, padding: "26px 0", textAlign: "center", background: RED, border: `8px solid ${INK}`, borderRadius: 60, fontFamily: px, fontSize: 80, color: "#FFFFFF" }}>+ SEGUIR</div></PopIn>
        <Tanix f={f} x={540} y={1580} s={1.3} />
        {f >= T.sigueme ? <PixelFx fx={confetti} x={540} y={400} scale={7} at={T.sigueme} /> : null}
      </>
    ),
  },
];
const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: a strip of film runs across the screen
const FilmCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -6 || t > 6) return null;
  return (
    <div style={{ position: "absolute", left: interpolate(t, [-6, 6], [1080, -1400]), top: 0, width: 1400, height: 1920, background: "#0B0B0F" }}>
      {[40, 1780].map((y) => Array.from({ length: 12 }, (_, i) => <div key={`${y}${i}`} style={{ position: "absolute", left: 24 + i * 116, top: y, width: 70, height: 100, borderRadius: 14, background: "#E9E4D6" }} />))}
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 30 + i * 690, top: 200, width: 650, height: 1520, background: i ? CLAUDE : EDIT }} />)}
    </div>
  );
};

// memes: they fill the silences that boca.py leaves in the voice ("pausas" in the voice script)
const MEMES = boca.pauses.map((p) => ({ ...p, from: Math.round(p.start * FPS), frames: Math.round(p.seconds * FPS) }));
const Meme: React.FC<{ m: (typeof MEMES)[number] }> = ({ m }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0B0F" }}>
      <div style={{ position: "absolute", left: 0, top: 380, width: 1080, height: 1000, overflow: "hidden", scale: String(interpolate(f, [0, 4, m.frames], [0.86, 1, 1.05], clamp)) }}>
        <OffthreadVideo src={staticFile(`memes/${m.clip}.mp4`)} volume={0.8} style={{ width: 1080, height: 1000 }} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 1440, width: 960, textAlign: "center", fontFamily: clay, fontSize: 84, lineHeight: 1.05, color: "#FFFFFF" }}>{m.text}</div>
    </AbsoluteFill>
  );
};
// music: Kevin MacLeod (CC BY 4.0, credit in the caption). It drops out while a meme speaks.
const MUSIC = 0.26;
const quiet = (fr: number) => MEMES.reduce((v, m) => v * interpolate(fr, [m.from - 5, m.from, m.from + m.frames, m.from + m.frames + 8], [1, 0.12, 0.12, 1], clamp), 1);
const inError = (fr: number) => interpolate(fr, [T.eso - 10, T.eso, T.adivina - 10, T.adivina], [0, 1, 1, 0], clamp);

export const EditarVideo: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <AbsoluteFill style={{ isolation: "isolate" }}>{shot.draw(f)}</AbsoluteFill>
      {CUTS.map((c) => <FilmCut key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      {MEMES.map((m) => <Sequence key={m.clip} from={m.from} durationInFrames={m.frames}><Meme m={m} /></Sequence>)}
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}><TanoMark size={70} /></div>
      <Audio src={staticFile("voiceover/tanosoft-editar/voz.wav")} />
      <Audio src={staticFile("music/carefree.mp3")} volume={(fr) => MUSIC * quiet(fr) * (1 - inError(fr)) * interpolate(fr, [0, 15, EDITAR_TOTAL - 50, EDITAR_TOTAL], [0, 1, 1, 0], clamp)} />
      <Sequence from={T.eso - 10} durationInFrames={T.adivina - T.eso + 10} layout="none">
        <Audio src={staticFile("music/sneaky-snitch.mp3")} volume={(fr) => 0.22 * quiet(fr + T.eso - 10) * inError(fr + T.eso - 10)} />
      </Sequence>
      {CUTS.map((c) => <Sfx key={c} at={c - 4} src="whoosh_1.wav" volume={0.12} />)}
      <Sfx at={0} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.final} src="notify_1.wav" volume={0.3} />
      {[0, 1, 2, 3].map((i) => <Sfx key={i} at={T.picar + i * 11} src="click_1.wav" volume={0.4} />)}
      <Sfx at={T.ojo} src="glitch_1.wav" volume={0.2} />
      <Sfx at={T.escribe} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.verde} src="pop_1.wav" volume={0.4} />
      <Sfx at={T.crezco} src="riser_2.wav" volume={0.3} />
      <Sfx at={T.cosa} src="subdrop_1.wav" volume={0.35} />
      <Sfx at={T.dos} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.mp4 + 12} src="notify_2.wav" volume={0.3} />
      <Sfx at={T.sigueme} src="click_1.wav" volume={0.45} />
      {[T.verdad, T.capcut, T.premiere, T.entra, T.remotion, T.falta].map((t) => <Sfx key={`p${t}`} at={t} src="pop_2.wav" volume={0.3} />)}
      {[T.tema, T.duracion, T.formato, T.escena].map((t) => <Sfx key={`c${t}`} at={t} src="click_1.wav" volume={0.4} />)}
      {[T.uno, T.dos, T.tresP, T.cuatroP].map((t) => <Sfx key={`n${t}`} at={t} src="pop_3.wav" volume={0.32} />)}
      <Sfx at={T.k4} src="notify_1.wav" volume={0.25} />
      <Sfx at={T.paga} src="subdrop_1.wav" volume={0.25} />
      <Sfx at={T.medida} src="impact_1.wav" volume={0.25} />
      <Sfx at={T.prometido} src="notify_2.wav" volume={0.3} />
      <Sfx at={T.reto} src="riser_1.wav" volume={0.22} />
      <Sfx at={T.capcut3} src="swipe_1.wav" volume={0.3} />
      <Sfx at={T.claude3} src="swipe_1.wav" volume={0.3} />
    </AbsoluteFill>
  );
};

export const MiniEditar: React.FC = () => <AbsoluteFill>{SHOTS[0].draw(0)}</AbsoluteFill>;
