// TanoSoft: ¿Qué es Express? (user's request, 2026-12-15; follows the Node video's barbershop).
// TANIX method: the barbershop asks for more, the pure-Node server becomes an if-monster → Express sits on top of Node →
// clay building (one doorman vs signed doors = routes) → before/after code → middleware = the guard who opens the package →
// real error: no express.json, req.body is undefined → TJ Holowaychuk's farewell to Node (2014, Go) → sale → template → challenge.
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
import boca from "../../boca-tanosoft-express.json";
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
const AMB = "#FFB000"; // accent
const PAPER = "#F7F3EA";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const EXPRESS_TOTAL = VOICE_END + END_HOLD;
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
  aprenden: cue("aprenden"), cambia: cue("cambia"), barberia0: cue("barbería"), antes0: cue("antes"), final0: cue("final"), plantilla0: cue("plantilla"),
  feliz: cue("feliz"), pedir: cue("pedir"), turnos0: cue("turnos"), reservar0: cue("reservar"), cancelar: cue("cancelar"), barberos: cue("barberos"), monstruo: cue("monstruo"), si1: cue("si,"), revisando: cue("revisando"),
  creador0: cue("creador"), carta0: cue("carta"), final1: cue("final"),
  reemplaza: cue("reemplaza"), encima: cue("encima"), atajos: cue("atajos"), rutas0: cue("rutas"), leer: cue("leer"), responder: cue("responder"), descarga: cue("descarga"), millones: cue("millones"),
  imagina: cue("Imagina"), sin: cue("Sin"), portero: cue("portero"), mano: cue("mano"), con1: cue("Con"), letreros: cue("letreros"), puertaUno: cue("uno"), puertaDos: cue("dos"), cadaQuien: cue("Cada"), llaman: cue("llaman"),
  miraAD: cue("Mira"), puro: cue("puro"), monton: cue("montón"), con2: cue("Con"), get: cue("app.get"), post: cue("app.post"), frase: cue("frase"),
  si: cue("Si"), sigue: cue("sigue"), plantilla1: cue("plantilla"),
  entre: cue("Entre"), guardia: cue("guardia"), middleware: cue("middleware"), revisa: cue("Revisa"), famoso: cue("famoso"), json: cue("express.json"), paquete: cue("paquete"),
  aqui: cue("aquí"), probe: cue("Probé"), respondio: cue("respondió"), undefined: cue("undefined"), mando: cue("mandó"), olvido: cue("olvidó"), use: cue("app.use"), arriba: cue("arriba"), entro: cue("entró"), confirmada: cue("confirmada"),
  yCreador: cue("¿Y"), tj: cue("TJ"), lanzo: cue("Lanzó"), catorce: cue("catorce"), adios: cue("Adiós"), disfrutaba: cue("disfrutaba"), go: cue("Go"), siguio: cue("siguió"), comunidad: cue("comunidad"),
  tanosoft: cue("TanoSoft"), claras: cue("claras"), idea: cue("idea"),
  aquiP: cue("Aquí"), pides: cue("pides"), creas: cue("creas"), pones: cue("pones"), dosRutas: cue("rutas"), escuchas: cue("escuchas"), guardala: cue("Guárdala"),
  reto: cue("Tu"), debajo: cue("debajo"), funciona: cue("funciona"), abajo: cue("abajo"),
  ojo: cue("ojo"), reinicio: cue("reinicio"), borran: cue("borran"), memoria: cue("memoria"), proximo: cue("próximo"), base: cue("base"), sigue2: cue("Sigue"),
};

const POSES: [number, number][] = [
  [0, 11], [T.aprenden, 12], [T.antes0, 5], [T.final0, 22], [T.feliz, 13], [T.monstruo, 9], [T.creador0, 11],
  [T.reemplaza, 6], [T.imagina, 12], [T.miraAD, 5], [T.si, 18], [T.entre, 6], [T.aqui, 9], [T.use, 12], [T.entro, 15],
  [T.yCreador, 11], [T.adios, 7], [T.tanosoft, 17], [T.aquiP, 22], [T.reto, 2], [T.ojo, 9], [T.proximo, 6], [T.sigue2, 4], [VOICE_END, 21],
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


// clay building with doors
const Building: React.FC<{ f: number; signs: boolean }> = ({ f, signs }) => (
  <div style={{ position: "absolute", left: 120, top: 300, width: 840, height: 760 }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 840, height: 760, background: "#E9A86B", border: `10px solid ${INK}`, borderRadius: 40, boxShadow: "inset -24px -24px 0 rgba(0,0,0,0.15), inset 16px 16px 0 rgba(255,255,255,0.2)" }} />
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ position: "absolute", left: 70 + i * 260, top: 360, width: 180, height: 400, background: ["#7B4A2A", "#5A6FB0", "#4E8A4A"][i], border: `8px solid ${INK}`, borderRadius: "90px 90px 0 0" }}>
        <div style={{ position: "absolute", right: 24, top: 200, width: 22, height: 22, borderRadius: 11, background: YEL, border: `4px solid ${INK}` }} />
        {signs ? (
          <div style={{ position: "absolute", left: -30, top: -150, width: 240, padding: "14px 0", textAlign: "center", background: PAPER, border: `6px solid ${INK}`, borderRadius: 14, fontFamily: mono, fontSize: 30, color: INK, scale: String(pop(f, T.letreros + i * 6)), boxShadow: `6px 6px 0 ${INK}` }}>{["/turnos", "/reservas", "/barberos"][i]}</div>
        ) : null}
      </div>
    ))}
  </div>
);
const Visitor: React.FC<{ x: number; y: number; c: string; s?: number }> = ({ x, y, c, s = 1 }) => <Person x={x} y={y} c={c} s={s} />;

