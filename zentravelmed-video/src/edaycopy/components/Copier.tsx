import React from "react";
import { Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const CMYK = { c: "#00AEEF", m: "#EC008C", y: "#FFD400", k: "#1B1B1F" };

// Contact details confirmed by the client (2026-11-27). Both WhatsApp lines are EdayCopy's.
export const EDAY_CONTACT = {
  whatsapp: ["315 541 8973", "301 552 6062"],
  web: "www.edaycopydigital.com.co",
  slogan: "Líderes en reparación y servicio técnico en Medellín",
};

// The client's real logo (public/logo-edaycopy.png, 191×137: keep it small so it stays sharp),
// on a white card so it also reads on dark backgrounds.
export const EdayLogo: React.FC<{ width: number }> = ({ width }) => (
  <div
    style={{
      background: "#FFFFFF",
      borderRadius: 32,
      padding: `${width * 0.06}px ${width * 0.1}px`,
      boxShadow: "0 18px 44px rgba(0,0,0,0.3)",
      display: "flex",
    }}
  >
    <Img src={staticFile("logo-edaycopy-hd.png")} style={{ width, height: (width * 1129) / 1400 }} />
  </div>
);

// Contact block: slogan, both WhatsApp numbers and the website.
export const EdayContact: React.FC<{ dark: boolean; scale?: number }> = ({ dark, scale = 1 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 * scale, fontFamily: sans, textAlign: "center" }}>
    <div style={{ fontSize: 40 * scale, fontWeight: 700, color: dark ? "#E6EEF2" : "#3C4650", maxWidth: 820 }}>{EDAY_CONTACT.slogan}</div>
    <div style={{ display: "flex", alignItems: "center", gap: 14 * scale, fontSize: 46 * scale, fontWeight: 800, color: dark ? "#FFFFFF" : CMYK.k }}>
      <span
        style={{
          background: "#25D366",
          color: "#FFFFFF",
          borderRadius: 14 * scale,
          padding: `${4 * scale}px ${14 * scale}px`,
          fontSize: 34 * scale,
        }}
      >
        WhatsApp
      </span>
      {EDAY_CONTACT.whatsapp.join(" · ")}
    </div>
    <div style={{ fontSize: 44 * scale, fontWeight: 800, color: CMYK.c }}>🌐 {EDAY_CONTACT.web}</div>
  </div>
);

// A multifunction copier: the scan light sweeps the glass, then a hot page slides out
// of the output tray with steam rising from it. Times are scene frames.
export const Copier: React.FC<{ width: number; scanFrom: number; paperAt: number; steam: boolean }> = ({
  width,
  scanFrom,
  paperAt,
  steam,
}) => {
  const frame = useCurrentFrame();
  const scan = interpolate(frame, [scanFrom, scanFrom + 18, scanFrom + 36], [0, 1, 0], clamp);
  const scanning = frame >= scanFrom && frame <= scanFrom + 36;
  const out = interpolate(frame, [paperAt, paperAt + 20], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const blink = Math.floor(frame / 10) % 2 === 0;

  return (
    <svg width={width} height={(width * 640) / 600} viewBox="0 0 600 640" style={{ overflow: "visible" }}>
      {/* lid + glass */}
      <rect x={60} y={40} width={480} height={40} rx={12} fill="#D5DBE0" />
      <rect x={70} y={80} width={460} height={24} fill="#7FD8F7" opacity={0.6} />
      {/* body */}
      <rect x={50} y={100} width={500} height={480} rx={28} fill="#EEF2F5" stroke="#B9C3CB" strokeWidth={6} />
      {/* scan light shining through the glass */}
      {scanning && (
        <rect x={70 + scan * 430} y={82} width={16} height={22} fill="#C9F5FF" style={{ filter: "drop-shadow(0 0 18px #7FE9FF)" }} />
      )}
      {/* control panel */}
      <rect x={360} y={130} width={160} height={90} rx={14} fill="#1B1B1F" />
      <rect x={372} y={142} width={100} height={50} rx={6} fill={CMYK.c} opacity={0.85} />
      <circle cx={494} cy={160} r={9} fill={blink ? "#2FD27F" : "#155E3A"} />
      <circle cx={494} cy={192} r={9} fill={CMYK.m} />
      {/* output tray + paper */}
      <rect x={70} y={300} width={260} height={14} rx={6} fill="#B9C3CB" />
      <g transform={`translate(${-out * 30} 0)`}>
        <rect x={90} y={300 - out * 70} width={220} height={out * 70 + 4} fill="#FFFFFF" stroke="#D5DBE0" strokeWidth={3} />
        {out > 0.5 &&
          [0, 1, 2].map((i) => (
            <rect key={i} x={110} y={250 + i * 14} width={180 - i * 30} height={6} rx={3} fill={CMYK.k} opacity={0.7} />
          ))}
      </g>
      {/* paper drawers with CMYK stripes */}
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={80} y={380 + i * 90} width={440} height={74} rx={12} fill="#DDE3E8" stroke="#B9C3CB" strokeWidth={4} />
          <rect x={240} y={410 + i * 90} width={120} height={12} rx={6} fill="#9AA6AF" />
        </g>
      ))}
      <rect x={50} y={566} width={500} height={14} fill={CMYK.c} />
      <rect x={50} y={580} width={500} height={10} fill={CMYK.m} />
      <rect x={50} y={590} width={500} height={8} fill={CMYK.y} />
      <circle cx={110} cy={616} r={18} fill="#4A535A" />
      <circle cx={490} cy={616} r={18} fill="#4A535A" />
      {/* steam */}
      {steam &&
        out > 0.6 &&
        Array.from({ length: 7 }, (_, i) => {
          const t = ((frame + i * 9) % 50) / 50;
          return (
            <path
              key={i}
              d={`M${90 + i * 32} ${236 - t * 190} q 14 -22 0 -44 q -14 -22 0 -44`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={10}
              strokeLinecap="round"
              opacity={0.85 * (1 - t)}
            />
          );
        })}
    </svg>
  );
};

