// TanoSoft: colour theory for web pages (user's request, 2026-12-13). TANIX teaching method:
// the bakery page nobody orders from → 10 plastilina balls (6-3-1) → taxi and safety vest → the
// 60-30-10 rule, UI vs UX, Von Restorff effect, colour wheel → CSS variables → TANIX's mistake
// (gold on beige, 1.34:1) and the fix (gold on wine, 5.96:1) → 3 palettes → challenge.
// Rule since this video: every idea is SHOWN (the page changes colour live, the eye's path, meters).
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
import boca from "../../boca-tanosoft-color.json";
import { clamp, TanoMark } from "../gitgithub";

const mono = loadJetBrains("normal", { weights: ["500"], subsets: ["latin", "latin-ext"] }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
// the palette of the lesson (TanoSoft's own)
const WINE = "#701F36";
const BEIGE = "#E8DCC8";
const GOLD = "#F2B705";
const INK = "#07060A";
const CYAN = "#3CE0FF";
const RED = "#FF4A4A";
const GREEN = "#3CF08A";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const TANIX_COLOR_TOTAL = VOICE_END + END_HOLD;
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
  pagina0: cue("página"), visitas: cue("visitas"), nadie: cue("nadie"), boton0: cue("botón"), sabes: cue("¿Sabes"), color0: cue("color"), nadie2: cue("nadie"),
  panaderia: cue("panadería"), hice: cue("hice"), vino1: cue("vinotinto"), beige1: cue("beige"), elegante: cue("elegante"), boton1: cue("botón"), tambien: cue("también"),
  semana: cue("semana"), cero: cue("cero"), gente: cue("gente"), entraba: cue("entraba"), miraba: cue("miraba"), iba: cue("iba"),
  curioso: cue("curioso"), correcto: cue("correcto"), arruinar: cue("arruinar"),
  mira: cue("Mira"), seis: cue("Seis"), tres1: cue("tres"), dorada1: cue("dorada"), cual: cue("¿Cuál"), dorada2: cue("dorada"), ojo: cue("ojo"), distinto: cue("distinto"),
  calle: cue("calle"), carros: cue("carros"), taxi: cue("taxi"), chalecos: cue("chalecos"), naranja: cue("naranja"),
  regla: cue("regla"), sesenta: cue("sesenta"), treinta: cue("treinta"), diez: cue("diez"), sesenta2: cue("Sesenta"), primario: cue("primario"), fondos: cue("fondos"),
  treinta2: cue("Treinta"), secundario: cue("secundario"), diez2: cue("diez"), acento0: cue("acento"), clic0: cue("clic"),
  colores1: cue("colores"), ui: cue("UI"), ux: cue("UX"), siente: cue("siente"), efecto: cue("efecto"), grupo: cue("grupo"), recuerda: cue("recuerda"),
  truco: cue("truco"), circulo: cue("círculo"), azul: cue("Azul"), verde: cue("Verde"), choco: cue("Chocolate"),
  si: cue("Si"), sigue1: cue("sigue"),
  codigo: cue("código"), css: cue("CSS"), variables: cue("variables"), prim2: cue("primario"), sec2: cue("secundario"), acen2: cue("acento"), boton2: cue("botón"), acen3: cue("acento"), cambio: cue("Cambio"), mira2: cue("mira"),
  pero: cue("Pero"), equivoque: cue("equivoqué"), dorado: cue("dorado"), beige2: cue("beige"), desaparece: cue("desaparece"), uno: cue("Uno"), minimo: cue("mínimo"),
  paso: cue("pasé"), seis2: cue("seis"), brilla: cue("brilla"), aprendi: cue("Aprendí"), contrastar: cue("contrastar"), empezaron: cue("empezaron"), pedidos: cue("pedidos"),
  en: cue("En"), cuidamos: cue("cuidamos"), medida: cue("medida"), clientes: cue("clientes"),
  te: cue("Te"), paletas: cue("paletas"), pantallazo: cue("pantallazo"),
  ahora: cue("Ahora"), bosque: cue("bosque"), comprar: cue("comprar"),
  responde: cue("Respóndeme"), letra: cue("letra"), dale: cue("Dale"),
};

const POSES: [number, number][] = [
  [0, 11], [T.nadie, 9], [T.sabes, 8], [T.color0, 12], [T.panaderia, 5], [T.boton1, 6], [T.cero, 9], [T.gente, 3],
  [T.curioso, 11], [T.arruinar, 7], [T.mira, 6], [T.cual, 2], [T.ojo, 12], [T.calle, 6], [T.chalecos, 4],
  [T.regla, 6], [T.primario, 2], [T.diez2, 13], [T.colores1, 6], [T.ux, 4], [T.efecto, 12], [T.truco, 13], [T.azul, 6],
  [T.si, 18], [T.codigo, 5], [T.mira2, 15], [T.pero, 9], [T.paso, 8], [T.brilla, 4], [T.aprendi, 12], [T.empezaron, 21],
  [T.en, 17], [T.te, 22], [T.ahora, 2], [T.responde, 6], [T.dale, 4], [VOICE_END, 21],
];
const poseFor = (f: number) => {
  let cur = { from: 0, pose: 11 };
  for (const [from, pose] of POSES) if (f >= from - 3) cur = { from: from - 3, pose };
  return cur;
};

const Tanix: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 1.6 }) => {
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
        style={{ position: "absolute", bottom: -bob, left: 0, translate: "-50% 0", scale: `${s * (1 - 0.1 * pp)} ${s * (1 + 0.1 * pp)}`, transformOrigin: "50% 100%", rotate: `${tilt}deg`, imageRendering: "pixelated" }}
      />
    </div>
  );
};

// ---- small helpers ----
const pop = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const ease = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });

