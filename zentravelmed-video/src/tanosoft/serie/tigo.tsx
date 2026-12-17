// TanoSoft · Noticia: ¿por qué se cayeron Tigo y Movistar al tiempo? (user's request, 2026-12-17). Mystery hook + topic question.
// Teaching path: two towns, each with its own road → since October both use ONE road (Movistar is now Tigo) → if that road is
// blocked both towns stop → Dec 3 fibre cut (vandalism, per Tigo) / Dec 15 platform failure (preliminary) → mid-video reward:
// automatic compensation after 2.5 h → TANIX blames his phone → what is known on Dec 17 → FAQ → sale (offline-first software)
// → checklist gift → challenge (2 hours?) → comment question. One colour per idea: network = blue, failure = red, money = green,
// time = yellow. Brands only as names and colours, never logos.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-tigo.json";
import { clamp, TanoMark } from "../gitgithub";

const L = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
const px = loadPixel("normal", { weights: ["700"], ...L }).fontFamily;
const clay = loadFredoka("normal", { weights: ["700"], ...L }).fontFamily;

const INK = "#07060A";
const YEL = "#FFC72C";
const RED = "#E8262B";
const PAPER = "#F7F3EA";
const NET = "#3C8CFF"; // the network / road
const MONEY = "#2ECC71"; // compensation
const TIGO = "#1C3F94"; // brand colours only, no logos
const MOV = "#29B6F6";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const TIGO_TOTAL = VOICE_END + END_HOLD;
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
  final: cue("final"), martes: cue("Martes"), dos0: cue("dos"), miles: cue("Miles"), sin0: cue("sin"), ni: cue("Ni"), datos: cue("datos"),
  bogota: cue("Bogotá"), antioquia: cue("Antioquia"), valle: cue("Valle"), durante: cue("durante"),
  para: cue("Para"), imagina: cue("imagina"), cada0: cue("cada"), antes: cue("antes"), tigo1: cue("Tigo"), mov1: cue("Movistar"),
  pero: cue("Pero"), octubre: cue("octubre"), misma: cue("misma"), ojo: cue("ojo"), cuatro: cue("cuatro"),
  entonces: cue("Entonces"), tapa: cue("tapa"), quietos: cue("quietos"), veces: cue("veces"),
  tres: cue("tres"), vandalismo: cue("vandalismo"), cortaron: cue("cortaron"), quince: cue("quince"), plataforma: cue("plataforma"), trabara: cue("trabara"),
  ahora: cue("Ahora"), plata: cue("plata"), segun: cue("Según"), horas0: cue("horas"), compensar: cue("compensar"),
  reclamar: cue("reclamar"), automatico: cue("automático"), factura: cue("factura"), tiempo: cue("tiempo"),
  yo: cue("Yo"), embarre: cue("embarré"), reinicie: cue("reinicié"), saque: cue("saqué"), borro: cue("borro"), error: cue("Error"),
  primero: cue("Primero"), preguntale: cue("pregúntale"), todos: cue("todos"), culpa: cue("culpa"),
  sabe: cue("¿Y"), diecisiete: cue("diecisiete"), pidio: cue("pidió"), plazo: cue("plazo"), oficial: cue("oficial"), aparte: cue("aparte"), alzas: cue("alzas"),
  dudas: cue("Dos"), mov2: cue("¿Movistar"), marca: cue("marca"), me: cue("¿Me"), si2: cue("Sí,"),
  negocio: cue("negocio"), internet: cue("internet,"), tanosoft: cue("TanoSoft"), vendiendo: cue("vendiendo"), vuelve: cue("vuelve"), sincroniza: cue("sincroniza"),
  prometido: cue("prometido"), uno: cue("uno"), dos2: cue("Dos,"), tres2: cue("Tres"), captura: cue("captura"),
  reto: cue("Reto"), horas2: cue("horas"), compensan: cue("compensan"),
  cuentame: cue("cuéntame"), ciudad: cue("ciudad"), sigueme: cue("Sígueme"),
};

const POSES: [number, number][] = [
  [0, 9], [T.final, 22], [T.martes, 4], [T.para, 6], [T.entonces, 9], [T.ahora, 18], [T.yo, 12], [T.error, 9],
  [T.primero, 13], [T.sabe, 11], [T.dudas, 5], [T.negocio, 17], [T.prometido, 22], [T.reto, 2], [T.cuentame, 6], [T.sigueme, 18], [VOICE_END, 21],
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
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 3px, transparent 3px)", backgroundSize: "54px 54px", translate: `${(f * 0.4) % 54}px 0` }} />
  </AbsoluteFill>
);

// ---------- helpers ----------
const Tag: React.FC<{ f: number; at: number; x: number; y: number; w?: number; color: string; text: string; size?: number; dark?: boolean; rot?: number }> = ({ f, at, x, y, w, color, text, size = 54, dark, rot = 0 }) => {
  const p = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, padding: "12px 26px", boxSizing: "border-box", textAlign: "center", background: color, border: `6px solid ${INK}`, borderRadius: 18, boxShadow: `7px 7px 0 ${INK}`, fontFamily: clay, fontSize: size, lineHeight: 1.1, color: dark ? INK : "#FFFFFF", scale: String(p), opacity: vis(p), rotate: `${rot}deg` }}>{text}</div>
  );
};

const Bars: React.FC<{ n: number; color: string; h?: number }> = ({ n, color, h = 44 }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: h * 0.12 }}>
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: h * 0.2, height: h * (0.3 + i * 0.23), borderRadius: 3, background: i < n ? color : "rgba(255,255,255,0.18)" }} />)}
  </div>
);

