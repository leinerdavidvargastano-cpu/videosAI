// TanoSoft: answering two comments left on the React/Next.js video (user's request, 2026-12-13).
// WooCommerce: fast, but optimise it (light images, hosting, cache) and keep cart/checkout/account
// out of the cache. Angular: signals explained as an Excel sheet, real signal()/computed() code,
// zoneless (default for new projects since Angular 21). React + AI. Verdict: it depends.
// Every idea is SHOWN: store built from bricks, the cache as a ready-made photo, two customers and
// the wrong cart, cells that recalculate, a guard that checks every component vs. only one.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import * as sunburst from "pixelfx/fx/holy/sunburst";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-comentarios.json";
import { clamp, TanoMark } from "../gitgithub";

const mono = loadJetBrains("normal", { weights: ["500"], subsets: ["latin", "latin-ext"] }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const WOO = "#7F54B3";
const NG = "#DD0031";
const REACT = "#61DAFB";
const INK = "#07060A";
const WINE = "#7B1E33";
const YEL = "#FFC72C";
const RED = "#FF4A4A";
const GREEN = "#3CF08A";
const KW = "#FF79C6";
const FN = "#62D6FF";
const NUM = "#BD93F9";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const COMENTARIOS_TOTAL = VOICE_END + END_HOLD;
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
  react0: cue("React"), dos0: cue("dos"), comentarios0: cue("comentarios"), nadie: cue("nadie"),
  trampa0: cue("trampa"), tiendas: cue("tiendas"), vender: cue("vender"),
  primero: cue("Primero"), rapido: cue("rápido"), verdad: cue("verdad"), woo1: cue("WooCommerce"), gratis: cue("gratis"), wordpress: cue("WordPress"), tienda: cue("tienda"),
  productos: cue("productos"), carrito0: cue("carrito"), pagos: cue("pagos"), lego: cue("LEGO"),
  razon: cue("razón"), optimizarlo: cue("optimizarlo"), imagenes: cue("Imágenes"), hosting: cue("hosting"), cache0: cue("caché"), guardar: cue("guardar"), visita: cue("visita"),
  pero: cue("Pero"), trampa1: cue("trampa"), carrito1: cue("carrito"), cliente: cue("cliente"), suyo: cue("suyo"), vacio: cue("vacío"),
  carrito2: cue("carrito"), pago: cue("pago"), cuenta: cue("cuenta"), fuera: cue("fuera"),
  si: cue("Si"), sigue: cue("sigue"), deja: cue("deja"),
  segundo: cue("Segundo"), senales: cue("señales"), zonas: cue("zonas"), piensa: cue("Piensa"), excel: cue("Excel"), cambias: cue("cambias"), recalculan: cue("recalculan"), toda: cue("toda"), eso: cue("Eso"),
  escribe: cue("escribe"), contador0: cue("contador"), cero: cue("cero"), doble0: cue("doble"), computed: cue("computed"), dos1: cue("dos."), cambias2: cue("Cambias"), actualiza: cue("actualiza"),
  zonas2: cue("zonas?"), antes: cue("Antes"), zone: cue("Zone.js"), clic: cue("clic"), todos: cue("todos"), conSen: cue("Con"), desde: cue("desde"), nuevos: cue("nuevos"),
  sobre: cue("sobre"), ia: cue("inteligencia"), herramientas: cue("herramientas"), v0: cue("v0"), escriben: cue("escriben"),
  entonces: cue("¿Entonces"), ninguno: cue("Ninguno"), tiendaYa: cue("tienda"), app: cue("aplicación"), depende: cue("Depende"),
  hacemos: cue("hacemos"), medida: cue("medida"),
  tu: cue("tú"), leo: cue("leo"), gracias: cue("Gracias"), letra: cue("letra"),
};

const POSES: [number, number][] = [
  [0, 18], [T.nadie, 12], [T.trampa0, 9], [T.primero, 6], [T.verdad, 4], [T.lego, 14], [T.razon, 2], [T.pero, 9], [T.fuera, 12],
  [T.si, 18], [T.segundo, 6], [T.piensa, 11], [T.eso, 12], [T.escribe, 5], [T.actualiza, 15], [T.antes, 8], [T.desde, 4],
  [T.sobre, 6], [T.entonces, 11], [T.depende, 13], [T.hacemos, 17], [T.tu, 2], [T.gracias, 22], [VOICE_END, 21],
];
const poseFor = (f: number) => {
  let cur = { from: 0, pose: 18 };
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

const Title: React.FC<{ f: number; at: number; text: string; top: number; size?: number; color?: string }> = ({ f, at, text, top, size = 80, color = "#FFFFFF" }) => {
  const p = pop(f, at, 8);
  return <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: "center", fontFamily: px, fontSize: size, lineHeight: 1.05, color, textShadow: `7px 7px 0 ${INK}`, scale: String(p), opacity: vis(p) }}>{text}</div>;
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