const Title: React.FC<{ f: number; at: number; text: string; top: number; size?: number; color?: string; align?: "center" | "left"; shadow?: string }> = ({ f, at, text, top, size = 88, color = "#FFFFFF", align = "center", shadow = INK }) => {
  const p = pop(f, at, 8);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: align, fontFamily: px, fontWeight: 700, fontSize: size, lineHeight: 1.05, color, textShadow: `7px 7px 0 ${shadow}`, scale: String(p), transformOrigin: align === "left" ? "0 50%" : "50% 50%", opacity: p > 0.02 ? 1 : 0 }}>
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
    <div style={{ position: "absolute", left: 60, right: 60, top: 1600, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 60, lineHeight: 1.15, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}, -2px -2px 0 ${INK}, 0 0 14px ${INK}` }}>
      {ws.slice(g0, g0 + 4).map((w, k) => (
        <span key={k} style={{ color: g0 + k === i ? GOLD : "#FFFFFF" }}>{w.w} </span>
      ))}
    </div>
  );
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.3 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

// ---- backgrounds (a different place for each idea) ----
const Studio: React.FC<{ f: number; tone?: string }> = ({ f, tone = "#1C1A24" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, ${tone} 0%, #08070B 78%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.045) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.045) 2px, transparent 2px)", backgroundSize: "60px 60px", translate: `0 ${(f * 0.8) % 60}px` }} />
  </AbsoluteFill>
);

const Bakery: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #3B2416 0%, #1E120B 100%)", overflow: "hidden" }}>
    {/* brick wall + warm lamp + shelves of bread */}
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.25) 4px, transparent 4px), linear-gradient(90deg, rgba(0,0,0,0.25) 4px, transparent 4px)", backgroundSize: "120px 60px", opacity: 0.6 }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 18%, rgba(255,190,110,0.45) 0%, transparent 55%)" }} />
    {[420, 640].map((y, r) => (
      <div key={y} style={{ position: "absolute", left: 0, right: 0, top: y, height: 26, background: "#6B4226", boxShadow: "0 10px 0 rgba(0,0,0,0.35)" }}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 30 + i * 135 + ((f * 0.4 + r * 40) % 30), top: -78, fontSize: 82 }}>{["🥐", "🍞", "🥖", "🥯"][(i + r) % 4]}</div>
        ))}
      </div>
    ))}
  </AbsoluteFill>
);

// ---- the bakery web page (the hero of the video) ----
type PageProps = {
  f: number; x: number; y: number; s?: number;
  primary?: string; secondary?: string; btn?: string; btnText?: string;
  btnZone?: "hero" | "band"; btnOpacity?: number; glow?: number; highlight?: "60" | "30" | "10" | null; press?: number;
};
const Page: React.FC<PageProps> = ({ f, x, y, s = 1, primary = WINE, secondary = BEIGE, btn = WINE, btnText = BEIGE, btnZone = "hero", btnOpacity = 1, glow = 0, highlight = null, press = -999 }) => {
  const pressed = f >= press && f < press + 8;
  const button = (
    <div style={{ display: "inline-block", padding: "22px 46px", background: btn, color: btnText, fontFamily: sans, fontWeight: 800, fontSize: 40, borderRadius: 14, opacity: btnOpacity, translate: pressed ? "0 6px" : "0 0", boxShadow: glow > 0 ? `0 0 ${50 * glow}px ${16 * glow}px ${btn}AA` : "none" }}>
      Pedir ahora
    </div>
  );
  const ring = (k: "60" | "30" | "10", color: string): React.CSSProperties =>
    highlight === k ? { outline: `8px dashed ${color}`, outlineOffset: -8 } : {};
  const dim = (k: "60" | "30" | "10") => (highlight && highlight !== k ? 0.35 : 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 900, height: 1010, scale: String(s), transformOrigin: "0 0", background: "#FFFFFF", border: `6px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, overflow: "hidden", borderRadius: 10 }}>
      <div style={{ height: 50, background: "#E6E8EE", display: "flex", alignItems: "center", gap: 10, padding: "0 16px", borderBottom: `4px solid ${INK}` }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: "50%", background: c }} />)}
        <div style={{ marginLeft: 12, flex: 1, height: 32, background: "#FFFFFF", borderRadius: 6, fontFamily: mono, fontSize: 22, lineHeight: "32px", paddingLeft: 12, color: "#444" }}>panaderia-ejemplo.com</div>
      </div>
      {/* 60 %: header + hero in the primary colour */}
      <div style={{ background: primary, height: 560, padding: "26px 50px", position: "relative", opacity: dim("60"), ...ring("60", GOLD) }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: sans, fontWeight: 800, fontSize: 34, color: secondary }}>
          <span>Migas</span>
          <span style={{ fontSize: 26, fontWeight: 600, opacity: 0.8 }}>Inicio  Pan  Tortas</span>
        </div>
        <div style={{ marginTop: 60, fontFamily: sans, fontWeight: 800, fontSize: 78, lineHeight: 1.0, color: secondary, width: 560 }}>Pan recién horneado</div>
        <div style={{ marginTop: 18, fontFamily: sans, fontSize: 30, color: secondary, opacity: 0.8, width: 520 }}>Hecho cada mañana en tu barrio.</div>
        <div style={{ marginTop: 40, opacity: btnZone === "hero" ? dim("10") : 0, ...ring("10", "#FFFFFF") }}>{button}</div>
        <div style={{ position: "absolute", right: 40, top: 150, fontSize: 230, rotate: `${Math.sin(f / 20) * 4}deg` }}>🥐</div>
      </div>
      {/* 30 %: the band of products in the secondary colour */}
      <div style={{ background: secondary, height: 400, padding: "34px 50px", opacity: dim("30"), ...ring("30", WINE) }}>
        <div style={{ display: "flex", gap: 26 }}>
          {["🍞", "🥖", "🥯"].map((e) => (
            <div key={e} style={{ flex: 1, height: 170, background: "rgba(0,0,0,0.06)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100 }}>{e}</div>
          ))}
        </div>
        <div style={{ marginTop: 34, opacity: btnZone === "band" ? 1 : 0 }}>{button}</div>
      </div>
    </div>
  );
};

// a mouse pointer
const Cursor: React.FC<{ x: number; y: number; click?: boolean }> = ({ x, y, click }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
    {click ? <div style={{ position: "absolute", left: -40, top: -40, width: 80, height: 80, borderRadius: "50%", border: `6px solid ${GOLD}` }} /> : null}
    <svg width="70" height="90" viewBox="0 0 14 18" style={{ position: "absolute", left: -4, top: -4, filter: "drop-shadow(4px 4px 0 rgba(0,0,0,0.5))" }}>
      <path d="M1 1 L1 15 L5 11 L8 17 L10 16 L7 10 L12 10 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  </div>
);

// the eye's path: a glowing dot that leaves a heat trail
const Gaze: React.FC<{ f: number; at: number; pts: [number, number][]; per?: number; color?: string }> = ({ f, at, pts, per = 14, color = "#FF3B6B" }) => {
  const t = Math.max(0, (f - at) / per);
  const i = Math.min(pts.length - 2, Math.floor(t));
  const k = Math.min(1, t - i);
  const ek = Easing.inOut(Easing.cubic)(k);
  const cx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * ek;
  const cy = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * ek;
  if (f < at) return null;
  return (
    <>
      {pts.slice(0, i + 1).map(([x, y], j) => (
        <div key={j} style={{ position: "absolute", left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle, ${color}88 0%, ${color}00 70%)` }} />
      ))}
      <div style={{ position: "absolute", left: cx - 34, top: cy - 34, width: 68, height: 68, borderRadius: "50%", border: `7px solid ${color}`, background: `${color}44`, boxShadow: `0 0 30px ${color}` }} />
      <div style={{ position: "absolute", left: cx - 30, top: cy - 92, fontSize: 52 }}>👁️</div>
    </>
  );
};

// plastilina ball
const Ball: React.FC<{ x: number; y: number; color: string; r?: number; f: number; at: number; dim?: number }> = ({ x, y, color, r = 70, f, at, dim = 1 }) => {
  const p = pop(f, at, 12);
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", scale: String(p), opacity: (p > 0.02 ? 1 : 0) * dim, background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 38%), ${color}`, boxShadow: "inset -14px -18px 0 rgba(0,0,0,0.2), 0 16px 0 rgba(0,0,0,0.3)" }} />
  );
};

// a car seen from above
const Car: React.FC<{ x: number; y: number; color: string; taxi?: boolean }> = ({ x, y, color, taxi }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 150, height: 260, borderRadius: 40, background: color, border: `5px solid ${INK}`, boxShadow: "8px 10px 0 rgba(0,0,0,0.4)" }}>
    <div style={{ position: "absolute", left: 18, right: 18, top: 50, height: 50, borderRadius: 14, background: "#2A3440" }} />
    <div style={{ position: "absolute", left: 18, right: 18, bottom: 40, height: 40, borderRadius: 12, background: "#2A3440" }} />
    {taxi ? <div style={{ position: "absolute", left: 40, right: 40, top: 118, height: 30, background: INK, color: GOLD, fontFamily: px, fontSize: 22, textAlign: "center", lineHeight: "30px" }}>TAXI</div> : null}
  </div>
);

// person silhouette, optional vest
const Person: React.FC<{ x: number; y: number; vest?: boolean; f: number }> = ({ x, y, vest, f }) => (
  <div style={{ position: "absolute", left: x, top: y + Math.sin(f / 6 + x) * 4, width: 150, height: 380 }}>
    <div style={{ position: "absolute", left: 45, top: 0, width: 60, height: 60, borderRadius: "50%", background: vest ? "#C98B5E" : "#5A5D66" }} />
    {vest ? <div style={{ position: "absolute", left: 38, top: -10, width: 74, height: 34, borderRadius: "40px 40px 6px 6px", background: "#FFD400" }} /> : null}
    <div style={{ position: "absolute", left: 15, top: 70, width: 120, height: 170, borderRadius: 30, background: vest ? "#FF6A00" : "#4A4D55" }}>
      {vest ? [55, 105].map((t) => <div key={t} style={{ position: "absolute", left: 0, right: 0, top: t, height: 16, background: "#E8F0F2" }} />) : null}
    </div>
    <div style={{ position: "absolute", left: 30, top: 235, width: 38, height: 140, background: vest ? "#2C3E66" : "#3A3C42" }} />
    <div style={{ position: "absolute", left: 82, top: 235, width: 38, height: 140, background: vest ? "#2C3E66" : "#3A3C42" }} />
  </div>
);

