import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import { NumberBadge } from "../components/NumberBadge";

// 7. Cuerpo 3: curiosidad #4, la que "ni te imaginas". A curtain opens on a ship door.
// Fact: most large cruise ships carry a small morgue, for deaths during a voyage.
export const MysteryFour: React.FC = () => {
  const frame = useCurrentFrame();
  const open = interpolate(frame, [95, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.7, 0, 0.2, 1),
  });
  const suspense = frame < 95 ? 1 + 0.04 * Math.sin(frame / 3) : 1;

  return (
    <AbsoluteFill name="Mystery four" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <NumberBadge n={4} top={60} />

      <Interactive.Div
        name="Teaser"
        style={{
          position: "absolute",
          top: 220,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 96,
          lineHeight: 1.04,
          color: "#FFFFFF",
          opacity: interpolate(frame, [0, 10, 95, 110], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        La mayoría de los grandes cruceros tienen… 🤫
      </Interactive.Div>

      <Interactive.Div
        name="Reveal title"
        style={{
          position: "absolute",
          top: 220,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 1.04,
          color: "#FFFFFF",
          opacity: interpolate(frame, [112, 124], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [112, 126], [1.4, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 11 }),
            output: "perceptual-scale",
          }),
        }}
      >
        ¡Una pequeña <span style={{ color: "#FF6B4A" }}>morgue</span> a bordo! 😳
      </Interactive.Div>

      {/* The door behind the curtain */}
      <div
        style={{
          position: "absolute",
          top: 560,
          width: 640,
          height: 900,
          scale: String(suspense),
        }}
      >
        <svg width={640} height={900} viewBox="0 0 640 900">
          <rect x={60} y={40} width={520} height={840} rx={30} fill="#CFD8DC" stroke="#78909C" strokeWidth={14} />
          <rect x={110} y={90} width={420} height={740} rx={18} fill="#ECEFF1" stroke="#90A4AE" strokeWidth={8} />
          <circle cx={320} cy={300} r={90} fill="#90A4AE" />
          <circle cx={320} cy={300} r={70} fill="#263238" />
          <rect x={140} y={470} width={360} height={110} rx={14} fill="#37474F" />
          <text x={320} y={543} textAnchor="middle" fontSize={52} fontWeight={800} fill="#FFFFFF" fontFamily="sans-serif" letterSpacing={4}>
            MORGUE
          </text>
          <rect x={460} y={640} width={60} height={22} rx={11} fill="#78909C" />
        </svg>
        {/* curtains */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            justifyContent: "space-between",
            overflow: "hidden",
            borderRadius: 30,
          }}
        >
          {[-1, 1].map((side) => (
            <div
              key={side}
              style={{
                width: "50%",
                height: "100%",
                background:
                  "repeating-linear-gradient(90deg, #8E1B2C 0px, #B3263A 30px, #8E1B2C 60px)",
                translate: `${side * open * 105}% 0px`,
                display: "flex",
                alignItems: "center",
                justifyContent: side === -1 ? "flex-end" : "flex-start",
                fontSize: 220,
                fontWeight: 800,
                color: "rgba(255,255,255,0.9)",
                fontFamily: serif,
              }}
            >
              {side === -1 ? "#" : "4"}
            </div>
          ))}
        </div>
      </div>

      <Interactive.Div
        name="Why"
        style={{
          position: "absolute",
          bottom: 110,
          left: 80,
          right: 80,
          textAlign: "center",
          background: "rgba(255,255,255,0.12)",
          borderRadius: 34,
          padding: "26px 30px",
          color: "#FFFFFF",
          fontSize: 48,
          fontWeight: 600,
          lineHeight: 1.2,
          opacity: interpolate(frame, [200, 212], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Casi nunca se usa… pero un barco tiene que estar preparado para todo.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
