// TanoSoft · "¿Cuántos vinieron el domingo?" — the church attendance app TanoSoft built (2026-12-08).
// STYLE A (muñequitos 3D): the pastor and Andrés, the secretary, act the story (the attendance notebook is
// lost and the numbers are needed today); the app appears on a phone and a laptop. The app screens are
// RECREATIONS in the app's own look (navy + blue, white cards) filled with DEMO data: no real member, name
// or number of the church is shown. Three things the app does; the surprise is the 3rd (the charts).
// Effects: vertigo, comment bubble, depth scatter, zoom-through, phone mockup, UI world, sticky text,
// before + after, pull-back reveal. Gift: checklist of 6 things to write down after each service.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { BeforeAfter, CommentBubble, DepthScatter, FovRig, Label3D, vertigo } from "../../efectos/efectos";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-asistencia.json";
import { clamp, pop, T, TanoMark } from "../gitgithub";
import { Desk } from "../html/casa";
import { Confetti, lerp3, orbit, ramp, Toy, V3 } from "../led/kit3d";
import { GiftOpen } from "./apis";
import { Sky, World } from "./escenarios";
import { Proximo } from "./funcionesVida";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const GOLD = "#F3CF6A";
// The app's own palette (villanueva.onrender.com login screen): deep navy, bright blue, white cards.
const NAVY = "#0B1533";
const BLUE = "#2563EB";
const SLATE = "#0F172A";
const MUTED = "#64748B";
const KIDS = "#F59E0B";
const TEENS = "#10B981";
const ADULTS = "#2563EB";
const VISITS = "#EC4899";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const ease = Easing.bezier(0.6, 0, 0.3, 1);

// ---------- Characters ----------
const PASTOR = { shirt: "#F4F4F2", tie: "#1E3A8A", hair: "#2A1B12", skin: "#C98B5E" } as const;
const ANDRES = { shirt: "#2F7D6D", hair: "#1B1B1F", skin: "#E7B58C", glasses: true } as const;

// ---------- 3D props ----------
const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);
const Phone3D: React.FC<{ position?: V3; rotation?: V3; scale?: number; screen?: string; glow?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, screen = NAVY, glow = 0.6 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh>
      <boxGeometry args={[0.17, 0.33, 0.025]} />
      <M c="#15161A" r={0.3} />
    </mesh>
    <mesh position={[0, 0, 0.0135]}>
      <planeGeometry args={[0.15, 0.3]} />
      <meshStandardMaterial color={screen} emissive={screen} emissiveIntensity={glow} />
    </mesh>
  </group>
);
// A phone held at the ear, placed next to a Toy's head (toys have no elbows, so it floats by the cheek).
const EarPhone: React.FC<{ side?: 1 | -1 }> = ({ side = 1 }) => <Phone3D position={[0.47 * side, 1.42, 0.12]} rotation={[0, 0.5 * side, 0.15 * side]} scale={1.05} screen="#1F2937" glow={0.2} />;

const Notebook3D: React.FC<{ position?: V3; rotation?: V3; scale?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[0, 0.02, 0]}>
      <boxGeometry args={[0.52, 0.04, 0.38]} />
      <M c="#F7F3E8" />
    </mesh>
    <mesh position={[0, 0.045, 0]}>
      <boxGeometry args={[0.54, 0.012, 0.4]} />
      <M c="#B23A48" r={0.5} />
    </mesh>
    {[-0.15, -0.05, 0.05, 0.15].map((z) => (
      <mesh key={z} position={[-0.27, 0.03, z]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.025, 0.006, 6, 12]} />
        <M c="#C9CED3" m={0.8} r={0.3} />
      </mesh>
    ))}
  </group>
);

// A plain table: the casa Desk always carries a monitor, which would hide the laptop and the notebook.
const Table: React.FC<{ position?: V3; children?: React.ReactNode }> = ({ position = [0, 0, 0], children }) => (
  <group position={position}>
    <mesh position={[0, 0.72, 0]}>
      <boxGeometry args={[1.6, 0.06, 0.8]} />
      <M c="#8A5A3A" />
    </mesh>
    {[
      [-0.72, -0.32],
      [0.72, -0.32],
      [-0.72, 0.32],
      [0.72, 0.32],
    ].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.36, z]}>
        <boxGeometry args={[0.06, 0.72, 0.06]} />
        <M c="#5A3A2A" />
      </mesh>
    ))}
    {children}
  </group>
);

// A small church: white nave, wine gable roof, bell tower with a cross.
const Church3D: React.FC<{ position?: V3; scale?: number }> = ({ position = [0, 0, 0], scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 1.1, 0]}>
      <boxGeometry args={[3, 2.2, 4.2]} />
      <M c="#F4F1EA" />
    </mesh>
    {[-1, 1].map((s) => (
      <mesh key={s} position={[0.78 * s, 2.62, 0]} rotation={[0, 0, -0.62 * s]}>
        <boxGeometry args={[1.95, 0.12, 4.5]} />
        <M c={T.wine} />
      </mesh>
    ))}
    <mesh position={[0, 2.2, 2.11]}>
      <boxGeometry args={[2.98, 0.02, 0.02]} />
      <M c="#E9D8BE" />
    </mesh>
    <mesh position={[0, 2.0, 2.4]}>
      <boxGeometry args={[1.1, 4.0, 1.1]} />
      <M c="#EDE7DB" />
    </mesh>
    <mesh position={[0, 4.35, 2.4]} rotation={[0, Math.PI / 4, 0]}>
      <coneGeometry args={[0.85, 0.9, 4]} />
      <M c={T.wine} />
    </mesh>
    <mesh position={[0, 5.15, 2.4]}>
      <boxGeometry args={[0.1, 0.75, 0.1]} />
      <M c="#E8C48A" m={0.6} r={0.3} />
    </mesh>
    <mesh position={[0, 5.28, 2.4]}>
      <boxGeometry args={[0.42, 0.1, 0.1]} />
      <M c="#E8C48A" m={0.6} r={0.3} />
    </mesh>
    <mesh position={[0, 0.65, 2.96]}>
      <boxGeometry args={[0.7, 1.3, 0.05]} />
      <M c="#7A4A2A" />
    </mesh>
    {[-0.9, 0.9].map((x) => (
      <mesh key={x} position={[x, 1.35, 2.11]}>
        <boxGeometry args={[0.4, 0.7, 0.03]} />
        <meshStandardMaterial color="#9CC8F0" emissive="#6FA8E0" emissiveIntensity={0.3} />
      </mesh>
    ))}
  </group>
);
const Tree: React.FC<{ position: V3; s?: number }> = ({ position, s = 1 }) => (
  <group position={position} scale={s}>
    <mesh position={[0, 0.5, 0]}>
      <cylinderGeometry args={[0.09, 0.12, 1, 8]} />
      <M c="#6B4A2A" />
    </mesh>
    <mesh position={[0, 1.35, 0]}>
      <sphereGeometry args={[0.62, 14, 10]} />
      <M c="#3F9D5A" />
    </mesh>
  </group>
);
// A paper cut-out style sheet for the scatter effect (2D).
const Sheet: React.FC<{ lines?: number; c?: string }> = ({ lines = 5, c = "#FFFFFF" }) => (
  <div style={{ width: "0.8em", height: "1em", background: c, borderRadius: "0.04em", boxShadow: "0 0.05em 0.12em rgba(0,0,0,0.3)", padding: "0.1em 0.08em", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "0.08em" }}>
    {Array.from({ length: lines }, (_, i) => (
      <div key={i} style={{ height: "0.03em", background: "#9DB4CF", width: `${70 + ((i * 37) % 30)}%` }} />
    ))}
  </div>
);

