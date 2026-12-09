// TanoSoft · "Git y GitHub": what they are, how they differ and why TanoSoft uses them.
// Animated, hard-cut shots on the marathon template (voice + synced captions + music).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Person } from "../components/Person";
import { sans, serif } from "../fonts";
import { Brand, makeMarathonVideo, Shot } from "../marathon/MarathonTemplate";
import voice from "../voiceover-tanosoft.json";

// TanoSoft colours: vinotinto + beige (confirmed by the user). The logo is still provisional.
export const T = {
  bg: "#1F0A10",
  bg2: "#3A111C",
  wine: "#7B1E33", // vinotinto
  rose: "#C4506A", // vinotinto claro
  beige: "#E9D8BE",
  sand: "#CDB28A", // beige oscuro
  green: "#22C55E",
  red: "#EF4444",
  ink: "#2A0E15",
};
export const mono = "Consolas, 'Courier New', monospace";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const pop = (frame: number, at: number, d = 12) =>
  interpolate(frame, [at, at + d], [0, 1], { ...clamp, easing: Easing.spring({ damping: 11 }) });
export const slide = (frame: number, at: number, d = 12) =>
  interpolate(frame, [at, at + d], [1, 0], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });

export const Pill: React.FC<{ bg: string; color?: string; size?: number; rotate?: number; p?: number; children: React.ReactNode }> = ({
  bg,
  color = "#FFFFFF",
  size = 54,
  rotate = 0,
  p = 1,
  children,
}) => (
  <span
    style={{
      display: "inline-block",
      whiteSpace: "nowrap",
      background: bg,
      color,
      fontFamily: sans,
      fontWeight: 900,
      fontSize: size,
      padding: "14px 34px",
      borderRadius: 999,
      rotate: `${rotate}deg`,
      opacity: p,
      scale: String(0.5 + 0.5 * p),
      boxShadow: "0 14px 34px rgba(0,0,0,0.4)",
    }}
  >
    {children}
  </span>
);

export const Centered: React.FC<{ top: number; children: React.ReactNode }> = ({ top, children }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>{children}</div>
);

// ---------- Brand ----------
// Real TanoSoft logo since 2026-12-08 (tanosoft.onrender.com/img/logo-icono.png): the wine "TS" mark on a
// white rounded tile, so it reads on dark and light backgrounds alike (the mark itself is dark wine).
export const TanoMark: React.FC<{ size: number }> = ({ size }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.26,
      background: "#FFFFFF",
      border: `${Math.max(3, size * 0.03)}px solid ${T.beige}`,
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      boxShadow: `0 ${size * 0.06}px ${size * 0.25}px rgba(0,0,0,0.35)`,
    }}
  >
    <Img src={staticFile("logo-tanosoft-icono.png")} style={{ width: "112%", height: "112%", objectFit: "contain" }} />
  </div>
);