const NodeIfs = [
  'if (req.url === "/turnos"', '  && req.method === "GET") {', '  ...', '} else if (req.url === "/reservas"', '  && req.method === "POST") {', '  let datos = "";', '  req.on("data", (p) => datos += p);', '  req.on("end", () => { ... });', '} else if (req.url === "/cancelar") {', '  ...', '} else if (req.url === "/barberos") {', '  ...', '} else { res.statusCode = 404; }',
];

type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // hook: what is Express?
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#0E0E12" }} />
        {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: ((i * 237 + f * 40) % 1400) - 200, top: 160 + i * 150, width: 260, height: 8, background: "rgba(255,255,255,0.18)", borderRadius: 4 }} />)}
        <Title f={f} at={0} top={200} size={110} text="¿QUÉ ES" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: clay, fontSize: 210, color: "#FFFFFF", textShadow: `9px 9px 0 ${AMB}`, translate: `${(1 - pop(f, 3, 12)) * 1100}px 0`, fontStyle: "italic" }}>Express?</div>
        <Tanix f={f} x={540} y={1560} s={1.15} />
      </>
    ),
  },
  {
    from: T.aprenden - 3, // everyone who learns Node ends up using it
    draw: (f) => (
      <>
        <Bg f={f} tone={NODE_D} />
        <PopIn f={f} at={T.aprenden} style={{ left: 90, top: 280 }}>
          <div style={{ width: 360, padding: "40px 0", textAlign: "center", background: NODE, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, fontFamily: clay, fontSize: 96, color: INK }}>Node</div>
        </PopIn>
        <PopIn f={f} at={T.aprenden + 14} style={{ left: 560, top: 280 }}>
          <div style={{ width: 430, padding: "40px 0", textAlign: "center", background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${AMB}`, fontFamily: clay, fontSize: 96, fontStyle: "italic", color: INK }}>Express</div>
        </PopIn>
        {Array.from({ length: 6 }, (_, i) => {
          const t = ((f - T.aprenden) / 24 + i / 6) % 1;
          return f >= T.aprenden + 6 ? <Visitor key={i} x={interpolate(t, [0, 1], [200, 740])} y={700 + Math.sin(t * Math.PI) * -120} c={PEOPLE[i]} s={1.1} /> : null;
        })}
        <Title f={f} at={T.aprenden + 18} top={1010} size={64} color={YEL} text="CASI TODOS TERMINAN AQUÍ" />
      </>
    ),
  },
  {
    from: T.cambia - 3, // what changes in your code: long → short
    draw: (f) => {
      const k = interpolate(f, [T.cambia + 6, T.cambia + 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      return (
        <>
          <AbsoluteFill style={{ background: "#14121C" }} />
          <Title f={f} at={T.cambia} top={110} size={66} text="¿QUÉ LE CAMBIA AL CÓDIGO?" />
          <div style={{ position: "absolute", left: 120, top: 300, width: 840, height: interpolate(k, [0, 1], [1000, 260]), background: "#1E1B2A", border: `6px solid ${INK}`, borderRadius: 14, overflow: "hidden", boxShadow: `10px 10px 0 ${INK}` }}>
            {Array.from({ length: 22 }, (_, i) => <div key={i} style={{ margin: "14px 24px", height: 18, width: `${40 + ((i * 37) % 55)}%`, background: k > 0.6 ? "#7FD36B" : ["#FF79C6", "#3CE0FF", "#A5E36B", "#EDEAF5"][i % 4], borderRadius: 9, opacity: 0.8 }} />)}
          </div>
          {k > 0.95 ? <Title f={f} at={T.cambia + 26} top={640} size={90} color={YEL} text="¡MUCHO MENOS!" /> : null}
        </>
      );
    },
  },
  {
    from: T.antes0 - 3, // before / after with the barbershop
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(90deg, #3A1016 50%, #10301A 50%)` }} />
        <BarberPole f={f} x={495} y={260} h={900} />
        <Title f={f} at={T.antes0} top={120} size={60} text="BARBERÍA" font={clay} />
        <PopIn f={f} at={T.antes0} style={{ left: 60, top: 500 }}><div style={{ padding: "20px 40px", background: RED, border: `7px solid ${INK}`, fontFamily: px, fontSize: 80, color: "#FFFFFF", rotate: "-5deg" }}>ANTES</div></PopIn>
        <PopIn f={f} at={T.antes0 + 10} style={{ left: 610, top: 500 }}><div style={{ padding: "20px 40px", background: NODE, border: `7px solid ${INK}`, fontFamily: px, fontSize: 80, color: INK, rotate: "5deg" }}>DESPUÉS</div></PopIn>
        <div style={{ position: "absolute", left: 140, top: 720, fontSize: 200 }}>😵</div>
        <div style={{ position: "absolute", left: 700, top: 720, fontSize: 200, opacity: vis(pop(f, T.antes0 + 10)) }}>😎</div>
      </>
    ),
  },
  {
    from: T.final0 - 3, // gift teaser: the template, blurred
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={confetti} x={540} y={300} scale={8} at={T.final0} />
        <div style={{ position: "absolute", left: 110, top: 330, width: 860, height: 700, background: "#14121C", border: `8px solid ${INK}`, borderRadius: 18, boxShadow: `14px 14px 0 ${INK}`, padding: 40, boxSizing: "border-box", filter: "blur(9px)", rotate: "-2deg" }}>
          {Array.from({ length: 8 }, (_, i) => <div key={i} style={{ height: 22, margin: "34px 0", width: `${50 + ((i * 29) % 45)}%`, background: ["#FF79C6", "#3CE0FF", "#A5E36B"][i % 3], borderRadius: 11 }} />)}
        </div>
        <Title f={f} at={T.final0} top={110} size={72} color={YEL} text="🎁 PLANTILLA PARA COPIAR" />
        <Title f={f} at={T.plantilla0} top={1180} size={84} text="AL FINAL" />
      </>
    ),
  },
  {
    from: T.feliz - 3, // the barbershop asks for more
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#F4E6D2" }} />
        <BarberPole f={f} x={60} y={220} h={760} />
        <Title f={f} at={T.feliz} top={90} size={62} color={INK} text="LA BARBERÍA PIDE MÁS" font={clay} />
        {[[T.turnos0, "📅 ver turnos"], [T.reservar0, "✂️ reservar"], [T.cancelar, "❌ cancelar"], [T.barberos, "💈 ver barberos"]].map(([at, t], i) => (
          <PopIn key={i} f={f} at={at as number} style={{ left: 220 + (i % 2) * 60, top: 280 + i * 190 }}>
            <div style={{ padding: "26px 40px", background: "#DCF8C6", border: `7px solid ${INK}`, borderRadius: "36px 36px 36px 6px", boxShadow: `10px 10px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 58, color: INK }}>{t as string}</div>
          </PopIn>
        ))}
        <Tanix f={f} x={880} y={1560} s={0.95} />
      </>
    ),
  },
  {
    from: T.monstruo - 3, // the code monster made of ifs
    draw: (f) => {
      const n = Math.min(NodeIfs.length, Math.floor(interpolate(f, [T.monstruo, T.revisando + 20], [5, NodeIfs.length], clamp)));
      const shake = Math.sin(f * 1.3) * 4;
      return (
        <>
          <AbsoluteFill style={{ background: "#1A0C0F" }} />
          <div style={{ position: "absolute", left: 90, top: 240, width: 900, height: 1080, background: "#3A1A2A", border: `10px solid ${INK}`, borderRadius: "120px 120px 40px 40px", translate: `${shake}px 0`, overflow: "hidden" }}>
            {[0, 1].map((e) => <div key={e} style={{ position: "absolute", left: 230 + e * 300, top: 50, width: 130, height: 130, borderRadius: 65, background: "#FFFFFF", border: `8px solid ${INK}` }}><div style={{ position: "absolute", left: 40 + Math.sin(f / 6) * 20, top: 40, width: 50, height: 50, borderRadius: 25, background: RED }} /></div>)}
            <div style={{ position: "absolute", left: 60, right: 60, top: 220, display: "flex", justifyContent: "space-between" }}>{Array.from({ length: 9 }, (_, i) => <div key={i} style={{ width: 0, height: 0, borderLeft: "30px solid transparent", borderRight: "30px solid transparent", borderTop: "60px solid #FFFFFF" }} />)}</div>
            <div style={{ position: "absolute", left: 40, top: 320, fontFamily: mono, fontSize: 32, lineHeight: 1.5, color: "#FFB3CF", whiteSpace: "pre" }}>{NodeIfs.slice(0, n).join("\n")}</div>
          </div>
          {f >= T.si1 ? <Title f={f} at={T.si1} top={110} size={80} color={RED} text="IF · IF · IF 😱" /> : null}
        </>
      );
    },
  },
  {
    from: T.creador0 - 3, // curiosity: the creator's farewell letter
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A2A38" />
        <PopIn f={f} at={T.carta0} style={{ left: 190, top: 380 }}>
          <div style={{ width: 700, height: 460, background: PAPER, border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, borderLeft: "350px solid transparent", borderRight: "350px solid transparent", borderTop: "250px solid #E2D6BC" }} />
            <div style={{ position: "absolute", left: 300, top: 190, width: 100, height: 100, borderRadius: 50, background: RED, border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 50, color: "#FFFFFF" }}>✉</div>
          </div>
        </PopIn>
        <Title f={f} at={T.creador0} top={160} size={66} text="SU CREADOR SE DESPIDIÓ" />
        <Title f={f} at={T.final1} top={1000} size={58} color={YEL} text="¿A DÓNDE SE FUE? AL FINAL" />
        <Tanix f={f} x={540} y={1560} s={1.0} />
      </>
    ),
  },
  {
    from: T.reemplaza - 3, // Express lives on top of Node
    draw: (f) => {
      const dl = f >= T.descarga - 3;
      if (dl) {
        const n = Math.floor(interpolate(f, [T.descarga, T.millones + 12], [0, 227455182], { ...clamp, easing: Easing.out(Easing.cubic) }));
        return (
          <>
            <AbsoluteFill style={{ background: "#0E0E12" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: px, fontSize: 118, color: "#FFFFFF", textShadow: `7px 7px 0 ${AMB}` }}>{n.toLocaleString("es-CO")}</div>
            <Title f={f} at={T.descarga} top={300} size={70} color={AMB} text="⬇ DESCARGAS" />
            <Title f={f} at={T.millones} top={800} size={66} text="EN UNA SOLA SEMANA" />
            <div style={{ position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", fontFamily: mono, fontSize: 30, color: "#8A8799" }}>npm · 8 al 14 de diciembre de 2026</div>
          </>
        );
      }
      return (
        <>
          <Bg f={f} tone="#2A2A38" />
          <Title f={f} at={T.reemplaza} top={110} size={60} text="NO REEMPLAZA A NODE" />
          <div style={{ position: "absolute", left: 140, top: 760, width: 800, height: 220, background: NODE, border: `8px solid ${INK}`, borderRadius: 24, boxShadow: `12px 12px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: clay, fontSize: 110, color: INK }}>Node</div>
          <div style={{ position: "absolute", left: 200, top: interpolate(pop(f, T.encima, 14), [0, 1], [-300, 530]), width: 680, height: 220, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 24, boxShadow: `12px 12px 0 ${AMB}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: clay, fontStyle: "italic", fontSize: 110, color: INK }}>Express</div>
          {[[T.rutas0, "🚪 rutas"], [T.leer, "📦 leer datos"], [T.responder, "💬 responder"]].map(([at, t], i) => (
            <PopIn key={i} f={f} at={at as number} style={{ left: 60 + i * 330, top: 1080 }}>
              <div style={{ width: 300, padding: "18px 0", textAlign: "center", background: YEL, border: `6px solid ${INK}`, borderRadius: 18, fontFamily: sans, fontWeight: 900, fontSize: 40, color: INK }}>{t as string}</div>
            </PopIn>
          ))}
          {f >= T.atajos ? <Title f={f} at={T.atajos} top={300} size={60} color={YEL} text="⚡ ATAJOS" /> : null}
        </>
      );
    },
  },
  {
    from: T.imagina - 3, // clay building: one doorman vs signs
    draw: (f) => {
      const signs = f >= T.con1 - 3;
      const doorX = [255, 515, 775];
      const k = ((f - T.portero) / 40) % 1;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #BFE3F2 0%, #9ED08A 80%)" }} />
          <Title f={f} at={signs ? T.con1 : T.imagina} top={90} size={60} color={INK} text={signs ? "CON EXPRESS: LETREROS" : "SIN EXPRESS: UN PORTERO"} font={clay} />
          <Building f={f} signs={signs} />
          {!signs ? (
            f >= T.portero ? (
              <>
                <Visitor x={interpolate(k, [0, 0.5, 1], [120, doorX[Math.floor((f - T.portero) / 40) % 3], 120])} y={1100} c={PEOPLE[Math.floor((f - T.portero) / 40) % 8]} s={1.3} />
                <Cashier x={interpolate(k, [0, 0.5, 1], [60, doorX[Math.floor((f - T.portero) / 40) % 3] + 40, 60])} y={1000} color={AMB} f={f} busy />
              </>
            ) : null
          ) : (
            Array.from({ length: 3 }, (_, i) => {
              const t = Math.min(1, Math.max(0, (f - T.letreros - 10 - i * 8) / 30));
              return <Visitor key={i} x={interpolate(t, [0, 1], [40, doorX[i] - 10])} y={1120} c={PEOPLE[i]} s={1.3} />;
            })
          )}
          {!signs && f >= T.mano ? <Title f={f} at={T.mano} top={1360} size={60} color={RED} text="¡NO DA ABASTO! 😵" /> : null}
          {signs && f >= T.llaman ? <Title f={f} at={T.llaman} top={1360} size={90} color={INK} text="= RUTAS" font={clay} /> : null}
        </>
      );
    },
  },
  {
    from: T.miraAD - 3, // before and after code
    draw: (f) => {
      const after = f >= T.con2 - 3;
      return !after ? (
        <>
          <AbsoluteFill style={{ background: "#1A0C0F" }} />
          <Title f={f} at={T.miraAD} top={100} size={70} color={RED} text="ANTES: NODE PURO" />
          <div style={{ position: "absolute", left: 50, top: 250, width: 980, background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, padding: "20px 24px", boxSizing: "border-box", boxShadow: `10px 10px 0 ${INK}` }}>
            {NodeIfs.map((l, i) => <div key={i} style={{ fontFamily: mono, fontSize: 33, lineHeight: 1.45, color: l.includes("req.url") || l.includes("req.method") ? "#FFB3CF" : "#EDEAF5", whiteSpace: "pre", opacity: f >= T.puro + i * 3 ? 1 : 0 }}>{l}</div>)}
          </div>
          {f >= T.monton ? <PopIn f={f} at={T.monton + 10} style={{ left: 620, top: 1260 }}><div style={{ padding: "12px 30px", background: RED, border: `6px solid ${INK}`, fontFamily: px, fontSize: 60, color: "#FFFFFF", rotate: "-6deg" }}>😩 ¿Y?</div></PopIn> : null}
        </>
      ) : (
        <>
          <AbsoluteFill style={{ background: "#0F1A0C" }} />
          <Title f={f} at={T.con2} top={100} size={70} color={NODE} text="DESPUÉS: EXPRESS" />
          <Code f={f} x={40} y={300} w={1000} file="server.js" size={31} lines={[
            { at: T.get, segs: [["app", P], ["."], ["get", K], ["("], ['"/turnos"', S], [", (req, res) =>"]], bg: f >= T.get && f < T.post ? "rgba(255,176,0,0.25)" : undefined },
            { at: T.get, segs: [["  res", P], ["."], ["json", P], ["(turnos));"]] },
            { at: T.post, segs: [["app", P], ["."], ["post", K], ["("], ['"/reservas"', S], [", (req, res) =>"]], bg: f >= T.post && f < T.frase ? "rgba(255,176,0,0.25)" : undefined },
            { at: T.post, segs: [["  res", P], ["."], ["send", P], ["("], ['"¡Reservado!"', S], ["));"]] },
          ]} />
          {f >= T.frase ? (
            <PopIn f={f} at={T.frase} style={{ left: 90, top: 760 }}>
              <div style={{ width: 860, padding: "30px 36px", background: PAPER, border: `7px solid ${INK}`, borderRadius: 26, boxShadow: `10px 10px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK, boxSizing: "border-box" }}>🗣️ «Cuando pidan <span style={{ color: "#C2185B" }}>/turnos</span>, muéstralos.»</div>
            </PopIn>
          ) : null}
          <Tanix f={f} x={540} y={1560} s={1.0} />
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
        <Title f={f} at={T.plantilla1} top={1000} size={58} color={YEL} text="🎁 PLANTILLA: AL FINAL" />
      </>
    ),
  },
  {
    from: T.entre - 3, // middleware = the guard who opens the package
    draw: (f) => {
      const open = f >= T.paquete;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #E8DCF5 0%, #BBA6DA 100%)" }} />
          <Title f={f} at={T.middleware} top={90} size={66} color={INK} text="MIDDLEWARE = GUARDIA" font={clay} />
          <div style={{ position: "absolute", left: 40, top: 380, width: 220, height: 520, background: "#7B4A2A", border: `8px solid ${INK}`, borderRadius: "110px 110px 0 0" }} />
          <Cashier x={420} y={460} color="#2F3A8C" f={f} />
          <div style={{ position: "absolute", left: 455, top: 430, width: 130, height: 50, background: INK, borderRadius: "20px 20px 4px 4px" }} />
          <div style={{ position: "absolute", left: 800, top: 520, fontSize: 200 }}>💈</div>
          {f >= T.revisa ? <div style={{ position: "absolute", left: 600, top: 560, fontSize: 90, rotate: `${Math.sin(f / 4) * 15}deg` }}>📋</div> : null}
          {f >= T.json ? <PopIn f={f} at={T.json} style={{ left: 220, top: 300 }}><div style={{ padding: "14px 30px", background: "#14121C", border: `6px solid ${INK}`, fontFamily: mono, fontSize: 48, color: "#3CE0FF" }}>express.json()</div></PopIn> : null}
          <div style={{ position: "absolute", left: open ? 360 : interpolate(f, [T.famoso, T.json + 10], [-200, 300], clamp), top: 900, fontSize: 150 }}>{open ? "📭" : "📦"}</div>
          {open ? (
            <PopIn f={f} at={T.paquete + 8} style={{ left: 330, top: 1120 }}>
              <div style={{ padding: "20px 30px", background: PAPER, border: `6px solid ${INK}`, borderRadius: 16, fontFamily: mono, fontSize: 46, color: INK }}>{'{ hora: "3:00 pm" }'}</div>
            </PopIn>
          ) : null}
        </>
      );
    },
  },
  {
    from: T.aqui - 3, // the error: req.body is undefined
    draw: (f) => {
      const fixed = f >= T.use - 3;
      return !fixed ? (
        <>
          <AbsoluteFill style={{ background: "#1A0C0F" }} />
          <PopIn f={f} at={T.probe} style={{ left: 80, top: 240 }}>
            <div style={{ width: 300, height: 540, background: "#111", border: `8px solid ${INK}`, borderRadius: 44, padding: 16, boxSizing: "border-box" }}>
              <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
                <div style={{ fontFamily: clay, fontSize: 44 }}>💈 3:00 pm</div>
                <div style={{ padding: "14px 30px", background: NODE, border: `5px solid ${INK}`, borderRadius: 14, fontFamily: sans, fontWeight: 900, fontSize: 34 }}>Reservar</div>
              </div>
            </div>
          </PopIn>
          {f >= T.probe + 10 ? <div style={{ position: "absolute", left: 400 + ((f - T.probe - 10) * 14) % 300, top: 480, fontSize: 90 }}>📦</div> : null}
          {f >= T.respondio ? (
            <PopIn f={f} at={T.respondio} style={{ left: 60, top: 860 }}>
              <div style={{ width: 960, padding: "24px 28px", background: "#2A0A10", border: `6px solid ${RED}`, borderRadius: 14, fontFamily: mono, fontSize: 34, lineHeight: 1.4, color: "#FF9AA2", boxSizing: "border-box", whiteSpace: "pre-wrap" }}>
                TypeError: Cannot destructure property 'hora' of <span style={{ color: "#FFFFFF", background: f >= T.undefined ? RED : "transparent" }}>'req.body' as it is undefined.</span>
              </div>
            </PopIn>
          ) : null}
          {f >= T.olvido ? <div style={{ position: "absolute", left: 780, top: 300, fontSize: 200, scale: String(pop(f, T.olvido)) }}>🪑</div> : null}
          {f >= T.olvido ? <Title f={f} at={T.olvido} top={160} size={56} color={YEL} text="¿Y EL GUARDIA?" /> : null}
          <Tanix f={f} x={540} y={1570} s={1.0} />
        </>
      ) : (
        <>
          <AbsoluteFill style={{ background: "#0F1A0C" }} />
          <Code f={f} x={40} y={240} w={1000} file="server.js" size={33} lines={[
            { at: 0, segs: [["const ", K], ["app", P], [" = "], ["express", P], ["();"]] },
            { at: T.use, segs: [["app", P], ["."], ["use", K], ["("], ["express", P], ["."], ["json", P], ["());"], ["   // 👮 arriba", "#7FD36B"]], bg: "rgba(95,160,78,0.35)" },
            { at: 0, segs: [["app", P], ["."], ["get", K], ["("], ['"/turnos"', S], [", ...);"]] },
            { at: 0, segs: [["app", P], ["."], ["post", K], ["("], ['"/reservas"', S], [", ...);"]] },
          ]} />
          {f >= T.entro ? (
            <PopIn f={f} at={T.entro} style={{ left: 160, top: 760 }}>
              <div style={{ width: 760, padding: "34px 0", textAlign: "center", background: PAPER, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, fontFamily: sans, fontWeight: 900, fontSize: 60, color: INK }}>💈 3:00 pm · {f >= T.confirmada ? "confirmada ✔" : "…"}</div>
            </PopIn>
          ) : null}
          {f >= T.confirmada ? <PixelFx fx={confetti} x={540} y={640} scale={7} at={T.confirmada} /> : null}
          <Tanix f={f} x={540} y={1570} s={1.0} />
        </>
      );
    },
  },
  {
    from: T.yCreador - 3, // TJ Holowaychuk: farewell to Node, off to Go
    draw: (f) => {
      const letter = f >= T.adios - 3;
      if (f >= T.siguio - 3) {
        return (
          <>
            <Bg f={f} tone="#2A2A38" />
            <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: clay, fontStyle: "italic", fontSize: 170, color: "#FFFFFF", textShadow: `8px 8px 0 ${AMB}`, scale: String(pop(f, T.siguio)) }}>Express</div>
            {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: 40 + i * 145, top: 760, opacity: vis(pop(f, T.comunidad + i * 3)), scale: String(pop(f, T.comunidad + i * 3)) }}><Person x={0} y={0} c={PEOPLE[i]} s={1.3} /></div>)}
            <Title f={f} at={T.comunidad} top={1060} size={64} color={YEL} text="HOY: UNA COMUNIDAD" />
          </>
        );
      }
      if (f >= T.go - 3) {
        return (
          <>
            <AbsoluteFill style={{ background: `linear-gradient(90deg, ${NODE_D} 0%, #00ADD8 100%)` }} />
            <div style={{ position: "absolute", left: 80, top: 600, fontFamily: clay, fontSize: 120, color: NODE, textShadow: `6px 6px 0 ${INK}` }}>Node</div>
            <div style={{ position: "absolute", left: 420, top: 610, fontFamily: px, fontSize: 120, color: "#FFFFFF", translate: `${Math.sin(f / 3) * 14}px 0` }}>➜</div>
            <div style={{ position: "absolute", left: 690, top: 560, padding: "20px 50px", background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 30, fontFamily: sans, fontWeight: 900, fontSize: 140, color: "#00ADD8", scale: String(pop(f, T.go)) }}>Go</div>
            <Title f={f} at={T.go + 10} top={900} size={56} text="(EL LENGUAJE DE GOOGLE)" />
          </>
        );
      }
      return letter ? (
        <>
          <AbsoluteFill style={{ background: "#2A2420" }} />
          <div style={{ position: "absolute", left: 120, top: 260, width: 840, height: 900, background: PAPER, border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, rotate: "-2deg", padding: 60, boxSizing: "border-box", scale: String(pop(f, T.adios)) }}>
            <div style={{ fontFamily: mono, fontSize: 30, color: "#777" }}>4 de julio de 2014</div>
            <div style={{ fontFamily: clay, fontSize: 96, color: INK, marginTop: 30 }}>Adiós, Node.</div>
            <div style={{ fontFamily: mono, fontSize: 28, color: "#777", marginTop: 10 }}>(«Farewell Node.js»)</div>
            {f >= T.disfrutaba ? <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 48, color: "#333", marginTop: 60, lineHeight: 1.3 }}>«…ya no lo disfruto.»</div> : null}
            <div style={{ position: "absolute", right: 60, bottom: 60, fontFamily: clay, fontSize: 50, color: INK }}>— TJ</div>
          </div>
        </>
      ) : (
        <>
          <Bg f={f} tone="#2A2A38" />
          <PopIn f={f} at={T.tj} style={{ left: 190, top: 360 }}>
            <div style={{ width: 700, padding: "40px 0", textAlign: "center", background: PAPER, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: sans, fontWeight: 900, fontSize: 80, color: INK }}>TJ Holowaychuk</div>
          </PopIn>
          <div style={{ position: "absolute", left: 100, top: 800, width: 880, height: 10, background: "#FFFFFF", scale: `${pop(f, T.lanzo)} 1`, transformOrigin: "0 50%" }} />
          {[[T.lanzo, "2010", "lanza Express", 120], [T.catorce, "2014", "se despide", 700]].map(([at, y, t, x]) => (
            <PopIn key={y as string} f={f} at={at as number} style={{ left: x as number, top: 740 }}>
              <div style={{ width: 120, height: 120, borderRadius: 60, background: AMB, border: `7px solid ${INK}` }} />
              <div style={{ fontFamily: px, fontSize: 70, color: "#FFFFFF", marginTop: 20 }}>{y as string}</div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#DDD", whiteSpace: "nowrap" }}>{t as string}</div>
            </PopIn>
          ))}
        </>
      );
    },
  },
  {
    from: T.tanosoft - 3, // sale
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={sunburst} x={540} y={480} scale={9} at={T.tanosoft} opts={{ palette: ["#3a0c18", WINE, "#a8344f", "#ffb3cf", YEL, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 480, translate: "-50% -50%", scale: String(pop(f, T.tanosoft, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}><TanoMark size={240} /></div>
        </div>
        {f >= T.claras ? ["/clientes", "/pedidos", "/pagos"].map((r, i) => (
          <PopIn key={r} f={f} at={T.claras + i * 5} style={{ left: 120 + i * 290, top: 820 }}>
            <div style={{ width: 260, padding: "20px 0", textAlign: "center", background: PAPER, border: `6px solid ${INK}`, borderRadius: 16, fontFamily: mono, fontSize: 38, color: INK }}>{r}</div>
          </PopIn>
        )) : null}
        <Title f={f} at={T.idea} top={1060} size={62} color={YEL} text="TU IDEA → SOFTWARE" />
      </>
    ),
  },
  {
    from: T.aquiP - 3, // gift: the template to copy
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#0E0E12" }} />
        <Title f={f} at={T.aquiP} top={90} size={66} color={YEL} text="🎁 PLANTILLA EXPRESS" />
        <Code f={f} x={30} y={250} w={1020} file="server.js · cópiala" size={30} lines={[
          { at: T.pides, segs: [["const ", K], ["express", P], [" = "], ["require", P], ["("], ['"express"', S], [");"]] },
          { at: T.creas, segs: [["const ", K], ["app", P], [" = "], ["express", P], ["();"]] },
          { at: T.creas, segs: [["const ", K], ["turnos", P], [" = [];"]] },
          { at: T.pones, segs: [["app", P], ["."], ["use", K], ["("], ["express", P], ["."], ["json", P], ["());"]] },
          { at: T.dosRutas, segs: [["app", P], ["."], ["get", K], ["("], ['"/turnos"', S], [", (req, res) =>"]] },
          { at: T.dosRutas, segs: [["  res", P], ["."], ["json", P], ["(turnos));"]] },
          { at: T.dosRutas + 8, segs: [["app", P], ["."], ["post", K], ["("], ['"/reservas"', S], [", (req, res) => {"]] },
          { at: T.dosRutas + 8, segs: [["  turnos", P], ["."], ["push", P], ["(req.body.hora);"]] },
          { at: T.dosRutas + 8, segs: [["  res", P], ["."], ["send", P], ["("], ['"¡Reservado!"', S], [");"]] },
          { at: T.dosRutas + 8, segs: [["});"]] },
          { at: T.escuchas, segs: [["app", P], ["."], ["listen", P], ["("], ["3000", N], [");"]] },
        ]} />
        {f >= T.guardala ? <div style={{ position: "absolute", right: 60, top: 1180, fontSize: 100, scale: String(pop(f, T.guardala)) }}>📸</div> : null}
      </>
    ),
  },
  {
    from: T.reto - 3, // challenge: guard below the routes
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#1C1830" }} />
        <Title f={f} at={T.reto} top={100} size={80} color={YEL} text="TU RETO" />
        <Code f={f} x={40} y={280} w={1000} file="reto.js" size={33} lines={[
          { at: T.reto, segs: [["app", P], ["."], ["get", K], ["("], ['"/turnos"', S], [", ...);"]] },
          { at: T.reto, segs: [["app", P], ["."], ["post", K], ["("], ['"/reservas"', S], [", ...);"]] },
          { at: T.debajo, segs: [["app", P], ["."], ["use", K], ["("], ["express", P], ["."], ["json", P], ["());"], ["  // 👮 ¿abajo?", "#FFB000"]], bg: "rgba(255,176,0,0.25)" },
        ]} />
        {f >= T.funciona ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 60 }}>
            {[["SÍ", NODE], ["NO", RED]].map(([t, c], i) => <div key={t} style={{ width: 300, padding: "30px 0", textAlign: "center", background: c, border: `8px solid ${INK}`, borderRadius: 26, boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 110, color: "#FFFFFF", scale: String(pop(f, T.funciona + i * 6)) }}>{t}</div>)}
          </div>
        ) : null}
        {f >= T.abajo ? <Title f={f} at={T.abajo} top={1060} size={60} text="RESPONDE EN COMENTARIOS 👇" /> : null}
        <Tanix f={f} x={540} y={1570} s={1.0} />
      </>
    ),
  },
  {
    from: T.ojo - 3, // restart wipes the bookings → next: database
    draw: (f) => {
      const db = f >= T.proximo - 3;
      return db ? (
        <>
          <Bg f={f} tone="#14324A" />
          <Title f={f} at={T.proximo} top={130} size={64} text="PRÓXIMO VIDEO" />
          <div style={{ position: "absolute", left: 340, top: 400, width: 400, height: 480, scale: String(pop(f, T.base, 14)) }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, top: 80 + i * 120, width: 400, height: 150, background: "#3CE0FF", border: `8px solid ${INK}`, borderRadius: "50% / 30%" }} />)}
            <div style={{ position: "absolute", left: 0, top: 0, width: 400, height: 160, background: "#9BEFFF", border: `8px solid ${INK}`, borderRadius: "50%" }} />
          </div>
          <Title f={f} at={T.base} top={960} size={76} color="#3CE0FF" text="BASE DE DATOS" />
          <Tanix f={f} x={540} y={1570} s={1.1} />
        </>
      ) : (
        <>
          <AbsoluteFill style={{ background: "#1A0C0F" }} />
          <Title f={f} at={T.ojo} top={110} size={90} color={YEL} text="⚠️ OJO" />
          <PopIn f={f} at={T.reinicio} style={{ left: 380, top: 270 }}>
            <div style={{ width: 320, height: 160, background: RED, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `10px ${f >= T.reinicio + 8 ? 2 : 12}px 0 ${INK}`, translate: `0 ${f >= T.reinicio + 8 ? 10 : 0}px`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 56, color: "#FFFFFF" }}>⟳ REINICIAR</div>
          </PopIn>
          {["9:00 am · Ana", "11:30 am · Leo", "3:00 pm · Sara"].map((t, i) => {
            const gone = interpolate(f, [T.borran + i * 5, T.borran + i * 5 + 14], [1, 0], clamp);
            return <div key={t} style={{ position: "absolute", left: 160, top: 560 + i * 170, width: 760, padding: "26px 0", textAlign: "center", background: PAPER, border: `6px solid ${INK}`, borderRadius: 20, fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK, opacity: gone, translate: `${(1 - gone) * 60}px ${(1 - gone) * 40}px`, filter: `blur(${(1 - gone) * 8}px)` }}>💈 {t}</div>;
          })}
          {f >= T.memoria ? <Title f={f} at={T.memoria} top={1120} size={62} color={RED} text="VIVÍAN EN LA MEMORIA 💨" /> : null}
        </>
      );
    },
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
        <Title f={f} at={VOICE_END + 10} top={170} size={66} text="¿GUARDIA ABAJO: SÍ O NO?" />
        <Title f={f} at={VOICE_END + 16} top={960} size={60} color={YEL} text="TE LEO EN COMENTARIOS" />
        <PixelFx fx={confetti} x={540} y={800} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1580} s={1.1} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: two clay doors close over the screen and open on the next shot (routes = doors)
const DoorCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -6 || t > 6) return null;
  const c = t < 0 ? interpolate(t, [-6, 0], [0, 1], { easing: Easing.in(Easing.quad) }) : interpolate(t, [0, 6], [1, 0], { easing: Easing.out(Easing.quad) });
  const door = (side: 0 | 1) => (
    <div style={{ position: "absolute", top: 0, left: side ? 1080 - 540 * c : 0, width: 540, height: 1920, translate: side ? "0 0" : `${(c - 1) * 540}px 0`, background: side ? "#5A6FB0" : "#7B4A2A", borderLeft: side ? `10px solid ${INK}` : undefined, borderRight: side ? undefined : `10px solid ${INK}` }}>
      <div style={{ position: "absolute", top: 940, [side ? "left" : "right"]: 40, width: 40, height: 40, borderRadius: 20, background: YEL, border: `6px solid ${INK}` }} />
    </div>
  );
  return <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>{door(0)}{door(1)}</AbsoluteFill>;
};

const BarberPole: React.FC<{ f: number; x: number; y: number; h: number }> = ({ f, x, y, h }) => {
  const s = (f * 3) % 80;
  return <div style={{ position: "absolute", left: x, top: y, width: 90, height: h, border: `8px solid ${INK}`, borderRadius: 45, background: `repeating-linear-gradient(135deg, ${RED} ${s}px, ${RED} ${s + 20}px, #FFFFFF ${s + 20}px, #FFFFFF ${s + 40}px, #1F4FA8 ${s + 40}px, #1F4FA8 ${s + 60}px, #FFFFFF ${s + 60}px, #FFFFFF ${s + 80}px)` }} />;
};

