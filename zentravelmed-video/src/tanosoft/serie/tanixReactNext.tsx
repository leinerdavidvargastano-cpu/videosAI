// TanoSoft: React.js, Next.js and how web development evolved (user's master prompt, 2026-12-11).
// First episode with the TanoSoft teaching method: problem → plastilina → real life → definition →
// real code → solution → challenge. TANIX = poses of the user's sheet (public/tanix/v2) on cue words of
// the voice (src/boca-*.json from scripts/boca.py). Real photos: public/react-next (CC0, gitignored).
// Other brands appear only as their name and colour, never their logo.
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
import boca from "../../boca-tanosoft-react-next.json";
import { clamp, TanoMark } from "../gitgithub";

const mono = loadJetBrains("normal", { weights: ["500"], subsets: ["latin", "latin-ext"] }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const WINE = "#7B1E33";
const PINK = "#FF5C9A";
const CYAN = "#3CE0FF";
const INK = "#07060A";
const YEL = "#FFC72C";
const GREEN = "#3CF08A";
const RED = "#FF4A4A";
const C_HTML = "#E34F26";
const C_CSS = "#2D7FF9";
const C_JS = "#F7DF1E";
const C_REACT = "#61DAFB";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const TANIX_REACT_NEXT_TOTAL = VOICE_END + END_HOLD;
const openAt = (f: number) => boca.open[f] ?? 0;
const wordIdx = (start: string, from = 0) => boca.words.findIndex((w, k) => k >= from && w.w.startsWith(start));
// frame of a cue word; cues are searched in order so repeated words land in the right place
const cue = (() => {
  let last = 0;
  return (start: string) => {
    const i = wordIdx(start, last);
    if (i < 0) return 0;
    last = i + 1;
    return Math.round(boca.words[i].start * FPS);
  };
})();

const T = {
  html0: cue("HTML"),
  css0: cue("CSS"),
  react0: cue("React"),
  next0: cue("Next.js?"),
  acaso: cue("¿Acaso"),
  encargo: cue("Me"),
  productos: cue("productos"),
  carrito: cue("carrito"),
  hice: cue("hice"),
  js0: cue("JavaScript"),
  copiando: cue("copiando"),
  cambie: cue("cambié"),
  sola: cue("sola"),
  espera: cue("¡Espera"),
  ojo: cue("Ojo"),
  sino: cue("sino"),
  respuesta: cue("respuesta"),
  imagina: cue("Imagina"),
  html1: cue("HTML"),
  paredes: cue("paredes"),
  puerta: cue("puerta"),
  ventanas: cue("ventanas"),
  css1: cue("CSS"),
  colores: cue("colores"),
  tamanos: cue("tamaños"),
  js1: cue("JavaScript"),
  abrir: cue("abrir"),
  luz: cue("luz"),
  boton: cue("botón"),
  asi: cue("¡Así"),
  pero: cue("Pero"),
  lego: cue("LEGO"),
  usas: cue("usas"),
  react1: cue("React"),
  comps: cue("componentes"),
  cBoton: cue("botón"),
  cMenu: cue("menú"),
  cTarjeta: cue("tarjeta"),
  funcion: cue("función"),
  tres: cue("tres"),
  sale: cue("sale"),
  arreglo: cue("arreglo"),
  todas: cue("todas"),
  pero2: cue("Pero"),
  nPaginas: cue("páginas"),
  nNav: cue("navegación"),
  nDatos: cue("datos"),
  nServidor: cue("servidor"),
  next1: cue("Next.js"),
  sobre: cue("sobre"),
  biblio: cue("biblioteca"),
  framework2: cue("framework"),
  carpeta: cue("carpeta"),
  fProductos: cue("productos"),
  page: cue("page"),
  barra: cue("barra"),
  entonces: cue("Entonces"),
  paraNada: cue("¡Para"),
  jsx: cue("JSX"),
  css2: cue("CSS"),
  reemplazan: cue("reemplazan"),
  juntas: cue("trabajan"),
  venta: cue("Así"),
  reto: cue("Ahora"),
  oHtml: cue("¿HTML"),
  oReact: cue("React"),
  oNext: cue("Next.js?"),
  dejame: cue("Déjame"),
  like: cue("Dale"),
};

const POSES: [number, number][] = [
  [0, 11], [T.acaso, 8], [T.encargo, 5], [T.cambie, 4], [T.espera, 9], [T.ojo, 6],
  [T.respuesta, 12], [T.imagina, 20], [T.html1, 6], [T.js1, 2], [T.asi, 7],
  [T.pero, 8], [T.lego, 12], [T.react1, 6], [T.funcion, 5], [T.tres, 2], [T.arreglo, 15],
  [T.pero2, 11], [T.next1, 13], [T.biblio, 6], [T.carpeta, 5], [T.entonces, 8], [T.jsx, 6],
  [T.juntas, 4], [T.venta, 17], [T.reto, 2], [T.oHtml, 11], [T.dejame, 18], [T.like, 4], [VOICE_END, 21],
];

const poseFor = (f: number) => {
  let cur = { from: 0, pose: 5 };
  for (const [from, pose] of POSES) if (f >= from - 3) cur = { from: from - 3, pose };
  return cur;
};

const Tanix: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 3 }) => {
  const cur = poseFor(f);
  const t = f - cur.from;
  const pop = Math.exp(-t / 5) * Math.cos(t * 0.8);
  const o = openAt(f);
  const bob = -o * 16 + Math.sin(f / 14) * 3;
  const tilt = Math.sin(f / 11) * 1.5 + o * 1.5;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: "absolute", left: -55 * s, top: -8 * s, width: 110 * s, height: 14 * s, borderRadius: "50%", background: "rgba(0,0,0,0.4)" }} />
      <Img
        src={staticFile(`tanix/v2/pose-${String(cur.pose).padStart(2, "0")}.png`)}
        style={{ position: "absolute", bottom: -bob, left: 0, translate: "-50% 0", scale: `${s * (1 - 0.1 * pop)} ${s * (1 + 0.1 * pop)}`, transformOrigin: "50% 100%", rotate: `${tilt}deg`, imageRendering: "pixelated", filter: "drop-shadow(0 0 18px rgba(60,224,255,0.25))" }}
      />
    </div>
  );
};