const TanoHeader: React.FC<{ label: string }> = ({ label }) => (
  <div style={{ position: "absolute", top: 100, left: 0, right: 0, display: "flex", justifyContent: "center", fontFamily: sans }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(31,10,16,0.85)", padding: "10px 28px 10px 10px", borderRadius: 999, border: "2px solid rgba(255,255,255,0.08)" }}>
      <TanoMark size={84} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <div style={{ color: "#FFFFFF", fontWeight: 800, fontSize: 40 }}>TanoSoft</div>
        <div style={{ alignSelf: "flex-start", marginTop: 6, background: T.beige, color: T.ink, fontWeight: 800, fontSize: 26, padding: "4px 16px", borderRadius: 999 }}>
          {label}
        </div>
      </div>
    </div>
  </div>
);

export const TanoOutro: React.FC<{ tags?: string[] }> = ({ tags = ["Git", "GitHub", "Equipo"] }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: sans }}>
      <div style={{ position: "absolute", top: 380, opacity: pop(frame, 0), scale: String(0.5 + 0.5 * pop(frame, 0)), rotate: `${(1 - pop(frame, 0)) * -20}deg` }}>
        <TanoMark size={300} />
      </div>
      <div style={{ position: "absolute", top: 720, fontFamily: serif, fontWeight: 900, fontSize: 150, color: "#FFFFFF", opacity: pop(frame, 6), textShadow: "0 10px 40px rgba(196,80,106,0.5)" }}>
        TanoSoft
      </div>
      <Centered top={920}>
        <Pill bg={T.beige} color={T.ink} p={pop(frame, 12)}>
          Hacemos software 💻
        </Pill>
      </Centered>
      <div style={{ position: "absolute", top: 1060, display: "flex", gap: 16 }}>
        {tags.map((t, i) => (
          <span key={t} style={{ fontFamily: mono, fontWeight: 700, fontSize: 38, color: "#E5E7EB", background: "rgba(255,255,255,0.08)", border: `2px solid ${[T.beige, T.wine, T.green][i]}`, padding: "8px 24px", borderRadius: 16, opacity: pop(frame, 18 + i * 4) }}>
            {t}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const TanoBackground: React.FC = () => (
  <AnimatedBackground
    base={`linear-gradient(180deg, ${T.bg} 0%, ${T.bg2} 100%)`}
    blobs={["#5A1426", "#7B1E33", "#3B0D18"]}
    patterns={["grid", "symbols"]}
    accent={T.beige}
    symbols={["</>", "{ }", ";", "=>", "#"]}
  />
);

export const TANO_BRAND: Brand = { Header: TanoHeader, Outro: TanoOutro, Background: TanoBackground, highlight: "#E8C48A", captionBox: "rgba(42,10,18,0.78)", music: "music/warm.wav" };

// ---------- Illustrations ----------
const Laptop: React.FC<{ width: number; glow?: string; children?: React.ReactNode }> = ({ width, glow, children }) => (
  <div style={{ width, position: "relative" }}>
    <div
      style={{
        width,
        height: width * 0.62,
        background: "#2E1C22",
        borderRadius: width * 0.035,
        padding: width * 0.03,
        boxSizing: "border-box",
        boxShadow: `0 30px 60px rgba(0,0,0,0.5)${glow ? `, 0 0 70px ${glow}` : ""}`,
      }}
    >
      <div style={{ width: "100%", height: "100%", background: "#1A0D12", borderRadius: width * 0.015, overflow: "hidden", position: "relative" }}>{children}</div>
    </div>
    <div style={{ width: width * 1.16, marginLeft: -width * 0.08, height: width * 0.045, background: "linear-gradient(#EADFCF, #B8A48C)", borderRadius: `0 0 ${width * 0.04}px ${width * 0.04}px` }} />
  </div>
);

const CODE_COLORS = [T.rose, T.beige, "#E07A8C", T.green, "#F3EADC", T.sand];
const INDENT = [0, 1, 2, 2, 1, 2, 3, 3, 2, 1, 0, 1];
// Pseudo-code: coloured token bars, line by line. Lines at index >= visible are hidden.
const CodeLines: React.FC<{ count: number; visible: number; scale?: number }> = ({ count, visible, scale = 1 }) => (
  <div style={{ padding: 24 * scale, display: "flex", flexDirection: "column", gap: 15 * scale }}>
    {Array.from({ length: count }, (_, i) => {
      const parts = 1 + Math.floor(random(`p${i}`) * 3);
      return (
        <div key={i} style={{ display: "flex", gap: 10 * scale, alignItems: "center", opacity: i < visible ? 1 : 0 }}>
          <div style={{ width: 28 * scale, fontFamily: mono, fontSize: 15 * scale, color: "#4B5563", textAlign: "right" }}>{i + 1}</div>
          <div style={{ width: INDENT[i % 12] * 30 * scale }} />
          {Array.from({ length: parts }, (_, k) => (
            <div
              key={k}
              style={{
                width: (40 + random(`w${i}-${k}`) * 110) * scale,
                height: 16 * scale,
                borderRadius: 8 * scale,
                background: CODE_COLORS[Math.floor(random(`c${i}-${k}`) * CODE_COLORS.length)],
              }}
            />
          ))}
        </div>
      );
    })}
  </div>
);

const Cloud: React.FC<{ width: number; label?: string; check?: number }> = ({ width, label = "GitHub", check = 0 }) => (
  <div style={{ width, height: width * 0.62, position: "relative" }}>
    <svg width={width} height={width * 0.62} viewBox="0 0 500 310" style={{ overflow: "visible", filter: "drop-shadow(0 20px 40px rgba(196,80,106,0.45))" }}>
      <defs>
        <linearGradient id="cloudg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C4506A" />
          <stop offset="1" stopColor="#6B1E2E" />
        </linearGradient>
      </defs>
      <path d="M110 290 Q20 290 20 205 Q20 130 100 120 Q115 40 205 40 Q270 40 300 95 Q330 70 370 80 Q420 95 425 150 Q490 160 490 222 Q490 290 410 290 Z" fill="url(#cloudg)" />
    </svg>
    <div style={{ position: "absolute", inset: 0, top: width * 0.12, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: width * 0.15, color: "#FFFFFF" }}>
      {label}
    </div>
    <div style={{ position: "absolute", right: -width * 0.02, top: -width * 0.04, fontSize: width * 0.2, opacity: check, scale: String(0.4 + 0.6 * check) }}>✅</div>
  </div>
);

// Hook 1: the code disappears line by line, files fly away.
const CodeDisaster: React.FC = () => {
  const frame = useCurrentFrame();
  const visible = interpolate(frame, [10, 38], [12, 0], clamp);
  const flash = frame > 12 && frame < 46 && frame % 6 < 3 ? 0.28 : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 480, left: 160, translate: `${frame > 12 && frame < 46 ? Math.sin(frame * 3) * 8 : 0}px 0px` }}>
        <Laptop width={760} glow={flash ? "rgba(239,68,68,0.6)" : undefined}>
          <CodeLines count={12} visible={visible} scale={1.2} />
          <AbsoluteFill style={{ background: T.red, opacity: flash }} />
        </Laptop>
      </div>
      {Array.from({ length: 7 }, (_, i) => {
        const t = Math.max(0, frame - 14 - i * 3);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 500 + t * (6 + random(`fx${i}`) * 10) * (i % 2 ? 1 : -0.7),
              top: 700 - t * (5 + random(`fy${i}`) * 7) + t * t * 0.06,
              fontSize: 90,
              rotate: `${t * (i % 2 ? 8 : -8)}deg`,
              opacity: t === 0 ? 0 : interpolate(t, [0, 40], [1, 0], clamp),
            }}
          >
            📄
          </div>
        );
      })}
      <Centered top={350}>
        <Pill bg={T.red} rotate={-4} p={pop(frame, 24)}>
          ¡Se borró todo! 😱
        </Pill>
      </Centered>
      <div style={{ position: "absolute", top: 1010, left: 50 }}>
        <Person size={230} mood="frustrated" shirt={T.wine} skin="#E7B58C" hair="#2A1B12" />
      </div>
    </AbsoluteFill>
  );
};

