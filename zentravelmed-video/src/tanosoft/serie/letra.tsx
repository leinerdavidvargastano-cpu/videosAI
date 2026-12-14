// TanoSoft: why typography sells too (user's request, 2026-12-13; promised in the colour video).
// TANIX teaching method: the lawyer's card in Comic Sans → plastilina (PELIGRO rounded vs sharp) →
// road signs and menus → serif / sans serif / script → 3 rules (2 fonts, 16 px, 45–75 characters) →
// CSS font-family → TANIX's mistake (script button on a phone) and fix → the dog behind Comic Sans
// → gift: 3 Google Fonts pairs → challenge. Every idea is SHOWN with the real typefaces.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadSource } from "@remotion/google-fonts/SourceSans3";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadOpenSans } from "@remotion/google-fonts/OpenSans";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadRoboto } from "@remotion/google-fonts/Roboto";
import { loadFont as loadComicNeue } from "@remotion/google-fonts/ComicNeue";
import { loadFont as loadGreatVibes } from "@remotion/google-fonts/GreatVibes";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import * as sunburst from "pixelfx/fx/holy/sunburst";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-letra.json";
import { clamp, TanoMark } from "../gitgithub";

const L = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
const mono = loadJetBrains("normal", { weights: ["500"], ...L }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], ...L }).fontFamily;
const playfair = loadPlayfair("normal", { weights: ["400", "700", "900"], ...L }).fontFamily;
const source = loadSource("normal", { weights: ["400", "700"], ...L }).fontFamily;
const montserrat = loadMontserrat("normal", { weights: ["400", "800"], ...L }).fontFamily;
const opensans = loadOpenSans("normal", { weights: ["400"], ...L }).fontFamily;
const bebas = loadBebas("normal", { weights: ["400"], ...L }).fontFamily;
const roboto = loadRoboto("normal", { weights: ["400"], ...L }).fontFamily;
const comicNeue = loadComicNeue("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily;
const vibes = loadGreatVibes("normal", { weights: ["400"], ...L }).fontFamily;
const fredoka = loadFredoka("normal", { weights: ["700"], ...L }).fontFamily;
const anton = loadAnton("normal", { weights: ["400"], ...L }).fontFamily;
// Comic Sans is a Windows system font; Comic Neue is the free fallback
const COMIC = `"Comic Sans MS", "Comic Sans", ${comicNeue}`;
const TIMES = `"Times New Roman", Times, ${playfair}`;

const INK = "#07060A";
const WINE = "#7B1E33";
const YEL = "#FFC72C";
const RED = "#FF4A4A";
const GREEN = "#3CF08A";
const CYAN = "#3CE0FF";
const PAPER = "#F7F3EA";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const LETRA_TOTAL = VOICE_END + END_HOLD;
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
  ves: cue("¿La"), letra0: cue("letra"), un: cue("Un"), moderno: cue("moderno"), creativo: cue("creativo"), comic0: cue("Comic"),
  llamo: cue("llamó"), ningun: cue("ningún"), serio: cue("serio"),
  y1: cue("Y"), nacio0: cue("nació"), perro0: cue("perro"),
  mira: cue("Mira"), peligro: cue("peligro"), redonditas: cue("redonditas"), afiladas: cue("afiladas"), asusta: cue("asusta"), habla: cue("habla"),
  carretera: cue("carretera"), grandes: cue("grandes"), velocidad: cue("velocidad"), fijate: cue("fíjate"), elegante: cue("elegante"), hamburguesas: cue("hamburguesas"),
  esto: cue("Esto"), tipografia: cue("tipografía"), tres0: cue("tres"), serif: cue("Serif"), piecitos: cue("piecitos"), clasica: cue("clásica"),
  sans: cue("Sans"), moderna: cue("moderna"), apps: cue("apps"), manuscrita: cue("manuscrita"), titulo: cue("título"), parrafo: cue("párrafo"),
  si: cue("Si"), sigue: cue("sigue"),
  reglas: cue("reglas"), una: cue("Una"), maximo: cue("máximo"), textoR: cue("texto"), dos: cue("Dos"), dieciseis: cue("dieciséis"), bajes: cue("bajes"),
  tresR: cue("Tres"), eternas: cue("eternas"), cortitas: cue("cortitas"), libro: cue("libro"), cuarenta: cue("cuarenta"), setenta: cue("setenta"),
  codigo: cue("código"), css: cue("CSS"), font: cue("font-family"), alTexto: cue("texto"), dieciseis2: cue("dieciséis"), titulos: cue("títulos"), cambio: cue("Cambio"), mira2: cue("mira"), elegante2: cue("elegante"),
  aqui: cue("aquí"), equivocar: cue("equivocar"), boton: cue("botón"), computador: cue("computador"), celular: cue("celular"), nadie: cue("nadie"), cambie: cue("cambié"), lee: cue("lee"),
  abogado2: cue("abogado"), rehice: cue("rehíce"), volvio: cue("volvió"), pagina: cue("página"),
  elPerro: cue("¿Y"), mil: cue("mil"), connare: cue("Vincent"), perrito: cue("perrito"), globos: cue("globos"), times: cue("Times"), periodico: cue("periódico"), dibujo: cue("dibujó"), nacio: cue("nació"),
  tanosoft: cue("TanoSoft"), medida: cue("medida"),
  te: cue("Te"), parejas: cue("parejas"), pantallazo: cue("pantallazo"),
  reto: cue("Tu"), funeraria: cue("funeraria"), heladeria: cue("heladería"),
  proximo: cue("próximo"), blanco: cue("blanco"), sigue2: cue("Sigue"),
};