// ---------- The app, recreated with demo data ----------
const DemoTag: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div style={{ position: "absolute", bottom: 18, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 600, fontSize: 20, color: dark ? "rgba(255,255,255,0.55)" : "#94A3B8" }}>datos de demostración</div>
);
// Phone frame for the app (the effects kit's PhoneMockup is WhatsApp-green, so the app gets its own).
const AppPhone: React.FC<{ x?: number; y?: number; scale?: number; tilt?: number; rot?: number; children: React.ReactNode }> = ({ x = 540, y = 960, scale = 1, tilt = 0, rot = 0, children }) => (
  <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(scale), transform: `perspective(1800px) rotateY(${tilt}deg) rotateZ(${rot}deg)`, width: 600, height: 1200, borderRadius: 78, background: "#0E0F12", padding: 20, boxShadow: "0 60px 120px rgba(0,0,0,0.55), inset 0 0 0 4px #2A2B30" }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 60, overflow: "hidden", background: "#F1F5F9" }}>
      {children}
      <div style={{ position: "absolute", top: 16, left: "50%", translate: "-50% 0", width: 150, height: 32, borderRadius: 16, background: "#0E0F12" }} />
    </div>
  </div>
);
const AppBar: React.FC<{ title: string; sub?: string }> = ({ title, sub }) => (
  <div style={{ background: NAVY, padding: "78px 34px 26px", display: "flex", alignItems: "center", gap: 18 }}>
    <div style={{ width: 64, height: 64, borderRadius: 16, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 19, color: "#FFFFFF" }}>IPUC</div>
    <div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: "#FFFFFF" }}>{title}</div>
      {sub ? <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 24, color: "#93A4C8" }}>{sub}</div> : null}
    </div>
  </div>
);
const LoginScreen: React.FC = () => (
  <AbsoluteFill style={{ background: NAVY, alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 470, background: "#FFFFFF", borderRadius: 26, padding: "40px 34px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ width: 78, height: 78, borderRadius: 18, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 22, color: "#FFFFFF" }}>IPUC</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 36, color: SLATE }}>Sistema de Asistencia</div>
      <div style={{ fontFamily: sans, fontWeight: 500, fontSize: 21, color: MUTED }}>Acceso para secretarios autorizados</div>
      {["Correo electrónico", "Contraseña"].map((l) => (
        <div key={l} style={{ alignSelf: "stretch", marginTop: 8 }}>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 21, color: SLATE, marginBottom: 8 }}>{l}</div>
          <div style={{ height: 54, borderRadius: 12, border: "2px solid #E2E8F0", background: "#F8FAFC" }} />
        </div>
      ))}
      <div style={{ alignSelf: "stretch", marginTop: 14, height: 60, borderRadius: 12, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 26, color: "#FFFFFF" }}>Entrar</div>
    </div>
  </AbsoluteFill>
);

const GROUPS = [
  { name: "Niños", n: 18, c: KIDS },
  { name: "Adolescentes", n: 12, c: TEENS },
  { name: "Hermanos", n: 64, c: ADULTS },
  { name: "Visitas", n: 7, c: VISITS },
];
// Registering one service: the four counters fill in one by one, then "Guardar" is tapped.
const RegistroScreen: React.FC<{ at?: number; every?: number; saveAt?: number }> = ({ at = 6, every = 16, saveAt = 80 }) => {
  const f = useCurrentFrame();
  const total = GROUPS.reduce((a, g, i) => a + Math.round(g.n * interpolate(f, [at + i * every, at + i * every + 12], [0, 1], clamp)), 0);
  const tap = interpolate(f, [saveAt - 4, saveAt, saveAt + 6], [1, 0.94, 1], clamp);
  return (
    <AbsoluteFill>
      <AppBar title="Registrar asistencia" sub="Culto dominical · domingo" />
      <div style={{ padding: "26px 30px", display: "flex", flexDirection: "column", gap: 16 }}>
        {GROUPS.map((g, i) => {
          const a = at + i * every;
          const v = Math.round(g.n * interpolate(f, [a, a + 12], [0, 1], clamp));
          const active = f >= a && f < a + every;
          return (
            <div key={g.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FFFFFF", borderRadius: 20, padding: "22px 26px", border: `3px solid ${active ? g.c : "#E2E8F0"}`, boxShadow: active ? `0 10px 30px ${g.c}44` : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 22, height: 22, borderRadius: 11, background: g.c }} />
                <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: SLATE }}>{g.name}</div>
              </div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: SLATE, minWidth: 90, textAlign: "right" }}>{v}</div>
            </div>
          );
        })}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "8px 10px", fontFamily: sans, fontWeight: 800, fontSize: 30, color: MUTED }}>
          <span>Total</span>
          <span style={{ color: SLATE }}>{total}</span>
        </div>
        <div style={{ height: 82, borderRadius: 18, background: f >= saveAt ? "#16A34A" : BLUE, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 34, color: "#FFFFFF", scale: String(tap) }}>
          {f >= saveAt ? "Guardado ✓" : "Guardar"}
        </div>
      </div>
      {f >= saveAt - 6 && f < saveAt + 10 ? (
        <div style={{ position: "absolute", left: 280, top: 880, width: 90, height: 90, borderRadius: 45, background: "rgba(37,99,235,0.3)", scale: String(interpolate(f, [saveAt - 6, saveAt + 10], [0.4, 1.6], clamp)), opacity: interpolate(f, [saveAt, saveAt + 10], [1, 0], clamp) }} />
      ) : null}
      <DemoTag />
    </AbsoluteFill>
  );
};

