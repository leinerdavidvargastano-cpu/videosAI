// STYLE C · "Tipografía en movimiento" (kinetic type). Flat full-screen colours that change with
// every phrase, giant words that slam in, stretch or split, simple line icons, split screens and
// hard cuts on the beat (cut, flash, zoom punch, whip). The list number is a counter that rolls
// up to the current item.
import React from "react";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { sans } from "../fonts";

export const heavy = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const code = loadJetBrains("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily;

export const K = {
  black: "#141414",
  white: "#FFFFFF",
  yellow: "#FFD23F",
  wine: "#7B1E33",
  rose: "#C4506A",
  blue: "#2F5BEA",
  sky: "#5EC8F2",
  green: "#1E9E5A",
  lime: "#B8E83A",
  red: "#E5412D",
  orange: "#FF8A1F",
  pink: "#FF7AA8",
  purple: "#6D3BD8",
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1); // overshoot

// ---------- Background ----------
export const Flat: React.FC<{ bg: string; children?: React.ReactNode }> = ({ bg, children }) => <AbsoluteFill style={{ background: bg }}>{children}</AbsoluteFill>;

// Two or four flat panels.
export const Split: React.FC<{ colors: string[]; vertical?: boolean; children?: React.ReactNode[] }> = ({ colors, vertical, children = [] }) => {
  const f = useCurrentFrame();
  const four = colors.length === 4;
  return (
    <AbsoluteFill style={{ display: "grid", gridTemplateColumns: four || vertical ? "1fr 1fr" : "1fr", gridTemplateRows: four ? "1fr 1fr" : vertical ? "1fr" : "1fr 1fr" }}>
      {colors.map((c, i) => {
        const p = interpolate(f, [i * 3, i * 3 + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div key={i} style={{ background: c, position: "relative", overflow: "hidden", clipPath: `inset(0 ${100 - p * 100}% 0 0)` }}>
            {children[i]}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Words ----------
type From = "scale" | "left" | "right" | "up" | "down" | "stretch";
// A giant word that slams in at `at`. `x`/`y` are its centre.
export const Slam: React.FC<{
  children: React.ReactNode;
  x?: number;
  y: number;
  size?: number;
  color?: string;
  at?: number;
  from?: From;
  font?: "heavy" | "code" | "sans";
  rot?: number;
  outline?: string;
}> = ({ children, x = 540, y, size = 200, color = K.white, at = 0, from = "scale", font = "heavy", rot = 0, outline }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: back });
  const shake = f - at > 5 && f - at < 12 ? Math.sin((f - at) * 3) * 6 * (1 - (f - at - 5) / 7) : 0;
  let tx = 0;
  let ty = 0;
  let sx = 1;
  let sy = 1;
  if (from === "scale") sx = sy = interpolate(p, [0, 1], [2.6, 1]);
  if (from === "left") tx = interpolate(p, [0, 1], [-1100, 0]);
  if (from === "right") tx = interpolate(p, [0, 1], [1100, 0]);
  if (from === "up") ty = interpolate(p, [0, 1], [-900, 0]);
  if (from === "down") ty = interpolate(p, [0, 1], [900, 0]);
  if (from === "stretch") {
    sx = interpolate(p, [0, 1], [0.2, 1]);
    sy = interpolate(p, [0, 1], [2.2, 1]);
  }
  return (
    <div
      style={{
        position: "absolute",
        left: x + tx + shake,
        top: y + ty,
        translate: "-50% -50%",
        transform: `scale(${sx}, ${sy}) rotate(${rot}deg)`,
        fontFamily: font === "heavy" ? heavy : font === "code" ? code : sans,
        fontWeight: font === "code" ? 800 : font === "sans" ? 700 : 400,
        fontSize: size,
        lineHeight: 0.92,
        color,
        textTransform: font === "heavy" ? "uppercase" : undefined,
        textAlign: "center",
        whiteSpace: "nowrap",
        WebkitTextStroke: outline ? `${Math.round(size / 18)}px ${outline}` : undefined,
        paintOrder: "stroke fill",
      }}
    >
      {children}
    </div>
  );
};

// Word that keeps stretching wider while it is on screen (for the one-word punch).
export const Stretch: React.FC<{ children: React.ReactNode; y: number; size: number; color?: string; at?: number }> = ({ children, y, size, color = K.white, at = 0 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const sx = interpolate(f - at, [0, 5, 60], [0.3, 1.15, 1.35], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sy = interpolate(f - at, [0, 5, 60], [2, 0.9, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", transform: `scale(${sx}, ${sy})`, fontFamily: heavy, fontSize: size, lineHeight: 0.85, color, textTransform: "uppercase", whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

// A small label that pops in (plain text, no pill).
export const Label: React.FC<{ children: React.ReactNode; x?: number; y: number; size?: number; color?: string; at?: number; align?: "center" | "left" }> = ({ children, x = 540, y, size = 56, color = K.white, at = 0, align = "center" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: align === "center" ? "-50% -50%" : "0 -50%", fontFamily: sans, fontWeight: 700, fontSize: size, color, opacity: p, marginTop: (1 - p) * 30, whiteSpace: "nowrap", textAlign: align }}>
      {children}
    </div>
  );
};

// Code typed line by line on a flat panel.
export const CodeBlock: React.FC<{ lines: { t: string; c?: string }[]; x?: number; y: number; size?: number; at?: number; speed?: number; color?: string }> = ({ lines, x = 90, y, size = 46, at = 0, speed = 1.4, color = K.white }) => {
  const f = useCurrentFrame();
  let left = Math.max(0, (f - at) * speed * 2);
  return (
    <div style={{ position: "absolute", left: x, top: y, fontFamily: code, fontWeight: 500, fontSize: size, lineHeight: 1.45, color, whiteSpace: "pre" }}>
      {lines.map((l, i) => {
        const shown = Math.min(l.t.length, Math.floor(left));
        left -= l.t.length;
        const typing = shown > 0 && shown < l.t.length;
        return (
          <div key={i} style={{ color: l.c ?? color, minHeight: size * 1.45 }}>
            {l.t.slice(0, shown)}
            {typing || (shown === l.t.length && left <= 0 && i === lines.length - 1 && Math.floor(f / 8) % 2) ? <span style={{ background: K.yellow, color: K.yellow }}>_</span> : null}
          </div>
        );
      })}
    </div>
  );
};

// ---------- Line icons ----------
export type IconName = "rain" | "umbrella" | "tv" | "moon" | "wifi" | "hand" | "book" | "cart" | "box" | "bell" | "sun" | "sunset" | "braces" | "fork" | "arrow" | "bug" | "tape" | "check" | "cross" | "key" | "gift" | "chip" | "bottle" | "ram" | "hdd" | "ssd" | "gamepad" | "browser";
const ICON: Record<IconName, React.ReactNode> = {
  rain: (
    <>
      <path d="M30 60 A22 22 0 0 1 52 34 A28 28 0 0 1 104 40 A20 20 0 0 1 100 80 H36 A20 20 0 0 1 30 60 Z" />
      <path d="M44 92 L38 108 M66 92 L60 108 M88 92 L82 108" />
    </>
  ),
  umbrella: (
    <>
      <path d="M12 62 A52 52 0 0 1 116 62 Z" />
      <path d="M64 62 V104 A10 10 0 0 1 44 104" />
    </>
  ),
  tv: (
    <>
      <rect x={12} y={24} width={104} height={70} rx={8} />
      <path d="M44 112 H84 M64 94 V112" />
    </>
  ),
  moon: <path d="M84 20 A44 44 0 1 0 108 88 A36 36 0 0 1 84 20 Z" />,
  wifi: (
    <>
      <path d="M16 50 A68 68 0 0 1 112 50 M32 68 A44 44 0 0 1 96 68 M48 86 A20 20 0 0 1 80 86" />
      <circle cx={64} cy={102} r={4} />
    </>
  ),
  hand: <path d="M44 112 V54 A8 8 0 0 1 60 54 V40 A8 8 0 0 1 76 40 V48 A8 8 0 0 1 92 48 V58 A8 8 0 0 1 108 58 V86 A26 26 0 0 1 82 112 Z M44 80 L32 66 A8 8 0 0 0 20 76 L44 104" />,
  book: (
    <>
      <path d="M64 30 C48 18 26 18 14 24 V104 C26 98 48 98 64 110 C80 98 102 98 114 104 V24 C102 18 80 18 64 30 Z" />
      <path d="M64 30 V110" />
    </>
  ),
  cart: (
    <>
      <path d="M10 20 H28 L42 84 H100 L112 40 H34" />
      <circle cx={50} cy={102} r={8} />
      <circle cx={92} cy={102} r={8} />
    </>
  ),
  box: (
    <>
      <path d="M16 40 L64 18 L112 40 V92 L64 114 L16 92 Z" />
      <path d="M16 40 L64 62 L112 40 M64 62 V114" />
    </>
  ),
  bell: (
    <>
      <path d="M28 90 V58 A36 36 0 0 1 100 58 V90 L110 100 H18 Z" />
      <path d="M52 108 A12 12 0 0 0 76 108" />
    </>
  ),
  sun: (
    <>
      <circle cx={64} cy={64} r={24} />
      <path d="M64 10 V24 M64 104 V118 M10 64 H24 M104 64 H118 M26 26 L36 36 M92 92 L102 102 M26 102 L36 92 M92 36 L102 26" />
    </>
  ),
  sunset: (
    <>
      <path d="M30 84 A34 34 0 0 1 98 84" />
      <path d="M8 84 H120 M24 104 H104 M64 22 V40 M22 50 L34 60 M106 50 L94 60" />
    </>
  ),
  braces: <path d="M44 16 C28 16 30 30 30 46 C30 56 26 62 16 64 C26 66 30 72 30 82 C30 98 28 112 44 112 M84 16 C100 16 98 30 98 46 C98 56 102 62 112 64 C102 66 98 72 98 82 C98 98 100 112 84 112" />,
  fork: <path d="M64 118 V70 M64 70 L26 26 M64 70 L102 26 M26 26 L26 46 M26 26 L46 26 M102 26 L82 26 M102 26 L102 46" />,
  arrow: <path d="M64 118 V14 M40 38 L64 14 L88 38" />,
  bug: (
    <>
      <ellipse cx={64} cy={70} rx={26} ry={36} />
      <path d="M64 34 V106 M38 56 H18 M38 76 H14 M42 96 L24 110 M90 56 H110 M90 76 H114 M86 96 L104 110 M52 36 L42 18 M76 36 L86 18" />
      <path d="M40 60 C10 30 6 70 38 74 M88 60 C118 30 122 70 90 74" />
    </>
  ),
  tape: (
    <>
      <rect x={14} y={40} width={100} height={48} rx={6} />
      <path d="M30 40 V56 M46 40 V64 M62 40 V56 M78 40 V64 M94 40 V56" />
    </>
  ),
  check: <path d="M20 66 L50 96 L110 30" />,
  cross: <path d="M26 26 L102 102 M102 26 L26 102" />,
  key: (
    <>
      <circle cx={40} cy={64} r={22} />
      <path d="M62 64 H116 M96 64 V84 M110 64 V80" />
    </>
  ),
  gift: (
    <>
      <rect x={18} y={50} width={92} height={64} />
      <path d="M10 34 H118 V50 H10 Z M64 34 V114 M64 34 C50 10 30 16 40 34 M64 34 C78 10 98 16 88 34" />
    </>
  ),
  chip: (
    <>
      <rect x={30} y={30} width={68} height={68} rx={6} />
      <rect x={46} y={46} width={36} height={36} />
      <path d="M44 30 V14 M64 30 V14 M84 30 V14 M44 98 V114 M64 98 V114 M84 98 V114 M30 44 H14 M30 64 H14 M30 84 H14 M98 44 H114 M98 64 H114 M98 84 H114" />
    </>
  ),
  bottle: (
    <>
      <path d="M52 22 H76 V38 Q76 46 88 54 Q102 64 102 82 V112 Q102 118 96 118 H32 Q26 118 26 112 V82 Q26 64 40 54 Q52 46 52 38 Z" />
      <path d="M48 12 H80 V22 H48 Z" />
    </>
  ),
  ram: (
    <>
      <rect x={8} y={40} width={112} height={44} rx={4} />
      <path d="M22 52 H38 V72 H22 Z M48 52 H64 V72 H48 Z M74 52 H90 V72 H74 Z M100 52 H112 V72 H100 Z" />
      <path d="M18 84 V94 M30 84 V94 M42 84 V94 M54 84 V94 M74 84 V94 M86 84 V94 M98 84 V94 M110 84 V94" />
    </>
  ),
  hdd: (
    <>
      <rect x={16} y={12} width={96} height={104} rx={10} />
      <circle cx={60} cy={56} r={30} />
      <circle cx={60} cy={56} r={6} />
      <path d="M98 104 L74 66" />
    </>
  ),
  ssd: (
    <>
      <rect x={14} y={30} width={100} height={68} rx={8} />
      <path d="M28 46 H58 V82 H28 Z M70 46 H100 M70 58 H100 M70 70 H90" />
    </>
  ),
  gamepad: (
    <>
      <path d="M30 44 H98 Q118 44 120 70 L122 92 Q122 106 108 104 Q100 102 92 90 H36 Q28 102 20 104 Q6 106 6 92 L8 70 Q10 44 30 44 Z" />
      <path d="M34 60 V80 M24 70 H44" />
      <circle cx={88} cy={64} r={5} />
      <circle cx={100} cy={76} r={5} />
    </>
  ),
  browser: (
    <>
      <rect x={8} y={22} width={112} height={86} rx={6} />
      <path d="M8 44 H120 M20 22 V44 M42 22 V44 M64 22 V44 M86 22 V44" />
    </>
  ),
};
export const Icon: React.FC<{ name: IconName; x?: number; y: number; size?: number; color?: string; at?: number; width?: number; bob?: boolean }> = ({ name, x = 540, y, size = 300, color = K.white, at = 0, width = 9, bob }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: back });
  const wipe = interpolate(f, [at, at + 8], [0, 100], clamp);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      style={{ position: "absolute", left: x, top: y + (bob ? Math.sin(f / 8) * 10 : 0), translate: "-50% -50%", scale: String(p), overflow: "visible", clipPath: `circle(${wipe}% at 50% 50%)` }}
    >
      <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
        {ICON[name]}
      </g>
    </svg>
  );
};

// ---------- Template pieces ----------
// Counter that rolls up to the current item, then parks in the corner.
export const CounterNumber: React.FC<{ n: number; of: number }> = ({ n, of }) => {
  const f = useCurrentFrame();
  const v = Math.min(n, Math.floor(interpolate(f, [0, 9], [0, n + 0.99], clamp)));
  const park = interpolate(f, [16, 24], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.3, 1) });
  const x = interpolate(park, [0, 1], [540, 940]);
  const y = interpolate(park, [0, 1], [880, 200]);
  const size = interpolate(park, [0, 1], [620, 130]);
  const dim = interpolate(f, [0, 2, 14, 20], [0, 0.85, 0.85, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: K.black, opacity: dim }} />
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", display: "flex", alignItems: "baseline", fontFamily: heavy, lineHeight: 1 }}>
        <span style={{ fontSize: size, color: K.yellow, WebkitTextStroke: park > 0.5 ? `6px ${K.black}` : undefined, paintOrder: "stroke fill" }}>{String(v).padStart(2, "0")}</span>
        <span style={{ fontSize: size * 0.32, color: K.white, marginLeft: size * 0.05, WebkitTextStroke: `${Math.max(3, size / 60)}px ${K.black}`, paintOrder: "stroke fill" }}>/{String(of).padStart(2, "0")}</span>
      </div>
    </AbsoluteFill>
  );
};

// Gift reminder in the corner: a line-icon gift in a black square.
export const FlatBadge: React.FC = () => {
  const f = useCurrentFrame();
  const tick = f % 60 < 8 ? Math.sin(f * 1.5) * 8 : 0;
  return (
    <div style={{ position: "absolute", right: 40, top: 290, width: 140, background: K.black, padding: "10px 0 12px", rotate: `${tick}deg`, display: "flex", flexDirection: "column", alignItems: "center", pointerEvents: "none" }}>
      <svg width={70} height={70} viewBox="0 0 128 128">
        <g fill="none" stroke={K.yellow} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
          {ICON.gift}
        </g>
      </svg>
      <div style={{ fontFamily: heavy, fontSize: 32, color: K.white, textTransform: "uppercase", marginTop: 4 }}>al final</div>
    </div>
  );
};

// ---------- Transitions (hard cuts on the beat) ----------
type NoProps = Record<string, never>;
const half = (dir: string, p: number) => (dir === "exiting" ? p < 0.5 : p >= 0.5);

// Plain hard cut (2 frames).
const CutComp: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress }) => (
  <AbsoluteFill style={{ opacity: half(presentationDirection, presentationProgress) ? 1 : 0 }}>{children}</AbsoluteFill>
);
export const cut = (): TransitionPresentation<NoProps> => ({ component: CutComp, props: {} });

// Hard cut with a flash of colour.
const FlashComp: React.FC<TransitionPresentationComponentProps<{ color: string }>> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const show = half(presentationDirection, presentationProgress);
  const flash = interpolate(presentationProgress, [0.2, 0.5, 0.85], [0, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ zIndex: presentationDirection === "entering" ? 2 : 1 }}>
      <AbsoluteFill style={{ opacity: show ? 1 : 0 }}>{children}</AbsoluteFill>
      {presentationDirection === "entering" ? <AbsoluteFill style={{ background: passedProps.color, opacity: flash }} /> : null}
    </AbsoluteFill>
  );
};
export const flash = (color = K.yellow): TransitionPresentation<{ color: string }> => ({ component: FlashComp, props: { color } });

