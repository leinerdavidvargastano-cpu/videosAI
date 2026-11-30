import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import { Copier } from "../components/Copier";

// 1. Gancho: la fotocopiadora escanea y saca una hoja humeante.
export const HotPaperHook: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Hot paper hook" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <Interactive.Div
        name="Copier (digital zoom)"
        style={{
          position: "absolute",
          top: 330,
          scale: interpolate(frame, [0, 36, 44, 90], [0.9, 1, 1.12, 1.16], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [Easing.linear, Easing.bezier(0.2, 0.9, 0.3, 1), Easing.linear],
            output: "perceptual-scale",
          }),
        }}
      >
        <Copier width={780} scanFrom={4} paperAt={30} steam />
      </Interactive.Div>
      <Interactive.Div
        name="Thermometer"
        style={{
          position: "absolute",
          top: 300,
          left: 90,
          fontSize: 140,
          rotate: `${Math.sin(frame / 4) * 10}deg`,
          opacity: interpolate(frame, [44, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [44, 56], [2, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 10 }),
            output: "perceptual-scale",
          }),
        }}
      >
        🌡️
      </Interactive.Div>
      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          bottom: 150,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 98,
          lineHeight: 1.03,
          color: "#FFFFFF",
          textShadow: "0 10px 40px rgba(0,0,0,0.5)",
          opacity: interpolate(frame, [40, 48], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [40, 54], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        ¿Por qué las hojas salen <span style={{ color: "#FF5AA8" }}>calientes</span>? 🔥
      </Interactive.Div>
    </AbsoluteFill>
  );
};
