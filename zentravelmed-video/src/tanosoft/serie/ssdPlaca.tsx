// TanoSoft · No todos los SSD son iguales: ¿cuál soporta tu placa madre? (2026-12-10).
// Built from the user's master prompt. The user's 4 real photos carry the video (public/ssd-placa/, out
// of the repo): Kingston KC3000 (M.2 NVMe, one notch), PNY M.2 NVMe in an MSI board (Tech Critter
// watermark cropped off), Crucial MX500 (M.2 SATA, two notches) and WD Green (SATA 2.5").
// On top: kinetic type (Anton), 2D connectors and charts, and a 3D toy that points. Each SSD type keeps
// one colour all through the video: SATA 2.5" green, M.2 SATA amber, M.2 NVMe cyan.
// The spec sheet is an EXAMPLE (stamped), not a real board. Watermark TANOSOFT top-right ~70 %.
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CommentBubble } from "../../efectos/efectos";
import { sans } from "../../fonts";
import voice from "../../voiceover-tanosoft-ssd-placa.json";
import { code, CounterNumber, FlatBadge, heavy, K } from "../../estilos/tipo";
import { clamp, pop, TanoMark } from "../gitgithub";
import { Confetti, Stage, Toy } from "../led/kit3d";
import { GiftOpen } from "./apis";
import { LogoAnim } from "./funcionesVida";
import { makeSerieVideo } from "./SerieTemplate";

const GREEN = "#22C55E"; // SATA 2.5"
const AMBER = "#F59E0B"; // M.2 SATA
const CYAN = "#22D3EE"; // M.2 NVMe
const RED = "#EF4444";
const GOLD = "#F3CF6A";
const INK = "#0B0F17";
const ease = Easing.bezier(0.6, 0, 0.3, 1);
const DEV = { shirt: "#2B7FD4", hair: "#1B1B1F", skin: "#E7B58C", glasses: true } as const;

// Photos and their pixel sizes (to keep the aspect ratio and place marks in % of the photo).
const PH = {
  kc: { src: "kc3000.jpg", w: 900, h: 524 },
  mx: { src: "mx500.jpg", w: 640, h: 480 },
  wd: { src: "wdgreen.jpg", w: 1200, h: 1200 },
  pny: { src: "pny-board.jpg", w: 1919, h: 975 },
} as const;
type PhotoKey = keyof typeof PH;
const img = (k: PhotoKey) => staticFile(`ssd-placa/${PH[k].src}`);

const T: React.FC<{ y: number; size?: number; color?: string; at?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, size = 120, color = K.white, at = 0, children, style }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 8);
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: y, textAlign: "center", fontFamily: heavy, fontSize: size, lineHeight: 1.0, color, textTransform: "uppercase", textShadow: "0 8px 30px rgba(0,0,0,0.75)", opacity: p, scale: String(1.4 - 0.4 * p), ...style }}>
      {children}
    </div>
  );
};
const Chip: React.FC<{ text: string; color: string; y: number; at?: number; x?: number }> = ({ text, color, y, at = 0, x = 540 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% 0", fontFamily: code, fontWeight: 800, fontSize: 44, color: INK, background: color, padding: "8px 24px", whiteSpace: "nowrap", opacity: pop(f, at) }}>
      {text}
    </div>
  );
};
const Bg: React.FC<{ tint: string; children?: React.ReactNode }> = ({ tint, children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, ${tint}55 0%, #0A0D14 70%)` }}>
    {/* faint circuit grid */}
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.18 }}>
      <defs>
        <pattern id="pcb" width="90" height="90" patternUnits="userSpaceOnUse">
          <path d="M0 45 H40 L55 30 H90 M45 0 V25 M45 65 V90" fill="none" stroke={tint} strokeWidth="2" />
          <circle cx="40" cy="45" r="4" fill={tint} />
        </pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#pcb)" />
    </svg>
    {children}
  </AbsoluteFill>
);

