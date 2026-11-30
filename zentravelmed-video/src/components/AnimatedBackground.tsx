import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";

export type Pattern =
  | "grid" // UI world: a moving perspective grid
  | "bokeh" // soft out-of-focus lights
  | "bubbles" // rising bubbles (sea)
  | "clouds" // drifting clouds (sky)
  | "rays" // rotating light rays
  | "symbols" // floating characters (e.g. "?")
  | "doodles" // hand-drawn doodles with boil (doodle boil effect)
  | "confetti"; // falling confetti

type Props = {
  base: string; // CSS background (gradient or colour)
  blobs: [string, string, string]; // colours of the three moving aurora blobs
  patterns: Pattern[];
  accent: string; // colour used by the patterns
  symbols?: string[];
};

// A living background: a base gradient, three slow aurora blobs, and optional patterns.
// Deterministic (remotion `random`) so every render is identical.
export const AnimatedBackground: React.FC<Props> = ({ base, blobs, patterns, accent, symbols = ["?"] }) => {
  const frame = useCurrentFrame();
  const has = (p: Pattern) => patterns.includes(p);

  return (
    <AbsoluteFill style={{ background: base, overflow: "hidden" }}>
      {/* aurora blobs */}
      {blobs.map((c, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 1300,
            height: 1300,
            borderRadius: "50%",
            // A soft radial gradient looks like a heavy blur but costs almost nothing to render.
            background: `radial-gradient(circle, ${c} 0%, ${c}99 25%, transparent 65%)`,
            opacity: 0.6,
            left: 90 + Math.sin(frame / (60 + i * 17) + i * 2) * 320 - 450 + i * 360,
            top: 300 + Math.cos(frame / (70 + i * 13) + i) * 380 + i * 420 - 450,
          }}
        />
      ))}

      {has("rays") && (
        <div
          style={{
            position: "absolute",
            left: -460,
            top: -500,
            width: 2000,
            height: 2000,
            background: `repeating-conic-gradient(from ${frame * 0.4}deg at 50% 50%, ${accent}22 0deg 8deg, transparent 8deg 24deg)`,
            maskImage: "radial-gradient(circle, black 0%, transparent 65%)",
            WebkitMaskImage: "radial-gradient(circle, black 0%, transparent 65%)",
          }}
        />
      )}

      {has("grid") && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.22 }}>
          {Array.from({ length: 16 }, (_, i) => {
            const y = 1100 + (((i * 60 + frame * 3) % 960) ** 1.3) / 4;
            return <line key={`h${i}`} x1={0} x2={1080} y1={y} y2={y} stroke={accent} strokeWidth={2} />;
          })}
          {Array.from({ length: 19 }, (_, i) => (
            <line key={`v${i}`} x1={540} y1={1100} x2={-1200 + i * 193} y2={1920} stroke={accent} strokeWidth={2} />
          ))}
          {Array.from({ length: 10 }, (_, i) => {
            const x = random(`gx${i}`) * 1080;
            const y = ((random(`gy${i}`) * 1100 - frame * (0.6 + random(`gs${i}`))) % 1100 + 1100) % 1100;
            return <rect key={`p${i}`} x={x} y={y} width={90} height={56} rx={10} fill="none" stroke={accent} strokeWidth={2} />;
          })}
        </svg>
      )}

      {has("bokeh") &&
        Array.from({ length: 22 }, (_, i) => {
          const size = 30 + random(`bs${i}`) * 110;
          const x = random(`bx${i}`) * 1080;
          const y = ((random(`by${i}`) * 2100 - frame * (0.3 + random(`bv${i}`) * 0.8)) % 2100 + 2100) % 2100 - 100;
          const flicker = 0.25 + 0.25 * Math.sin(frame / 12 + i);
          return (
            <div
              key={`b${i}`}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: size,
                height: size,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`,
                opacity: flicker,
              }}
            />
          );
        })}

      {has("bubbles") &&
        Array.from({ length: 26 }, (_, i) => {
          const size = 12 + random(`us${i}`) * 40;
          const speed = 1.5 + random(`uv${i}`) * 3;
          const y = 1920 - (((random(`uy${i}`) * 2000 + frame * speed) % 2000));
          const x = random(`ux${i}`) * 1080 + Math.sin(frame / 15 + i) * 18;
          return (
            <div
              key={`u${i}`}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: size,
                height: size,
                borderRadius: "50%",
                border: `3px solid ${accent}`,
                background: `${accent}22`,
                opacity: 0.55,
              }}
            />
          );
        })}

      {has("clouds") &&
        Array.from({ length: 5 }, (_, i) => {
          const w = 260 + random(`cw${i}`) * 220;
          const x = ((random(`cx${i}`) * 1600 + frame * (0.6 + random(`cv${i}`))) % 1600) - 400;
          const y = 120 + random(`cy${i}`) * 700;
          return (
            <svg key={`c${i}`} width={w} height={w * 0.45} viewBox="0 0 200 90" style={{ position: "absolute", left: x, top: y, opacity: 0.85 }}>
              <path d="M30 80 Q0 80 8 58 Q14 40 38 46 Q44 16 78 20 Q104 0 130 24 Q166 18 170 50 Q200 54 190 78 Q186 84 170 84 L36 84 Z" fill="#FFFFFF" />
            </svg>
          );
        })}

      {has("symbols") &&
        Array.from({ length: 14 }, (_, i) => {
          const y = 1920 - (((random(`sy${i}`) * 2100 + frame * (1 + random(`sv${i}`) * 1.5)) % 2100));
          return (
            <div
              key={`s${i}`}
              style={{
                position: "absolute",
                left: random(`sx${i}`) * 1000,
                top: y,
                fontSize: 60 + random(`sz${i}`) * 90,
                fontWeight: 800,
                color: accent,
                opacity: 0.16,
                rotate: `${Math.sin(frame / 20 + i) * 20}deg`,
              }}
            >
              {symbols[i % symbols.length]}
            </div>
          );
        })}

      {has("doodles") && (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.35 }}>
          {Array.from({ length: 9 }, (_, i) => {
            // Boil: the drawing jitters to a new pose every 3 frames.
            const pose = Math.floor(frame / 3);
            const j = (k: string) => (random(`${k}${i}-${pose % 3}`) - 0.5) * 8;
            const cx = 80 + random(`dx${i}`) * 920;
            const cy = 120 + random(`dy${i}`) * 1680;
            const kind = i % 3;
            const d =
              kind === 0
                ? `M${cx - 30 + j("a")} ${cy + j("b")} L${cx + j("c")} ${cy - 34 + j("d")} L${cx + 30 + j("e")} ${cy + j("f")} L${cx + j("g")} ${cy + 34 + j("h")} Z`
                : kind === 1
                  ? `M${cx - 40} ${cy + j("a")} Q${cx - 20} ${cy - 30 + j("b")} ${cx} ${cy + j("c")} T${cx + 40} ${cy + j("d")}`
                  : `M${cx + j("a")} ${cy - 30} A30 30 0 1 1 ${cx - 1 + j("b")} ${cy - 30 + j("c")}`;
            return <path key={i} d={d} fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />;
          })}
        </svg>
      )}

      {has("confetti") &&
        Array.from({ length: 34 }, (_, i) => {
          const y = ((random(`fy${i}`) * 2100 + frame * (2 + random(`fv${i}`) * 3)) % 2100) - 100;
          const colors = [accent, "#FF6B4A", "#F2B84B", "#2E86C1", "#2FD27F"];
          return (
            <div
              key={`f${i}`}
              style={{
                position: "absolute",
                left: random(`fx${i}`) * 1080 + Math.sin(frame / 10 + i) * 20,
                top: y,
                width: 14,
                height: 26,
                borderRadius: 4,
                background: colors[i % colors.length],
                opacity: 0.55,
                rotate: `${frame * (3 + (i % 5)) + i * 40}deg`,
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};
