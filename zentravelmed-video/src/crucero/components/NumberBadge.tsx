import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";

// "CURIOSIDAD #n" (or another label) sticker that stamps in at the top-left of a scene.
export const NumberBadge: React.FC<{ n: number; top: number; label?: string; color?: string }> = ({
  n,
  top,
  label = "CURIOSIDAD",
  color = "#FF6B4A",
}) => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [4, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 9 }),
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 60,
        display: "flex",
        alignItems: "center",
        gap: 16,
        background: color,
        color: "#FFFFFF",
        borderRadius: 999,
        padding: "10px 30px 10px 12px",
        boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
        opacity: Math.min(1, stamp * 2),
        scale: String(0.4 + 0.6 * stamp),
        rotate: `${-6 + 6 * stamp}deg`,
        transformOrigin: "left center",
      }}
    >
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: 42,
          background: "#FFFFFF",
          color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 56,
        }}
      >
        {n}
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, letterSpacing: 2 }}>{label}</div>
    </div>
  );
};