const POSES: [number, number][] = [
  [0, 11], [T.letra0, 2], [T.un, 5], [T.creativo, 13], [T.llamo, 9], [T.y1, 7], [T.mira, 6], [T.asusta, 9], [T.habla, 12],
  [T.carretera, 6], [T.esto, 5], [T.serif, 6], [T.manuscrita, 13], [T.si, 18], [T.reglas, 12], [T.codigo, 5], [T.mira2, 15],
  [T.aqui, 9], [T.cambie, 4], [T.abogado2, 6], [T.volvio, 21], [T.elPerro, 11], [T.nacio, 7], [T.tanosoft, 17], [T.te, 22],
  [T.reto, 2], [T.proximo, 6], [T.sigue2, 4], [VOICE_END, 21],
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
const ease = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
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
// wooden desk
const Desk: React.FC = () => (
  <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, #6B4423 0 120px, #73492A 120px 240px)" }}>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 35%, rgba(255,220,160,0.35) 0%, transparent 65%)" }} />
  </AbsoluteFill>
);

// business card of the lawyer, in any font
const Card: React.FC<{ f: number; at: number; x: number; y: number; font: string; tilt?: number; s?: number; bold?: boolean }> = ({ f, at, x, y, font, tilt = -3, s = 1, bold }) => {
  const p = pop(f, at, 12);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 900, height: 520, scale: String(p * s), opacity: vis(p), rotate: `${tilt}deg`, background: font === COMIC ? "#FFFFFF" : PAPER, border: `6px solid ${INK}`, boxShadow: `16px 16px 0 rgba(0,0,0,0.45)`, padding: "60px 70px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: font, fontSize: 78, fontWeight: bold ? 700 : 400, color: font === COMIC ? "#1C64F2" : INK, lineHeight: 1.05 }}>Martín Rojas</div>
      <div style={{ fontFamily: font, fontSize: 44, color: font === COMIC ? "#E0245E" : WINE, marginTop: 14, letterSpacing: font === COMIC ? 0 : 6 }}>{font === COMIC ? "Abogado :)" : "ABOGADO"}</div>
      <div style={{ height: 4, width: 220, background: font === COMIC ? "#F4B400" : WINE, margin: "34px 0" }} />
      <div style={{ fontFamily: font, fontSize: 36, color: "#444" }}>Derecho civil y de familia</div>
      <div style={{ fontFamily: font, fontSize: 36, color: "#444", marginTop: 8 }}>Medellín</div>
    </div>
  );
};

// clay letters
const ClayWord: React.FC<{ f: number; at: number; text: string; font: string; color: string; y: number; size: number; sharp?: boolean; shake?: number }> = ({ f, at, text, font, color, y, size, sharp, shake = 0 }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", translate: `${shake ? Math.sin(f * 2.3) * shake : 0}px 0` }}>
    {text.split("").map((ch, i) => {
      const p = pop(f, at + i * 2, 10);
      return (
        <span key={i} style={{ display: "inline-block", fontFamily: font, fontSize: size, color, scale: String(p), opacity: vis(p), rotate: `${sharp ? (i % 2 ? 4 : -4) : Math.sin(i) * 4}deg`, textShadow: sharp ? `5px 5px 0 ${INK}, 10px 10px 0 rgba(0,0,0,0.3)` : `inset 0 0 0 #000, 0 10px 0 rgba(0,0,0,0.3), -4px -4px 0 rgba(255,255,255,0.35)`, WebkitTextStroke: sharp ? `3px ${INK}` : "0", margin: "0 2px" }}>{ch}</span>
      );
    })}
  </div>
);

// phone frame
const Phone: React.FC<{ x: number; y: number; w: number; children?: React.ReactNode }> = ({ x, y, w, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 1.95, background: "#0E0E12", borderRadius: 60, border: `8px solid ${INK}`, boxShadow: `14px 14px 0 rgba(0,0,0,0.5)`, padding: 22, boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: 40, overflow: "hidden", position: "relative" }}>{children}</div>
  </div>
);

type Seg = [string, string?];
const CodeBox: React.FC<{ f: number; at: number; x: number; y: number; w: number; lines: { at: number; segs: Seg[] }[]; size?: number }> = ({ f, at, x, y, w, lines, size = 32 }) => {
  const p = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, scale: String(p), opacity: vis(p), background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, boxShadow: `12px 12px 0 ${INK}`, padding: "18px 26px 22px", boxSizing: "border-box" }}>
      <div style={{ fontFamily: mono, fontSize: 22, color: "#8A8799", marginBottom: 10 }}>estilos.css</div>
      {lines.map((l, i) => (
        <div key={i} style={{ fontFamily: mono, fontSize: size, lineHeight: 1.5, whiteSpace: "pre", color: "#EDEAF5", fontVariantLigatures: "none", opacity: f >= l.at ? 1 : 0 }}>
          {l.segs.map(([t, c], k) => <span key={k} style={{ color: c ?? "#EDEAF5" }}>{t}</span>)}
        </div>
      ))}
    </div>
  );
};

const LOREM = "Hacemos pan con masa madre todos los días, desde las cinco de la mañana, para que llegue tibio a tu mesa.";

