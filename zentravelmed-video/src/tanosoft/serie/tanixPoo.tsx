// TanoSoft · TANIX and the messy code: why OOP was born (user's master prompt, 2026-12-11).
// TANIX = poses of the user's new sheet (public/tanix/v2) that change on cue words of the voice,
// pop in and bob with the loudness (src/boca-*.json from scripts/boca.py). Real photos: public/poo
// (free licences, gitignored). One shot per cue word, ~40 cuts.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import * as sunburst from "pixelfx/fx/holy/sunburst";
import { CommentBubble } from "../../efectos/efectos";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-poo-tanix.json";
import { clamp, TanoMark } from "../gitgithub";

const mono = loadJetBrains("normal", { weights: ["500"], subsets: ["latin", "latin-ext"] }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const WINE = "#7B1E33";
const PINK = "#FF5C9A";
const CYAN = "#3CE0FF";
const INK = "#07060A";
const YEL = "#FFC72C";
const GREEN = "#3CF08A";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const TANIX_POO_TOTAL = VOICE_END + END_HOLD;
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

// ---- timeline (all cue words in the order they are spoken) ----
const T = {
  plato: cue("plato"),
  asi: cue("así"),
  facil: cue("¡Fácil"),
  momento: cue("¡Un"),
  donde: cue("¿Dónde"),
  yahora: cue("¿Y"),
  esto: cue("¡Esto"),
  aqui: cue("Y"),
  como: cue("¿cómo"),
  sesenta: cue("En"),
  simula: cue("Simula"),
  nacio: cue("Así"),
  poo: cue("Programación"),
  ahora: cue("¡Ahora"),
  clases: cue("puedo"),
  galletas: cue("Una"),
  producto: cue("La"),
  nombre: cue("nombre"),
  precio: cue("precio"),
  marca: cue("marca"),
  referencia: cue("referencia"),
  mostrar: cue("mostrar"),
  actualizar: cue("actualizar"),
  consultar: cue("consultarse"),
  mira: cue("¡Mira"),
  pilares: cue("La"),
  encap: cue("Encapsulamiento"),
  herencia: cue("Herencia"),
  poli: cue("Polimorfismo"),
  abstra: cue("Abstracción"),
  venta: cue("Así"),
  resuelto: cue("¡Problema"),
  bici: cue("Si"),
  dejalo: cue("Déjalo"),
  like: cue("Dale"),
};

const POSES: [number, number][] = [
  [0, 9], [T.asi - 6, 5], [T.facil, 4], [T.momento, 9], [T.donde, 11], [T.yahora, 8], [T.esto, 10],
  [T.aqui, 12], [T.como, 11], [T.sesenta, 6], [T.simula, 13], [T.poo, 15],
  [T.ahora, 4], [T.galletas, 7], [T.producto, 6], [T.mira, 2],
  [T.pilares, 6], [T.encap, 3], [T.herencia, 8], [T.poli, 13], [T.abstra, 11],
  [T.venta, 5], [T.resuelto, 15], [T.bici, 11], [T.dejalo, 18], [T.like, 4], [VOICE_END, 21],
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
    <Img src={staticFile(`poo/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(f - at, [0, 120], zoom, clamp)), filter: `blur(${blur}px)` }} />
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

const Code: React.FC<{ lines: string[]; size?: number; color?: string; highlight?: (l: string) => string | undefined }> = ({ lines, size = 30, color = "#D6E6FF", highlight }) => (
  <div style={{ fontFamily: mono, fontSize: size, lineHeight: 1.35, color, whiteSpace: "pre" }}>
    {lines.map((l, i) => (
      <div key={i} style={{ color: highlight?.(l) ?? color }}>{l}</div>
    ))}
  </div>
);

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
const MESSY = [
  "var cliente1 = 'Ana'; var cel1 = '300...';",
  "var cliente2 = 'Luis'; var cel2 = '311...';",
  "function venta1(p, c) { total = p * 1.19 }",
  "var producto1 = 'Portátil'; precio1 = 2300",
  "function venta2(p, c) { total = p * 1.19 }",
  "if (cliente3 == ...) { ... } // ??",
  "var vendedor1 = 'Sara'; comision1 = 0.05",
  "inventario[7] = inventario[7] - 1 // ojo",
  "function venta3(p, c) { total = p * 1.19 }",
  "var producto2 = 'Celular'; precio2 = 900",
  "// TODO: arreglar clientes otra vez",
  "var cliente3 = 'Eva'; var cel3 = '320...';",
];

const Cookie: React.FC<{ x: number; y: number; color: string; s?: number; f: number; at: number }> = ({ x, y, color, s = 1, f, at }) => {
  const p = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 170 * s, height: 170 * s, scale: String(p), opacity: p > 0.02 ? 1 : 0, background: "#D9A05B", border: `8px solid ${INK}`, borderRadius: "50%", boxShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ position: "absolute", inset: 22 * s, borderRadius: "50%", background: color }} />
      {[[40, 50], [95, 40], [70, 100], [110, 105]].map(([a, b], i) => (
        <div key={i} style={{ position: "absolute", left: a * s, top: b * s, width: 18 * s, height: 18 * s, background: "#4A2A12" }} />
      ))}
    </div>
  );
};

const Bike: React.FC<{ f: number; color?: string }> = ({ f, color = CYAN }) => (
  <svg width={620} height={380} viewBox="0 0 620 380" style={{ filter: `drop-shadow(0 0 14px ${color})` }}>
    <g fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
      <circle cx={140} cy={260} r={100} />
      <circle cx={480} cy={260} r={100} />
      <g style={{ transformOrigin: "140px 260px", rotate: `${f * 4}deg` }}><line x1={140} y1={160} x2={140} y2={360} /><line x1={40} y1={260} x2={240} y2={260} /></g>
      <g style={{ transformOrigin: "480px 260px", rotate: `${f * 4}deg` }}><line x1={480} y1={160} x2={480} y2={360} /><line x1={380} y1={260} x2={580} y2={260} /></g>
      <polyline points="140,260 260,260 380,130 230,130 140,260" />
      <line x1={260} y1={260} x2={210} y2={95} />
      <line x1={170} y1={95} x2={250} y2={95} />
      <polyline points="480,260 400,80 450,60" />
    </g>
  </svg>
);

// ---- the shots ----
type Shot = { from: number; draw: (f: number) => React.ReactNode };
const N0 = T.asi - 6; // the job notification lands on "y así descubrí…"
const SPAGHETTI = Array.from({ length: 9 }, (_, i) => {
  const pts = Array.from({ length: 7 }, (_, k) => `${(k * 190 + i * 37) % 1180 - 50},${180 + ((i * 211 + k * 397) % 1150)}`);
  return { d: `M ${pts[0]} C ${pts.slice(1, 4).join(" ")} S ${pts.slice(4, 6).join(" ")}`, c: [YEL, PINK, CYAN, "#F3C07A"][i % 4] };
});
const SHOTS: Shot[] = [
  {
    from: 0, // hook: spaghetti code, he is shocked, the question of the episode
    draw: (f) => {
      const shake = Math.sin(f * 2.1) * (f < 12 ? 10 : 3);
      return (
        <>
          <AbsoluteFill style={{ background: "#0D1117" }} />
          <div style={{ position: "absolute", left: 30, top: 150 - ((f * 6) % 400), right: 30, opacity: 0.5, translate: `${shake}px 0` }}>
            <Code lines={[...MESSY, ...MESSY, ...MESSY]} size={30} highlight={(l) => (l.includes("venta") ? PINK : l.includes("cliente") ? YEL : undefined)} />
          </div>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {SPAGHETTI.map((sp, i) => {
              const k = interpolate(f, [T.plato - 8 + i * 2, T.plato + 14 + i * 2], [0, 1], clamp);
              return <path key={i} d={sp.d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} fill="none" stroke={sp.c} strokeWidth={14} strokeLinecap="round" opacity={0.85} />;
            })}
          </svg>
          <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: px, fontWeight: 700, lineHeight: 1.0, textShadow: `8px 8px 0 ${INK}` }}>
            <div style={{ fontSize: 96, color: "#FFFFFF" }}>¿POR QUÉ NACIÓ</div>
            <div style={{ fontSize: 190, color: YEL, scale: String(1 + 0.06 * Math.exp(-Math.max(0, f - T.plato) / 6)) }}>LA POO?</div>
          </div>
          <Tanix f={f} x={540} y={1560} s={3} />
        </>
      );
    },
  },
  {
    from: N0, // the job arrives at his desk
    draw: (f) => (
      <>
        <Foto src="escritorio.jpg" f={f} at={N0} dark={0.55} blur={3} />
        <Panel f={f} at={N0 + 4} x={70} y={230} w={940} h={330} color={PINK}>
          <div style={{ padding: "26px 34px", fontFamily: px, fontWeight: 700, color: "#FFFFFF" }}>
            <div style={{ fontSize: 34, color: PINK }}>NUEVO MENSAJE DE LA TIENDA</div>
            <div style={{ fontSize: 54, lineHeight: 1.12, marginTop: 14 }}>¡TANIX, necesitamos un sistema para administrar nuestra tienda de tecnología!</div>
          </div>
        </Panel>
        {f >= N0 + 40 ? (
          <div style={{ position: "absolute", left: 90, top: 620, width: 520, height: 360, border: `8px solid #FFFFFF`, boxShadow: `12px 12px 0 ${INK}`, rotate: "-4deg", overflow: "hidden", scale: String(pop(f, N0 + 40)) }}>
            <Img src={staticFile(f < N0 + 75 ? "poo/tienda1.jpg" : "poo/tienda3.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ) : null}
        <Tanix f={f} x={760} y={1520} s={2.75} />
      </>
    ),
  },
  {
    from: T.facil - 3,
    draw: (f) => (
      <>
        <Foto src="tienda1.jpg" f={f} at={T.facil} dark={0.6} />
        <Title f={f} at={T.facil} top={230} size={140} color={YEL} text="¡FÁCIL!" />
        {["CLIENTES", "PRODUCTOS", "VENDEDORES", "VENTAS", "INVENTARIO"].map((t, i) => (
          <div key={t} style={{ position: "absolute", left: 60 + (i % 2) * 520, top: 420 + Math.floor(i / 2) * 110, fontFamily: px, fontWeight: 700, fontSize: 52, color: "#FFFFFF", background: WINE, border: `6px solid ${INK}`, padding: "8px 22px", boxShadow: `8px 8px 0 ${INK}`, scale: String(pop(f, T.facil + 18 + i * 10)), rotate: `${(i % 2 ? 2 : -2)}deg` }}>+ {t}</div>
        ))}
        <Tanix f={f} x={540} y={1520} />
      </>
    ),
  },
  {
    from: T.momento - 3, // the code grows into a mess
    draw: (f) => {
      const n = Math.min(MESSY.length * 3, Math.floor((f - T.momento) / 3) + 4);
      const lines = Array.from({ length: n }, (_, i) => MESSY[i % MESSY.length]).slice(-16);
      const shake = f >= T.esto ? Math.sin(f * 2.3) * 8 : 0;
      return (
        <>
          <AbsoluteFill style={{ background: "#0D1117" }} />
          <div style={{ position: "absolute", left: 30, top: 160, right: 30, translate: `${shake}px 0` }}>
            <Code lines={lines} size={29} highlight={(l) => (l.includes("venta") ? PINK : l.includes("cliente") ? YEL : l.includes("??") || l.includes("TODO") ? "#FF5A5A" : undefined)} />
          </div>
          {f >= T.donde ? <Title f={f} at={T.donde} top={830} size={58} color={YEL} align="left" text="¿Y LOS CLIENTES?" /> : null}
          {f >= T.yahora ? <Title f={f} at={T.yahora} top={910} size={58} color={PINK} align="left" text="¿Y LOS PRODUCTOS?" /> : null}
          {f >= T.esto ? (
            <div style={{ position: "absolute", left: 140, top: 380, padding: "14px 30px", background: "#FF3B3B", border: `8px solid ${INK}`, fontFamily: px, fontWeight: 700, fontSize: 96, color: "#FFFFFF", rotate: "-6deg", opacity: Math.floor(f / 6) % 2 ? 1 : 0.85, scale: String(pop(f, T.esto)) }}>¡DESASTRE!</div>
          ) : null}
          <Tanix f={f} x={880} y={1560} s={2.2} />
        </>
      );
    },
  },
  {
    from: T.aqui - 3, // big projects
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <Title f={f} at={T.aqui} top={190} size={84} text="EL PROBLEMA DE LOS" />
        <Title f={f} at={T.aqui + 6} top={285} size={110} color={PINK} text="PROYECTOS GRANDES" />
        {Array.from({ length: 9 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 80 + ((i * 337) % 860), top: 470 + ((i * 151) % 380), width: 150, height: 90, background: [WINE, "#1D4F9E", "#2A6B3A"][i % 3], border: `5px solid ${INK}`, rotate: `${Math.sin(f / 10 + i) * 14}deg`, translate: `${Math.sin(f / 13 + i * 2) * 20}px ${Math.cos(f / 11 + i) * 16}px` }} />
        ))}
        <Tanix f={f} x={540} y={1520} />
      </>
    ),
  },
  {
    from: T.como - 3,
    draw: (f) => (
      <>
        <Holo f={f} bottom="#1A1030" />
        <Title f={f} at={T.como} top={200} size={88} color={YEL} text="¿CÓMO ORGANIZAR" />
        <Title f={f} at={T.como + 6} top={300} size={88} text="SIN CREAR UN CAOS?" />
        {["clientes", "productos", "ventas", "inventario", "vendedores", "pagos"].map((t, i) => (
          <div key={t} style={{ position: "absolute", left: 540 + Math.cos(f / 20 + i) * 380 - 130, top: 720 + Math.sin(f / 20 + i) * 200 - 30, fontFamily: mono, fontSize: 40, color: [PINK, CYAN, YEL][i % 3], textShadow: `3px 3px 0 ${INK}` }}>{t}()</div>
        ))}
        <Tanix f={f} x={540} y={1530} s={2.5} />
      </>
    ),
  },
  {
    from: T.sesenta - 3, // Norway, the sixties
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#2B2118" }} />
        <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0 3px, transparent 3px 7px)" }} />
        <div style={{ position: "absolute", left: 100, top: 200, width: 880, height: 620, background: "#E8DCC0", border: `10px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}`, rotate: "-2deg", scale: String(pop(f, T.sesenta)) }}>
          {/* Norwegian flag in blocks */}
          <div style={{ position: "absolute", left: 50, top: 50, width: 300, height: 220, background: "#BA0C2F" }}>
            <div style={{ position: "absolute", left: 82, top: 0, width: 56, height: 220, background: "#FFFFFF" }} />
            <div style={{ position: "absolute", left: 0, top: 82, width: 300, height: 56, background: "#FFFFFF" }} />
            <div style={{ position: "absolute", left: 96, top: 0, width: 28, height: 220, background: "#00205B" }} />
            <div style={{ position: "absolute", left: 0, top: 96, width: 300, height: 28, background: "#00205B" }} />
          </div>
          <div style={{ position: "absolute", left: 390, top: 60, fontFamily: px, fontWeight: 700, fontSize: 70, color: "#3A2A18", lineHeight: 1.1 }}>NORUEGA<br />AÑOS 60</div>
          <div style={{ position: "absolute", left: 50, top: 320, right: 50, fontFamily: mono, fontSize: 36, color: "#3A2A18", lineHeight: 1.4 }}>Centro Noruego de Computación, Oslo<br />Ole-Johan Dahl y Kristen Nygaard</div>
        </div>
        <Tanix f={f} x={540} y={1530} s={2.5} />
      </>
    ),
  },
  {
    from: T.simula - 3,
    draw: (f) => {
      const txt = "SIMULA 67";
      const n = Math.min(txt.length, Math.floor((f - T.simula) / 2));
      return (
        <>
          <AbsoluteFill style={{ background: "#061006" }} />
          <AbsoluteFill style={{ background: "repeating-linear-gradient(180deg, rgba(60,240,138,0.06) 0 2px, transparent 2px 6px)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: 150, color: GREEN, textShadow: `0 0 24px ${GREEN}` }}>{txt.slice(0, n)}{Math.floor(f / 8) % 2 ? "_" : " "}</div>
          <Panel f={f} at={T.simula + 30} x={120} y={470} w={840} h={250} color={GREEN}>
            <div style={{ padding: 30 }}>
              <Code size={40} color={GREEN} lines={["CLASS Producto;", "BEGIN ... END;", "! trajo clases y objetos"]} />
            </div>
          </Panel>
          <Tanix f={f} x={540} y={1530} s={2.5} />
        </>
      );
    },
  },
  {
    from: T.nacio - 3, // the mess sorts itself into blocks
    draw: (f) => {
      const k = interpolate(f, [T.nacio, T.nacio + 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      const boxes = [["Cliente", YEL], ["Producto", CYAN], ["Vendedor", PINK], ["Venta", GREEN]] as const;
      return (
        <>
          <Holo f={f} />
          {boxes.map(([t, c], i) => {
            const tx = 70 + (i % 2) * 490;
            const ty = 470 + Math.floor(i / 2) * 250;
            const sx = 540 + Math.cos(i * 2.1 + f / 9) * 380 - 200;
            const sy = 640 + Math.sin(i * 1.7 + f / 7) * 300;
            return (
              <div key={t} style={{ position: "absolute", left: sx + (tx - sx) * k, top: sy + (ty - sy) * k, width: 450, height: 200, border: `6px solid ${c}`, background: "rgba(10,20,30,0.8)", boxShadow: `0 0 20px ${c}88`, rotate: `${(1 - k) * (i % 2 ? 25 : -25)}deg` }}>
                <div style={{ padding: "14px 22px", fontFamily: px, fontWeight: 700, fontSize: 52, color: c }}>{t}</div>
                <div style={{ padding: "0 22px", fontFamily: mono, fontSize: 26, color: "#D6E6FF", opacity: k }}>datos + acciones</div>
              </div>
            );
          })}
          {f >= T.poo - 6 ? <Title f={f} at={T.poo - 6} top={170} size={70} color={YEL} text="PROGRAMACIÓN ORIENTADA" /> : null}
          {f >= T.poo - 6 ? <Title f={f} at={T.poo} top={255} size={70} color={YEL} text="A OBJETOS (POO)" /> : null}
          {f >= T.poo ? <PixelFx fx={confetti} x={540} y={700} scale={6} at={T.poo} /> : null}
          <Tanix f={f} x={540} y={1540} s={2.5} />
        </>
      );
    },
  },
  {
    from: T.ahora - 3,
    draw: (f) => (
      <>
        <Foto src="laptop.jpg" f={f} at={T.ahora} dark={0.55} />
        <Title f={f} at={T.ahora} top={210} size={130} color={YEL} text="¡AHORA SÍ!" />
        {f >= T.clases ? <Title f={f} at={T.clases} top={380} size={88} text="CLASES Y OBJETOS" /> : null}
        <Tanix f={f} x={540} y={1530} />
      </>
    ),
  },
  {
    from: T.galletas - 3, // the cookie mold promised in the functions video
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #F3E3C3 0%, #D8B98A 100%)" }} />
        <div style={{ position: "absolute", left: 170, top: 200, width: 740, height: 300, border: `14px dashed ${WINE}`, borderRadius: 40, scale: String(pop(f, T.galletas)) }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontWeight: 700, fontSize: 64, color: WINE }}>MOLDE = CLASE</div>
        </div>
        <Cookie f={f} at={T.galletas + 18} x={110} y={600} color="#FF8FB1" />
        <Cookie f={f} at={T.galletas + 26} x={455} y={560} color="#7A4A2A" />
        <Cookie f={f} at={T.galletas + 34} x={800} y={600} color="#FFE08A" />
        <Title f={f} at={T.galletas + 30} top={810} size={58} color={INK} text="GALLETAS = OBJETOS" />
        <Tanix f={f} x={540} y={1540} s={2.25} />
      </>
    ),
  },
  {
    from: T.producto - 3, // class card fills in as he names each part
    draw: (f) => {
      const attrs: [string, number][] = [["nombre", T.nombre], ["precio", T.precio], ["marca", T.marca], ["referencia", T.referencia]];
      const meths: [string, number][] = [["mostrarInfo()", T.mostrar], ["actualizarPrecio()", T.actualizar], ["consultar()", T.consultar]];
      return (
        <>
          <Holo f={f} />
          <Panel f={f} at={T.producto} x={90} y={170} w={900} h={860}>
            <div style={{ padding: "28px 40px" }}>
              <div style={{ fontFamily: px, fontWeight: 700, fontSize: 70, color: CYAN }}>CLASE: PRODUCTO</div>
              <div style={{ fontFamily: px, fontWeight: 700, fontSize: 44, color: YEL, marginTop: 24 }}>Atributos</div>
              {attrs.map(([a, at]) => (
                <div key={a} style={{ fontFamily: mono, fontSize: 46, color: "#FFFFFF", marginTop: 10, opacity: f >= at - 4 ? 1 : 0.15, translate: `${f >= at - 4 ? 0 : -20}px 0` }}>• {a}</div>
              ))}
              <div style={{ fontFamily: px, fontWeight: 700, fontSize: 44, color: PINK, marginTop: 28 }}>Métodos</div>
              {meths.map(([m, at]) => (
                <div key={m} style={{ fontFamily: mono, fontSize: 46, color: "#FFFFFF", marginTop: 10, opacity: f >= at - 4 ? 1 : 0.15, translate: `${f >= at - 4 ? 0 : -20}px 0` }}>• {m}</div>
              ))}
            </div>
          </Panel>
          <Tanix f={f} x={850} y={1560} s={2} />
        </>
      );
    },
  },
  {
    from: T.mira - 3, // three objects from the same class
    draw: (f) => {
      const items = [
        { foto: "laptop.jpg", n: "Portátil", p: "2.300.000", m: "Marca A", r: "PT-01" },
        { foto: "celular.jpg", n: "Celular", p: "900.000", m: "Marca B", r: "CL-02" },
        { foto: "audifonos.jpg", n: "Audífonos", p: "150.000", m: "Marca C", r: "AU-03" },
      ];
      return (
        <>
          <Holo f={f} />
          <Title f={f} at={T.mira} top={140} size={62} color={CYAN} text="new Producto( ... ) × 3" />
          {items.map((it, i) => (
            <div key={it.n} style={{ position: "absolute", left: 40 + i * 340, top: 260, width: 320, height: 640, background: "rgba(10,30,45,0.85)", border: `4px solid ${[YEL, PINK, GREEN][i]}`, boxShadow: `0 0 20px ${[YEL, PINK, GREEN][i]}66`, scale: String(pop(f, T.mira + 10 + i * 14)), opacity: f >= T.mira + 10 + i * 14 ? 1 : 0 }}>
              <Img src={staticFile(`poo/${it.foto}`)} style={{ width: "100%", height: 260, objectFit: "cover" }} />
              <div style={{ padding: "16px 18px", fontFamily: mono, fontSize: 30, color: "#FFFFFF", lineHeight: 1.55 }}>
                <div style={{ fontFamily: px, fontWeight: 700, fontSize: 40, color: [YEL, PINK, GREEN][i] }}>{it.n}</div>
                <div>precio: ${it.p}</div>
                <div>marca: {it.m}</div>
                <div>ref: {it.r}</div>
              </div>
            </div>
          ))}
          <Tanix f={f} x={540} y={1550} s={2.25} />
        </>
      );
    },
  },
  {
    from: T.pilares - 3,
    draw: (f) => (
      <>
        <Holo f={f} bottom="#1A0A2E" />
        <Title f={f} at={T.pilares} top={170} size={100} color={YEL} text="4 PILARES" />
        {["ENCAPSULAMIENTO", "HERENCIA", "POLIMORFISMO", "ABSTRACCIÓN"].map((t, i) => (
          <Panel key={t} f={f} at={T.pilares + 10 + i * 6} x={60 + (i % 2) * 500} y={330 + Math.floor(i / 2) * 200} w={460} h={160} color={[CYAN, PINK, YEL, GREEN][i]}>
            <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontWeight: 700, fontSize: 40, color: [CYAN, PINK, YEL, GREEN][i] }}>{t}</div>
          </Panel>
        ))}
        <Tanix f={f} x={540} y={1540} s={2.5} />
      </>
    ),
  },
  {
    from: T.encap - 3, // ATM: buttons outside, money locked inside
    draw: (f) => (
      <>
        <Holo f={f} />
        <Title f={f} at={T.encap} top={150} size={82} color={CYAN} text="ENCAPSULAMIENTO" />
        <div style={{ position: "absolute", left: 250, top: 290, width: 580, height: 700, background: "#3A4250", border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, scale: String(pop(f, T.encap)) }}>
          <div style={{ margin: "40px 50px 0", height: 200, background: "#1D4F9E", border: `6px solid ${INK}`, fontFamily: px, fontWeight: 700, fontSize: 44, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>retirar()</div>
          <div style={{ margin: "30px 50px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ height: 50, background: Math.floor(f / 6) % 9 === i ? YEL : "#C9CED6", border: `4px solid ${INK}` }} />)}
          </div>
          <div style={{ position: "absolute", left: 50, right: 50, bottom: 40, height: 140, background: "#22262E", border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
            <div style={{ fontFamily: mono, fontSize: 34, color: "#7A8290" }}>#dinero (privado)</div>
            <div style={{ width: 54, height: 44, background: YEL, border: `6px solid ${INK}`, position: "relative" }}><div style={{ position: "absolute", left: 8, top: -34, width: 26, height: 30, border: `8px solid ${YEL}`, borderBottom: "none" }} /></div>
          </div>
        </div>
        <Tanix f={f} x={900} y={1560} s={2} />
      </>
    ),
  },
  {
    from: T.herencia - 3, // Computer → Laptop (+ battery)
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <Title f={f} at={T.herencia} top={150} size={92} color={PINK} text="HERENCIA" />
        <Panel f={f} at={T.herencia + 4} x={240} y={280} w={600} h={230} color={PINK}>
          <div style={{ padding: "18px 28px", fontFamily: mono, fontSize: 32, color: "#FFFFFF", lineHeight: 1.4 }}>
            <div style={{ fontFamily: px, fontWeight: 700, fontSize: 46, color: PINK }}>Computador</div>
            procesador, memoria<br />encender()
          </div>
        </Panel>
        <div style={{ position: "absolute", left: 528, top: 520, width: 24, height: interpolate(f, [T.herencia + 14, T.herencia + 26], [0, 110], clamp), background: PINK }} />
        <Panel f={f} at={T.herencia + 26} x={240} y={640} w={600} h={300} color={YEL}>
          <div style={{ display: "flex", height: "100%" }}>
            <Img src={staticFile("poo/laptop.jpg")} style={{ width: 240, height: "100%", objectFit: "cover" }} />
            <div style={{ padding: "18px 24px", fontFamily: mono, fontSize: 30, color: "#FFFFFF", lineHeight: 1.45 }}>
              <div style={{ fontFamily: px, fontWeight: 700, fontSize: 42, color: YEL }}>Portátil</div>
              lo hereda todo<br /><span style={{ color: GREEN }}>+ batería</span>
            </div>
          </div>
        </Panel>
        <Tanix f={f} x={900} y={1560} s={2} />
      </>
    ),
  },
  {
    from: T.poli - 3, // same order, different behaviour
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A2208" />
        <Title f={f} at={T.poli} top={150} size={88} color={YEL} text="POLIMORFISMO" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: mono, fontSize: 80, color: "#FFFFFF", textShadow: `0 0 20px ${YEL}`, scale: String(pop(f, T.poli + 6)) }}>pagar()</div>
        {[["EFECTIVO", "cuenta billetes\nda el cambio", GREEN, 70], ["TARJETA", "pide la clave\naprueba el banco", CYAN, 560]].map(([t, d, c, x], i) => (
          <Panel key={t as string} f={f} at={T.poli + 18 + i * 10} x={x as number} y={470} w={450} h={420} color={c as string}>
            <div style={{ padding: 24 }}>
              <div style={{ fontFamily: px, fontWeight: 700, fontSize: 48, color: c as string }}>{t}</div>
              <div style={{ margin: "26px 0", height: 110, background: i ? "linear-gradient(135deg, #1D4F9E, #3CE0FF)" : "#5AA85A", border: `6px solid ${INK}`, borderRadius: i ? 14 : 0 }} />
              <div style={{ fontFamily: mono, fontSize: 30, color: "#FFFFFF", whiteSpace: "pre", lineHeight: 1.4 }}>{d}</div>
            </div>
          </Panel>
        ))}
        <Tanix f={f} x={540} y={1550} s={2} />
      </>
    ),
  },
  {
    from: T.abstra - 3, // drive the car, the engine stays hidden
    draw: (f) => {
      const hide = interpolate(f, [T.abstra + 20, T.abstra + 45], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
      return (
        <>
          <Holo f={f} bottom="#0A2A16" />
          <Title f={f} at={T.abstra} top={150} size={88} color={GREEN} text="ABSTRACCIÓN" />
          <div style={{ position: "absolute", left: 140, top: 300, width: 800, height: 280, background: "#2A2E36", border: `8px solid ${INK}`, overflow: "hidden" }}>
            {Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: 40 + i * 125, top: 40 + (i % 2) * 70, width: 90, height: 140, background: ["#8A8F99", "#C04040", "#5A6270"][i % 3], border: `5px solid ${INK}`, rotate: `${Math.sin(f / 3 + i) * 4}deg` }} />)}
            <div style={{ position: "absolute", inset: 0, background: GREEN, translate: `${(hide - 1) * 100}% 0`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontWeight: 700, fontSize: 54, color: INK }}>MOTOR (OCULTO)</div>
          </div>
          <svg width={420} height={420} viewBox="0 0 420 420" style={{ position: "absolute", left: 330, top: 620, rotate: `${Math.sin(f / 15) * 25}deg`, filter: `drop-shadow(0 0 12px ${GREEN})` }}>
            <g fill="none" stroke={GREEN} strokeWidth={26}>
              <circle cx={210} cy={210} r={170} />
              <line x1={40} y1={210} x2={380} y2={210} />
              <line x1={210} y1={210} x2={210} y2={380} />
            </g>
            <circle cx={210} cy={210} r={44} fill={GREEN} />
          </svg>
          <Tanix f={f} x={900} y={1560} s={2} />
        </>
      );
    },
  },
  {
    from: T.venta - 3, // custom software for the store
    draw: (f) => (
      <>
        <Foto src="tienda3.jpg" f={f} at={T.venta} dark={0.65} blur={2} />
        <Panel f={f} at={T.venta + 4} x={70} y={170} w={940} h={700} color={CYAN}>
          <div style={{ height: 70, background: WINE, display: "flex", alignItems: "center", paddingLeft: 24, fontFamily: px, fontWeight: 700, fontSize: 40, color: "#FFFFFF" }}>tienda.exe, hecho por TanoSoft</div>
          {["Clientes", "Productos", "Vendedores", "Ventas", "Inventario"].map((t, i) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 20, margin: "26px 34px 0", fontFamily: px, fontWeight: 700, fontSize: 50, color: "#FFFFFF", opacity: f >= T.venta + 14 + i * 8 ? 1 : 0.15 }}>
              <div style={{ width: 46, height: 46, background: GREEN, border: `5px solid ${INK}` }} />
              {t}
            </div>
          ))}
          <div style={{ position: "absolute", right: 30, bottom: 26, fontFamily: px, fontWeight: 700, fontSize: 48, color: YEL }}>A TU MEDIDA</div>
        </Panel>
        <Tanix f={f} x={540} y={1540} s={2.5} />
      </>
    ),
  },
  {
    from: T.resuelto - 3,
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <PixelFx fx={sunburst} x={540} y={700} scale={8} at={T.resuelto} opts={{ palette: ["#3a0c18", WINE, "#c0365a", PINK, "#ffb3cf", "#fff0f6", "#ffffff"] }} />
        <Title f={f} at={T.resuelto} top={240} size={112} color={GREEN} text="¡PROBLEMA" />
        <Title f={f} at={T.resuelto + 5} top={360} size={112} color={GREEN} text="RESUELTO!" />
        <Tanix f={f} x={540} y={1530} />
      </>
    ),
  },
  {
    from: T.bici - 3, // the challenge: stays still on screen
    draw: (f) => (
      <>
        <Holo f={f} />
        <div style={{ position: "absolute", left: 230, top: 140, scale: String(pop(f, T.bici)) }}><Bike f={f} /></div>
        <Panel f={f} at={T.bici + 20} x={90} y={540} w={900} h={420} color={YEL}>
          <div style={{ padding: "24px 36px" }}>
            <div style={{ fontFamily: px, fontWeight: 700, fontSize: 64, color: YEL }}>CLASE: BICICLETA</div>
            <div style={{ fontFamily: mono, fontSize: 46, color: "#FFFFFF", marginTop: 22 }}>atributos: ¿ ?</div>
            <div style={{ fontFamily: mono, fontSize: 46, color: "#FFFFFF", marginTop: 16 }}>métodos: ¿ ?</div>
            <div style={{ fontFamily: px, fontWeight: 700, fontSize: 40, color: PINK, marginTop: 26 }}>¡RESPÓNDELO EN COMENTARIOS!</div>
          </div>
        </Panel>
        <Tanix f={f} x={540} y={1560} s={2} />
      </>
    ),
  },
  {
    from: T.dejalo - 3,
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <div style={{ position: "absolute", left: 290, top: 120, scale: "0.8" }}><Bike f={f} color={YEL} /></div>
        <CommentBubble text="color, marchas, pedalear() y frenar()" user="tu_comentario" x={540} y={470} at={T.dejalo + 10} color={PINK} tilt={-2} width={820} />
        {f >= T.like ? <Title f={f} at={T.like} top={680} size={84} color={YEL} text="¡DALE LIKE Y SÍGUENOS!" /> : null}
        <Tanix f={f} x={540} y={1550} s={2.5} />
      </>
    ),
  },
  {
    from: VOICE_END, // logo + TANIX
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <PixelFx fx={sunburst} x={540} y={640} scale={9} at={VOICE_END} opts={{ palette: ["#3a0c18", WINE, "#c0365a", PINK, "#ffb3cf", "#fff0f6", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 640, translate: "-50% -50%", scale: String(pop(f, VOICE_END, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={280} />
          </div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={80} text="PRÓXIMO EPISODIO:" />
        <Title f={f} at={VOICE_END + 16} top={880} size={70} color={YEL} text="¡TUS BICICLETAS!" />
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

export const TanixPoo: React.FC = () => {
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
      <Audio src={staticFile("voiceover/tanosoft-poo-tanix/voz.wav")} />
      <Audio src={staticFile("music/funky.mp3")} volume={(fr) => interpolate(fr, [0, 20, TANIX_POO_TOTAL - 50, TANIX_POO_TOTAL], [0, 0.11, 0.11, 0], clamp)} />
      <Sfx at={N0 + 2} src="notify_1.wav" volume={0.45} />
      <Sfx at={T.plato} src="glitch_1.wav" volume={0.3} />
      {CUTS.map((c) => <Sfx key={c} at={c - 2} src="whoosh_1.wav" volume={0.18} />)}
      <Sfx at={T.esto} src="glitch_1.wav" volume={0.4} />
      <Sfx at={T.aqui} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.simula} src="typing_1.wav" volume={0.35} />
      <Sfx at={T.poo} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.resuelto} src="pop_2.wav" volume={0.4} />
      <Sfx at={T.dejalo + 10} src="notify_2.wav" volume={0.35} />
    </AbsoluteFill>
  );
};

// First frame (cover): question + TANIX confused in front of the messy code.
export const MiniTanixPoo: React.FC = () => (
  <AbsoluteFill style={{ background: "#0D1117" }}>
    <div style={{ position: "absolute", left: 30, top: 560, right: 30, opacity: 0.55 }}>
      <Code lines={MESSY} size={30} highlight={(l) => (l.includes("venta") ? PINK : l.includes("cliente") ? YEL : undefined)} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: px, fontWeight: 700, lineHeight: 1.0, textShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ fontSize: 96, color: "#FFFFFF" }}>¿POR QUÉ NACIÓ</div>
      <div style={{ fontSize: 190, color: YEL }}>LA POO?</div>
    </div>
    <Img src={staticFile("tanix/v2/pose-09.png")} style={{ position: "absolute", left: 540, bottom: 170, translate: "-50% 0", scale: "3.4", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 54 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