// ---- building blocks ----
const pop = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });

const Foto: React.FC<{ src: string; dark?: number; blur?: number; zoom?: [number, number]; f: number; at: number }> = ({ src, dark = 0.45, blur = 0, zoom = [1.08, 1.18], f, at }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: INK }}>
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(f - at, [0, 120], zoom, clamp)), filter: `blur(${blur}px)` }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,6,10,${dark}) 0%, rgba(7,6,10,${dark * 0.6}) 45%, rgba(7,6,10,${Math.min(0.92, dark + 0.35)}) 100%)` }} />
  </AbsoluteFill>
);

const Holo: React.FC<{ f: number; bottom?: string }> = ({ f, bottom = "#0B2A3A" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${bottom} 0%, #05070D 75%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(60,224,255,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(60,224,255,0.07) 2px, transparent 2px)", backgroundSize: "48px 48px", translate: `0 ${(f * 1.5) % 48}px` }} />
    <AbsoluteFill style={{ background: "repeating-linear-gradient(180deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 6px)" }} />
  </AbsoluteFill>
);

const Title: React.FC<{ f: number; at: number; text: string; top: number; size?: number; color?: string; align?: "center" | "left" }> = ({ f, at, text, top, size = 92, color = "#FFFFFF", align = "center" }) => {
  const p = pop(f, at, 8);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: align, fontFamily: px, fontWeight: 700, fontSize: size, lineHeight: 1.05, color, textShadow: `7px 7px 0 ${INK}`, scale: String(p), transformOrigin: align === "left" ? "0 50%" : "50% 50%", opacity: p > 0.02 ? 1 : 0 }}>
      {text}
    </div>
  );
};

// hologram panel (thin cyan frame with corner ticks, translucent)
const Panel: React.FC<{ f: number; at: number; x: number; y: number; w: number; h: number; color?: string; children?: React.ReactNode; tilt?: number }> = ({ f, at, x, y, w, h, color = CYAN, children, tilt = 0 }) => {
  const p = pop(f, at, 10);
  const flick = Math.floor(f / 3) % 17 === 0 ? 0.75 : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, scale: `${p} ${Math.min(1, p * 1.2)}`, opacity: (p > 0.02 ? 1 : 0) * flick, rotate: `${tilt}deg`, background: "rgba(10,30,45,0.72)", border: `4px solid ${color}`, boxShadow: `0 0 28px ${color}66, inset 0 0 40px ${color}22` }}>
      {children}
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
    <div style={{ position: "absolute", left: 60, right: 60, top: 1590, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 62, lineHeight: 1.15, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}, -2px -2px 0 ${INK}` }}>
      {ws.slice(g0, g0 + 4).map((w, k) => (
        <span key={k} style={{ color: g0 + k === i ? YEL : "#FFFFFF" }}>{w.w} </span>
      ))}
    </div>
  );
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.3 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

