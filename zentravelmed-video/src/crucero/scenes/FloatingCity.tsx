import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import { NumberBadge } from "../components/NumberBadge";

const COLS = 10;
const ROWS = 10; // 100 icons × 50 people = 5,000
const extras = [
  { at: 150, text: "🎭 Teatros" },
  { at: 180, text: "🌳 Parques" },
  { at: 210, text: "🛝 Toboganes" },
];

const Pax: React.FC<{ color: string }> = ({ color }) => (
  <svg width={52} height={52} viewBox="0 0 52 52">
    <circle cx={26} cy={14} r={10} fill={color} />
    <path d="M8 50 Q8 28 26 28 Q44 28 44 50 Z" fill={color} />
  </svg>
);

// 5. Cuerpo 2: cuadrícula de pasajeros que se llena + contador (chart grow) → ciudad flotante.
export const FloatingCity: React.FC = () => {
  const frame = useCurrentFrame();
  const filled = Math.round(
    interpolate(frame, [20, 110], [0, COLS * ROWS], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.3, 0, 0.3, 1),
    }),
  );
  const people = filled * 50;

  return (
    <AbsoluteFill
      name="Floating city"
      style={{
        background: "transparent",
        padding: "170px 80px 0",
        alignItems: "center",
        gap: 26,
        fontFamily: sans,
      }}
    >
      <NumberBadge n={3} top={40} />
      <Interactive.Div
        name="Title"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 80,
          lineHeight: 1.05,
          color: "#0A3D62",
          textAlign: "center",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Los más grandes llevan…
      </Interactive.Div>
      <Interactive.Div
        name="Counter"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 150,
          lineHeight: 1,
          color: "#FF6B4A",
          scale: interpolate(frame, [108, 114, 124], [1, 1.15, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        +{people.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
      </Interactive.Div>
      <div style={{ fontSize: 48, fontWeight: 700, color: "#0A3D62", marginTop: -10 }}>pasajeros</div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${COLS}, 62px)`,
          gap: 6,
          padding: 24,
          borderRadius: 32,
          background: "#FFFFFF",
          boxShadow: "0 20px 50px rgba(10,61,98,0.12)",
        }}
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <div key={i} style={{ opacity: i < filled ? 1 : 0.12, scale: i < filled ? "1" : "0.8" }}>
            <Pax color={i < filled ? (i % 7 === 0 ? "#FF6B4A" : "#2E86C1") : "#9FB3C3"} />
          </div>
        ))}
      </div>
      <div style={{ fontSize: 36, fontWeight: 500, color: "#55707F" }}>cada 👤 = 50 personas</div>

      <Interactive.Div
        name="Floating city"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 72,
          color: "#0A3D62",
          marginTop: 10,
          opacity: interpolate(frame, [120, 132], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        ¡Una ciudad flotante! 🏙️
      </Interactive.Div>
      <div style={{ display: "flex", gap: 14 }}>
        {extras.map((e) => (
          <div
            key={e.text}
            style={{
              background: "#0A3D62",
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "20px 28px",
              fontSize: 40,
              whiteSpace: "nowrap",
              fontWeight: 700,
              opacity: interpolate(frame, [e.at, e.at + 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: String(
                interpolate(frame, [e.at, e.at + 12], [0.5, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 11 }),
                }),
              ),
            }}
          >
            {e.text}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