const HomeCard: React.FC<{ title: string; value: string; note: string; c: string; children?: React.ReactNode }> = ({ title, value, note, c, children }) => (
  <div style={{ background: "#FFFFFF", borderRadius: 22, padding: "22px 22px", border: "2px solid #E2E8F0", display: "flex", flexDirection: "column", gap: 6, boxShadow: "0 8px 22px rgba(15,23,42,0.08)" }}>
    <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 26, color: c }}>{title}</div>
    <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 46, color: SLATE }}>{value}</div>
    <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 20, color: MUTED }}>{note}</div>
    {children}
  </div>
);
const InicioScreen: React.FC = () => (
  <AbsoluteFill>
    <AppBar title="Inicio" sub="Hola, secretario" />
    <div style={{ padding: "22px 26px", display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ height: 62, borderRadius: 16, background: "#FFFFFF", border: "2px solid #E2E8F0", display: "flex", alignItems: "center", padding: "0 22px", fontFamily: sans, fontWeight: 600, fontSize: 24, color: "#94A3B8" }}>🔍 Buscar…</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <HomeCard title="Asistencia" value="101" note="último domingo" c={BLUE} />
        <HomeCard title="Noticias" value="3" note="publicaciones nuevas" c={VISITS} />
        <HomeCard title="Visitas" value="7" note="este domingo" c={TEENS} />
        <HomeCard title="Mapa" value="5" note="templo y cultos" c={KIDS} />
      </div>
    </div>
    <DemoTag />
  </AbsoluteFill>
);

// Hand-drawn style street map (not real map tiles): blocks, a river and pins.
const PINS = [
  { x: 300, y: 520, temple: true, at: 0 },
  { x: 140, y: 360, at: 14 },
  { x: 450, y: 330, at: 24 },
  { x: 170, y: 760, at: 34 },
  { x: 440, y: 790, at: 44 },
];
const MapaScreen: React.FC<{ at?: number }> = ({ at = 8 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AppBar title="Mapa" sub="Templo y cultos de barrio" />
      <div style={{ position: "absolute", top: 176, left: 0, right: 0, bottom: 0, background: "#EEF2E6", overflow: "hidden" }}>
        <svg width={560} height={990} style={{ position: "absolute", inset: 0 }}>
          <path d="M -20 880 C 140 820 240 900 380 840 S 560 760 600 800" stroke="#9CC8F0" strokeWidth={46} fill="none" />
          {[90, 230, 380, 520].map((x) => (
            <line key={`v${x}`} x1={x} y1={0} x2={x + 30} y2={990} stroke="#FFFFFF" strokeWidth={22} />
          ))}
          {[120, 280, 430, 600, 720].map((y) => (
            <line key={`h${y}`} x1={0} y1={y} x2={560} y2={y - 20} stroke="#FFFFFF" strokeWidth={18} />
          ))}
          {[
            [130, 180, 70, 60],
            [270, 160, 80, 90],
            [410, 470, 70, 80],
            [120, 480, 70, 70],
            [270, 640, 90, 50],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx={8} fill="#D9E3C8" />
          ))}
        </svg>
        {PINS.map((p, i) => {
          const s = interpolate(f, [at + p.at, at + p.at + 8], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 1.6, 0.5, 1) });
          const size = p.temple ? 84 : 58;
          return (
            <div key={i} style={{ position: "absolute", left: p.x, top: p.y, translate: "-50% -100%", scale: String(s), transformOrigin: "50% 100%" }}>
              <div style={{ width: size, height: size, borderRadius: "50% 50% 50% 0", rotate: "-45deg", background: p.temple ? BLUE : KIDS, border: "5px solid #FFFFFF", boxShadow: "0 8px 18px rgba(0,0,0,0.3)" }} />
              {p.temple ? (
                <div style={{ position: "absolute", left: "50%", top: -66, translate: "-50% 0", whiteSpace: "nowrap", background: SLATE, color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 26, padding: "8px 16px", borderRadius: 12, opacity: pop(f, at + 6) }}>Templo</div>
              ) : null}
            </div>
          );
        })}
        {/* the tap that adds a neighbourhood service */}
        {f >= at + 40 && f < at + 56 ? (
          <div style={{ position: "absolute", left: 440, top: 760, width: 70, height: 70, borderRadius: 35, translate: "-50% -50%", border: "5px solid rgba(15,23,42,0.6)", scale: String(interpolate(f, [at + 40, at + 56], [0.6, 1.8], clamp)), opacity: interpolate(f, [at + 44, at + 56], [1, 0], clamp) }} />
        ) : null}
      </div>
      <DemoTag />
    </AbsoluteFill>
  );
};

const PhotoTile: React.FC<{ kind: number }> = ({ kind }) => {
  const scenes = [
    // sunset over the church roof
    <div key="a" style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#F59E0B,#F472B6)" }}>
      <div style={{ position: "absolute", left: "30%", bottom: 0, width: "40%", height: "45%", background: "#F8F5EE" }} />
      <div style={{ position: "absolute", left: "26%", bottom: "44%", width: "48%", height: "18%", background: T.wine, clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
    </div>,
    // chairs in rows
    <div key="b" style={{ position: "absolute", inset: 0, background: "#DBEAFE" }}>
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => <div key={`${r}${c}`} style={{ position: "absolute", left: `${12 + c * 21}%`, top: `${25 + r * 24}%`, width: "14%", height: "15%", borderRadius: 4, background: "#1E3A8A" }} />),
      )}
    </div>,
    // guitar and mic
    <div key="c" style={{ position: "absolute", inset: 0, background: "#1F2937" }}>
      <div style={{ position: "absolute", left: "22%", top: "30%", width: "34%", height: "46%", borderRadius: "50%", background: "#B45309" }} />
      <div style={{ position: "absolute", left: "52%", top: "12%", width: "6%", height: "52%", background: "#78350F", rotate: "30deg" }} />
      <div style={{ position: "absolute", right: "16%", top: "20%", width: "10%", height: "60%", background: "#9CA3AF" }} />
    </div>,
    // food table
    <div key="d" style={{ position: "absolute", inset: 0, background: "#FEF3C7" }}>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: `${12 + i * 28}%`, top: "40%", width: "22%", height: "26%", borderRadius: "50%", background: ["#EF4444", "#22C55E", "#F59E0B"][i] }} />)}
    </div>,
  ];
  return <div style={{ position: "relative", overflow: "hidden", borderRadius: 12, aspectRatio: "1" }}>{scenes[kind]}</div>;
};
const NoticiasScreen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AppBar title="Noticias" sub="Muro de la iglesia" />
      <div style={{ padding: "22px 24px" }}>
        <div style={{ background: "#FFFFFF", borderRadius: 22, padding: 22, border: "2px solid #E2E8F0", opacity: pop(f, 2), translate: `0 ${(1 - pop(f, 2)) * 40}px` }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 58, height: 58, borderRadius: 29, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 16 }}>IPUC</div>
            <div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 26, color: SLATE }}>Secretaría</div>
              <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 19, color: MUTED }}>hace 2 horas</div>
            </div>
          </div>
          <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 26, color: SLATE, margin: "16px 0" }}>Así fue la vigilia de jóvenes. ¡Gracias a todos los que vinieron!</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[0, 1, 2, 3].map((k) => (
              <div key={k} style={{ opacity: pop(f, 8 + k * 5), scale: String(0.85 + 0.15 * pop(f, 8 + k * 5)) }}>
                <PhotoTile kind={k} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <DemoTag />
    </AbsoluteFill>
  );
};