// a phone: operator name + bars on top, a message in the middle
const Phone: React.FC<{ x: number; y: number; s?: number; op: string; opColor: string; bars: number; msg: string; msgColor?: string; rot?: number }> = ({ x, y, s = 1, op, opColor, bars, msg, msgColor = "#FFFFFF", rot = 0 }) => (
  <div style={{ position: "absolute", left: x - 160 * s, top: y - 300 * s, width: 320 * s, height: 600 * s, borderRadius: 46 * s, background: "#15171F", border: `${8 * s}px solid ${INK}`, boxShadow: `${10 * s}px ${10 * s}px 0 ${INK}`, rotate: `${rot}deg`, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 18 * s, right: 18 * s, top: 18 * s, height: 70 * s, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontFamily: clay, fontSize: 36 * s, color: opColor }}>{op}</span>
      <Bars n={bars} color={bars === 0 ? RED : "#FFFFFF"} h={40 * s} />
    </div>
    <div style={{ position: "absolute", left: 10 * s, right: 10 * s, top: 230 * s, textAlign: "center", fontFamily: clay, fontSize: 46 * s, lineHeight: 1.1, color: msgColor }}>{msg}</div>
  </div>
);

const Cross: React.FC<{ f: number; at: number; x: number; y: number; size: number }> = ({ f, at, x, y, size }) => {
  const p = interpolate(f, [at, at + 8], [0, 1], clamp);
  if (f < at) return null;
  return (
    <svg style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible" }} width={size} height={size}>
      <line x1={0} y1={0} x2={size * p} y2={size * p} stroke={RED} strokeWidth={size * 0.13} strokeLinecap="round" />
      <line x1={size} y1={0} x2={size - size * p} y2={size * p} stroke={RED} strokeWidth={size * 0.13} strokeLinecap="round" />
    </svg>
  );
};

const Clock: React.FC<{ x: number; y: number; r: number; fill: number; color: string; label?: string; mark?: number }> = ({ x, y, r, fill, color, label, mark }) => {
  const c = 2 * Math.PI * (r - 20);
  return (
    <svg style={{ position: "absolute", left: x - r, top: y - r, overflow: "visible" }} width={r * 2} height={r * 2}>
      <circle cx={r} cy={r} r={r} fill="#FFFFFF" stroke={INK} strokeWidth={10} />
      <circle cx={r} cy={r} r={r - 20} fill="none" stroke={color} strokeWidth={40} strokeDasharray={`${c * fill} ${c}`} transform={`rotate(-90 ${r} ${r})`} />
      {mark !== undefined ? <line x1={r} y1={r} x2={r + Math.sin(mark * 2 * Math.PI) * (r + 18)} y2={r - Math.cos(mark * 2 * Math.PI) * (r + 18)} stroke={RED} strokeWidth={10} strokeLinecap="round" /> : null}
      <circle cx={r} cy={r} r={r * 0.42} fill="#FFFFFF" />
      {label ? <text x={r} y={r + r * 0.12} textAnchor="middle" fontFamily={clay} fontSize={r * 0.34} fill={INK}>{label}</text> : null}
    </svg>
  );
};

const House: React.FC<{ x: number; y: number; color: string; s?: number }> = ({ x, y, color, s = 1 }) => (
  <div style={{ position: "absolute", left: x - 60 * s, top: y - 70 * s, width: 120 * s, height: 140 * s }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, borderLeft: `${60 * s}px solid transparent`, borderRight: `${60 * s}px solid transparent`, borderBottom: `${60 * s}px solid ${INK}` }} />
    <div style={{ position: "absolute", left: 10 * s, top: 54 * s, width: 100 * s, height: 86 * s, background: color, border: `${6 * s}px solid ${INK}`, boxSizing: "border-box", borderRadius: 8 * s }}>
      <div style={{ position: "absolute", left: 32 * s, top: 34 * s, width: 24 * s, height: 40 * s, background: INK, borderRadius: 4 * s }} />
    </div>
  </div>
);

