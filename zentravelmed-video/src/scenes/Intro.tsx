import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { FlyingPlane } from "../components/FlyingPlane";
import { Robot } from "../components/Robot";
import { sans, serif } from "../fonts";

const words = "Planear tu viaje no debería sentirse como hablar con una máquina.".split(" ");

// 2. Introducción: la promesa.
export const Intro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Intro"
      style={{
        background: "transparent",
        justifyContent: "center",
        padding: "0 90px",
        fontFamily: sans,
      }}
    >
      <div
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.08,
          color: "#0E3B40",
          display: "flex",
          flexWrap: "wrap",
          columnGap: 26,
        }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              color: w.startsWith("máquina") ? "#FF6B4A" : "#0E3B40",
              opacity: interpolate(frame, [i * 3, i * 3 + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `0px ${interpolate(frame, [i * 3, i * 3 + 10], [40, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              })}px`,
            }}
          >
            {w}
          </span>
        ))}
      </div>
      <Interactive.Div
        name="Promise"
        style={{
          marginTop: 70,
          fontSize: 52,
          fontWeight: 500,
          color: "#3C5558",
          opacity: interpolate(frame, [40, 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Quédate y verás la diferencia 👇
      </Interactive.Div>
      <div style={{ position: "absolute", top: 230, left: 0 }}>
        <FlyingPlane width={1080} height={220} from={4} to={110} color="#FF6B4A" />
      </div>
      {/* The "machine": a small robot that gets pushed off screen */}
      <Interactive.Div
        name="Robot"
        style={{
          position: "absolute",
          bottom: 120,
          right: 90,
          opacity: interpolate(frame, [30, 40], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          rotate: interpolate(frame, [100, 130], ["0deg", "35deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.5, 0, 0.9, 0.4),
          }),
          translate: interpolate(frame, [100, 130], ["0px 0px", "500px 120px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.5, 0, 0.9, 0.4),
          }),
        }}
      >
        <Robot size={200} shakeFrom={60} />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
