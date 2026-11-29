// STYLE B · "Papel recortado" (scrapbook). Everything is flat paper: cut-outs and stickers with a
// white edge, tape, marker doodles, rubber stamps and sticky notes on a desk, a notebook or a cork
// board. Motion is stop-motion (12 fps steps with a tiny jitter). Transitions: page turn, tear, drop.
import React from "react";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadMarker } from "@remotion/google-fonts/PermanentMarker";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";

export const hand = loadCaveat("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily;
export const marker = loadMarker("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

export const P = {
  ink: "#1E1A16",
  red: "#E0402B",
  blue: "#2F6FD6",
  green: "#2E9B57",
  yellow: "#FFD23F",
  note: "#F7EE6E",
  kraft: "#C49A6C",
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Stop-motion: the frame snapped to 12 fps steps.
export const useStop = () => {
  const f = useCurrentFrame();
  return Math.floor((f * 12) / 30) * 2.5;
};
// A tiny per-step wobble so cut-outs look hand-animated.
export const jit = (seed: string, step: number, amt = 1) => (random(`${seed}-${Math.floor(step / 2.5)}`) - 0.5) * 2 * amt;
// Pops in at `at` with stop-motion steps (0 → 1).
export const stopIn = (f: number, at: number, d = 8) => interpolate(Math.floor(((f - at) * 12) / 30) * 2.5, [0, d], [0, 1], clamp);

// ---------- Backgrounds ----------
export type DeskName = "kraft" | "cuadricula" | "corcho" | "azul" | "verde" | "noche" | "rojo" | "rosa" | "menta";
const DESK: Record<DeskName, { bg: string; pattern?: string }> = {
  kraft: { bg: "#C49A6C", pattern: "radial-gradient(rgba(90,60,30,0.18) 1.5px, transparent 1.6px) 0 0 / 22px 22px" },
  cuadricula: { bg: "#EEF4FB", pattern: "linear-gradient(rgba(47,111,214,0.18) 2px, transparent 2px) 0 0 / 60px 60px, linear-gradient(90deg, rgba(47,111,214,0.18) 2px, transparent 2px) 0 0 / 60px 60px" },
  corcho: { bg: "#B98A55", pattern: "radial-gradient(rgba(60,35,15,0.35) 2px, transparent 2.5px) 0 0 / 17px 23px, radial-gradient(rgba(255,230,190,0.25) 2px, transparent 2.5px) 9px 11px / 23px 19px" },
  azul: { bg: "#3C7DD9", pattern: "radial-gradient(rgba(255,255,255,0.10) 2px, transparent 2.5px) 0 0 / 26px 26px" },
  verde: { bg: "#1D5E36", pattern: "radial-gradient(rgba(255,255,255,0.08) 2px, transparent 2.5px) 0 0 / 26px 26px" },
  noche: { bg: "#1B1F2E", pattern: "radial-gradient(rgba(255,255,255,0.06) 2px, transparent 2.5px) 0 0 / 26px 26px" },
  rojo: { bg: "#C8372A", pattern: "radial-gradient(rgba(0,0,0,0.12) 2px, transparent 2.5px) 0 0 / 26px 26px" },
  rosa: { bg: "#F08FAE", pattern: "radial-gradient(rgba(255,255,255,0.18) 2px, transparent 2.5px) 0 0 / 26px 26px" },
  menta: { bg: "#7CCFB0", pattern: "radial-gradient(rgba(255,255,255,0.18) 2px, transparent 2.5px) 0 0 / 26px 26px" },
};
export const Desk: React.FC<{ name: DeskName; children?: React.ReactNode }> = ({ name, children }) => (
  <AbsoluteFill style={{ background: DESK[name].pattern ? `${DESK[name].pattern}, ${DESK[name].bg}` : DESK[name].bg }}>
    {/* soft vignette like a photo of a desk */}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.10) 0%, rgba(0,0,0,0.22) 100%)" }} />
    {children}
  </AbsoluteFill>
);

// ---------- Paper pieces ----------
const STICKER = "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(8px 12px 6px rgba(0,0,0,0.35))";

type Place = { x: number; y: number; rot?: number; at?: number; seed?: string; scale?: number };
// Anything turned into a sticker (white cut edge + paper shadow), dropped in with stop motion.
export const Sticker: React.FC<Place & { children: React.ReactNode; bob?: number }> = ({ x, y, rot = 0, at = 0, seed = "s", scale = 1, bob = 0, children }) => {
  const f = useCurrentFrame();
  const st = useStop();
  const p = stopIn(f, at);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: `-50% -50%`,
        rotate: `${rot + jit(seed, st, 1.2) + (1 - p) * 12}deg`,
        scale: String(scale * (p === 0 ? 0 : 1 + (1 - p) * 0.35)),
        filter: STICKER,
        marginTop: bob ? Math.round(Math.sin(st / 6) * bob) : 0,
      }}
    >
      {children}
    </div>
  );
};