// ---- drawings ----
const Word: React.FC<{ f: number; at: number; text: string; color: string; size?: number; tilt?: number; dark?: boolean }> = ({ f, at, text, color, size = 120, tilt = 0, dark }) => {
  const p = pop(f, at, 8);
  return (
    <div style={{ display: "inline-block", margin: "10px 14px", padding: "6px 26px", background: color, color: dark ? INK : "#FFFFFF", fontFamily: px, fontWeight: 700, fontSize: size, border: `8px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, rotate: `${tilt}deg`, scale: String(p), opacity: p > 0.02 ? 1 : 0 }}>{text}</div>
  );
};

// a tiny browser window
const Browser: React.FC<{ x: number; y: number; w: number; h: number; url?: string; children?: React.ReactNode; border?: string }> = ({ x, y, w, h, url, children, border = INK }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#FFFFFF", border: `6px solid ${border}`, boxShadow: `10px 10px 0 ${INK}`, overflow: "hidden" }}>
    <div style={{ height: 44, background: "#E6E8EE", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", borderBottom: `4px solid ${INK}` }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: "50%", background: c }} />)}
      {url ? <div style={{ marginLeft: 12, flex: 1, height: 28, background: "#FFFFFF", borderRadius: 6, fontFamily: mono, fontSize: 22, lineHeight: "28px", paddingLeft: 12, color: "#333" }}>{url}</div> : null}
    </div>
    {children}
  </div>
);

// 20 pages of the store, each with its own copy of the menu
const Pages: React.FC<{ f: number; from: number; fixedOne?: number; fixedAll?: number; alarm?: number }> = ({ f, from, fixedOne, fixedAll, alarm }) => (
  <div style={{ position: "absolute", left: 60, top: 270, width: 960, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
    {Array.from({ length: 20 }, (_, i) => {
      const fixed = (fixedAll !== undefined && f >= fixedAll + i) || (fixedOne !== undefined && i === 0 && f >= fixedOne);
      const bad = !fixed && alarm !== undefined && f >= alarm;
      const blink = bad && Math.floor((f - (alarm ?? 0)) / 5) % 2 === 0;
      return (
        <div key={i} style={{ height: 150, background: "#FFFFFF", border: `5px solid ${bad ? RED : fixed ? GREEN : INK}`, boxShadow: `6px 6px 0 ${INK}`, opacity: pop(f, from + i, 6), overflow: "hidden" }}>
          <div style={{ height: 34, background: fixed ? GREEN : bad && blink ? RED : WINE, display: "flex", gap: 8, alignItems: "center", padding: "0 10px" }}>
            {[0, 1, 2].map((k) => <div key={k} style={{ width: 40, height: 10, background: "rgba(255,255,255,0.85)" }} />)}
          </div>
          <div style={{ display: "flex", gap: 8, padding: 10 }}>
            <div style={{ width: 70, height: 70, background: "#D8DCE6" }} />
            <div style={{ flex: 1 }}>
              <div style={{ height: 12, background: "#C3C8D4", marginBottom: 8 }} />
              <div style={{ height: 12, width: "70%", background: "#C3C8D4" }} />
            </div>
          </div>
          <div style={{ fontFamily: mono, fontSize: 18, color: "#555", paddingLeft: 10 }}>pagina-{i + 1}.html</div>
        </div>
      );
    })}
  </div>
);

// plastilina look: soft rounded block with highlights, shade and fingerprints
const clay = (color: string): React.CSSProperties => ({
  background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 45%), ${color}`,
  boxShadow: "inset -10px -14px 0 rgba(0,0,0,0.18), inset 8px 8px 0 rgba(255,255,255,0.18), 0 14px 0 rgba(0,0,0,0.25)",
  borderRadius: 26,
});

const House: React.FC<{ f: number }> = ({ f }) => {
  const colored = interpolate(f, [T.colores, T.colores + 20], [0, 1], clamp);
  const grow = interpolate(f, [T.tamanos, T.tamanos + 15], [0.85, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  const door = interpolate(f, [T.abrir, T.abrir + 12], [0, 75], clamp);
  const light = f >= T.luz;
  const pressed = f >= T.boton && f < T.boton + 8;
  const grey = "#A9A9A9";
  const mix = (c: string) => (colored > 0.5 ? c : grey);
  return (
    <div style={{ position: "absolute", left: 140, top: 560, width: 800, height: 700, scale: String(grow), transformOrigin: "50% 100%" }}>
      {/* roof */}
      <div style={{ position: "absolute", left: 40, top: 0, width: 720, height: 230, ...clay(mix("#D64545")), clipPath: "polygon(50% 0, 100% 100%, 0 100%)", borderRadius: 0, opacity: pop(f, T.paredes, 10) }} />
      {/* walls */}
      <div style={{ position: "absolute", left: 90, top: 220, width: 620, height: 430, ...clay(mix("#F2C14E")), scale: String(pop(f, T.paredes, 10)), opacity: f >= T.paredes ? 1 : 0 }} />
      {/* door */}
      <div style={{ position: "absolute", left: 330, top: 420, width: 150, height: 230, perspective: 600, opacity: f >= T.puerta ? 1 : 0 }}>
        <div style={{ position: "absolute", inset: 0, background: "#2B1B10", borderRadius: 18 }} />
        <div style={{ position: "absolute", inset: 0, ...clay(mix("#6B3E1F")), transformOrigin: "0 50%", rotate: `y ${-door}deg`, scale: String(pop(f, T.puerta, 10)) }}>
          <div style={{ position: "absolute", right: 18, top: 110, width: 22, height: 22, borderRadius: "50%", background: "#FFD23F" }} />
        </div>
      </div>
      {/* windows */}
      {[150, 540].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x, top: 300, width: 110, height: 110, ...clay(light ? "#FFE27A" : mix("#5EC8F2")), boxShadow: light ? "0 0 60px 20px rgba(255,226,122,0.7)" : clay("#000").boxShadow, scale: String(pop(f, T.ventanas + i * 4, 10)), opacity: f >= T.ventanas + i * 4 ? 1 : 0 }} />
      ))}
      {/* doorbell button */}
      <div style={{ position: "absolute", left: 500, top: 520, width: 46, height: 46, ...clay(mix("#3CF08A")), borderRadius: "50%", translate: pressed ? "0 6px" : "0 0", opacity: f >= T.js1 ? 1 : 0 }} />
      {/* table line */}
      <div style={{ position: "absolute", left: -140, right: -140, top: 650, height: 60, background: "#8B5A2B", boxShadow: `0 8px 0 ${INK}` }} />
    </div>
  );
};

const LABELS: [string, string, number, boolean][] = [["HTML = ESTRUCTURA", C_HTML, T.html1, false], ["CSS = DISEÑO", C_CSS, T.css1, false], ["JAVASCRIPT = INTERACTIVIDAD", C_JS, T.js1, true]];

const Clay: React.FC<{ f: number }> = ({ f }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2E4A62 0%, #1B2B3A 100%)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, rgba(255,220,160,0.25) 0%, transparent 60%)" }} />
    <House f={f} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 150, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
      {LABELS.filter(([, , at]) => f >= at).map(([t, c, at, dark]) => (
        <Word key={t} f={f} at={at} text={t} color={c} size={52} dark={dark} />
      ))}
    </div>
  </>
);

const Brick: React.FC<{ x: number; y: number; color: string; s?: number; f: number; at: number }> = ({ x, y, color, s = 1, f, at }) => {
  const p = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 220 * s, height: 110 * s, scale: String(p), opacity: p > 0.02 ? 1 : 0, background: color, border: `6px solid ${INK}`, borderRadius: 10, boxShadow: `8px 8px 0 ${INK}, inset -8px -10px 0 rgba(0,0,0,0.2)` }}>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} style={{ position: "absolute", left: (16 + k * 50) * s, top: -26 * s, width: 38 * s, height: 26 * s, background: color, border: `5px solid ${INK}`, borderBottom: "none", borderRadius: "8px 8px 0 0" }} />
      ))}
    </div>
  );
};

const CodeBox: React.FC<{ f: number; at: number; x: number; y: number; w: number; lines: [string, number, string?][]; size?: number; title?: string }> = ({ f, at, x, y, w, lines, size = 34, title }) => (
  <Panel f={f} at={at} x={x} y={y} w={w} h={90 + lines.length * size * 1.5} color={C_REACT}>
    {title ? <div style={{ fontFamily: mono, fontSize: 24, color: "#8FA3B8", padding: "14px 24px 0" }}>{title}</div> : null}
    <div style={{ padding: "12px 24px", fontFamily: mono, fontSize: size, lineHeight: 1.5, whiteSpace: "pre" }}>
      {lines.map(([l, a, c], i) => (
        <div key={i} style={{ color: c ?? "#D6E6FF", opacity: f >= a ? 1 : 0, translate: `${interpolate(f, [a, a + 6], [-20, 0], clamp)}px 0` }}>{l}</div>
      ))}
    </div>
  </Panel>
);

