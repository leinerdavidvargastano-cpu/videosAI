import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";

// Ship seen from above, bow pointing up. Navigation lights: red on port, green on starboard.
const TopShip: React.FC = () => (
  <svg width={360} height={980} viewBox="0 0 360 980">
    <path d="M180 0 C300 120 330 260 330 420 L330 900 Q330 960 270 960 L90 960 Q30 960 30 900 L30 420 C30 260 60 120 180 0 Z" fill="#FFFFFF" stroke="#0A3D62" strokeWidth={10} />
    <path d="M180 70 C260 170 280 280 280 420 L280 880 L80 880 L80 420 C80 280 100 170 180 70 Z" fill="#E6F2F8" />
    <rect x={120} y={330} width={120} height={180} rx={24} fill="#5BB8E0" />
    <rect x={140} y={560} width={80} height={80} rx={18} fill="#FF6B4A" />
    <rect x={110} y={690} width={140} height={140} rx={30} fill="#8FD3F4" />
    <circle cx={36} cy={420} r={16} fill="#E53935" />
    <circle cx={324} cy={420} r={16} fill="#2ECC71" />
  </svg>
);

// 7. Cuerpo 3: babor (izquierda) y estribor (derecha), mirando hacia la proa.
export const PortStarboard: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (at: number) =>
    interpolate(frame, [at, at + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.spring({ damping: 12 }),
    });

  return (
    <AbsoluteFill
      name="Port and starboard"
      style={{
        background: "linear-gradient(180deg, #1E6FA8 0%, #0A3D62 100%)",
        alignItems: "center",
        fontFamily: sans,
      }}
    >
      <Interactive.Div
        name="Ship (orbit in)"
        style={{
          position: "absolute",
          top: 520,
          rotate: interpolate(frame, [0, 30], ["-90deg", "0deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 30], [0.5, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <TopShip />
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          top: 380,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "#FFFFFF",
          fontSize: 56,
          fontWeight: 800,
          opacity: pop(20),
        }}
      >
        ⬆ PROA <span style={{ fontWeight: 500, fontSize: 42 }}>(el frente)</span>
      </div>

      <div
        style={{
          position: "absolute",
          top: 900,
          left: 40,
          width: 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: pop(85),
          translate: `${(1 - pop(85)) * -120}px 0px`,
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 800, color: "#FFFFFF", lineHeight: 1 }}>←</div>
        <div style={{ background: "#E53935", color: "#FFF", borderRadius: 24, padding: "16px 28px", fontSize: 58, fontWeight: 800 }}>
          BABOR
        </div>
        <div style={{ color: "#FFFFFF", fontSize: 44, fontWeight: 600 }}>izquierda</div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 900,
          right: 40,
          width: 300,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: pop(130),
          translate: `${(1 - pop(130)) * 120}px 0px`,
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 800, color: "#FFFFFF", lineHeight: 1 }}>→</div>
        <div style={{ background: "#2ECC71", color: "#FFF", borderRadius: 24, padding: "16px 28px", fontSize: 58, fontWeight: 800 }}>
          ESTRIBOR
        </div>
        <div style={{ color: "#FFFFFF", fontSize: 44, fontWeight: 600 }}>derecha</div>
      </div>

      <Interactive.Div
        name="Title"
        style={{
          position: "absolute",
          top: 150,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 84,
          lineHeight: 1.05,
          color: "#FFFFFF",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Para no perderte a bordo 🧭
      </Interactive.Div>

      <Interactive.Div
        name="Cabin tip"
        style={{
          position: "absolute",
          bottom: 110,
          left: 80,
          right: 80,
          textAlign: "center",
          background: "#F2B84B",
          color: "#3A2600",
          borderRadius: 34,
          padding: "28px 30px",
          fontSize: 54,
          fontWeight: 800,
          opacity: interpolate(frame, [185, 195], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [185, 198], [0.8, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        Así encuentras tu camarote 🛏️
      </Interactive.Div>
    </AbsoluteFill>
  );
};