export const Emoji: React.FC<Place & { e: string; size?: number; bob?: number }> = ({ e, size = 160, ...p }) => (
  <Sticker {...p}>
    <div style={{ fontSize: size, lineHeight: 1 }}>{e}</div>
  </Sticker>
);

// A piece of paper (cut card, receipt, ticket…) with tape on top.
export const Paper: React.FC<Place & { w: number; h?: number; bg?: string; tape?: boolean; children?: React.ReactNode; pad?: number; torn?: boolean }> = ({
  x,
  y,
  w,
  h,
  rot = 0,
  at = 0,
  seed = "p",
  bg = "#FFFFFF",
  tape = true,
  pad = 34,
  torn,
  children,
}) => {
  const f = useCurrentFrame();
  const st = useStop();
  const p = stopIn(f, at);
  const edge = torn ? "polygon(0 0, 100% 0, 100% 96%, 94% 100%, 86% 96%, 77% 100%, 68% 96%, 58% 100%, 49% 96%, 39% 100%, 30% 96%, 20% 100%, 11% 96%, 0 100%)" : undefined;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        translate: "-50% 0%",
        rotate: `${rot + jit(seed, st, 0.8) + (1 - p) * -10}deg`,
        scale: String(p === 0 ? 0 : 1 + (1 - p) * 0.3),
        filter: "drop-shadow(8px 14px 8px rgba(0,0,0,0.3))",
      }}
    >
      <div style={{ width: "100%", height: "100%", background: bg, padding: pad, boxSizing: "border-box", clipPath: edge }}>{children}</div>
      {tape ? <Tape x={w / 2} y={-14} rot={-4 + jit(seed + "t", 0, 4)} /> : null}
    </div>
  );
};

export const Tape: React.FC<{ x: number; y: number; rot?: number; w?: number }> = ({ x, y, rot = 0, w = 170 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 46, translate: "-50% 0%", rotate: `${rot}deg`, background: "rgba(240,235,215,0.72)", boxShadow: "0 2px 4px rgba(0,0,0,0.12)", clipPath: "polygon(3% 0, 97% 4%, 100% 50%, 96% 100%, 2% 96%, 0 50%)" }} />
);

// Text written with a marker, or a word on a cut paper strip.
export const Hand: React.FC<Place & { children: React.ReactNode; size?: number; color?: string; font?: "hand" | "marker" }> = ({ x, y, rot = 0, at = 0, seed = "h", size = 90, color = P.ink, font = "marker", children }) => {
  const f = useCurrentFrame();
  const st = useStop();
  const p = stopIn(f, at, 5);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        rotate: `${rot + jit(seed, st, 0.8)}deg`,
        fontFamily: font === "hand" ? hand : marker,
        fontSize: size,
        color,
        lineHeight: 1.05,
        textAlign: "center",
        whiteSpace: "nowrap",
        clipPath: `inset(-20% ${100 - p * 100}% -20% -5%)`,
      }}
    >
      {children}
    </div>
  );
};

export const Strip: React.FC<Place & { children: React.ReactNode; size?: number; bg?: string; color?: string }> = ({ x, y, rot = -2, at = 0, seed = "st", size = 70, bg = "#FFFFFF", color = P.ink, children }) => {
  const f = useCurrentFrame();
  const st = useStop();
  const p = stopIn(f, at, 5);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        rotate: `${rot + jit(seed, st, 0.7)}deg`,
        scale: String(p === 0 ? 0 : 1 + (1 - p) * 0.4),
        background: bg,
        color,
        fontFamily: marker,
        fontSize: size,
        padding: "10px 30px 14px",
        whiteSpace: "nowrap",
        filter: "drop-shadow(6px 10px 6px rgba(0,0,0,0.3))",
        clipPath: "polygon(1% 4%, 99% 0, 100% 92%, 0 100%)",
      }}
    >
      {children}
    </div>
  );
};

