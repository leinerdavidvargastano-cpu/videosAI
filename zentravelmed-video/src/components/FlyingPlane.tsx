import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

// A little plane that flies along a curved route, leaving a dashed trail.
// The route runs across a box `width` × `height`, from `from` to `to` (frames).
export const FlyingPlane: React.FC<{
  width: number;
  height: number;
  from: number;
  to: number;
  color: string;
}> = ({ width, height, from, to, color }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Quadratic curve: start bottom-left, arc up, end right.
  const p0 = { x: -40, y: height * 0.8 };
  const p1 = { x: width * 0.45, y: -height * 0.35 };
  const p2 = { x: width + 40, y: height * 0.55 };
  const at = (u: number) => ({
    x: (1 - u) ** 2 * p0.x + 2 * (1 - u) * u * p1.x + u ** 2 * p2.x,
    y: (1 - u) ** 2 * p0.y + 2 * (1 - u) * u * p1.y + u ** 2 * p2.y,
  });
  const pos = at(t);
  const ahead = at(Math.min(1, t + 0.01));
  const angle = (Math.atan2(ahead.y - pos.y, ahead.x - pos.x) * 180) / Math.PI;
  const steps = 60;
  const trail = Array.from({ length: Math.max(2, Math.round(t * steps)) }, (_, i) =>
    at((i / steps) * 1),
  )
    .filter((_, i) => i / steps <= t)
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  if (t <= 0) {
    return null;
  }

  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      <polyline
        points={trail}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeDasharray="4 18"
        strokeLinecap="round"
        opacity={0.7}
      />
      <g transform={`translate(${pos.x} ${pos.y}) rotate(${angle})`}>
        {/* plane pointing right */}
        <path
          d="M34 0 L-20 -8 L-30 -30 L-40 -30 L-32 -6 L-50 -4 L-58 -16 L-66 -16 L-62 0 L-66 16 L-58 16 L-50 4 L-32 6 L-40 30 L-30 30 L-20 8 Z"
          fill={color}
        />
      </g>
    </svg>
  );
};