// A photo placed in a box with its own aspect ratio; children are drawn in % of the photo.
const Pic: React.FC<{ k: PhotoKey; x: number; y: number; width: number; rot?: number; zoom?: number; origin?: string; children?: React.ReactNode; frame?: string; blur?: number }> = ({ k, x, y, width, rot = 0, zoom = 1, origin = "50% 50%", children, frame, blur }) => {
  const h = (width * PH[k].h) / PH[k].w;
  return (
    <div style={{ position: "absolute", left: x - width / 2, top: y - h / 2, width, height: h, rotate: `${rot}deg`, overflow: "hidden", border: frame ? `8px solid ${frame}` : undefined, boxShadow: "0 30px 70px rgba(0,0,0,0.6)" }}>
      <div style={{ position: "absolute", inset: 0, scale: String(zoom), transformOrigin: origin }}>
        <Img src={img(k)} style={{ width: "100%", height: "100%", filter: blur ? `blur(${blur}px)` : undefined }} />
        {children}
      </div>
    </div>
  );
};
// Full-screen photo with a slow push-in.
const Cover: React.FC<{ k: PhotoKey; from?: number; to?: number; x?: number; y?: number; dur?: number; dim?: number; blur?: number }> = ({ k, from = 1.05, to = 1.2, x = 50, y = 50, dur = 90, dim = 0, blur = 0 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Img src={img(k)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${x}% ${y}%`, scale: String(interpolate(f, [0, dur], [from, to], clamp)), transformOrigin: `${x}% ${y}%`, filter: blur ? `blur(${blur}px)` : undefined }} />
      {dim ? <AbsoluteFill style={{ background: `rgba(6,8,14,${dim})` }} /> : null}
    </AbsoluteFill>
  );
};
// A window onto a photo, zoomed so that the point (px, py) in % sits in the middle of the window.
const CropZoom: React.FC<{ k: PhotoKey; cx: number; cy: number; w: number; h: number; px: number; py: number; zoom: number; frame: string; children?: React.ReactNode }> = ({ k, cx, cy, w, h, px, py, zoom, frame, children }) => {
  const D = w * zoom;
  const DH = (D * PH[k].h) / PH[k].w;
  return (
    <div style={{ position: "absolute", left: cx - w / 2, top: cy - h / 2, width: w, height: h, overflow: "hidden", background: "#E5E7EB", border: `8px solid ${frame}`, boxShadow: "0 30px 70px rgba(0,0,0,0.6)" }}>
      <div style={{ position: "absolute", left: w / 2 - (px / 100) * D, top: h / 2 - (py / 100) * DH, width: D, height: DH }}>
        <Img src={img(k)} style={{ width: "100%", height: "100%" }} />
        {children}
      </div>
    </div>
  );
};
// Marker circle drawn on a photo, in % coordinates.
const Ring: React.FC<{ x: number; y: number; r: number; color: string; at?: number }> = ({ x, y, r, color, at = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 10], [0, 1], clamp);
  const c = 2 * Math.PI * r;
  return (
    <svg style={{ position: "absolute", left: `${x}%`, top: `${y}%`, translate: "-50% -50%", overflow: "visible" }} width={r * 2 + 20} height={r * 2 + 20}>
      <circle cx={r + 10} cy={r + 10} r={r} fill="none" stroke={color} strokeWidth={7} strokeDasharray={c} strokeDashoffset={c * (1 - p)} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
    </svg>
  );
};
const Sfx: React.FC<{ src: string; at: number; vol?: number }> = ({ src, at, vol = 0.4 }) => (
  <Sequence from={at} durationInFrames={30} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
const StepChip: React.FC<{ n: number; of: number; color?: string }> = ({ n, of, color = GOLD }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 60, top: 250, fontFamily: heavy, fontSize: 64, color: INK, background: color, padding: "4px 26px", opacity: pop(f, 0, 6) }}>
      PASO {n}/{of}
    </div>
  );
};

// ---------- 1 · Hook ----------
const HookKc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg tint={CYAN}>
      <Pic k="kc" x={540} y={900} width={1000} rot={-8} zoom={interpolate(f, [0, 60], [1.0, 1.22], clamp)} origin="85% 30%" />
      <T y={300} size={230} color={GOLD} at={0}>¡OJO!</T>
      <T y={1240} size={70} at={10}>de los más rápidos…</T>
    </Bg>
  );
};
const HookError: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f > 8 && f < 20 ? Math.sin(f * 3) * 14 : 0;
  return (
    <AbsoluteFill style={{ translate: `${shake}px 0` }}>
      <Cover k="pny" from={1.6} to={1.9} x={55} y={55} dur={60} dim={0.25} />
      <AbsoluteFill style={{ background: RED, opacity: f > 8 && f < 12 ? 0.35 : 0 }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[
          [300, 650, 780, 1130],
          [780, 650, 300, 1130],
        ].map(([a, b, c, d], i) => {
          const p = interpolate(f, [8 + i * 3, 14 + i * 3], [0, 1], clamp);
          return <line key={i} x1={a} y1={b} x2={a + (c - a) * p} y2={b + (d - b) * p} stroke={RED} strokeWidth={46} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 20px rgba(239,68,68,0.8))" }} />;
        })}
      </svg>
      <T y={300} size={110} at={10}>no lo puedes</T>
      <T y={420} size={110} color={RED} at={14}>instalar</T>
      <Sfx src="sfx/glitch_1.wav" at={8} vol={0.45} />
    </AbsoluteFill>
  );
};
const NoIguales: React.FC = () => {
  const f = useCurrentFrame();
  const cards: { k: PhotoKey; c: string }[] = [
    { k: "wd", c: GREEN },
    { k: "mx", c: AMBER },
    { k: "kc", c: CYAN },
  ];
  return (
    <Bg tint="#3B4A7A">
      {cards.map((c, i) => {
        const p = pop(f, 2 + i * 4);
        return (
          <div key={c.k} style={{ opacity: p, translate: `0 ${(1 - p) * -300}px` }}>
            <Pic k={c.k} x={200 + i * 340} y={1050 + (i % 2) * 60} width={300} rot={(i - 1) * 7} frame={c.c} />
          </div>
        );
      })}
      <T y={330} size={150} at={0}>NO TODOS</T>
      <T y={480} size={150} at={4}>LOS SSD</T>
      <T y={630} size={150} color={GOLD} at={8}>SON IGUALES</T>
    </Bg>
  );
};

// ---------- 2 · Curiosity: a hint you can see without opening anything ----------
const Lupa: React.FC = () => {
  const f = useCurrentFrame();
  const cx = interpolate(f, [0, 70], [250, 880], { ...clamp, easing: ease });
  const cy = 860 + Math.sin(f / 8) * 30;
  const W = 1040;
  const H = (W * PH.kc.h) / PH.kc.w;
  const top = 960 - H / 2;
  return (
    <AbsoluteFill style={{ background: "#0A0D14" }}>
      <div style={{ position: "absolute", left: 20, top, width: W, height: H }}>
        <Img src={img("kc")} style={{ width: "100%", height: "100%", filter: "blur(14px) brightness(0.6)" }} />
      </div>
      {/* sharp copy, only inside the lens */}
      <div style={{ position: "absolute", left: 20, top, width: W, height: H, clipPath: `circle(150px at ${cx - 20}px ${cy - top}px)` }}>
        <Img src={img("kc")} style={{ width: "100%", height: "100%", filter: "blur(9px)" }} />
      </div>
      <div style={{ position: "absolute", left: cx, top: cy, width: 300, height: 300, translate: "-50% -50%", borderRadius: "50%", border: `16px solid ${GOLD}`, boxShadow: `0 0 40px ${GOLD}88` }} />
      <div style={{ position: "absolute", left: cx + 100, top: cy + 100, width: 40, height: 200, background: GOLD, rotate: "-45deg", transformOrigin: "top center" }} />
      <T y={340} size={120} at={2}>UNA PISTA</T>
      <T y={470} size={120} color={GOLD} at={8}>A SIMPLE VISTA</T>
    </AbsoluteFill>
  );
};

// ---------- 3 · The three types ----------
const TypeCard: React.FC<{ k: PhotoKey; color: string; n: number; name: string; sub: string; zoom?: number; children?: React.ReactNode; width?: number }> = ({ k, color, n, name, sub, children, width = 900 }) => {
  const f = useCurrentFrame();
  return (
    <Bg tint={color}>
      <div style={{ position: "absolute", left: 60, top: 250, fontFamily: heavy, fontSize: 70, color: INK, background: color, padding: "2px 24px", opacity: pop(f, 0, 6) }}>TIPO {n}/3</div>
      <Pic k={k} x={540} y={900} width={width} zoom={interpolate(f, [0, 90], [1.0, 1.1], clamp)} rot={-3} />
      {children}
      <T y={1230} size={110} color={color} at={4}>{name}</T>
      <T y={1350} size={52} at={12} style={{ fontFamily: sans, fontWeight: 700, textTransform: "none" }}>{sub}</T>
    </Bg>
  );
};
const Tipo1: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [14, 34], [0, 1], { ...clamp, easing: ease });
  return (
    <TypeCard k="wd" color={GREEN} n={1} name={'SATA 2,5"'} sub="cable de datos + cable de energía" width={760}>
      {/* two cables plug into the connector on the drive's left end */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M -40 ${700} C 120 700, 150 ${820}, ${-40 + 270 * p} ${870}`} fill="none" stroke="#E11D48" strokeWidth={26} strokeLinecap="round" />
        <path d={`M -40 ${1060} C 120 1060, 150 ${960}, ${-40 + 300 * p} ${940}`} fill="none" stroke="#FBBF24" strokeWidth={34} strokeLinecap="round" />
      </svg>
      <Chip text="DATOS" color="#FDA4AF" y={600} x={200} at={30} />
      <Chip text="ENERGÍA" color="#FDE68A" y={1090} x={230} at={34} />
    </TypeCard>
  );
};
const Tipo2: React.FC = () => <TypeCard k="mx" color={AMBER} n={2} name="M.2 SATA" sub="pequeño… pero por dentro sigue siendo SATA" />;
const Tipo3: React.FC = () => <TypeCard k="kc" color={CYAN} n={3} name="M.2 NVMe" sub="va por PCIe: varias veces más rápido" />;
// Same-scale bars: SATA ~560 MB/s (Samsung 870 EVO datasheet) vs NVMe PCIe 4.0 up to 7,000 MB/s (Kingston KC3000).
const Velocidad: React.FC = () => {
  const f = useCurrentFrame();
  const cols = [
    { t: 'SATA 2,5"', v: 560, c: GREEN, lab: "~560" },
    { t: "M.2 SATA", v: 560, c: AMBER, lab: "~560" },
    { t: "M.2 NVMe", v: 7000, c: CYAN, lab: "hasta 7.000" },
  ];
  const maxH = 900;
  return (
    <AbsoluteFill style={{ background: "#0A0D14" }}>
      <T y={230} size={80} at={0}>lectura máxima</T>
      <T y={320} size={46} at={2} style={{ fontFamily: code, textTransform: "none" }}>MB/s, según el fabricante</T>
      {cols.map((c, i) => {
        const grow = interpolate(f, [8 + i * 6, 40 + i * 6], [0, 1], { ...clamp, easing: ease });
        const h = Math.max(30, (c.v / 7000) * maxH) * grow;
        return (
          <div key={c.t} style={{ position: "absolute", left: 110 + i * 300, width: 240, bottom: 560 }}>
            <div style={{ fontFamily: heavy, fontSize: 46, color: c.c, textAlign: "center", opacity: grow, marginBottom: 10 }}>{c.lab}</div>
            <div style={{ height: h, background: c.c, boxShadow: `0 0 40px ${c.c}88` }} />
            <div style={{ position: "absolute", top: "100%", left: -20, right: -20, marginTop: 16, fontFamily: heavy, fontSize: 46, color: K.white, textAlign: "center" }}>{c.t}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, textAlign: "center", fontFamily: sans, fontSize: 28, color: "#9CA3AF" }}>Samsung 870 EVO (SATA) · Kingston KC3000 (NVMe PCIe 4.0)</div>
    </AbsoluteFill>
  );
};

// ---------- 4 · The M.2 trap (the surprise: the notches) ----------
const FormaNoTec: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [26, 36], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: K.yellow }}>
      <T y={380} size={260} color={INK} at={0} style={{ textShadow: "none" }}>M.2 =</T>
      <T y={680} size={190} color={INK} at={6} style={{ textShadow: "none" }}>FORMA</T>
      <div style={{ position: "absolute", left: 0, right: 0, top: 930, textAlign: "center", opacity: pop(f, 16) }}>
        <span style={{ position: "relative", fontFamily: heavy, fontSize: 130, color: K.wine }}>
          TECNOLOGÍA
          <span style={{ position: "absolute", left: -10, right: -10, top: "52%", height: 22, background: INK, scale: `${strike} 1`, transformOrigin: "left" }} />
        </span>
      </div>
      <T y={1110} size={90} color={INK} at={34} style={{ textShadow: "none" }}>no es la tecnología</T>
    </AbsoluteFill>
  );
};
const Gemelos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg tint="#334155">
      <div style={{ opacity: pop(f, 0), translate: `${(1 - pop(f, 0)) * -400}px 0` }}>
        <Pic k="mx" x={540} y={600} width={560} frame={AMBER} />
      </div>
      <Chip text="SATA" color={AMBER} y={340} at={4} />
      <div style={{ opacity: pop(f, 8), translate: `${(1 - pop(f, 8)) * 400}px 0` }}>
        <Pic k="kc" x={540} y={1110} width={700} frame={CYAN} />
      </div>
      <Chip text="NVMe" color={CYAN} y={1330} at={12} />
      <T y={830} size={90} color={GOLD} at={22}>¿gemelos?</T>
    </Bg>
  );
};
// Zoom on both connectors. Notches measured on the user's photos (in % of each photo):
// MX500 (B+M key): 65.5 %, 15 % and 83.5 %, 37 %. KC3000 (M key): 90.3 %, 37.5 %.
const Muescas: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 24], [1.1, 2.0], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#0A0D14" }}>
      <T y={220} size={90} color={GOLD} at={0}>la pista: el conector</T>
      <CropZoom k="mx" cx={540} cy={640} w={940} h={480} px={75.5} py={26} zoom={z} frame={AMBER}>
        <Ring x={65.5} y={15} r={40} color={RED} at={28} />
        <Ring x={85.6} y={37.5} r={40} color={RED} at={34} />
      </CropZoom>
      <Chip text="2 muescas → casi siempre SATA" color={AMBER} y={900} at={30} />
      <CropZoom k="kc" cx={540} cy={1150} w={940} h={420} px={88} py={36} zoom={z} frame={CYAN}>
        <Ring x={88.9} y={37.2} r={34} color={RED} at={44} />
      </CropZoom>
      <Chip text="1 muesca → casi siempre NVMe" color={CYAN} y={1375} at={46} />
      <Sfx src="sfx/pop_1.wav" at={28} />
      <Sfx src="sfx/pop_2.wav" at={44} />
    </AbsoluteFill>
  );
};
// Two example slots: one takes both, the other only NVMe.
const Slot: React.FC<{ y: number; name: string; ok: { t: string; yes: boolean; c: string }[]; at: number }> = ({ y, name, ok, at }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, background: "#111827", border: "4px solid #374151", padding: "26px 34px", opacity: pop(f, at) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ width: 300, height: 56, background: "#1F2937", border: "4px solid #9CA3AF", position: "relative" }}>
          <div style={{ position: "absolute", left: 40, top: 8, right: 40, height: 28, background: "repeating-linear-gradient(90deg, #D4A017 0 8px, transparent 8px 14px)" }} />
        </div>
        <div style={{ fontFamily: heavy, fontSize: 64, color: K.white }}>{name}</div>
      </div>
      <div style={{ display: "flex", gap: 30, marginTop: 22 }}>
        {ok.map((o, i) => (
          <div key={o.t} style={{ fontFamily: heavy, fontSize: 64, color: o.yes ? o.c : "#6B7280", opacity: pop(f, at + 8 + i * 6), textDecoration: o.yes ? undefined : "line-through" }}>
            {o.t} {o.yes ? "✓" : "✗"}
          </div>
        ))}
      </div>
    </div>
  );
};
const Ranuras: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0F172A 0%, #020617 100%)" }}>
    <T y={250} size={84} at={0}>depende de la placa</T>
    <Slot y={480} name="placa A" at={4} ok={[{ t: "SATA", yes: true, c: AMBER }, { t: "NVMe", yes: true, c: CYAN }]} />
    <Slot y={860} name="placa B" at={20} ok={[{ t: "SATA", yes: false, c: AMBER }, { t: "NVMe", yes: true, c: CYAN }]} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1250, textAlign: "center", fontFamily: sans, fontSize: 30, color: "#9CA3AF" }}>ejemplo · cada placa lo dice en su ficha</div>
  </AbsoluteFill>
);
// Ruler: 22 mm wide, 30 / 42 / 80 mm long, drawn to scale (10 px per mm).
const Regla: React.FC = () => {
  const f = useCurrentFrame();
  const sticks = [
    { t: "2230", l: 30 },
    { t: "2242", l: 42 },
    { t: "2280", l: 80 },
  ];
  return (
    <AbsoluteFill style={{ background: "#0A0D14" }}>
      <T y={240} size={100} at={0}>ojo con el largo</T>
      <div style={{ position: "absolute", left: 60, top: 470, width: 800, height: 70, background: GOLD, opacity: pop(f, 2) }}>
        {Array.from({ length: 89 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: i * 9, bottom: 0, width: 3, height: i % 10 === 0 ? 40 : i % 5 === 0 ? 26 : 14, background: INK }} />
        ))}
      </div>
      {sticks.map((s, i) => {
        const p = interpolate(f, [8 + i * 8, 22 + i * 8], [0, 1], { ...clamp, easing: ease });
        return (
          <div key={s.t} style={{ position: "absolute", left: 60, top: 620 + i * 240, display: "flex", alignItems: "center", gap: 30 }}>
            <div style={{ width: s.l * 9 * p, height: 198, background: "#111827", border: `5px solid ${CYAN}`, position: "relative" }}>
              <div style={{ position: "absolute", right: 0, top: 30, bottom: 30, width: 40, background: "repeating-linear-gradient(180deg, #D4A017 0 8px, transparent 8px 13px)" }} />
            </div>
            <div style={{ fontFamily: heavy, fontSize: 80, color: K.white, opacity: p }}>{s.t}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, textAlign: "center", fontFamily: code, fontSize: 36, color: "#9CA3AF" }}>22 mm de ancho × 30, 42 u 80 mm de largo</div>
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const at = 60;
  const on = f > at;
  return (
    <AbsoluteFill>
      <Cover k="pny" from={1.3} to={1.4} blur={12} dim={0.45} />
      <Stage cam={[0, 1.4, 4.4]} look={[0, 1.1, 0]} floor={null}>
        <Toy position={[0, -0.2, 0]} {...DEV} mood="happy" anim={on ? "jump" : "wave"} />
        {on ? <Confetti count={24} area={2.2} top={3.4} /> : null}
      </Stage>
      <T y={300} size={90} at={2}>antes de ir</T>
      <T y={400} size={90} color={GOLD} at={6}>a la tienda</T>
      <div style={{ position: "absolute", left: 540, top: 1250, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 18, background: on ? K.wine : "#FFFFFF", border: `6px solid ${INK}`, padding: "20px 44px", opacity: pop(f, 16), scale: String(interpolate(f, [at - 4, at, at + 6], [1, 0.9, 1], clamp)) }}>
        <TanoMark size={70} />
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: on ? "#FFFFFF" : INK, whiteSpace: "nowrap" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
      <Sfx src="sfx/click_1.wav" at={at} />
    </AbsoluteFill>
  );
};

// ---------- 5 · How to check ----------
// Windows "Información del sistema" (msinfo32), drawn with the labels it shows in Spanish
// (checked on the user's PC on 2026-12-10). The values are placeholders, not a real board.
const InfoSistema: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    ["Nombre del SO", "Microsoft Windows 11"],
    ["Procesador", "…"],
    ["Fabricante de la placa base", "MARCA"],
    ["Producto placa base", "MODELO-EXACTO"],
    ["Versión de la placa base", "…"],
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg, #0E3A6E 0%, #0A1A33 100%)" }}>
      <StepChip n={1} of={5} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 380, background: "#F3F3F3", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", opacity: pop(f, 2) }}>
        <div style={{ background: "#FFFFFF", padding: "14px 24px", fontFamily: sans, fontSize: 32, color: "#111", borderBottom: "2px solid #DDD" }}>Información del sistema</div>
        <div style={{ padding: "14px 0" }}>
          {rows.map(([a, b], i) => {
            const hot = i === 2 || i === 3;
            const lit = hot && f > 26 + (i - 2) * 8;
            return (
              <div key={a} style={{ display: "flex", padding: "12px 24px", fontFamily: sans, fontSize: 32, background: lit ? "#CCE4F7" : undefined, color: "#111", outline: lit ? `5px solid ${GOLD}` : undefined }}>
                <div style={{ width: "58%" }}>{a}</div>
                <div style={{ fontWeight: lit ? 800 : 400 }}>{b}</div>
              </div>
            );
          })}
        </div>
      </div>
      <Stage cam={[0, 1.2, 5]} look={[0, 0.8, 0]} floor={null}>
        <Toy position={[1.1, -1.2, 0]} rotY={-0.5} {...DEV} mood="happy" anim="point" />
      </Stage>
      <div style={{ position: "absolute", left: 60, top: 1000, fontFamily: code, fontWeight: 800, fontSize: 38, color: K.white, opacity: pop(f, 10) }}>
        Inicio → «información del sistema»
      </div>
    </AbsoluteFill>
  );
};
const Fabricante: React.FC = () => {
  const f = useCurrentFrame();
  const typed = "MODELO-EXACTO especificaciones".slice(0, Math.floor(Math.max(0, f - 10) * 1.2));
  return (
    <AbsoluteFill style={{ background: "#0B1220" }}>
      <StepChip n={2} of={5} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 380, background: "#FFFFFF", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", opacity: pop(f, 2) }}>
        <div style={{ background: "#E5E7EB", padding: "16px 24px", display: "flex", gap: 12, alignItems: "center" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />
          ))}
          <div style={{ flex: 1, marginLeft: 16, background: "#FFFFFF", padding: "8px 18px", fontFamily: code, fontSize: 30, color: "#111" }}>🔒 sitio-oficial-del-fabricante</div>
        </div>
        <div style={{ padding: "40px 30px", height: 520 }}>
          <div style={{ border: "3px solid #9CA3AF", padding: "16px 20px", fontFamily: code, fontSize: 36, color: "#111" }}>
            🔎 {typed}
            <span style={{ opacity: f % 20 < 10 ? 1 : 0 }}>|</span>
          </div>
          {["Especificaciones", "Soporte", "Manual"].map((t, i) => (
            <div key={t} style={{ marginTop: 28, fontFamily: sans, fontWeight: 700, fontSize: 44, color: i === 0 ? "#1D4ED8" : "#374151", textDecoration: i === 0 ? "underline" : undefined, opacity: pop(f, 44 + i * 5) }}>
              {t}
            </div>
          ))}
        </div>
      </div>
      <T y={1060} size={80} color={GOLD} at={30}>solo la página oficial</T>
    </AbsoluteFill>
  );
};
// EXAMPLE spec sheet (stamped). Not a real board: it only shows where each thing appears.
const FICHA = [
  { k: "head", t: "ALMACENAMIENTO" },
  { k: "m2a", t: "M2_1: PCIe 4.0 x4 · solo NVMe" },
  { k: "m2b", t: "M2_2: PCIe 3.0 x4 y SATA" },
  { k: "size", t: "Tamaños: 2242 / 2260 / 2280" },
  { k: "sata", t: "4 × SATA 6 Gb/s" },
  { k: "note", t: "* M2_2 en modo SATA apaga SATA_3" },
];
const Ficha: React.FC<{ paso: number; hot: string[]; title?: string }> = ({ paso, hot, title }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0A0D14" }}>
      <StepChip n={paso} of={5} />
      <div style={{ position: "absolute", left: 50, right: 50, top: 380, background: "#F8FAFC", padding: "30px 34px", boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: "#64748B", marginBottom: 10 }}>Especificaciones</div>
        {FICHA.map((r, i) => {
          const lit = hot.includes(r.k) && f > 10;
          return (
            <div key={r.k} style={{ fontFamily: r.k === "head" ? heavy : code, fontWeight: 800, fontSize: r.k === "head" ? 60 : r.k === "note" ? 30 : 38, color: r.k === "head" ? "#0F172A" : "#1E293B", padding: "12px 14px", background: lit ? "#FDE68A" : undefined, opacity: lit || hot.length === 0 ? 1 : 0.45, scale: lit ? String(interpolate(f, [10, 16], [0.97, 1], clamp)) : undefined, transformOrigin: "left" }}>
              {r.t}
              {i === 0 ? null : null}
            </div>
          );
        })}
        <div style={{ position: "absolute", right: 30, top: 24, rotate: "-12deg", border: `6px solid ${RED}`, color: RED, fontFamily: heavy, fontSize: 64, padding: "0 18px", opacity: 0.9 }}>EJEMPLO</div>
      </div>
      {title ? <T y={1060} size={80} color={GOLD} at={14}>{title}</T> : null}
    </AbsoluteFill>
  );
};
const Paso3: React.FC = () => <Ficha paso={3} hot={["head"]} title="especificaciones → almacenamiento" />;
const Paso4: React.FC = () => <Ficha paso={4} hot={["m2a", "m2b"]} title="¿SATA, NVMe o los dos? ¿qué PCIe?" />;
const Paso5: React.FC = () => <Ficha paso={5} hot={["size"]} title="los tamaños que admite" />;