// Zoom punch: the old shot rushes into the camera, the new one lands with a small bump.
const ZoomComp: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress }) => {
  const p = presentationProgress;
  if (presentationDirection === "exiting") {
    return <AbsoluteFill style={{ opacity: p < 0.5 ? 1 : 0, scale: String(interpolate(p, [0, 0.5], [1, 2.4], clamp)), filter: `blur(${interpolate(p, [0, 0.5], [0, 8], clamp)}px)` }}>{children}</AbsoluteFill>;
  }
  return <AbsoluteFill style={{ opacity: p >= 0.5 ? 1 : 0, scale: String(interpolate(p, [0.5, 0.75, 1], [1.25, 0.97, 1], clamp)) }}>{children}</AbsoluteFill>;
};
export const zoom = (): TransitionPresentation<NoProps> => ({ component: ZoomComp, props: {} });

// Whip: both shots slide fast sideways with motion blur.
const WhipComp: React.FC<TransitionPresentationComponentProps<NoProps>> = ({ children, presentationDirection, presentationProgress }) => {
  const e = Easing.bezier(0.7, 0, 0.3, 1)(presentationProgress);
  const x = presentationDirection === "exiting" ? -e * 1080 : (1 - e) * 1080;
  const blur = Math.sin(presentationProgress * Math.PI) * 14;
  return <AbsoluteFill style={{ translate: `${x}px 0px`, filter: `blur(${blur}px)` }}>{children}</AbsoluteFill>;
};
export const whip = (): TransitionPresentation<NoProps> => ({ component: WhipComp, props: {} });
