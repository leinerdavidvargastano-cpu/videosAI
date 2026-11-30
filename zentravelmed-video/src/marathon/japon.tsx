// Curiosity video: Japan's "train delay certificate" (遅延証明書, chien shōmeisho).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { Person } from "../components/Person";
import { sans, serif } from "../fonts";
import japonVoice from "../voiceover-zen-japon.json";
import { makeMarathonVideo } from "./MarathonTemplate";
import { PLACES, VIEWS } from "./MapShot";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (frame: number, at: number) =>
  interpolate(frame, [at, at + 14], [0, 1], { ...clamp, easing: Easing.spring({ damping: 12 }) });

// A bullet train (Shinkansen), nose to the right.
const Shinkansen: React.FC<{ width: number }> = ({ width }) => (
  <svg width={width} height={(width * 150) / 900} viewBox="0 0 900 150">
    <path d="M0 30 H640 Q860 40 895 120 Q895 135 870 135 H0 Z" fill="#F4F6F8" stroke="#C9D2D7" strokeWidth={4} />
    <path d="M0 96 H860 Q880 104 890 116 H0 Z" fill="#1F5FBF" />
    <path d="M0 108 H880" stroke="#1F5FBF" strokeWidth={4} />
    {Array.from({ length: 14 }, (_, i) => (
      <rect key={i} x={30 + i * 44} y={50} width={28} height={26} rx={6} fill="#3A4A5A" />
    ))}
    <path d="M700 52 Q790 58 830 92 H700 Z" fill="#2A3440" />
  </svg>
);

const Clock: React.FC<{ minutes: number; size: number }> = ({ minutes, size }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <circle cx={100} cy={100} r={92} fill="#FFFFFF" stroke="#1B1B1F" strokeWidth={10} />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={100} y1={18} x2={100} y2={32} stroke="#1B1B1F" strokeWidth={6} transform={`rotate(${i * 30} 100 100)`} />
    ))}
    <line x1={100} y1={100} x2={100} y2={52} stroke="#1B1B1F" strokeWidth={9} strokeLinecap="round" transform={`rotate(${240 + minutes * 0.5} 100 100)`} />
    <line x1={100} y1={100} x2={100} y2={30} stroke="#E53935" strokeWidth={6} strokeLinecap="round" transform={`rotate(${minutes * 6} 100 100)`} />
    <circle cx={100} cy={100} r={8} fill="#1B1B1F" />
  </svg>
);

// 1. A commuter waits, the clock passes 8:00, the train arrives late and a certificate pops up.
const LateTrain: React.FC = () => {
  const frame = useCurrentFrame();
  const minutes = interpolate(frame, [0, 70], [58, 65], clamp); // 7:58 → 8:05
  const trainX = interpolate(frame, [40, 85], [1100, 40], { ...clamp, easing: Easing.bezier(0.2, 0.8, 0.3, 1) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFD9B8 0%, #FFF1E2 55%, #D7DDE2 55%)", fontFamily: sans }}>
      <div style={{ position: "absolute", top: 70, left: 70, display: "flex", alignItems: "center", gap: 24 }}>
        <Clock minutes={minutes} size={210} />
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 60, color: "#1B1B1F", lineHeight: 1.1 }}>
          Sale a las 8:00
          <div style={{ fontFamily: sans, fontSize: 52, color: "#E53935", opacity: frame > 40 ? 1 : 0 }}>+5 min ⏰</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 470, left: trainX }}>
        <Shinkansen width={900} />
      </div>
      <div style={{ position: "absolute", top: 620, left: 0, right: 0, height: 14, background: "#FFD400" }} />
      <div style={{ position: "absolute", top: 660, left: 60 }}>
        <Person size={240} mood={frame < 95 ? "frustrated" : "happy"} shirt="#1F5FBF" skin="#F0C9A0" hair="#1B1B1F" />
      </div>
      <div
        style={{
          position: "absolute",
          top: 690,
          right: 60,
          width: 460,
          background: "#FFFFFF",
          borderRadius: 20,
          padding: "24px 26px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
          rotate: "4deg",
          opacity: pop(frame, 95),
          scale: String(0.5 + 0.5 * pop(frame, 95)),
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 900, color: "#1B1B1F" }}>遅延証明書</div>
        <div style={{ fontSize: 34, fontWeight: 700, color: "#E53935" }}>Certificado de retraso</div>
        <div style={{ fontSize: 28, color: "#55707F", marginTop: 8 }}>Para tu jefe 👔</div>
      </div>
    </AbsoluteFill>
  );
};

// 2. The certificate up close, stamped; trains are almost always on time.
const Certificate: React.FC = () => {
  const frame = useCurrentFrame();
  const stamp = interpolate(frame, [40, 48], [2.2, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #E9F1FB 0%, #FFFFFF 100%)", alignItems: "center", fontFamily: sans }}>
      <div
        style={{
          position: "absolute",
          top: 90,
          width: 720,
          height: 560,
          background: "#FFFDF5",
          borderRadius: 18,
          border: "4px solid #D8CFB0",
          boxShadow: "0 24px 60px rgba(0,0,0,0.2)",
          padding: "40px 50px",
          boxSizing: "border-box",
          rotate: "-2deg",
          opacity: pop(frame, 2),
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 900, color: "#1B1B1F", textAlign: "center" }}>遅延証明書</div>
        <div style={{ fontSize: 38, fontWeight: 700, color: "#55707F", textAlign: "center", marginBottom: 30 }}>Certificado de retraso</div>
        {["Línea", "Fecha", "Retraso"].map((l, i) => (
          <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 36, padding: "10px 0", borderBottom: "3px dotted #CFC6A8" }}>
            <span style={{ fontWeight: 700 }}>{l}</span>
            <span style={{ color: "#3A4A5A" }}>{["Yamanote", "hoy", "5 min"][i]}</span>
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: 34,
            width: 150,
            height: 150,
            borderRadius: 75,
            border: "8px solid #D32F2F",
            color: "#D32F2F",
            fontSize: 70,
            fontWeight: 900,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            rotate: "-14deg",
            opacity: frame >= 40 ? 0.9 : 0,
            scale: String(stamp),
          }}
        >
          駅
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 720,
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: pop(frame, 90),
        }}
      >
        <Clock minutes={0} size={170} />
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 62, color: "#1B1B1F", lineHeight: 1.1 }}>
          Casi siempre
          <br />
          <span style={{ color: "#2FA36B" }}>a tiempo ✓</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 3. The bullet train crosses the country on a route line.