// ---------- 6 · Three more details ----------
const Velocimetro: React.FC = () => {
  const f = useCurrentFrame();
  // Needle wants to go to the end of the dial (PCIe 4.0) but stops at the PCIe 3.0 limit.
  const want = interpolate(f, [6, 30], [-120, 70], { ...clamp, easing: Easing.out(Easing.quad) });
  const ang = Math.min(want, -5) + (want > -5 ? Math.sin(f * 2) * 2 : 0);
  const rad = ((ang - 90) * Math.PI) / 180;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #1E293B 0%, #020617 75%)" }}>
      <T y={230} size={72} color={CYAN} at={0}>SSD PCIe 4.0</T>
      <T y={320} size={72} at={4}>en ranura PCIe 3.0</T>
      <svg width={1080} height={900} style={{ position: "absolute", top: 480 }}>
        <path d="M 190 560 A 350 350 0 0 1 890 560" fill="none" stroke="#334155" strokeWidth={50} />
        <path d="M 190 560 A 350 350 0 0 1 534 210" fill="none" stroke={CYAN} strokeWidth={50} />
        <line x1={540} y1={180} x2={540} y2={260} stroke={RED} strokeWidth={12} />
        <text x={540} y={160} textAnchor="middle" fill={RED} fontFamily={heavy} fontSize={46}>tope PCIe 3.0</text>
        <text x={900} y={630} textAnchor="middle" fill="#64748B" fontFamily={heavy} fontSize={40}>PCIe 4.0</text>
        <line x1={540} y1={560} x2={540 + Math.cos(rad) * 300} y2={560 + Math.sin(rad) * 300} stroke={K.white} strokeWidth={16} strokeLinecap="round" />
        <circle cx={540} cy={560} r={30} fill={K.white} />
      </svg>
      <T y={1180} size={90} color={GOLD} at={34}>funciona… a velocidad 3.0</T>
    </AbsoluteFill>
  );
};
const Calor: React.FC = () => {
  const f = useCurrentFrame();
  const heat = interpolate(f, [4, 30], [0, 1], clamp);
  const sinkY = interpolate(f, [40, 54], [-700, 0], { ...clamp, easing: Easing.out(Easing.bounce) });
  const cool = interpolate(f, [56, 80], [1, 0.25], clamp);
  return (
    <AbsoluteFill style={{ background: "#0A0D14" }}>
      <Pic k="kc" x={540} y={900} width={980}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 45% 55%, #FF2D00 0%, #FF9500 35%, #FFE000 55%, transparent 80%)", mixBlendMode: "screen", opacity: heat * cool * 0.85 }} />
      </Pic>
      {/* heatsink (aluminium fins) drops on the drive */}
      <div style={{ position: "absolute", left: 120, right: 160, top: 760 + sinkY, height: 260, rotate: "-0deg", background: "repeating-linear-gradient(90deg, #CBD5E1 0 26px, #64748B 26px 40px)", border: "6px solid #334155", opacity: f > 38 ? 1 : 0 }} />
      <T y={330} size={110} color={f > 54 ? CYAN : "#FF7A1A"} at={2}>{f > 54 ? "disipador" : "se calientan"}</T>
      <Sfx src="sfx/impact_1.wav" at={52} vol={0.3} />
    </AbsoluteFill>
  );
};
const Puertos: React.FC = () => {
  const f = useCurrentFrame();
  const used = f > 20;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #111827 0%, #030712 100%)" }}>
      <T y={240} size={80} at={0}>en varias placas…</T>
      <div style={{ position: "absolute", left: 110, top: 470, width: 860, height: 140, border: `6px solid ${used ? AMBER : "#4B5563"}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 64, color: used ? AMBER : "#9CA3AF", background: used ? "#F59E0B22" : undefined }}>
        RANURA M.2 {used ? "EN USO" : ""}
      </div>
      <div style={{ position: "absolute", left: 110, right: 110, top: 720, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
        {[1, 2, 3, 4].map((n) => {
          const off = used && n >= 3 && f > 30 + (n - 3) * 8;
          return (
            <div key={n} style={{ height: 160, border: `6px solid ${off ? RED : GREEN}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 56, color: off ? RED : GREEN, background: off ? "#7F1D1D55" : "#14532D44" }}>
              SATA {n} {off ? "✗" : "✓"}
            </div>
          );
        })}
      </div>
      <T y={1180} size={84} color={GOLD} at={46}>algunos puertos se apagan</T>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1290, textAlign: "center", fontFamily: sans, fontSize: 28, color: "#9CA3AF" }}>ejemplo · cuáles se apagan depende del modelo</div>
      <Sfx src="sfx/glitch_1.wav" at={30} vol={0.25} />
    </AbsoluteFill>
  );
};
const Manual: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [4, 22], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3F2A1A 0%, #120B06 80%)" }}>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 820, height: 600, perspective: 1600 }}>
        <div style={{ position: "absolute", left: "50%", width: "50%", height: "100%", background: "#F8FAFC", padding: 30, fontFamily: code, fontSize: 28, color: "#334155" }}>
          {["M.2_1 …", "M.2_2 …", "SATA …"].map((t, i) => (
            <div key={t} style={{ marginTop: 20, background: i === 1 && f > 30 ? "#FDE68A" : undefined }}>{t}</div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, width: "50%", height: "100%", background: "#F1F5F9", borderRight: "4px solid #CBD5E1", padding: 30, fontFamily: heavy, fontSize: 54, color: K.wine, lineHeight: 1.1 }}>MANUAL<br />DE LA<br />PLACA</div>
        <div style={{ position: "absolute", left: "50%", width: "50%", height: "100%", background: K.wine, transformOrigin: "left center", rotate: `y ${-180 * open}deg`, backfaceVisibility: "hidden", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 80, color: K.white }}>MANUAL</div>
      </div>
      <T y={1250} size={90} color={GOLD} at={20}>todo sale en el manual</T>
    </AbsoluteFill>
  );
};