export const Note: React.FC<Place & { children: React.ReactNode; size?: number; w?: number; bg?: string }> = ({ x, y, rot = 3, at = 0, seed = "n", size = 62, w = 400, bg = P.note, children }) => (
  <Paper x={x} y={y} w={w} rot={rot} at={at} seed={seed} bg={bg} tape={false} pad={30}>
    <div style={{ fontFamily: hand, fontSize: size, color: P.ink, lineHeight: 1.05, textAlign: "center" }}>{children}</div>
  </Paper>
);

// Rubber stamp that slams in.
export const Stamp: React.FC<Place & { text: string; color?: string; size?: number }> = ({ x, y, rot = -12, at = 0, text, color = P.red, size = 64 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 5], [0, 1], clamp);
  if (f < at) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        translate: "-50% -50%",
        rotate: `${rot}deg`,
        scale: String(2.2 - 1.2 * p),
        opacity: 0.88 * p,
        border: `8px solid ${color}`,
        borderRadius: 14,
        padding: "8px 26px",
        color,
        fontFamily: marker,
        fontSize: size,
        whiteSpace: "nowrap",
        maskImage: "radial-gradient(circle at 30% 40%, #000 60%, rgba(0,0,0,0.6) 100%)",
      }}
    >
      {text}
    </div>
  );
};

// ---------- Marker doodles (drawn with stop motion) ----------
const drawn = (f: number, at: number, d = 10) => stopIn(f, at, d);
export const Doodle: React.FC<{ d: string; at?: number; color?: string; width?: number; dur?: number }> = ({ d, at = 0, color = P.red, width = 12, dur = 10 }) => {
  const f = useCurrentFrame();
  const p = drawn(f, at, dur);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </svg>
  );
};
// A loose hand-drawn ellipse around (cx, cy).
export const circlePath = (cx: number, cy: number, rx: number, ry: number) =>
  `M ${cx - rx * 0.9} ${cy - ry * 0.35} C ${cx - rx * 0.8} ${cy - ry * 1.1}, ${cx + rx * 1.05} ${cy - ry * 1.05}, ${cx + rx} ${cy} S ${cx - rx * 0.2} ${cy + ry * 1.15}, ${cx - rx * 0.98} ${cy + ry * 0.1} S ${cx - rx * 0.3} ${cy - ry * 1.0}, ${cx + rx * 0.2} ${cy - ry * 0.95}`;
export const arrowPath = (x1: number, y1: number, x2: number, y2: number, bend = 60) => {
  const mx = (x1 + x2) / 2 + bend;
  const my = (y1 + y2) / 2 - bend;
  const a = Math.atan2(y2 - my, x2 - mx);
  const h = 44;
  return `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2} M ${x2 - h * Math.cos(a - 0.5)} ${y2 - h * Math.sin(a - 0.5)} L ${x2} ${y2} L ${x2 - h * Math.cos(a + 0.5)} ${y2 - h * Math.sin(a + 0.5)}`;
};
export const checkPath = (x: number, y: number, s = 1) => `M ${x - 50 * s} ${y} L ${x - 12 * s} ${y + 40 * s} L ${x + 60 * s} ${y - 50 * s}`;
export const crossPath = (x: number, y: number, s = 1) => `M ${x - 50 * s} ${y - 50 * s} L ${x + 50 * s} ${y + 50 * s} M ${x + 50 * s} ${y - 50 * s} L ${x - 50 * s} ${y + 50 * s}`;

