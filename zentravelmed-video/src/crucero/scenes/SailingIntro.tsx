import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import { Ship } from "../components/Ship";
import { Waves } from "../components/Waves";

// 2. Introducción: "es por superstición" + el crucero entra navegando.
export const SailingIntro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Sailing intro"
      style={{
        background: "transparent",
        fontFamily: sans,
      }}
    >
      {/* sun */}
      <div
        style={{
          position: "absolute",
          top: 640,
          right: 150,
          width: 200,
          height: 200,
          borderRadius: 100,
          background: "radial-gradient(circle, #FFE08A 0%, #F2B84B 70%)",
          boxShadow: "0 0 120px rgba(242,184,75,0.8)",
        }}
      />
      <Interactive.Div
        name="Superstition chip"
        style={{
          position: "absolute",
          top: 170,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [0, 8, 40, 50], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            background: "#0A3D62",
            color: "#FFFFFF",
            fontSize: 60,
            fontWeight: 700,
            padding: "24px 44px",
            borderRadius: 999,
          }}
        >
          🧿 Es por superstición
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Title"
        style={{
          position: "absolute",
          top: 170,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 1.04,
          color: "#0A3D62",
          opacity: interpolate(frame, [50, 62], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [50, 66], ["0px 50px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        4 curiosidades de los <span style={{ color: "#FF6B4A" }}>cruceros</span>
        <div style={{ fontFamily: sans, fontSize: 50, fontWeight: 700, color: "#0A3D62", marginTop: 24 }}>
          …y la #4 ni te la imaginas 🤫
        </div>
      </Interactive.Div>
      <Interactive.Div
        name="Ship"
        style={{
          position: "absolute",
          top: 980,
          left: 0,
          translate: interpolate(frame, [0, 60, 200], ["-760px 0px", "240px 0px", "340px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [Easing.bezier(0.16, 1, 0.3, 1), Easing.linear],
          }),
        }}
      >
        <Ship width={620} />
      </Interactive.Div>
      <div style={{ position: "absolute", bottom: 0, left: 0 }}>
        <Waves height={600} colors={["#5BB8E0", "#2E86C1", "#0A3D62"]} />
      </div>
    </AbsoluteFill>
  );
};
