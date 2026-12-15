// TanoSoft: Angular components (user's request, 2026-12-14).
// TANIX method: a bakery shop with the product card pasted 50 times → plastilina stamp → building windows →
// component = HTML + TypeScript + CSS → {{ }} [ ] ( ) → real code (compiled with Angular 22.3.3) →
// TANIX forgets `imports` (real NG8001) and fixes it → the name comes from HTML's < > → cheat-sheet gift → challenge.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import * as sunburst from "pixelfx/fx/holy/sunburst";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-angular.json";
import { clamp, TanoMark } from "../gitgithub";

const L = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
const mono = loadJetBrains("normal", { weights: ["500"], ...L }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], ...L }).fontFamily;
const clay = loadFredoka("normal", { weights: ["700"], ...L }).fontFamily;

const INK = "#07060A";
const WINE = "#7B1E33";
const YEL = "#FFC72C";
const RED = "#E8262B";
const NG = "#DD0031"; // Angular red, used only as an accent with the name
const GREEN = "#2FBF5B";
const CYAN = "#3CE0FF";
const ORANGE = "#FF8A3D";
const BLUE = "#3178C6";
const PURPLE = "#9B5CF6";
const PAPER = "#F7F3EA";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const ANGULAR_TOTAL = VOICE_END + END_HOLD;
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
  qEs: cue("¿Qué"), sirve: cue("sirve"), simbolos0: cue("símbolos"), asustan: cue("asustan"), tienda0: cue("tienda"), veces: cue("veces"), regalo0: cue("regalo"), chuleta0: cue("chuleta"),
  una: cue("Una"), copie: cue("Copié"), dijo: cue("dijo"), cambia: cue("cambia"), cincuenta2: cue("Cincuenta"), uno: cue("Uno"), olvidaron: cue("olvidaron"),
  esto: cue("Esto"), angular: cue("Angular"), google: cue("Google"), piezas0: cue("piezas"), nombre0: cue("nombre"), pantalla: cue("pantalla"), final: cue("final"),
  mira: cue("Mira"), sello: cue("sello"), est1: cue("estampo"), est2: cue("estampo"), est3: cue("estampo"), cambio: cue("cambio"), copias: cue("copias"),
  asi: cue("Así"), arquitecto: cue("arquitecto"), ventana: cue("ventana"), repite: cue("repite"), web: cue("web"), tarjeta: cue("tarjeta"), boton: cue("botón"), menu: cue("menú"),
  componente: cue("componente"), partes: cue("partes"), html: cue("HTML"), ts: cue("TypeScript"), css: cue("CSS"), ropa: cue("ropa"),
  si: cue("Si"), sigue: cue("sigue"),
  ahora: cue("Ahora"), dobles: cue("dobles"), nombre1: cue("nombre"), parentesis: cue("paréntesis"), clic: cue("clic"), corchetes: cue("corchetes"), truco: cue("Truco"), sale: cue("sale"),
  mira2: cue("Mira"), component: cue("Component"), appProd: cue("app-producto"), contador: cue("contador"), suma: cue("suma"), tienda: cue("tienda"), forr: cue("@for"), pan: cue("pan"), cafe: cue("café"), torta: cue("torta"), sola: cue("sola"),
  aqui: cue("aquí"), guarde: cue("Guardé"), error: cue("error"), appProd2: cue("app-producto"), olvido: cue("olvidó"), imports: cue("imports"), aparecieron: cue("aparecieron"),
  yBotones: cue("¿Y"), cambie: cue("Cambié"), cincuenta3: cue("cincuenta"), estaVez: cue("Esta"),
  yNombre: cue("¿Y"), html2: cue("HTML"), signos: cue("signos"), angulos: cue("ángulos"), angulo: cue("Ángulo"), angle: cue("angle"), llamaron: cue("llamaron"), misko: cue("Miško"),
  tanosoft: cue("TanoSoft"), reutilizan: cue("reutilizan"), medida: cue("medida"),
  te: cue("Te"), chuleta: cue("chuleta"), banana: cue("banana"), guardala: cue("Guárdala"),
  reto: cue("Tu"), boton2: cue("botón"), llaves: cue("llaves"), corchetes2: cue("corchetes"), parentesis2: cue("paréntesis"),
  proximo: cue("próximo"), servicios: cue("servicios"), mesero: cue("mesero"), sigue2: cue("Sigue"),
};