// ---------- 7 · Gift: checklist to screenshot ----------
const LISTA = ["Modelo exacto de la placa", "¿SATA, NVMe o los dos?", "Generación PCIe (3.0, 4.0, 5.0)", "Tamaño: 2280, 2242…", "¿Qué puertos SATA se apagan?"];
const Checklist: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: K.yellow }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: heavy, fontSize: 96, color: INK }}>ANTES DE COMPRAR</div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 400, display: "flex", flexDirection: "column", gap: 26 }}>
        {LISTA.map((t, i) => {
          const done = f > 10 + i * 7;
          return (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 26, background: "#FFFFFF", border: `5px solid ${INK}`, padding: "22px 26px" }}>
              <div style={{ width: 66, height: 66, border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 56, color: K.green, flexShrink: 0 }}>{done ? "✓" : ""}</div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 46, color: INK }}>{t}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 40, color: INK }}>📸 tómale pantallazo · TanoSoft</div>
    </AbsoluteFill>
  );
};

// ---------- 8 · Sales: a custom inventory app for a PC parts shop ----------
const Inventario: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    { t: "SSD M.2 NVMe", n: 12, c: CYAN },
    { t: "SSD M.2 SATA", n: 7, c: AMBER },
    { t: 'SSD SATA 2,5"', n: 9, c: GREEN },
    { t: "Memorias RAM", n: 15, c: "#A78BFA" },
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A0E18 0%, #120509 100%)" }}>
      <T y={200} size={84} at={0}>como tú trabajas</T>
      <div style={{ position: "absolute", left: 230, top: 360, width: 560, height: 880, borderRadius: 60, background: "#111", padding: 16, opacity: pop(f, 4), translate: `0 ${(1 - pop(f, 4)) * 300}px` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 46, background: "#F1F5F9", overflow: "hidden" }}>
          <div style={{ background: K.wine, padding: "60px 30px 26px", color: "#FFFFFF", fontFamily: sans }}>
            <div style={{ fontWeight: 800, fontSize: 44 }}>Inventario</div>
            <div style={{ fontSize: 28, opacity: 0.85 }}>tu tienda de computadores</div>
          </div>
          {rows.map((r, i) => (
            <div key={r.t} style={{ margin: "22px 22px 0", padding: "20px 22px", background: "#FFFFFF", display: "flex", alignItems: "center", gap: 16, opacity: pop(f, 14 + i * 5) }}>
              <div style={{ width: 22, height: 22, borderRadius: 11, background: r.c }} />
              <div style={{ flex: 1, fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#0F172A" }}>{r.t}</div>
              <div style={{ fontFamily: code, fontWeight: 800, fontSize: 36, color: "#0F172A" }}>{r.n}</div>
            </div>
          ))}
        </div>
      </div>
      <T y={1280} size={80} color={GOLD} at={30}>a la medida</T>
    </AbsoluteFill>
  );
};