// Hook 2: rewind, the code comes back. Git + GitHub.
const Rewind: React.FC = () => {
  const frame = useCurrentFrame();
  const visible = interpolate(frame, [4, 30], [0, 12], clamp);
  const r = pop(frame, 0, 10);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 340, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        <Pill bg={T.beige} color={T.ink} size={64} p={pop(frame, 8)}>
          Git
        </Pill>
        <Pill bg={T.wine} size={64} p={pop(frame, 16)}>
          GitHub
        </Pill>
      </div>
      <div style={{ position: "absolute", top: 520, left: 160 }}>
        <Laptop width={760} glow={visible >= 12 ? "rgba(34,197,94,0.5)" : "rgba(233,216,190,0.35)"}>
          <CodeLines count={12} visible={visible} scale={1.2} />
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: interpolate(frame, [24, 34], [1, 0], clamp) }}>
            <div style={{ width: 170, height: 170, borderRadius: "50%", background: "rgba(123,30,51,0.95)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 100, scale: String(r), rotate: `${-frame * 14}deg` }}>
              ⏪
            </div>
          </AbsoluteFill>
        </Laptop>
      </div>
      <Centered top={1090}>
        <Pill bg={T.green} color="#052E16" p={pop(frame, 32)}>
          ✅ Todo recuperado
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

const COMMITS = [
  { msg: "Agregó el inicio de sesión", who: "Ana", time: "9:14 am", hash: "a3f9c1", avatar: "👩🏻‍💻", c: T.beige },
  { msg: "Nuevo botón de pago", who: "Leo", time: "11:02 am", hash: "7be210", avatar: "👨🏽‍💻", c: T.wine },
  { msg: "Arregló el menú", who: "Sara", time: "3:40 pm", hash: "c41d9e", avatar: "👩🏾‍💻", c: T.green },
];

// Git 1: every change is saved with who and when.
const CommitTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Centered top={340}>
        <Pill bg={T.sand} color={T.ink} size={50} p={pop(frame, 0)}>
          📸 Cada cambio queda guardado
        </Pill>
      </Centered>
      <div style={{ position: "absolute", left: 112, top: 560, width: 10, height: interpolate(frame, [4, 50], [0, 520], clamp), background: "rgba(255,255,255,0.25)", borderRadius: 5 }} />
      {COMMITS.map((c, i) => {
        const at = 6 + i * 16;
        const p = pop(frame, at);
        return (
          <div key={c.hash}>
            <div style={{ position: "absolute", left: 92, top: 590 + i * 230, width: 50, height: 50, borderRadius: "50%", background: c.c, border: "8px solid #1F0A10", opacity: p, scale: String(p) }} />
            <div
              style={{
                position: "absolute",
                left: 175,
                top: 500 + i * 230,
                width: 830,
                height: 190,
                background: "#FBF6EE",
                borderRadius: 30,
                borderLeft: `16px solid ${c.c}`,
                boxSizing: "border-box",
                padding: "26px 30px",
                display: "flex",
                alignItems: "center",
                gap: 24,
                translate: `${slide(frame, at, 14) * 900}px 0px`,
                boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
              }}
            >
              <div style={{ fontSize: 90 }}>{c.avatar}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 44, fontWeight: 900, color: T.ink, lineHeight: 1.1 }}>{c.msg}</div>
                <div style={{ fontSize: 34, fontWeight: 700, color: "#64748B", marginTop: 8 }}>
                  {c.who} · hoy {c.time}
                </div>
              </div>
              <div style={{ fontFamily: mono, fontSize: 30, fontWeight: 700, color: "#334155", background: "#EADFCF", padding: "6px 14px", borderRadius: 12, alignSelf: "flex-start" }}>{c.hash}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Git 2: something breaks, travel back to the version that worked.
const TimeTravel: React.FC = () => {
  const frame = useCurrentFrame();
  const xs = [130, 330, 530, 730, 930];
  const y = 860;
  const back = interpolate(frame, [22, 50], [4, 2], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const head = interpolate(back, [0, 1, 2, 3, 4], xs);
  const arrived = frame >= 50;
  const spin = frame < 22 ? 0 : frame < 50 ? -(frame - 22) * 22 : -28 * 22;
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      {/* clock rewinding */}
      <div style={{ position: "absolute", top: 330, left: 410, width: 260, height: 260, borderRadius: "50%", background: "#FBF6EE", border: `14px solid ${T.beige}`, boxSizing: "border-box", boxShadow: "0 20px 50px rgba(0,0,0,0.4)", opacity: pop(frame, 0) }}>
        <div style={{ position: "absolute", left: 109, top: 30, width: 14, height: 90, background: T.ink, borderRadius: 7, transformOrigin: "7px 86px", rotate: `${spin}deg` }} />
        <div style={{ position: "absolute", left: 111, top: 66, width: 10, height: 56, background: T.red, borderRadius: 5, transformOrigin: "5px 52px", rotate: `${spin / 12}deg` }} />
        <div style={{ position: "absolute", left: 104, top: 104, width: 24, height: 24, borderRadius: "50%", background: T.ink }} />
      </div>
      <div style={{ position: "absolute", top: 400, left: 700, fontSize: 90, opacity: frame >= 22 && frame < 52 ? 1 : 0 }}>⏪</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={xs[0]} y1={y} x2={xs[4]} y2={y} stroke="rgba(255,255,255,0.35)" strokeWidth={12} strokeLinecap="round" />
        {xs.map((x, i) => {
          const isBroken = i === 4;
          const isGood = i === 2 && arrived;
          const fill = isBroken ? T.red : isGood ? T.green : T.beige;
          return <circle key={i} cx={x} cy={y} r={isGood ? 50 : 36} fill={fill} stroke="#1F0A10" strokeWidth={8} opacity={pop(frame, i * 3)} />;
        })}
        <circle cx={head} cy={y} r={66} fill="none" stroke={T.sand} strokeWidth={10} opacity={frame > 8 ? 1 : 0} />
      </svg>
      <div style={{ position: "absolute", top: y + 90, left: xs[4] - 290, width: 380, textAlign: "right", opacity: pop(frame, 10) }}>
        <Pill bg={T.red} size={40}>
          💥 Se rompió
        </Pill>
      </div>
      <div style={{ position: "absolute", top: y - 190, left: xs[2] - 260, width: 520, textAlign: "center" }}>
        <Pill bg={T.green} color="#052E16" size={42} p={pop(frame, 50)}>
          ✅ La que funcionaba
        </Pill>
      </div>
      <Centered top={1080}>
        <Pill bg="rgba(255,255,255,0.12)" size={52} p={pop(frame, 26)}>
          ⏪ Volvemos atrás
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

// GitHub 1: the cloud where the history lives; the team syncs from anywhere.
const CloudSync: React.FC = () => {
  const frame = useCurrentFrame();
  const team = [
    { x: 70, tag: "🏠 Casa", shirt: T.beige, skin: "#E7B58C", hair: "#2A1B12" },
    { x: 400, tag: "🏢 Oficina", shirt: T.rose, skin: "#C98B5E", hair: "#1E140D" },
    { x: 730, tag: "☕ Café", shirt: T.green, skin: "#8D5A3B", hair: "#111111" },
  ];
  const cloudBottom = { x: 540, y: 690 };
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 330, left: 270, opacity: pop(frame, 0), scale: String(0.6 + 0.4 * pop(frame, 0)) }}>
        <Cloud width={540} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {team.map((m, i) => {
          const from = { x: m.x + 140, y: 960 };
          const draw = interpolate(frame, [8 + i * 4, 24 + i * 4], [0, 1], clamp);
          return (
            <g key={i}>
              <line x1={from.x} y1={from.y} x2={from.x + (cloudBottom.x - from.x) * draw} y2={from.y + (cloudBottom.y - from.y) * draw} stroke="rgba(255,255,255,0.35)" strokeWidth={6} strokeDasharray="14 12" />
              {draw >= 1 &&
                [0, 1].map((k) => {
                  const t = ((frame + k * 22 + i * 9) % 44) / 44;
                  const up = (k + i) % 2 === 0;
                  const u = up ? t : 1 - t;
                  return <circle key={k} cx={from.x + (cloudBottom.x - from.x) * u} cy={from.y + (cloudBottom.y - from.y) * u} r={16} fill={up ? T.beige : T.green} />;
                })}
            </g>
          );
        })}
      </svg>
      {team.map((m, i) => (
        <div key={m.tag} style={{ position: "absolute", left: m.x, top: 960, width: 280, display: "flex", flexDirection: "column", alignItems: "center", opacity: pop(frame, 4 + i * 4) }}>
          <div style={{ background: "#FBF6EE", color: T.ink, fontWeight: 900, fontSize: 36, padding: "8px 20px", borderRadius: 999, marginBottom: 8 }}>{m.tag}</div>
          <Person size={180} mood="happy" shirt={m.shirt} skin={m.skin} hair={m.hair} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// GitHub 2: the shared project page (generic, not GitHub's real UI).
const RepoWindow: React.FC = () => {
  const frame = useCurrentFrame();
  const files = [
    { i: "📁", n: "pantallas", m: "Nuevo menú", t: "hace 2 h" },
    { i: "📁", n: "pagos", m: "Botón de pago", t: "hace 5 h" },
    { i: "📄", n: "inicio.js", m: "Inicio de sesión", t: "ayer" },
    { i: "📄", n: "LEEME.md", m: "Instrucciones", t: "hace 3 días" },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 360, left: 70, width: 940, background: "#FBF6EE", borderRadius: 34, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", translate: `0px ${slide(frame, 0, 14) * 600}px` }}>
        <div style={{ background: "#EADFCF", padding: "18px 26px", display: "flex", alignItems: "center", gap: 12 }}>
          {[T.red, T.sand, T.green].map((c) => (
            <div key={c} style={{ width: 22, height: 22, borderRadius: "50%", background: c }} />
          ))}
          <div style={{ marginLeft: 16, background: "#FBF6EE", borderRadius: 999, padding: "6px 24px", fontSize: 30, color: "#475569", fontWeight: 700 }}>☁️ GitHub · tanosoft / app-clientes</div>
        </div>
        <div style={{ padding: "26px 34px", display: "flex", gap: 18, borderBottom: "3px solid #EADFCF" }}>
          {["👥 4 personas", "🌿 3 ramas", "🕓 128 cambios"].map((s, i) => (
            <div key={s} style={{ background: "#F3EADC", borderRadius: 16, padding: "10px 18px", fontSize: 32, fontWeight: 800, color: T.ink, opacity: pop(frame, 10 + i * 5) }}>
              {s}
            </div>
          ))}
        </div>
        {files.map((f, i) => (
          <div key={f.n} style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 34px", borderBottom: "2px solid #F3EADC", fontSize: 36, opacity: pop(frame, 20 + i * 5) }}>
            <span style={{ fontSize: 44 }}>{f.i}</span>
            <span style={{ fontWeight: 900, color: T.ink, width: 250 }}>{f.n}</span>
            <span style={{ flex: 1, color: "#64748B", fontWeight: 600 }}>{f.m}</span>
            <span style={{ color: "#B8A48C", fontSize: 30 }}>{f.t}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 1140, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        {["👩🏻‍💻", "👨🏽‍💻", "👩🏾‍💻", "🧑🏻‍💻"].map((a, i) => (
          <div key={i} style={{ width: 130, height: 130, marginLeft: i ? -26 : 0, borderRadius: "50%", background: [T.beige, T.wine, T.green, T.rose][i], border: "8px solid #1F0A10", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 76, opacity: pop(frame, 34 + i * 4), scale: String(0.4 + 0.6 * pop(frame, 34 + i * 4)) }}>
            {a}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Difference 1: Git ≠ GitHub, side by side.
const Comparison: React.FC = () => {
  const frame = useCurrentFrame();
  const card = (side: "l" | "r") => {
    const git = side === "l";
    return (
      <div
        style={{
          position: "absolute",
          top: 380,
          [git ? "left" : "right"]: 40,
          width: 470,
          height: 700,
          background: "#FBF6EE",
          borderRadius: 40,
          borderTop: `20px solid ${git ? T.beige : T.wine}`,
          boxSizing: "border-box",
          padding: "34px 26px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          fontFamily: sans,
          boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
          translate: `${(git ? -1 : 1) * slide(frame, git ? 0 : 6, 14) * 700}px 0px`,
          rotate: `${git ? -2 : 2}deg`,
        }}
      >
        <div style={{ fontSize: 150, lineHeight: 1 }}>{git ? "💻" : "☁️"}</div>
        <div style={{ fontSize: 96, fontWeight: 900, color: T.ink, marginTop: 10 }}>{git ? "Git" : "GitHub"}</div>
        <div style={{ marginTop: 10, background: git ? T.beige : T.wine, color: git ? T.ink : "#FFFFFF", fontWeight: 900, fontSize: 38, padding: "8px 24px", borderRadius: 999 }}>
          {git ? "La herramienta" : "El lugar"}
        </div>
        <div style={{ marginTop: 30, fontSize: 44, fontWeight: 800, color: "#334155", lineHeight: 1.2, opacity: pop(frame, git ? 16 : 24) }}>
          {git ? "Guarda la historia en tu computador" : "La comparte en internet"}
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      {card("l")}
      {card("r")}
      <div style={{ position: "absolute", top: 640, left: 455, width: 170, height: 170, borderRadius: "50%", background: T.sand, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 120, color: T.ink, boxShadow: "0 0 50px rgba(205,178,138,0.6)", opacity: pop(frame, 12), scale: String(interpolate(frame, [12, 20], [2.5, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5) })) }}>
        ≠
      </div>
    </AbsoluteFill>
  );
};

// Difference 2: "git push" sends the history from the computer to the cloud.
const PushScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cmd = "$ git push";
  const typed = cmd.slice(0, Math.floor(interpolate(frame, [2, 16], [0, cmd.length], clamp)));
  const t = interpolate(frame, [18, 38], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const from = { x: 300, y: 980 };
  const to = { x: 800, y: 560 };
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 860, left: 60 }}>
        <Laptop width={520}>
          <div style={{ padding: 26, fontFamily: mono, fontSize: 46, fontWeight: 700, color: T.green }}>
            {typed}
            <span style={{ opacity: frame % 16 < 8 ? 1 : 0 }}>▌</span>
          </div>
        </Laptop>
        <div style={{ textAlign: "center", marginTop: 14, fontWeight: 900, fontSize: 44, color: "#FFFFFF" }}>💻 Tu computador</div>
      </div>
      <div style={{ position: "absolute", top: 360, right: 50 }}>
        <Cloud width={440} check={pop(frame, 40)} />
        <div style={{ textAlign: "center", marginTop: 6, fontWeight: 900, fontSize: 44, color: "#FFFFFF" }}>🌎 Internet</div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${from.x} ${from.y} Q 380 520 ${to.x} ${to.y}`} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={6} strokeDasharray="14 12" />
      </svg>
      <div
        style={{
          position: "absolute",
          // quadratic bezier position
          left: (1 - t) * (1 - t) * from.x + 2 * (1 - t) * t * 380 + t * t * to.x - 60,
          top: (1 - t) * (1 - t) * from.y + 2 * (1 - t) * t * 520 + t * t * to.y - 60,
          fontSize: 110,
          opacity: frame >= 18 && frame < 40 ? 1 : 0,
          rotate: `${t * 360}deg`,
        }}
      >
        📦
      </div>
    </AbsoluteFill>
  );
};

// TanoSoft 1: everyone on their own branch, then merged back.
const Branches: React.FC = () => {
  const frame = useCurrentFrame();
  const top = 400;
  const mainY = 500;
  const branches = [
    { x0: 90, x1: 520, yb: 330, c: T.beige, who: "👩🏻‍💻", name: "Ana · inicio", at: 4 },
    { x0: 290, x1: 800, yb: 720, c: T.rose, who: "👨🏽‍💻", name: "Leo · pagos", at: 10 },
    { x0: 580, x1: 1000, yb: 210, c: T.green, who: "👩🏾‍💻", name: "Sara · menú", at: 16 },
  ];
  const path = (b: (typeof branches)[number]) =>
    `M ${b.x0} ${mainY} C ${b.x0 + 70} ${mainY}, ${b.x0 + 70} ${b.yb}, ${b.x0 + 140} ${b.yb} L ${b.x1 - 140} ${b.yb} C ${b.x1 - 70} ${b.yb}, ${b.x1 - 70} ${mainY}, ${b.x1} ${mainY}`;
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Centered top={320}>
        <Pill bg={T.green} color="#052E16" size={50} p={pop(frame, 0)}>
          🌿 Cada quien en su rama
        </Pill>
      </Centered>
      <svg width={1080} height={900} style={{ position: "absolute", top, left: 0, overflow: "visible" }}>
        <line x1={40} y1={mainY} x2={interpolate(frame, [0, 14], [40, 1040], clamp)} y2={mainY} stroke="#FFFFFF" strokeWidth={18} strokeLinecap="round" />
        {branches.map((b) => {
          const p = interpolate(frame, [b.at, b.at + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
          return (
            <g key={b.name}>
              <path d={path(b)} pathLength={1} fill="none" stroke={b.c} strokeWidth={16} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - p} />
              <circle cx={b.x0} cy={mainY} r={20} fill={b.c} opacity={p > 0 ? 1 : 0} />
              <circle cx={b.x1} cy={mainY} r={26} fill={b.c} stroke="#FFFFFF" strokeWidth={6} opacity={p >= 1 ? 1 : 0} />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", top: top + mainY + 30, left: 40, fontFamily: mono, fontWeight: 700, fontSize: 34, color: "rgba(255,255,255,0.75)", opacity: pop(frame, 6) }}>principal</div>
      {branches.map((b) => {
        const p = pop(frame, b.at + 12);
        const cx = (b.x0 + b.x1) / 2;
        const up = b.yb < mainY;
        return (
          <React.Fragment key={b.name}>
            <div style={{ position: "absolute", left: cx - 150, top: top + b.yb + (up ? -150 : 30), width: 300, display: "flex", flexDirection: "column", alignItems: "center", opacity: p, scale: String(0.4 + 0.6 * p) }}>
              {up ? null : <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF", background: "rgba(31,10,16,0.8)", padding: "4px 16px", borderRadius: 999, marginBottom: 6 }}>{b.name}</div>}
              <div style={{ width: 96, height: 96, borderRadius: "50%", background: b.c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 60, border: "6px solid #1F0A10" }}>{b.who}</div>
              {up ? <div style={{ fontSize: 34, fontWeight: 900, color: "#FFFFFF", background: "rgba(31,10,16,0.8)", padding: "4px 16px", borderRadius: 999, marginTop: 6 }}>{b.name}</div> : null}
            </div>
            <div style={{ position: "absolute", left: b.x1 - 32, top: top + mainY - 100, fontSize: 60, opacity: pop(frame, b.at + 42) }}>✅</div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// TanoSoft 2: a teammate reviews the change before it is merged.
const ReviewCard: React.FC = () => {
  const frame = useCurrentFrame();
  const lines: { s: " " | "+" | "-"; t: string }[] = [
    { s: " ", t: "function pagar(carrito) {" },
    { s: "-", t: "  cobrar(total)" },
    { s: "+", t: "  if (!validar(tarjeta)) return" },
    { s: "+", t: "  cobrar(total)" },
    { s: " ", t: "}" },
  ];
  const stamp = interpolate(frame, [40, 48], [2.6, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5) });
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 340, left: 60, width: 960, background: "#FBF6EE", borderRadius: 34, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", translate: `${slide(frame, 0, 12) * -1000}px 0px` }}>
        <div style={{ padding: "24px 32px", fontSize: 46, fontWeight: 900, color: T.ink, borderBottom: "3px solid #EADFCF" }}>🔎 Revisión antes de unir</div>
        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              fontFamily: mono,
              fontSize: 38,
              fontWeight: 700,
              padding: "14px 32px",
              whiteSpace: "pre",
              background: l.s === "+" ? "#DCFCE7" : l.s === "-" ? "#FEE2E2" : "#FFFFFF",
              color: l.s === "+" ? "#166534" : l.s === "-" ? "#991B1B" : "#334155",
              opacity: pop(frame, 6 + i * 4),
            }}
          >
            {l.s} {l.t}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 830, right: 90, rotate: "-10deg", opacity: frame >= 40 ? 1 : 0, scale: String(stamp), border: `10px solid ${T.green}`, color: T.green, background: "rgba(31,10,16,0.9)", fontWeight: 900, fontSize: 64, padding: "10px 30px", borderRadius: 20, letterSpacing: 2 }}>
        APROBADO ✅
      </div>
      <div style={{ position: "absolute", top: 1060, left: 110, background: "#FBF6EE", color: T.ink, fontWeight: 900, fontSize: 48, padding: "18px 32px", borderRadius: "40px 40px 6px 40px", boxShadow: "0 16px 34px rgba(0,0,0,0.35)", opacity: pop(frame, 26), scale: String(0.4 + 0.6 * pop(frame, 26)) }}>
        ¡Se ve bien! 👍
      </div>
      <div style={{ position: "absolute", top: 1000, right: 70 }}>
        <Person size={210} mood="happy" shirt={T.wine} skin="#C98B5E" hair="#1E140D" />
      </div>
    </AbsoluteFill>
  );
};

// Benefit 1: the app arrives, the bugs go away.
const Delivery: React.FC = () => {
  const frame = useCurrentFrame();
  const bugs = [
    { x: 250, y: 520 },
    { x: 780, y: 600 },
    { x: 230, y: 860 },
    { x: 800, y: 930 },
    { x: 300, y: 1130 },
    { x: 760, y: 1180 },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Centered top={330}>
        <Pill bg={T.green} color="#052E16" p={pop(frame, 30)}>
          ✅ Menos errores
        </Pill>
      </Centered>
      <div style={{ position: "absolute", top: 450, left: 340, width: 400, height: 760, borderRadius: 60, background: "#1A0D12", padding: 18, boxSizing: "border-box", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", translate: `0px ${slide(frame, 0, 14) * 900}px` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 44, background: "#FBF6EE", overflow: "hidden", position: "relative" }}>
          <div style={{ background: `linear-gradient(90deg, ${T.beige}, ${T.wine})`, padding: "40px 26px 22px", color: "#FFFFFF", fontWeight: 900, fontSize: 40 }}>Tu app</div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ margin: "22px 22px 0", height: 76, borderRadius: 18, background: "#EADFCF", display: "flex", alignItems: "center", gap: 14, padding: "0 16px", opacity: pop(frame, 6 + i * 3) }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: [T.beige, T.wine, T.green, T.rose][i] }} />
              <div style={{ width: 160 - i * 20, height: 16, borderRadius: 8, background: "#B8A48C" }} />
            </div>
          ))}
          <div style={{ position: "absolute", bottom: 40, left: 0, right: 0, textAlign: "center", fontSize: 120, opacity: pop(frame, 40), scale: String(0.4 + 0.6 * pop(frame, 40)) }}>✅</div>
        </div>
      </div>
      {bugs.map((b, i) => {
        const gone = 10 + i * 5;
        const p = interpolate(frame, [gone, gone + 6], [1, 0], clamp);
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: b.x - 50, top: b.y - 50 + Math.sin(frame / 3 + i) * 8, fontSize: 90, opacity: p, scale: String(p) }}>🐛</div>
            <div style={{ position: "absolute", left: b.x - 50, top: b.y - 50, fontSize: 90, opacity: frame >= gone && frame < gone + 10 ? 1 : 0 }}>💨</div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// Benefit 2: when something fails, the history shows exactly which change did it.
const BugFind: React.FC = () => {
  const frame = useCurrentFrame();
  const rows = [
    { h: "e09a77", m: "Ajustó colores" },
    { h: "c41d9e", m: "Cambió los pagos" },
    { h: "7be210", m: "Nuevo menú" },
    { h: "a3f9c1", m: "Inicio de sesión" },
  ];
  const culprit = 1;
  const rowTop = (i: number) => 470 + i * 150;
  const lensY = interpolate(frame, [4, 18, 26], [rowTop(3), rowTop(2), rowTop(culprit)], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const found = frame >= 26;
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 440, left: 70, width: 940, height: 640, background: "#1A0D12", borderRadius: 30, border: "3px solid #334155", boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }} />
      {rows.map((r, i) => {
        const bad = found && i === culprit;
        return (
          <div key={r.h} style={{ position: "absolute", top: rowTop(i), left: 100, width: 880, height: 120, borderRadius: 20, display: "flex", alignItems: "center", gap: 26, padding: "0 28px", boxSizing: "border-box", background: bad ? "rgba(239,68,68,0.25)" : "rgba(255,255,255,0.05)", border: bad ? `5px solid ${T.red}` : "5px solid transparent", opacity: pop(frame, i * 2) }}>
            <span style={{ fontFamily: mono, fontSize: 38, fontWeight: 700, color: T.sand }}>{r.h}</span>
            <span style={{ fontSize: 44, fontWeight: 800, color: "#FFFFFF" }}>{r.m}</span>
          </div>
        );
      })}
      <div style={{ position: "absolute", top: lensY - 40, left: 820, fontSize: 150, rotate: "-15deg" }}>🔍</div>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Pill bg={T.red} size={46} rotate={-3} p={pop(frame, 28)}>
          ⚠️ Este cambio causó la falla
        </Pill>
      </div>
      <Centered top={1120}>
        <Pill bg={T.green} color="#052E16" size={50} p={pop(frame, 44)}>
          🔧 Arreglado rápido
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

const scene = (C: React.FC, weight = 1): Shot => ({ kind: "scene", C, weight });

export const TanoGitGitHub = makeMarathonVideo({
  voice,
  voiceFolder: "tanosoft",
  label: "Git y GitHub",
  rate: 1.2,
  brand: TANO_BRAND,
  steps: [
    { name: "Gancho", shots: [scene(CodeDisaster, 1.3), scene(Rewind)] },
    { name: "Git", shots: [scene(CommitTimeline), scene(TimeTravel)] },
    { name: "GitHub", shots: [scene(CloudSync, 1.2), scene(RepoWindow)] },
    { name: "Diferencia", shots: [scene(Comparison, 1.4), scene(PushScene)] },
    { name: "TanoSoft", shots: [scene(Branches, 1.3), scene(ReviewCard)] },
    { name: "Beneficio", shots: [scene(Delivery), scene(BugFind)] },
    { name: "Cierre" },
  ],
});
