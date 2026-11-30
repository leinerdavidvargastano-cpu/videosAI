import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { NumberBadge } from "../../crucero/components/NumberBadge";
import { sans, serif } from "../../fonts";
import { CMYK, FirstCopy } from "../components/Copier";

// 3. Cuerpo 1 (curiosidad 2): la primera fotocopia, 1938, "10.-22.-38 ASTORIA".
export const FirstCopyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const year = Math.round(
    interpolate(frame, [90, 150], [2026, 1938], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.3, 0, 0.2, 1),
    }),
  );

  return (
    <AbsoluteFill name="First copy" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <NumberBadge n={2} top={60} color={CMYK.m} />
      <Interactive.Div
        name="Title"
        style={{
          position: "absolute",
          top: 200,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 86,
          lineHeight: 1.05,
          color: "#FFFFFF",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        La primera fotocopia de la historia
      </Interactive.Div>
      <Interactive.Div
        name="Year counter"
        style={{
          position: "absolute",
          top: 480,
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 260,
          lineHeight: 1,
          color: CMYK.y,
          textShadow: "0 16px 50px rgba(0,0,0,0.5)",
          scale: interpolate(frame, [148, 154, 164], [1, 1.15, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        {year}
      </Interactive.Div>
      <div
        style={{
          position: "absolute",
          top: 860,
          opacity: interpolate(frame, [165, 177], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <FirstCopy startAt={200} width={860} />
      </div>
      <Interactive.Div
        name="Caption"
        style={{
          position: "absolute",
          bottom: 150,
          left: 80,
          right: 80,
          textAlign: "center",
          fontSize: 46,
          fontWeight: 600,
          color: "#E6EEF2",
          opacity: interpolate(frame, [280, 292], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Solo decía la fecha y el lugar: 22 de octubre de 1938, Astoria (Nueva York) 🗽
      </Interactive.Div>
    </AbsoluteFill>
  );
};