const Town: React.FC<{ x: number; y: number; color: string; name: string; alarm?: boolean; f: number }> = ({ x, y, color, name, alarm, f }) => (
  <>
    <House x={x - 70} y={y + 14} color={color} s={0.75} />
    <House x={x} y={y} color={color} />
    <House x={x + 70} y={y + 14} color={color} s={0.75} />
    <div style={{ position: "absolute", left: x - 160, width: 320, top: y + 84, textAlign: "center", fontFamily: clay, fontSize: 52, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>{name}</div>
    {alarm ? <div style={{ position: "absolute", left: x - 40, top: y - 170, width: 80, height: 80, borderRadius: 40, background: RED, border: `6px solid ${INK}`, textAlign: "center", fontFamily: px, fontSize: 60, lineHeight: "70px", color: "#FFFFFF", scale: String(1 + 0.12 * Math.max(0, Math.sin(f / 4))) }}>!</div> : null}
  </>
);

type Pt = [number, number];
const along = (pts: Pt[], t: number): Pt => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = Math.max(0, Math.min(1, t)) * segs.reduce((a, b) => a + b, 0);
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) {
      const k = segs[i] ? d / segs[i] : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};
const Road: React.FC<{ pts: Pt[]; color: string; w?: number; opacity?: number }> = ({ pts, color, w = 70, opacity = 1 }) => (
  <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity }} width={1080} height={1920}>
    <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={INK} strokeWidth={w + 16} strokeLinejoin="round" strokeLinecap="round" />
    <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
    <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={6} strokeDasharray="26 26" strokeLinejoin="round" />
  </svg>
);
const Car: React.FC<{ p: Pt; color: string }> = ({ p, color }) => (
  <div style={{ position: "absolute", left: p[0] - 24, top: p[1] - 24, width: 48, height: 48, borderRadius: 14, background: color, border: `5px solid ${INK}` }} />
);
const Cloud: React.FC<{ x: number; y: number; label: string; off?: boolean }> = ({ x, y, label, off }) => (
  <div style={{ position: "absolute", left: x - 190, top: y - 80, width: 380, height: 160, borderRadius: 80, background: off ? "#3A3D48" : "#FFFFFF", border: `8px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, textAlign: "center", fontFamily: clay, fontSize: 56, lineHeight: "144px", color: off ? "#9AA0AE" : INK }}>{label}</div>
);

// two towns → one cloud. m = 0: each town has its own road; m = 1: both share one trunk road
const A0: Pt[] = [[260, 520], [330, 900], [440, 1230]];
const B0: Pt[] = [[820, 520], [750, 900], [640, 1230]];
const A1: Pt[] = [[260, 520], [540, 860], [540, 1230]];
const B1: Pt[] = [[820, 520], [540, 860], [540, 1230]];
const Roads: React.FC<{ f: number; m: number; blocked?: number; alarm?: boolean }> = ({ f, m, blocked = 0, alarm }) => {
  const cars: React.ReactNode[] = [];
  for (let k = 0; k < 4; k++) {
    for (const [own, shared, col, off] of [[A0, A1, TIGO, 0], [B0, B1, MOV, 0.5]] as [Pt[], Pt[], string, number][]) {
      let t = ((f / 110 + k / 4 + off / 4) % 1);
      if (blocked > 0) t = Math.min(t, 0.5 - k * 0.07 - off * 0.03) * blocked + t * (1 - blocked);
      const pa = along(own, t);
      const pb = along(shared, t);
      cars.push(<Car key={`${col}${k}`} p={[pa[0] + (pb[0] - pa[0]) * m, pa[1] + (pb[1] - pa[1]) * m]} color={col} />);
    }
  }
  return (
    <>
      <Road pts={A0} color={TIGO} opacity={1 - m} />
      <Road pts={B0} color={MOV} opacity={1 - m} />
      <Road pts={A1} color={NET} opacity={m} />
      <Road pts={B1} color={NET} opacity={m} />
      {cars}
      <Cloud x={540} y={1260} label="INTERNET" off={blocked > 0.5} />
      <Town x={260} y={430} color={TIGO} name="Tigo" alarm={alarm} f={f} />
      <Town x={820} y={430} color={MOV} name="Movistar" alarm={alarm} f={f} />
    </>
  );
};

type Shot = { from: number; draw: (f: number) => React.ReactNode };

const SHOTS: Shot[] = [
  // 1 · hook: both operators drop to zero bars at once
  {
    from: 0,
    draw: (f) => {
      const n = f < 24 ? 4 : f < 34 ? 2 : 0;
      return (
        <>
          <Bg f={f} tone="#3A1016" />
          <div style={{ position: "absolute", left: 50, right: 50, top: 150, textAlign: "center", fontFamily: px, fontSize: 92, lineHeight: 1.05, color: "#FFFFFF", textShadow: `6px 6px 0 ${INK}` }}>¿POR QUÉ SE CAYERON LOS DOS?</div>
          <Phone x={300} y={700} s={0.95} op="Tigo" opColor="#8FB4FF" bars={n} msg={n ? "" : "Sin servicio"} msgColor={RED} rot={-6} />
          <Phone x={780} y={700} s={0.95} op="Movistar" opColor={MOV} bars={n} msg={n ? "" : "Sin servicio"} msgColor={RED} rot={6} />
          <Tag f={f} at={T.final} x={110} y={1060} w={860} color={YEL} dark size={48} text="🎁 al final: qué hacer si se cae" />
          <Tanix f={f} x={540} y={1570} s={0.95} />
        </>
      );
    },
  },
  // 2 · the day and the hour
  {
    from: T.martes - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#16213F" />
        <PopIn f={f} at={T.martes - 4} style={{ left: 120, top: 200 }}>
          <div style={{ width: 380, height: 380, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `10px 10px 0 ${INK}`, overflow: "hidden", textAlign: "center" }}>
            <div style={{ height: 100, background: RED, fontFamily: clay, fontSize: 56, lineHeight: "100px", color: "#FFFFFF" }}>MARTES</div>
            <div style={{ fontFamily: clay, fontSize: 170, lineHeight: "190px", color: INK }}>15</div>
            <div style={{ fontFamily: clay, fontSize: 50, color: INK }}>diciembre</div>
          </div>
        </PopIn>
        <PopIn f={f} at={T.dos0} style={{ left: 580, top: 230 }}>
          <Clock x={170} y={160} r={160} fill={interpolate(f, [T.dos0, T.dos0 + 20], [0, 2 / 12], clamp)} color={YEL} label="2:00 p.m." />
        </PopIn>
        <PopIn f={f} at={T.miles} style={{ left: 0, top: 0 }}>
          <Phone x={540} y={1000} s={0.75} op="Sin señal" opColor="#9AA0AE" bars={0} msg="Sin servicio" msgColor={RED} />
        </PopIn>
        <PopIn f={f} at={T.ni} style={{ left: 90, top: 820 }}><div style={{ fontSize: 120 }}>🏠</div></PopIn>
        <PopIn f={f} at={T.ni + 6} style={{ left: 50, top: 990, fontFamily: clay, fontSize: 48, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>internet casa</PopIn>
        <Cross f={f} at={T.ni + 8} x={160} y={900} size={150} />
        <PopIn f={f} at={T.datos} style={{ left: 840, top: 820 }}><div style={{ fontSize: 120 }}>📶</div></PopIn>
        <PopIn f={f} at={T.datos + 6} style={{ left: 760, top: 990, fontFamily: clay, fontSize: 48, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>datos calle</PopIn>
        <Cross f={f} at={T.datos + 8} x={900} y={900} size={150} />
      </>
    ),
  },
  // 3 · where: regions that reported it, and for how long
  {
    from: T.bogota - 6,
    draw: (f) => (
      <>
        <Bg f={f} tone="#16213F" />
        <Title f={f} at={T.bogota - 6} top={170} size={76} text="REPORTES DE CAÍDA" />
        {([["Bogotá", T.bogota], ["Antioquia", T.antioquia], ["Valle del Cauca", T.valle]] as [string, number][]).map(([n, at], i) => (
          <PopIn key={n} f={f} at={at} style={{ left: 140, top: 360 + i * 190 }}>
            <div style={{ width: 800, height: 150, display: "flex", alignItems: "center", gap: 30, padding: "0 34px", boxSizing: "border-box", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 26, boxShadow: `9px 9px 0 ${INK}` }}>
              <div style={{ width: 54, height: 54, borderRadius: 27, background: RED, border: `5px solid ${INK}`, scale: String(1 + 0.15 * Math.max(0, Math.sin((f - at) / 4))) }} />
              <span style={{ fontFamily: clay, fontSize: 64, color: INK }}>{n}</span>
              <span style={{ marginLeft: "auto" }}><Bars n={0} color={RED} h={60} /></span>
            </div>
          </PopIn>
        ))}
        <PopIn f={f} at={T.durante} style={{ left: 0, top: 0 }}>
          <Clock x={540} y={1180} r={150} fill={interpolate(f, [T.durante, T.durante + 40], [0, 0.33], clamp)} color={YEL} label="horas" />
        </PopIn>
        <Tag f={f} at={T.durante + 10} x={140} y={1380} w={800} color={YEL} dark size={50} text="entre 2,5 y 4 horas (CRC)" />
      </>
    ),
  },
  // 4 · clay: before, each town with its own road
  {
    from: T.para - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#1B3320" />
        <Title f={f} at={T.antes} top={150} size={84} text="ANTES" />
        <div style={{ opacity: interpolate(f, [T.imagina, T.imagina + 10], [0, 1], clamp) }}>
          <Roads f={f} m={0} />
        </div>
        <Tag f={f} at={T.tigo1} x={70} y={1390} w={420} color={TIGO} size={44} text="red de Tigo" />
        <Tag f={f} at={T.mov1} x={590} y={1390} w={420} color={MOV} dark size={44} text="red de Movistar" />
      </>
    ),
  },
  // 5 · since October: one road for both
  {
    from: T.pero - 4,
    draw: (f) => {
      const m = interpolate(f, [T.octubre + 10, T.misma + 10], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      return (
        <>
          <Bg f={f} tone="#1B3320" />
          <Title f={f} at={T.octubre} top={150} size={84} text="DESDE OCTUBRE" />
          <Roads f={f} m={m} />
          <Tag f={f} at={T.octubre + 14} x={600} y={300} w={420} color={MOV} dark size={40} rot={5} text="Movistar → Tigo" />
          <Tag f={f} at={T.misma} x={250} y={1390} w={580} color={NET} size={54} text="UNA SOLA RED" />
        </>
      );
    },
  },
  // 6 · 4 of every 10 lines
  {
    from: T.ojo - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#16213F" />
        <Title f={f} at={T.ojo - 4} top={170} size={80} text="JUNTOS MANEJAN…" />
        {Array.from({ length: 10 }, (_, i) => {
          const lit = i < 4;
          const at = T.cuatro + (lit ? i * 4 : 16);
          const p = pop(f, T.ojo + i * 2);
          return (
            <div key={i} style={{ position: "absolute", left: 95 + (i % 5) * 185, top: 380 + Math.floor(i / 5) * 330, width: 150, height: 270, borderRadius: 30, border: `7px solid ${INK}`, background: lit && f >= at ? NET : "#3A3D48", boxShadow: `7px 7px 0 ${INK}`, scale: String(p), opacity: vis(p) }} />
          );
        })}
        <Title f={f} at={T.cuatro + 4} top={1080} size={150} color={NET} font={clay} text="4 de 10" />
        <Tag f={f} at={T.cuatro + 20} x={140} y={1300} w={800} color="#FFFFFF" dark size={46} text="líneas de celular en Colombia" />
      </>
    ),
  },
  // 7 · block the shared road → both towns stop
  {
    from: T.entonces - 4,
    draw: (f) => {
      const b = interpolate(f, [T.tapa, T.tapa + 20], [0, 1], clamp);
      const rp = pop(f, T.tapa);
      return (
        <>
          <Bg f={f} tone="#3A1016" />
          <Roads f={f} m={1} blocked={b} alarm={f >= T.quietos} />
          <div style={{ position: "absolute", left: 540 - 110, top: 1020 - 90, width: 220, height: 170, borderRadius: "48% 52% 40% 60%", background: "#7A6A58", border: `8px solid ${INK}`, scale: String(rp), opacity: vis(rp) }} />
          <Tag f={f} at={T.quietos} x={140} y={1400} w={800} color={RED} size={54} text="se quedan quietos LOS DOS" />
          <PopIn f={f} at={T.veces} style={{ left: 830, top: 1110 }}>
            <div style={{ width: 200, height: 200, borderRadius: 100, background: YEL, border: `8px solid ${INK}`, textAlign: "center", fontFamily: clay, fontSize: 110, lineHeight: "186px", color: INK }}>×2</div>
          </PopIn>
        </>
      );
    },
  },
  // 8 · Dec 3: fibre cut
  {
    from: T.tres - 6,
    draw: (f) => {
      const cut = f >= T.cortaron + 6;
      const gap = cut ? interpolate(f, [T.cortaron + 6, T.cortaron + 18], [0, 120], clamp) : 0;
      const sc = interpolate(f, [T.cortaron - 10, T.cortaron + 6], [-260, 0], { ...clamp, easing: Easing.out(Easing.quad) });
      return (
        <>
          <Bg f={f} tone="#26180C" />
          <Tag f={f} at={T.tres - 6} x={300} y={170} w={480} color="#FFFFFF" dark size={80} text="3 DIC" />
          {[-1, 1].map((side) => (
            <div key={side} style={{ position: "absolute", top: 760, height: 90, left: side < 0 ? -40 : 540 + gap / 2, width: 580 - gap / 2, background: `linear-gradient(${NET}, #9FD0FF, ${NET})`, border: `7px solid ${INK}`, borderRadius: 45, boxShadow: `0 0 ${cut ? 0 : 40}px #9FD0FF` }} />
          ))}
          {cut ? <div style={{ position: "absolute", left: 470, top: 700, fontSize: 140, opacity: interpolate(f, [T.cortaron + 6, T.cortaron + 30], [1, 0], clamp) }}>💥</div> : null}
          <div style={{ position: "absolute", left: 470 + sc, top: 600 + sc * 0.4, fontSize: 170, rotate: "-90deg" }}>✂️</div>
          <Tag f={f} at={T.cortaron + 4} x={140} y={1000} w={800} color={NET} size={50} text="cables de fibra óptica" />
          <Tag f={f} at={T.vandalismo} x={140} y={1150} w={800} color={RED} size={50} text="vandalismo (según Tigo)" />
          <Tanix f={f} x={540} y={1560} s={1} />
        </>
      );
    },
  },
  // 9 · Dec 15: the central traffic light jams
  {
    from: T.quince - 6,
    draw: (f) => {
      const jam = f >= T.trabara;
      const k = Math.floor(f / 3) % 3;
      const on = (i: number) => (jam ? (k === i ? 1 : 0.25) : i === 2 ? 1 : 0.2);
      return (
        <>
          <Bg f={f} tone="#3A1016" />
          <Tag f={f} at={T.quince - 6} x={300} y={170} w={480} color="#FFFFFF" dark size={80} text="15 DIC" />
          <PopIn f={f} at={T.quince - 2} style={{ left: 380, top: 360, rotate: jam ? `${Math.sin(f) * 3}deg` : "0deg" }}>
            <div style={{ width: 320, height: 760, background: "#20222B", border: `10px solid ${INK}`, borderRadius: 50, boxShadow: `12px 12px 0 ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-around", padding: "30px 0", boxSizing: "border-box" }}>
              {[RED, YEL, MONEY].map((c, i) => <div key={c} style={{ width: 190, height: 190, borderRadius: 95, background: c, opacity: on(i), boxShadow: on(i) > 0.5 ? `0 0 50px ${c}` : "none", border: `6px solid ${INK}` }} />)}
            </div>
          </PopIn>
          <Tag f={f} at={T.plataforma} x={90} y={1180} w={900} color={RED} size={46} text="falla en una plataforma tecnológica" />
          <Tag f={f} at={T.plataforma + 12} x={240} y={1320} w={600} color="#FFFFFF" dark size={38} text="versión preliminar" />
        </>
      );
    },
  },
  // 10 · mid-video reward: money after 2.5 hours
  {
    from: T.ahora - 4,
    draw: (f) => {
      const fill = interpolate(f, [T.horas0 - 6, T.compensar], [0, 2.5 / 12], clamp);
      return (
        <>
          <Bg f={f} tone="#0F3320" />
          <Title f={f} at={T.ahora - 4} top={160} size={78} text="LO QUE TE SIRVE:" />
          <Title f={f} at={T.plata} top={260} size={150} color={MONEY} font={clay} text="💵 PLATA" />
          <PopIn f={f} at={T.segun} style={{ left: 0, top: 0 }}>
            <Clock x={540} y={840} r={230} fill={fill} color={YEL} mark={2.5 / 12} label={fill >= 2.5 / 12 - 0.001 ? "+2,5 h" : ""} />
          </PopIn>
          <Tag f={f} at={T.segun} x={140} y={1150} w={800} color="#FFFFFF" dark size={46} text="regla que recordó la CRC" />
          <Tag f={f} at={T.compensar} x={140} y={1290} w={800} color={MONEY} dark size={60} text="✔ te compensan" />
        </>
      );
    },
  },
  // 11 · automatic, on the bill
  {
    from: T.reclamar - 14,
    draw: (f) => (
      <>
        <Bg f={f} tone="#0F3320" />
        <PopIn f={f} at={T.reclamar - 14} style={{ left: 190, top: 200 }}>
          <div style={{ width: 700, padding: "40px 46px", boxSizing: "border-box", background: PAPER, border: `8px solid ${INK}`, borderRadius: 20, boxShadow: `12px 12px 0 ${INK}`, fontFamily: sans, fontWeight: 700, fontSize: 44, color: INK }}>
            <div style={{ fontFamily: clay, fontSize: 70, marginBottom: 20 }}>FACTURA</div>
            <div style={{ borderTop: `4px dashed ${INK}`, padding: "18px 0" }}>Internet hogar</div>
            <div style={{ borderTop: `4px dashed ${INK}`, padding: "18px 0" }}>Plan móvil</div>
            <div style={{ borderTop: `4px dashed ${INK}`, padding: "18px 0", color: "#1E8E4E", opacity: f >= T.factura ? 1 : 0, background: f >= T.factura ? "rgba(46,204,113,0.25)" : "transparent" }}>− Compensación por caída</div>
          </div>
        </PopIn>
        <Tag f={f} at={T.reclamar} x={140} y={880} w={800} color={RED} size={50} text="✖ no tienes que reclamar" />
        <Tag f={f} at={T.automatico} x={140} y={1020} w={800} color={MONEY} dark size={60} text="AUTOMÁTICO" />
        <Tag f={f} at={T.tiempo} x={140} y={1170} w={800} color={YEL} dark size={46} text="según el tiempo sin señal" />
      </>
    ),
  },
  // 12 · TANIX's mistake: blaming the phone
  {
    from: T.yo - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A1A3A" />
        <Title f={f} at={T.embarre} top={150} size={84} text="LA EMBARRÉ" color={RED} />
        <PopIn f={f} at={T.yo} style={{ left: 0, top: 0 }}>
          <Phone x={330} y={700} s={0.9} op="Tigo" opColor="#8FB4FF" bars={0} msg="" />
        </PopIn>
        <PopIn f={f} at={T.reinicie} style={{ left: 245, top: 580 }}>
          <div style={{ fontSize: 150, rotate: `${(f - T.reinicie) * 12}deg` }}>🔄</div>
        </PopIn>
        <PopIn f={f} at={T.saque} style={{ left: 600 + interpolate(f, [T.saque, T.saque + 14], [-120, 0], clamp), top: 470 }}>
          <div style={{ width: 150, height: 200, background: YEL, border: `7px solid ${INK}`, borderRadius: "14px 50px 14px 14px", fontFamily: clay, fontSize: 52, textAlign: "center", lineHeight: "186px", color: INK }}>SIM</div>
        </PopIn>
        <PopIn f={f} at={T.borro} style={{ left: 560, top: 760 }}>
          <div style={{ width: 420, padding: "26px 0", textAlign: "center", background: RED, border: `7px solid ${INK}`, borderRadius: 24, boxShadow: `8px 8px 0 ${INK}`, fontFamily: clay, fontSize: 40, color: "#FFFFFF" }}>Borrar de fábrica</div>
        </PopIn>
        {f >= T.error ? <Cross f={f} at={T.error} x={540} y={720} size={620} /> : null}
        <Tanix f={f} x={540} y={1500} s={1.2} />
      </>
    ),
  },
  // 13 · the fix: check whether it's the network
  {
    from: T.primero + 4,
    draw: (f) => {
      const row = f >= T.todos;
      return (
        <>
          <Bg f={f} tone="#16213F" />
          <Title f={f} at={T.primero + 4} top={150} size={74} text="PRIMERO: ¿ES LA RED?" />
          {!row ? (
            <>
              <PopIn f={f} at={T.primero + 6} style={{ left: 0, top: 0 }}>
                <Phone x={290} y={720} s={0.85} op="Tigo" opColor="#8FB4FF" bars={0} msg="tu celular" msgColor="#9AA0AE" />
              </PopIn>
              <PopIn f={f} at={T.preguntale} style={{ left: 0, top: 0 }}>
                <Phone x={790} y={720} s={0.85} op="Otra" opColor={MONEY} bars={4} msg="el del vecino" />
              </PopIn>
            </>
          ) : (
            <>
              {[0, 1, 2, 3].map((i) => (
                <PopIn key={i} f={f} at={T.todos + i * 3} style={{ left: 0, top: 0 }}>
                  <Phone x={160 + i * 253} y={700} s={0.68} op="Tigo" opColor="#8FB4FF" bars={0} msg="sin señal" msgColor={RED} />
                </PopIn>
              ))}
              <Tag f={f} at={T.culpa - 8} x={90} y={1130} w={900} color={NET} size={54} text="ES LA RED, NO TU CELULAR" />
            </>
          )}
        </>
      );
    },
  },
  // 14 · what is known today
  {
    from: T.sabe - 4,
    draw: (f) => {
      const stamp = pop(f, T.oficial, 8);
      return (
        <>
          <Bg f={f} tone="#26180C" />
          <Tag f={f} at={T.sabe - 2} x={240} y={160} w={600} color="#FFFFFF" dark size={70} text="HOY · 17 DIC" />
          <PopIn f={f} at={T.pidio} style={{ left: 230, top: 360 }}>
            <div style={{ width: 620, height: 680, background: PAPER, border: `8px solid ${INK}`, borderRadius: 18, boxShadow: `12px 12px 0 ${INK}`, padding: 40, boxSizing: "border-box" }}>
              <div style={{ fontFamily: clay, fontSize: 56, color: INK }}>CRC → Tigo</div>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: INK, marginTop: 20 }}>Explicar la causa con pruebas técnicas</div>
              {[0, 1, 2, 3].map((i) => <div key={i} style={{ height: 22, marginTop: 30, width: `${90 - i * 12}%`, background: "#D9D2C2", borderRadius: 11 }} />)}
            </div>
          </PopIn>
          <Tag f={f} at={T.plazo} x={600} y={330} w={420} color={YEL} dark size={44} rot={6} text="⏰ plazo: hoy" />
          <div style={{ position: "absolute", left: 170, top: 760, width: 740, padding: "18px 0", textAlign: "center", border: `10px solid ${RED}`, borderRadius: 20, fontFamily: px, fontSize: 60, color: RED, background: "rgba(255,255,255,0.85)", rotate: "-8deg", scale: String(1 + (1 - stamp) * 1.5), opacity: vis(stamp) }}>CAUSA OFICIAL: PENDIENTE</div>
          <Tanix f={f} x={540} y={1530} s={1} />
        </>
      );
    },
  },
  // 15 · SIC and tariffs
  {
    from: T.aparte - 4,
    draw: (f) => {
      const up = interpolate(f, [T.alzas, T.alzas + 20], [0, 1], clamp);
      return (
        <>
          <Bg f={f} tone="#26180C" />
          <Title f={f} at={T.aparte} top={170} size={60} text="SUPERINTENDENCIA DE INDUSTRIA Y COMERCIO" />
          <PopIn f={f} at={T.aparte + 8} style={{ left: 240, top: 480 }}>
            <div style={{ width: 600, height: 520, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 24, boxShadow: `10px 10px 0 ${INK}`, display: "flex", alignItems: "flex-end", gap: 40, padding: "40px 60px", boxSizing: "border-box" }}>
              {[0.4, 0.5, 0.62 + up * 0.3].map((h, i) => <div key={i} style={{ flex: 1, height: `${h * 100}%`, background: i === 2 ? RED : "#B9C2D3", border: `6px solid ${INK}`, borderRadius: 10 }} />)}
            </div>
          </PopIn>
          <PopIn f={f} at={T.aparte + 14} style={{ left: 640, top: 380 }}><div style={{ fontSize: 200 }}>🔍</div></PopIn>
          <Tag f={f} at={T.alzas} x={140} y={1100} w={800} color={RED} size={54} text="quejas por tarifas ↑" />
        </>
      );
    },
  },
  // 16 · FAQ
  {
    from: T.dudas - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#16213F" />
        <Title f={f} at={T.dudas - 4} top={140} size={80} text="2 DUDAS" />
        {([[T.mov2, T.marca, "¿Movistar desapareció?", "La marca sí. Tu número sigue siendo tuyo."], [T.me, T.si2, "¿Me puedo cambiar?", "Sí, y te llevas el mismo número."]] as [number, number, string, string][]).map(([q, a, qt, at], i) => (
          <React.Fragment key={qt}>
            <PopIn f={f} at={q} style={{ left: 90, top: 330 + i * 500 }}>
              <div style={{ width: 900, padding: "26px 34px", boxSizing: "border-box", background: YEL, border: `7px solid ${INK}`, borderRadius: 26, boxShadow: `9px 9px 0 ${INK}`, fontFamily: clay, fontSize: 56, color: INK }}>{qt}</div>
            </PopIn>
            <PopIn f={f} at={a} style={{ left: 150, top: 490 + i * 500 }}>
              <div style={{ width: 840, padding: "24px 34px", boxSizing: "border-box", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 26, boxShadow: `9px 9px 0 ${INK}`, fontFamily: sans, fontWeight: 700, fontSize: 46, color: INK }}>{at}</div>
            </PopIn>
          </React.Fragment>
        ))}
      </>
    ),
  },
  // 17 · sale: software that keeps selling offline and syncs later
  {
    from: T.negocio - 6,
    draw: (f) => {
      const offline = f < T.vuelve;
      const sales = Math.min(7, Math.max(0, Math.floor((f - T.vendiendo) / 6) + 1));
      const sync = interpolate(f, [T.sincroniza, T.sincroniza + 24], [0, 1], clamp);
      return (
        <>
          <Bg f={f} tone="#3A1016" />
          <PopIn f={f} at={T.negocio - 6} style={{ left: 140, top: 380 }}>
            <div style={{ width: 800, height: 560, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, padding: 40, boxSizing: "border-box", fontFamily: clay, color: INK }}>
              <div style={{ fontSize: 60 }}>Caja · Mi Tienda</div>
              <div style={{ fontSize: 46, marginTop: 30 }}>Ventas guardadas:</div>
              <div style={{ fontSize: 170, lineHeight: 1, color: MONEY }}>{f >= T.vendiendo ? sales : 0}</div>
              <div style={{ fontSize: 44, color: offline ? RED : "#1E8E4E" }}>{offline ? "sin conexión · sigue vendiendo" : sync >= 1 ? "✔ sincronizado" : "sincronizando…"}</div>
            </div>
          </PopIn>
          <div style={{ position: "absolute", left: 470, top: 170, fontSize: 140, opacity: f >= T.internet ? 1 : 0 }}>📶</div>
          {offline && f >= T.internet ? <Cross f={f} at={T.internet} x={540} y={250} size={170} /> : null}
          {!offline ? [0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 300 + i * 220, top: interpolate((sync * 3 + i * 0.3) % 1, [0, 1], [380, 200]), fontSize: 70, opacity: sync < 1 ? 1 : 0 }}>⬆️</div>) : null}
          <Tag f={f} at={T.tanosoft} x={90} y={1030} w={900} color={RED} size={50} text="TanoSoft · software a tu medida" />
          <Tag f={f} at={T.sincroniza + 20} x={190} y={1170} w={700} color="#FFFFFF" dark size={44} text="tanosoft.onrender.com" />
        </>
      );
    },
  },
  // 18 · gift: the checklist
  {
    from: T.prometido - 6,
    draw: (f) => {
      const flash = interpolate(f, [T.captura, T.captura + 10], [0.9, 0], clamp);
      return (
        <>
          <Bg f={f} tone="#0F3320" />
          <Title f={f} at={T.prometido - 6} top={150} size={72} text="SI SE CAE LA SEÑAL" color={YEL} />
          {([[T.uno, "1", "¿Le pasa a más gente?", NET], [T.dos2, "2", "Anota hora de caída y regreso", YEL], [T.tres2, "3", "Busca el descuento en la factura", MONEY]] as [number, string, string, string][]).map(([at, n, t, c], i) => (
            <PopIn key={n} f={f} at={at} style={{ left: 80, top: 340 + i * 250 }}>
              <div style={{ width: 920, height: 200, display: "flex", alignItems: "center", gap: 30, padding: "0 30px", boxSizing: "border-box", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 26, boxShadow: `9px 9px 0 ${INK}` }}>
                <div style={{ width: 130, height: 130, flex: "none", borderRadius: 65, background: c, border: `6px solid ${INK}`, textAlign: "center", fontFamily: clay, fontSize: 80, lineHeight: "118px", color: INK }}>{n}</div>
                <span style={{ fontFamily: clay, fontSize: 52, lineHeight: 1.1, color: INK }}>{t}</span>
              </div>
            </PopIn>
          ))}
          {f < T.uno ? <PopIn f={f} at={T.prometido - 2} style={{ left: 400, top: 560 }}><div style={{ fontSize: 260, rotate: `${Math.sin(f / 4) * 6}deg` }}>🎁</div></PopIn> : null}
          <Tag f={f} at={T.captura} x={290} y={1140} w={500} color={RED} size={50} text="📸 captura" />
          <AbsoluteFill style={{ background: "#FFFFFF", opacity: f >= T.captura ? flash : 0 }} />
        </>
      );
    },
  },
  // 19 · challenge
  {
    from: T.reto - 4,
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A1A3A" />
        <Title f={f} at={T.reto - 4} top={150} size={110} text="RETO" color={YEL} />
        <PopIn f={f} at={T.reto + 6} style={{ left: 0, top: 0 }}>
          <Clock x={540} y={680} r={230} fill={interpolate(f, [T.horas2 - 6, T.horas2 + 20], [0, 2 / 12], clamp)} color={YEL} mark={2.5 / 12} label="2 h" />
        </PopIn>
        <Tag f={f} at={T.compensan} x={120} y={1000} w={380} color={MONEY} dark size={80} text="SÍ" />
        <Tag f={f} at={T.compensan + 6} x={580} y={1000} w={380} color={RED} size={80} text="NO" />
        <Tag f={f} at={T.compensan + 14} x={190} y={1200} w={700} color="#FFFFFF" dark size={42} text="respóndeme en comentarios 👇" />
      </>
    ),
  },
  // 20 · comment question + follow
  {
    from: T.cuentame - 6,
    draw: (f) => {
      const txt = "Medellín, me volvió a las…";
      const n = Math.max(0, Math.min(txt.length, Math.floor((f - T.ciudad) / 2)));
      return (
        <>
          <Bg f={f} tone="#16213F" />
          <Title f={f} at={T.cuentame - 6} top={170} size={66} text="¿CIUDAD Y HORA EN QUE VOLVIÓ?" />
          <PopIn f={f} at={T.ciudad - 4} style={{ left: 80, top: 440 }}>
            <div style={{ width: 920, padding: "26px 30px", boxSizing: "border-box", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 24, boxShadow: `9px 9px 0 ${INK}`, fontFamily: sans, fontWeight: 700, fontSize: 48, color: INK }}>💬 {txt.slice(0, n)}<span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0 }}>|</span></div>
          </PopIn>
          <PopIn f={f} at={T.sigueme} style={{ left: 290, top: 820 }}>
            <div style={{ width: 500, padding: "26px 0", textAlign: "center", background: RED, border: `8px solid ${INK}`, borderRadius: 60, boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 70, color: "#FFFFFF", scale: String(1 + Math.max(0, Math.sin((f - T.sigueme) / 5)) * 0.05) }}>+ SEGUIR</div>
          </PopIn>
          <Tag f={f} at={T.sigueme + 20} x={140} y={1020} w={800} color={YEL} dark size={44} text="noticias de tecnología sin enredos" />
          <Tanix f={f} x={540} y={1560} s={1.1} />
          {f >= T.sigueme ? <PixelFx fx={confetti} x={540} y={400} scale={7} at={T.sigueme} /> : null}
        </>
      );
    },
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: the picture breaks into signal static and comes back
const StaticCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -5 || t > 5) return null;
  const c = 1 - Math.abs(t) / 5;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {Array.from({ length: 16 }, (_, i) => {
        const r = Math.sin((i + 1) * 91.7 + f * 13.1);
        return <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * 120, height: 120, background: i % 3 === 0 ? NET : i % 3 === 1 ? "#D9D9D9" : INK, translate: `${r * 400 * (1 - c)}px 0`, opacity: c > 0.15 ? 1 : 0, scale: `${c} 1` }} />;
      })}
    </AbsoluteFill>
  );
};

export const TigoVideo: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <StaticCut key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-tigo/voz.wav")} />
      <Audio src={staticFile("music/tech.mp3")} volume={(fr) => interpolate(fr, [0, 20, TIGO_TOTAL - 50, TIGO_TOTAL], [0, 0.06, 0.06, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 4} src="glitch_1.wav" volume={0.08} />)}
      <Sfx at={0} src="impact_1.wav" volume={0.35} />
      <Sfx at={30} src="subdrop_1.wav" volume={0.3} />
      <Sfx at={T.final} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.misma} src="swipe_1.wav" volume={0.3} />
      <Sfx at={T.tapa} src="impact_1.wav" volume={0.35} />
      <Sfx at={T.cortaron + 6} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.trabara} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.plata} src="notify_2.wav" volume={0.35} />
      <Sfx at={T.automatico} src="pop_1.wav" volume={0.3} />
      <Sfx at={T.error} src="subdrop_1.wav" volume={0.35} />
      <Sfx at={T.oficial} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.sincroniza} src="riser_2.wav" volume={0.25} />
      <Sfx at={T.captura} src="click_1.wav" volume={0.45} />
      <Sfx at={T.ciudad} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.sigueme} src="click_1.wav" volume={0.45} />
    </AbsoluteFill>
  );
};

export const MiniTigo: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, #3A1016 0%, #06070B 80%)" }} />
    <div style={{ position: "absolute", left: 50, right: 50, top: 160, textAlign: "center", fontFamily: px, fontSize: 96, lineHeight: 1.05, color: "#FFFFFF", textShadow: `7px 7px 0 ${INK}` }}>¿POR QUÉ SE CAYERON LOS DOS?</div>
    <Phone x={300} y={820} s={1.05} op="Tigo" opColor="#8FB4FF" bars={0} msg="Sin servicio" msgColor={RED} rot={-6} />
    <Phone x={780} y={820} s={1.05} op="Movistar" opColor={MOV} bars={0} msg="Sin servicio" msgColor={RED} rot={6} />
    <Img src={staticFile("tanix/v2/pose-09.png")} style={{ position: "absolute", left: 540, bottom: 140, translate: "-50% 0", scale: "1.4", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
