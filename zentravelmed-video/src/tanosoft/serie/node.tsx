// TanoSoft: ¿Qué es Node.js? (user's request, 2026-12-15).
// TANIX method: a barbershop wants bookings from the phone, TANIX's JavaScript only lived in the browser →
// Node is not a language, it is the engine that takes JavaScript out of the browser (V8) → clay cashiers
// (one waits at the oven, the other hands out tokens) → what it is for (Netflix, PayPal) → a real 5-line server →
// the error: no res.end, loads forever → npm → the 2009 progress bar and Deno (anagram) → sale → 5-step route → A/C/B.
// Brands appear only as names and colours, never logos.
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
import boca from "../../boca-tanosoft-node.json";
import { clamp, TanoMark } from "../gitgithub";

const L = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
const mono = loadJetBrains("normal", { weights: ["500"], ...L }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], ...L }).fontFamily;
const clay = loadFredoka("normal", { weights: ["700"], ...L }).fontFamily;

const INK = "#07060A";
const WINE = "#7B1E33";
const YEL = "#FFC72C";
const RED = "#E8262B";
const NODE = "#5FA04E"; // Node green
const NODE_D = "#2E5A27";
const JS = "#F7DF1E"; // JavaScript yellow
const NFX = "#E50914"; // Netflix red (name only)
const PPL = "#003087"; // PayPal blue (name only)
const PAPER = "#F7F3EA";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const NODE_TOTAL = VOICE_END + END_HOLD;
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
  lenguaje: cue("lenguaje"), programa: cue("programa"), netflix0: cue("Netflix"), paypal0: cue("PayPal"), servidor0: cue("servidor"), cargando0: cue("cargando"), final0: cue("final"), ruta0: cue("ruta"),
  barberia: cue("barbería"), celular: cue("celular"), js0: cue("JavaScript"), botones: cue("botones"), navegador0: cue("navegador"), reservas: cue("reservas"), servidor1: cue("servidor"), salir: cue("salir"),
  solucion: cue("solución"), barra0: cue("barra"), creador: cue("creador"), arrepentia: cue("arrepentía"), final1: cue("final"),
  primero: cue("Primero"), noEs: cue("no"), js1: cue("JavaScript"), motor: cue("motor"), navegador1: cue("navegador"), servidor2: cue("servidor"), v8: cue("V8"), chrome: cue("Chrome"),
  mira: cue("Mira"), primera: cue("primera"), horno: cue("horno"), fila: cue("fila"), segunda: cue("segunda"), ficha: cue("ficha"), siguiente: cue("siguiente"), pan: cue("pan"), llama: cue("llama"), sola: cue("sola"), detiene: cue("detiene"),
  por: cue("Por"), chats: cue("chats"), juegos: cue("juegos"), tiendas: cue("tiendas"), netflix1: cue("Netflix"), paypal1: cue("PayPal"), misma: cue("misma"), treinta: cue("treinta"), responder: cue("responder"),
  si: cue("Si"), sigue: cue("sigue"), recuerda: cue("recuerda"),
  este: cue("Este"), http: cue("http"), creo: cue("Creo"), hola: cue("hola"), resEnd: cue("res.end"), escuchar: cue("escuchar"), tresmil: cue("tres"), terminal: cue("terminal"), nodeCmd: cue("node"), localhost: cue("localhost"), funciona: cue("funciona"),
  pero: cue("Pero"), cargando1: cue("cargando"), siempre: cue("siempre"), porque: cue("¿Por"), olvido: cue("olvidó"), resEnd2: cue("res.end"), recibia: cue("recibía"), termine: cue("terminé"), agregue: cue("Agregué"), reservas2: cue("reservas"),
  mejor: cue("mejor"), npm: cue("npm"), millones: cue("millones"), correos: cue("correos"), base: cue("base"), comando: cue("comando"),
  yBarra: cue("¿Y"), ryan: cue("Ryan"), flickr: cue("Flickr"), subia: cue("subía"), trabarse: cue("trabarse"), dosmil: cue("dos"), presento: cue("presentó"), nueve: cue("Nueve"), charla: cue("charla"), lamentaba: cue("lamentaba"), deno: cue("Deno"), letras: cue("letras"), revueltas: cue("revueltas"),
  tanosoft: cue("TanoSoft"), clientes: cue("clientes"), medida: cue("medida"),
  ruta: cue("ruta"), p1: cue("JavaScript"), p2: cue("Node"), p3: cue("npm"), p4: cue("Express"), p5: cue("base"), captura: cue("captura"),
  reto: cue("Tu"), impA: cue("A,"), letraB: cue("B"), letraC: cue("C."), orden: cue("orden"), comentarios: cue("comentarios"),
  proximo: cue("próximo"), express: cue("Express"), menos: cue("menos"), sigue2: cue("Sigue"),
};

const POSES: [number, number][] = [
  [0, 11], [T.lenguaje, 12], [T.netflix0, 13], [T.servidor0, 9], [T.final0, 22], [T.barberia, 5], [T.navegador0, 6], [T.salir, 9],
  [T.solucion, 11], [T.primero, 6], [T.mira, 12], [T.por, 5], [T.si, 18], [T.este, 6], [T.funciona, 15], [T.pero, 9], [T.agregue, 15],
  [T.mejor, 13], [T.yBarra, 11], [T.deno, 7], [T.tanosoft, 17], [T.ruta, 22], [T.reto, 2], [T.proximo, 6], [T.sigue2, 4], [VOICE_END, 21],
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

// browser window
const Browser: React.FC<{ x: number; y: number; w: number; h: number; url: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, url, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 18, overflow: "hidden", boxShadow: `12px 12px 0 ${INK}`, ...style }}>
    <div style={{ height: 60, background: "#DDD", display: "flex", alignItems: "center", gap: 12, paddingLeft: 18 }}>
      {[RED, YEL, "#2FBF5B"].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}
      <div style={{ marginLeft: 14, flex: 1, marginRight: 20, height: 38, background: "#FFFFFF", borderRadius: 19, fontFamily: mono, fontSize: 24, color: "#555", display: "flex", alignItems: "center", paddingLeft: 18 }}>{url}</div>
    </div>
    <div style={{ position: "relative", height: h - 76 }}>{children}</div>
  </div>
);
const Spinner: React.FC<{ f: number; size: number }> = ({ f, size }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", border: `${size / 8}px solid #DDD`, borderTopColor: NODE, rotate: `${f * 14}deg` }} />
);

