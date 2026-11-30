import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

// A rounded "postcard" in the same place and size as the WebClip browser window,
// for animated illustrations (curiosity videos). Children draw in a 980×1040 box.
export const Postcard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 300,
        left: 50,
        width: 980,
        height: 1040,
        borderRadius: 36,
        overflow: "hidden",
        border: "10px solid #FFFFFF",
        boxShadow: "0 40px 90px rgba(0,0,0,0.45)",
        opacity: enter,
        scale: String(0.94 + 0.06 * enter),
        boxSizing: "border-box",
      }}
    >
      <AbsoluteFill>{children}</AbsoluteFill>
    </div>
  );
};