// Attendance of a month, service by service (demo numbers), stacked by group.
const MONTH = [
  { d: "Dom 1", v: [16, 11, 56, 5] },
  { d: "Mié 4", v: [6, 5, 28, 2] },
  { d: "Dom 8", v: [18, 12, 60, 7] },
  { d: "Mié 11", v: [7, 6, 30, 2] },
  { d: "Dom 15", v: [26, 17, 74, 15] },
  { d: "Mié 18", v: [8, 6, 34, 4] },
  { d: "Dom 22", v: [18, 12, 64, 7] },
  { d: "Mié 25", v: [7, 5, 33, 3] },
];
const PEAK = 4;
const BarChart: React.FC<{ at?: number; every?: number; mark?: number; w?: number; h?: number }> = ({ at = 4, every = 5, mark = 60, w = 520, h = 560 }) => {
  const f = useCurrentFrame();
  const max = 140;
  const bw = w / MONTH.length;
  return (
    <div style={{ position: "relative", width: w, height: h + 70 }}>
      {[0, 35, 70, 105, 140].map((g) => (
        <div key={g} style={{ position: "absolute", left: 0, right: 0, bottom: 70 + (g / max) * h, height: 2, background: "#E2E8F0" }}>
          <span style={{ position: "absolute", left: -46, top: -14, fontFamily: sans, fontWeight: 600, fontSize: 18, color: "#94A3B8" }}>{g}</span>
        </div>
      ))}
      {MONTH.map((m, i) => {
        const grow = interpolate(f, [at + i * every, at + i * every + 14], [0, 1], { ...clamp, easing: ease });
        let acc = 0;
        const peak = i === PEAK && f >= mark;
        return (
          <div key={m.d} style={{ position: "absolute", left: i * bw + bw * 0.14, width: bw * 0.72, bottom: 70, height: h }}>
            {m.v.map((v, k) => {
              const hh = (v / max) * h * grow;
              const el = <div key={k} style={{ position: "absolute", left: 0, right: 0, bottom: acc, height: hh, background: [KIDS, TEENS, ADULTS, VISITS][k], borderRadius: k === 3 ? "8px 8px 0 0" : 0, outline: peak ? "4px solid #0F172A" : "none" }} />;
              acc += hh;
              return el;
            })}
            <div style={{ position: "absolute", bottom: -52, left: -10, right: -10, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 18, color: i === PEAK && f >= mark ? SLATE : MUTED }}>{m.d}</div>
          </div>
        );
      })}
    </div>
  );
};
const Legend: React.FC = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", justifyContent: "center" }}>
    {GROUPS.map((g) => (
      <div key={g.name} style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: sans, fontWeight: 700, fontSize: 21, color: SLATE }}>
        <div style={{ width: 18, height: 18, borderRadius: 4, background: g.c }} />
        {g.name}
      </div>
    ))}
  </div>
);
const GraficaScreen: React.FC<{ mark?: number; at?: number }> = ({ mark = 60, at = 4 }) => {
  const f = useCurrentFrame();
  const totals = MONTH.map((m) => m.v.reduce((a, b) => a + b, 0));
  return (
    <AbsoluteFill>
      <AppBar title="Estadísticas" sub="Asistencia del mes" />
      <div style={{ padding: "26px 26px 0 70px" }}>
        <BarChart mark={mark} at={at} w={450} />
      </div>
      <div style={{ marginTop: 10 }}>
        <Legend />
      </div>
      {f >= mark ? (
        <div style={{ position: "absolute", left: 230, top: 210, background: SLATE, color: "#FFFFFF", borderRadius: 16, padding: "12px 20px", fontFamily: sans, fontWeight: 800, fontSize: 26, scale: String(pop(f, mark)), transformOrigin: "50% 100%" }}>
          Día más asistido: {totals[PEAK]}
        </div>
      ) : null}
      <DemoTag />
    </AbsoluteFill>
  );
};