// the comment as it looks in the app (dark card)
const Comment: React.FC<{ f: number; at: number; user: string; text: string; y: number; s?: number; hl?: string; hlAt?: number }> = ({ f, at, user, text, y, s = 1, hl, hlAt = 0 }) => {
  const p = pop(f, at, 12);
  const parts = hl && f >= hlAt ? text.split(hl) : [text];
  return (
    <div style={{ position: "absolute", left: 60, top: y, width: 960, scale: String(p * s), opacity: vis(p), background: "#1B1B22", border: `5px solid ${INK}`, borderRadius: 26, boxShadow: `12px 12px 0 ${INK}`, padding: "26px 30px", boxSizing: "border-box", display: "flex", gap: 22 }}>
      <div style={{ width: 90, height: 90, borderRadius: "50%", background: "#555A66", flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#A9A9B5" }}>@{user}</div>
        <div style={{ fontFamily: sans, fontSize: 42, lineHeight: 1.25, color: "#FFFFFF", marginTop: 6 }}>
          {parts.length > 1 ? (<>{parts[0]}<span style={{ background: YEL, color: INK, padding: "0 6px" }}>{hl}</span>{parts[1]}</>) : text}
        </div>
        <div style={{ fontFamily: sans, fontSize: 28, color: "#8A8A96", marginTop: 12 }}>Responder</div>
      </div>
    </div>
  );
};

// a simple shop page made of plastic bricks
const Brick: React.FC<{ f: number; at: number; x: number; y: number; w: number; h: number; color: string; label?: string }> = ({ f, at, x, y, w, h, color, label }) => {
  const drop = interpolate(f, [at, at + 12], [-500, 0], { ...clamp, easing: Easing.bounce });
  return (
    <div style={{ position: "absolute", left: x, top: y + drop, width: w, height: h, opacity: f >= at ? 1 : 0, background: color, border: `6px solid ${INK}`, borderRadius: 10, boxShadow: `8px 8px 0 ${INK}, inset -8px -10px 0 rgba(0,0,0,0.2)` }}>
      {Array.from({ length: Math.floor(w / 70) }, (_, k) => <div key={k} style={{ position: "absolute", left: 18 + k * 70, top: -24, width: 40, height: 22, background: color, border: `5px solid ${INK}`, borderBottom: "none", borderRadius: "8px 8px 0 0" }} />)}
      {label ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 44, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>{label}</div> : null}
    </div>
  );
};

// mini shop window with a cart badge
const Shop: React.FC<{ x: number; y: number; w: number; cart: string; cartColor?: string; who: string; whoColor: string }> = ({ x, y, w, cart, cartColor = "#FFFFFF", who, whoColor }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
      <div style={{ width: 80, height: 80, borderRadius: "50%", background: whoColor, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>🙂</div>
      <div style={{ fontFamily: px, fontSize: 42, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>{who}</div>
    </div>
    <div style={{ background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 12, boxShadow: `10px 10px 0 ${INK}`, overflow: "hidden" }}>
      <div style={{ height: 60, background: WOO, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", fontFamily: sans, fontWeight: 800, fontSize: 30, color: "#FFFFFF" }}>
        <span>Tienda</span><span>🛒</span>
      </div>
      <div style={{ padding: 22, minHeight: 200, fontFamily: sans, fontWeight: 700, fontSize: 36, color: INK, background: cartColor, whiteSpace: "pre-line" }}>{cart}</div>
    </div>
  </div>
);

// code block
type Seg = [string, string?];
const Code: React.FC<{ f: number; at: number; x: number; y: number; w: number; title: string; lines: { at: number; segs: Seg[] }[]; size?: number }> = ({ f, at, x, y, w, title, lines, size = 40 }) => {
  const p = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, scale: String(p), opacity: vis(p), background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, boxShadow: `12px 12px 0 ${INK}`, overflow: "hidden" }}>
      <div style={{ height: 56, background: "#0C0B12", display: "flex", alignItems: "center", gap: 14, padding: "0 18px", borderBottom: `4px solid ${NG}` }}>
        <div style={{ padding: "4px 14px", background: NG, color: "#FFFFFF", fontFamily: px, fontSize: 28 }}>ANGULAR</div>
        <div style={{ fontFamily: mono, fontSize: 24, color: "#8A8799" }}>{title}</div>
      </div>
      <div style={{ padding: "18px 26px 22px" }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontFamily: mono, fontSize: size, lineHeight: 1.55, whiteSpace: "pre", color: "#EDEAF5", fontVariantLigatures: "none", opacity: f >= l.at ? 1 : 0, translate: `${interpolate(f, [l.at, l.at + 6], [-20, 0], clamp)}px 0` }}>
            {l.segs.map(([t, c], k) => <span key={k} style={{ color: c ?? "#EDEAF5" }}>{t}</span>)}
          </div>
        ))}
      </div>
    </div>
  );
};

// spreadsheet with dependent cells
const Sheet: React.FC<{ f: number; a1: number; changeAt: number }> = ({ f, a1, changeAt }) => {
  const changed = f >= changeAt;
  const v = changed ? a1 : 2;
  const cells: [string, string | number, boolean][] = [
    ["A1", v, true], ["B1  = A1 × 2", v * 2, true], ["C1  = A1 + 10", v + 10, true],
    ["A2", 7, false], ["B2", 3, false], ["C2", 9, false], ["A3", 4, false], ["B3", 8, false], ["C3", 1, false],
  ];
  return (
    <div style={{ position: "absolute", left: 60, top: 380, width: 960, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", border: `6px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, background: "#FFFFFF" }}>
      {cells.map(([n, val, dep], i) => {
        const flash = changed && dep && f < changeAt + 30 + i * 6 && f >= changeAt + i * 6;
        return (
          <div key={n} style={{ height: 190, border: "2px solid #C9CDD6", padding: 16, boxSizing: "border-box", background: flash ? "#D8F7E4" : dep && changed ? "#F1FFF6" : "#FFFFFF", outline: flash ? `6px solid ${GREEN}` : "none", outlineOffset: -6 }}>
            <div style={{ fontFamily: mono, fontSize: 24, color: "#6B7080" }}>{n}</div>
            <div style={{ fontFamily: mono, fontSize: 80, color: dep ? "#1F7A45" : "#9AA0AC", marginTop: 10 }}>{val}</div>
          </div>
        );
      })}
    </div>
  );
};

// component tree: zone.js checks all, signals touch only one
const Tree: React.FC<{ f: number; at: number; mode: "zone" | "signal" }> = ({ f, at, mode }) => {
  const boxes: [number, number][] = [[540, 520], [300, 760], [780, 760], [180, 1000], [420, 1000], [660, 1000], [900, 1000]];
  const t = f - at;
  return (
    <>
      <svg width="1080" height="1920" style={{ position: "absolute" }}>
        {[[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].map(([a, b]) => <line key={`${a}${b}`} x1={boxes[a][0]} y1={boxes[a][1]} x2={boxes[b][0]} y2={boxes[b][1]} stroke="#5A6070" strokeWidth={8} />)}
      </svg>
      {boxes.map(([x, y], i) => {
        const lit = mode === "zone" ? t >= i * 5 && t < i * 5 + 18 : i === 5 && t >= 10;
        return (
          <div key={i} style={{ position: "absolute", left: x - 85, top: y - 60, width: 170, height: 120, borderRadius: 16, border: `6px solid ${INK}`, background: lit ? (mode === "zone" ? YEL : GREEN) : "#2C3140", boxShadow: lit ? `0 0 40px ${mode === "zone" ? YEL : GREEN}` : `8px 8px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 30, color: lit ? INK : "#9AA0AC" }}>
            {lit ? (mode === "zone" ? "REVISA" : "CAMBIA") : "COMP."}
          </div>
        );
      })}
    </>
  );
};

type Shot = { from: number; draw: (f: number) => React.ReactNode };
const C1 = "Con woocommerce trabajs rápido y todo casi resuelto. Hay que saber optimizarlo bien";
const C2 = "También es útil utilizar Angular, es como React, pero trabaja más con señales y Zoneless. React y NextJS es muy buena por la IA más que nada.";

const SHOTS: Shot[] = [
  {
    from: 0, // two comments land
    draw: (f) => (
      <>
        <Bg f={f} tone="#1F2A44" />
        <Title f={f} at={0} top={140} size={66} text="RESPONDO SUS COMENTARIOS" />
        <Comment f={f} at={T.dos0} user="fbnbnz" text={C1} y={330} />
        <Comment f={f} at={T.comentarios0} user="isaacaguirre247" text={C2} y={760} />
        <Tanix f={f} x={540} y={1560} s={1.2} />
      </>
    ),
  },
  {
    from: T.trampa0 - 6, // the curiosity: an empty store
    draw: (f) => {
      const fall = ease(f, T.vender, T.vender + 14);
      return (
        <>
          <Bg f={f} tone="#3A0A10" />
          <div style={{ position: "absolute", left: 240, top: 380, width: 600, height: 520, background: "#FFFFFF", border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, borderRadius: 14, overflow: "hidden" }}>
            <div style={{ height: 80, background: WOO, fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF", lineHeight: "80px", paddingLeft: 26 }}>Mi tienda</div>
            <div style={{ fontFamily: px, fontSize: 70, color: RED, textAlign: "center", marginTop: 110 }}>VENTAS: 0</div>
          </div>
          <div style={{ position: "absolute", left: 540, top: 930, translate: "-50% 0", fontSize: 170, rotate: `${fall * 30}deg` }}>
            <span style={{ display: "inline-block", translate: `0 ${fall * 120}px` }}>🪤</span>
          </div>
          <Title f={f} at={T.trampa0} top={140} size={84} color={RED} text="UNA TRAMPA" />
          <Title f={f} at={T.vender} top={1250} size={60} text="¿CUÁL SERÁ?" />
        </>
      );
    },
  },
  {
    from: T.primero - 3, // comment 1 big, highlight
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A1A44" />
        <Title f={f} at={T.primero} top={160} size={90} color={WOO} text="COMENTARIO 1" />
        <Comment f={f} at={T.primero} user="fbnbnz" text={C1} y={420} s={1} hl="trabajs rápido" hlAt={T.rapido} />
        {f >= T.verdad ? <div style={{ position: "absolute", left: 640, top: 800, padding: "10px 30px", background: GREEN, border: `6px solid ${INK}`, fontFamily: px, fontSize: 64, color: INK, rotate: "-6deg", scale: String(pop(f, T.verdad)) }}>✔ VERDAD</div> : null}
        <Tanix f={f} x={300} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.woo1 - 3, // WooCommerce = plugin for WordPress, a store from bricks
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #E9DDF7 0%, #C9B4E6 60%, #8B5A2B 60%, #6B4423 100%)" }} />
        <div style={{ position: "absolute", left: 60, top: 140, display: "flex", gap: 20, alignItems: "center" }}>
          <div style={{ padding: "8px 24px", background: "#21759B", color: "#FFFFFF", fontFamily: px, fontSize: 48, border: `6px solid ${INK}`, scale: String(pop(f, T.wordpress)) }}>WORDPRESS</div>
          <div style={{ fontFamily: px, fontSize: 60, color: INK, opacity: f >= T.wordpress + 4 ? 1 : 0 }}>+</div>
          <div style={{ padding: "8px 24px", background: WOO, color: "#FFFFFF", fontFamily: px, fontSize: 48, border: `6px solid ${INK}`, scale: String(pop(f, T.woo1)) }}>WOOCOMMERCE</div>
        </div>
        {f >= T.gratis ? <div style={{ position: "absolute", left: 760, top: 250, padding: "6px 20px", background: YEL, border: `5px solid ${INK}`, fontFamily: px, fontSize: 44, color: INK, rotate: "8deg", scale: String(pop(f, T.gratis)) }}>GRATIS</div> : null}
        <Brick f={f} at={T.tienda} x={140} y={1040} w={800} h={110} color="#4A4F5C" label="TIENDA" />
        <Brick f={f} at={T.productos} x={140} y={900} w={380} h={110} color="#E3A33B" label="PRODUCTOS" />
        <Brick f={f} at={T.carrito0} x={560} y={900} w={380} h={110} color="#2D7FF9" label="CARRITO" />
        <Brick f={f} at={T.pagos} x={300} y={760} w={480} h={110} color="#2BAE66" label="PAGOS" />
        <Title f={f} at={T.lego} top={420} size={70} color={INK} text="COMO ARMAR LEGO" />
      </>
    ),
  },
  {
    from: T.razon - 3, // optimise it: light images, hosting, cache
    draw: (f) => {
      const kb = Math.round(interpolate(f, [T.imagenes, T.imagenes + 20], [4800, 180], clamp));
      const speed = interpolate(f, [T.imagenes, T.visita], [20, 95], clamp);
      return (
        <>
          <Bg f={f} tone="#14302A" />
          <Title f={f} at={T.optimizarlo} top={130} size={78} color={GREEN} text="OPTIMIZARLO" />
          <div style={{ position: "absolute", left: 60, top: 280, width: 960, display: "flex", flexDirection: "column", gap: 24 }}>
            {[
              [T.imagenes, "🖼️", `Imagen: ${kb.toLocaleString("es-CO")} KB`],
              [T.hosting, "🖥️", "Buen hosting"],
              [T.cache0, "📸", "Caché: la página ya armada"],
            ].map(([at, ic, t]) => (
              <div key={String(ic)} style={{ height: 150, background: "#0F1F1A", border: `6px solid ${GREEN}`, display: "flex", alignItems: "center", gap: 26, padding: "0 30px", fontFamily: sans, fontWeight: 800, fontSize: 50, color: "#FFFFFF", scale: String(pop(f, at as number)), opacity: vis(pop(f, at as number)) }}>
                <span style={{ fontSize: 80 }}>{ic as string}</span>{t as string}
              </div>
            ))}
          </div>
          {f >= T.guardar ? (
            <div style={{ position: "absolute", left: 60, top: 860, width: 960, scale: String(pop(f, T.guardar)) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ width: 300, height: 220, background: "#FFFFFF", border: `6px solid ${INK}`, rotate: "-4deg", boxShadow: `8px 8px 0 ${INK}` }}>
                  <div style={{ height: 40, background: WOO }} />
                  <div style={{ margin: 16, height: 18, background: "#DDD" }} /><div style={{ margin: 16, height: 18, width: 160, background: "#DDD" }} />
                </div>
                <div style={{ fontFamily: px, fontSize: 46, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}` }}>→ se entrega lista, sin armarla otra vez</div>
              </div>
              <div style={{ marginTop: 30, height: 60, background: "#2A2A33", border: `5px solid ${INK}` }}>
                <div style={{ width: `${speed}%`, height: "100%", background: GREEN }} />
              </div>
              <div style={{ fontFamily: px, fontSize: 40, color: GREEN, marginTop: 10 }}>VELOCIDAD ↑</div>
            </div>
          ) : null}
        </>
      );
    },
  },
  {
    from: T.pero - 3, // the trap: the cached cart of another customer
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A0A10" />
        <Title f={f} at={T.trampa1} top={120} size={84} color={RED} text="LA TRAMPA" />
        <Shop x={60} y={300} w={450} who="ANA" whoColor="#FF9AC0" cart={f >= T.carrito1 ? "2 panes\n1 café" : ""} />
        {f >= T.cliente ? <Shop x={570} y={300} w={450} who="LUIS" whoColor={REACT} cart={f >= T.suyo ? (f >= T.vacio ? "(vacío)" : "2 panes\n1 café") : ""} cartColor={f >= T.suyo ? "#FFE0E0" : "#FFFFFF"} /> : null}
        {f >= T.suyo ? <div style={{ position: "absolute", left: 600, top: 760, padding: "10px 24px", background: RED, border: `6px solid ${INK}`, fontFamily: px, fontSize: 46, color: "#FFFFFF", rotate: "-5deg", scale: String(pop(f, T.suyo)) }}>¡ESE NO ES MI CARRITO!</div> : null}
        {f >= T.carrito1 + 8 ? <div style={{ position: "absolute", left: 360, top: 900, fontSize: 110, scale: String(pop(f, T.carrito1 + 8)) }}>📸 → 📸</div> : null}
        <Title f={f} at={T.carrito1 + 8} top={1040} size={50} text="la caché guardó el carrito de Ana" />
      </>
    ),
  },
  {
    from: T.carrito2 - 3, // the rule: cart, checkout and account out of the cache
    draw: (f) => (
      <>
        <Bg f={f} tone="#0A2A18" />
        <div style={{ position: "absolute", left: 140, top: 260, width: 800, height: 700, borderRadius: 40, border: "10px dashed #8A8F9C", background: "rgba(255,255,255,0.04)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", fontFamily: px, fontSize: 56, color: "#C9CDD6" }}>📸 CACHÉ</div>
          {["Inicio", "Productos", "Contacto"].map((t, i) => <div key={t} style={{ position: "absolute", left: 60 + i * 240, top: 160, width: 200, height: 110, background: "#FFFFFF", border: `5px solid ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>{t}</div>)}
        </div>
        {[["🛒 Carrito", T.carrito2], ["💳 Pago", T.pago], ["👤 Cuenta", T.cuenta]].map(([t, at], i) => {
          const out = ease(f, (at as number) + 4, (at as number) + 16);
          return (
            <div key={t as string} style={{ position: "absolute", left: 200 + i * 240, top: interpolate(out, [0, 1], [620, 1080]), width: 220, height: 130, background: YEL, border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", opacity: f >= (at as number) ? 1 : 0 }}>{t as string}</div>
          );
        })}
        <Title f={f} at={T.fuera} top={1290} size={66} color={GREEN} text="SIEMPRE POR FUERA" />
      </>
    ),
  },
  {
    from: T.si - 3, // follow + leave your comment
    draw: (f) => {
      const done = f >= T.sigue + 8;
      return (
        <>
          <Bg f={f} tone="#3A1220" />
          <div style={{ position: "absolute", left: 190, top: 300, width: 700, height: 170, borderRadius: 90, background: done ? "#2A2A33" : YEL, color: done ? "#FFFFFF" : INK, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.si) * (f >= T.sigue && f < T.sigue + 8 ? 0.93 : 1)) }}>{done ? "SIGUIENDO ✔" : "SEGUIR"}</div>
          <Comment f={f} at={T.deja} user="tu_comentario" text="¿Y qué opinas de…? 👀" y={560} />
          <Tanix f={f} x={540} y={1500} s={1.8} />
        </>
      );
    },
  },
  {
    from: T.segundo - 3, // comment 2
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A0A14" />
        <Title f={f} at={T.segundo} top={150} size={90} color={NG} text="COMENTARIO 2" />
        <Comment f={f} at={T.segundo} user="isaacaguirre247" text={C2} y={360} hl={f >= T.zonas ? "Zoneless" : "señales"} hlAt={T.senales} />
        <Tanix f={f} x={780} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.piensa - 3, // signals = an Excel sheet
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #0F3D24 0%, #082214 100%)" }} />
        <Title f={f} at={T.excel} top={130} size={74} color={GREEN} text="UNA HOJA DE EXCEL" />
        <Sheet f={f} a1={5} changeAt={T.cambias} />
        {f >= T.toda ? <Title f={f} at={T.toda} top={1020} size={56} text="LAS DEMÁS NI SE TOCAN" /> : null}
        {f >= T.eso ? <Title f={f} at={T.eso} top={1140} size={80} color={YEL} text="ESO ES UNA SEÑAL" /> : null}
      </>
    ),
  },
  {
    from: T.escribe - 3, // real Angular code
    draw: (f) => {
      const changed = f >= T.cambias2 + 6;
      return (
        <>
          <Bg f={f} tone="#3A0A14" />
          <Code
            f={f}
            at={T.escribe}
            x={40}
            y={180}
            w={1000}
            title="contador.ts"
            size={30}
            lines={[
              { at: T.escribe, segs: [["import", KW], [" { signal, computed } "], ["from", KW], [" '@angular/core';", "#A5E36B"]] },
              { at: T.contador0, segs: [["const", KW], [" contador = "], ["signal", FN], ["("], ["0", NUM], [");"]] },
              { at: T.computed, segs: [["const", KW], [" doble = "], ["computed", FN], ["(() => contador() * "], ["2", NUM], [");"]] },
              { at: T.cambias2, segs: [["contador", "#EDEAF5"], ["."], ["set", FN], ["("], ["5", NUM], [");"]] },
            ]}
          />
          {[["contador", changed ? 5 : 0, T.cero], ["doble", changed ? 10 : 0, T.doble0]].map(([n, v, at], i) => (
            <div key={n as string} style={{ position: "absolute", left: 80 + i * 480, top: 680, width: 440, height: 300, background: "#FFFFFF", border: `7px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, opacity: f >= (at as number) ? 1 : 0, scale: String(pop(f, at as number)), outline: changed && f < T.cambias2 + 40 + i * 8 ? `8px solid ${GREEN}` : "none" }}>
              <div style={{ fontFamily: mono, fontSize: 40, color: "#6B7080", padding: "18px 24px" }}>{n as string}()</div>
              <div style={{ fontFamily: mono, fontSize: 150, color: INK, textAlign: "center" }}>{v as number}</div>
            </div>
          ))}
          {f >= T.actualiza ? <Title f={f} at={T.actualiza} top={1060} size={70} color={GREEN} text="¡SE ACTUALIZA SOLO!" /> : null}
          <Tanix f={f} x={540} y={1560} s={1.1} />
        </>
      );
    },
  },
  {
    from: T.antes - 3, // zone.js: checks every component
    draw: (f) => (
      <>
        <Bg f={f} tone="#2A2410" />
        <Title f={f} at={T.antes} top={140} size={72} color={YEL} text="ANTES: ZONE.JS" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontFamily: px, fontSize: 46, color: "#FFFFFF", opacity: pop(f, T.clic) }}>🖱️ un clic → revisa TODO</div>
        <Tree f={f} at={T.clic} mode="zone" />
        <Title f={f} at={T.todos} top={1180} size={60} text="TODOS LOS COMPONENTES" />
      </>
    ),
  },
  {
    from: T.conSen - 3, // signals: only what changed
    draw: (f) => (
      <>
        <Bg f={f} tone="#0A2A18" />
        <Title f={f} at={T.conSen} top={140} size={72} color={GREEN} text="CON SEÑALES" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontFamily: px, fontSize: 46, color: "#FFFFFF", opacity: pop(f, T.conSen + 6) }}>solo cambia lo que depende</div>
        <Tree f={f} at={T.conSen + 6} mode="signal" />
        {f >= T.desde ? (
          <div style={{ position: "absolute", left: 120, top: 1150, width: 840, padding: "20px 26px", background: "#FFFFFF", border: `7px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, scale: String(pop(f, T.desde)) }}>
            <div style={{ fontFamily: px, fontSize: 50, color: NG }}>ANGULAR 21 (NOV. 2025)</div>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: INK, marginTop: 6, opacity: f >= T.nuevos ? 1 : 0 }}>Proyectos nuevos: sin Zone.js</div>
          </div>
        ) : null}
      </>
    ),
  },
  {
    from: T.sobre - 3, // React + AI
    draw: (f) => {
      const typed = "Hazme una tienda de pan".slice(0, Math.max(0, Math.floor((f - T.herramientas) / 1.5)));
      return (
        <>
          <Bg f={f} tone="#0A2A3A" />
          <Title f={f} at={T.sobre} top={130} size={70} color={REACT} text="REACT + IA" />
          <div style={{ position: "absolute", left: 80, top: 300, width: 920, padding: "26px 30px", background: "#1B1B22", border: `6px solid ${REACT}`, borderRadius: 20, fontFamily: sans, fontSize: 46, color: "#FFFFFF", opacity: f >= T.herramientas ? 1 : 0 }}>
            {typed}<span style={{ opacity: Math.floor(f / 8) % 2 }}>|</span>
          </div>
          {f >= T.v0 ? <div style={{ position: "absolute", left: 80, top: 250, padding: "4px 16px", background: "#FFFFFF", fontFamily: px, fontSize: 34, color: INK, border: `4px solid ${INK}` }}>v0</div> : null}
          {f >= T.escriben ? (
            <div style={{ position: "absolute", left: 80, top: 520, width: 920, background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, padding: "20px 26px", boxSizing: "border-box", scale: String(pop(f, T.escriben)) }}>
              {[[["export default function", KW], [" Tienda", FN], ["() {"]], [["  return", KW], [" <"], ["main", REACT], [">…</"], ["main", REACT], [">;"]], [["}"]]].map((segs, i) => (
                <div key={i} style={{ fontFamily: mono, fontSize: 36, lineHeight: 1.55, whiteSpace: "pre", color: "#EDEAF5", fontVariantLigatures: "none" }}>
                  {(segs as Seg[]).map(([t, c], k) => <span key={k} style={{ color: c ?? "#EDEAF5" }}>{t}</span>)}
                </div>
              ))}
              <div style={{ marginTop: 12, display: "inline-block", padding: "4px 16px", background: REACT, color: INK, fontFamily: px, fontSize: 32 }}>REACT</div>
            </div>
          ) : null}
          <Tanix f={f} x={540} y={1560} s={1.3} />
        </>
      );
    },
  },
  {
    from: T.entonces - 3, // verdict
    draw: (f) => (
      <>
        <Bg f={f} tone="#20183A" />
        <Title f={f} at={T.entonces} top={130} size={76} text="¿CUÁL GANA?" />
        {f >= T.ninguno ? <Title f={f} at={T.ninguno} top={240} size={64} color={YEL} text="NINGUNO, SIEMPRE" /> : null}
        {[[T.tiendaYa, "🛒 Tienda que necesitas ya", "WooCommerce", WOO], [T.app, "🏢 App grande de empresa", "Angular o React", NG]].map(([at, a, b, c], i) => (
          <div key={i} style={{ position: "absolute", left: 60, top: 420 + i * 300, width: 960, height: 250, background: "#1B1B22", border: `7px solid ${c as string}`, boxShadow: `10px 10px 0 ${INK}`, padding: "26px 34px", boxSizing: "border-box", scale: String(pop(f, at as number)), opacity: vis(pop(f, at as number)) }}>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 48, color: "#FFFFFF" }}>{a as string}</div>
            <div style={{ fontFamily: px, fontSize: 66, color: c === NG ? "#FF6A86" : "#C9A6F0", marginTop: 20 }}>→ {b as string}</div>
          </div>
        ))}
        {f >= T.depende ? <Title f={f} at={T.depende} top={1080} size={78} color={GREEN} text="DEPENDE DEL PROYECTO" /> : null}
      </>
    ),
  },
  {
    from: T.hacemos - 6, // sale
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={sunburst} x={540} y={560} scale={9} at={T.hacemos} opts={{ palette: ["#3a0c18", WINE, "#a8344f", "#ffb3cf", YEL, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", scale: String(pop(f, T.hacemos, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}>
            <TanoMark size={240} />
          </div>
        </div>
        <Title f={f} at={T.hacemos} top={150} size={56} text="LA HERRAMIENTA SEGÚN TU NEGOCIO" />
        <Title f={f} at={T.medida} top={860} size={84} color={YEL} text="SOFTWARE A TU MEDIDA" />
        <Title f={f} at={T.medida + 8} top={980} size={50} text="tanosoft.onrender.com" />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.tu - 3, // question for comments + thanks + next
    draw: (f) => (
      <>
        <Bg f={f} tone="#1F2A44" />
        <Title f={f} at={T.tu} top={130} size={66} text="¿Y TÚ CON CUÁL TRABAJAS?" />
        {[["WOOCOMMERCE", WOO, "#FFFFFF"], ["ANGULAR", NG, "#FFFFFF"], ["REACT", REACT, INK]].map(([t, bg, c], i) => (
          <div key={t} style={{ position: "absolute", left: 540, top: 320 + i * 160, translate: "-50% 0", padding: "10px 40px", background: bg, color: c, fontFamily: px, fontSize: 70, border: `8px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, rotate: `${[-3, 2, -2][i]}deg`, scale: String(pop(f, T.tu + 8 + i * 5)) }}>{t}</div>
        ))}
        {f >= T.gracias ? <div style={{ position: "absolute", left: 50, right: 50, top: 830, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 52, color: YEL, textShadow: `5px 5px 0 ${INK}`, scale: String(pop(f, T.gracias)) }}>¡Gracias, @fbnbnz y @isaacaguirre247!</div> : null}
        {f >= T.letra - 15 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", scale: String(pop(f, T.letra - 15)) }}>
            <div style={{ fontFamily: px, fontSize: 46, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>PRÓXIMO VIDEO</div>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 150, color: YEL, lineHeight: 1.1, textShadow: `8px 8px 0 ${INK}` }}>Aa</div>
            <div style={{ fontFamily: px, fontSize: 54, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>LA LETRA TAMBIÉN VENDE</div>
          </div>
        ) : null}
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
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={260} />
          </div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={70} text="TU COMENTARIO" />
        <Title f={f} at={VOICE_END + 16} top={960} size={64} color={YEL} text="PUEDE SER EL PRÓXIMO" />
        <PixelFx fx={confetti} x={540} y={800} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1580} s={1.1} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: a comment card swipes across the screen
