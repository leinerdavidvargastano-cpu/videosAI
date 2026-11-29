import React from "react";
import { useCurrentFrame } from "remotion";

type Mood = "frustrated" | "happy";

// A flat little person.
// - frustrated: hands on the head, frown, angry brows, steam puffs, a sweat drop.
// - happy: smiles and waves; optional suitcase or headset.
export const Person: React.FC<{
  size: number;
  mood: Mood;
  shirt: string;
  skin: string;
  hair: string;
  prop?: "suitcase" | "headset" | "wrench";
}> = ({ size, mood, shirt, skin, hair, prop }) => {
  const frame = useCurrentFrame();
  const bob = mood === "happy" ? Math.abs(Math.sin(frame / 7)) * -10 : Math.sin(frame / 2.2) * 2;
  const wave = Math.sin(frame / 3.2) * 22;
  const blink = frame % 60 < 3 ? 0.1 : 1;

  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 300 420" style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${bob})`}>
        {prop === "suitcase" && (
          <g>
            <rect x={214} y={262} width={74} height={96} rx={12} fill="#FF6B4A" />
            <rect x={236} y={246} width={30} height={20} rx={6} fill="none" stroke="#C94A2E" strokeWidth={6} />
            <line x1={232} y1={280} x2={232} y2={344} stroke="#C94A2E" strokeWidth={5} />
            <line x1={270} y1={280} x2={270} y2={344} stroke="#C94A2E" strokeWidth={5} />
          </g>
        )}
        {/* legs */}
        <rect x={112} y={300} width={30} height={92} rx={14} fill="#24363A" />
        <rect x={158} y={300} width={30} height={92} rx={14} fill="#24363A" />
        <ellipse cx={124} cy={394} rx={24} ry={12} fill="#111" />
        <ellipse cx={176} cy={394} rx={24} ry={12} fill="#111" />
        {/* body */}
        <rect x={92} y={186} width={116} height={130} rx={44} fill={shirt} />
        {/* arms */}
        {mood === "frustrated" ? (
          <>
            {/* both hands up on the head */}
            <path d="M100 210 Q60 150 92 102" stroke={shirt} strokeWidth={26} fill="none" strokeLinecap="round" />
            <path d="M200 210 Q240 150 208 102" stroke={shirt} strokeWidth={26} fill="none" strokeLinecap="round" />
            <circle cx={94} cy={100} r={16} fill={skin} />
            <circle cx={206} cy={100} r={16} fill={skin} />
          </>
        ) : (
          <>
            <path d="M102 214 Q80 260 96 300" stroke={shirt} strokeWidth={26} fill="none" strokeLinecap="round" />
            <circle cx={96} cy={302} r={15} fill={skin} />
            {/* waving arm */}
            <g transform={`rotate(${wave} 198 210)`}>
              <path d="M198 214 Q240 180 236 128" stroke={shirt} strokeWidth={26} fill="none" strokeLinecap="round" />
              <circle cx={236} cy={122} r={16} fill={skin} />
              {prop === "wrench" && (
                <g transform="rotate(-30 236 110)">
                  <rect x={230} y={52} width={14} height={70} rx={6} fill="#8E9BA3" />
                  <path d="M222 40 a20 20 0 1 0 30 0 l-8 12 h-14 z" fill="#8E9BA3" />
                </g>
              )}
            </g>
          </>
        )}
        {/* neck + head */}
        <rect x={136} y={168} width={28} height={26} fill={skin} />
        <circle cx={150} cy={118} r={62} fill={skin} />
        {/* hair */}
        <path d="M88 116 Q90 50 150 50 Q212 50 212 116 Q196 82 150 80 Q104 82 88 116 Z" fill={hair} />
        {prop === "headset" && (
          <g>
            <path d="M88 118 Q88 52 150 52 Q212 52 212 118" fill="none" stroke="#24363A" strokeWidth={9} />
            <rect x={76} y={104} width={22} height={40} rx={9} fill="#24363A" />
            <rect x={202} y={104} width={22} height={40} rx={9} fill="#24363A" />
            <path d="M88 142 Q96 176 132 168" fill="none" stroke="#24363A" strokeWidth={6} />
            <circle cx={134} cy={167} r={7} fill="#24363A" />
          </g>
        )}
        {/* face */}
        <g transform={`translate(0 ${124 * (1 - blink)}) scale(1 ${blink})`}>
          <circle cx={128} cy={124} r={8} fill="#1B1B1B" />
          <circle cx={172} cy={124} r={8} fill="#1B1B1B" />
        </g>
        {mood === "frustrated" ? (
          <>
            <line x1={112} y1={100} x2={140} y2={110} stroke="#1B1B1B" strokeWidth={6} strokeLinecap="round" />
            <line x1={188} y1={100} x2={160} y2={110} stroke="#1B1B1B" strokeWidth={6} strokeLinecap="round" />
            <path d="M128 158 Q150 142 172 158" fill="none" stroke="#1B1B1B" strokeWidth={6} strokeLinecap="round" />
            {/* sweat drop */}
            <path
              d={`M214 ${96 + (frame % 40)} q8 14 0 22 q-8 -8 0 -22 Z`}
              fill="#7FD3F2"
              opacity={1 - (frame % 40) / 40}
            />
            {/* steam puffs */}
            {[0, 1, 2].map((i) => {
              const t = ((frame + i * 12) % 36) / 36;
              return (
                <circle
                  key={i}
                  cx={110 + i * 40}
                  cy={40 - t * 50}
                  r={10 + t * 14}
                  fill="#FFFFFF"
                  opacity={0.7 * (1 - t)}
                />
              );
            })}
          </>
        ) : (
          <>
            <path d="M124 146 Q150 172 176 146" fill="none" stroke="#1B1B1B" strokeWidth={6} strokeLinecap="round" />
            <circle cx={112} cy={146} r={9} fill="#FF8F7A" opacity={0.5} />
            <circle cx={188} cy={146} r={9} fill="#FF8F7A" opacity={0.5} />
          </>
        )}
      </g>
    </svg>
  );
};