type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // the card in Comic Sans
    draw: (f) => (
      <>
        <Desk />
        <Card f={f} at={0} x={90} y={420} font={COMIC} bold />
        {f >= T.letra0 ? <div style={{ position: "absolute", left: 120, top: 440, width: 860, height: 220, borderRadius: "50%", border: `10px solid ${RED}`, rotate: "-4deg", scale: String(pop(f, T.letra0)) }} /> : null}
        <Title f={f} at={T.ves} top={180} size={78} text="¿QUÉ ESTÁ MAL?" />
        <Title f={f} at={T.letra0} top={1080} size={110} color={RED} text="LA LETRA" />
      </>
    ),
  },
  {
    from: T.un - 3, // TANIX designing it
    draw: (f) => (
      <>
        <Bg f={f} tone="#20304A" />
        <Title f={f} at={T.un} top={140} size={70} text="EL ENCARGO" />
        <Title f={f} at={T.moderno} top={240} size={50} color={CYAN} text="«quiero verme moderno»" font={sans} />
        <Card f={f} at={T.un + 4} x={140} y={380} font={COMIC} tilt={2} s={0.88} bold />
        {f >= T.comic0 ? <div style={{ position: "absolute", left: 560, top: 830, padding: "8px 24px", background: YEL, border: `5px solid ${INK}`, fontFamily: COMIC, fontWeight: 700, fontSize: 50, color: INK, rotate: "6deg", scale: String(pop(f, T.comic0)) }}>Comic Sans</div> : null}
        <Tanix f={f} x={300} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.llamo - 6, // the angry call
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A0A10" />
        <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% 0", fontSize: 220, rotate: `${Math.sin(f * 1.5) * 10}deg` }}>📞</div>
        <div style={{ position: "absolute", left: 80, top: 650, width: 920, padding: "34px 40px", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 40, boxShadow: `12px 12px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 54, color: INK, scale: String(pop(f, T.ningun)), opacity: vis(pop(f, T.ningun)) }}>
          «Ningún cliente me toma en serio.»
        </div>
        {f >= T.serio ? [0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 160 + i * 300, top: 1000 + (i % 2) * 40, fontSize: 130, scale: String(pop(f, T.serio + i * 4)) }}>😂</div>) : null}
        <Tanix f={f} x={540} y={1580} s={1.1} />
      </>
    ),
  },
  {
    from: T.y1 - 3, // curiosity: a talking dog
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A2410" />
        <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% 0", fontSize: 340, filter: "brightness(0) invert(1)", scale: String(pop(f, T.y1, 12)) }}>🐕</div>
        <div style={{ position: "absolute", left: 620, top: 340, width: 300, height: 200, background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 40, fontFamily: px, fontSize: 130, color: INK, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.perro0 + 8)) }}>?</div>
        <Title f={f} at={T.nacio0} top={150} size={66} text="ESA LETRA NACIÓ POR..." />
        <Title f={f} at={T.perro0} top={980} size={84} color={YEL} text="UN PERRO QUE HABLABA" />
      </>
    ),
  },
  {
    from: T.mira - 3, // plastilina: PELIGRO rounded vs sharp
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #6E8FA6 0%, #3E5A6E 100%)" }} />
        <Title f={f} at={T.mira} top={140} size={64} text="DOS PALABRAS DE PLASTILINA" />
        <ClayWord f={f} at={T.redonditas} text="peligro" font={fredoka} color="#FF9AC0" y={360} size={190} />
        <ClayWord f={f} at={T.afiladas} text="PELIGRO" font={anton} color="#E8262B" y={720} size={230} sharp shake={f >= T.asusta ? 6 : 0} />
        {f >= T.asusta ? <div style={{ position: "absolute", left: 780, top: 1050, fontSize: 130, scale: String(pop(f, T.asusta)) }}>😱</div> : null}
        {f >= T.asusta ? <div style={{ position: "absolute", left: 780, top: 560, fontSize: 100, scale: String(pop(f, T.asusta + 4)) }}>🙂</div> : null}
        <Title f={f} at={T.habla} top={1240} size={60} color={YEL} text="LA LETRA HABLA ANTES" />
      </>
    ),
  },
  {
    from: T.carretera - 3, // road sign at speed
    draw: (f) => {
      const z = interpolate(f, [T.carretera, T.fijate], [0.6, 1.25], clamp);
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #8EC5E8 0%, #CDE7F5 45%, #4D7A3A 45%, #3A5E2B 100%)" }} />
          <svg width="1080" height="1920" style={{ position: "absolute" }}>
            <polygon points="440,860 640,860 1080,1920 0,1920" fill="#3A3D42" />
            {[0, 1, 2, 3, 4].map((i) => { const k = ((f * 0.06 + i / 5) % 1); return <rect key={i} x={540 - 6 - k * 30} y={860 + k * k * 1060} width={12 + k * 60} height={20 + k * 120} fill="#F2F2F2" />; })}
          </svg>
          <div style={{ position: "absolute", left: 540, top: 470, translate: "-50% -50%", scale: String(z), width: 760, padding: "30px 40px", background: "#0B6B3A", border: "10px solid #FFFFFF", borderRadius: 24, boxShadow: `0 0 0 6px ${INK}`, filter: `blur(${Math.max(0, (z - 1) * 6)}px)` }}>
            <div style={{ fontFamily: source, fontWeight: 700, fontSize: 90, color: "#FFFFFF", lineHeight: 1.05 }}>↑ Medellín</div>
            <div style={{ fontFamily: source, fontWeight: 700, fontSize: 90, color: "#FFFFFF", lineHeight: 1.05 }}>↗ Rionegro</div>
          </div>
          <Title f={f} at={T.grandes} top={1020} size={66} text="GRANDES Y SIMPLES" />
        </>
      );
    },
  },
  {
    from: T.fijate - 3, // two menus
    draw: (f) => (
      <>
        <Desk />
        <div style={{ position: "absolute", left: 50, top: 220, width: 470, height: 900, background: "#111", border: `6px solid #C9A24A`, padding: "50px 34px", boxSizing: "border-box", rotate: "-2deg", scale: String(pop(f, T.elegante)), opacity: vis(pop(f, T.elegante)) }}>
          <div style={{ fontFamily: playfair, fontStyle: "italic", fontSize: 64, color: "#E9D9A8", textAlign: "center" }}>Le Jardin</div>
          <div style={{ height: 2, background: "#C9A24A", margin: "30px 40px" }} />
          {["Risotto de hongos", "Salmón al eneldo", "Tarta de limón"].map((t) => <div key={t} style={{ fontFamily: playfair, fontSize: 38, color: "#F2EAD3", margin: "26px 0", textAlign: "center" }}>{t}</div>)}
        </div>
        <div style={{ position: "absolute", left: 560, top: 260, width: 470, height: 900, background: "#E8262B", border: `8px solid ${INK}`, padding: "40px 30px", boxSizing: "border-box", rotate: "3deg", scale: String(pop(f, T.hamburguesas)), opacity: vis(pop(f, T.hamburguesas)) }}>
          <div style={{ fontFamily: fredoka, fontSize: 86, color: YEL, textAlign: "center", textShadow: `5px 5px 0 ${INK}`, lineHeight: 1 }}>MEGA BURGER</div>
          {["DOBLE QUESO", "PAPAS XL", "MALTEADA"].map((t) => <div key={t} style={{ fontFamily: fredoka, fontSize: 52, color: "#FFFFFF", margin: "34px 0", textAlign: "center", textShadow: `4px 4px 0 ${INK}` }}>{t}</div>)}
        </div>
        <Title f={f} at={T.elegante} top={110} size={56} text="ELEGANTE  vs  HAMBURGUESAS" />
      </>
    ),
  },
  {
    from: T.esto - 3, // typography + serif
    draw: (f) => {
      const serifOn = f >= T.serif;
      return (
        <>
          <AbsoluteFill style={{ background: PAPER }} />
          {!serifOn ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 650, textAlign: "center" }}>
              {"TIPOGRAFÍA".split("").map((ch, i) => <span key={i} style={{ display: "inline-block", fontFamily: [playfair, montserrat, bebas, fredoka, vibes][i % 5], fontSize: 140, color: [WINE, INK, "#1C64F2", "#E8262B", "#0B6B3A"][i % 5], scale: String(pop(f, T.tipografia + i * 2)), opacity: vis(pop(f, T.tipografia + i * 2)) }}>{ch}</span>)}
            </div>
          ) : (
            <>
              <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: px, fontSize: 80, color: WINE }}>1. SERIF</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: playfair, fontWeight: 400, fontSize: 520, color: INK, lineHeight: 1, scale: String(pop(f, T.serif, 12)) }}>T</div>
              {f >= T.piecitos ? <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: playfair, fontSize: 520, color: RED, lineHeight: 1, clipPath: `inset(0 0 0 0)`, opacity: 0.5 + 0.5 * Math.sin((f - T.piecitos) / 4) }}>T</div> : null}
              {f >= T.piecitos ? <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontFamily: px, fontSize: 56, color: RED }}>← PIECITOS (REMATES) →</div> : null}
              {f >= T.clasica ? <div style={{ position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", fontFamily: playfair, fontSize: 80, color: WINE, scale: String(pop(f, T.clasica)) }}>clásica y seria</div> : null}
            </>
          )}
          <Title f={f} at={T.esto} top={serifOn ? -400 : 420} size={70} color={INK} text="ESTO SE LLAMA" />
        </>
      );
    },
  },
  {
    from: T.sans - 3, // sans serif
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#EEF3FA" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: px, fontSize: 80, color: "#1C64F2" }}>2. SANS SERIF</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: montserrat, fontWeight: 400, fontSize: 520, color: INK, lineHeight: 1, scale: String(pop(f, T.sans, 12)) }}>T</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", fontFamily: montserrat, fontWeight: 800, fontSize: 56, color: "#1C64F2", opacity: pop(f, T.sans + 10) }}>sin piecitos</div>
        {f >= T.apps ? (
          <div style={{ position: "absolute", left: 140, top: 1000, display: "flex", gap: 30 }}>
            {["Inicio", "Buscar", "Perfil"].map((t, i) => <div key={t} style={{ width: 240, height: 110, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 20, fontFamily: montserrat, fontWeight: 800, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.apps + i * 4)) }}>{t}</div>)}
          </div>
        ) : null}
        {f >= T.moderna ? <div style={{ position: "absolute", left: 0, right: 0, top: 1210, textAlign: "center", fontFamily: montserrat, fontWeight: 800, fontSize: 70, color: INK, scale: String(pop(f, T.moderna)) }}>limpia y moderna</div> : null}
      </>
    ),
  },
  {
    from: T.manuscrita - 6, // script: pretty title, hard paragraph
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#FBEFF3" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", fontFamily: px, fontSize: 80, color: "#C2185B" }}>3. MANUSCRITA</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: vibes, fontSize: 220, color: "#C2185B", scale: String(pop(f, T.manuscrita, 12)), opacity: vis(pop(f, T.manuscrita, 12)) }}>Dulce Hogar</div>
        {f >= T.titulo ? <div style={{ position: "absolute", left: 880, top: 560, fontSize: 90, color: "#0B8A4A", scale: String(pop(f, T.titulo + 6)) }}>✔</div> : null}
        {f >= T.parrafo - 8 ? (
          <div style={{ position: "absolute", left: 80, top: 720, width: 920, fontFamily: vibes, fontSize: 52, lineHeight: 1.2, color: "#333", opacity: pop(f, T.parrafo - 8) }}>{LOREM} {LOREM}</div>
        ) : null}
        {f >= T.parrafo ? <div style={{ position: "absolute", left: 420, top: 1120, padding: "8px 24px", background: RED, color: "#FFFFFF", fontFamily: px, fontSize: 56, rotate: "-6deg", border: `5px solid ${INK}`, scale: String(pop(f, T.parrafo)) }}>¿QUÉ DICE?</div> : null}
      </>
    ),
  },
  {
    from: T.si - 3, // follow
    draw: (f) => {
      const done = f >= T.sigue + 8;
      return (
        <>
          <Bg f={f} tone="#3A1220" />
          <div style={{ position: "absolute", left: 190, top: 380, width: 700, height: 170, borderRadius: 90, background: done ? "#2A2A33" : YEL, color: done ? "#FFFFFF" : INK, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.si) * (f >= T.sigue && f < T.sigue + 8 ? 0.93 : 1)) }}>{done ? "SIGUIENDO ✔" : "SEGUIR"}</div>
          <Title f={f} at={T.si} top={200} size={66} text="SERIE DE DISEÑO" />
          <Tanix f={f} x={540} y={1480} s={1.9} />
        </>
      );
    },
  },
  {
    from: T.reglas - 3, // rule 1: max two fonts
    draw: (f) => (
      <>
        <Bg f={f} tone="#20183A" />
        <Title f={f} at={T.reglas} top={120} size={70} color={YEL} text="3 REGLAS" />
        <Title f={f} at={T.una} top={220} size={56} text="1. MÁXIMO DOS LETRAS" />
        {f >= T.una ? (
          <div style={{ position: "absolute", left: 60, top: 360, width: 440, height: 600, background: "#FFFFFF", border: `6px solid ${INK}`, padding: 26, boxSizing: "border-box", scale: String(pop(f, T.una)) }}>
            {[[vibes, "Ofertas"], [anton, "HOY"], [COMIC, "solo por"], [playfair, "Tiempo"], [bebas, "LIMITADO"]].map(([ff, t], i) => <div key={i} style={{ fontFamily: ff, fontSize: 70, color: ["#C2185B", "#E8262B", "#1C64F2", INK, "#0B6B3A"][i], lineHeight: 1.1 }}>{t}</div>)}
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 300, color: RED, opacity: f >= T.maximo ? 0.85 : 0 }}>✘</div>
          </div>
        ) : null}
        {f >= T.maximo ? (
          <div style={{ position: "absolute", left: 560, top: 360, width: 460, height: 600, background: PAPER, border: `6px solid ${INK}`, padding: 30, boxSizing: "border-box", scale: String(pop(f, T.maximo)) }}>
            <div style={{ fontFamily: playfair, fontWeight: 700, fontSize: 70, color: WINE, lineHeight: 1 }}>Ofertas de hoy</div>
            <div style={{ fontFamily: source, fontSize: 34, color: "#333", marginTop: 24, lineHeight: 1.35 }}>Pan de masa madre y café de origen, solo esta semana.</div>
            <div style={{ position: "absolute", right: 20, bottom: 10, fontSize: 90, color: GREEN }}>✔</div>
          </div>
        ) : null}
        {f >= T.textoR ? (
          <div style={{ position: "absolute", left: 560, top: 990, width: 460, fontFamily: sans, fontSize: 34, color: "#FFFFFF", opacity: pop(f, T.textoR) }}>títulos: Playfair / texto: Source Sans</div>
        ) : null}
      </>
    ),
  },
  {
    from: T.dos - 3, // rule 2: 16 px
    draw: (f) => (
      <>
        <Bg f={f} tone="#10263E" />
        <Title f={f} at={T.dos} top={140} size={60} text="2. NO MENOS DE 16 PX" />
        {[[10, RED, "✘ 10 px"], [16, GREEN, "✔ 16 px"]].map(([s, c, l], i) => (
          <div key={i} style={{ position: "absolute", left: 60 + i * 500, top: 300 }}>
            <Phone x={0} y={0} w={460}>
              <div style={{ padding: 20, fontFamily: source, fontSize: (s as number) * 2.2, lineHeight: 1.4, color: "#222" }}>{LOREM}</div>
            </Phone>
            <div style={{ marginTop: 920, textAlign: "center", fontFamily: px, fontSize: 56, color: c as string, opacity: f >= (i ? T.dieciseis : T.dos + 10) ? 1 : 0 }}>{l as string}</div>
          </div>
        ))}
      </>
    ),
  },
  {
    from: T.tresR - 3, // rule 3: line length 45–75
    draw: (f) => {
      const n = Math.round(interpolate(f, [T.cuarenta, T.setenta + 10], [45, 75], clamp));
      return (
        <>
          <Bg f={f} tone="#14302A" />
          <Title f={f} at={T.tresR} top={120} size={56} text="3. NI LARGAS NI CORTAS" />
          <div style={{ position: "absolute", left: 30, top: 260, width: 2200, fontFamily: source, fontSize: 40, color: "#FFFFFF", whiteSpace: "nowrap", opacity: f >= T.eternas ? 1 : 0, translate: `${-interpolate(f, [T.eternas, T.eternas + 60], [0, 900], clamp)}px 0` }}>✘ {LOREM} {LOREM}</div>
          <div style={{ position: "absolute", left: 60, top: 360, width: 160, fontFamily: source, fontSize: 40, lineHeight: 1.2, color: "#FFFFFF", opacity: f >= T.cortitas ? 1 : 0 }}>✘ Hacemos pan con masa madre todos los días</div>
          {f >= T.libro ? (
            <div style={{ position: "absolute", left: 300, top: 360, width: 720, padding: 30, background: PAPER, border: `6px solid ${INK}`, scale: String(pop(f, T.libro)) }}>
              <div style={{ fontFamily: px, fontSize: 36, color: WINE }}>BRINGHURST: 45–75 CARACTERES</div>
              <div style={{ fontFamily: source, fontSize: 34, lineHeight: 1.45, color: "#222", marginTop: 16, width: "100%" }}>{LOREM} {LOREM}</div>
            </div>
          ) : null}
          {f >= T.cuarenta ? <div style={{ position: "absolute", left: 300, top: 1000, width: 720, textAlign: "center", fontFamily: px, fontSize: 120, color: GREEN, textShadow: `6px 6px 0 ${INK}` }}>{n}</div> : null}
          {f >= T.cuarenta ? <div style={{ position: "absolute", left: 300, top: 1140, width: 720, textAlign: "center", fontFamily: px, fontSize: 40, color: "#FFFFFF" }}>caracteres por línea</div> : null}
        </>
      );
    },
  },
  {
    from: T.codigo - 3, // CSS font-family, live page
    draw: (f) => {
      const styled = f >= T.mira2 - 3;
      return (
        <>
          <Bg f={f} tone="#20183A" />
          <CodeBox
            f={f}
            at={T.codigo}
            x={40}
            y={140}
            w={1000}
            size={31}
            lines={[
              { at: T.font, segs: [["body", "#FF9AC0"], [" {"]] },
              { at: T.alTexto, segs: [["  font-family", CYAN], [": "], ['"Source Sans 3"', "#A5E36B"], [", sans-serif;"]] },
              { at: T.dieciseis2, segs: [["  font-size", CYAN], [": "], ["16px", "#BD93F9"], [";"]] },
              { at: T.dieciseis2 + 4, segs: [["}"]] },
              { at: T.titulos, segs: [["h1", "#FF9AC0"], [" { "], ["font-family", CYAN], [": "], ['"Playfair Display"', "#A5E36B"], [", serif; }"]] },
            ]}
          />
          <div style={{ position: "absolute", left: 130, top: 640, width: 820, height: 640, background: styled ? PAPER : "#FFFFFF", border: `6px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, padding: "40px 50px", boxSizing: "border-box", transition: "none" }}>
            <div style={{ fontFamily: styled ? playfair : TIMES, fontWeight: styled ? 700 : 400, fontSize: 80, color: styled ? WINE : INK, lineHeight: 1.05 }}>Panadería Migas</div>
            <div style={{ fontFamily: styled ? source : TIMES, fontSize: 36, lineHeight: 1.45, color: "#333", marginTop: 26 }}>{LOREM}</div>
            <div style={{ marginTop: 30, display: "inline-block", padding: "16px 34px", background: styled ? WINE : "#DDD", color: styled ? "#FFFFFF" : INK, fontFamily: styled ? source : TIMES, fontWeight: 700, fontSize: 34, borderRadius: 10 }}>Ver el menú</div>
          </div>
          {styled ? <Title f={f} at={T.mira2} top={1310} size={70} color={YEL} text="¡ELEGANTE!" /> : null}
          {styled ? <PixelFx fx={confetti} x={540} y={900} scale={6} at={T.mira2} /> : null}
        </>
      );
    },
  },
  {
    from: T.aqui - 6, // the mistake: script button on a phone
    draw: (f) => {
      const fixed = f >= T.cambie;
      return (
        <>
          <Bg f={f} tone={fixed ? "#0A2A18" : "#3A0A10"} />
          <Title f={f} at={T.equivocar} top={110} size={66} color={fixed ? GREEN : RED} text={fixed ? "¡SE LEE DE UNA!" : "¡ME EQUIVOQUÉ!"} />
          {f >= T.computador && !fixed ? (
            <div style={{ position: "absolute", left: 60, top: 260, width: 560, height: 360, background: "#1B1B22", border: `8px solid ${INK}`, borderRadius: 14, padding: 16, boxSizing: "border-box", scale: String(pop(f, T.computador)) }}>
              <div style={{ width: "100%", height: "100%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ padding: "16px 40px", background: WINE, color: "#FFFFFF", fontFamily: vibes, fontSize: 64, borderRadius: 12 }}>Comprar ahora</div>
              </div>
            </div>
          ) : null}
          <div style={{ position: "absolute", left: fixed ? 300 : 660, top: fixed ? 280 : 420, scale: fixed ? "1.15" : "1" }}>
            <Phone x={0} y={0} w={fixed ? 420 : 360}>
              <div style={{ padding: 20 }}>
                <div style={{ height: 160, background: "#EEE", borderRadius: 14 }} />
                <div style={{ marginTop: 20, height: 20, background: "#DDD" }} />
                <div style={{ marginTop: 10, height: 20, width: "70%", background: "#DDD" }} />
                <div style={{ marginTop: 40, padding: fixed ? "18px 0" : "8px 0", background: WINE, color: "#FFFFFF", fontFamily: fixed ? montserrat : vibes, fontWeight: fixed ? 800 : 400, fontSize: fixed ? 34 : 20, textAlign: "center", borderRadius: 10, filter: !fixed && f >= T.celular ? "blur(1.6px)" : "none" }}>{fixed ? "COMPRAR AHORA" : "Comprar ahora"}</div>
              </div>
            </Phone>
          </div>
          {f >= T.nadie && !fixed ? <div style={{ position: "absolute", left: 640, top: 1180, fontSize: 110, scale: String(pop(f, T.nadie)) }}>🤔❓</div> : null}
        </>
      );
    },
  },
  {
    from: T.abogado2 - 3, // the lawyer's new card
    draw: (f) => (
      <>
        <Desk />
        <Card f={f} at={T.rehice} x={90} y={360} font={playfair} tilt={-2} />
        {f >= T.volvio ? <div style={{ position: "absolute", left: 120, top: 980, width: 840, padding: "26px 34px", background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 40, boxShadow: `12px 12px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 50, color: INK, scale: String(pop(f, T.volvio)) }}>📞 «¿Me haces también la página web?»</div> : null}
        <Title f={f} at={T.rehice} top={180} size={60} color={YEL} text="AHORA SÍ: SERIF SOBRIA" />
      </>
    ),
  },
  {
    from: T.elPerro - 3, // 1994: the dog speaking Times New Roman
    draw: (f) => {
      const comic = f >= T.dibujo + 6;
      return (
        <>
          <AbsoluteFill style={{ background: "#008080" }} />
          <Title f={f} at={T.mil} top={120} size={100} color="#FFFFFF" text="1994" />
          <div style={{ position: "absolute", left: 80, top: 300, width: 920, height: 820, background: "#C0C0C0", border: "6px solid", borderColor: "#FFFFFF #404040 #404040 #FFFFFF", scale: String(pop(f, T.mil)) }}>
            <div style={{ height: 56, background: "linear-gradient(90deg, #000080, #1084D0)", color: "#FFFFFF", fontFamily: roboto, fontWeight: 400, fontSize: 30, lineHeight: "56px", paddingLeft: 16 }}>Programa para niños</div>
            <div style={{ position: "absolute", left: 120, top: 460, fontSize: 240, scale: String(pop(f, T.perrito)), opacity: vis(pop(f, T.perrito)) }}>🐕</div>
            {f >= T.globos ? (
              <div style={{ position: "absolute", left: 320, top: 140, width: 540, padding: "26px 30px", background: "#FFFFE1", border: `5px solid ${INK}`, borderRadius: 30, fontFamily: comic ? COMIC : TIMES, fontWeight: comic ? 700 : 400, fontSize: 52, color: INK, scale: String(pop(f, T.globos)) }}>
                ¡Hola! Soy tu guía. ¿Jugamos?
              </div>
            ) : null}
            {f >= T.times && !comic ? <div style={{ position: "absolute", left: 360, top: 420, padding: "6px 18px", background: "#FFFFFF", border: `4px solid ${INK}`, fontFamily: TIMES, fontSize: 40, color: INK, scale: String(pop(f, T.times)) }}>Times New Roman 📰</div> : null}
            {comic ? <div style={{ position: "absolute", left: 360, top: 420, padding: "6px 18px", background: YEL, border: `4px solid ${INK}`, fontFamily: COMIC, fontWeight: 700, fontSize: 44, color: INK, scale: String(pop(f, T.dibujo + 6)) }}>Comic Sans ✏️</div> : null}
          </div>
          {f >= T.connare ? <div style={{ position: "absolute", left: 80, top: 1150, fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", opacity: pop(f, T.connare) }}>Vincent Connare, diseñador de letras en Microsoft</div> : null}
          {f >= T.nacio ? <Title f={f} at={T.nacio} top={1240} size={80} color={YEL} text="ASÍ NACIÓ COMIC SANS" /> : null}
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
        <Title f={f} at={T.tanosoft} top={150} size={58} text="HASTA LA LETRA DE UN BOTÓN" />
        <Title f={f} at={T.medida} top={860} size={84} color={YEL} text="SOFTWARE A TU MEDIDA" />
        <Title f={f} at={T.medida + 8} top={980} size={50} text="tanosoft.onrender.com" font={sans} />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.te - 3, // gift: 3 pairs
    draw: (f) => {
      const pairs: [string, string, string, string, string, string][] = [
        [playfair, "Playfair Display", source, "Source Sans 3", "Elegante", WINE],
        [montserrat, "Montserrat", opensans, "Open Sans", "Moderna", "#1C64F2"],
        [bebas, "Bebas Neue", roboto, "Roboto", "Con fuerza", "#E8262B"],
      ];
      return (
        <>
          <AbsoluteFill style={{ background: "#121018" }} />
          <Title f={f} at={T.te} top={100} size={58} color={YEL} text="3 PAREJAS GRATIS DE GOOGLE FONTS" />
          {pairs.map(([h, hn, b, bn, tag, c], i) => (
            <div key={hn} style={{ position: "absolute", left: 50, top: 220 + i * 420, width: 980, height: 380, background: PAPER, border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, padding: "26px 34px", boxSizing: "border-box", opacity: pop(f, T.parejas + i * 6), scale: String(0.9 + 0.1 * pop(f, T.parejas + i * 6)) }}>
              <div style={{ fontFamily: px, fontSize: 30, color: c }}>{tag.toUpperCase()}</div>
              <div style={{ fontFamily: h, fontWeight: h === montserrat ? 800 : 700, fontSize: 84, color: INK, lineHeight: 1.05, marginTop: 6 }}>{hn}</div>
              <div style={{ fontFamily: b, fontSize: 40, color: "#333", marginTop: 10 }}>+ {bn} para el texto largo</div>
              <div style={{ fontFamily: mono, fontSize: 24, color: "#777", marginTop: 18 }}>títulos: {hn} / texto: {bn}</div>
            </div>
          ))}
        </>
      );
    },
  },
  {
    from: T.reto - 3, // challenge: funeral home vs ice cream shop
    draw: (f) => (
      <>
        <Bg f={f} tone="#20183A" />
        <Title f={f} at={T.reto} top={110} size={80} color={YEL} text="TU RETO" />
        {[["#2B2B2E", "#D9D9D9", T.funeraria, "🕊️"], ["#FF9AC0", INK, T.heladeria, "🍦"]].map(([bg, c, at, e], i) => (
          <div key={i} style={{ position: "absolute", left: 60 + i * 500, top: 300, width: 460, height: 760, background: bg as string, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, scale: String(pop(f, at as number)), opacity: vis(pop(f, at as number)) }}>
            <div style={{ fontSize: 160, textAlign: "center", marginTop: 90 }}>{e as string}</div>
            <div style={{ margin: "60px auto 0", width: 340, height: 160, border: `6px dashed ${c as string}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 110, color: c as string }}>?</div>
            <div style={{ textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 44, color: c as string, marginTop: 50 }}>{i ? "Heladería" : "Funeraria"}</div>
          </div>
        ))}
        <Title f={f} at={T.heladeria + 10} top={1150} size={56} text="¿QUÉ LETRA LE PONES A CADA UNA?" />
      </>
    ),
  },
  {
    from: T.proximo - 6, // next: white space
    draw: (f) => {
      const g = ease(f, T.blanco, T.blanco + 20);
      return (
        <>
          <AbsoluteFill style={{ background: "#FFFFFF" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: px, fontSize: 52, color: "#999" }}>PRÓXIMO VIDEO</div>
          <div style={{ position: "absolute", left: 540, top: 700, translate: "-50% -50%", fontFamily: montserrat, fontWeight: 800, fontSize: 110, color: INK, letterSpacing: `${g * 30}px`, textAlign: "center", lineHeight: 1.2 }}>ESPACIO<br />EN BLANCO</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 1080, textAlign: "center", fontFamily: montserrat, fontSize: 46, color: "#777", opacity: g }}>lo que no pones también vende</div>
          <Tanix f={f} x={540} y={1560} s={1.1} />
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
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={260} />
          </div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={66} text="¿FUNERARIA O HELADERÍA?" />
        <Title f={f} at={VOICE_END + 16} top={960} size={60} color={YEL} text="TE LEO EN COMENTARIOS" />
        <PixelFx fx={confetti} x={540} y={800} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1580} s={1.1} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: a big letter "A" in a different font flashes across the screen
const FONTS_CYCLE = [playfair, bebas, vibes, fredoka, montserrat, anton];
const LetterCut: React.FC<{ f: number; at: number; k: number }> = ({ f, at, k }) => {
  const t = f - at;
  if (t < -4 || t > 4) return null;
  const s = interpolate(t, [-4, 0, 4], [0.2, 6, 14]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <div style={{ fontFamily: FONTS_CYCLE[k % FONTS_CYCLE.length], fontSize: 400, color: [YEL, WINE, CYAN, "#FF9AC0"][k % 4], scale: String(s), opacity: interpolate(t, [-4, 0, 3, 4], [0.6, 1, 1, 0]) }}>A</div>
    </AbsoluteFill>
  );
};

export const Letra: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c, k) => <LetterCut key={c} f={f} at={c} k={k} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-letra/voz.wav")} />
      <Audio src={staticFile("music/playful.wav")} volume={(fr) => interpolate(fr, [0, 20, LETRA_TOTAL - 50, LETRA_TOTAL], [0, 0.08, 0.08, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 3} src="whoosh_1.wav" volume={0.14} />)}
      <Sfx at={T.letra0} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.llamo - 6} src="notify_1.wav" volume={0.4} />
      <Sfx at={T.serio} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.afiladas} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.piecitos} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.sigue} src="click_1.wav" volume={0.45} />
      <Sfx at={T.font} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.mira2} src="riser_2.wav" volume={0.25} />
      <Sfx at={T.cambie} src="pop_3.wav" volume={0.4} />
      <Sfx at={T.volvio} src="notify_2.wav" volume={0.35} />
      <Sfx at={T.dibujo + 6} src="pop_1.wav" volume={0.4} />
    </AbsoluteFill>
  );
};

export const MiniLetra: React.FC = () => (
  <AbsoluteFill>
    <Desk />
    <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", lineHeight: 1.0, textShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ fontFamily: px, fontSize: 84, color: "#FFFFFF" }}>LA LETRA</div>
      <div style={{ fontFamily: playfair, fontWeight: 900, fontSize: 130, color: YEL }}>también vende</div>
    </div>
    <div style={{ position: "absolute", left: 90, top: 520 }}>
      <div style={{ width: 900, height: 300, background: "#FFFFFF", border: `6px solid ${INK}`, rotate: "-4deg", padding: "40px 50px", boxSizing: "border-box", boxShadow: "14px 14px 0 rgba(0,0,0,0.45)" }}>
        <div style={{ fontFamily: COMIC, fontWeight: 700, fontSize: 80, color: "#1C64F2" }}>Martín Rojas</div>
        <div style={{ fontFamily: COMIC, fontSize: 44, color: "#E0245E" }}>Abogado :)</div>
      </div>
      <div style={{ position: "absolute", left: 20, top: -10, width: 860, height: 320, borderRadius: "50%", border: `10px solid ${RED}`, rotate: "-4deg" }} />
    </div>
    <Img src={staticFile("tanix/v2/pose-09.png")} style={{ position: "absolute", left: 540, bottom: 180, translate: "-50% 0", scale: "1.6", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
