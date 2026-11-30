import React from "react";
import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { serif } from "../fonts";

// 4. Bucle abierto 1
export const LoopNotTheWorst: React.FC = () => (
  <OpenLoop text="Pero eso no es lo peor…" background="transparent" />
);

// 6. Bucle abierto 2
export const LoopSomethingDifferent: React.FC = () => (
  <OpenLoop text="Por eso existe algo diferente…" background="transparent" />
);

// 4 y 6. Bucles abiertos: una frase sin terminar sobre un zoom lento.
export const OpenLoop: React.FC<{ text: string; background: string }> = ({
  text,
  background,
}) => {
  const frame = useCurrentFrame();
  // Typewriter reveal: one more character every frame.
  const chars = Array.from(text); // emoji-safe
  const shown = chars.slice(0, Math.floor(interpolate(frame, [0, 30], [0, chars.length], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }))).join("");

  return (
    <AbsoluteFill
      name="Open loop"
      style={{ background, justifyContent: "center", padding: "0 90px" }}
    >
      <Interactive.Div
        name="Loop text"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 118,
          lineHeight: 1.05,
          color: "#FFFFFF",
          scale: interpolate(frame, [0, 60], [1, 1.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        {shown}
        <span style={{ opacity: frame % 16 < 8 ? 1 : 0, color: "#FF6B4A" }}>|</span>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