const Term: React.FC<{ x: number; y: number; w: number; h: number; title: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, title, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#0C0C10", border: `6px solid ${INK}`, borderRadius: 14, overflow: "hidden", boxShadow: `10px 10px 0 ${INK}`, ...style }}>
    <div style={{ height: 50, background: NODE, fontFamily: px, fontSize: 30, color: INK, display: "flex", alignItems: "center", paddingLeft: 18 }}>{title}</div>
    <div style={{ padding: "16px 20px", fontFamily: mono, fontSize: 36, color: "#EDEAF5", lineHeight: 1.4, whiteSpace: "pre", fontVariantLigatures: "none" }}>{children}</div>
  </div>
);
const typed = (f: number, at: number, text: string, speed = 2) => text.slice(0, Math.max(0, Math.floor((f - at) / speed)));

// syntax colours
const K = "#FF79C6";
const S = "#A5E36B";
const P = "#3CE0FF";
const N = "#BD93F9";
type Seg = [string, string?];
const Code: React.FC<{ f: number; x: number; y: number; w: number; file: string; lines: { at: number; segs: Seg[]; bg?: string }[]; size?: number }> = ({ f, x, y, w, file, lines, size = 34 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, boxShadow: `12px 12px 0 ${INK}`, padding: "18px 24px 22px", boxSizing: "border-box" }}>
    <div style={{ fontFamily: mono, fontSize: 24, color: "#8A8799", marginBottom: 10 }}>{file}</div>
    {lines.map((l, i) => (
      <div key={i} style={{ fontFamily: mono, fontSize: size, lineHeight: 1.5, whiteSpace: "pre", color: "#EDEAF5", fontVariantLigatures: "none", opacity: f >= l.at ? 1 : 0, translate: `${f >= l.at ? Math.max(0, 30 - (f - l.at) * 6) : 30}px 0`, background: l.bg ?? "transparent", borderRadius: 6 }}>
        {l.segs.map(([t, c], k) => <span key={k} style={{ color: c ?? "#EDEAF5" }}>{t}</span>)}
      </div>
    ))}
  </div>
);

// clay cashier
const Cashier: React.FC<{ x: number; y: number; color: string; f: number; busy?: boolean }> = ({ x, y, color, f, busy }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 200, height: 300 }}>
    <div style={{ position: "absolute", left: 50, top: 0, width: 100, height: 100, borderRadius: 50, background: "#F2C08F", border: `6px solid ${INK}`, boxShadow: "inset -10px -10px 0 rgba(0,0,0,0.15)" }}>
      <div style={{ position: "absolute", left: 26, top: 38, width: 10, height: 14, borderRadius: 5, background: INK }} />
      <div style={{ position: "absolute", left: 58, top: 38, width: 10, height: 14, borderRadius: 5, background: INK }} />
      <div style={{ position: "absolute", left: 32, top: 64, width: 30, height: busy ? 6 : 12, borderRadius: busy ? 3 : "0 0 15px 15px", background: INK }} />
    </div>
    <div style={{ position: "absolute", left: 20, top: 96, width: 160, height: 180, borderRadius: "60px 60px 20px 20px", background: color, border: `6px solid ${INK}`, boxShadow: "inset -14px -14px 0 rgba(0,0,0,0.18)", rotate: `${Math.sin(f / 8) * 2}deg` }} />
  </div>
);
const Person: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 70 * s, height: 140 * s }}>
    <div style={{ position: "absolute", left: 15 * s, top: 0, width: 40 * s, height: 40 * s, borderRadius: "50%", background: "#D9A06B", border: `4px solid ${INK}` }} />
    <div style={{ position: "absolute", left: 0, top: 36 * s, width: 70 * s, height: 100 * s, borderRadius: `${30 * s}px ${30 * s}px 10px 10px`, background: c, border: `4px solid ${INK}` }} />
  </div>
);
const PEOPLE = ["#FF8FB1", "#6BC5FF", "#FFB347", "#9B5CF6", "#7FD36B", "#FF6B6B", "#3CE0FF", "#F2D16B"];