// ---------- Template pieces ----------
// Number written with a marker and circled, then it moves to the corner.
export const PaperNumber: React.FC<{ n: number; of: number }> = ({ n, of }) => {
  const f = useCurrentFrame();
  const park = interpolate(Math.floor((f * 12) / 30) * 2.5, [17.5, 27.5], [0, 1], clamp);
  const x = interpolate(park, [0, 1], [540, 950]);
  const y = interpolate(park, [0, 1], [860, 200]);
  const size = interpolate(park, [0, 1], [460, 120]);
  const dim = interpolate(f, [0, 2, 15, 22], [0, 0.4, 0.4, 0], clamp);
  const write = stopIn(f, 0, 7.5);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: P.ink, opacity: dim }} />
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: "-6deg", textAlign: "center" }}>
        <div style={{ position: "absolute", left: "50%", top: "52%", width: size * 1.25, height: size * 1.1, translate: "-50% -50%", background: P.yellow, borderRadius: "48% 52% 45% 55%", opacity: 0.95, filter: "drop-shadow(6px 10px 6px rgba(0,0,0,0.3))" }} />
        <div style={{ position: "relative", fontFamily: marker, fontSize: size, color: P.ink, lineHeight: 1, clipPath: `inset(0 ${100 - write * 100}% 0 0)` }}>{n}</div>
        <div style={{ position: "relative", fontFamily: hand, fontSize: size * 0.3, color: P.ink, marginTop: -size * 0.08 }}>de {of}</div>
      </div>
    </AbsoluteFill>
  );
};

// Sticky note in the corner: the gift is at the end.
export const NoteBadge: React.FC = () => {
  const f = useCurrentFrame();
  const st = useStop();
  return (
    <div style={{ position: "absolute", right: 36, top: 300, width: 150, padding: "12px 6px", background: P.note, rotate: `${6 + jit("nb", st, 2) + (f % 90 < 15 ? Math.sin(f) * 6 : 0)}deg`, filter: "drop-shadow(5px 8px 5px rgba(0,0,0,0.3))", textAlign: "center", pointerEvents: "none" }}>
      <div style={{ fontSize: 58 }}>🎁</div>
      <div style={{ fontFamily: hand, fontSize: 34, color: P.ink, lineHeight: 1 }}>al final</div>
    </div>
  );
};

// ---------- Transitions ----------
type NoProps = Record<string, never>;
const steps = (p: number) => Math.floor(p * 6) / 6; // the transition itself moves in stop-motion steps

// Page turn: the old shot swings away on its left edge like a notebook page.
const PageComp: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress }) => {
  if (presentationDirection === "entering") return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = steps(presentationProgress);
  return (
    <AbsoluteFill style={{ zIndex: 2, perspective: 2600 }}>
      <AbsoluteFill style={{ transformOrigin: "0% 50%", transform: `rotateY(${-p * 100}deg)`, boxShadow: `${30 * p}px 0 60px rgba(0,0,0,${0.5 * p})`, backfaceVisibility: "hidden" }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
export const page = (): TransitionPresentation<NoProps> => ({ component: PageComp, props: {} });

// Tear: the old shot rips along a jagged line and both halves fall away.
const JAG = Array.from({ length: 13 }, (_, i) => [i * (100 / 12), 48 + (i % 2 ? 4 : -4)]);
const topHalf = `polygon(0 0, 100% 0, ${[...JAG].reverse().map(([x, y]) => `${x}% ${y}%`).join(", ")})`;
const bottomHalf = `polygon(${JAG.map(([x, y]) => `${x}% ${y}%`).join(", ")}, 100% 100%, 0 100%)`;
const TearComp: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress }) => {
  if (presentationDirection === "entering") return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = steps(presentationProgress);
  return (
    <AbsoluteFill style={{ zIndex: 2 }}>
      <AbsoluteFill style={{ clipPath: topHalf, translate: `${-p * 120}px ${-p * 1100}px`, rotate: `${-p * 14}deg` }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ clipPath: bottomHalf, translate: `${p * 140}px ${p * 1100}px`, rotate: `${p * 12}deg` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
export const tear = (): TransitionPresentation<NoProps> => ({ component: TearComp, props: {} });

// Drop: the new shot falls on top like a photo thrown on the desk.
const DropComp: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress }) => {
  if (presentationDirection === "exiting") return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = steps(presentationProgress);
  return (
    <AbsoluteFill style={{ zIndex: 2, scale: String(1.5 - 0.5 * p), rotate: `${(1 - p) * 9}deg`, opacity: p === 0 ? 0 : 1, boxShadow: `0 ${40 * (1 - p)}px 80px rgba(0,0,0,${0.5 * (1 - p)})` }}>{children}</AbsoluteFill>
  );
};
export const drop = (): TransitionPresentation<NoProps> => ({ component: DropComp, props: {} });