// ---------- 1 · Hook ----------
const Llamada: React.FC = () => {
  const f = useCurrentFrame();
  const { d, fov } = vertigo(f, 2.6, 7.5, 70, 1.9);
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0.2, 1.5, d]} look={[0, 1.35, 0]} fov={fov}>
        <FovRig fov={fov} />
        <Toy position={[0, 0, 0]} {...PASTOR} mood="angry" anim="idle" />
        <EarPhone />
        <Church3D position={[0, 0, -9]} scale={1.2} />
        <Tree position={[-4, 0, -7]} s={1.4} />
        <Tree position={[4.2, 0, -8]} s={1.6} />
      </World>
      <CommentBubble text="¿Cuántos hermanos vinieron el domingo?" user="pastor" y={470} at={4} color="#2563EB" />
    </AbsoluteFill>
  );
};
const Congelado: React.FC = () => {
  const f = useCurrentFrame();
  const push = ramp(f, 0, 40);
  return (
    <AbsoluteFill>
      <World env="arena" cam={lerp3([0.4, 1.6, 3.6], [0.2, 1.5, 2.4], push)} look={[0, 1.3, 0]}>
        <Desk position={[0, 0, -0.55]} screen="#1F2937" />
        <Toy position={[0, 0, 0]} {...ANDRES} mood="shock" anim="idle" />
        <EarPhone />
      </World>
      {["?", "?", "?"].map((q, i) => (
        <div key={i} style={{ position: "absolute", left: 360 + i * 150, top: 440 - i * 40 + Math.sin(f / 6 + i) * 10, ...big(150 - i * 20, GOLD), opacity: pop(f, 6 + i * 6), rotate: `${(i - 1) * 12}deg` }}>
          {q}
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 2 · The problem ----------
const Cuaderno: React.FC = () => {
  const f = useCurrentFrame();
  const slideT = interpolate(f, [14, 30], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const fall = interpolate(f, [30, 46], [0, 1], { ...clamp, easing: (t) => t * t });
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(-0.3 + f * 0.003, 3.1, 2.0, [0.35, 0.7, 0])} look={[0.4, 0.75, 0]}>
        <Table position={[0, 0, 0]}>
          {/* a mug and a pencil so the table reads as a secretary's desk */}
          <mesh position={[-0.5, 0.82, 0.1]}>
            <cylinderGeometry args={[0.07, 0.06, 0.16, 16]} />
            <M c="#F4F4F2" />
          </mesh>
          <mesh position={[-0.15, 0.765, 0.22]} rotation={[0, 0.6, Math.PI / 2]}>
            <cylinderGeometry args={[0.012, 0.012, 0.3, 8]} />
            <M c="#F3CF6A" />
          </mesh>
        </Table>
        <Notebook3D position={[0.1 + slideT * 0.8 + fall * 0.25, 0.75 - fall * 0.73, 0.05]} rotation={[0, 0.2, -fall * 2.4]} scale={1.2} />
        <mesh position={[1.45, 0.6, 0]}>
          <boxGeometry args={[0.45, 1.2, 0.8]} />
          <M c="#6E4A30" />
        </mesh>
      </World>
      {f > 40 ? <Center top={420} style={{ ...big(110), opacity: pop(f, 42) }}>se perdió</Center> : null}
    </AbsoluteFill>
  );
};
const Revuelve: React.FC = () => {
  const f = useCurrentFrame();
  const sheets = [<Sheet key="a" />, <Sheet key="b" lines={4} c="#FFF8E1" />, <Sheet key="c" lines={6} c="#F1F5F9" />];
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.45, 3.4]} look={[0, 1.1, 0]}>
        <Desk position={[0, 0, -0.55]} screen="#1F2937" />
        <Toy position={[0, 0, 0]} {...ANDRES} mood="shock" anim="shake" />
      </World>
      <DepthScatter items={sheets} count={22} seed="papeles" />
      <DepthScatter items={sheets} count={22} seed="papeles" front />
      <Center top={1250} style={{ ...big(64, GOLD), opacity: pop(f, 10) }}>¿dónde está?</Center>
    </AbsoluteFill>
  );
};
const Urgente: React.FC = () => {
  const f = useCurrentFrame();
  const spin = f * 14;
  return (
    <AbsoluteFill>
      <Sky env="atardecer" />
      <div style={{ position: "absolute", left: 540, top: 470, translate: "-50% -50%", width: 300, height: 300, borderRadius: 150, background: "#FFFFFF", border: `12px solid ${INK}` }}>
        <div style={{ position: "absolute", left: 144, top: 40, width: 12, height: 110, background: INK, transformOrigin: "50% 100%", rotate: `${spin}deg`, borderRadius: 6 }} />
        <div style={{ position: "absolute", left: 141, top: 80, width: 18, height: 70, background: T.wine, transformOrigin: "50% 100%", rotate: `${spin / 12}deg`, borderRadius: 9 }} />
      </div>
      <Center top={660} style={{ ...big(78, GOLD), opacity: pop(f, 4) }}>¡para hoy!</Center>
      <div style={{ position: "absolute", left: 140, right: 140, top: 800, display: "flex", flexDirection: "column", gap: 20 }}>
        {GROUPS.map((g, i) => {
          const a = 12 + i * 9;
          return (
            <div key={g.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#FFFFFF", borderRadius: 18, padding: "18px 30px", border: `5px solid ${INK}`, opacity: pop(f, a), translate: `${(1 - pop(f, a)) * -80}px 0` }}>
              <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 48, color: g.c }}>{g.name}</span>
              <span style={{ ...big(64, INK), WebkitTextStroke: "0px" }}>?</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3 · The app exists ----------
const Suspiro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0.3, 1.2, 3.2]} look={[0, 1.4, 0]}>
        <Toy position={[0, 0, 0]} {...ANDRES} mood="sad" anim="shrug" />
        <Phone3D position={[0.3, 0.95, 0.35]} rotation={[-0.6, -0.2, 0]} scale={1.2} screen="#111827" glow={0.05} />
      </World>
      <div style={{ position: "absolute", left: 120, right: 120, top: 330, background: "#FFFFFF", borderRadius: 60, border: `6px solid ${INK}`, padding: "34px 40px", textAlign: "center", opacity: pop(f, 6), scale: String(0.8 + 0.2 * pop(f, 6)) }}>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 54, color: INK, lineHeight: 1.15 }}>Si tan solo existiera una aplicación…</div>
      </div>
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 600 - i * 40, top: 610 + i * 70, width: 50 - i * 18, height: 50 - i * 18, borderRadius: 30, background: "#FFFFFF", border: `5px solid ${INK}`, opacity: pop(f, 2 + i * 2) }} />
      ))}
    </AbsoluteFill>
  );
};
// Zoom-through: the camera flies into the phone and comes out inside the app.
const DentroDelCelular: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 26], [0.55, 4.2], { ...clamp, easing: Easing.in(Easing.cubic) });
  const inside = interpolate(f, [18, 28], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <AppPhone scale={z}>
        <LoginScreen />
      </AppPhone>
      <AbsoluteFill style={{ opacity: inside }}>
        <LoginScreen />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const Laptop3D: React.FC<{ position?: V3; open?: number }> = ({ position = [0, 0, 0], open = 1 }) => (
  <group position={position}>
    <mesh position={[0, 0.02, 0]}>
      <boxGeometry args={[1.2, 0.04, 0.8]} />
      <M c="#C9CED3" m={0.6} r={0.35} />
    </mesh>
    <group position={[0, 0.04, -0.4]} rotation={[-(Math.PI / 2) * (1 - open) + 0.12, 0, 0]}>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.2, 0.8, 0.03]} />
        <M c="#C9CED3" m={0.6} r={0.35} />
      </mesh>
      <mesh position={[0, 0.4, 0.017]}>
        <planeGeometry args={[1.1, 0.7]} />
        <meshStandardMaterial color={NAVY} emissive={NAVY} emissiveIntensity={0.6} />
      </mesh>
      {/* the white login card and its blue button */}
      <mesh position={[0, 0.4, 0.019]}>
        <planeGeometry args={[0.42, 0.5]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0.22, 0.021]}>
        <planeGeometry args={[0.32, 0.06]} />
        <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0.56, 0.021]}>
        <planeGeometry args={[0.08, 0.08]} />
        <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={0.5} />
      </mesh>
    </group>
  </group>
);
const LaHicimos: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 22], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(-0.15 + f * 0.005, 3.6, 2.0, [-0.2, 0.8, 0])} look={[-0.25, 1.0, 0]} ambient={1.2}>
        <Table position={[0.2, 0, 0]}>
          <Laptop3D position={[0, 0.75, 0.05]} open={open} />
        </Table>
        <Toy position={[-0.95, 0, 0.45]} rotY={0.6} {...ANDRES} mood="happy" anim="point" />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", alignItems: "center", gap: 22, opacity: pop(f, 14) }}>
        <TanoMark size={110} />
        <div style={{ ...big(84) }}>la hicimos</div>
      </div>
      <Center top={500} style={{ ...big(84, GOLD), opacity: pop(f, 20) }}>nosotros</Center>
    </AbsoluteFill>
  );
};
const LoMejor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <AppPhone y={1080} scale={0.82} tilt={-14} rot={-4}>
        <div style={{ filter: "blur(14px)", position: "absolute", inset: 0 }}>
          <GraficaScreen mark={9999} at={-200} />
        </div>
      </AppPhone>
      <Center top={300} style={{ ...big(78) }}>lo mejor</Center>
      <Center top={400} style={{ ...big(78, GOLD), opacity: pop(f, 10) }}>viene después</Center>
    </AbsoluteFill>
  );
};

