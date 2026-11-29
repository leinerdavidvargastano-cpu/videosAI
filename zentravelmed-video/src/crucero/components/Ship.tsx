import React from "react";
import { useCurrentFrame } from "remotion";

// A cruise ship seen from the side, facing right, gently rocking.
// Width 600 in its own units; scale it with `width`.
export const Ship: React.FC<{ width: number }> = ({ width }) => {
  const frame = useCurrentFrame();
  const rock = Math.sin(frame / 14) * 1.6;
  const smoke = Array.from({ length: 4 }, (_, i) => ((frame + i * 10) % 40) / 40);

  return (
    <svg
      width={width}
      height={(width * 340) / 600}
      viewBox="0 0 600 340"
      style={{ overflow: "visible" }}
    >
      <g transform={`rotate(${rock} 300 260)`}>
        {/* smoke from the funnel */}
        {smoke.map((t, i) => (
          <circle
            key={i}
            cx={392 - t * 70}
            cy={58 - t * 60}
            r={10 + t * 16}
            fill="#FFFFFF"
            opacity={0.55 * (1 - t)}
          />
        ))}
        {/* funnel */}
        <path d="M372 66 L412 66 L420 128 L364 128 Z" fill="#FF6B4A" />
        <rect x={366} y={84} width={50} height={10} fill="#FFFFFF" />
        {/* upper decks */}
        <rect x={150} y={124} width={330} height={44} rx={12} fill="#FFFFFF" />
        <rect x={110} y={164} width={420} height={48} rx={10} fill="#F4F7F9" />
        {/* windows */}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`a${i}`} x={168 + i * 25} y={138} width={14} height={14} rx={3} fill="#5BB8E0" />
        ))}
        {Array.from({ length: 15 }, (_, i) => (
          <rect key={`b${i}`} x={130 + i * 26} y={180} width={16} height={16} rx={3} fill="#5BB8E0" />
        ))}
        {/* hull */}
        <path d="M40 206 L566 206 L520 290 L92 290 Z" fill="#0A3D62" />
        <path d="M40 206 L566 206 L556 226 L50 226 Z" fill="#FFFFFF" />
        {Array.from({ length: 16 }, (_, i) => (
          <circle key={`c${i}`} cx={110 + i * 26} cy={248} r={6} fill="#F2B84B" />
        ))}
        <path d="M92 290 L520 290 L512 302 L100 302 Z" fill="#C0392B" />
      </g>
    </svg>
  );
};