// a mini site like the reference reels: palette chips + a tiny page with its accent button
const Mini: React.FC<{ f: number; at: number; x: number; y: number; name: string; c: [string, string, string]; names: [string, string, string]; title: string; dark?: boolean }> = ({ f, at, x, y, name, c, names, title, dark }) => {
  const p = pop(f, at, 12);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 960, height: 560, scale: String(p), opacity: p > 0.02 ? 1 : 0 }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 680, height: 560, background: c[0], border: `6px solid ${INK}`, borderRadius: 12, boxShadow: `12px 12px 0 ${INK}`, padding: "30px 40px", boxSizing: "border-box", overflow: "hidden" }}>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 30, color: c[1] }}>{name}</div>
        <div style={{ marginTop: 50, fontFamily: sans, fontWeight: 800, fontSize: 66, lineHeight: 1.0, color: c[1], width: 520 }}>{title}</div>
        <div style={{ marginTop: 44, display: "inline-block", padding: "18px 38px", background: c[2], color: dark ? "#FFFFFF" : INK, fontFamily: sans, fontWeight: 800, fontSize: 32, borderRadius: 40 }}>Escríbenos</div>
        <div style={{ position: "absolute", right: -60, bottom: -60, width: 260, height: 260, borderRadius: "50%", background: c[1], opacity: 0.5 }} />
        <div style={{ position: "absolute", right: 90, bottom: 60, width: 90, height: 90, borderRadius: "50%", background: c[2] }} />
      </div>
      {c.map((col, i) => (
        <div key={i} style={{ position: "absolute", left: 720, top: i * 190, width: 230, height: 170, background: col, border: `5px solid ${INK}`, borderRadius: 10, padding: 16, boxSizing: "border-box", scale: String(pop(f, at + 8 + i * 5, 10)) }}>
          <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 28, color: i === 0 || (dark && i === 2) ? "#FFFFFF" : INK }}>{names[i]}</div>
          <div style={{ fontFamily: mono, fontSize: 24, marginTop: 50, color: i === 0 || (dark && i === 2) ? "#FFFFFF" : INK }}>{col}</div>
        </div>
      ))}
    </div>
  );
};

// contrast meter
const Meter: React.FC<{ f: number; at: number; value: number; x: number; y: number; showMin?: number }> = ({ f, at, value, x, y, showMin = -1 }) => {
  const v = interpolate(f, [at, at + 20], [1, value], clamp);
  const w = 900;
  const pos = (n: number) => ((n - 1) / 7) * w;
  const ok = v >= 3;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, opacity: f >= at - 2 ? 1 : 0 }}>
      <div style={{ fontFamily: px, fontSize: 56, color: ok ? GREEN : RED, textShadow: `5px 5px 0 ${INK}` }}>CONTRASTE {v.toFixed(2).replace(".", ",")} : 1</div>
      <div style={{ marginTop: 16, height: 46, background: "#2A2A33", border: `5px solid ${INK}`, position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: pos(v), background: ok ? GREEN : RED }} />
        {f >= showMin && showMin > 0 ? (
          <div style={{ position: "absolute", left: pos(3) - 4, top: -30, width: 8, height: 100, background: "#FFFFFF", opacity: pop(f, showMin) }}>
            <div style={{ position: "absolute", left: 16, top: 70, whiteSpace: "nowrap", fontFamily: px, fontSize: 34, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>MÍNIMO 3 : 1</div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

const Code: React.FC<{ f: number; lines: { at: number; text: React.ReactNode }[]; x: number; y: number; w: number }> = ({ f, lines, x, y, w }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, boxShadow: `12px 12px 0 ${INK}`, padding: "20px 30px 30px", boxSizing: "border-box" }}>
    <div style={{ fontFamily: mono, fontSize: 24, color: "#8A8799", marginBottom: 14 }}>estilos.css</div>
    {lines.map((l, i) => (
      <div key={i} style={{ fontFamily: mono, fontSize: 38, lineHeight: 1.5, color: "#EDEAF5", whiteSpace: "pre", opacity: f >= l.at ? 1 : 0, translate: `${interpolate(f, [l.at, l.at + 6], [-20, 0], clamp)}px 0` }}>{l.text}</div>
    ))}
  </div>
);
const Sw: React.FC<{ c: string }> = ({ c }) => <span style={{ display: "inline-block", width: 30, height: 30, background: c, border: "3px solid #FFFFFF", verticalAlign: "-4px", marginRight: 10 }} />;

// stacked 60/30/10 bar
const RuleBar: React.FC<{ f: number; x: number; y: number; h: number; parts: { at: number; pct: number; color: string; label: string }[] }> = ({ f, x, y, h, parts }) => {
  let acc = 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 160, height: h, border: `6px solid ${INK}`, background: "#2A2A33", boxShadow: `10px 10px 0 ${INK}` }}>
      {parts.map((p) => {
        const g = ease(f, p.at, p.at + 14);
        const top = acc;
        acc += p.pct;
        return (
          <div key={p.label} style={{ position: "absolute", left: 0, right: 0, top: (top / 100) * h, height: ((p.pct / 100) * h) * g, background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 46, color: p.color === BEIGE || p.color === GOLD ? INK : "#FFFFFF", overflow: "hidden" }}>
            {p.label}
          </div>
        );
      })}
    </div>
  );
};

