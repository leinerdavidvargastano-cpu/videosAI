import React from "react";
import { useCurrentFrame } from "remotion";

// Three layers of moving sine waves filling the bottom of a 1080-wide frame.
export const Waves: React.FC<{ height: number; colors: [string, string, string] }> = ({
  height,
  colors,
}) => {
  const frame = useCurrentFrame();
  const layer = (amp: number, len: number, speed: number, y: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 1080; x += 20) {
      const yy = y + Math.sin((x / len) * Math.PI * 2 + frame * speed) * amp;
      pts.push(`${x},${yy.toFixed(1)}`);
    }
    return `M0,${height} L${pts.join(" L")} L1080,${height} Z`;
  };

  return (
    <svg width={1080} height={height} style={{ display: "block" }}>
      <path d={layer(14, 360, 0.08, 30)} fill={colors[0]} />
      <path d={layer(18, 300, -0.06, 70)} fill={colors[1]} />
      <path d={layer(12, 420, 0.1, 120)} fill={colors[2]} />
    </svg>
  );
};
