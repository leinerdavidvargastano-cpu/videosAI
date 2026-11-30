import React from "react";
import { Img, staticFile } from "remotion";

// The logo file (467×457) is a white circle (≈410 px wide, centred near 230,228)
// on dark green corners. This crops it to the circle at any size.
export const Logo: React.FC<{ size: number }> = ({ size }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        position: "relative",
        background: "#FFFFFF",
        flexShrink: 0,
      }}
    >
      <Img
        src={staticFile("logo.png")}
        style={{
          position: "absolute",
          width: (size * 467) / 404,
          height: (size * 457) / 404,
          left: size / 2 - (230 * size) / 404,
          top: size / 2 - (228 * size) / 404,
        }}
      />
    </div>
  );
};