// ---------- 4 · One: write it down ----------
const Registro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <AppPhone y={1000} scale={0.98} tilt={interpolate(f, [0, 30], [-24, -6], { ...clamp, easing: ease })}>
        <RegistroScreen at={10} every={22} saveAt={110} />
      </AppPhone>
    </AbsoluteFill>
  );
};
const Servidor: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [8, 34], [0, 1], { ...clamp, easing: (t) => t * t });
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 1.7, 5.2]} look={[0, 1.2, 0]}>
        {/* the phone falls off the table and is gone… */}
        <mesh position={[-1.3, 0.8, 0]}>
          <boxGeometry args={[1.2, 0.06, 0.8]} />
          <M c="#8A5A3A" />
        </mesh>
        <Phone3D position={[-1.3 + drop * 0.8, 0.86 - drop * 1.4, 0.1]} rotation={[-Math.PI / 2 + drop * 2, 0, drop * 3]} scale={1.6} />
        {/* …but the numbers live on the server */}
        <group position={[1.2, 0, 0]}>
          {[0.35, 0.95, 1.55].map((y, i) => (
            <group key={y}>
              <mesh position={[0, y, 0]}>
                <boxGeometry args={[1.1, 0.5, 0.9]} />
                <M c="#2A2F3A" r={0.4} m={0.3} />
              </mesh>
              {[-0.35, -0.22].map((x) => (
                <mesh key={x} position={[x, y, 0.46]}>
                  <sphereGeometry args={[0.035, 10, 8]} />
                  <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={(f + i * 5) % 20 < 12 ? 2 : 0.2} />
                </mesh>
              ))}
            </group>
          ))}
          <Label3D text="servidor" position={[0, 2.25, 0]} scale={0.38} bg={SLATE} color="#FFFFFF" />
        </group>
      </World>
      <div style={{ position: "absolute", left: 600, top: 560, background: "#16A34A", color: "#FFFFFF", borderRadius: 20, padding: "16px 30px", fontFamily: sans, fontWeight: 800, fontSize: 46, opacity: pop(f, 30), scale: String(0.7 + 0.3 * pop(f, 30)) }}>101 guardados ✓</div>
    </AbsoluteFill>
  );
};

// ---------- 5 · Two: everything at hand ----------
// UI world: the home cards float in depth around Andrés.
const MundoApp: React.FC = () => {
  const f = useCurrentFrame();
  const cards = [
    { t: "Asistencia", v: "101", c: BLUE, x: 210, y: 430, z: 1.15, at: 4 },
    { t: "Noticias", v: "3 nuevas", c: VISITS, x: 820, y: 560, z: 0.95, at: 10 },
    { t: "Mapa", v: "templo y cultos", c: KIDS, x: 250, y: 1120, z: 0.9, at: 16 },
    { t: "Visitas", v: "7", c: TEENS, x: 830, y: 1200, z: 1.05, at: 22 },
  ];
  return (
    <AbsoluteFill>
      <World env="rosa" cam={orbit(0.25 - f * 0.006, 3.6, 1.6, [0, 0, 0])} look={[0, 1.1, 0]}>
        <Toy position={[0, 0, 0]} {...ANDRES} mood="happy" anim="serve" />
        <Phone3D position={[0, 1.0, 0.42]} rotation={[-0.4, 0, 0]} scale={1.3} />
      </World>
      {cards.map((c, i) => {
        const p = pop(f, c.at);
        const drift = Math.sin(f / 18 + i) * 14;
        return (
          <div key={c.t} style={{ position: "absolute", left: c.x + drift * c.z, top: c.y - drift, translate: "-50% -50%", scale: String(c.z * (0.6 + 0.4 * p)), opacity: p, transform: `perspective(1200px) rotateY(${(c.x < 540 ? 18 : -18) + drift / 3}deg)`, width: 380 }}>
            <HomeCard title={c.t} value={c.v} note="" c={c.c} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
const Inicio: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <AppPhone y={980} scale={0.95} tilt={interpolate(f, [0, 40], [16, 4], clamp)}>
        <InicioScreen />
      </AppPhone>
    </AbsoluteFill>
  );
};
const Mapa: React.FC = () => (
  <AbsoluteFill>
    <Sky env="menta" />
    <AppPhone y={990} scale={0.95} tilt={-8}>
      <MapaScreen at={6} />
    </AppPhone>
  </AbsoluteFill>
);
const Noticias: React.FC = () => (
  <AbsoluteFill>
    <Sky env="arena" />
    <AppPhone y={990} scale={0.95} tilt={10}>
      <NoticiasScreen />
    </AppPhone>
  </AbsoluteFill>
);

// ---------- Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const at = 70;
  const on = f > at;
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
        <Toy position={[-0.7, 0, 0]} rotY={0.3} {...PASTOR} mood="happy" anim={on ? "jump" : "idle"} />
        <Toy position={[0.7, 0, 0]} rotY={-0.3} {...ANDRES} mood="happy" anim="wave" phase={6} />
        {on ? <Confetti count={24} area={2.2} top={3.6} /> : null}
      </World>
      <Center top={380} style={{ ...big(70, GOLD) }}>lo que convence</Center>
      <Center top={470} style={{ ...big(70) }}>a cualquier pastor…</Center>
      <div style={{ position: "absolute", left: 540, top: 1250, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 18, background: on ? T.wine : "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 26, padding: "20px 44px", opacity: pop(f, 30), scale: String(interpolate(f, [at - 4, at, at + 6], [1, 0.9, 1], clamp)) }}>
        <TanoMark size={70} />
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: on ? "#FFFFFF" : INK, whiteSpace: "nowrap" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7 · Three: the charts (the surprise) ----------
const Barras: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <AppPhone y={990} scale={0.98} tilt={interpolate(f, [0, 40], [-12, 0], clamp)}>
        <GraficaScreen mark={70} />
      </AppPhone>
      {f >= 74 ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <path d="M 930 330 C 880 420 760 470 690 560" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray={600} strokeDashoffset={interpolate(f, [74, 90], [600, 0], clamp)} />
          <path d="M 930 330 C 880 420 760 470 690 560" stroke={T.wine} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={600} strokeDashoffset={interpolate(f, [74, 90], [600, 0], clamp)} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};
// The month as a line: ups and downs, the peaks circled.
const Picos: React.FC = () => {
  const f = useCurrentFrame();
  const totals = MONTH.map((m) => m.v.reduce((a, b) => a + b, 0));
  const pts = totals.map((t, i) => [110 + i * 122, 1250 - (t / 140) * 620] as const);
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  const draw = interpolate(f, [4, 50], [2200, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <div style={{ position: "absolute", left: 70, top: 300, fontFamily: sans, fontWeight: 800, fontSize: 54, color: SLATE }}>Picos del mes</div>
      <div style={{ position: "absolute", left: 70, top: 370, fontFamily: sans, fontWeight: 600, fontSize: 30, color: MUTED }}>total por culto</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2, 3].map((g) => (
          <line key={g} x1={80} x2={1000} y1={1250 - g * 155} y2={1250 - g * 155} stroke="#E2E8F0" strokeWidth={3} />
        ))}
        <path d={path} stroke={BLUE} strokeWidth={12} fill="none" strokeLinejoin="round" strokeDasharray={2200} strokeDashoffset={draw} />
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={14} fill={i % 2 ? "#FFFFFF" : BLUE} stroke={BLUE} strokeWidth={6} opacity={draw < 2200 - (i + 1) * 260 ? 1 : 0} />
        ))}
        {f > 54 ? <circle cx={pts[PEAK][0]} cy={pts[PEAK][1]} r={interpolate(f, [54, 64], [10, 60], clamp)} fill="none" stroke={T.wine} strokeWidth={9} /> : null}
      </svg>
      {MONTH.map((m, i) => (
        <div key={m.d} style={{ position: "absolute", left: pts[i][0] - 60, width: 120, top: 1280, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 24, color: MUTED }}>{m.d}</div>
      ))}
      <div style={{ position: "absolute", left: pts[PEAK][0] - 170, top: pts[PEAK][1] - 150, width: 340, textAlign: "center", ...big(54, T.wine), WebkitTextStroke: "0px", opacity: pop(f, 60) }}>¡el pico!</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1400, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 32, color: MUTED, opacity: pop(f, 70) }}>los domingos llenan, los miércoles bajan</div>
      <DemoTag />
    </AbsoluteFill>
  );
};
// Before + after: the notebook sums vs the chart.
const SumasCuaderno: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ["18 + 12 + 64 + 7 =", "16 + 11 + 56 + 5 =", "26 + 17 + 74 + 1?", "6 + 5 + 28 + 2 ="];
  return (
    <AbsoluteFill style={{ background: "#FBF6E6", backgroundImage: "repeating-linear-gradient(#FBF6E6 0 78px, #BFD2EA 78px 81px)" }}>
      <div style={{ position: "absolute", left: 120, top: 0, bottom: 0, width: 4, background: "#E8A0A0" }} />
      {rows.map((r, i) => (
        <div key={r} style={{ position: "absolute", left: 160, top: 470 + i * 160, fontFamily: "'Comic Sans MS', 'Segoe Print', cursive", fontSize: 62, color: "#2B4A8A", rotate: `${(i % 2 ? 1 : -1) * 1.5}deg` }}>
          {r}
          {i === 2 ? <div style={{ position: "absolute", left: -10, right: -10, top: 36, height: 6, background: "#C0392B", rotate: "-4deg" }} /> : null}
        </div>
      ))}
      <div style={{ position: "absolute", right: 120, top: 1150, fontFamily: "'Comic Sans MS', 'Segoe Print', cursive", fontSize: 70, color: "#C0392B", rotate: "-8deg", opacity: pop(f, 6) }}>¿¿??</div>
    </AbsoluteFill>
  );
};
const AntesDespues: React.FC = () => (
  <AbsoluteFill>
    <BeforeAfter
      before={<SumasCuaderno />}
      after={
        <AbsoluteFill style={{ background: "#FFFFFF" }}>
          <div style={{ position: "absolute", left: 120, top: 420 }}>
            <BarChart at={-100} mark={-1} w={860} h={700} />
          </div>
        </AbsoluteFill>
      }
      labelBefore="una tarde"
      labelAfter="un toque"
      at={14}
      dur={34}
      to={1}
    />
  </AbsoluteFill>
);