const Wheel: React.FC<{ f: number; x: number; y: number; d: number; pair?: [number, number]; at?: number }> = ({ f, x, y, d, pair, at = 0 }) => {
  const rot = pair ? 0 : f * 0.6;
  const r = d / 2;
  const pt = (deg: number, rr: number) => [r + Math.sin((deg * Math.PI) / 180) * rr, r - Math.cos((deg * Math.PI) / 180) * rr];
  const g = pair ? ease(f, at, at + 14) : 0;
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: d, height: d }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "conic-gradient(from 0deg, hsl(0 85% 55%), hsl(45 95% 55%), hsl(90 75% 45%), hsl(150 70% 40%), hsl(200 80% 50%), hsl(240 80% 55%), hsl(290 70% 50%), hsl(330 85% 55%), hsl(360 85% 55%))", rotate: `${rot}deg`, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}` }} />
      <div style={{ position: "absolute", left: r * 0.55, top: r * 0.55, width: r * 0.9, height: r * 0.9, borderRadius: "50%", background: "#14121C", border: `6px solid ${INK}` }} />
      {pair ? (
        <svg width={d} height={d} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {(() => {
            const [a1, a2] = [pt(pair[0], r * 0.78), pt(pair[1], r * 0.78)];
            return (
              <>
                <line x1={a1[0]} y1={a1[1]} x2={a1[0] + (a2[0] - a1[0]) * g} y2={a1[1] + (a2[1] - a1[1]) * g} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
                <circle cx={a1[0]} cy={a1[1]} r={30} fill="none" stroke="#FFFFFF" strokeWidth={10} />
                {g > 0.95 ? <circle cx={a2[0]} cy={a2[1]} r={30} fill="none" stroke="#FFFFFF" strokeWidth={10} /> : null}
              </>
            );
          })()}
        </svg>
      ) : null}
    </div>
  );
};

// ---- the shots ----
type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // hook: the page has visitors but nobody clicks the wine button
    draw: (f) => {
      const visits = Math.floor(interpolate(f, [T.visitas, T.nadie], [0, 1240], clamp));
      const cx = 540 + Math.sin(f / 9) * 260;
      const cy = 760 + Math.cos(f / 13) * 260;
      return (
        <>
          <Studio f={f} tone="#3A1220" />
          <Page f={f} x={90} y={230} s={1} />
          <div style={{ position: "absolute", left: 60, top: 120, fontFamily: px, fontSize: 60, color: "#FFFFFF", textShadow: `6px 6px 0 ${INK}`, opacity: f >= T.visitas ? 1 : 0 }}>👀 VISITAS: {visits.toLocaleString("es-CO")}</div>
          {f >= T.nadie ? (
            <div style={{ position: "absolute", left: 600, top: 120, fontFamily: px, fontSize: 60, color: RED, textShadow: `6px 6px 0 ${INK}`, scale: String(pop(f, T.nadie)) }}>CLICS: 0</div>
          ) : null}
          {f >= T.boton0 ? <div style={{ position: "absolute", left: 120, top: 690, width: 420, height: 130, border: `8px solid ${RED}`, borderRadius: 20, scale: String(pop(f, T.boton0)) }} /> : null}
          <Cursor x={cx} y={cy} />
        </>
      );
    },
  },
  {
    from: T.sabes - 3, // close-up of the invisible button, then the hint of the colour
    draw: (f) => {
      const z = interpolate(f, [T.sabes, T.color0], [1.6, 2.1], clamp);
      const reveal = f >= T.nadie2;
      return (
        <>
          <Studio f={f} tone="#2A0A14" />
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "hidden" }}>
            <Page f={f} x={540 - 230 * z} y={860 - 480 * z} s={z} btn={reveal ? GOLD : WINE} btnText={reveal ? WINE : BEIGE} glow={reveal ? ease(f, T.nadie2, T.nadie2 + 15) : 0} />
          </div>
          <Title f={f} at={T.sabes} top={160} size={96} text="¿QUÉ LE FALTA?" />
          <Title f={f} at={T.color0} top={1260} size={74} color={GOLD} text="UN COLOR QUE NADIE ESPERA" />
        </>
      );
    },
  },
  {
    from: T.panaderia - 3, // the bakery
    draw: (f) => (
      <>
        <Bakery f={f} />
        <Title f={f} at={T.panaderia} top={150} size={92} color={GOLD} text="EL ENCARGO" />
        <Title f={f} at={T.panaderia + 8} top={260} size={58} text="la página de una panadería" />
        <Tanix f={f} x={540} y={1450} s={2.3} />
      </>
    ),
  },
  {
    from: T.hice - 3, // building the page in wine and beige
    draw: (f) => (
      <>
        <Studio f={f} tone="#20202C" />
        {[[WINE, "VINOTINTO", T.vino1], [BEIGE, "BEIGE", T.beige1]].map(([c, n, at], i) => (
          <div key={n as string} style={{ position: "absolute", left: 90 + i * 470, top: 140, width: 430, height: 140, background: c as string, border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, scale: String(pop(f, at as number)), fontFamily: px, fontSize: 50, color: i === 0 ? "#FFFFFF" : INK, display: "flex", alignItems: "center", justifyContent: "center" }}>{n as string}</div>
        ))}
        <div style={{ opacity: ease(f, T.vino1, T.vino1 + 10), translate: `0 ${interpolate(f, [T.vino1, T.vino1 + 14], [120, 0], clamp)}px` }}>
          <Page f={f} x={140} y={360} s={0.89} secondary={f >= T.beige1 ? BEIGE : "#FFFFFF"} />
        </div>
        <Title f={f} at={T.elegante} top={1300} size={80} color={GOLD} text="¡QUÉ ELEGANTE!" />
      </>
    ),
  },
  {
    from: T.boton1 - 3, // ...and the button, also wine
    draw: (f) => {
      const g = ease(f, T.tambien, T.tambien + 12);
      return (
        <>
          <Studio f={f} tone="#30101C" />
          <div style={{ position: "absolute", left: 100, top: 330, width: 880, height: 600, background: WINE, border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, borderRadius: 16 }}>
            <div style={{ position: "absolute", left: 60, top: 60, fontFamily: sans, fontWeight: 800, fontSize: 74, color: BEIGE, width: 700, lineHeight: 1 }}>Pan recién horneado</div>
            <div style={{ position: "absolute", left: 60, top: 330, padding: "30px 60px", borderRadius: 18, background: g > 0.5 ? WINE : GOLD, border: `4px solid ${g > 0.5 ? "#7E2A42" : GOLD}`, color: BEIGE, fontFamily: sans, fontWeight: 800, fontSize: 54, scale: String(1 + 0.05 * Math.sin(f / 4) * (1 - g)) }}>Pedir ahora</div>
          </div>
          <Title f={f} at={T.boton1} top={160} size={84} text="¿Y EL BOTÓN?" />
          <Title f={f} at={T.tambien + 4} top={1020} size={80} color="#FF7A9A" text="TAMBIÉN VINOTINTO" />
          <Tanix f={f} x={820} y={1560} s={1.4} />
        </>
      );
    },
  },
  {
    from: T.semana - 3, // a week, zero orders
    draw: (f) => {
      const day = Math.min(7, 1 + Math.floor((f - T.semana) / 3));
      return (
        <>
          <Studio f={f} tone="#14141E" />
          <div style={{ position: "absolute", left: 290, top: 180, width: 500, height: 520, background: "#FFFFFF", border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, borderRadius: 16, overflow: "hidden" }}>
            <div style={{ height: 120, background: RED, fontFamily: px, fontSize: 60, color: "#FFFFFF", textAlign: "center", lineHeight: "120px" }}>DÍA</div>
            <div style={{ fontFamily: px, fontSize: 300, color: INK, textAlign: "center", lineHeight: "380px" }}>{day}</div>
          </div>
          {f >= T.cero ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: px, fontSize: 130, color: RED, textShadow: `9px 9px 0 ${INK}`, scale: String(pop(f, T.cero)), rotate: "-4deg" }}>0 PEDIDOS</div>
          ) : null}
          <Tanix f={f} x={540} y={1560} s={1.5} />
        </>
      );
    },
  },
  {
    from: T.gente - 3, // the eye's path: in, looks, leaves — never stops on the button
    draw: (f) => (
      <>
        <Studio f={f} tone="#1A1626" />
        <Page f={f} x={90} y={300} s={1} />
        <Gaze f={f} at={T.gente} per={12} pts={[[300, 420], [420, 520], [870, 560], [800, 700], [250, 1080], [520, 1090], [780, 1100], [1100, 1300]]} />
        <Title f={f} at={T.entraba} top={150} size={64} text="ENTRABA" align="left" />
        <Title f={f} at={T.miraba} top={150} size={64} text="MIRABA" />
        <Title f={f} at={T.iba} top={150} size={64} color={RED} text="Y SE IBA" align="left" shadow={INK} />
      </>
    ),
  },
  {
    from: T.curioso - 3, // the curiosity: almost ruined it again
    draw: (f) => {
      const crack = f >= T.arruinar;
      return (
        <>
          <Studio f={f} tone="#2A2208" />
          <div style={{ position: "absolute", left: 340, top: 300, width: 400, height: 400, background: GOLD, border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, borderRadius: 20, rotate: `${Math.sin(f / 8) * 3}deg`, scale: String(pop(f, T.correcto)) }}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 220, color: INK }}>?</div>
            {crack ? (
              <svg width="400" height="400" style={{ position: "absolute", left: 0, top: 0 }}>
                <path d="M200 0 L180 90 L230 150 L170 230 L220 300 L190 400" stroke={INK} strokeWidth={12} fill="none" strokeDasharray="600" strokeDashoffset={interpolate(f, [T.arruinar, T.arruinar + 10], [600, 0], clamp)} />
              </svg>
            ) : null}
          </div>
          <Title f={f} at={T.curioso} top={140} size={68} text="EL COLOR CORRECTO..." />
          <Title f={f} at={T.arruinar} top={780} size={78} color={RED} text="¡CASI LO ARRUINO OTRA VEZ!" />
          <Tanix f={f} x={540} y={1560} s={1.6} />
        </>
      );
    },
  },
  {
    from: T.mira - 3, // plastilina: 6 wine, 3 beige, 1 gold
    draw: (f) => {
      const balls: [number, number, string, number][] = [
        [200, 620, WINE, T.seis], [380, 600, WINE, T.seis + 3], [560, 630, WINE, T.seis + 6], [740, 600, WINE, T.seis + 9], [290, 790, WINE, T.seis + 12], [470, 800, WINE, T.seis + 15],
        [650, 800, BEIGE, T.tres1], [830, 780, BEIGE, T.tres1 + 4], [880, 620, BEIGE, T.tres1 + 8], [560, 960, GOLD, T.dorada1],
      ];
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #6E8FA6 0%, #3E5A6E 55%, #8B5A2B 55%, #6B4423 100%)" }} />
          <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, rgba(255,230,180,0.35) 0%, transparent 60%)" }} />
          <Title f={f} at={T.mira} top={150} size={80} text="10 BOLITAS" />
          <Title f={f} at={T.mira + 6} top={250} size={56} color={GOLD} text="de plastilina" />
          {balls.map(([x, y, c, at], i) => <Ball key={i} x={x} y={y + 80} color={c} f={f} at={at} />)}
          <div style={{ position: "absolute", left: 60, top: 1180, display: "flex", gap: 24 }}>
            {[["6", WINE, T.seis, "#FFFFFF"], ["3", BEIGE, T.tres1, INK], ["1", GOLD, T.dorada1, INK]].map(([n, c, at, tc]) => (
              <div key={n as string} style={{ width: 300, height: 110, background: c as string, border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, fontFamily: px, fontSize: 64, color: tc as string, textAlign: "center", lineHeight: "100px", scale: String(pop(f, at as number)) }}>{n as string}</div>
            ))}
          </div>
        </>
      );
    },
  },
  {
    from: T.cual - 3, // where did your eye go? the spotlight on the gold ball
    draw: (f) => {
      const spot = ease(f, T.dorada2, T.dorada2 + 10);
      const pts: [number, number][] = [[260, 600], [520, 700], [700, 640], [540, 960], [540, 960]];
      return (
        <>
          <AbsoluteFill style={{ background: "#3E5A6E" }} />
          {Array.from({ length: 10 }, (_, i) => {
            const gold = i === 7;
            const x = 200 + (i % 4) * 230;
            const y = 520 + Math.floor(i / 4) * 220;
            return <Ball key={i} x={gold ? 540 : x} y={gold ? 960 : y} color={gold ? GOLD : i < 6 ? WINE : BEIGE} r={gold ? 80 : 70} f={f} at={T.cual - 3} dim={gold ? 1 : 1 - spot * 0.7} />;
          })}
          <AbsoluteFill style={{ background: `radial-gradient(circle at 540px 960px, transparent 0px, transparent 140px, rgba(0,0,0,${0.6 * spot}) 220px)` }} />
          <Gaze f={f} at={T.cual + 4} per={8} pts={pts} color={CYAN} />
          <Title f={f} at={T.cual} top={160} size={76} text="¿CUÁL MIRASTE PRIMERO?" />
          <Title f={f} at={T.dorada2} top={1160} size={92} color={GOLD} text="¡LA DORADA!" />
        </>
      );
    },
  },
  {
    from: T.ojo - 3, // your eye looks for what's different
    draw: (f) => (
      <>
        <Studio f={f} tone="#2A2208" />
        <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", fontSize: 330, scale: String(pop(f, T.ojo, 12)) }}>👁️</div>
        <Title f={f} at={T.ojo + 4} top={150} size={76} text="TU OJO BUSCA" />
        <Title f={f} at={T.distinto} top={820} size={104} color={GOLD} text="LO DISTINTO" />
        <Tanix f={f} x={540} y={1560} s={1.5} />
      </>
    ),
  },
  {
    from: T.calle - 3, // street from above: grey cars and one yellow taxi
    draw: (f) => {
      const scroll = (f - T.calle) * 6;
      const cars: [number, number, string, boolean][] = [];
      for (let lane = 0; lane < 4; lane++) for (let k = 0; k < 6; k++) cars.push([90 + lane * 240, ((k * 360 + lane * 140 + scroll * (lane % 2 ? 1 : 0.7)) % 2160) - 300, lane === 2 && k === 2 ? GOLD : ["#8A8D93", "#6E7178", "#A3A6AB", "#5B5E64"][(k + lane) % 4], lane === 2 && k === 2]);
      const taxi = cars.find((c) => c[3])!;
      return (
        <>
          <AbsoluteFill style={{ background: "#3A3D42" }} />
          {[1, 2, 3].map((l) => <div key={l} style={{ position: "absolute", left: 60 + l * 240, top: 0, bottom: 0, width: 10, backgroundImage: "linear-gradient(#EEE 50%, transparent 50%)", backgroundSize: "10px 80px", backgroundPositionY: `${scroll % 80}px` }} />)}
          {cars.map(([x, y, c, t], i) => <Car key={i} x={x} y={y} color={c} taxi={t} />)}
          {f >= T.taxi ? <div style={{ position: "absolute", left: taxi[0] - 50, top: taxi[1] - 50, width: 250, height: 360, borderRadius: 60, border: `10px solid ${GOLD}`, scale: String(pop(f, T.taxi)), boxShadow: `0 0 40px ${GOLD}` }} /> : null}
          <Title f={f} at={T.carros} top={140} size={70} text="CARROS GRISES..." />
          <Title f={f} at={T.taxi} top={1300} size={86} color={GOLD} text="Y UN TAXI AMARILLO" />
        </>
      );
    },
  },
  {
    from: T.chalecos - 3, // workers: grey silhouettes and one orange vest
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #5C6470 0%, #2E333A 60%, #22252A 100%)" }} />
        {[60, 250, 440, 630, 820].map((x, i) => <Person key={x} x={x} y={560 + (i % 2) * 40} vest={i === 2} f={f} />)}
        {f >= T.naranja ? <div style={{ position: "absolute", left: 420, top: 520, width: 190, height: 460, borderRadius: 40, border: "10px solid #FF6A00", boxShadow: "0 0 50px #FF6A00", scale: String(pop(f, T.naranja)) }} /> : null}
        <Title f={f} at={T.chalecos} top={170} size={70} text="LOS CHALECOS" />
        <Title f={f} at={T.naranja} top={1150} size={78} color="#FF8A1E" text="NARANJA FOSFORESCENTE" />
      </>
    ),
  },
  {
    from: T.regla - 3, // the name of the rule
    draw: (f) => (
      <>
        <Studio f={f} tone="#1E1830" />
        <Title f={f} at={T.regla} top={200} size={70} text="LA REGLA" />
        {[["60", WINE, T.sesenta, "#FFFFFF"], ["30", BEIGE, T.treinta, INK], ["10", GOLD, T.diez, INK]].map(([n, c, at, tc], i) => (
          <div key={n as string} style={{ position: "absolute", left: 80 + i * 320, top: 420, width: 280, height: 380, background: c as string, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 170, color: tc as string, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, at as number, 12)), rotate: `${[-4, 2, -2][i]}deg` }}>{n as string}</div>
        ))}
        <Title f={f} at={T.diez + 6} top={900} size={60} color={GOLD} text="una regla de diseño" />
        <Tanix f={f} x={540} y={1560} s={1.4} />
      </>
    ),
  },
  {
    from: T.sesenta2 - 3, // 60 % primary on the page
    draw: (f) => {
      const hl = f >= T.clic0 - 30 ? "10" : f >= T.treinta2 ? "30" : "60";
      return (
        <>
          <Studio f={f} tone={hl === "60" ? "#30101C" : hl === "30" ? "#2C2618" : "#2A2208"} />
          <Page f={f} x={40} y={260} s={0.8} highlight={hl} btn={GOLD} btnText={WINE} glow={hl === "10" ? 0.6 + 0.3 * Math.sin(f / 4) : 0} press={T.clic0} />
          <RuleBar f={f} x={860} y={260} h={808} parts={[{ at: T.sesenta2, pct: 60, color: WINE, label: "60" }, { at: T.treinta2, pct: 30, color: BEIGE, label: "30" }, { at: T.diez2, pct: 10, color: GOLD, label: "10" }]} />
          {hl === "60" ? <Title key="a" f={f} at={T.sesenta2} top={130} size={64} align="left" text="60 % PRIMARIO" /> : null}
          {hl === "30" ? <Title key="b" f={f} at={T.treinta2} top={130} size={64} align="left" color={BEIGE} text="30 % SECUNDARIO" /> : null}
          {hl === "10" ? <Title key="c" f={f} at={T.diez2} top={130} size={64} align="left" color={GOLD} text="10 % ACENTO" /> : null}
          {f >= T.fondos && hl === "60" ? <Title f={f} at={T.fondos} top={1140} size={52} text="tu marca, en fondos grandes" /> : null}
          {hl === "30" ? <Title f={f} at={T.secundario + 6} top={1140} size={52} text="el que acompaña" /> : null}
          {hl === "10" ? <Title f={f} at={T.acento0 + 6} top={1140} size={52} color={GOLD} text="solo donde quieres un clic" /> : null}
          {hl === "10" ? <Cursor x={interpolate(f, [T.diez2, T.clic0], [700, 230], clamp)} y={interpolate(f, [T.diez2, T.clic0], [1100, 690], clamp)} click={f >= T.clic0 && f < T.clic0 + 10} /> : null}
        </>
      );
    },
  },
  {
    from: T.colores1 - 3, // UI vs UX
    draw: (f) => {
      const uxOn = f >= T.ux - 50;
      return (
        <>
          <AbsoluteFill style={{ background: "#16141F" }} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: "#251322" }} />
          <div style={{ position: "absolute", left: 536, top: 0, width: 8, height: 1920, background: INK }} />
          <Title f={f} at={T.ui} top={150} size={110} color={GOLD} text="UI" align="left" />
          <div style={{ position: "absolute", left: 60, top: 280, width: 440, fontFamily: px, fontSize: 46, color: "#FFFFFF", opacity: pop(f, T.ui + 6) }}>cómo se ve</div>
          {[WINE, BEIGE, GOLD].map((c, i) => <div key={c} style={{ position: "absolute", left: 60 + i * 150, top: 420, width: 130, height: 130, background: c, border: `6px solid ${INK}`, scale: String(pop(f, T.colores1 + i * 4)) }} />)}
          <div style={{ position: "absolute", left: 60, top: 620, padding: "24px 40px", background: GOLD, color: WINE, fontFamily: sans, fontWeight: 800, fontSize: 40, borderRadius: 14, border: `5px solid ${INK}`, scale: String(pop(f, T.colores1 + 14)) }}>Pedir ahora</div>
          <div style={{ position: "absolute", left: 60, top: 780, fontFamily: sans, fontWeight: 800, fontSize: 70, color: BEIGE, opacity: pop(f, T.colores1 + 18) }}>Aa</div>
          {uxOn ? (
            <>
              <div style={{ position: "absolute", left: 580, top: 150, fontFamily: px, fontSize: 110, color: CYAN, textShadow: `7px 7px 0 ${INK}`, scale: String(pop(f, T.ux - 40)) }}>UX</div>
              <div style={{ position: "absolute", left: 580, top: 280, width: 440, fontFamily: px, fontSize: 46, color: "#FFFFFF", opacity: pop(f, T.siente) }}>cómo se siente usarla</div>
              <div style={{ position: "absolute", left: 600, top: 420, width: 420, height: 560, background: WINE, border: `6px solid ${INK}`, borderRadius: 12 }}>
                <div style={{ position: "absolute", left: 40, top: 360, padding: "20px 34px", background: GOLD, color: WINE, fontFamily: sans, fontWeight: 800, fontSize: 32, borderRadius: 12 }}>Pedir ahora</div>
                <div style={{ position: "absolute", left: 40, top: 60, width: 300, height: 30, background: BEIGE, opacity: 0.8 }} />
                <div style={{ position: "absolute", left: 40, top: 110, width: 220, height: 30, background: BEIGE, opacity: 0.5 }} />
              </div>
              <Cursor x={interpolate(f, [T.ux - 40, T.ux], [960, 760], { ...clamp, easing: Easing.out(Easing.cubic) })} y={interpolate(f, [T.ux - 40, T.ux], [1300, 820], { ...clamp, easing: Easing.out(Easing.cubic) })} click={f >= T.ux && f < T.ux + 12} />
              {f >= T.ux + 4 ? <div style={{ position: "absolute", left: 600, top: 1020, fontFamily: px, fontSize: 52, color: GREEN, textShadow: `5px 5px 0 ${INK}`, scale: String(pop(f, T.ux + 4)) }}>SIN PENSAR ✔</div> : null}
            </>
          ) : null}
        </>
      );
    },
  },
  {
    from: T.efecto - 3, // the Von Restorff effect
    draw: (f) => {
      const out = ease(f, T.grupo, T.grupo + 14);
      return (
        <>
          <Studio f={f} tone="#101A2A" />
          <Title f={f} at={T.efecto} top={150} size={60} text="EFECTO" />
          <Title f={f} at={T.efecto + 6} top={230} size={96} color={GOLD} text="VON RESTORFF" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: sans, fontSize: 38, color: "#BBB", opacity: pop(f, T.efecto + 12) }}>Hedwig von Restorff, psicóloga, 1933</div>
          {Array.from({ length: 12 }, (_, i) => {
            const odd = i === 6;
            const x = 150 + (i % 4) * 210;
            const y = 520 + Math.floor(i / 4) * 210;
            return (
              <div key={i} style={{ position: "absolute", left: x, top: y, width: 170, height: 170, borderRadius: 18, background: odd ? GOLD : "#5E6270", border: `6px solid ${INK}`, scale: odd ? String(1 + out * 0.5) : "1", translate: odd ? `${out * -60}px ${out * 40}px` : "0 0", zIndex: odd ? 2 : 1, boxShadow: odd ? `0 0 ${60 * out}px ${GOLD}` : "none", opacity: odd ? 1 : 1 - out * 0.5 }} />
            );
          })}
          <Title f={f} at={T.recuerda} top={1240} size={64} text="SE NOTA Y SE RECUERDA" />
        </>
      );
    },
  },
  {
    from: T.truco - 3, // the colour wheel
    draw: (f) => (
      <>
        <Studio f={f} tone="#1A1A2E" />
        <Title f={f} at={T.truco} top={150} size={84} color={GOLD} text="UN TRUCO" />
        <Wheel f={f} x={540} y={760} d={700} />
        <Title f={f} at={T.circulo} top={1180} size={62} text="el círculo de colores" />
      </>
    ),
  },
  ...([
    [T.azul, 215, 45, "MARINO + AMARILLO", ["#13284A", "#A8C8EA", "#FFC61A"], ["Azul marino", "Celeste", "Amarillo sol"], "Siempre a un mensaje.", false, "nido."],
    [T.verde, 150, 330, "VERDE + FUCSIA", ["#0F3B2F", "#A7DCC5", "#FF2E88"], ["Verde botella", "Menta", "Fucsia"], "Atrévete a ser distinto.", false, "fuga"],
    [T.choco, 20, 225, "CHOCOLATE + COBALTO", ["#3D2318", "#EAE0CD", "#1F4FFF"], ["Chocolate", "Avena", "Cobalto"], "El lujo está en los detalles.", true, "ALBA"],
  ] as [number, number, number, string, [string, string, string], [string, string, string], string, boolean, string][]).map(([at, a, b, label, c, names, title, dark, name]) => ({
    from: at - 3,
    draw: (f: number) => (
      <>
        <Studio f={f} tone={c[0]} />
        <Wheel f={f} x={250} y={330} d={340} pair={[a, b]} at={at} />
        <div style={{ position: "absolute", left: 460, top: 260, width: 580, fontFamily: px, fontSize: 56, lineHeight: 1.05, color: "#FFFFFF", textShadow: `6px 6px 0 ${INK}`, scale: String(pop(f, at + 4)) }}>{label}</div>
        <Mini f={f} at={at + 6} x={60} y={620} name={name} c={c} names={names} title={title} dark={dark} />
      </>
    ),
  })),
  {
    from: T.si - 3, // follow
    draw: (f) => {
      const done = f >= T.sigue1 + 8;
      return (
        <>
          <Studio f={f} tone="#3A1220" />
          <div style={{ position: "absolute", left: 190, top: 420, width: 700, height: 180, borderRadius: 90, background: done ? "#2A2A33" : GOLD, color: done ? "#FFFFFF" : WINE, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 84, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.si) * (f >= T.sigue1 && f < T.sigue1 + 8 ? 0.93 : 1)) }}>{done ? "SIGUIENDO ✔" : "SEGUIR"}</div>
          <Cursor x={interpolate(f, [T.si, T.sigue1], [900, 600], clamp)} y={interpolate(f, [T.si, T.sigue1], [900, 520], clamp)} click={f >= T.sigue1 && f < T.sigue1 + 10} />
          <Title f={f} at={T.si} top={200} size={72} text="SIGUE A TANOSOFT" />
          <Tanix f={f} x={540} y={1450} s={2.0} />
        </>
      );
    },
  },
  {
    from: T.codigo - 3, // CSS variables
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0E0C14 0%, #1C1830 100%)" }} />
        <Title f={f} at={T.codigo} top={140} size={70} text="EN CÓDIGO" />
        <Code
          f={f}
          x={60}
          y={300}
          w={960}
          lines={[
            { at: T.css, text: <span style={{ color: "#FF9AC0" }}>:root {"{"}</span> },
            { at: T.prim2, text: <>  <Sw c={WINE} /><span style={{ color: CYAN }}>--primario</span>: {WINE};</> },
            { at: T.sec2, text: <>  <Sw c={BEIGE} /><span style={{ color: CYAN }}>--secundario</span>: {BEIGE};</> },
            { at: T.acen2, text: <>  <Sw c={GOLD} /><span style={{ color: CYAN }}>--acento</span>: {GOLD};</> },
            { at: T.acen2 + 4, text: <span style={{ color: "#FF9AC0" }}>{"}"}</span> },
          ]}
        />
        <Title f={f} at={T.variables} top={1000} size={60} color={GOLD} text="3 VARIABLES" />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.boton2 - 3, // change one line... and look
    draw: (f) => {
      const changed = f >= T.mira2 - 4;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #0E0C14 0%, #1C1830 100%)" }} />
          <Code
            f={f}
            x={60}
            y={140}
            w={960}
            lines={[
              { at: 0, text: <span style={{ color: "#FF9AC0" }}>.boton {"{"}</span> },
              {
                at: 0,
                text: (
                  <>
                    {"  background: "}
                    <span style={{ background: f >= T.cambio && !changed ? "rgba(255,255,255,0.18)" : "transparent", color: changed ? GOLD : "#FF7A9A" }}>{changed ? "var(--acento)" : "var(--primario)"}</span>;
                  </>
                ),
              },
              { at: 0, text: <span style={{ color: "#FF9AC0" }}>{"}"}</span> },
            ]}
          />
          <Page f={f} x={150} y={560} s={0.86} btn={changed ? GOLD : WINE} btnText={changed ? WINE : BEIGE} glow={changed ? ease(f, T.mira2, T.mira2 + 12) : 0} />
          {changed ? <PixelFx fx={confetti} x={330} y={1050} scale={5} at={T.mira2} /> : null}
        </>
      );
    },
  },
  {
    from: T.pero - 3, // the mistake: gold on beige disappears
    draw: (f) => {
      const fade = interpolate(f, [T.desaparece, T.desaparece + 14], [1, 0.25], clamp);
      return (
        <>
          <Studio f={f} tone="#3A0A0A" />
          <Title f={f} at={T.equivoque} top={130} size={76} color={RED} text="¡ME EQUIVOQUÉ!" />
          <Page f={f} x={150} y={270} s={0.86} btn={GOLD} btnText={WINE} btnZone="band" btnOpacity={fade} />
          {f >= T.beige2 ? <div style={{ position: "absolute", left: 172, top: 978, width: 380, height: 120, border: `8px dashed ${RED}`, borderRadius: 20, scale: String(pop(f, T.beige2)) }} /> : null}
          <Meter f={f} at={T.uno} value={1.34} x={90} y={1290} showMin={T.minimo} />
        </>
      );
    },
  },
  {
    from: T.paso - 3, // the fix: gold over wine
    draw: (f) => (
      <>
        <Studio f={f} tone="#0A2A18" />
        <Title f={f} at={T.paso} top={130} size={76} color={GREEN} text="SOBRE EL VINOTINTO" />
        <Page f={f} x={150} y={270} s={0.86} btn={GOLD} btnText={WINE} glow={f >= T.brilla ? 0.6 + 0.3 * Math.sin(f / 4) : 0} />
        <Meter f={f} at={T.seis2 - 6} value={5.96} x={90} y={1290} showMin={T.paso} />
      </>
    ),
  },
  {
    from: T.aprendi - 3, // the lesson, side by side
    draw: (f) => (
      <>
        <Studio f={f} tone="#2A2208" />
        <Title f={f} at={T.aprendi} top={140} size={70} text="LO QUE APRENDÍ" />
        {[[BEIGE, "1,34 : 1", RED, "✘"], [WINE, "5,96 : 1", GREEN, "✔"]].map(([bg, v, c, m], i) => (
          <div key={i} style={{ position: "absolute", left: 70 + i * 480, top: 330, width: 460, height: 520, background: bg, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, scale: String(pop(f, T.aprendi + 6 + i * 8)) }}>
            <div style={{ position: "absolute", left: 60, top: 160, padding: "26px 40px", background: GOLD, color: WINE, fontFamily: sans, fontWeight: 800, fontSize: 40, borderRadius: 14 }}>Pedir ahora</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: px, fontSize: 60, color: c, textShadow: `5px 5px 0 ${INK}` }}>{m} {v}</div>
          </div>
        ))}
        <Title f={f} at={T.contrastar} top={930} size={66} color={GOLD} text="EL ACENTO NECESITA CONTRASTE" />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.empezaron - 6, // orders arrive
    draw: (f) => (
      <>
        <Bakery f={f} />
        {Array.from({ length: 5 }, (_, i) => {
          const at = T.empezaron + i * 6;
          return (
            <div key={i} style={{ position: "absolute", left: 90, top: 200 + i * 150, width: 900, height: 120, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}`, display: "flex", alignItems: "center", gap: 20, padding: "0 26px", boxSizing: "border-box", fontFamily: sans, fontWeight: 800, fontSize: 40, color: INK, translate: `${interpolate(f, [at, at + 8], [1100, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px 0` }}>
              <span style={{ fontSize: 56 }}>🛒</span> Nuevo pedido #{101 + i}
            </div>
          );
        })}
        <PixelFx fx={confetti} x={540} y={700} scale={7} at={T.pedidos} />
        <Tanix f={f} x={540} y={1560} s={1.6} />
      </>
    ),
  },
  {
    from: T.en - 3, // sale
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={sunburst} x={540} y={560} scale={9} at={T.en} opts={{ palette: ["#3a0c18", WINE, "#a8344f", GOLD, "#ffe08a", "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", scale: String(pop(f, T.en, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}>
            <TanoMark size={240} />
          </div>
        </div>
        <Title f={f} at={T.cuidamos} top={150} size={58} text="HASTA EL COLOR DE UN BOTÓN" />
        <Title f={f} at={T.medida} top={860} size={84} color={GOLD} text="SOFTWARE A TU MEDIDA" />
        <Title f={f} at={T.clientes} top={980} size={50} text="tanosoft.onrender.com" />
        <Tanix f={f} x={540} y={1560} s={1.4} />
      </>
    ),
  },
  {
    from: T.te - 3, // gift: 3 palettes, held still
    draw: (f) => {
      const pals: [string, [string, string][]][] = [
        ["TANOSOFT", [[WINE, "Vinotinto"], [BEIGE, "Beige"], [GOLD, "Dorado"]]],
        ["MARINO", [["#13284A", "Azul marino"], ["#A8C8EA", "Celeste"], ["#FFC61A", "Amarillo sol"]]],
        ["BOTELLA", [["#0F3B2F", "Verde botella"], ["#A7DCC5", "Menta"], ["#FF2E88", "Fucsia"]]],
      ];
      return (
        <>
          <AbsoluteFill style={{ background: "#121018" }} />
          <Title f={f} at={T.te} top={110} size={66} color={GOLD} text="3 PALETAS PARA COPIAR" />
          {pals.map(([n, cs], r) => (
            <div key={n} style={{ position: "absolute", left: 50, top: 250 + r * 420, width: 980, opacity: pop(f, T.paletas + r * 6) }}>
              <div style={{ fontFamily: px, fontSize: 40, color: "#FFFFFF", marginBottom: 10 }}>{n}  60 / 30 / 10</div>
              <div style={{ display: "flex", border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, height: 300 }}>
                {cs.map(([c, name], i) => {
                  const light = i === 1 || (i === 2 && r !== 2);
                  return (
                    <div key={c} style={{ flex: [6, 3, 1.8][i], background: c, padding: "18px 18px", boxSizing: "border-box", color: light ? INK : "#FFFFFF", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
                      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: i === 2 ? 26 : 34 }}>{name}</div>
                      <div style={{ fontFamily: mono, fontSize: i === 2 ? 24 : 32 }}>{c}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </>
      );
    },
  },
  {
    from: T.ahora - 3, // challenge
    draw: (f) => (
      <>
        <Studio f={f} tone="#0F3020" />
        <Title f={f} at={T.ahora} top={130} size={80} color={GOLD} text="TU RETO" />
        <div style={{ position: "absolute", left: 120, top: 280, width: 840, height: 640, background: "#1F4D2B", border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, borderRadius: 14, opacity: pop(f, T.bosque) }}>
          <div style={{ position: "absolute", left: 50, top: 50, fontFamily: sans, fontWeight: 800, fontSize: 64, color: "#FFFFFF", width: 600, lineHeight: 1 }}>Tu marca verde bosque</div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 220, background: "#FFFFFF" }} />
          <div style={{ position: "absolute", left: 50, top: 300, width: 400, height: 120, borderRadius: 16, border: "6px dashed #FFFFFF", fontFamily: px, fontSize: 80, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", scale: String(1 + 0.04 * Math.sin(f / 5)) }}>?</div>
        </div>
        <Title f={f} at={T.comprar} top={990} size={58} text="¿De qué color el botón de comprar? ¿Por qué?" />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.responde - 3, // comments + next episode + like
    draw: (f) => (
      <>
        <Studio f={f} tone="#2A0A18" />
        <CommentBubble text="Yo le pondría ___ porque ___" user="tu_respuesta" x={540} y={300} at={T.responde + 6} color={GOLD} tilt={-2} width={820} />
        {f >= T.letra - 25 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", scale: String(pop(f, T.letra - 25)) }}>
            <div style={{ fontFamily: px, fontSize: 52, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>PRÓXIMO EPISODIO</div>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 190, color: GOLD, lineHeight: 1.1, textShadow: `8px 8px 0 ${INK}` }}>Aa</div>
            <div style={{ fontFamily: px, fontSize: 62, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>LA LETRA TAMBIÉN VENDE</div>
          </div>
        ) : null}
        {f >= T.dale ? <Title f={f} at={T.dale} top={1130} size={68} color={GOLD} text="¡LIKE Y SÍGUENOS!" /> : null}
        <Tanix f={f} x={540} y={1560} s={1.2} />
      </>
    ),
  },
  {
    from: VOICE_END, // logo outro
    draw: (f) => (
      <>
        <Studio f={f} tone="#3A1220" />
        <PixelFx fx={sunburst} x={540} y={620} scale={9} at={VOICE_END} opts={{ palette: ["#3a0c18", WINE, "#a8344f", GOLD, "#ffe08a", "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 620, translate: "-50% -50%", scale: String(pop(f, VOICE_END, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={280} />
          </div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={72} text="¿Y TÚ, QUÉ COLOR" />
        <Title f={f} at={VOICE_END + 16} top={900} size={72} color={GOLD} text="LE PONDRÍAS?" />
        <PixelFx fx={confetti} x={540} y={800} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1560} s={1.6} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut transition: a wipe of the three palette colours (60/30/10) instead of a glitch
const Wipe: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -4 || t > 6) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {[WINE, BEIGE, GOLD].map((c, i) => {
        const x = interpolate(t, [-4 + i, 6 + i], [-1200, 1200], clamp);
        return <div key={c} style={{ position: "absolute", left: x, top: 0, width: [700, 350, 120][i], height: 1920, background: c, transform: "skewX(-12deg)" }} />;
      })}
    </AbsoluteFill>
  );
};

export const TanixColor: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <Wipe key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-color/voz.wav")} />
      <Audio src={staticFile("music/playful.wav")} volume={(fr) => interpolate(fr, [0, 20, TANIX_COLOR_TOTAL - 50, TANIX_COLOR_TOTAL], [0, 0.09, 0.09, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 3} src="swipe_1.wav" volume={0.14} />)}
      <Sfx at={T.nadie} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.nadie2} src="riser_1.wav" volume={0.25} />
      <Sfx at={T.cero} src="impact_1.wav" volume={0.35} />
      <Sfx at={T.dorada1} src="pop_2.wav" volume={0.4} />
      <Sfx at={T.dorada2} src="pop_3.wav" volume={0.4} />
      <Sfx at={T.taxi} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.clic0} src="click_1.wav" volume={0.45} />
      <Sfx at={T.ux} src="click_1.wav" volume={0.45} />
      <Sfx at={T.sigue1} src="click_1.wav" volume={0.45} />
      <Sfx at={T.css} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.mira2} src="pop_1.wav" volume={0.4} />
      <Sfx at={T.desaparece} src="subdrop_1.wav" volume={0.35} />
      <Sfx at={T.brilla} src="riser_2.wav" volume={0.25} />
      <Sfx at={T.empezaron} src="notify_1.wav" volume={0.4} />
      <Sfx at={T.empezaron + 12} src="notify_2.wav" volume={0.35} />
      <Sfx at={T.responde + 6} src="notify_2.wav" volume={0.35} />
    </AbsoluteFill>
  );
};

// First frame (cover): the bakery page with the glowing gold button.
export const MiniTanixColor: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3A1220 0%, #08070B 80%)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: px, fontWeight: 700, lineHeight: 1.0, textShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ fontSize: 84, color: "#FFFFFF" }}>EL COLOR QUE</div>
      <div style={{ fontSize: 120, color: GOLD }}>HACE DAR CLIC</div>
    </div>
    <Page f={0} x={190} y={430} s={0.78} btn={GOLD} btnText={WINE} glow={0.8} />
    <Img src={staticFile("tanix/v2/pose-02.png")} style={{ position: "absolute", left: 540, bottom: 200, translate: "-50% 0", scale: "1.6", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