const Swipe: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -5 || t > 5) return null;
  const x = interpolate(t, [-5, 5], [1100, -1300]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: x, top: -100, width: 1200, height: 2200, background: "#1B1B22", borderLeft: `20px solid ${YEL}`, borderRight: `20px solid ${YEL}`, rotate: "6deg" }} />
    </AbsoluteFill>
  );
};

export const Comentarios: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <Swipe key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-comentarios/voz.wav")} />
      <Audio src={staticFile("music/funky.mp3")} volume={(fr) => interpolate(fr, [0, 20, COMENTARIOS_TOTAL - 50, COMENTARIOS_TOTAL], [0, 0.08, 0.08, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 4} src="swipe_1.wav" volume={0.14} />)}
      <Sfx at={T.dos0} src="notify_1.wav" volume={0.35} />
      <Sfx at={T.comentarios0} src="notify_2.wav" volume={0.35} />
      <Sfx at={T.vender} src="subdrop_1.wav" volume={0.3} />
      <Sfx at={T.verdad} src="pop_1.wav" volume={0.4} />
      <Sfx at={T.tienda} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.productos} src="pop_3.wav" volume={0.35} />
      <Sfx at={T.pagos} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.guardar} src="click_1.wav" volume={0.4} />
      <Sfx at={T.suyo} src="glitch_1.wav" volume={0.35} />
      <Sfx at={T.sigue} src="click_1.wav" volume={0.45} />
      <Sfx at={T.cambias} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.cambias2 + 6} src="pop_3.wav" volume={0.4} />
      <Sfx at={T.clic} src="riser_1.wav" volume={0.25} />
      <Sfx at={T.herramientas} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.depende} src="impact_1.wav" volume={0.3} />
    </AbsoluteFill>
  );
};

export const MiniComentarios: React.FC = () => (
  <AbsoluteFill>
    <Bg f={0} tone="#1F2A44" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: px, lineHeight: 1.0, textShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ fontSize: 80, color: "#FFFFFF" }}>¿WOOCOMMERCE</div>
      <div style={{ fontSize: 110, color: NG }}>O ANGULAR?</div>
    </div>
    <Comment f={30} at={0} user="isaacaguirre247" text="…trabaja más con señales y Zoneless…" y={470} />
    <Comment f={30} at={0} user="fbnbnz" text="Con woocommerce trabajs rápido…" y={760} />
    <Img src={staticFile("tanix/v2/pose-18.png")} style={{ position: "absolute", left: 540, bottom: 200, translate: "-50% 0", scale: "1.5", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