// ---------- 8 · End of the story ----------
const OtraLlamada: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.2, 1.5, 3.6]} look={[0, 1.25, 0]}>
        <Toy position={[0, 0, 0]} {...ANDRES} mood="happy" anim="idle" />
        <EarPhone />
      </World>
      <CommentBubble text="Andrés, ¿cuántos…?" user="pastor" y={430} at={2} color="#2563EB" />
      <div style={{ position: "absolute", left: 300, top: 640, ...big(110, GOLD), opacity: pop(f, 16), scale: String(0.6 + 0.4 * pop(f, 16)) }}>¡101!</div>
    </AbsoluteFill>
  );
};
// Pull-back reveal: from Andrés's smile to the full church with people arriving.
const PEOPLE = Array.from({ length: 16 }, (_, i) => ({
  x: (random(`px${i}`) - 0.5) * 6,
  z: 1.2 + random(`pz${i}`) * 3.2,
  shirt: ["#E4572E", "#2B7FD4", "#F3CF6A", "#22A06B", "#B9A6E8", "#F39BB2"][i % 6],
  s: i % 4 === 0 ? 0.62 : 0.9 + random(`ps${i}`) * 0.15,
}));
const TemploLleno: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [4, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cam = lerp3([0.1, 1.45, 3.4], [0, 4.6, 12.5], t);
  const look = lerp3([0, 1.35, 1.6], [0, 1.8, -1], t);
  return (
    <AbsoluteFill>
      <World env="calle" cam={cam} look={look}>
        <Church3D position={[0, 0, -3.2]} />
        <Toy position={[0.1, 0, 1.6]} {...ANDRES} mood="happy" anim="wave" />
        <Toy position={[-0.8, 0, 1.4]} rotY={0.3} {...PASTOR} mood="happy" anim="idle" />
        {PEOPLE.map((p, i) => (
          <Toy key={i} position={[p.x, 0, p.z]} rotY={Math.PI + (random(`pr${i}`) - 0.5)} shirt={p.shirt} scale={p.s} anim="walk" phase={i * 5} hair={i % 3 ? "#2A1B12" : "#8A5A2A"} />
        ))}
        <Tree position={[-3.6, 0, -2]} s={1.3} />
        <Tree position={[3.8, 0, -1.6]} s={1.5} />
      </World>
    </AbsoluteFill>
  );
};

// ---------- 9 · Gift: checklist ----------
const CHECK = ["Fecha y tipo de culto", "Niños", "Adolescentes", "Hermanos", "Visitas nuevas", "Quién hizo el registro"];
const Checklist: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <Center top={250} style={{ ...big(62, GOLD) }}>Anota esto en cada culto</Center>
      <div style={{ position: "absolute", left: 80, right: 80, top: 360, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 14, padding: "18px 40px 26px", backgroundImage: "repeating-linear-gradient(#FFFFFF 0 112px, #C9D8EE 112px 115px)" }}>
        {CHECK.map((c, i) => {
          const at = 14 + i * 26;
          const done = f >= at;
          return (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 26, height: 115, opacity: 0.35 + 0.65 * pop(f, at - 10) }}>
              <div style={{ width: 66, height: 66, borderRadius: 12, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", background: done ? "#22A06B" : "#FFFFFF", flexShrink: 0 }}>
                {done ? <span style={{ fontFamily: sans, fontWeight: 900, fontSize: 50, color: "#FFFFFF", scale: String(pop(f, at, 6)) }}>✓</span> : null}
              </div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK }}>{c}</div>
            </div>
          );
        })}
      </div>
      <Center top={1220} style={{ fontFamily: sans, fontWeight: 700, fontSize: 42, color: "#FFFFFF", opacity: pop(f, 14 + 6 * 26), ...outline(5) }}>📸 tómale pantallazo</Center>
    </AbsoluteFill>
  );
};