const BulletRoute: React.FC = () => {
  const frame = useCurrentFrame();
  const cities = [
    { name: "Tokio", x: 800, y: 300 },
    { name: "Nagoya", x: 600, y: 420 },
    { name: "Kioto", x: 440, y: 480 },
    { name: "Osaka", x: 360, y: 560 },
    { name: "Hiroshima", x: 160, y: 680 },
  ];
  const t = interpolate(frame, [10, 140], [0, cities.length - 1], { ...clamp, easing: Easing.bezier(0.4, 0, 0.6, 1) });
  const k = Math.min(cities.length - 2, Math.floor(t));
  const f = t - k;
  const tx = cities[k].x + (cities[k + 1].x - cities[k].x) * f;
  const ty = cities[k].y + (cities[k + 1].y - cities[k].y) * f;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #CFE8FF 0%, #EAF5FF 100%)", fontFamily: sans }}>
      {/* speed lines */}
      {Array.from({ length: 14 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 60 + random(`sl${i}`) * 880,
            left: ((random(`sx${i}`) * 1400 - frame * 30) % 1400 + 1400) % 1400 - 200,
            width: 160,
            height: 6,
            borderRadius: 3,
            background: "rgba(31,95,191,0.25)",
          }}
        />
      ))}
      <svg width={960} height={1020} style={{ position: "absolute", inset: 0 }}>
        <polyline points={cities.map((c) => `${c.x},${c.y}`).join(" ")} fill="none" stroke="#1F5FBF" strokeWidth={10} strokeDasharray="4 22" strokeLinecap="round" />
        {cities.map((c) => (
          <g key={c.name}>
            <circle cx={c.x} cy={c.y} r={18} fill="#FFFFFF" stroke="#1F5FBF" strokeWidth={8} />
            <text x={c.x} y={c.y - 34} textAnchor="middle" fontSize={40} fontWeight={800} fill="#1B1B1F" fontFamily="sans-serif">
              {c.name}
            </text>
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: tx - 60, top: ty - 60, fontSize: 110, rotate: "-20deg" }}>🚄</div>
      <div style={{ position: "absolute", bottom: 70, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ display: "inline-block" }}>
          <Shinkansen width={720} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 4. Cherry blossoms with Mount Fuji.
const Sakura: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFD6E7 0%, #FFF0F6 60%, #EAF5FF 100%)" }}>
      <svg width={960} height={1020} style={{ position: "absolute", inset: 0 }}>
        <path d="M120 820 L480 330 L840 820 Z" fill="#6A86B5" />
        <path d="M400 440 L480 330 L560 440 Q520 420 500 460 Q480 420 460 460 Q440 420 400 440 Z" fill="#FFFFFF" />
        <rect x={0} y={800} width={960} height={220} fill="#7BBF7A" />
        {/* cherry branches */}
        <path d="M0 120 Q200 180 360 140" stroke="#5A3A2A" strokeWidth={16} fill="none" />
        <path d="M960 200 Q760 240 640 190" stroke="#5A3A2A" strokeWidth={16} fill="none" />
        {Array.from({ length: 26 }, (_, i) => (
          <circle
            key={i}
            cx={i < 13 ? 20 + i * 28 : 960 - (i - 13) * 26}
            cy={i < 13 ? 130 + Math.sin(i) * 26 : 200 + Math.cos(i) * 26}
            r={26 + (i % 3) * 6}
            fill={i % 2 ? "#FFB7D0" : "#FF9FC2"}
          />
        ))}
      </svg>
      {Array.from({ length: 40 }, (_, i) => {
        const y = ((random(`py${i}`) * 1100 + frame * (2 + random(`pv${i}`) * 2)) % 1100) - 60;
        const x = random(`px${i}`) * 960 + Math.sin(frame / 12 + i) * 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 26,
              height: 18,
              borderRadius: "60% 40% 60% 40%",
              background: "#FF9FC2",
              rotate: `${frame * 4 + i * 30}deg`,
              opacity: 0.9,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 76,
          color: "#B0306A",
          opacity: pop(frame, 20),
        }}
      >
        Primavera en Japón 🌸
      </div>
    </AbsoluteFill>
  );
};

export const ZenJapon = makeMarathonVideo({
  voice: japonVoice,
  voiceFolder: "zen-japon",
  label: "Curiosidades del mundo · Japón",
  rate: 1,
  steps: [
    {
      name: "Gancho",
      shots: [
        { kind: "map", map: { from: { lon: -110, lat: 15, scale: 165 }, to: VIEWS.japonRoute, route: [PLACES.medellin, PLACES.tokio], highlight: ["Japan", "Colombia"] } },
        { kind: "postcard", C: LateTrain, weight: 1.3 },
      ],
    },
    { name: "Certificado", visual: Certificate },
    { name: "Moverse", visual: BulletRoute },
    { name: "Cerezos", visual: Sakura },
    { name: "Contacto" },
  ],
});