// Toner powder falls onto a page and "melts" into lines of text under heat waves.
export const TonerMelt: React.FC<{ startAt: number; width: number }> = ({ startAt, width }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [startAt, startAt + 60], [0, 1], clamp);
  const melt = interpolate(frame, [startAt + 40, startAt + 70], [0, 1], clamp);
  const h = width * 1.25;
  return (
    <div style={{ position: "relative", width, height: h }}>
      <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", borderRadius: 18, boxShadow: "0 24px 60px rgba(0,0,0,0.25)" }} />
      {/* the lines the toner becomes */}
      {Array.from({ length: 7 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: width * 0.1,
            top: h * 0.12 + i * h * 0.11,
            width: width * (0.8 - (i % 3) * 0.12),
            height: h * 0.035,
            borderRadius: 6,
            background: CMYK.k,
            opacity: melt * 0.85,
          }}
        />
      ))}
      {/* falling powder */}
      {Array.from({ length: 70 }, (_, i) => {
        const x = width * 0.08 + random(`tx${i}`) * width * 0.84;
        const delay = random(`td${i}`) * 0.5;
        const p = Math.max(0, Math.min(1, (t - delay) / 0.5));
        const targetY = h * 0.12 + (i % 7) * h * 0.11;
        const y = -60 + p * (targetY + 60);
        const colors = [CMYK.c, CMYK.m, CMYK.y, CMYK.k];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 12,
              height: 12,
              borderRadius: 6,
              background: colors[i % 4],
              opacity: p > 0 ? 1 - melt : 0,
            }}
          />
        );
      })}
      {/* heat waves */}
      {melt > 0 &&
        [0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: width * (0.2 + i * 0.3),
              bottom: -60 - ((frame * 2 + i * 20) % 60),
              fontSize: 60,
              opacity: 0.8,
            }}
          >
            🔥
          </div>
        ))}
    </div>
  );
};

// An aged sheet that types itself: the first xerographic copy (1938).
export const FirstCopy: React.FC<{ startAt: number; width: number }> = ({ startAt, width }) => {
  const frame = useCurrentFrame();
  const text = "10.-22.-38 ASTORIA";
  const n = Math.floor(interpolate(frame, [startAt, startAt + 60], [0, text.length], clamp));
  return (
    <div
      style={{
        width,
        height: width * 0.62,
        borderRadius: 10,
        background: "radial-gradient(circle at 30% 30%, #F4E7C8 0%, #E3CFA0 70%, #C9AE76 100%)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        rotate: "-3deg",
      }}
    >
      <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: width * 0.085, color: "#3B2A12", letterSpacing: 2 }}>
        {text.slice(0, n)}
        <span style={{ opacity: frame % 16 < 8 ? 1 : 0 }}>▌</span>
      </div>
    </div>
  );
};

// Text brand mark until the client sends a logo: "EdayCopy Digital" with CMYK dots.
export const BrandMark: React.FC<{ size: number; dark: boolean }> = ({ size, dark }) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.25 }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: size * 0.08 }}>
      {[CMYK.c, CMYK.m, CMYK.y, CMYK.k].map((c) => (
        <div key={c} style={{ width: size * 0.36, height: size * 0.36, borderRadius: "50%", background: c }} />
      ))}
    </div>
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
      <div style={{ fontFamily: serif, fontWeight: 800, fontSize: size, color: dark ? "#FFFFFF" : CMYK.k }}>EdayCopy</div>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: size * 0.42, letterSpacing: size * 0.12, color: CMYK.m }}>DIGITAL</div>
    </div>
  </div>
);