// ---------- 10 · Sale ----------
const NEGOCIOS = [
  { t: "Asistencia", s: "Iglesia", c: BLUE },
  { t: "Inventario", s: "Tienda", c: "#16A34A" },
  { t: "Matrículas", s: "Colegio", c: "#F59E0B" },
  { t: "Órdenes", s: "Taller", c: "#DC2626" },
];
const OtrosNegocios: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(NEGOCIOS.length - 1, Math.floor(Math.max(0, f - 20) / 26));
  const n = NEGOCIOS[k];
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <AppPhone y={1010} scale={0.9} tilt={-10}>
        <AbsoluteFill>
          <div style={{ background: n.c, padding: "80px 34px 28px" }}>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF" }}>{n.t}</div>
            <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 28, color: "rgba(255,255,255,0.8)" }}>{n.s}</div>
          </div>
          <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 16 }}>
            {[0.9, 0.7, 0.8, 0.6].map((w, i) => (
              <div key={i} style={{ height: 96, borderRadius: 18, background: "#FFFFFF", border: "2px solid #E2E8F0", display: "flex", alignItems: "center", padding: "0 22px", gap: 16 }}>
                <div style={{ width: 22, height: 22, borderRadius: 11, background: n.c }} />
                <div style={{ height: 18, width: `${w * 70}%`, borderRadius: 9, background: "#E2E8F0" }} />
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </AppPhone>
      <Center top={250} style={{ ...big(86) }}>tu {n.s.toLowerCase()}</Center>
    </AbsoluteFill>
  );
};
const Marca: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, #3A1420 0%, ${T.bg} 70%)` }}>
      <div style={{ position: "absolute", left: 540, top: 700, translate: "-50% -50%", width: 640, height: 640, borderRadius: 60, background: "#FFFFFF", boxShadow: "0 40px 90px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", scale: String(0.7 + 0.3 * pop(f, 2)), opacity: pop(f, 2) }}>
        <Img src={staticFile("logo-tanosoft.png")} style={{ width: 600, height: 600 }} />
      </div>
      <Center top={1080} style={{ ...big(92, GOLD), opacity: pop(f, 14) }}>software a tu medida</Center>
      <Center top={1210} style={{ fontFamily: sans, fontWeight: 800, fontSize: 48, color: "#FFFFFF", opacity: pop(f, 22) }}>tanosoft.onrender.com</Center>
    </AbsoluteFill>
  );
};

// ---------- 11 · Comments + next video ----------
const Comentarios: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 2.0, 5.6]} look={[0, 2.25, 0]}>
      <Toy position={[0, 0, 0]} {...ANDRES} mood="happy" anim="shrug" />
    </World>
    <CommentBubble text="En un cuaderno 📓" user="hermana_luz" y={420} at={8} color="#F59E0B" tilt={-3} />
    <CommentBubble text="Excel, y a veces falla" user="secretario.ipuc" y={700} at={22} color="#16A34A" tilt={2} width={780} />
    <CommentBubble text="¡De memoria! 😅" user="diacono_jose" y={980} at={36} color="#EC4899" tilt={-2} width={700} />
  </AbsoluteFill>
);
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0, 1.5, 6.0]} look={[0, 1.7, 0]}>
        <Toy position={[-0.8, 0, 0]} {...PASTOR} anim="wave" />
        <Toy position={[0.8, 0, 0]} {...ANDRES} anim="jump" phase={4} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: pop(f, 2) }}>
        <TanoMark size={170} />
      </div>
      <Center top={590} style={{ ...big(110), opacity: pop(f, 6) }}>TanoSoft</Center>
      <Center top={720} style={{ ...big(62, GOLD), opacity: pop(f, 12) }}>sigue la página</Center>
    </AbsoluteFill>
  );
};

export const TanoAsistencia = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-asistencia",
  rate: 1.2,
  listOf: 3,
  giftStep: 8,
  music: "music/uplift.mp3",
  cycle: ["cut", "push", "iris", "flip", "slide", "cube", "wipe", "clock", "push", "flip", "iris", "slide"],
  steps: [
    { name: "Gancho", shots: [{ C: Llamada, w: 2.6 }, { C: Congelado, w: 2.2 }] },
    { name: "El problema", shots: [{ C: Cuaderno, w: 3.2 }, { C: Revuelve, w: 2.0 }, { C: Urgente, w: 4.2 }] },
    { name: "La app existe", shots: [{ C: Suspiro, w: 3.0 }, { C: DentroDelCelular, w: 1.1, t: "cut" }, { C: LaHicimos, w: 2.4 }, { C: LoMejor, w: 3.2 }] },
    { name: "1 Anotar", n: 1, shots: [{ C: Registro, w: 6.8 }, { C: Servidor, w: 3.6 }] },
    { name: "2 Inicio", n: 2, shots: [{ C: Inicio, w: 2.4 }, { C: MundoApp, w: 2.6 }, { C: Noticias, w: 2.2 }, { C: Mapa, w: 2.6 }] },
    { name: "Seguir", shots: [{ C: Seguir, w: 1 }] },
    { name: "3 Gráficas", n: 3, shots: [{ C: Barras, w: 4.4 }, { C: Picos, w: 3.2 }, { C: AntesDespues, w: 3.4 }] },
    { name: "Final de la historia", shots: [{ C: OtraLlamada, w: 2.6 }, { C: TemploLleno, w: 3.2 }] },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: 0.8 }, { C: Checklist, w: 10 }] },
    { name: "Venta", shots: [{ C: OtrosNegocios, w: 4.6 }, { C: Marca, w: 3.6 }] },
    { name: "Comentarios y próximo", shots: [{ C: Comentarios, w: 4.6 }, { C: Proximo, w: 4.4 }, { C: Outro, w: 2.8 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniAsistencia: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={[0.5, 1.4, 3.3]} look={[0.15, 1.15, 0]}>
      <Desk position={[0, 0, -0.55]} screen="#1F2937" />
      <Toy position={[-0.25, 0, 0]} rotY={0.2} {...ANDRES} mood="shock" anim="shake" />
      <Notebook3D position={[0.75, 1.3, 0.3]} rotation={[0.6, 0.4, -0.9]} scale={1.3} />
    </World>
    <AppPhone x={810} y={1150} scale={0.5} tilt={-12} rot={6}>
      <GraficaScreen mark={-1} at={-200} />
    </AppPhone>
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ ...big(150) }}>¿Cuántos</div>
      <div style={{ ...big(150, GOLD) }}>vinieron?</div>
      <div style={{ ...big(58), marginTop: 10 }}>la app que hicimos para una iglesia</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1560, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={92} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: "#FFFFFF", ...outline(7) }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: GOLD, ...outline(6) }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
