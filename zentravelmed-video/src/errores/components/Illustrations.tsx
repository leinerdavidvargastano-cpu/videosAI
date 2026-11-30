import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// An open passport (data page). `width` scales it.
export const Passport: React.FC<{ width: number }> = ({ width }) => (
  <svg width={width} height={(width * 430) / 600} viewBox="0 0 600 430">
    <rect x={0} y={0} width={600} height={430} rx={26} fill="#1F3B73" />
    <rect x={14} y={14} width={286} height={402} rx={14} fill="#F6EFDD" />
    <rect x={300} y={14} width={286} height={402} rx={14} fill="#FBF6E9" />
    <line x1={300} y1={20} x2={300} y2={410} stroke="#D9CFB4" strokeWidth={4} />
    {/* photo */}
    <rect x={44} y={70} width={110} height={140} rx={10} fill="#C9D6E2" />
    <circle cx={99} cy={120} r={28} fill="#8EA3B7" />
    <path d="M58 206 Q58 160 99 160 Q140 160 140 206 Z" fill="#8EA3B7" />
    <text x={44} y={50} fontSize={22} fontWeight={700} fill="#1F3B73" fontFamily="sans-serif">PASAPORTE</text>
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={170} y={80 + i * 34} width={110 - i * 10} height={12} rx={6} fill="#D6CBB0" />
    ))}
    <rect x={44} y={240} width={236} height={12} rx={6} fill="#D6CBB0" />
    <rect x={44} y={268} width={200} height={12} rx={6} fill="#D6CBB0" />
    <text x={44} y={330} fontSize={20} fontWeight={700} fill="#7A6A44" fontFamily="sans-serif">VENCE:</text>
    <rect x={124} y={312} width={150} height={26} rx={6} fill="#FFE2D9" />
    <text x={199} y={332} textAnchor="middle" fontSize={20} fontWeight={800} fill="#C0392B" fontFamily="sans-serif">EN 4 MESES</text>
    {/* visa page dots */}
    {Array.from({ length: 6 }, (_, i) => (
      <circle key={i} cx={360 + (i % 3) * 80} cy={120 + Math.floor(i / 3) * 140} r={30} fill="none" stroke="#D9CFB4" strokeWidth={4} strokeDasharray="6 8" />
    ))}
  </svg>
);

// A rubber stamp that thumps down at frame `at`.
export const Stamp: React.FC<{ at: number; text: string; color: string; size: number }> = ({ at, text, color, size }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [at, at + 6], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5) });
  if (frame < at) return null;
  return (
    <div
      style={{
        border: `${size * 0.09}px solid ${color}`,
        borderRadius: size * 0.16,
        color,
        fontFamily: sans,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1,
        padding: `${size * 0.22}px ${size * 0.4}px`,
        letterSpacing: size * 0.06,
        textAlign: "center",
        whiteSpace: "pre-line",
        background: "rgba(255,255,255,0.35)",
        rotate: "-12deg",
        scale: String(2.6 - 1.6 * p),
        opacity: Math.min(1, p * 1.5),
        mixBlendMode: "multiply",
      }}
    >
      {text}
    </div>
  );
};

// A tear-off calendar whose month counts down from `from` to `to`.
export const MonthsCounter: React.FC<{ startAt: number; from: number; to: number; label: string; danger: boolean }> = ({
  startAt,
  from,
  to,
  label,
  danger,
}) => {
  const frame = useCurrentFrame();
  const value = Math.round(interpolate(frame, [startAt, startAt + 24], [from, to], clamp));
  return (
    <div
      style={{
        width: 300,
        borderRadius: 30,
        overflow: "hidden",
        background: "#FFFFFF",
        boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
        fontFamily: sans,
        textAlign: "center",
      }}
    >
      <div style={{ background: danger ? "#E53935" : "#2FA36B", color: "#FFF", fontWeight: 800, fontSize: 36, padding: "14px 0" }}>
        {label}
      </div>
      <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 150, color: "#14292C", lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: 40, fontWeight: 700, color: "#55707F", paddingBottom: 18 }}>meses</div>
    </div>
  );
};

// A suitcase with a swinging price tag.
export const Suitcase: React.FC<{ width: number; tag: string }> = ({ width, tag }) => {
  const frame = useCurrentFrame();
  const swing = Math.sin(frame / 7) * 12;
  return (
    <div style={{ position: "relative", width, height: width * 1.15 }}>
      <svg width={width} height={width * 1.15} viewBox="0 0 400 460">
        <rect x={140} y={10} width={120} height={60} rx={22} fill="none" stroke="#24363A" strokeWidth={18} />
        <rect x={30} y={60} width={340} height={360} rx={40} fill="#FF6B4A" />
        <rect x={30} y={60} width={340} height={60} rx={30} fill="#E0553A" />
        {[110, 200, 290].map((x) => (
          <rect key={x} x={x - 8} y={70} width={16} height={340} rx={8} fill="#E0553A" />
        ))}
        <circle cx={90} cy={436} r={18} fill="#24363A" />
        <circle cx={310} cy={436} r={18} fill="#24363A" />
      </svg>
      <div
        style={{
          position: "absolute",
          top: width * 0.15,
          left: width * 0.86,
          transformOrigin: "top center",
          rotate: `${swing}deg`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div style={{ width: 4, height: 60, background: "#24363A" }} />
        <div
          style={{
            background: "#F2B84B",
            color: "#3A2600",
            fontFamily: sans,
            fontWeight: 900,
            fontSize: width * 0.11,
            padding: "14px 22px",
            borderRadius: 16,
            whiteSpace: "nowrap",
            boxShadow: "0 10px 24px rgba(0,0,0,0.25)",
          }}
        >
          {tag}
        </div>
      </div>
    </div>
  );
};

// A receipt that keeps unrolling: lines of charges with growing "$$$".
export const Receipt: React.FC<{ startAt: number; width: number }> = ({ startAt, width }) => {
  const frame = useCurrentFrame();
  const lines = ["Urgencias", "Médico", "Radiografía", "Medicinas", "Habitación", "Traslado", "Otros"];
  const shown = Math.floor(interpolate(frame, [startAt, startAt + 90], [0, lines.length], clamp));
  return (
    <div
      style={{
        width,
        background: "#FFFFFF",
        borderRadius: "18px 18px 0 0",
        padding: "28px 36px 20px",
        boxShadow: "0 24px 60px rgba(0,0,0,0.3)",
        fontFamily: "monospace",
        color: "#24363A",
        // zig-zag torn bottom edge
        maskImage: "linear-gradient(black, black)",
      }}
    >
      <div style={{ textAlign: "center", fontWeight: 900, fontSize: 40, fontFamily: sans }}>🏥 HOSPITAL</div>
      <div style={{ textAlign: "center", fontSize: 26, marginBottom: 16, color: "#7A8A90" }}>— en el extranjero —</div>
      {lines.slice(0, shown).map((l, i) => (
        <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 36, padding: "6px 0", borderBottom: "2px dashed #E0E5E7" }}>
          <span>{l}</span>
          <span style={{ color: "#C0392B", fontWeight: 900 }}>{"$".repeat(2 + (i % 3))}</span>
        </div>
      ))}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 46,
          fontWeight: 900,
          paddingTop: 16,
          opacity: shown >= lines.length ? 1 : 0,
          fontFamily: sans,
        }}
      >
        <span>TOTAL</span>
        <span style={{ color: "#C0392B" }}>$$$$$$ 😱</span>
      </div>
    </div>
  );
};