export const ExpressVideo: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <DoorCut key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-express/voz.wav")} />
      <Audio src={staticFile("music/funky.mp3")} volume={(fr) => interpolate(fr, [0, 20, EXPRESS_TOTAL - 50, EXPRESS_TOTAL], [0, 0.06, 0.06, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 4} src="whoosh_1.wav" volume={0.13} />)}
      <Sfx at={T.turnos0} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.reservar0} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.cancelar} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.barberos} src="notify_1.wav" volume={0.3} />
      <Sfx at={T.monstruo} src="subdrop_1.wav" volume={0.35} />
      <Sfx at={T.encima} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.letreros} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.sigue} src="click_1.wav" volume={0.45} />
      <Sfx at={T.paquete} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.respondio} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.use} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.confirmada} src="riser_2.wav" volume={0.25} />
      <Sfx at={T.adios} src="swipe_1.wav" volume={0.35} />
      <Sfx at={T.reinicio + 8} src="click_1.wav" volume={0.45} />
      <Sfx at={T.borran} src="glitch_1.wav" volume={0.25} />
    </AbsoluteFill>
  );
};

export const MiniExpress: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(90deg, #3A1016 50%, #10301A 50%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: px, fontSize: 110, color: "#FFFFFF", textShadow: `7px 7px 0 ${INK}` }}>¿QUÉ ES</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: clay, fontStyle: "italic", fontSize: 220, color: "#FFFFFF", textShadow: `10px 10px 0 ${AMB}` }}>Express?</div>
    <div style={{ position: "absolute", left: 60, top: 640, padding: "16px 36px", background: RED, border: `7px solid ${INK}`, fontFamily: px, fontSize: 64, color: "#FFFFFF", rotate: "-5deg" }}>ANTES 😵</div>
    <div style={{ position: "absolute", left: 600, top: 640, padding: "16px 36px", background: NODE, border: `7px solid ${INK}`, fontFamily: px, fontSize: 64, color: INK, rotate: "5deg" }}>DESPUÉS 😎</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontFamily: px, fontSize: 60, color: YEL, textShadow: `6px 6px 0 ${INK}` }}>EL MISMO SERVIDOR</div>
    <Img src={staticFile("tanix/v2/pose-12.png")} style={{ position: "absolute", left: 540, bottom: 140, translate: "-50% 0", scale: "1.5", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