const POSES: [number, number][] = [
  [0, 11], [T.sirve, 12], [T.asustan, 9], [T.tienda0, 13], [T.regalo0, 22], [T.una, 5], [T.cambia, 2], [T.uno, 13], [T.olvidaron, 9], [T.esto, 6], [T.pantalla, 11],
  [T.mira, 12], [T.asi, 5], [T.componente, 6], [T.si, 18], [T.ahora, 12], [T.mira2, 5], [T.sola, 15],
  [T.aqui, 9], [T.aparecieron, 4], [T.yBotones, 6], [T.estaVez, 21], [T.yNombre, 11], [T.llamaron, 7],
  [T.tanosoft, 17], [T.te, 22], [T.reto, 2], [T.proximo, 6], [T.sigue2, 4], [VOICE_END, 21],
];
const poseFor = (f: number) => {
  let cur = { from: 0, pose: 9 };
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

// product card of the bakery shop
const ProductCard: React.FC<{ emoji: string; name: string; w: number; btn: string; count?: number; style?: React.CSSProperties }> = ({ emoji, name, w, btn, count, style }) => (
  <div style={{ width: w, background: "#FFFFFF", border: `${Math.max(2, w / 60)}px solid ${INK}`, borderRadius: w / 14, padding: w / 18, boxSizing: "border-box", textAlign: "center", boxShadow: `${w / 30}px ${w / 30}px 0 rgba(0,0,0,0.35)`, ...style }}>
    <div style={{ fontSize: w * 0.36, lineHeight: 1.1 }}>{emoji}</div>
    <div style={{ fontFamily: sans, fontWeight: 800, fontSize: w * 0.13, color: INK }}>{name}</div>
    <div style={{ marginTop: w / 20, background: btn, color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: w * 0.1, padding: `${w / 30}px 0`, borderRadius: w / 24 }}>Agregar</div>
    {count !== undefined ? <div style={{ fontFamily: sans, fontSize: w * 0.09, color: "#555", marginTop: w / 30 }}>En el carrito: {count}</div> : null}
  </div>
);
const EMO = ["🍞", "🥐", "🎂", "☕", "🥖", "🍩", "🧁", "🥯", "🍪", "🥧"];
const NAMES = ["Pan", "Croissant", "Torta", "Café", "Baguette", "Dona", "Ponqué", "Bagel", "Galleta", "Pie"];

type Seg = [string, string?];
const CodeBox: React.FC<{ f: number; at: number; x: number; y: number; w: number; file: string; lines: { at: number; segs: Seg[]; hl?: string }[]; size?: number }> = ({ f, at, x, y, w, file, lines, size = 30 }) => {
  const p = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, scale: String(p), opacity: vis(p), background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, boxShadow: `12px 12px 0 ${INK}`, padding: "18px 24px 22px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: mono, fontSize: 22, color: "#8A8799", marginBottom: 10 }}>{file}</div>
      {lines.map((l, i) => (
        <div key={i} style={{ fontFamily: mono, fontSize: size, lineHeight: 1.45, whiteSpace: "pre", color: "#EDEAF5", fontVariantLigatures: "none", fontFeatureSettings: '"calt" 0, "liga" 0', opacity: f >= l.at ? 1 : 0, background: l.hl ?? "transparent", borderRadius: 6 }}>
          {l.segs.map(([t, c], k) => <span key={k} style={{ color: c ?? "#EDEAF5" }}>{t}</span>)}
        </div>
      ))}
    </div>
  );
};
const K = "#FF79C6"; // keyword
const S = "#A5E36B"; // string
const P = CYAN; // property
const N = "#BD93F9"; // number

// clay stamp
const Stamp: React.FC<{ x: number; y: number; emoji: string; down: number }> = ({ x, y, emoji, down }) => (
  <div style={{ position: "absolute", left: x, top: y + down * 140, width: 300, height: 380 }}>
    <div style={{ position: "absolute", left: 100, top: 0, width: 100, height: 180, background: "#C8873A", borderRadius: 50, border: `6px solid ${INK}` }} />
    <div style={{ position: "absolute", left: 0, top: 160, width: 300, height: 110, background: "#E05A8A", borderRadius: 30, border: `6px solid ${INK}`, boxShadow: "inset -14px -14px 0 rgba(0,0,0,0.18), inset 10px 10px 0 rgba(255,255,255,0.25)" }} />
    <div style={{ position: "absolute", left: 30, top: 262, width: 240, height: 60, background: "#B8406A", borderRadius: "0 0 20px 20px", border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, transform: "scaleY(-1)" }}>{emoji}</div>
  </div>
);