// ---------- 9 · Close ----------
const Encendido: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > 26;
  const bar = interpolate(f, [30, 60], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      {!on ? <Cover k="pny" from={1.1} to={1.25} dur={26} x={60} y={55} /> : null}
      {on ? (
        <AbsoluteFill style={{ background: "#000" }}>
          <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%" }}>
            <TanoMark size={180} />
          </div>
          <div style={{ position: "absolute", left: 290, top: 980, width: 500, height: 14, background: "#1F2937" }}>
            <div style={{ width: `${bar * 100}%`, height: "100%", background: CYAN, boxShadow: `0 0 20px ${CYAN}` }} />
          </div>
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(f, [24, 26, 30], [0, 0.9, 0], clamp) }} />
      <T y={260} size={90} at={4}>el que tu placa</T>
      <T y={360} size={110} color={GOLD} at={8}>entiende</T>
      <Sfx src="sfx/riser_1.wav" at={12} vol={0.3} />
    </AbsoluteFill>
  );
};
const Comentarios: React.FC = () => (
  <AbsoluteFill>
    <Cover k="pny" from={1.2} to={1.3} dim={0.5} blur={10} />
    <T y={220} size={90} color={GOLD} at={0}>¿qué placa tienes?</T>
    <CommentBubble text="Tengo una B450M, ¿cuál le sirve?" user="camilo.pc" y={480} at={8} color={CYAN} tilt={-3} width={820} />
    <CommentBubble text="La mía es de portátil 😅" user="dani_gamer" y={740} at={20} color={AMBER} tilt={2} width={720} />
    <CommentBubble text="H610 aquí 🙋" user="sofi.tech" y={1000} at={32} color={GREEN} tilt={-2} width={600} />
  </AbsoluteFill>
);
const Parte2: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 960, background: K.lime, translate: `${(1 - pop(f, 0)) * -1080}px 0` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, height: 960, background: K.purple, translate: `${(1 - pop(f, 4)) * 1080}px 0` }} />
      <T y={560} size={200} color={INK} at={4} style={{ textShadow: "none" }}>BARATOS</T>
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", width: 200, height: 200, borderRadius: 100, background: INK, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 90, color: K.white, opacity: pop(f, 10) }}>VS</div>
      <T y={1110} size={200} at={8}>RÁPIDOS</T>
      <T y={250} size={100} color={INK} at={18} style={{ textShadow: "none" }}>¿parte 2?</T>
    </AbsoluteFill>
  );
};
const Outro: React.FC = () => <LogoAnim tagline={false} />;

