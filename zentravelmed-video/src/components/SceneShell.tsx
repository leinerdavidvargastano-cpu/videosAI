import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimatedBackground } from "./AnimatedBackground";

type BgProps = React.ComponentProps<typeof AnimatedBackground>;

// Wraps a scene with its animated background and two moves:
// - zoom through on entry: the scene arrives from 115 % with a white flash,
// - a slow push-in (Ken Burns) for the rest of the scene.
export const SceneShell: React.FC<{ bg: BgProps; children: React.ReactNode }> = ({ bg, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill>
      <AnimatedBackground {...bg} />
      <AbsoluteFill
        style={{
          scale: String(
            interpolate(frame, [0, 10], [1.15, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }) *
              interpolate(frame, [10, durationInFrames], [1, 1.04], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
          ),
          filter:
            frame < 8
              ? `blur(${interpolate(frame, [0, 8], [12, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`
              : undefined,
        }}
      >
        {children}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle, #FFFFFF 0%, rgba(255,255,255,0.6) 50%, transparent 80%)",
          opacity: interpolate(frame, [0, 8], [0.7, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