type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // hook: what is Angular?
    draw: (f) => (
      <>
        <Bg f={f} tone="#5A0A1E" />
        <Title f={f} at={0} top={200} size={110} text="¿QUÉ ES" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: clay, fontSize: 220, color: NG, textShadow: `9px 9px 0 ${INK}`, scale: String(pop(f, 4, 12)), rotate: `${Math.sin(f / 8) * 2}deg` }}>Angular</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 650, textAlign: "center", fontFamily: px, fontSize: 220, color: YEL, textShadow: `8px 8px 0 ${INK}`, scale: String(pop(f, 14)) }}>?</div>
        <Tanix f={f} x={540} y={1560} s={1.15} />
      </>
    ),
  },
  {
    from: T.sirve - 3, // what is it for: a web app built from pieces
    draw: (f) => {
      const parts = [["🧭 Menú", NG, 0], ["🍞", "#FFFFFF", 3], ["🥐", "#FFFFFF", 5], ["🎂", "#FFFFFF", 7], ["Agregar 🛒", GREEN, 10]] as const;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #CDE8FF 0%, #8FC3F0 100%)" }} />
          <Title f={f} at={T.sirve} top={100} size={76} color={INK} text="¿PARA QUÉ SIRVE?" font={clay} />
          <div style={{ position: "absolute", left: 90, top: 280, width: 900, height: 860, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 20, boxShadow: `12px 12px 0 ${INK}`, overflow: "hidden" }}>
            <div style={{ height: 50, background: "#DDD", display: "flex", alignItems: "center", gap: 10, paddingLeft: 18 }}>{[RED, YEL, GREEN].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}</div>
            {parts.map(([t, c, d], i) => {
              const p = interpolate(f, [T.sirve - 3 + d, T.sirve + d + 3], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) });
              const pos = i === 0 ? { left: 30, top: 80, width: 840, height: 110 } : i === 4 ? { left: 230, top: 640, width: 440, height: 120 } : { left: 30 + (i - 1) * 285, top: 240, width: 260, height: 340 };
              return <div key={i} style={{ position: "absolute", ...pos, background: c, border: `6px solid ${INK}`, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: i === 1 || i === 2 || i === 3 ? 130 : 56, color: c === "#FFFFFF" ? INK : "#FFFFFF", translate: `0 ${(1 - p) * -900}px`, opacity: vis(p) }}>{t}</div>;
            })}
          </div>
          <Title f={f} at={T.sirve + 10} top={1190} size={52} color={INK} text="PÁGINAS Y APPS POR PIEZAS" font={clay} />
        </>
      );
    },
  },
  {
    from: T.simbolos0 - 3, // the scary symbols
    draw: (f) => {
      const scare = f >= T.asustan;
      return (
        <>
          <AbsoluteFill style={{ background: scare ? (Math.floor(f / 3) % 2 ? "#14121C" : "#2A0A14") : "#14121C" }} />
          {["{{ }}", "( )", "[ ]", "[( )]"].map((t, i) => {
            const p = pop(f, T.simbolos0 + i * 4);
            const shake = scare ? Math.sin(f * 2 + i) * 14 : 0;
            return <div key={t} style={{ position: "absolute", left: [80, 600, 120, 560][i], top: [260, 340, 700, 780][i], fontFamily: mono, fontSize: 150, color: [YEL, CYAN, ORANGE, "#FF79C6"][i], textShadow: `7px 7px 0 ${INK}`, whiteSpace: "nowrap", scale: String(p * (scare ? 1.15 : 1)), opacity: vis(p), translate: `${shake}px ${-shake}px`, fontVariantLigatures: "none" }}>{t}</div>;
          })}
          <Title f={f} at={T.asustan} top={1090} size={66} color={RED} text="¡LOS QUE ASUSTAN A TODOS!" />
          <Tanix f={f} x={540} y={1560} s={1.0} />
        </>
      );
    },
  },
  {
    from: T.tienda0 - 3, // 50 identical cards
    draw: (f) => {
      const n = Math.min(50, Math.floor(interpolate(f, [T.tienda0, T.veces + 10], [6, 50], clamp)));
      return (
        <>
          <AbsoluteFill style={{ background: "#F3E3CC" }} />
          <div style={{ position: "absolute", left: 30, top: 230, width: 1020, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {Array.from({ length: n }, (_, i) => <ProductCard key={i} emoji="🍞" name="Pan" w={92} btn={WINE} />)}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 60, textAlign: "center", fontFamily: px, fontSize: 96, color: WINE, textShadow: `5px 5px 0 #FFFFFF` }}>×{n}</div>
          <Title f={f} at={T.veces} top={1050} size={70} text="LA MISMA TARJETA" />
          <Tanix f={f} x={540} y={1560} s={1.1} />
        </>
      );
    },
  },
  {
    from: T.regalo0 - 3, // gift teaser: the cheat sheet, blurred
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={confetti} x={540} y={300} scale={8} at={T.regalo0} />
        <div style={{ position: "absolute", left: 150, top: 330, width: 780, height: 760, background: PAPER, border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, rotate: "-3deg", padding: 50, boxSizing: "border-box", filter: "blur(9px)" }}>
          {["{{ }}  mostrar", "( )    escuchar", "[ ]    enviar", "[( )]  los dos"].map((t) => <div key={t} style={{ fontFamily: mono, fontSize: 60, color: INK, marginBottom: 60, whiteSpace: "pre" }}>{t}</div>)}
        </div>
        <Title f={f} at={T.regalo0} top={110} size={72} color={YEL} text="🎁 LA CHULETA" />
        <Title f={f} at={T.chuleta0} top={1200} size={84} text="AL FINAL" />
      </>
    ),
  },
  {
    from: T.una - 3, // copy & paste, then the green buttons
    draw: (f) => {
      const greenIdx = Math.floor(interpolate(f, [T.uno, T.olvidaron], [0, 47], clamp));
      const missed = [7, 22, 38];
      return (
        <>
          <Bg f={f} tone="#3A2410" />
          <Title f={f} at={T.una} top={110} size={60} text="PANADERÍA EN LÍNEA" />
          {f >= T.copie && f < T.cincuenta2 ? <div style={{ position: "absolute", left: 360, top: 220, padding: "8px 26px", background: YEL, border: `5px solid ${INK}`, fontFamily: mono, fontSize: 44, color: INK, rotate: "-4deg", scale: String(1 + 0.12 * Math.abs(Math.sin(f / 4))) }}>Ctrl + V</div> : null}
          <div style={{ position: "absolute", left: 40, top: 330, width: 1000, display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {Array.from({ length: 50 }, (_, i) => {
              const g = f >= T.uno && !missed.includes(i) && i <= greenIdx;
              const show = f >= T.copie + i * 1.5;
              return <ProductCard key={i} emoji={EMO[i % 10]} name={NAMES[i % 10]} w={90} btn={g ? GREEN : WINE} style={{ opacity: show ? 1 : 0, outline: f >= T.olvidaron && missed.includes(i) ? `6px solid ${RED}` : "none", outlineOffset: 4 }} />;
            })}
          </div>
          {f >= T.dijo && f < T.cincuenta2 + 10 ? <div style={{ position: "absolute", left: 120, top: 1140, width: 840, padding: "24px 34px", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 40, boxShadow: `10px 10px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK, scale: String(pop(f, T.dijo)) }}>👩‍🍳 «Cambia el botón a <span style={{ color: GREEN }}>verde</span>»</div> : null}
          {f >= T.cincuenta2 + 10 ? <div style={{ position: "absolute", left: 0, right: 0, top: 1150, textAlign: "center", fontFamily: px, fontSize: 80, color: f >= T.olvidaron ? RED : "#FFFFFF", textShadow: `6px 6px 0 ${INK}` }}>{f >= T.olvidaron ? "¡SE ME OLVIDARON 3!" : `${Math.min(47, greenIdx + 1)} / 50`}</div> : null}
          <Tanix f={f} x={900} y={1560} s={0.9} />
        </>
      );
    },
  },
  {
    from: T.esto - 3, // curiosity: Angular + the secret in the name
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A0614" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: clay, fontSize: 190, color: NG, textShadow: `8px 8px 0 ${INK}`, scale: String(pop(f, T.angular, 12)), opacity: vis(pop(f, T.angular, 12)) }}>Angular</div>
        <Title f={f} at={T.google} top={620} size={56} text="HECHO POR GOOGLE" />
        {f >= T.piezas0 && f < T.nombre0 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 740, display: "flex", justifyContent: "center", gap: 30 }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ scale: String(pop(f, T.piezas0 + i * 5)), opacity: vis(pop(f, T.piezas0 + i * 5)) }}><ProductCard emoji={EMO[i]} name={NAMES[i]} w={260} btn={GREEN} /></div>)}
          </div>
        ) : null}
        {f >= T.nombre0 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontFamily: mono, fontSize: 200, color: "rgba(255,255,255,0.12)", letterSpacing: 120 }}>?</div>
        ) : null}
        <Title f={f} at={T.pantalla} top={1060} size={58} color={YEL} text="EL SECRETO ESTÁ EN SU NOMBRE" />
        <Tanix f={f} x={540} y={1560} s={1.1} />
      </>
    ),
  },
  {
    from: T.mira - 3, // plastilina stamp
    draw: (f) => {
      const stamps = [T.est1, T.est2, T.est3];
      const changed = f >= T.cambio + 6;
      const extra = changed ? [T.copias, T.copias + 12] : [];
      const all = [...stamps, ...extra];
      let k = -1;
      all.forEach((a, i) => { if (f >= a) k = i; });
      const tk = k >= 0 ? f - all[k] : 99;
      const down = tk < 8 ? Math.sin((tk / 8) * Math.PI) : 0;
      const slotX = (i: number) => 90 + (i % 3) * 310;
      const slotY = (i: number) => 930 + Math.floor(i / 3) * 250;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #8FB7C9 0%, #5E8CA3 100%)" }} />
          <Title f={f} at={T.mira} top={110} size={60} text="UN SELLO DE PLASTILINA" />
          <div style={{ position: "absolute", left: 60, top: 900, width: 960, height: 560, background: "#FFFFFF", border: `6px solid ${INK}`, rotate: "-1deg", boxShadow: `10px 10px 0 rgba(0,0,0,0.3)` }} />
          {all.map((a, i) => (f >= a + 4 ? <div key={i} style={{ position: "absolute", left: slotX(i), top: slotY(i), width: 280, height: 210, border: `5px dashed ${i >= 3 ? "#C2185B" : "#B8406A"}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 130, opacity: 0.85, scale: String(pop(f, a + 4, 6)) }}>{i >= 3 ? "🥐" : "🍞"}</div> : null))}
          <Stamp x={k >= 0 ? slotX(k) - 10 : 390} y={k >= 0 ? 520 : 400} emoji={changed ? "🥐" : "🍞"} down={down} />
          {f >= T.cambio ? <Title f={f} at={T.cambio} top={240} size={52} color={YEL} text="CAMBIO EL SELLO, NO CADA HOJA" /> : null}
        </>
      );
    },
  },
  {
    from: T.asi - 3, // building windows → web pieces
    draw: (f) => {
      const web = f >= T.web - 3;
      const floors = Math.floor(interpolate(f, [T.repite, T.repite + 30], [1, 8], clamp));
      return web ? (
        <>
          <Bg f={f} tone="#10263E" />
          <Title f={f} at={T.web} top={110} size={64} text="EN LA WEB, IGUAL" />
          <div style={{ position: "absolute", left: 90, top: 260, width: 900, height: 1180, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 20, overflow: "hidden" }}>
            <div style={{ height: 110, background: WINE, display: "flex", gap: 30, alignItems: "center", padding: "0 30px", outline: f >= T.menu ? `8px solid ${YEL}` : "none", outlineOffset: -8 }}>
              {["Inicio", "Tienda", "Contacto"].map((t) => <div key={t} style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: "#FFFFFF" }}>{t}</div>)}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 26, padding: 34, justifyContent: "center" }}>
              {Array.from({ length: 6 }, (_, i) => <ProductCard key={i} emoji={EMO[i]} name={NAMES[i]} w={250} btn={WINE} style={{ outline: f >= T.tarjeta && f < T.boton ? `8px solid ${YEL}` : "none", outlineOffset: 4 }} />)}
            </div>
          </div>
          {f >= T.boton && f < T.menu ? <div style={{ position: "absolute", left: 0, right: 0, top: 1460, textAlign: "center", fontFamily: px, fontSize: 60, color: YEL }}>EL BOTÓN ×6</div> : null}
        </>
      ) : (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #F6B26B 0%, #F8D49A 100%)" }} />
          <div style={{ position: "absolute", left: 240, bottom: 260, width: 600, height: 8 * 140 + 40, background: "#5B6470", border: `8px solid ${INK}` }}>
            {Array.from({ length: 8 }, (_, r) => Array.from({ length: 4 }, (_, c) => {
              const idx = 7 - r;
              const on = idx < floors || (idx === 0 && c === 0 && f >= T.ventana);
              const first = idx === 0 && c === 0;
              return <div key={`${r}${c}`} style={{ position: "absolute", left: 30 + c * 140, top: 30 + r * 140, width: 110, height: 100, background: "#9ED8F0", border: `6px solid ${first && f < T.repite ? YEL : INK}`, opacity: on ? 1 : 0, scale: String(on ? 1 : 0.5) }} />;
            }))}
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 270, background: "#4C7A3A" }} />
          <Title f={f} at={T.arquitecto} top={110} size={58} text="UNA VENTANA, MUCHOS PISOS" />
        </>
      );
    },
  },
  {
    from: T.componente - 3, // component = HTML + TS + CSS
    draw: (f) => {
      const dressed = f >= T.css;
      const layers: [number, string, string, string][] = [
        [T.html, ORANGE, "HTML", "lo que se ve"],
        [T.ts, BLUE, "TypeScript", "datos y acciones"],
        [T.css, PURPLE, "CSS", "la ropa"],
      ];
      return (
        <>
          <Bg f={f} tone="#20183A" />
          <Title f={f} at={T.componente} top={100} size={76} color={YEL} text="COMPONENTE" />
          <Title f={f} at={T.componente + 8} top={200} size={42} text="= EL SELLO DE ANGULAR" font={sans} />
          {layers.map(([at, c, name, desc], i) => (
            <div key={name} style={{ position: "absolute", left: 60, top: 320 + i * 150, width: 500, height: 130, background: c, border: `6px solid ${INK}`, borderRadius: 18, boxShadow: `8px 8px 0 ${INK}`, padding: "14px 22px", boxSizing: "border-box", scale: String(pop(f, at)), opacity: vis(pop(f, at)) }}>
              <div style={{ fontFamily: px, fontSize: 46, color: "#FFFFFF" }}>{name}</div>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#FFFFFF" }}>{desc}</div>
            </div>
          ))}
          <div style={{ position: "absolute", left: 620, top: 330, opacity: f >= T.html ? 1 : 0 }}>
            {dressed ? (
              <ProductCard emoji="🍞" name="Pan" w={380} btn={WINE} count={f >= T.ts ? 0 : undefined} style={{ scale: String(0.9 + 0.1 * pop(f, T.css)) }} />
            ) : (
              <div style={{ width: 380, fontFamily: "Times New Roman, serif", color: INK, background: "#FFFFFF", padding: 20, boxSizing: "border-box", border: "2px solid #999" }}>
                <div style={{ fontSize: 60 }}>🍞</div>
                <div style={{ fontSize: 40, fontWeight: 700 }}>Pan</div>
                <button style={{ fontSize: 30 }}>Agregar</button>
                {f >= T.ts ? <div style={{ fontSize: 28 }}>En el carrito: 0</div> : null}
              </div>
            )}
          </div>
          {f >= T.ropa ? <div style={{ position: "absolute", left: 700, top: 820, fontSize: 120, scale: String(pop(f, T.ropa)) }}>👕✨</div> : null}
          <Tanix f={f} x={300} y={1520} s={1.1} />
        </>
      );
    },
  },
  {
    from: T.si - 3, // follow
    draw: (f) => {
      const done = f >= T.sigue + 8;
      return (
        <>
          <Bg f={f} tone="#3A0614" />
          <div style={{ position: "absolute", left: 190, top: 380, width: 700, height: 170, borderRadius: 90, background: done ? "#2A2A33" : YEL, color: done ? "#FFFFFF" : INK, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.si) * (f >= T.sigue && f < T.sigue + 8 ? 0.93 : 1)) }}>{done ? "SIGUIENDO ✔" : "SEGUIR"}</div>
          <Title f={f} at={T.si} top={200} size={62} text="ANGULAR PIEZA POR PIEZA" />
          <Tanix f={f} x={540} y={1480} s={1.9} />
        </>
      );
    },
  },
  {
    from: T.ahora - 3, // the three symbols
    draw: (f) => {
      const clicks = f >= T.clic ? Math.min(3, Math.floor((f - T.clic) / 10) + 1) : 0;
      const rows: [number, string, string, string][] = [
        [T.dobles, "{{ }}", "MUESTRA", YEL],
        [T.parentesis, "( )", "ESCUCHA", GREEN],
        [T.corchetes, "[ ]", "ENVÍA", CYAN],
      ];
      return (
        <>
          <Bg f={f} tone="#10263E" />
          <Title f={f} at={T.ahora} top={90} size={60} text="3 SÍMBOLOS QUE ASUSTAN" />
          {rows.map(([at, sym, word, c], i) => (
            <div key={sym} style={{ position: "absolute", left: 50, top: 220 + i * 230, width: 560, height: 200, background: "#14121C", border: `6px solid ${c}`, borderRadius: 20, display: "flex", alignItems: "center", gap: 24, padding: "0 26px", boxSizing: "border-box", scale: String(pop(f, at)), opacity: vis(pop(f, at)) }}>
              <div style={{ fontFamily: mono, fontSize: 70, color: c, width: 260, textAlign: "center", whiteSpace: "nowrap", fontVariantLigatures: "none" }}>{sym}</div>
              <div style={{ fontFamily: px, fontSize: 52, color: "#FFFFFF" }}>{word}</div>
            </div>
          ))}
          <div style={{ position: "absolute", left: 660, top: 250 }}>
            <ProductCard emoji="🍞" name={f >= T.nombre1 ? "Pan" : "{{ nombre() }}"} w={360} btn={clicks ? GREEN : WINE} count={clicks} style={{ outline: f >= T.dobles && f < T.parentesis ? `8px solid ${YEL}` : "none", outlineOffset: 6 }} />
            {f >= T.parentesis && f < T.corchetes ? <div style={{ position: "absolute", left: 130, top: 470, fontSize: 90, scale: String(1 + 0.15 * Math.abs(Math.sin(f / 4))) }}>👆</div> : null}
          </div>
          {f >= T.corchetes ? <div style={{ position: "absolute", left: 640, top: 760, fontFamily: mono, fontSize: 40, color: CYAN, translate: `${interpolate(f, [T.corchetes, T.corchetes + 20], [300, 0], clamp)}px 0` }}>"Pan" → [nombre]</div> : null}
          {f >= T.truco ? (
            <div style={{ position: "absolute", left: 60, top: 940, width: 960, padding: "26px 30px", background: YEL, border: `7px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, scale: String(pop(f, T.truco)), boxSizing: "border-box" }}>
              <div style={{ fontFamily: px, fontSize: 40, color: INK }}>TRUCO</div>
              <div style={{ fontFamily: mono, fontSize: 56, color: INK, fontVariantLigatures: "none" }}>[ ] → entra</div>
              {f >= T.sale ? <div style={{ fontFamily: mono, fontSize: 56, color: INK, fontVariantLigatures: "none" }}>( ) ← sale</div> : null}
            </div>
          ) : null}
        </>
      );
    },
  },
  {
    from: T.mira2 - 3, // real code: Producto + Tienda
    draw: (f) => {
      const tienda = f >= T.tienda - 3;
      const count = f >= T.suma ? Math.min(3, Math.floor((f - T.suma) / 8) + 1) : 0;
      return (
        <>
          <Bg f={f} tone="#20183A" />
          {!tienda ? (
            <>
              <CodeBox f={f} at={T.mira2} x={30} y={110} w={1020} file="producto.ts" size={28} lines={[
                { at: T.mira2, segs: [["@Component", K], ["({"]] },
                { at: T.component, segs: [["  selector", P], [": "], ["'app-producto'", S], [","]], hl: f >= T.appProd && f < T.contador ? "rgba(255,199,44,0.25)" : undefined },
                { at: T.component + 6, segs: [["  template", P], [": `"]] },
                { at: T.component + 6, segs: [["    <h3>{{ nombre() }}</h3>"]] },
                { at: T.component + 6, segs: [['    <button (click)="agregar()">Agregar</button>']] },
                { at: T.component + 6, segs: [["    <p>En el carrito: {{ cantidad() }}</p>"]] },
                { at: T.component + 6, segs: [["  `,"]] },
                { at: T.component + 6, segs: [["})"]] },
                { at: T.contador, segs: [["export class ", K], ["Producto {"]] },
                { at: T.contador, segs: [["  nombre = ", P], ["input("], ["'Pan'", S], [");"]] },
                { at: T.contador, segs: [["  cantidad = ", P], ["signal("], ["0", N], [");"]], hl: f >= T.contador && f < T.suma ? "rgba(255,199,44,0.25)" : undefined },
                { at: T.suma, segs: [["  agregar", P], ["() { "], ["this", K], [".cantidad.update(c => c + "], ["1", N], ["); }"]], hl: f >= T.suma ? "rgba(255,199,44,0.25)" : undefined },
                { at: T.contador, segs: [["}"]] },
              ]} />
              <div style={{ position: "absolute", left: 340, top: 1000, opacity: f >= T.contador ? 1 : 0 }}>
                <ProductCard emoji="🍞" name="Pan" w={400} btn={WINE} count={count} />
              </div>
            </>
          ) : (
            <>
              <CodeBox f={f} at={T.tienda - 3} x={30} y={110} w={1020} file="tienda.ts" size={30} lines={[
                { at: T.tienda - 3, segs: [["@Component", K], ["({"]] },
                { at: T.tienda - 3, segs: [["  imports", P], [": [Producto],"]] },
                { at: T.tienda - 3, segs: [["  template", P], [": `"]] },
                { at: T.forr, segs: [["    @for", K], [" (p of productos; track p) {"]], hl: f >= T.forr ? "rgba(255,199,44,0.25)" : undefined },
                { at: T.forr, segs: [['      <app-producto [nombre]="p" />']] },
                { at: T.forr, segs: [["    }"]] },
                { at: T.tienda - 3, segs: [["  `,"]] },
                { at: T.tienda - 3, segs: [["})"]] },
                { at: T.forr, segs: [["productos = ["], ["'Pan'", S], [", "], ["'Café'", S], [", "], ["'Torta'", S], ["];"]] },
              ]} />
              <div style={{ position: "absolute", left: 50, top: 820, display: "flex", gap: 30 }}>
                {[[T.pan, "🍞", "Pan"], [T.cafe, "☕", "Café"], [T.torta, "🎂", "Torta"]].map(([at, e, n]) => (
                  <ProductCard key={n as string} emoji={e as string} name={n as string} w={300} btn={WINE} style={{ scale: String(pop(f, at as number)), opacity: vis(pop(f, at as number)) }} />
                ))}
              </div>
              <Title f={f} at={T.sola} top={1340} size={58} color={YEL} text="1 TARJETA = 3 PRODUCTOS" />
            </>
          )}
        </>
      );
    },
  },
  {
    from: T.aqui - 3, // the mistake: NG8001
    draw: (f) => {
      const fixed = f >= T.imports + 8;
      return (
        <>
          <Bg f={f} tone={fixed ? "#0A2A18" : "#3A0A10"} />
          <Title f={f} at={T.aqui} top={90} size={66} color={fixed ? GREEN : RED} text={fixed ? "¡AHORA SÍ!" : "¡ME EQUIVOQUÉ!"} />
          <div style={{ position: "absolute", left: 60, top: 200, width: 960, height: 440, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 16, overflow: "hidden", opacity: f >= T.guarde ? 1 : 0 }}>
            <div style={{ height: 50, background: "#DDD", display: "flex", alignItems: "center", paddingLeft: 20, gap: 12 }}>{[RED, YEL, GREEN].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}<div style={{ fontFamily: mono, fontSize: 22, marginLeft: 20, color: "#555" }}>localhost:4200</div></div>
            {fixed ? (
              <div style={{ display: "flex", gap: 24, padding: 30, justifyContent: "center" }}>
                {[["🍞", "Pan"], ["☕", "Café"], ["🎂", "Torta"]].map(([e, n], i) => <ProductCard key={n} emoji={e} name={n} w={240} btn={WINE} style={{ scale: String(pop(f, T.aparecieron + i * 4)) }} />)}
              </div>
            ) : null}
          </div>
          {f >= T.error && !fixed ? (
            <div style={{ position: "absolute", left: 40, top: 680, width: 1000, padding: "22px 26px", background: "#120A0C", border: `6px solid ${RED}`, borderRadius: 12, boxSizing: "border-box", scale: String(pop(f, T.error)) }}>
              <div style={{ fontFamily: mono, fontSize: 30, color: RED, fontVariantLigatures: "none" }}>error NG8001:</div>
              <div style={{ fontFamily: mono, fontSize: 30, color: "#FFFFFF", marginTop: 8 }}>'app-producto' is not a known element</div>
              {f >= T.appProd2 + 20 ? <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: YEL, marginTop: 14 }}>= «no conozco a app-producto»</div> : null}
            </div>
          ) : null}
          {f >= T.olvido ? (
            <CodeBox f={f} at={T.olvido} x={40} y={fixed ? 700 : 960} w={1000} file="tienda.ts" size={32} lines={[
              { at: T.olvido, segs: [["@Component", K], ["({"]] },
              { at: T.olvido, segs: [["  selector", P], [": "], ["'app-tienda'", S], [","]] },
              { at: T.imports, segs: [["  imports", P], [": [Producto],"]], hl: "rgba(47,191,91,0.35)" },
              { at: T.olvido, segs: [["  template", P], [": `...`"]] },
              { at: T.olvido, segs: [["})"]] },
            ]} />
          ) : null}
          {fixed ? <PixelFx fx={confetti} x={540} y={420} scale={6} at={T.aparecieron} /> : null}
        </>
      );
    },
  },
  {
    from: T.yBotones - 3, // one line → 50 green buttons
    draw: (f) => {
      const g = f >= T.cambie + 10;
      return (
        <>
          <AbsoluteFill style={{ background: "#F3E3CC" }} />
          <div style={{ position: "absolute", left: 60, top: 100, width: 960, padding: "18px 24px", background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, boxSizing: "border-box", scale: String(pop(f, T.cambie)), opacity: vis(pop(f, T.cambie)) }}>
            <div style={{ fontFamily: mono, fontSize: 22, color: "#8A8799" }}>producto.css</div>
            <div style={{ fontFamily: mono, fontSize: 38, color: "#EDEAF5" }}><span style={{ color: K }}>button</span> {"{ "}<span style={{ color: P }}>background</span>: <span style={{ color: g ? GREEN : "#C77" , textDecoration: g ? "none" : "line-through" }}>{g ? "green" : "#7B1E33"}</span>; {"}"}</div>
          </div>
          <div style={{ position: "absolute", left: 30, top: 300, width: 1020, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            {Array.from({ length: 50 }, (_, i) => <ProductCard key={i} emoji={EMO[i % 10]} name={NAMES[i % 10]} w={92} btn={g ? GREEN : WINE} style={{ scale: g ? String(1 + 0.15 * Math.max(0, 1 - (f - T.cambie - 10 - (i % 10)) / 8)) : "1" }} />)}
          </div>
          {g ? <Title f={f} at={T.cincuenta3} top={1180} size={80} color={GREEN} text="50 DE 50 ✔" /> : null}
          <Tanix f={f} x={900} y={1570} s={1.0} />
        </>
      );
    },
  },
  {
    from: T.yNombre - 3, // the name: angle brackets
    draw: (f) => {
      const glow = f >= T.signos;
      const arc = f >= T.angulo;
      return (
        <>
          <AbsoluteFill style={{ background: "#0F1020" }} />
          <div style={{ position: "absolute", left: 80, top: 160, width: 920, fontFamily: mono, fontSize: 62, lineHeight: 1.5, color: "#EDEAF5", fontVariantLigatures: "none", opacity: f >= T.html2 ? 1 : 0 }}>
            {["<h3>Pan</h3>", "<button>Agregar</button>", "<p>Hola</p>"].map((line) => (
              <div key={line}>{line.split(/([<>])/).map((p, i) => (p === "<" || p === ">" ? <span key={i} style={{ color: glow ? YEL : "#EDEAF5", textShadow: glow ? `0 0 20px ${YEL}` : "none", fontSize: glow ? 76 : 62 }}>{p}</span> : <span key={i}>{p}</span>))}</div>
            ))}
          </div>
          {arc ? (
            <svg width="1080" height="700" style={{ position: "absolute", left: 0, top: 560 }}>
              <path d="M 640 120 L 380 300 L 640 480" fill="none" stroke={YEL} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 520 216 A 140 140 0 0 1 520 384" fill="none" stroke={CYAN} strokeWidth="10" strokeDasharray={`${interpolate(f, [T.angulo, T.angulo + 20], [0, 200], clamp)} 400`} />
              <text x="700" y="320" fill="#FFFFFF" fontFamily={px} fontSize="70">ÁNGULO</text>
            </svg>
          ) : null}
          {f >= T.angle ? <Title f={f} at={T.angle} top={1120} size={84} text="ANGLE → ANGULAR" color={YEL} /> : null}
          {f >= T.misko ? <div style={{ position: "absolute", left: 60, right: 60, top: 1250, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#FFFFFF", opacity: pop(f, T.misko) }}>Lo contó Miško Hevery, uno de sus creadores</div> : null}
        </>
      );
    },
  },
  {
    from: T.tanosoft - 3, // sale
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={sunburst} x={540} y={560} scale={9} at={T.tanosoft} opts={{ palette: ["#3a0c18", WINE, "#a8344f", "#ffb3cf", YEL, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", scale: String(pop(f, T.tanosoft, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}>
            <TanoMark size={240} />
          </div>
        </div>
        <Title f={f} at={T.reutilizan} top={150} size={56} text="CAMBIAS UNA VEZ, CAMBIA TODO" />
        <Title f={f} at={T.medida} top={860} size={84} color={YEL} text="SOFTWARE A TU MEDIDA" />
        <Title f={f} at={T.medida + 8} top={980} size={50} text="tanosoft.onrender.com" font={sans} />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.te - 3, // gift: cheat sheet
    draw: (f) => {
      const rows: [string, string, string, string][] = [
        ["{{ dato }}", "MOSTRAR", "pinta un dato en pantalla", YEL],
        ['[nombre]="p"', "ENVIAR", "un dato entra al componente", CYAN],
        ['(click)="agregar()"', "ESCUCHAR", "reacciona a lo que hace el usuario", GREEN],
        ['[(ngModel)]="texto"', "IDA Y VUELTA", "la banana en la caja 🍌📦", ORANGE],
      ];
      return (
        <>
          <AbsoluteFill style={{ background: "#121018" }} />
          <Title f={f} at={T.te} top={90} size={58} color={YEL} text="CHULETA DE ANGULAR" />
          {rows.map(([code, tag, desc, c], i) => {
            const at = i === 3 ? T.banana : T.chuleta + i * 6;
            return (
              <div key={tag} style={{ position: "absolute", left: 50, top: 210 + i * 300, width: 980, height: 270, background: PAPER, border: `6px solid ${INK}`, borderLeft: `26px solid ${c}`, boxShadow: `10px 10px 0 ${INK}`, padding: "22px 30px", boxSizing: "border-box", opacity: pop(f, at), scale: String(0.9 + 0.1 * pop(f, at)) }}>
                <div style={{ fontFamily: px, fontSize: 34, color: INK }}>{tag}</div>
                <div style={{ fontFamily: mono, fontSize: 52, color: WINE, marginTop: 8, fontVariantLigatures: "none" }}>{code}</div>
                <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: "#333", marginTop: 10 }}>{desc}</div>
              </div>
            );
          })}
        </>
      );
    },
  },
  {
    from: T.reto - 3, // challenge
    draw: (f) => (
      <>
        <Bg f={f} tone="#20183A" />
        <Title f={f} at={T.reto} top={110} size={80} color={YEL} text="TU RETO" />
        <div style={{ position: "absolute", left: 290, top: 260, scale: String(pop(f, T.boton2)), opacity: vis(pop(f, T.boton2)) }}>
          <div style={{ width: 500, padding: "30px 0", background: WINE, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 64, color: "#FFFFFF", textAlign: "center" }}>Comprar 👆</div>
        </div>
        {[[T.llaves, "{{ }}"], [T.corchetes2, "[ ]"], [T.parentesis2, "( )"]].map(([at, s], i) => (
          <div key={s as string} style={{ position: "absolute", left: 60 + i * 330, top: 600, width: 300, height: 300, background: "#14121C", border: `6px solid ${YEL}`, borderRadius: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", scale: String(pop(f, at as number)), opacity: vis(pop(f, at as number)) }}>
            <div style={{ fontFamily: px, fontSize: 50, color: YEL }}>{"ABC"[i]}</div>
            <div style={{ fontFamily: mono, fontSize: 90, color: "#FFFFFF", fontVariantLigatures: "none" }}>{s as string}</div>
          </div>
        ))}
        <Title f={f} at={T.parentesis2 + 12} top={1000} size={60} text="RESPONDE EN COMENTARIOS 👇" />
        <Tanix f={f} x={540} y={1560} s={1.0} />
      </>
    ),
  },
  {
    from: T.proximo - 3, // next: services
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A1A12 0%, #120A06 100%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: px, fontSize: 52, color: "#C9A98A" }}>PRÓXIMO VIDEO</div>
        <Title f={f} at={T.servicios} top={260} size={100} color={YEL} text="SERVICIOS" />
        <div style={{ position: "absolute", left: interpolate(f, [T.mesero, T.mesero + 60], [80, 520], clamp), top: 560, fontSize: 200 }}>🤵</div>
        <div style={{ position: "absolute", left: interpolate(f, [T.mesero, T.mesero + 60], [220, 660], clamp), top: 540, padding: "10px 20px", background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 14, fontFamily: mono, fontSize: 34, color: INK }}>{"{ datos }"}</div>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 80 + i * 330, top: 900, width: 260, height: 120, background: "#8B5A2B", border: `6px solid ${INK}`, borderRadius: 60, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 34, color: "#FFFFFF" }}>componente</div>)}
        <Tanix f={f} x={540} y={1570} s={1.0} />
      </>
    ),
  },
  {
    from: VOICE_END,
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A0614" />
        <PixelFx fx={sunburst} x={540} y={660} scale={9} at={VOICE_END} opts={{ palette: ["#3a0c18", WINE, "#a8344f", "#ffb3cf", YEL, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 660, translate: "-50% -50%", scale: String(pop(f, VOICE_END, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={260} />
          </div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={72} text="¿{{ }}, [ ] o ( )?" font={mono} />
        <Title f={f} at={VOICE_END + 16} top={960} size={60} color={YEL} text="TE LEO EN COMENTARIOS" />
        <PixelFx fx={confetti} x={540} y={800} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1580} s={1.1} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: two angle brackets slam shut from the sides and open again
const BracketCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -5 || t > 5) return null;
  const c = interpolate(t, [-5, 0, 5], [0, 1, 0]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -560 + c * 560, top: 0, width: 560, height: 1920, background: NG, clipPath: "polygon(0 0, 60% 0, 100% 50%, 60% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", right: -560 + c * 560, top: 0, width: 560, height: 1920, background: YEL, clipPath: "polygon(40% 0, 100% 0, 100% 100%, 40% 100%, 0 50%)" }} />
    </AbsoluteFill>
  );
};

export const AngularVideo: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <BracketCut key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-angular/voz.wav")} />
      <Audio src={staticFile("music/tech.mp3")} volume={(fr) => interpolate(fr, [0, 20, ANGULAR_TOTAL - 50, ANGULAR_TOTAL], [0, 0.07, 0.07, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 3} src="whoosh_1.wav" volume={0.14} />)}
      <Sfx at={T.copie} src="typing_1.wav" volume={0.25} />
      <Sfx at={T.olvidaron} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.est1} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.est2} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.est3} src="pop_3.wav" volume={0.35} />
      <Sfx at={T.sigue} src="click_1.wav" volume={0.45} />
      <Sfx at={T.clic} src="click_1.wav" volume={0.35} />
      <Sfx at={T.suma} src="pop_1.wav" volume={0.3} />
      <Sfx at={T.error} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.aparecieron} src="riser_2.wav" volume={0.25} />
      <Sfx at={T.cambie + 10} src="notify_1.wav" volume={0.35} />
      <Sfx at={T.signos} src="pop_2.wav" volume={0.35} />
    </AbsoluteFill>
  );
};

export const MiniAngular: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "#F3E3CC" }} />
    <div style={{ position: "absolute", left: 30, top: 520, width: 1020, display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", opacity: 0.9 }}>
      {Array.from({ length: 30 }, (_, i) => <ProductCard key={i} emoji="🍞" name="Pan" w={92} btn={WINE} />)}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", lineHeight: 1.0 }}>
      <div style={{ fontFamily: clay, fontSize: 170, color: NG, textShadow: `8px 8px 0 ${INK}` }}>Angular</div>
      <div style={{ fontFamily: px, fontSize: 70, color: INK, marginTop: 20 }}>¿qué es y para qué sirve?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1050, textAlign: "center", fontFamily: mono, fontSize: 110, color: WINE, textShadow: `5px 5px 0 #FFFFFF`, fontVariantLigatures: "none" }}>{"{{ }}  [ ]  ( )"}</div>
    <Img src={staticFile("tanix/v2/pose-09.png")} style={{ position: "absolute", left: 540, bottom: 180, translate: "-50% 0", scale: "1.6", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