type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // hook: what is Node.js?
    draw: (f) => (
      <>
        <Bg f={f} tone={NODE_D} />
        <Title f={f} at={0} top={190} size={110} text="¿QUÉ ES" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 370, textAlign: "center", fontFamily: clay, fontSize: 210, color: NODE, textShadow: `9px 9px 0 ${INK}`, scale: String(pop(f, 3, 12)), rotate: `${Math.sin(f / 8) * 2}deg` }}>Node.js</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: px, fontSize: 220, color: YEL, textShadow: `8px 8px 0 ${INK}`, scale: String(pop(f, 12)) }}>?</div>
        <Tanix f={f} x={540} y={1560} s={1.15} />
      </>
    ),
  },
  {
    from: T.lenguaje - 3, // language? program?
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#1C1830" }} />
        {[[T.lenguaje, "¿LENGUAJE?", "#FF79C6", -6], [T.programa, "¿PROGRAMA?", "#3CE0FF", 5], [T.programa + 12, "¿O QUÉ?", YEL, -3]].map(([at, t, c, r], i) => (
          <PopIn key={i} f={f} at={at as number} style={{ left: 120 + (i % 2) * 140, top: 250 + i * 300, rotate: `${r}deg` }}>
            <div style={{ padding: "30px 50px", background: c as string, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 96, color: INK }}>{t as string}</div>
          </PopIn>
        ))}
      </>
    ),
  },
  {
    from: T.netflix0 - 3, // why Netflix and PayPal use it
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${NFX} 50%, ${PPL} 50%)` }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 150, color: "#FFFFFF", letterSpacing: 6, textShadow: `7px 7px 0 ${INK}`, translate: `${(1 - pop(f, T.netflix0)) * -900}px 0` }}>Netflix</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1090, textAlign: "center", fontFamily: sans, fontWeight: 900, fontStyle: "italic", fontSize: 150, color: "#FFFFFF", textShadow: `7px 7px 0 ${INK}`, translate: `${(1 - pop(f, T.paypal0)) * 900}px 0` }}>PayPal</div>
        <PopIn f={f} at={T.paypal0 + 6} style={{ left: 290, top: 820 }}>
          <div style={{ padding: "16px 36px", background: NODE, border: `7px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 70, color: INK, rotate: "-4deg" }}>¿USAN NODE?</div>
        </PopIn>
      </>
    ),
  },
  {
    from: T.servidor0 - 3, // a server that loads forever
    draw: (f) => {
      const secs = Math.max(0, f - T.cargando0) * 9;
      const mm = String(Math.floor(secs / 60) % 100).padStart(2, "0");
      const ss = String(secs % 60).padStart(2, "0");
      return (
        <>
          <Bg f={f} tone="#3A0A10" />
          <Title f={f} at={T.servidor0} top={100} size={64} text="UN SERVIDOR DE 5 LÍNEAS" />
          <Browser x={90} y={260} w={900} h={700} url="localhost:3000">
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
              <Spinner f={f} size={200} />
              {f >= T.cargando0 ? <div style={{ fontFamily: mono, fontSize: 54, color: RED }}>cargando… {mm}:{ss}</div> : null}
            </div>
          </Browser>
          {f >= T.cargando0 + 20 ? <Title f={f} at={T.cargando0 + 20} top={1050} size={80} color={YEL} text="¿PARA SIEMPRE?" /> : null}
        </>
      );
    },
  },
  {
    from: T.final0 - 3, // gift teaser: the route, blurred
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${NODE_D} 0%, #0E1F0B 100%)` }} />
        <PixelFx fx={confetti} x={540} y={300} scale={8} at={T.final0} />
        <div style={{ position: "absolute", left: 150, top: 330, width: 780, height: 760, filter: "blur(10px)" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ position: "absolute", left: i % 2 ? 380 : 40, top: i * 150, width: 360, height: 110, background: [JS, NODE, RED, PAPER, "#3CE0FF"][i], border: `6px solid ${INK}`, borderRadius: 20 }} />
          ))}
        </div>
        <Title f={f} at={T.final0} top={110} size={72} color={YEL} text="🎁 RUTA EN 5 PASOS" />
        <Title f={f} at={T.ruta0} top={1200} size={84} text="AL FINAL" />
      </>
    ),
  },
  {
    from: T.barberia - 3, // the barbershop wants bookings
    draw: (f) => {
      const stripes = (f * 3) % 80;
      return (
        <>
          <AbsoluteFill style={{ background: "#F4E6D2" }} />
          <div style={{ position: "absolute", left: 60, top: 220, width: 90, height: 760, border: `8px solid ${INK}`, borderRadius: 45, overflow: "hidden", background: `repeating-linear-gradient(135deg, ${RED} ${stripes}px, ${RED} ${stripes + 20}px, #FFFFFF ${stripes + 20}px, #FFFFFF ${stripes + 40}px, #1F4FA8 ${stripes + 40}px, #1F4FA8 ${stripes + 60}px, #FFFFFF ${stripes + 60}px, #FFFFFF ${stripes + 80}px)` }} />
          <Title f={f} at={T.barberia} top={90} size={64} color={INK} text="BARBERÍA: RESERVAS" font={clay} />
          <PopIn f={f} at={T.celular} style={{ left: 360, top: 230 }}>
            <div style={{ width: 440, height: 820, background: "#111", border: `10px solid ${INK}`, borderRadius: 60, padding: 22, boxSizing: "border-box" }}>
              <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: 40, padding: 28, boxSizing: "border-box" }}>
                <div style={{ fontFamily: clay, fontSize: 50, color: INK }}>💈 Corte</div>
                {["9:00 am", "11:30 am", "3:00 pm", "5:30 pm"].map((h, i) => (
                  <div key={h} style={{ marginTop: 26, padding: "20px 0", textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 40, borderRadius: 18, border: `5px solid ${INK}`, background: i === 2 && f >= T.reservas ? NODE : "#F2F2F2", color: INK }}>{h}</div>
                ))}
                {f >= T.reservas ? <div style={{ marginTop: 26, fontFamily: sans, fontWeight: 800, fontSize: 34, color: RED, textAlign: "center" }}>¿Dónde se guarda? 🤔</div> : null}
              </div>
            </div>
          </PopIn>
          <Tanix f={f} x={900} y={1560} s={0.95} />
        </>
      );
    },
  },
  {
    from: T.js0 - 3, // JavaScript locked in the browser
    draw: (f) => {
      const bump = f >= T.salir ? Math.abs(Math.sin((f - T.salir) / 3)) * 60 : 0;
      return (
        <>
          <Bg f={f} tone="#3A3400" />
          <Browser x={70} y={240} w={640} h={640} url="mi-pagina.html">
            <div style={{ position: "absolute", left: 160 + bump, top: 160, width: 260, height: 260, background: JS, border: `8px solid ${INK}`, borderRadius: 24, display: "flex", alignItems: "flex-end", justifyContent: "flex-end", padding: 20, boxSizing: "border-box", fontFamily: sans, fontWeight: 900, fontSize: 110, color: INK, rotate: `${Math.sin(f / 5) * 6}deg` }}>JS</div>
            {f >= T.botones ? [0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 40 + i * 190, top: 460, padding: "12px 24px", background: ["#FF79C6", "#3CE0FF", NODE][i], border: `5px solid ${INK}`, borderRadius: 14, fontFamily: sans, fontWeight: 800, fontSize: 28, translate: `0 ${Math.sin(f / 4 + i) * 10}px` }}>botón</div>) : null}
          </Browser>
          {f >= T.servidor1 ? (
            <PopIn f={f} at={T.servidor1} style={{ left: 790, top: 340 }}>
              <div style={{ width: 230, height: 420, background: "#22242C", border: `7px solid ${INK}`, borderRadius: 14 }}>
                {[0, 1, 2, 3].map((i) => <div key={i} style={{ margin: "18px 20px", height: 70, background: "#30333D", border: `4px solid ${INK}`, borderRadius: 8, display: "flex", alignItems: "center", gap: 10, paddingLeft: 14 }}>{[0, 1].map((j) => <div key={j} style={{ width: 16, height: 16, borderRadius: 8, background: (Math.floor(f / 6) + i + j) % 3 ? "#2FBF5B" : "#114422" }} />)}</div>)}
              </div>
              <div style={{ fontFamily: px, fontSize: 40, color: "#FFFFFF", textAlign: "center", marginTop: 10 }}>SERVIDOR</div>
            </PopIn>
          ) : null}
          {f >= T.salir ? <div style={{ position: "absolute", left: 650, top: 500, fontSize: 120, scale: String(pop(f, T.salir)) }}>🚫</div> : null}
          <Title f={f} at={T.salir} top={1000} size={64} color={JS} text="¡JS ATRAPADO EN LA PÁGINA!" />
        </>
      );
    },
  },
  {
    from: T.solucion - 3, // the curiosity: a progress bar
    draw: (f) => {
      const pct = Math.round(interpolate(f, [T.barra0, T.creador], [0, 100], clamp));
      return (
        <>
          <AbsoluteFill style={{ background: "#101018" }} />
          <Title f={f} at={T.solucion} top={160} size={60} text="TODO EMPEZÓ CON..." />
          <div style={{ position: "absolute", left: 120, top: 520, width: 840, height: 130, border: `8px solid #FFFFFF`, borderRadius: 30, padding: 12, boxSizing: "border-box", opacity: vis(pop(f, T.barra0)) }}>
            <div style={{ width: `${pct}%`, height: "100%", background: `repeating-linear-gradient(45deg, ${NODE} 0 30px, #7FD36B 30px 60px)`, backgroundPosition: `${f * 4}px 0`, borderRadius: 16 }} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 680, textAlign: "center", fontFamily: mono, fontSize: 90, color: "#FFFFFF", opacity: vis(pop(f, T.barra0)) }}>{pct}%</div>
          {f >= T.creador ? (
            <PopIn f={f} at={T.creador} style={{ left: 380, top: 860 }}>
              <div style={{ width: 320, height: 320, borderRadius: "50%", background: "#2A2A38", border: `8px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 200, color: YEL }}>?</div>
            </PopIn>
          ) : null}
          {f >= T.arrepentia ? <Title f={f} at={T.arrepentia} top={1220} size={66} color={RED} text="«ME ARREPIENTO» 😬" /> : null}
          {f >= T.final1 ? <Title f={f} at={T.final1} top={1340} size={52} color={YEL} text="LA HISTORIA: AL FINAL" /> : null}
        </>
      );
    },
  },
  {
    from: T.primero - 3, // Node is NOT a language
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A0A10" />
        <Title f={f} at={T.primero} top={140} size={70} text="¿NODE ES UN LENGUAJE?" />
        {f >= T.noEs ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", scale: String(pop(f, T.noEs, 8)) }}>
            <span style={{ display: "inline-block", padding: "20px 80px", background: RED, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, fontFamily: px, fontSize: 220, color: "#FFFFFF", rotate: "-6deg" }}>NO</span>
          </div>
        ) : null}
        {f >= T.js1 ? (
          <PopIn f={f} at={T.js1} style={{ left: 330, top: 820 }}>
            <div style={{ width: 420, padding: "26px 0", background: JS, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 70, color: INK }}>JavaScript</div>
            <div style={{ fontFamily: px, fontSize: 44, color: "#FFFFFF", textAlign: "center", marginTop: 20 }}>= EL LENGUAJE</div>
          </PopIn>
        ) : null}
      </>
    ),
  },
  {
    from: T.motor - 3, // Node = the engine that takes JS out of the browser
    draw: (f) => {
      const out = interpolate(f, [T.navegador1, T.navegador1 + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      const v8 = f >= T.v8 - 3;
      return v8 ? (
        <>
          <AbsoluteFill style={{ background: "#1B1B22" }} />
          <div style={{ position: "absolute", left: 240, top: 380, width: 600, height: 440, background: "#4A4E58", border: `10px solid ${INK}`, borderRadius: 30, boxShadow: `14px 14px 0 ${INK}`, scale: String(pop(f, T.v8)) }}>
            {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 50 + i * 130, top: -90 + Math.abs(Math.sin(f / 2 + i)) * 50, width: 90, height: 130, background: "#B8BCC6", border: `7px solid ${INK}`, borderRadius: 12 }} />)}
            <div style={{ position: "absolute", left: 0, right: 0, top: 110, textAlign: "center", fontFamily: px, fontSize: 200, color: NODE, textShadow: `8px 8px 0 ${INK}` }}>V8</div>
          </div>
          <Title f={f} at={T.chrome} top={1000} size={60} text="EL MOTOR DE CHROME" />
          <Title f={f} at={T.v8 + 6} top={160} size={70} color={NODE} text="POR DENTRO:" />
        </>
      ) : (
        <>
          <Bg f={f} tone={NODE_D} />
          <Title f={f} at={T.motor} top={110} size={68} color={NODE} text="NODE = EL MOTOR" />
          <Browser x={60} y={300} w={460} h={460} url="navegador" />
          <div style={{ position: "absolute", left: 640, top: 340, width: 380, height: 380, background: "#22242C", border: `8px solid ${INK}`, borderRadius: 20, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 20, boxSizing: "border-box", fontFamily: px, fontSize: 40, color: NODE }}>TU PC / SERVIDOR</div>
          <div style={{ position: "absolute", left: interpolate(out, [0, 1], [180, 740]), top: interpolate(out, [0, 0.5, 1], [470, 300, 430]), width: 180, height: 180, background: JS, border: `7px solid ${INK}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 80, color: INK, rotate: `${out * 360}deg` }}>JS</div>
          {out > 0.98 ? <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: px, fontSize: 80, color: JS, textShadow: `6px 6px 0 ${INK}`, scale: String(pop(f, T.navegador1 + 20)) }}>¡LIBRE! 🎉</div> : null}
        </>
      );
    },
  },
  {
    from: T.mira - 3, // clay bakery: blocking vs non-blocking cashier
    draw: (f) => {
      const second = f >= T.segunda - 3;
      const grow = Math.floor(interpolate(f, [T.fila, T.fila + 40], [3, 8], clamp));
      const moving = second ? ((f - T.segunda) / 14) % 1 : 0;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFE3C2 0%, #E8B98A 75%, #B98258 75%)" }} />
          <Title f={f} at={second ? T.segunda : T.mira} top={90} size={64} color={INK} text={second ? "CAJERA 2: NODE" : "CAJERA 1: ESPERA"} font={clay} />
          {/* oven */}
          <div style={{ position: "absolute", left: 640, top: 280, width: 360, height: 360, background: "#8E8E96", border: `8px solid ${INK}`, borderRadius: 30, boxShadow: "inset -18px -18px 0 rgba(0,0,0,0.2)" }}>
            <div style={{ position: "absolute", left: 40, top: 60, width: 264, height: 200, background: `rgba(255,${120 + Math.sin(f / 4) * 40},0,0.9)`, border: `7px solid ${INK}`, borderRadius: 20 }} />
            {second && f >= T.pan ? <div style={{ position: "absolute", left: 110, top: 80, fontSize: 130, scale: String(pop(f, T.pan)) }}>🍞</div> : null}
          </div>
          <Cashier x={second ? 380 : (f >= T.horno ? 560 : 380)} y={460} color={second ? NODE : "#E05A8A"} f={f} busy={!second} />
          {!second && f >= T.horno ? <div style={{ position: "absolute", left: 590, top: 380, fontFamily: px, fontSize: 60, color: INK }}>⏳</div> : null}
          {/* queue */}
          {Array.from({ length: second ? 6 : grow }, (_, i) => <Person key={i} x={260 - i * 110 + (second ? moving * 110 : 0)} y={960 - (i % 2) * 20} c={PEOPLE[i % 8]} s={1.2} />)}
          {second && f >= T.ficha ? Array.from({ length: 4 }, (_, i) => <div key={i} style={{ position: "absolute", left: 250 - i * 110 + moving * 110, top: 900, fontSize: 60 }}>🎟️</div>) : null}
          {second && f >= T.llama ? <div style={{ position: "absolute", left: 420, top: 300, fontSize: 130, rotate: `${Math.sin(f) * 20}deg` }}>🔔</div> : null}
          {!second && f >= T.fila ? <Title f={f} at={T.fila} top={1240} size={70} color={RED} text="LA FILA CRECE 😩" /> : null}
          {second && f >= T.sola ? <Title f={f} at={T.sola} top={1240} size={64} color={NODE_D} text="1 CAJERA · LA FILA NO PARA" font={clay} /> : null}
        </>
      );
    },
  },
  {
    from: T.por - 3, // where it shines
    draw: (f) => {
      const pp = f >= T.paypal1 - 3;
      return pp ? (
        <>
          <AbsoluteFill style={{ background: "#EAF1FB" }} />
          <Title f={f} at={T.paypal1} top={100} size={74} color={PPL} text="LA PRUEBA DE PAYPAL" font={clay} />
          {[["Java", 100, "#8A8A96"], ["Node", 65, NODE]].map(([n, v, c], i) => {
            const grow = interpolate(f, [T.misma + i * 10, T.misma + i * 10 + 24], [0, v as number], clamp);
            return (
              <div key={n as string} style={{ position: "absolute", left: 140, top: 340 + i * 280 }}>
                <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 56, color: INK }}>{n as string}</div>
                <div style={{ marginTop: 10, width: grow * 8, height: 120, background: c as string, border: `7px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}` }} />
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 140, top: 900, fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#444" }}>⏱️ tiempo de respuesta</div>
          {f >= T.treinta ? (
            <PopIn f={f} at={T.treinta} style={{ left: 560, top: 980 }}>
              <div style={{ padding: "20px 40px", background: NODE, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 110, color: INK, rotate: "-5deg" }}>-35%</div>
            </PopIn>
          ) : null}
        </>
      ) : (
        <>
          <Bg f={f} tone={NODE_D} />
          <Title f={f} at={T.por} top={110} size={60} text="MUCHA GENTE AL TIEMPO" />
          {[[T.chats, "💬", "chats"], [T.juegos, "🎮", "juegos"], [T.tiendas, "🛒", "tiendas"], [T.netflix1, "🎬", "Netflix"]].map(([at, e, t], i) => (
            <PopIn key={i} f={f} at={at as number} style={{ left: 90 + (i % 2) * 470, top: 300 + Math.floor(i / 2) * 470 }}>
              <div style={{ width: 430, height: 420, background: i === 3 ? NFX : PAPER, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, borderRadius: 26, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div style={{ fontSize: 170 }}>{e as string}</div>
                <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 60, color: i === 3 ? "#FFFFFF" : INK }}>{t as string}</div>
              </div>
            </PopIn>
          ))}
        </>
      );
    },
  },
  {
    from: T.si - 3, // follow + reminder
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <div style={{ position: "absolute", left: 540, top: 460, translate: "-50% -50%", scale: String(pop(f, T.si, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 22, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}><TanoMark size={220} /></div>
        </div>
        <PopIn f={f} at={T.sigue} style={{ left: 290, top: 720 }}>
          <div style={{ width: 500, padding: "26px 0", textAlign: "center", background: f >= T.sigue + 12 ? "#2FBF5B" : RED, border: `8px solid ${INK}`, borderRadius: 24, boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 70, color: "#FFFFFF" }}>{f >= T.sigue + 12 ? "SIGUIENDO ✔" : "SEGUIR"}</div>
        </PopIn>
        {f >= T.sigue + 6 && f < T.sigue + 20 ? <div style={{ position: "absolute", left: 640, top: 790, fontSize: 110 }}>👆</div> : null}
        <Title f={f} at={T.recuerda} top={1000} size={58} color={YEL} text="🎁 RUTA EN 5 PASOS: AL FINAL" />
      </>
    ),
  },
  {
    from: T.este - 3, // the real server
    draw: (f) => {
      const run = f >= T.terminal - 3;
      return run ? (
        <>
          <Bg f={f} tone={NODE_D} />
          <Term x={60} y={200} w={960} h={300} title="TERMINAL">
            {"$ " + typed(f, T.nodeCmd, "node server.js", 1)}{f >= T.localhost ? "\n_" : ""}
          </Term>
          {f >= T.localhost ? (
            <Browser x={90} y={580} w={900} h={560} url={typed(f, T.localhost, "localhost:3000", 1)} style={{ scale: String(pop(f, T.localhost)) }}>
              {f >= T.funciona - 6 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 70, color: INK }}>¡Hola desde Node! 👋</div> : <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><Spinner f={f} size={120} /></div>}
            </Browser>
          ) : null}
          {f >= T.funciona ? <PixelFx fx={confetti} x={540} y={700} scale={7} at={T.funciona} /> : null}
          <Tanix f={f} x={900} y={1570} s={0.95} />
        </>
      ) : (
        <>
          <AbsoluteFill style={{ background: "#0F0E16" }} />
          <Title f={f} at={T.este} top={110} size={64} color={NODE} text="MI SERVIDOR REAL" />
          <Code f={f} x={40} y={300} w={1000} file="server.js" lines={[
            { at: T.http, segs: [["const ", K], ["http", P], [" = "], ["require", P], ["("], ['"node:http"', S], [");"]] },
            { at: T.creo, segs: [["http", P], ["."], ["createServer", P], ["((req, res) => {"]] },
            { at: T.resEnd, segs: [["  res", P], ["."], ["end", P], ["("], ['"¡Hola desde Node!"', S], [");"]], bg: f >= T.resEnd && f < T.escuchar ? "rgba(95,160,78,0.35)" : undefined },
            { at: T.escuchar, segs: [["})."], ["listen", P], ["("], ["3000", N], [");"]] },
          ]} />
          {f >= T.tresmil ? <PopIn f={f} at={T.tresmil} style={{ left: 300, top: 760 }}><div style={{ padding: "16px 40px", background: YEL, border: `7px solid ${INK}`, fontFamily: px, fontSize: 64, rotate: "-4deg" }}>PUERTO 3000</div></PopIn> : null}
          <Tanix f={f} x={540} y={1560} s={1.0} />
        </>
      );
    },
  },
  {
    from: T.pero - 3, // the error: no res.end, it loads forever
    draw: (f) => {
      const fixed = f >= T.agregue + 10;
      const code = f >= T.olvido - 3;
      return code ? (
        <>
          <AbsoluteFill style={{ background: fixed ? "#0F1A0C" : "#1A0C0F" }} />
          <Code f={f} x={40} y={260} w={1000} file="server.js (primera versión)" lines={[
            { at: 0, segs: [["http", P], ["."], ["createServer", P], ["((req, res) => {"]] },
            fixed ? { at: 0, segs: [["  res", P], ["."], ["end", P], ["("], ['"¡Hola!"', S], [");"]], bg: "rgba(95,160,78,0.4)" } : { at: 0, segs: [["  // ¿y res.end? 🤷", "#FF6B6B"]], bg: "rgba(232,38,43,0.3)" },
            { at: 0, segs: [["})."], ["listen", P], ["("], ["3000", N], [");"]] },
          ]} />
          {!fixed && f >= T.recibia ? (
            <div style={{ position: "absolute", left: 80, top: 760, width: 920, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontSize: 120 }}>🌐</div>
              <div style={{ flex: 1, margin: "0 30px", height: 12, background: "repeating-linear-gradient(90deg, #FFFFFF 0 30px, transparent 30px 50px)", backgroundPosition: `${f * 6}px 0` }} />
              <div style={{ fontSize: 120 }}>🖥️</div>
            </div>
          ) : null}
          {!fixed && f >= T.termine ? <Title f={f} at={T.termine} top={980} size={62} color={RED} text="NUNCA DIJO «YA TERMINÉ»" /> : null}
          {fixed ? (
            <PopIn f={f} at={T.agregue + 10} style={{ left: 180, top: 760 }}>
              <div style={{ width: 720, padding: "30px 0", textAlign: "center", background: PAPER, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, fontFamily: sans, fontWeight: 900, fontSize: 56, color: INK }}>💈 Reserva 3:00 pm ✔</div>
            </PopIn>
          ) : null}
          {fixed ? <PixelFx fx={confetti} x={540} y={600} scale={7} at={T.agregue + 10} /> : null}
          <Tanix f={f} x={540} y={1570} s={1.0} />
        </>
      ) : (
        <>
          <Bg f={f} tone="#3A0A10" />
          <Browser x={90} y={220} w={900} h={760} url="localhost:3000">
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 40 }}>
              <Spinner f={f} size={240} />
              <div style={{ fontFamily: mono, fontSize: 48, color: "#777" }}>esperando respuesta{".".repeat(1 + (Math.floor(f / 8) % 3))}</div>
            </div>
          </Browser>
          {f >= T.siempre ? <div style={{ position: "absolute", left: 0, right: 0, top: 1040, textAlign: "center", fontSize: 130, scale: String(pop(f, T.siempre)) }}>💀⏳</div> : null}
          {f >= T.porque ? <Title f={f} at={T.porque} top={1220} size={80} color={YEL} text="¿POR QUÉ?" /> : null}
        </>
      );
    },
  },
  {
    from: T.mejor - 3, // npm: a warehouse of packages
    draw: (f) => {
      const n = Math.floor(interpolate(f, [T.npm, T.millones + 10], [0, 4000000], { ...clamp, easing: Easing.out(Easing.cubic) }));
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #3B2A1A 0%, #1C140C 100%)" }} />
          {Array.from({ length: 4 }, (_, r) => (
            <div key={r} style={{ position: "absolute", left: 40, right: 40, top: 300 + r * 200, height: 16, background: "#8A6A44", border: `4px solid ${INK}` }}>
              {Array.from({ length: 8 }, (_, c) => <div key={c} style={{ position: "absolute", left: 10 + c * 122, top: -104, width: 104, height: 100, background: (r + c) % 3 ? "#C8955A" : "#D9A86B", border: `5px solid ${INK}`, fontSize: 50, display: "flex", alignItems: "center", justifyContent: "center", opacity: vis(pop(f, T.npm + (r * 8 + c))), scale: String(pop(f, T.npm + (r * 8 + c))) }}>📦</div>)}
            </div>
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, top: 80, textAlign: "center", fontFamily: mono, fontSize: 110, color: RED, textShadow: `6px 6px 0 ${INK}`, scale: String(pop(f, T.npm)) }}>npm</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1100, textAlign: "center", fontFamily: px, fontSize: 90, color: "#FFFFFF", textShadow: `6px 6px 0 ${INK}`, opacity: vis(pop(f, T.npm)) }}>+{n.toLocaleString("es-CO")}</div>
          {f >= T.correos ? <PopIn f={f} at={T.correos} style={{ left: 80, top: 1240 }}><div style={{ padding: "14px 30px", background: PAPER, border: `6px solid ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 44 }}>📧 correos</div></PopIn> : null}
          {f >= T.base ? <PopIn f={f} at={T.base} style={{ left: 520, top: 1240 }}><div style={{ padding: "14px 30px", background: PAPER, border: `6px solid ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 44 }}>🗄️ base de datos</div></PopIn> : null}
          {f >= T.comando ? <Term x={140} y={1360} w={800} h={170} title="UN COMANDO" style={{ scale: String(pop(f, T.comando)) }}>{"$ " + typed(f, T.comando, "npm install ...", 1)}</Term> : null}
        </>
      );
    },
  },
  {
    from: T.yBarra - 3, // the progress bar story
    draw: (f) => {
      if (f >= T.deno - 3) {
        // N O D E → D E N O
        const k = interpolate(f, [T.letras, T.letras + 24], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
        const from = [0, 1, 2, 3]; // N O D E
        const to = [2, 3, 0, 1]; // positions in D E N O
        return (
          <>
            <AbsoluteFill style={{ background: "#0E1F0B" }} />
            <Title f={f} at={T.deno} top={180} size={70} text="2018: NACE OTRO MOTOR" />
            {"NODE".split("").map((ch, i) => {
              const x = interpolate(k, [0, 1], [from[i], to[i]]) * 220 + 110;
              const y = 700 + Math.sin(k * Math.PI) * (i % 2 ? -160 : 160);
              return <div key={i} style={{ position: "absolute", left: x, top: y, width: 200, height: 220, background: k > 0.5 ? "#FFFFFF" : NODE, border: `8px solid ${INK}`, borderRadius: 24, boxShadow: `10px 10px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 150, color: INK }}>{ch}</div>;
            })}
            {f >= T.revueltas ? <Title f={f} at={T.revueltas} top={1060} size={80} color={YEL} text="NODE → DENO 🔀" /> : null}
          </>
        );
      }
      if (f >= T.dosmil - 3) {
        const y18 = f >= T.nueve - 3;
        return (
          <>
            <AbsoluteFill style={{ background: "#14121C" }} />
            <div style={{ position: "absolute", left: 90, top: 300, width: 900, height: 560, background: "#000", border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
              <div style={{ fontFamily: clay, fontSize: y18 ? 64 : 140, color: y18 ? RED : NODE, textAlign: "center", padding: 30 }}>{y18 ? "Lo que lamento de Node.js" : "Node.js"}</div>
            </div>
            {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: 60 + i * 170, top: 980 + (i % 2) * 40, width: 110, height: 110, borderRadius: 55, background: "#2A2A38", border: `5px solid ${INK}` }} />)}
            <Title f={f} at={y18 ? T.nueve : T.dosmil} top={120} size={72} color={YEL} text={y18 ? "2018 · LA CHARLA" : "2009 · JSCONF BERLÍN"} />
          </>
        );
      }
      const pct = Math.round(interpolate(f, [T.flickr, T.trabarse], [0, 100], clamp));
      return (
        <>
          <AbsoluteFill style={{ background: "#F4F4F8" }} />
          <Title f={f} at={T.yBarra} top={100} size={60} color={INK} text="¿Y LA BARRA DE CARGA?" font={clay} />
          {f >= T.ryan ? <PopIn f={f} at={T.ryan} style={{ left: 330, top: 220 }}><div style={{ padding: "10px 40px", background: NODE, border: `6px solid ${INK}`, fontFamily: sans, fontWeight: 900, fontSize: 56, color: "#FFFFFF" }}>Ryan Dahl</div></PopIn> : null}
          <Browser x={90} y={370} w={900} h={700} url="flickr.com" style={{ opacity: vis(pop(f, T.flickr)), scale: String(pop(f, T.flickr)) }}>
            <div style={{ position: "absolute", left: 40, top: 30, display: "flex", gap: 10 }}>
              <div style={{ width: 44, height: 44, borderRadius: 22, background: "#0063DC" }} />
              <div style={{ width: 44, height: 44, borderRadius: 22, background: "#FF0084" }} />
            </div>
            <div style={{ position: "absolute", left: 270, top: 90, fontSize: 220 }}>🖼️</div>
            <div style={{ position: "absolute", left: 60, right: 60, top: 400, height: 60, border: `6px solid ${INK}`, borderRadius: 30, overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: "#0063DC" }} />
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 490, textAlign: "center", fontFamily: mono, fontSize: 50 }}>subiendo foto… {pct}%</div>
          </Browser>
          <Tanix f={f} x={900} y={1570} s={0.95} />
        </>
      );
    },
  },
  {
    from: T.tanosoft - 3, // sale
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={sunburst} x={540} y={520} scale={9} at={T.tanosoft} opts={{ palette: ["#3a0c18", WINE, "#a8344f", "#ffb3cf", YEL, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% -50%", scale: String(pop(f, T.tanosoft, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}><TanoMark size={240} /></div>
        </div>
        {f >= T.clientes ? Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 40 + i * 145, top: 900, opacity: vis(pop(f, T.clientes + i * 3)), scale: String(pop(f, T.clientes + i * 3)) }}>
            <Person x={0} y={0} c={PEOPLE[i]} s={1.3} />
            <div style={{ position: "absolute", left: 20, top: -70, fontSize: 60 }}>✅</div>
          </div>
        )) : null}
        <Title f={f} at={T.medida} top={1150} size={58} color={YEL} text="SOFTWARE A LA MEDIDA DE LO QUE VENDES" />
      </>
    ),
  },
  {
    from: T.ruta - 3, // gift: the 5-step route (screenshot)
    draw: (f) => {
      const steps: [number, string, string][] = [[T.p1, "JavaScript básico", JS], [T.p2, "Node + terminal", NODE], [T.p3, "npm", "#FF6B6B"], [T.p4, "Express (rutas)", PAPER], [T.p5, "Base de datos", "#3CE0FF"]];
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #A8D98A 0%, #6FAF57 100%)" }} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path d="M 540 1460 C 150 1350, 150 1150, 540 1060 S 930 780, 540 680 S 150 420, 540 300" fill="none" stroke="#E9D6A8" strokeWidth={70} strokeLinecap="round" />
            <path d="M 540 1460 C 150 1350, 150 1150, 540 1060 S 930 780, 540 680 S 150 420, 540 300" fill="none" stroke={INK} strokeWidth={6} strokeDasharray="30 30" />
          </svg>
          <Title f={f} at={T.ruta} top={80} size={72} color={INK} text="🎁 RUTA PARA APRENDER NODE" font={clay} />
          {steps.map(([at, t, c], i) => (
            <PopIn key={i} f={f} at={at} style={{ left: [300, 120, 470, 120, 300][i], top: [1340, 1100, 860, 620, 380][i] }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "18px 30px", background: c, border: `7px solid ${INK}`, borderRadius: 24, boxShadow: `10px 10px 0 ${INK}` }}>
                <span style={{ fontFamily: px, fontSize: 70, color: INK }}>{i + 1}</span>
                <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 52, color: INK, whiteSpace: "nowrap" }}>{t}</span>
              </div>
            </PopIn>
          ))}
          {f >= T.captura ? <div style={{ position: "absolute", right: 60, top: 200, fontSize: 100, scale: String(pop(f, T.captura)) }}>📸</div> : null}
        </>
      );
    },
  },
  {
    from: T.reto - 3, // challenge: A, C, B
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#1C1830" }} />
        <Title f={f} at={T.reto} top={100} size={80} color={YEL} text="TU RETO" />
        <Code f={f} x={60} y={280} w={960} file="reto.js" size={38} lines={[
          { at: T.impA, segs: [["console", P], ["."], ["log", P], ["("], ['"A"', S], [");"]] },
          { at: T.letraB, segs: [["setTimeout", P], ["(() => "], ["console", P], ["."], ["log", P], ["("], ['"B"', S], ["), "], ["0", N], [");"]] },
          { at: T.letraC, segs: [["console", P], ["."], ["log", P], ["("], ['"C"', S], [");"]] },
        ]} />
        {f >= T.orden ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 40 }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ width: 200, height: 220, background: PAPER, border: `8px solid ${INK}`, borderRadius: 24, boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 150, color: INK, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.orden + i * 5)) }}>?</div>)}
          </div>
        ) : null}
        {f >= T.comentarios ? <Title f={f} at={T.comentarios} top={1080} size={60} text="RESPONDE EN COMENTARIOS 👇" /> : null}
        <Tanix f={f} x={540} y={1570} s={1.0} />
      </>
    ),
  },
  {
    from: T.proximo - 3, // next: Express
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A2A38" />
        <Title f={f} at={T.proximo} top={130} size={64} text="PRÓXIMO VIDEO" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", fontFamily: clay, fontSize: 190, color: "#FFFFFF", textShadow: `8px 8px 0 ${INK}`, translate: `${(1 - pop(f, T.express, 14)) * 1100}px 0` }}>Express</div>
        {f >= T.express ? Array.from({ length: 5 }, (_, i) => <div key={i} style={{ position: "absolute", left: 60 - ((f - T.express) * 30 + i * 120) % 1200 + 1100, top: 700 + i * 24, width: 160, height: 10, background: NODE, borderRadius: 5 }} />) : null}
        {f >= T.menos ? <Title f={f} at={T.menos} top={880} size={60} color={NODE} text="MENOS CÓDIGO, MISMO SERVIDOR" /> : null}
        <Tanix f={f} x={540} y={1570} s={1.1} />
      </>
    ),
  },
  {
    from: VOICE_END,
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A1220" />
        <PixelFx fx={sunburst} x={540} y={660} scale={9} at={VOICE_END} opts={{ palette: ["#3a0c18", WINE, "#a8344f", "#ffb3cf", YEL, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 660, translate: "-50% -50%", scale: String(pop(f, VOICE_END, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}><TanoMark size={260} /></div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={66} text="¿A, B, C... EN QUÉ ORDEN?" />
        <Title f={f} at={VOICE_END + 16} top={960} size={60} color={YEL} text="TE LEO EN COMENTARIOS" />
        <PixelFx fx={confetti} x={540} y={800} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1580} s={1.1} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: a green ring (the event loop) closes over the screen and opens again
const RingCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -6 || t > 6) return null;
  const R = 1200;
  const inner = t < 0 ? interpolate(t, [-6, 0], [R, 0]) : interpolate(t, [0, 6], [0, R]);
  const ang = t * 30;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, transparent ${inner}px, ${NODE} ${inner + 1}px, ${NODE} ${inner + 60}px, ${NODE_D} ${inner + 61}px)` }} />
      {inner < 900 ? <div style={{ position: "absolute", left: 540, top: 960, width: 0, height: 0, rotate: `${ang}deg` }}><div style={{ position: "absolute", left: -20, top: -inner - 50, width: 40, height: 40, borderRadius: 20, background: JS, border: `5px solid ${INK}` }} /></div> : null}
    </AbsoluteFill>
  );
};

export const NodeVideo: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <RingCut key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-node/voz.wav")} />
      <Audio src={staticFile("music/tech.mp3")} volume={(fr) => interpolate(fr, [0, 20, NODE_TOTAL - 50, NODE_TOTAL], [0, 0.06, 0.06, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 4} src="whoosh_1.wav" volume={0.13} />)}
      <Sfx at={T.lenguaje} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.programa} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.salir} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.noEs} src="impact_1.wav" volume={0.35} />
      <Sfx at={T.navegador1} src="swipe_1.wav" volume={0.35} />
      <Sfx at={T.llama} src="notify_2.wav" volume={0.35} />
      <Sfx at={T.treinta} src="pop_3.wav" volume={0.35} />
      <Sfx at={T.sigue} src="click_1.wav" volume={0.45} />
      <Sfx at={T.http} src="typing_1.wav" volume={0.25} />
      <Sfx at={T.nodeCmd} src="typing_1.wav" volume={0.25} />
      <Sfx at={T.funciona} src="riser_2.wav" volume={0.25} />
      <Sfx at={T.siempre} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.agregue + 10} src="notify_1.wav" volume={0.35} />
      <Sfx at={T.letras} src="swipe_1.wav" volume={0.35} />
      <Sfx at={T.revueltas} src="pop_2.wav" volume={0.35} />
    </AbsoluteFill>
  );
};

export const MiniNode: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, ${NODE} 0%, ${NODE_D} 55%, #0E1F0B 100%)` }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: px, fontSize: 110, color: "#FFFFFF", textShadow: `7px 7px 0 ${INK}` }}>¿QUÉ ES</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 320, textAlign: "center", fontFamily: clay, fontSize: 230, color: "#FFFFFF", textShadow: `10px 10px 0 ${INK}` }}>Node.js?</div>
    <div style={{ position: "absolute", left: 140, top: 680, width: 800, padding: "26px 0", textAlign: "center", background: JS, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, rotate: "-3deg", fontFamily: px, fontSize: 64, color: INK }}>¿UN LENGUAJE? 🤔</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 940, textAlign: "center", fontFamily: px, fontSize: 60, color: YEL, textShadow: `6px 6px 0 ${INK}` }}>EXPLICADO CON PAN 🍞</div>
    <Img src={staticFile("tanix/v2/pose-11.png")} style={{ position: "absolute", left: 540, bottom: 140, translate: "-50% 0", scale: "1.5", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