// ---------- Watermark (required by the prompt): TANOSOFT, top-right, ~70 %, above everything ----------
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 38, top: 60, fontFamily: heavy, fontSize: 44, letterSpacing: 4, color: "#FFFFFF", opacity: 0.7, textShadow: "0 2px 10px rgba(0,0,0,0.7)", pointerEvents: "none" }}>TANOSOFT</div>
);

const Serie = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-ssd-placa",
  rate: 1.2,
  listOf: 3,
  giftStep: 7,
  music: "music/circuit.mp3",
  cycle: ["whip", "flash", "zoom", "cut", "push", "whip", "slide", "flash", "zoom", "cut", "wipe", "iris"],
  Num: CounterNumber,
  Badge: FlatBadge,
  steps: [
    { name: "Gancho", shots: [{ C: HookKc, w: 3 }, { C: HookError, w: 3.4, t: "flash" }, { C: NoIguales, w: 3.4 }] },
    { name: "Curiosidad", shots: [{ C: Lupa, w: 1 }] },
    { name: "Los 3 tipos", shots: [{ C: Tipo1, w: 5.6 }, { C: Tipo2, w: 4.2 }, { C: Tipo3, w: 3.6 }, { C: Velocidad, w: 4.2 }] },
    { name: "La trampa del M.2", shots: [{ C: FormaNoTec, w: 3.8 }, { C: Gemelos, w: 2.8 }, { C: Muescas, w: 6.8, t: "zoom" }, { C: Ranuras, w: 4.4 }, { C: Regla, w: 3.4 }] },
    { name: "Seguir", shots: [{ C: Seguir, w: 1 }] },
    { name: "Cómo saber", shots: [{ C: InfoSistema, w: 4.6 }, { C: Fabricante, w: 3.2 }, { C: Paso3, w: 2.8 }, { C: Paso4, w: 5.2 }, { C: Paso5, w: 3.0 }] },
    { name: "Detalles", shots: [{ C: Velocimetro, w: 5.2 }, { C: Calor, w: 4.2 }, { C: Puertos, w: 4.8 }, { C: Manual, w: 2.4 }] },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: 0.9 }, { C: Checklist, w: 5 }] },
    { name: "Venta", shots: [{ C: Inventario, w: 3.4 }, { C: LogoAnim, w: 2.6 }] },
    { name: "Cierre", shots: [{ C: Encendido, w: 3.4 }, { C: Comentarios, w: 4.4 }, { C: Parte2, w: 3.8 }, { C: Outro, w: 3.2 }] },
  ],
});