// ---- the shots ----
type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // hook: modern web page, the question, the five names
    draw: (f) => (
      <>
        <Foto src="react-next/web.jpg" f={f} at={0} dark={0.55} />
        <Title f={f} at={0} top={150} size={72} text="¿HTML Y CSS ESTÁN" />
        <Title f={f} at={0} top={235} size={96} color={YEL} text="PASADOS DE MODA?" />
        <div style={{ position: "absolute", left: 30, right: 30, top: 400, textAlign: "center" }}>
          <Word f={f} at={T.html0} text="HTML" color={C_HTML} size={84} tilt={-4} />
          <Word f={f} at={T.css0} text="CSS" color={C_CSS} size={84} tilt={3} />
        </div>
        <Tanix f={f} x={540} y={1540} s={2.8} />
      </>
    ),
  },
  {
    from: T.react0 - 3,
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#0B1620" }} />
        <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(97,218,251,0.08) 2px, transparent 2px), linear-gradient(90deg, rgba(97,218,251,0.08) 2px, transparent 2px)", backgroundSize: "60px 60px" }} />
        <div style={{ position: "absolute", left: 30, right: 30, top: 230, textAlign: "center" }}>
          <Word f={f} at={T.react0} text="REACT" color={C_REACT} size={130} tilt={-3} dark />
          <br />
          {f >= T.next0 ? <Word f={f} at={T.next0} text="NEXT.JS" color="#111111" size={130} tilt={2} /> : null}
        </div>
        <Tanix f={f} x={540} y={1550} s={2.6} />
      </>
    ),
  },
  {
    from: T.acaso - 3,
    draw: (f) => (
      <>
        <Foto src="react-next/html.jpg" f={f} at={T.acaso} dark={0.7} />
        <div style={{ position: "absolute", left: 30, right: 30, top: 260, textAlign: "center" }}>
          <Word f={f} at={T.acaso + 4} text="HTML" color={C_HTML} size={100} tilt={-6} />
          <Word f={f} at={T.acaso + 10} text="CSS" color={C_CSS} size={100} tilt={5} />
        </div>
        <Title f={f} at={T.acaso + 20} top={520} size={96} color={YEL} text="¿YA NO SIRVEN?" />
        <Tanix f={f} x={540} y={1550} s={2.6} />
      </>
    ),
  },
  {
    from: T.encargo - 3, // the job
    draw: (f) => (
      <>
        <Foto src="react-next/escritorio.jpg" f={f} at={T.encargo} dark={0.55} blur={3} />
        <Panel f={f} at={T.encargo + 2} x={70} y={190} w={940} h={420} color={PINK}>
          <div style={{ padding: "26px 34px", fontFamily: px, fontWeight: 700, color: "#FFFFFF" }}>
            <div style={{ fontSize: 34, color: PINK }}>NUEVO ENCARGO</div>
            <div style={{ fontSize: 66, lineHeight: 1.1, marginTop: 12 }}>Una tienda virtual</div>
            {[["cientos de productos", T.productos], ["usuarios y carrito", T.carrito], ["muchas páginas", T.carrito + 18]].map(([t, at]) => (
              <div key={t as string} style={{ fontSize: 46, marginTop: 12, color: YEL, opacity: f >= (at as number) ? 1 : 0 }}>+ {t}</div>
            ))}
          </div>
        </Panel>
        <Tanix f={f} x={760} y={1540} s={2.6} />
      </>
    ),
  },
  {
    from: T.hice - 3, // files keep growing
    draw: (f) => {
      const files: [string, string, number][] = [["index.html", C_HTML, T.hice + 6], ["estilos.css", C_CSS, T.hice + 18], ["app.js", C_JS, T.js0]];
      return (
        <>
          <Foto src="react-next/manos.jpg" f={f} at={T.hice} dark={0.7} />
          <Title f={f} at={T.hice} top={150} size={70} text="PÁGINA POR PÁGINA" />
          {files.map(([n, c, at], i) => {
            const lines = Math.max(0, Math.floor((f - at) * 37));
            return (
              <div key={n} style={{ position: "absolute", left: 70, top: 300 + i * 190, width: 940, height: 150, background: "rgba(10,14,20,0.85)", border: `5px solid ${c}`, opacity: f >= at ? 1 : 0, scale: String(pop(f, at)) }}>
                <div style={{ padding: "16px 26px", fontFamily: mono, fontSize: 44, color: c }}>{n}</div>
                <div style={{ position: "absolute", left: 26, bottom: 20, height: 24, width: Math.min(880, 40 + lines * 0.6), background: c, opacity: 0.8 }} />
                <div style={{ position: "absolute", right: 26, top: 22, fontFamily: mono, fontSize: 36, color: "#FFFFFF" }}>{lines.toLocaleString("es-CO")} líneas</div>
              </div>
            );
          })}
          <Tanix f={f} x={540} y={1550} s={2.3} />
        </>
      );
    },
  },
  {
    from: T.copiando - 3, // the same menu copied in every page
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <Title f={f} at={T.copiando} top={150} size={64} text="EL MENÚ, COPIADO 20 VECES" />
        <Pages f={f} from={T.copiando - 3} />
        <Tanix f={f} x={880} y={1600} s={1.6} />
      </>
    ),
  },
  {
    from: T.cambie - 3, // his mistake: he fixes only one page
    draw: (f) => {
      const n = f >= T.sola + 6 ? 1 : 0;
      return (
        <>
          <Holo f={f} bottom={f >= T.espera ? "#3A0A0A" : "#0B2A3A"} />
          <Title f={f} at={T.cambie} top={150} size={64} color={f >= T.espera ? RED : GREEN} text={f >= T.espera ? "¡19 CON EL MENÚ VIEJO!" : `CORREGIDAS: ${n} DE 20`} />
          <Pages f={f} from={T.cambie - 40} fixedOne={T.sola + 6} alarm={T.espera} />
          <Tanix f={f} x={880} y={1600} s={1.6} />
        </>
      );
    },
  },
  {
    from: T.ojo - 3, // the real problem
    draw: (f) => (
      <>
        <Foto src="react-next/codigo.jpg" f={f} at={T.ojo} dark={0.72} />
        <Title f={f} at={T.ojo + 6} top={210} size={76} text="EL PROBLEMA" />
        <Title f={f} at={T.ojo + 18} top={300} size={76} text="NO ERA HTML NI CSS" />
        {f >= T.sino ? <Title f={f} at={T.sino} top={460} size={84} color={YEL} text="ERA LA ORGANIZACIÓN" /> : null}
        <Tanix f={f} x={540} y={1550} s={2.6} />
      </>
    ),
  },
  {
    from: T.respuesta - 3, // plastilina on the table
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #2E4A62 0%, #1B2B3A 100%)" }} />
        <Title f={f} at={T.respuesta} top={200} size={70} text="LA RESPUESTA EMPIEZA" />
        <Title f={f} at={T.respuesta + 8} top={290} size={84} color={YEL} text="CON PLASTILINA" />
        {["#D64545", "#F2C14E", "#5EC8F2", "#3CF08A", "#6B3E1F", "#C77DFF"].map((c, i) => (
          <div key={c} style={{ position: "absolute", left: 90 + i * 150, top: 560 + (i % 2) * 70, width: 130, height: 130, ...clay(c), borderRadius: "50%", scale: String(pop(f, T.respuesta + 10 + i * 4)), translate: `0 ${Math.sin(f / 8 + i) * 8}px` }} />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 800, height: 60, background: "#8B5A2B", boxShadow: `0 8px 0 ${INK}` }} />
        <Tanix f={f} x={540} y={1560} s={2.4} />
      </>
    ),
  },
  { from: T.imagina - 3, draw: (f) => (<><Clay f={f} /><Tanix f={f} x={880} y={1600} s={1.8} /></>) },
  { from: T.css1 - 3, draw: (f) => (<><Clay f={f} /><Tanix f={f} x={180} y={1600} s={1.8} /></>) },
  { from: T.js1 - 3, draw: (f) => (<><Clay f={f} /><Tanix f={f} x={880} y={1600} s={1.8} /></>) },
  {
    from: T.asi - 3, // the house = a web page
    draw: (f) => (
      <>
        <Clay f={f} />
        <Browser x={660} y={370} w={380} h={250} url="mi-casa.html">
          <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: 16 }}>
            <div style={{ height: 30, background: C_HTML }} />
            <div style={{ height: 70, background: C_CSS }} />
            <div style={{ width: 140, height: 44, background: C_JS, border: `4px solid ${INK}`, fontFamily: px, fontSize: 26, textAlign: "center", lineHeight: "36px" }}>clic</div>
          </div>
        </Browser>
        <Tanix f={f} x={180} y={1600} s={1.8} />
      </>
    ),
  },
  {
    from: T.pero - 3, // the store has hundreds of pieces
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#F1F2F6" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 120, background: WINE, display: "flex", alignItems: "center", gap: 40, padding: "0 40px", fontFamily: px, fontSize: 40, color: "#FFFFFF" }}>
          {["Inicio", "Productos", "Carrito", "Cuenta"].map((t) => <span key={t}>{t}</span>)}
        </div>
        <div style={{ position: "absolute", left: 40, top: 160, width: 1000, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, translate: `0 ${-interpolate(f, [T.pero, T.lego], [0, 260], clamp)}px` }}>
          {Array.from({ length: 15 }, (_, i) => (
            <div key={i} style={{ height: 300, background: "#FFFFFF", border: `5px solid ${INK}`, boxShadow: `6px 6px 0 ${INK}`, padding: 14, opacity: pop(f, T.pero + i * 2) }}>
              <div style={{ height: 150, background: ["#D8DCE6", "#F6D6DE", "#D6EEF6"][i % 3] }} />
              <div style={{ height: 16, background: "#C3C8D4", marginTop: 14 }} />
              <div style={{ marginTop: 18, height: 50, background: WINE, fontFamily: px, fontSize: 28, color: "#FFFFFF", textAlign: "center", lineHeight: "50px" }}>Comprar</div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1000, bottom: 0, background: "linear-gradient(180deg, rgba(7,6,10,0) 0%, rgba(7,6,10,0.85) 25%)" }} />
        <Title f={f} at={T.pero + 20} top={1080} size={64} color={YEL} text="BOTONES, TARJETAS, MENÚS…" />
        <Tanix f={f} x={540} y={1560} s={2.2} />
      </>
    ),
  },
  {
    from: T.lego - 3, // one brick, used many times
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFE9A8 0%, #F6C453 100%)" }} />
        <Title f={f} at={T.lego} top={170} size={68} color={INK} text="UNA PIEZA…" />
        <Brick f={f} at={T.lego + 4} x={430} y={330} color="#E3342F" />
        {f >= T.lego + 12 ? <Title f={f} at={T.lego + 12} top={560} size={68} color={WINE} text="…MUCHAS VECES" /> : null}
        {Array.from({ length: 8 }, (_, i) => (
          <Brick key={i} f={f} at={T.lego + 14 + i * 3} x={70 + (i % 4) * 240} y={720 + Math.floor(i / 4) * 170} color={["#E3342F", "#2D7FF9", "#38C172", "#F6993F"][i % 4]} s={0.95} />
        ))}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1500, bottom: 0, background: "linear-gradient(180deg, rgba(7,6,10,0) 0%, rgba(7,6,10,0.8) 30%)" }} />
        <Tanix f={f} x={540} y={1570} s={2} />
      </>
    ),
  },
  {
    from: T.react1 - 3, // React: a JavaScript library for interfaces
    draw: (f) => {
      const comps: [string, number][] = [["<Boton />", T.cBoton], ["<Menu />", T.cMenu], ["<Tarjeta />", T.cTarjeta], ["<Carrito />", T.cTarjeta + 12]];
      return (
        <>
          <Holo f={f} bottom="#0A2A3A" />
          <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
            <Word f={f} at={T.react1} text="REACT" color={C_REACT} size={110} dark />
          </div>
          <Title f={f} at={T.react1 + 20} top={350} size={50} color={C_REACT} text="biblioteca de JavaScript para interfaces" />
          {f >= T.comps ? <Title f={f} at={T.comps} top={500} size={58} text="COMPONENTES REUTILIZABLES" /> : null}
          {comps.map(([t, at], i) => (
            <Panel key={t} f={f} at={at} x={70 + (i % 2) * 490} y={630 + Math.floor(i / 2) * 170} w={450} h={130} color={C_REACT}>
              <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontSize: 44, color: "#FFFFFF" }}>{t}</div>
            </Panel>
          ))}
          <Tanix f={f} x={540} y={1570} s={2} />
        </>
      );
    },
  },
  {
    from: T.funcion - 3, // real code + its result
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#0D1117" }} />
        <CodeBox f={f} at={T.funcion} x={40} y={150} w={1000} size={38} title="Saludo.jsx" lines={[
          ["function Saludo() {", T.funcion, C_REACT],
          ['  return <h1>¡Hola, Tanix!</h1>;', T.funcion + 10, "#FFFFFF"],
          ["}", T.funcion + 14, C_REACT],
          ["", T.funcion],
          ["<Saludo />", T.tres + 2, YEL],
          ["<Saludo />", T.tres + 8, YEL],
          ["<Saludo />", T.tres + 14, YEL],
        ]} />
        <Browser x={140} y={780} w={800} h={380} url="localhost:3000">
          <div style={{ padding: "10px 30px" }}>
            {[0, 1, 2].map((k) => (
              <div key={k} style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: INK, opacity: f >= T.sale + k * 6 ? 1 : 0, translate: `0 ${interpolate(f, [T.sale + k * 6, T.sale + k * 6 + 6], [20, 0], clamp)}px` }}>¡Hola, Tanix!</div>
            ))}
          </div>
        </Browser>
        <Tanix f={f} x={900} y={1580} s={1.8} />
      </>
    ),
  },
  {
    from: T.arreglo - 3, // fix the component once → all 20 pages are fixed
    draw: (f) => (
      <>
        <Holo f={f} bottom="#0A2A16" />
        <Title f={f} at={T.arreglo} top={150} size={62} color={GREEN} text="ARREGLO <Menu /> UNA VEZ…" />
        <Pages f={f} from={T.arreglo - 40} fixedAll={T.todas - 10} alarm={T.arreglo - 60} />
        <Tanix f={f} x={880} y={1600} s={1.6} />
      </>
    ),
  },
  {
    from: T.pero2 - 3, // a full store needs more
    draw: (f) => {
      const needs: [string, number][] = [["PÁGINAS", T.nPaginas], ["NAVEGACIÓN", T.nNav], ["DATOS", T.nDatos], ["SERVIDOR", T.nServidor]];
      return (
        <>
          <Foto src="react-next/celular.jpg" f={f} at={T.pero2} dark={0.65} />
          <Title f={f} at={T.pero2} top={150} size={64} text="UNA TIENDA COMPLETA NECESITA" />
          {needs.map(([t, at], i) => (
            <div key={t} style={{ position: "absolute", left: 90 + (i % 2) * 120, top: 330 + i * 140 }}>
              <Word f={f} at={at} text={t} color={[PINK, CYAN, YEL, GREEN][i]} size={64} dark={i > 0} tilt={i % 2 ? 2 : -2} />
            </div>
          ))}
          <Tanix f={f} x={850} y={1570} s={2} />
        </>
      );
    },
  },
  {
    from: T.next1 - 3, // Next.js is built on top of React
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#000000" }} />
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.12) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
          <Word f={f} at={T.next1} text="NEXT.JS" color="#FFFFFF" size={110} dark />
        </div>
        <Title f={f} at={T.next1 + 25} top={370} size={60} text="UN FRAMEWORK" />
        <Panel f={f} at={T.next1 + 12} x={190} y={560} w={700} h={170} color="#FFFFFF">
          <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 56, color: "#FFFFFF" }}>Next.js</div>
        </Panel>
        <Panel f={f} at={T.sobre} x={190} y={750} w={700} h={170} color={C_REACT}>
          <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 56, color: C_REACT }}>React (la base)</div>
        </Panel>
        <Tanix f={f} x={540} y={1580} s={2.1} />
      </>
    ),
  },
  {
    from: T.biblio - 3, // library vs framework
    draw: (f) => (
      <>
        <Holo f={f} bottom="#1A1030" />
        <Panel f={f} at={T.biblio} x={50} y={170} w={470} h={820} color={C_REACT}>
          <div style={{ padding: 22, fontFamily: px, fontSize: 44, color: C_REACT }}>BIBLIOTECA</div>
          <div style={{ padding: "0 22px", fontFamily: sans, fontWeight: 700, fontSize: 36, color: "#FFFFFF" }}>tú decides cómo organizar todo</div>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 40 + ((i * 131) % 330), top: 330 + ((i * 97) % 400), width: 90, height: 60, background: [PINK, YEL, GREEN][i % 3], border: `4px solid ${INK}`, rotate: `${Math.sin(f / 12 + i) * 20}deg` }} />
          ))}
        </Panel>
        <Panel f={f} at={T.framework2} x={560} y={170} w={470} h={820} color="#FFFFFF">
          <div style={{ padding: 22, fontFamily: px, fontSize: 44, color: "#FFFFFF" }}>FRAMEWORK</div>
          <div style={{ padding: "0 22px", fontFamily: sans, fontWeight: 700, fontSize: 36, color: "#FFFFFF" }}>te da la estructura</div>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 50 + (i % 2) * 190, top: 330 + Math.floor(i / 2) * 140, width: 170, height: 110, border: "4px dashed rgba(255,255,255,0.5)" }}>
              <div style={{ margin: 18, height: 66, background: [PINK, YEL, GREEN][i % 3], border: `4px solid ${INK}`, scale: String(pop(f, T.framework2 + 10 + i * 4)) }} />
            </div>
          ))}
        </Panel>
        <Tanix f={f} x={540} y={1590} s={1.9} />
      </>
    ),
  },
  {
    from: T.carpeta - 3, // folder app/productos/page.js → /productos
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#0D1117" }} />
        <CodeBox f={f} at={T.carpeta} x={60} y={160} w={960} size={44} title="mi-tienda/" lines={[
          ["app/", T.carpeta, "#8FA3B8"],
          ["  productos/", T.fProductos, YEL],
          ["    page.js", T.page, GREEN],
        ]} />
        <Browser x={90} y={620} w={900} h={520} url={f >= T.barra ? "mitienda.com/productos" : "mitienda.com"}>
          {f >= T.barra ? (
            <div style={{ padding: 24 }}>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 56, color: INK }}>Productos</div>
              <div style={{ display: "flex", gap: 18, marginTop: 20 }}>
                {[0, 1, 2].map((k) => <div key={k} style={{ flex: 1, height: 260, background: ["#D8DCE6", "#F6D6DE", "#D6EEF6"][k], border: `4px solid ${INK}`, scale: String(pop(f, T.barra + 4 + k * 4)) }} />)}
              </div>
            </div>
          ) : null}
        </Browser>
        <Tanix f={f} x={900} y={1590} s={1.8} />
      </>
    ),
  },
  {
    from: T.entonces - 3,
    draw: (f) => (
      <>
        <Foto src="react-next/css.jpg" f={f} at={T.entonces} dark={0.7} />
        <Title f={f} at={T.entonces} top={220} size={72} text="¿DEJAMOS DE USAR" />
        <Title f={f} at={T.entonces + 8} top={310} size={96} color={YEL} text="HTML Y CSS?" />
        {f >= T.paraNada ? (
          <div style={{ position: "absolute", left: 170, top: 520, padding: "12px 34px", background: GREEN, border: `8px solid ${INK}`, fontFamily: px, fontWeight: 700, fontSize: 100, color: INK, rotate: "-6deg", scale: String(pop(f, T.paraNada)) }}>¡PARA NADA!</div>
        ) : null}
        <Tanix f={f} x={540} y={1550} s={2.5} />
      </>
    ),
  },
  {
    from: T.jsx - 3, // JSX looks like HTML; CSS still designs
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#0D1117" }} />
        <CodeBox f={f} at={T.jsx} x={40} y={150} w={1000} size={34} title="Boton.jsx (JSX)" lines={[
          ["function Boton() {", T.jsx, C_REACT],
          ['  return <button className="comprar">', T.jsx + 8, C_HTML],
          ["    Comprar", T.jsx + 8, "#FFFFFF"],
          ["  </button>;", T.jsx + 8, C_HTML],
          ["}", T.jsx + 12, C_REACT],
        ]} />
        <CodeBox f={f} at={T.css2} x={40} y={600} w={1000} size={34} title="estilos.css" lines={[
          [".comprar {", T.css2, C_CSS],
          ["  background: #7B1E33;", T.css2 + 6, "#FFFFFF"],
          ["  border-radius: 12px;", T.css2 + 10, "#FFFFFF"],
          ["}", T.css2 + 12, C_CSS],
        ]} />
        <div style={{ position: "absolute", left: 90, top: 1010, padding: "22px 60px", fontFamily: sans, fontWeight: 800, fontSize: 56, color: "#FFFFFF", background: f >= T.css2 + 14 ? WINE : "#DDDDDD", border: `4px solid ${INK}`, borderRadius: f >= T.css2 + 14 ? 12 : 0, opacity: f >= T.jsx + 16 ? 1 : 0 }}>Comprar</div>
        <Tanix f={f} x={850} y={1590} s={1.8} />
      </>
    ),
  },
  {
    from: T.reemplazan - 3, // they work together
    draw: (f) => {
      const cols: [string, string, string, boolean][] = [["HTML Y CSS", "estructura y diseño", C_HTML, false], ["REACT", "componentes reutilizables", C_REACT, true], ["NEXT.JS", "app completa sobre React", "#FFFFFF", true]];
      const join = interpolate(f, [T.juntas, T.juntas + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      return (
        <>
          <Holo f={f} />
          <Title f={f} at={T.reemplazan} top={150} size={64} text="NO SE REEMPLAZAN" />
          {f >= T.juntas ? <Title f={f} at={T.juntas} top={240} size={76} color={YEL} text="TRABAJAN JUNTAS" /> : null}
          {cols.map(([t, d, c, dark], i) => (
            <div key={t} style={{ position: "absolute", left: 40 + i * 340 + (1 - i) * 300 * join * 0, top: 420 + i * 0, width: 320, height: 520 - 0, translate: `${(1 - i) * 30 * join}px ${i * 0}px` }}>
              <Panel f={f} at={T.reemplazan - 3 + i * 3} x={0} y={0} w={320} h={520} color={c}>
                <div style={{ padding: 18, fontFamily: px, fontSize: 44, color: c }}>{t}</div>
                <div style={{ padding: "0 18px", fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#FFFFFF" }}>{d}</div>
                <div style={{ position: "absolute", left: 18, right: 18, bottom: 18, height: 120, background: c, opacity: 0.85, border: `4px solid ${INK}`, color: dark ? INK : "#FFFFFF" }} />
              </Panel>
            </div>
          ))}
          <div style={{ position: "absolute", left: 40, right: 40, top: 980, height: 20, background: YEL, scale: `${join} 1`, boxShadow: `0 0 20px ${YEL}` }} />
          <Tanix f={f} x={540} y={1580} s={2} />
        </>
      );
    },
  },
  {
    from: T.venta - 3, // custom web stores by TanoSoft
    draw: (f) => (
      <>
        <Foto src="react-next/web.jpg" f={f} at={T.venta} dark={0.65} blur={2} />
        <Browser x={70} y={170} w={940} h={700} url="tutienda.com" border={CYAN}>
          <div style={{ height: 90, background: WINE, display: "flex", alignItems: "center", paddingLeft: 26, fontFamily: px, fontSize: 44, color: "#FFFFFF" }}>Tu tienda, hecha por TanoSoft</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, padding: 22 }}>
            {Array.from({ length: 6 }, (_, k) => (
              <div key={k} style={{ height: 210, background: "#F1F2F6", border: `4px solid ${INK}`, padding: 10, scale: String(pop(f, T.venta + 6 + k * 3)) }}>
                <div style={{ height: 120, background: ["#D8DCE6", "#F6D6DE", "#D6EEF6"][k % 3] }} />
                <div style={{ marginTop: 12, height: 44, background: WINE }} />
              </div>
            ))}
          </div>
        </Browser>
        <div style={{ position: "absolute", left: 90, top: 900, fontFamily: px, fontWeight: 700, fontSize: 76, color: YEL, textShadow: `6px 6px 0 ${INK}`, scale: String(pop(f, T.venta + 30)) }}>A TU MEDIDA</div>
        <Tanix f={f} x={820} y={1580} s={2.2} />
      </>
    ),
  },
  {
    from: T.reto - 3, // the challenge, held still
    draw: (f) => {
      const opts: [string, string, number, boolean][] = [["A", "HTML, CSS y JavaScript", T.oHtml, false], ["B", "React", T.oReact, true], ["C", "Next.js", T.oNext, true]];
      return (
        <>
          <Holo f={f} bottom="#2A2208" />
          <Title f={f} at={T.reto} top={140} size={80} color={YEL} text="TE PONGO A PRUEBA" />
          <Panel f={f} at={T.reto + 20} x={60} y={280} w={960} h={300} color={YEL}>
            <div style={{ padding: "26px 34px", fontFamily: sans, fontWeight: 800, fontSize: 58, lineHeight: 1.15, color: "#FFFFFF" }}>Si tuvieras que construir una tienda virtual, ¿con qué empezarías y por qué?</div>
          </Panel>
          {opts.map(([l, t, at, dark], i) => (
            <div key={l} style={{ position: "absolute", left: 60, top: 640 + i * 150, width: 960, height: 120, display: "flex", alignItems: "center", gap: 24, background: "rgba(10,20,30,0.85)", border: `5px solid ${[C_HTML, C_REACT, "#FFFFFF"][i]}`, opacity: f >= at ? 1 : 0, scale: String(pop(f, at)) }}>
              <div style={{ width: 120, height: "100%", background: [C_HTML, C_REACT, "#FFFFFF"][i], color: dark ? INK : "#FFFFFF", fontFamily: px, fontSize: 70, display: "flex", alignItems: "center", justifyContent: "center" }}>{l}</div>
              <div style={{ fontFamily: px, fontSize: 54, color: "#FFFFFF" }}>{t}</div>
            </div>
          ))}
          <Tanix f={f} x={540} y={1590} s={1.9} />
        </>
      );
    },
  },
  {
    from: T.dejame - 3,
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <CommentBubble text="Yo empezaría con ___ porque ___" user="tu_comentario" x={540} y={330} at={T.dejame + 8} color={PINK} tilt={-2} width={820} />
        {f >= T.like ? <Title f={f} at={T.like} top={620} size={80} color={YEL} text="¡DALE LIKE Y SÍGUENOS!" /> : null}
        <Tanix f={f} x={540} y={1560} s={2.5} />
      </>
    ),
  },
  {
    from: VOICE_END, // logo + TANIX waving goodbye
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <PixelFx fx={sunburst} x={540} y={620} scale={9} at={VOICE_END} opts={{ palette: ["#3a0c18", WINE, "#c0365a", PINK, "#ffb3cf", "#fff0f6", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 620, translate: "-50% -50%", scale: String(pop(f, VOICE_END, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={280} />
          </div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={72} text="¿Y TÚ, CON CUÁL" />
        <Title f={f} at={VOICE_END + 16} top={870} size={72} color={YEL} text="EMPEZARÍAS?" />
        <PixelFx fx={confetti} x={540} y={800} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1800} s={2.25} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

const Glitch: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -1 || t > 4) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 7 }, (_, i) => {
        const r = ((i * 7919 + (t + 3) * 104729) % 1000) / 1000;
        return <div key={i} style={{ position: "absolute", left: r * 200 - 100, top: r * 1900, width: 1300, height: 16 + r * 70, background: i % 3 === 0 ? PINK : i % 3 === 1 ? CYAN : INK, opacity: 0.75, mixBlendMode: i % 3 === 2 ? "normal" : "screen" }} />;
      })}
    </AbsoluteFill>
  );
};

