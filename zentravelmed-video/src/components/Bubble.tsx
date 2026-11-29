import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

type Variant = "bot" | "human" | "user";

const look: Record<Variant, { bg: string; color: string; side: "flex-start" | "flex-end" }> = {
  bot: { bg: "#E4E7E8", color: "#3A4245", side: "flex-start" },
  human: { bg: "#FFFFFF", color: "#14292C", side: "flex-start" },
  user: { bg: "#0E5A5F", color: "#FFFFFF", side: "flex-end" },
};

// A chat bubble that pops in at frame `at` of the scene it lives in.
export const Bubble: React.FC<{
  at: number;
  variant: Variant;
  children: React.ReactNode;
}> = ({ at, variant, children }) => {
  const frame = useCurrentFrame();
  const v = look[variant];
  const progress = interpolate(frame, [at, at + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 14 }),
  });

  if (frame < at) {
    return null;
  }

  return (
    <div
      style={{
        alignSelf: v.side,
        maxWidth: "82%",
        background: v.bg,
        color: v.color,
        fontSize: 38,
        lineHeight: 1.25,
        padding: "22px 30px",
        borderRadius: 34,
        borderBottomLeftRadius: v.side === "flex-start" ? 8 : 34,
        borderBottomRightRadius: v.side === "flex-end" ? 8 : 34,
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        opacity: Math.min(1, progress * 1.5),
        scale: String(0.7 + 0.3 * progress),
        translate: `0px ${(1 - progress) * 30}px`,
        transformOrigin: v.side === "flex-start" ? "left bottom" : "right bottom",
      }}
    >
      {children}
    </div>
  );
};
