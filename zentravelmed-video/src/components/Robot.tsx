import React from "react";
import { useCurrentFrame } from "remotion";

// A little chatbot robot: bobs, blinks, waves, and shakes its head "no entiendo".
export const Robot: React.FC<{ size: number; shakeFrom: number }> = ({ size, shakeFrom }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 6) * 6;
  const wave = Math.sin(frame / 3.5) * 28;
  const shaking = frame >= shakeFrom && frame < shakeFrom + 24;
  const headTurn = shaking ? Math.sin((frame - shakeFrom) * 1.2) * 10 : 0;
  const blink = frame % 45 < 3 ? 0.15 : 1;
  const antennaOn = Math.floor(frame / 8) % 2 === 0;

  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 240 300" style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${bob})`}>
        {/* waving arm (left) */}
        <g transform={`rotate(${-30 + wave} 52 168)`}>
          <rect x={18} y={160} width={40} height={16} rx={8} fill="#9FB3B8" />
          <circle cx={18} cy={168} r={14} fill="#C9D6D9" />
        </g>
        {/* right arm */}
        <rect x={182} y={170} width={40} height={16} rx={8} fill="#9FB3B8" />
        <circle cx={222} cy={178} r={14} fill="#C9D6D9" />
        {/* body */}
        <rect x={56} y={140} width={128} height={110} rx={28} fill="#DCE5E7" stroke="#7C9196" strokeWidth={5} />
        <rect x={82} y={164} width={76} height={52} rx={12} fill="#24363A" />
        <text x={120} y={203} textAnchor="middle" fontSize={40} fontWeight={800} fill="#FF6B4A" fontFamily="sans-serif">
          ?
        </text>
        {/* legs */}
        <rect x={82} y={246} width={24} height={36} rx={10} fill="#7C9196" />
        <rect x={134} y={246} width={24} height={36} rx={10} fill="#7C9196" />
        {/* head */}
        <g transform={`rotate(${headTurn} 120 90)`}>
          <line x1={120} y1={22} x2={120} y2={46} stroke="#7C9196" strokeWidth={6} />
          <circle cx={120} cy={18} r={11} fill={antennaOn ? "#FF6B4A" : "#FFB3A3"} />
          <rect x={52} y={44} width={136} height={92} rx={30} fill="#EEF3F4" stroke="#7C9196" strokeWidth={5} />
          <g transform={`translate(0 ${90 * (1 - blink)}) scale(1 ${blink})`}>
            <circle cx={94} cy={90} r={13} fill="#24363A" />
            <circle cx={146} cy={90} r={13} fill="#24363A" />
          </g>
          {/* confused zig-zag mouth */}
          <polyline
            points="96,116 106,110 116,116 126,110 136,116 146,110"
            fill="none"
            stroke="#24363A"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
};