export const TanixReactNext: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <Glitch key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 54, opacity: 0.7 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-react-next/voz.wav")} />
      <Audio src={staticFile("music/funky.mp3")} volume={(fr) => interpolate(fr, [0, 20, TANIX_REACT_NEXT_TOTAL - 50, TANIX_REACT_NEXT_TOTAL], [0, 0.1, 0.1, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 2} src="whoosh_1.wav" volume={0.16} />)}
      <Sfx at={T.encargo} src="notify_1.wav" volume={0.45} />
      <Sfx at={T.espera} src="glitch_1.wav" volume={0.4} />
      <Sfx at={T.paredes} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.abrir} src="click_1.wav" volume={0.4} />
      <Sfx at={T.boton} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.todas} src="riser_1.wav" volume={0.25} />
      <Sfx at={T.funcion} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.paraNada} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.dejame + 8} src="notify_2.wav" volume={0.35} />
    </AbsoluteFill>
  );
};

// First frame (cover): the question + TANIX thinking + the two names.
export const MiniTanixReactNext: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <Img src={staticFile("react-next/web.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.45)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: px, fontWeight: 700, lineHeight: 1.0, textShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ fontSize: 80, color: "#FFFFFF" }}>¿HTML Y CSS ESTÁN</div>
      <div style={{ fontSize: 110, color: YEL }}>PASADOS DE MODA?</div>
    </div>
    <div style={{ position: "absolute", left: 30, right: 30, top: 420, textAlign: "center" }}>
      {[["REACT", C_REACT, INK, -4], ["NEXT.JS", "#111111", "#FFFFFF", 3]].map(([t, bg, c, r]) => (
        <div key={t as string} style={{ display: "inline-block", margin: "10px 14px", padding: "6px 26px", background: bg as string, color: c as string, fontFamily: px, fontWeight: 700, fontSize: 90, border: `8px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, rotate: `${r}deg` }}>{t}</div>
      ))}
    </div>
    <Img src={staticFile("tanix/v2/pose-11.png")} style={{ position: "absolute", left: 540, bottom: 380, translate: "-50% 0", scale: "2.8", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 54 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