const Video: React.FC = () => (
  <AbsoluteFill>
    <Serie.Component />
    <Watermark />
  </AbsoluteFill>
);
export const TanoSsdPlaca = { Component: Video, total: Serie.total };

// ---------- Thumbnail (also frame 0): the user's real KC3000 photo ----------
export const MiniSsdPlaca: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #164E63 0%, #05080F 75%)` }}>
    <Pic k="kc" x={540} y={980} width={1060} rot={-10} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <circle cx={880} cy={850} r={150} fill="none" stroke={RED} strokeWidth={22} />
      <line x1={774} y1={744} x2={986} y2={956} stroke={RED} strokeWidth={22} />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontFamily: heavy, lineHeight: 0.95, textShadow: "0 10px 40px rgba(0,0,0,0.85)" }}>
      <div style={{ fontSize: 170, color: "#FFFFFF" }}>¿TU PLACA</div>
      <div style={{ fontSize: 190, color: K.yellow }}>LO ACEPTA?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1330, textAlign: "center" }}>
      <span style={{ fontFamily: code, fontWeight: 800, fontSize: 52, color: INK, background: CYAN, padding: "10px 26px" }}>SATA · M.2 · NVMe</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: heavy, fontSize: 70, color: "#FFFFFF" }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: GOLD }}>Software a tu medida</div>
      </div>
    </div>
    <Watermark />
  </AbsoluteFill>
);
