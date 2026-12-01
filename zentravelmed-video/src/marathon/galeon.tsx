// Zen Travel Medellín · El galeón San José, "el santo grial de los naufragios" — STYLE A (juguetes 3D)
// told like a film, 2026-12-01. The whole story from 1708 to today: the cargo, the English squadron,
// the battle and the sinking, 300 years of searching, the 2015 find with the REMUS robot (identified by
// the dolphins on its bronze cannons), who claims it, the first pieces brought up in 2025, and Cartagena
// as the trip Zen sells. Structure from ejemplos-de-video.md (example 1). Every shot moves the camera.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { sans } from "../fonts";
import voice from "../voiceover-zen-galeon.json";
import { heavy } from "../estilos/tipo";
import { Confetti, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../tanosoft/led/kit3d";
import { Sky, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { ZEN, ZenContact } from "./brand";
import { Letters, M, outline, Text3D, Typed } from "../edaycopy/insumos";
import { big, Center, Letterbox, path, PlaceCard, Sea, Sepia, ZenBug } from "./hiroshima";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const INK = "#14141C";
const GOLD = "#F3C445";

const SAILOR = { shirt: "#7A2A2A", hair: "#1B1B1F", skin: "#E2B48A" } as const;
const SCIENTIST = { shirt: "#F5F1EA", hair: "#3A2618", skin: "#C98B5E", coat: true, glasses: true } as const;
const DIVER = { shirt: "#1E3A5A", hair: "#1B1B1F", skin: "#E7B58C" } as const;
const TRAVEL1 = { shirt: ZEN.lime, hair: "#3A2618", skin: "#C98B5E" } as const;
const TRAVEL2 = { shirt: "#EC4899", hair: "#5A3420", skin: "#E7B58C" } as const;
const AGENT = { shirt: ZEN.green, hair: "#2A1B12", skin: "#E7B58C" } as const;

// ---------- Shot lengths from the voice ----------
type VW = { w: string; start: number; end: number };
const WORDS = voice.words as VW[][];
const bare = (w: string) => w.replace(/[¿?¡!.,:;…]/g, "").toLowerCase();
const cutsAt = (i: number, marks: string[]) => {
  const ws = WORDS[i];
  const total = voice.seconds[i] as number;
  const times = [0];
  let j = 1;
  for (const m of marks) {
    while (j < ws.length && bare(ws[j].w) !== m.toLowerCase()) j++;
    times.push(ws[j]?.start ?? total);
    j++;
  }
  times.push(total);
  return times.slice(1).map((t, k) => Math.max(0.4, t - times[k]));
};
const shotsOf = (i: number, cs: React.FC[], marks: string[]): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k] }));
};

// ---------- 3D props ----------
// A galleon: hull, stern castle, three masts with sails, flags and a row of gun ports.
// `flag` is the ensign colour scheme; `tilt`/`sink` roll it over and pull it down.
const Galleon3D: React.FC<{ position?: V3; rotY?: number; scale?: number; english?: boolean; tilt?: number; sink?: number; fire?: number }> = ({
  position = [0, 0, 0],
  rotY = 0,
  scale = 1,
  english,
  tilt = 0,
  sink = 0,
  fire = 0,
}) => {
  const f = useCurrentFrame();
  const bob = Math.sin(f / 14) * 0.05;
  const roll = Math.sin(f / 18) * 0.03 + tilt;
  const hull = english ? "#3B2A1E" : "#5A3A22";
  const trim = english ? "#C9B27A" : GOLD;
  const sail = english ? "#EDE6D6" : "#F4ECD8";
  return (
    <group position={[position[0], position[1] + bob - sink, position[2]]} rotation={[roll, rotY, tilt * 0.6]} scale={scale}>
      {/* hull */}
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[3.2, 0.7, 1.0]} />
        <M c={hull} r={0.8} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[2.6, 0.3, 0.7]} />
        <M c={hull} r={0.8} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[3.25, 0.06, 1.05]} />
        <M c={trim} />
      </mesh>
      {/* stern castle and bow */}
      <mesh position={[-1.25, 1.0, 0]}>
        <boxGeometry args={[0.8, 0.6, 0.95]} />
        <M c={hull} r={0.8} />
      </mesh>
      <mesh position={[-1.25, 1.32, 0]}>
        <boxGeometry args={[0.85, 0.05, 1.0]} />
        <M c={trim} />
      </mesh>
      <mesh position={[1.75, 0.6, 0]} rotation={[0, 0, -0.35]}>
        <cylinderGeometry args={[0.04, 0.05, 1.2, 8]} />
        <M c="#3A2618" />
      </mesh>
      {/* gun ports */}
      {[-0.9, -0.45, 0, 0.45, 0.9].map((x) =>
        [0.505, -0.505].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.4, z]}>
            <boxGeometry args={[0.16, 0.14, 0.02]} />
            <M c="#14100C" />
          </mesh>
        )),
      )}
      {/* masts and sails */}
      {[
        [0.9, 2.2],
        [0, 2.6],
        [-0.85, 2.0],
      ].map(([x, h], k) => (
        <group key={k} position={[x, 0.7, 0]}>
          <mesh position={[0, h / 2, 0]}>
            <cylinderGeometry args={[0.04, 0.05, h, 8]} />
            <M c="#3A2618" />
          </mesh>
          {[0.45, 0.8].map((y, j) => (
            <mesh key={j} position={[0.02, h * y, 0]} rotation={[0, Math.PI / 2, 0]}>
              <boxGeometry args={[0.9 - j * 0.2, h * 0.32, 0.03]} />
              <M c={sail} r={0.9} />
            </mesh>
          ))}
          <group position={[0, h + 0.12, 0]} rotation={[0, Math.sin(f / 6 + k) * 0.3, 0]}>
            <mesh position={[0, 0, 0.18]}>
              <boxGeometry args={[0.02, 0.2, 0.34]} />
              <M c={english ? "#C8102E" : "#FFFFFF"} />
            </mesh>
            {!english ? (
              <mesh position={[0.012, 0, 0.18]} rotation={[0.55, 0, 0]}>
                <boxGeometry args={[0.005, 0.04, 0.36]} />
                <M c="#C8102E" />
              </mesh>
            ) : null}
          </group>
        </group>
      ))}
      {/* cannon fire from the side */}
      {fire > 0
        ? [-0.9, -0.45, 0, 0.45, 0.9].map((x, k) =>
            (Math.floor(f / 5) + k) % 3 === 0 ? (
              <mesh key={x} position={[x, 0.4, english ? -0.75 : 0.75]}>
                <sphereGeometry args={[0.16 * fire, 12, 10]} />
                <meshStandardMaterial color="#FFD27A" emissive="#FF8A1F" emissiveIntensity={2} />
              </mesh>
            ) : null,
          )
        : null}
    </group>
  );
};
// Bronze cannon with two dolphin-shaped handles on top (how the wreck was identified).
const Cannon3D: React.FC<{ position?: V3; rot?: V3; scale?: number; green?: boolean }> = ({ position = [0, 0, 0], rot = [0, 0, 0], scale = 1, green }) => {
  const c = green ? "#5E7A5A" : "#B07A3A";
  return (
    <group position={position} rotation={rot} scale={scale}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.22, 0.3, 2.2, 28]} />
        <M c={c} m={0.6} r={0.4} />
      </mesh>
      <mesh position={[1.12, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.26, 0.26, 0.12, 28]} />
        <M c={c} m={0.6} r={0.4} />
      </mesh>
      <mesh position={[-1.18, 0, 0]}>
        <sphereGeometry args={[0.18, 16, 12]} />
        <M c={c} m={0.6} r={0.4} />
      </mesh>
      {/* dolphins: arched bodies with a tail */}
      {[-0.25, 0.25].map((x) => (
        <group key={x} position={[x, 0.27, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.05, 10, 20, Math.PI]} />
            <M c={c} m={0.6} r={0.35} />
          </mesh>
          <mesh position={[0.16, 0.02, 0]} rotation={[0, 0, 0.6]}>
            <coneGeometry args={[0.06, 0.12, 8]} />
            <M c={c} m={0.6} r={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
const Chest3D: React.FC<{ position?: V3; rotY?: number; scale?: number; open?: number }> = ({ position = [0, 0, 0], rotY = 0, scale = 1, open = 0 }) => (
  <group position={position} rotation={[0, rotY, 0]} scale={scale}>
    <mesh position={[0, 0.3, 0]}>
      <boxGeometry args={[1.0, 0.6, 0.6]} />
      <M c="#6B4226" />
    </mesh>
    {[-0.35, 0.35].map((x) => (
      <mesh key={x} position={[x, 0.3, 0]}>
        <boxGeometry args={[0.08, 0.62, 0.62]} />
        <M c="#B8902A" m={0.6} r={0.3} />
      </mesh>
    ))}
    <group position={[0, 0.6, -0.3]} rotation={[-open * 1.6, 0, 0]}>
      <mesh position={[0, 0.08, 0.3]}>
        <boxGeometry args={[1.0, 0.16, 0.6]} />
        <M c="#7A4C2C" />
      </mesh>
    </group>
    {open > 0.2
      ? Array.from({ length: 14 }, (_, k) => (
          <mesh key={k} position={[-0.35 + (k % 5) * 0.17, 0.62 + Math.floor(k / 5) * 0.05, -0.15 + (k % 3) * 0.12]} rotation={[0.3, k, 0]}>
            {k % 4 === 3 ? <octahedronGeometry args={[0.07]} /> : <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} />}
            <M c={k % 4 === 3 ? "#1FB866" : k % 3 ? GOLD : "#D9DEE5"} m={0.8} r={0.2} />
          </mesh>
        ))
      : null}
  </group>
);
const Coins: React.FC<{ count?: number; top?: number; area?: number; speed?: number }> = ({ count = 24, top = 4, area = 2.4, speed = 0.05 }) => {
  const f = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: count }, (_, k) => (
        <mesh key={k} position={[(random(`gx${k}`) - 0.5) * area * 2, top - ((f * speed * (0.7 + random(`gs${k}`)) + random(`gy${k}`) * top) % top), (random(`gz${k}`) - 0.5) * area]} rotation={[f * 0.1 + k, f * 0.07, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.02, 16]} />
          <M c={GOLD} m={0.8} r={0.2} />
        </mesh>
      ))}
    </group>
  );
};
// REMUS 6000: a yellow torpedo-shaped robot with a light.
const Remus3D: React.FC<{ position: V3; rot?: V3; scale?: number }> = ({ position, rot = [0, 0, 0], scale = 1 }) => {
  const f = useCurrentFrame();
  return (
    <group position={position} rotation={rot} scale={scale}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.22, 1.8, 8, 20]} />
        <M c="#F2C230" r={0.35} />
      </mesh>
      <mesh position={[-1.15, 0, 0]} rotation={[f * 0.4, 0, 0]}>
        <boxGeometry args={[0.04, 0.5, 0.08]} />
        <M c="#2A2A2A" />
      </mesh>
      {[0, Math.PI / 2].map((r) => (
        <mesh key={r} position={[-0.9, 0, 0]} rotation={[r, 0, 0]}>
          <boxGeometry args={[0.25, 0.6, 0.02]} />
          <M c="#2A2A2A" />
        </mesh>
      ))}
      <mesh position={[0.9, -0.12, 0]}>
        <sphereGeometry args={[0.07, 12, 10]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={2} />
      </mesh>
      <spotLight position={[0.9, -0.1, 0]} angle={0.5} penumbra={0.6} intensity={60} distance={8} color="#DFF6FF" />
    </group>
  );
};
const Seabed: React.FC = () => (
  <group>
    <mesh rotation-x={-Math.PI / 2}>
      <circleGeometry args={[14, 48]} />
      <M c="#3E4A44" r={1} />
    </mesh>
    {Array.from({ length: 16 }, (_, k) => (
      <mesh key={k} position={[(random(`rx${k}`) - 0.5) * 12, 0.1, (random(`rz${k}`) - 0.5) * 8]} scale={[1 + random(`rs${k}`), 0.4, 1]}>
        <sphereGeometry args={[0.3, 10, 8]} />
        <M c="#4E5A50" r={1} />
      </mesh>
    ))}
  </group>
);
// Wreck on the seabed: the hull lying tilted and half-buried, with cannons and porcelain around.
const Wreck: React.FC = () => (
  <group>
    <Seabed />
    <group position={[0, 0.1, 0]} rotation={[0.25, 0.4, 0.15]}>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[3.2, 0.6, 1.1]} />
        <M c="#3A3428" r={1} />
      </mesh>
      {[-1, 0, 1].map((x) => (
        <mesh key={x} position={[x, 0.7, 0]} rotation={[0, 0, 0.3]}>
          <boxGeometry args={[0.08, 0.6, 0.9]} />
          <M c="#2E2A22" r={1} />
        </mesh>
      ))}
    </group>
    <Cannon3D position={[-1.6, 0.25, 1.0]} rot={[0, 0.6, 0]} scale={0.5} green />
    <Cannon3D position={[1.5, 0.25, 0.9]} rot={[0, -0.4, 0.1]} scale={0.5} green />
    {[0, 1, 2].map((k) => (
      <mesh key={k} position={[0.3 + k * 0.25, 0.08, 1.3]}>
        <cylinderGeometry args={[0.1, 0.07, 0.12, 14]} />
        <M c="#EAF0F4" />
      </mesh>
    ))}
  </group>
);
// Blue tint and floating particles for every underwater shot.
const Underwater: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,60,90,0.25) 0%, rgba(2,10,20,0.6) 100%)" }} />
      {Array.from({ length: 40 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: random(`px${k}`) * 1080, top: (random(`py${k}`) * 1920 - f * (0.6 + random(`pv${k}`))) % 1920 < 0 ? ((random(`py${k}`) * 1920 - f * (0.6 + random(`pv${k}`))) % 1920) + 1920 : (random(`py${k}`) * 1920 - f * (0.6 + random(`pv${k}`))) % 1920, width: 5, height: 5, borderRadius: 3, background: "rgba(220,240,255,0.5)" }} />
      ))}
    </AbsoluteFill>
  );
};
// 2D map of the Caribbean coast of Colombia and Panama with optional route.
const CaribeMap: React.FC<{ route?: number; zoom?: number; showPortobelo?: boolean }> = ({ route = 0, zoom = 1, showPortobelo }) => (
  <AbsoluteFill style={{ background: "#2F7FB8" }}>
    <div style={{ position: "absolute", inset: 0, scale: String(zoom), transformOrigin: "62% 52%" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M -20 1250 C 120 1180, 220 1180, 320 1140 C 420 1100, 470 1060, 560 1040 C 640 1020, 680 980, 720 930 C 780 860, 860 820, 1100 760 L 1100 1960 L -20 1960 Z" fill="#E9D8A6" stroke="#14141C" strokeWidth={6} />
        <path d="M 330 1140 Q 480 1100 640 1010" stroke="#FFFFFF" strokeWidth={10} strokeDasharray="20 16" fill="none" strokeDashoffset={0} opacity={route > 0 ? 1 : 0} pathLength={1} style={{ strokeDasharray: `${route} 1` }} />
        <circle cx={650} cy={1000} r={18} fill="#C0392B" />
        <circle cx={610} cy={1050} r={12} fill="#F3C445" />
        {showPortobelo ? <circle cx={320} cy={1145} r={18} fill="#C0392B" /> : null}
      </svg>
      <div style={{ position: "absolute", left: 680, top: 960, fontFamily: sans, fontWeight: 800, fontSize: 46, color: INK }}>Cartagena</div>
      <div style={{ position: "absolute", left: 470, top: 1065, fontFamily: sans, fontWeight: 800, fontSize: 40, color: INK }}>Barú</div>
      {showPortobelo ? <div style={{ position: "absolute", left: 200, top: 1180, fontFamily: sans, fontWeight: 800, fontSize: 44, color: INK }}>Portobelo</div> : null}
      <div style={{ position: "absolute", left: 140, top: 700, fontFamily: sans, fontWeight: 800, fontSize: 56, color: "#FFFFFF", opacity: 0.8 }}>Mar Caribe</div>
    </div>
  </AbsoluteFill>
);
const Flag: React.FC<{ kind: "co" | "es" | "us" | "bo"; size?: number }> = ({ kind, size = 260 }) => {
  const h = size * 0.66;
  const stripes: Record<string, string[]> = { co: ["#FCD116", "#FCD116", "#003893", "#CE1126"], es: ["#AA151B", "#F1BF00", "#F1BF00", "#AA151B"], bo: ["#D52B1E", "#F9E300", "#007934"] };
  return (
    <div style={{ width: size, height: h, borderRadius: 10, overflow: "hidden", boxShadow: "0 12px 30px rgba(0,0,0,0.35)", border: "4px solid #FFFFFF", display: "flex", flexDirection: "column", position: "relative" }}>
      {kind === "us"
        ? Array.from({ length: 7 }, (_, k) => <div key={k} style={{ flex: 1, background: k % 2 ? "#FFFFFF" : "#B22234" }} />)
        : stripes[kind].map((c, k) => <div key={k} style={{ flex: 1, background: c }} />)}
      {kind === "us" ? <div style={{ position: "absolute", left: 0, top: 0, width: size * 0.42, height: h * 0.54, background: "#3C3B6E" }} /> : null}
    </div>
  );
};

// ---------- 0. Cold open ----------
const MarCaribe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={path(f, [-6, 0.8, 9], [-3, 1.2, 7], 110)} look={[0, 1.2, -2]} floor={null}>
        <Sea color="#2A6A9A" />
        <Galleon3D position={[1.5, 0, -4]} rotY={0.4} scale={0.7} />
      </World>
      <Sepia amount={0.5} />
      <Letterbox />
      <PlaceCard lines={["MAR CARIBE", "8 de junio de 1708"]} at={4} top={160} />
    </AbsoluteFill>
  );
};
const Baru: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <CaribeMap zoom={interpolate(f, [0, 80], [1, 1.6], { ...clamp, easing: Easing.inOut(Easing.cubic) })} />
      <Letterbox />
      <Text3D text="frente a Barú" y={360} size={130} color="#FFFFFF" at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const GaleonHero: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 100], [-1.5, 1.5], clamp);
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[x + 4.6, 2.0, 8.4]} look={[x, 1.3, 0]} floor={null}>
        <Sea color="#2A6A9A" />
        <Galleon3D position={[x, 0, 0]} />
      </World>
      <Letterbox />
      <Text3D text="Galeón San José" y={330} size={120} color={GOLD} side="#5A3A00" at={2} enter="swing" />
    </AbsoluteFill>
  );
};
const MasRico: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.4 + f * 0.02, 4, 1.6, [0, 0.4, 0])} look={[0, 0.6, 0]} floor="#2A1E14" ambient={1.1}>
        <Chest3D open={ramp(f, 4, 20)} />
        <Coins count={30} top={4} />
        <spotLight position={[0, 4, 2]} angle={0.6} penumbra={0.5} intensity={40} distance={10} />
      </World>
      <Letterbox />
      <Text3D text="el barco más rico" y={330} size={110} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="de su tiempo" y={470} size={110} color={GOLD} side="#5A3A00" at={8} enter="swing" />
    </AbsoluteFill>
  );
};

// ---------- 1. Cargo ----------
const RutaPortobelo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <CaribeMap showPortobelo route={interpolate(f, [6, 50], [0, 1], clamp)} zoom={interpolate(f, [0, 60], [1.15, 1.3], clamp)} />
      <Letterbox />
      <Text3D text="desde Portobelo" y={360} size={120} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const Bodega: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={path(f, [2.8, 1.6, 3.4], [1.6, 1.3, 2.6], 100)} look={[0, 0.5, 0]} floor="#3A2A1A" ambient={1.1}>
        {[-1.2, 0, 1.2].map((x, k) => (
          <Chest3D key={x} position={[x, 0, -0.2 * k]} rotY={0.2 * (k - 1)} scale={0.8} open={ramp(f, 4 + k * 8, 20 + k * 8)} />
        ))}
        <pointLight position={[0, 2, 1]} intensity={8} color="#FFC870" distance={6} />
        <Sparks origin={[0, 0.8, 0]} start={10} loop={16} count={14} color={GOLD} seed="bo" speed={0.04} />
      </World>
      <Letterbox />
      <Letters text="ORO" y={300} size={130} color={GOLD} at={2} x={260} />
      <Letters text="PLATA" y={300} size={110} color="#E5E7EB" at={14} x={620} />
      <Letters text="ESMERALDAS" y={430} size={110} color="#1FB866" at={26} />
    </AbsoluteFill>
  );
};
const GuerraEspana: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="atardecer" />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", perspective: 1200 }}>
        <div style={{ transform: `rotateY(${Math.sin(f / 10) * 18}deg) rotateZ(${Math.sin(f / 7) * 3}deg)`, width: 520, height: 360, background: "#FFFFFF", border: "6px solid #14141C", position: "relative", boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}>
          <div style={{ position: "absolute", left: "50%", top: "50%", width: 600, height: 40, background: "#C8102E", translate: "-50% -50%", rotate: "34deg", borderRadius: 10 }} />
          <div style={{ position: "absolute", left: "50%", top: "50%", width: 600, height: 40, background: "#C8102E", translate: "-50% -50%", rotate: "-34deg", borderRadius: 10 }} />
        </div>
      </div>
      <Letterbox />
      <Text3D text="para la guerra" y={330} size={120} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="de España" y={460} size={130} color={GOLD} side="#5A3A00" at={6} enter="swing" />
    </AbsoluteFill>
  );
};
const Valor: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [6, 70], [0, 20000], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(f * 0.015, 6, 2.5, [0, 1, 0])} look={[0, 1.2, 0]}>
        <Coins count={40} top={5} area={3} speed={0.07} />
        <Chest3D position={[0, 0, 0]} open={1} scale={1.2} />
      </World>
      <Typed text="algunos calculan…" y={300} size={60} at={0} />
      <Center top={420} style={{ fontFamily: heavy, fontSize: 170, color: GOLD, ...outline(9) }}>US$ {n.toLocaleString("es-CO")}</Center>
      <Center top={610} style={{ fontFamily: sans, fontWeight: 800, fontSize: 70, color: "#FFFFFF", ...outline(7) }}>millones</Center>
    </AbsoluteFill>
  );
};

// ---------- 2. The English ----------
const Catalejo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <AbsoluteFill style={{ clipPath: "circle(36% at 50% 50%)" }}>
        <World env="atardecer" cam={[interpolate(f, [0, 60], [-1.2, 0.6], clamp), 1.2, 9]} look={[0, 1.2, -3]} floor={null}>
          <Sea color="#2A6A9A" />
          {[-2.5, 0, 2.5].map((x, k) => (
            <Galleon3D key={x} position={[x, 0, -4 - k]} rotY={-Math.PI / 2 + 0.3} scale={0.6} english />
          ))}
        </World>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", width: 780, height: 780, borderRadius: 390, border: "14px solid #2A2018" }} />
      <Letterbox />
      <Text3D text="lo están esperando" y={300} size={110} color="#FFFFFF" at={2} enter="flip" />
    </AbsoluteFill>
  );
};
const Ingleses: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 90], [-4, 0.5], clamp);
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[3.5, 1.6, 7]} look={[0, 1.2, 0]} floor={null}>
        <Sea color="#2A6A9A" />
        {[-2.6, 0, 2.6].map((x, k) => (
          <Galleon3D key={x} position={[x, 0, z - k * 1.2]} rotY={-Math.PI / 2} scale={0.75} english />
        ))}
      </World>
      <Letterbox />
      <Text3D text="Charles Wager" y={330} size={130} color="#FFFFFF" at={4} enter="swing" />
      <Typed text="escuadrón inglés" y={470} size={62} color="#FF8A7A" at={14} />
    </AbsoluteFill>
  );
};

// ---------- 3. The battle ----------
const AlAtardecer: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={path(f, [0, 6, 12], [0, 3.5, 9], 90)} look={[0, 0.8, 0]} floor={null}>
        <Sea color="#2A5A88" />
        <Galleon3D position={[-1.8, 0, 0]} rotY={0} scale={0.8} fire={f > 30 ? 0.6 : 0} />
        <Galleon3D position={[2, 0, -1.5]} rotY={Math.PI} scale={0.7} english fire={f > 20 ? 0.6 : 0} />
      </World>
      <Letterbox />
      <Text3D text="empieza el combate" y={330} size={110} color="#FFFFFF" at={2} enter="flip" />
    </AbsoluteFill>
  );
};
const Canonazos: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 3) * 0.05;
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.8 + shake, 1.0, 3.2]} look={[0, 0.6, 0]} floor={null}>
        <Sea color="#2A5A88" />
        <Galleon3D position={[0, 0, -0.8]} rotY={0} english fire={1} />
        <Smoke origin={[0, 0.5, 0]} start={0} size={0.18} count={16} />
        <Sparks origin={[0, 0.5, -0.2]} start={0} loop={8} count={16} color="#FFB000" seed="cz" speed={0.08} />
      </World>
      <Letterbox />
      <Letters text="¡BUM!" y={360} size={200} color="#FF8A1F" at={0} />
    </AbsoluteFill>
  );
};
const DeNoche: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.6 + f * 0.012, 9, 2.6, [0, 0.8, 0])} look={[0, 1, 0]} floor={null} ambient={0.8}>
        <Sea color="#0E2A44" />
        <Galleon3D position={[-1.6, 0, 0]} fire={0.8} />
        <Galleon3D position={[1.8, 0, -1.3]} rotY={Math.PI} scale={0.75} english fire={0.8} />
        <Smoke origin={[0, 1.2, 0]} start={0} size={0.2} count={14} />
      </World>
      <Letterbox />
      <PlaceCard lines={["7:00 p. m.", "según la versión de la época"]} at={2} top={170} />
    </AbsoluteFill>
  );
};
const Explota: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [2, 24], [0.1, 1.3], { ...clamp, easing: Easing.out(Easing.cubic) });
  const flash = interpolate(f, [0, 3, 14], [0, 0.85, 0], clamp);
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0, 2.2, 9.5]} look={[0, 1.1, 0]} floor={null} ambient={0.8}>
        <Sea color="#0E2A44" />
        <Galleon3D position={[0, 0, 0]} tilt={interpolate(f, [10, 40], [0, 0.3], clamp)} />
        <mesh position={[0, 1.2, 0]} scale={r}>
          <sphereGeometry args={[1, 28, 20]} />
          <meshStandardMaterial color="#FFB347" emissive="#FF5A1F" emissiveIntensity={2} transparent opacity={interpolate(f, [20, 50], [0.95, 0.4], clamp)} />
        </mesh>
        <pointLight position={[0, 1.5, 1]} intensity={40} color="#FF8A2A" distance={16} />
        <Smoke origin={[0, 2, 0]} start={4} size={0.24} count={16} />
      </World>
      <AbsoluteFill style={{ background: `rgba(255,240,200,${flash})` }} />
      <Letterbox />
      <Text3D text="¡explota!" y={360} size={200} color="#FF5A1F" side="#4A0A06" at={2} enter="drop" depth={18} />
    </AbsoluteFill>
  );
};
const SeHunde: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[2.6, 1.4, 6.5]} look={[0, 0.4, 0]} floor={null} ambient={0.8}>
        <Sea color="#0E2A44" />
        <Galleon3D position={[0, 0, 0]} tilt={0.45} sink={interpolate(f, [0, 90], [0.2, 2.6], { ...clamp, easing: Easing.in(Easing.quad) })} />
        <Smoke origin={[0, 0.4, 0]} start={0} size={0.12} />
      </World>
      <Letterbox />
      <Text3D text="se hunde en minutos" y={330} size={110} color="#FFFFFF" at={2} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 4. The cost ----------
const SoloOnce: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [10, 70], [600, 11], { ...clamp, easing: Easing.inOut(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: "#06121E" }}>
      {Array.from({ length: 120 }, (_, k) => {
        const alive = k < Math.ceil((n / 600) * 120);
        return <div key={k} style={{ position: "absolute", left: 90 + (k % 12) * 80, top: 700 + Math.floor(k / 12) * 60, width: 18, height: 18, borderRadius: 9, background: "#FFE3A0", opacity: alive ? 0.9 : 0.08, boxShadow: alive ? "0 0 12px #FFB347" : "none" }} />;
      })}
      <Center top={330} style={{ fontFamily: heavy, fontSize: 190, color: "#FFE3A0", textShadow: "0 0 30px rgba(255,180,70,0.5)" }}>{n}</Center>
      <Center top={540} style={{ fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", opacity: f > 60 ? 1 : 0 }}>sobrevivientes de unas 600 personas</Center>
      <Letterbox />
    </AbsoluteFill>
  );
};
const AlFondo: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 90], [3, 0.4], { ...clamp, easing: Easing.out(Easing.quad) });
  return (
    <AbsoluteFill>
      <World env="archivo" cam={[1.2, y + 0.8, 3.4]} look={[0, y, 0]} floor={null} ambient={0.7}>
        <Seabed />
        <Chest3D position={[0, y, 0]} rotY={f * 0.02} scale={0.7} open={0.3} />
        <Coins count={14} top={3.5} area={1} speed={0.02} />
      </World>
      <Underwater />
      <Letterbox />
      <Text3D text="al fondo del mar" y={330} size={120} color="#BFE6FF" side="#06324A" at={2} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 5. 300 years of searching ----------
const Trescientos: React.FC = () => {
  const f = useCurrentFrame();
  const year = Math.round(interpolate(f, [0, 50], [1708, 2015], clamp));
  return (
    <AbsoluteFill>
      <World env="archivo" cam={orbit(f * 0.01, 7, 2.2, [0, 0.5, 0])} look={[0, 0.5, 0]} floor={null} ambient={0.7}>
        <Wreck />
      </World>
      <Underwater />
      <Letterbox />
      <Center top={330} style={{ fontFamily: heavy, fontSize: 200, color: "#FFFFFF", ...outline(8) }}>{year}</Center>
      <Text3D text="300 años escondido" y={600} size={100} color="#BFE6FF" side="#06324A" at={10} enter="flip" />
    </AbsoluteFill>
  );
};
const TodosBuscan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={path(f, [0, 7, 10], [2, 5, 8], 60)} look={[0, 0, 0]} floor={null}>
        <Sea />
        {[-2.5, 0, 2.5].map((x, k) => (
          <group key={x} position={[x, 0.15, -k]} rotation={[0, f * 0.01 * (k - 1), 0]}>
            <mesh>
              <boxGeometry args={[1.2, 0.3, 0.5]} />
              <M c={["#F4F1EA", "#E5412D", "#2F5BEA"][k]} />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
              <boxGeometry args={[0.4, 0.3, 0.4]} />
              <M c="#FFFFFF" />
            </mesh>
          </group>
        ))}
      </World>
      <Letters text="TODOS LO BUSCARON" y={360} size={110} color="#FFFFFF" at={0} />
    </AbsoluteFill>
  );
};
const EmpresaUSA: React.FC = () => {
  const f = useCurrentFrame();
  const ping = (f % 30) / 30;
  return (
    <AbsoluteFill>
      <World env="azul" cam={[3, 2.2, 5.5]} look={[0, 0.5, 0]} floor={null}>
        <Sea />
        <group position={[0, 0.15, 0]}>
          <mesh>
            <boxGeometry args={[2.2, 0.4, 0.8]} />
            <M c="#F4F1EA" />
          </mesh>
          <mesh position={[-0.3, 0.45, 0]}>
            <boxGeometry args={[0.8, 0.5, 0.6]} />
            <M c="#2F5BEA" />
          </mesh>
        </group>
        <Toy position={[0.6, 0.35, 0]} rotY={0.6} {...DIVER} anim="point" scale={0.55} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 1150, translate: "-50% -50%", width: 200 + ping * 600, height: 80 + ping * 240, borderRadius: "50%", border: "6px solid rgba(255,255,255,0.7)", opacity: 1 - ping }} />
      <div style={{ position: "absolute", left: 80, top: 300 }}>
        <Flag kind="us" size={200} />
      </div>
      <Text3D text="«lo encontramos»" y={340} size={100} color="#FFFFFF" at={4} enter="swing" x={640} />
      <Typed text="dijo una empresa en los años 80" y={480} size={50} at={12} />
    </AbsoluteFill>
  );
};
const LaPelea: React.FC = () => {
  const f = useCurrentFrame();
  const pull = Math.sin(f / 8) * 0.3;
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.8, 6]} look={[0, 0.8, 0]}>
        <Chest3D position={[pull, 0, 0]} open={0.4} scale={0.8} />
        <Toy position={[-1.6 + pull, 0, 0]} rotY={Math.PI / 2} {...DIVER} anim="serve" mood="angry" />
        <Toy position={[1.6 + pull, 0, 0]} rotY={-Math.PI / 2} {...SAILOR} anim="serve" mood="angry" />
        <mesh position={[pull, 0.85, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 3, 8]} />
          <M c="#C49A6C" />
        </mesh>
      </World>
      <Text3D text="una pelea que sigue" y={360} size={110} color="#FFFFFF" at={2} enter="drop" />
    </AbsoluteFill>
  );
};

// ---------- 6. The find (2015) ----------
const Robot: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 90], [3.6, 1.4], clamp);
  return (
    <AbsoluteFill>
      <World env="archivo" cam={[y * 0.4 + 1.5, y + 0.8, 4.8]} look={[0, y - 0.3, 0]} floor={null} ambient={0.55}>
        <Seabed />
        <Remus3D position={[0, y, 0]} rot={[0, 0.3, -0.25]} />
      </World>
      <Underwater />
      <Text3D text="2015" y={330} size={190} color="#F2C230" side="#5A3A00" at={0} enter="spin" />
      <Typed text="un robot llamado REMUS" y={500} size={60} at={10} />
    </AbsoluteFill>
  );
};
const Profundidad: React.FC = () => {
  const f = useCurrentFrame();
  const d = Math.round(interpolate(f, [0, 50], [0, 600], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #5EC8F2 0%, #1E5A8A 30%, #06121E 100%)` }}>
      <div style={{ position: "absolute", left: 130, top: 300, bottom: 200, width: 8, background: "rgba(255,255,255,0.5)" }} />
      {[0, 200, 400, 600].map((m) => (
        <div key={m} style={{ position: "absolute", left: 150, top: 300 + (m / 600) * 1250, fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>— {m} m</div>
      ))}
      <div style={{ position: "absolute", left: 540, top: 300 + (d / 600) * 1250, translate: "-50% -50%", width: 260, height: 70, borderRadius: 35, background: "#F2C230", boxShadow: "0 0 30px rgba(255,255,255,0.5)" }} />
      <Center top={420} style={{ fontFamily: heavy, fontSize: 180, color: "#FFFFFF", ...outline(8) }}>{d} m</Center>
      <Typed text="de profundidad" y={640} size={64} at={8} />
    </AbsoluteFill>
  );
};
const ComoSupieron: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(f * 0.015, 4.4, 1.6, [0, 1.1, 0])} look={[0, 1.1, 0]}>
        <Toy {...SCIENTIST} mood="shock" anim="shrug" />
      </World>
      <Letters text="¿CÓMO SUPIERON" y={330} size={110} color="#FFFFFF" at={0} />
      <Letters text="QUE ERA ÉL?" y={460} size={130} color={GOLD} at={14} />
    </AbsoluteFill>
  );
};
const Delfines: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="archivo" cam={orbit(0.8 + f * 0.015, 3.6, 2.0, [0, 0.3, 0])} look={[0, 0.4, 0]} floor={null} ambient={0.9}>
        <Seabed />
        <Cannon3D position={[0, 0.35, 0]} rot={[0, 0.3, 0]} />
        <spotLight position={[1, 2.5, 1.5]} angle={0.5} penumbra={0.6} intensity={60} distance={8} color="#DFF6FF" />
      </World>
      <Underwater />
      <Text3D text="delfines tallados" y={330} size={120} color="#FFFFFF" at={2} enter="swing" />
      <Typed text="en sus cañones de bronce" y={470} size={58} color={GOLD} at={12} />
    </AbsoluteFill>
  );
};

// ---------- 7. Who owns it ----------
const Reclaman: React.FC = () => {
  const f = useCurrentFrame();
  const items: { k: "co" | "es" | "us" | "bo"; t: string; at: number }[] = [
    { k: "co", t: "Colombia", at: s(0.6) },
    { k: "es", t: "España", at: s(1.2) },
    { k: "us", t: "La empresa", at: s(2.0) },
    { k: "bo", t: "Indígenas de Bolivia", at: s(2.9) },
  ];
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Text3D text="¿de quién es?" y={300} size={140} color="#FFFFFF" at={0} enter="spin" />
      {items.map((it, k) => {
        const p = interpolate(f, [it.at, it.at + 12], [0, 1], { ...clamp, easing: back });
        const x = k % 2 ? 790 : 290;
        const y = 640 + Math.floor(k / 2) * 330;
        return (
          <div key={it.k} style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p), display: "flex", flexDirection: "column", alignItems: "center", gap: 14, rotate: `${Math.sin(f / 9 + k) * 4}deg` }}>
            <Flag kind={it.k} size={240} />
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 42, color: INK, background: "#FFFFFF", padding: "4px 16px", borderRadius: 12, whiteSpace: "nowrap" }}>{it.t}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
const LaHaya: React.FC = () => {
  const f = useCurrentFrame();
  const hit = Math.abs(Math.sin(f / 7));
  return (
    <AbsoluteFill>
      <World env="boveda" cam={path(f, [0, 2.2, 7], [0, 1.8, 5.5], 80)} look={[0, 1.3, 0]} ambient={1.1}>
        <mesh position={[0, 1.2, -1.5]}>
          <boxGeometry args={[4, 2.4, 0.4]} />
          <M c="#E9D8BE" />
        </mesh>
        {[-1.5, -0.5, 0.5, 1.5].map((x) => (
          <mesh key={x} position={[x, 1.2, -1.1]}>
            <cylinderGeometry args={[0.15, 0.15, 2.4, 16]} />
            <M c="#F4F1EA" />
          </mesh>
        ))}
        <mesh position={[0, 2.7, -1.3]} rotation={[0, 0, 0]}>
          <coneGeometry args={[2.4, 0.8, 4]} />
          <M c="#CDB28A" />
        </mesh>
        <group position={[0.4, 0.9 + hit * 0.3, 0.8]} rotation={[0, 0, -0.4 - hit * 0.5]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 0.45, 16]} />
            <M c="#6B4226" />
          </mesh>
          <mesh position={[0.25, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.035, 0.5, 8]} />
            <M c="#6B4226" />
          </mesh>
        </group>
        <mesh position={[0, 0.45, 0.8]}>
          <boxGeometry args={[2, 0.9, 0.8]} />
          <M c="#5A3A22" />
        </mesh>
      </World>
      <Text3D text="corte de La Haya" y={330} size={120} color="#FFFFFF" at={2} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 8. First pieces (2025) ----------
const Extraccion: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [10, 110], [0.4, 3.2], clamp);
  return (
    <AbsoluteFill>
      <World env="archivo" cam={[2.4, up + 0.6, 4.6]} look={[0, up, 0]} floor={null} ambient={0.6}>
        <Wreck />
        <mesh position={[0, up + 2.5, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 5, 6]} />
          <M c="#C9CED6" />
        </mesh>
        <Cannon3D position={[0, up, 0]} rot={[0, 0.4, 0]} scale={0.5} green />
        <spotLight position={[1.5, up + 2, 2]} angle={0.5} penumbra={0.6} intensity={50} distance={8} color="#DFF6FF" />
      </World>
      <Underwater />
      <Text3D text="2025" y={330} size={180} color="#F2C230" side="#5A3A00" at={0} enter="spin" />
      <Typed text="las primeras piezas suben" y={500} size={58} at={10} />
    </AbsoluteFill>
  );
};
const Piezas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={path(f, [-0.8, 2.6, 7.2], [0.8, 2.3, 6.2], 120)} look={[0, 0.9, 0]}>
        {[-1.6, 0, 1.6].map((x) => (
          <mesh key={x} position={[x, 0.4, 0]}>
            <cylinderGeometry args={[0.45, 0.5, 0.8, 32]} />
            <M c="#FFFFFF" />
          </mesh>
        ))}
        <Cannon3D position={[-1.6, 1.1, 0]} rot={[0, f * 0.03, 0]} scale={0.35} green />
        <group position={[0, 1.0, 0]} rotation={[0, f * 0.03, 0]}>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.28, 0.2, 0.3, 24]} />
            <M c="#F4F7FA" r={0.2} />
          </mesh>
          <mesh position={[0, 0.12, 0.281]}>
            <boxGeometry args={[0.3, 0.06, 0.01]} />
            <M c="#2F5BEA" />
          </mesh>
        </group>
        {[0, 1, 2].map((k) => (
          <mesh key={k} position={[1.6 + (k - 1) * 0.25, 0.95 + k * 0.08, 0]} rotation={[Math.PI / 2, f * 0.05 + k, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.03, 10]} />
            <M c="#C9B27A" m={0.7} r={0.3} />
          </mesh>
        ))}
      </World>
      <Letters text="UN CAÑÓN" y={300} size={100} color="#FFFFFF" at={0} x={300} />
      <Letters text="UNA TAZA" y={420} size={100} color="#BFE6FF" at={s(1.0)} x={760} />
      <Letters text="3 MONEDAS" y={540} size={100} color={GOLD} at={s(2.4)} />
    </AbsoluteFill>
  );
};

// ---------- 9. Zen: Cartagena ----------
const SigueBajo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="archivo" cam={[interpolate(f, [0, 60], [4, 2], clamp), interpolate(f, [0, 60], [1.2, 3.4], clamp), 6]} look={[0, 0.6, 0]} floor={null} ambient={0.7}>
        <Wreck />
      </World>
      <Underwater />
      <Text3D text="sigue bajo el mar" y={330} size={120} color="#BFE6FF" side="#06324A" at={2} enter="flip" />
    </AbsoluteFill>
  );
};
const Cartagena: React.FC = () => {
  const f = useCurrentFrame();
  const houses = ["#F2C230", "#E5412D", "#2F9E8F", "#EC4899", "#5EC8F2", "#F28C28"];
  return (
    <AbsoluteFill>
      <World env="calle" cam={path(f, [-5, 3.6, 12], [-1.5, 3.0, 10], 110)} look={[0.4, 1.4, 0]} floor="#D9C9A0">
        {/* the wall */}
        <mesh position={[0, 0.6, 1.2]}>
          <boxGeometry args={[9, 1.2, 0.8]} />
          <M c="#C9B48A" />
        </mesh>
        {Array.from({ length: 12 }, (_, k) => (
          <mesh key={k} position={[-4.2 + k * 0.76, 1.32, 1.2]}>
            <boxGeometry args={[0.4, 0.25, 0.8]} />
            <M c="#BFA97E" />
          </mesh>
        ))}
        {houses.map((c, k) => (
          <group key={k} position={[-3.6 + k * 1.45, 0, -0.6]}>
            <mesh position={[0, 1.2, 0]}>
              <boxGeometry args={[1.3, 2.4, 1.2]} />
              <M c={c} />
            </mesh>
            <mesh position={[0, 1.5, 0.65]}>
              <boxGeometry args={[0.9, 0.12, 0.25]} />
              <M c="#6B4226" />
            </mesh>
            <mesh position={[0, 2.5, 0]}>
              <boxGeometry args={[1.4, 0.1, 1.3]} />
              <M c="#B5482A" />
            </mesh>
          </group>
        ))}
        {/* clock tower */}
        <group position={[3.0, 0, -1.8]}>
          <mesh position={[0, 1.8, 0]}>
            <boxGeometry args={[1.0, 3.6, 1.0]} />
            <M c="#F4E8C8" />
          </mesh>
          <mesh position={[0, 3.0, 0.51]}>
            <cylinderGeometry args={[0.3, 0.3, 0.02, 24]} />
            <M c="#FFFFFF" />
          </mesh>
          <mesh position={[0, 3.9, 0]}>
            <coneGeometry args={[0.6, 0.6, 4]} />
            <M c="#B5482A" />
          </mesh>
        </group>
      </World>
      <Text3D text="Cartagena" y={330} size={170} color="#FFFFFF" at={0} enter="spin" />
      <Typed text="la ciudad que lo esperaba" y={500} size={58} color={ZEN.lime} at={10} />
    </AbsoluteFill>
  );
};
const Islas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={path(f, [0, 4, 11], [1.5, 2.4, 7.5], 120)} look={[0, 0.6, 0]} floor={null}>
        <Sea color="#2FB5C8" />
        {[
          [-2.4, -2],
          [2.2, -3],
          [0, 0],
        ].map(([x, z], k) => (
          <group key={k} position={[x, 0, z]}>
            <mesh position={[0, 0.05, 0]} scale={[1.6, 0.25, 1.1]}>
              <sphereGeometry args={[1, 24, 12]} />
              <M c="#F2E2B0" />
            </mesh>
            {[-0.4, 0.4].map((px) => (
              <group key={px} position={[px, 0.2, 0]} rotation={[0, 0, px * 0.3]}>
                <mesh position={[0, 0.6, 0]}>
                  <cylinderGeometry args={[0.05, 0.07, 1.2, 8]} />
                  <M c="#8A5A3A" />
                </mesh>
                {[0, 1, 2, 3].map((j) => (
                  <mesh key={j} position={[0, 1.2, 0]} rotation={[0, (j * Math.PI) / 2, 0.9]}>
                    <boxGeometry args={[0.7, 0.04, 0.2]} />
                    <M c="#2E9E4A" />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        ))}
        <group position={[interpolate(f, [0, 120], [-3, 2], clamp), 0.1, 2]}>
          <mesh>
            <boxGeometry args={[1.0, 0.2, 0.4]} />
            <M c="#FFFFFF" />
          </mesh>
          <Toy position={[0, 0.1, 0]} {...TRAVEL1} anim="wave" scale={0.35} />
          <Toy position={[0.3, 0.1, 0]} {...TRAVEL2} anim="jump" scale={0.35} phase={4} />
        </group>
      </World>
      <Text3D text="Barú y el Rosario" y={330} size={120} color="#FFFFFF" at={2} enter="swing" />
    </AbsoluteFill>
  );
};
const ZenPlanes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={path(f, [0.8, 1.2, 7.2], [-0.6, 1.2, 6.2], 120)} look={[0, 1.6, 0]}>
        <Toy position={[0, 0, 0]} {...AGENT} anim="wave" />
        <Galleon3D position={[-2.4, 0, -2.6]} rotY={0.6} scale={0.45} />
        <Confetti count={20} area={2} top={3.5} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 300, translate: "-50% -50%", scale: String(interpolate(f, [0, 12], [0, 1], { ...clamp, easing: back })), borderRadius: "50%", border: "8px solid #FFFFFF", boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>
        <Logo size={200} />
      </div>
      <Text3D text="los mejores planes" y={530} size={110} color="#FFFFFF" at={6} enter="swing" />
      <Typed text="te cotiza una persona" y={650} size={60} color={ZEN.lime} at={s(2.8)} />
    </AbsoluteFill>
  );
};
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
  </AbsoluteFill>
);

// Last step: the contact card takes the end hold, so it stays ~5 s on screen.
const ZW = cutsAt(9, ["pero", "y", "En", "Escríbenos"]);
const ZEN_STEP_S = (Math.ceil(((voice.seconds[9] as number) / 1.2) * 30) + 6 + 90) / 30;
const zenBefore = (ZW[0] + ZW[1] + ZW[2] + ZW[3]) / 1.2;

export const ZenGaleon = makeSerieVideo({
  voice,
  voiceFolder: "zen-galeon",
  rate: 1.2,
  listOf: 3,
  giftStep: 9,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["iris", "whip", "zoom", "slide", "flash", "cube", "wipe", "zoom", "push", "clock"],
  brand: { Bug: ZenBug, highlight: ZEN.lime, captionBox: "rgba(15,30,22,0.8)", base: "#06121E" },
  steps: [
    { name: "Arranque", shots: shotsOf(0, [MarCaribe, Baru, GaleonHero, MasRico], ["Frente", "navega", "barco"]) },
    { name: "La carga", shots: shotsOf(1, [RutaPortobelo, Bodega, GuerraEspana, Valor], ["cargado", "para", "Hoy"]) },
    { name: "Los ingleses", shots: shotsOf(2, [Catalejo, Ingleses], ["Barcos"]) },
    { name: "La batalla", shots: shotsOf(3, [AlAtardecer, Canonazos, DeNoche, Explota, SeHunde], ["Cañonazos", "hasta", "explota", "y"]) },
    { name: "El costo", shots: shotsOf(4, [SoloOnce, AlFondo], ["Y"]) },
    { name: "La búsqueda", shots: shotsOf(5, [Trescientos, TodosBuscan, EmpresaUSA, LaPelea], ["todos", "Una", "y"]) },
    { name: "El hallazgo", shots: shotsOf(6, [Robot, Profundidad, ComoSupieron, Delfines], ["a", "Cómo", "Por"]) },
    { name: "¿De quién es?", shots: shotsOf(7, [Reclaman, LaHaya], ["y"]) },
    { name: "Las primeras piezas", shots: shotsOf(8, [Extraccion, Piezas], ["un"]) },
    {
      name: "Zen",
      shots: [
        { C: SigueBajo, w: ZW[0] / 1.2 },
        { C: Cartagena, w: ZW[1] / 1.2 },
        { C: Islas, w: ZW[2] / 1.2 },
        { C: ZenPlanes, w: ZW[3] / 1.2 },
        { C: Contacto, w: ZEN_STEP_S - zenBefore },
      ],
    },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniZenGaleon: React.FC = () => (
  <AbsoluteFill>
    <World env="archivo" cam={[2.2, 1.6, 4.6]} look={[0, 0.7, 0]} floor={null} ambient={0.9}>
      <Seabed />
      <Chest3D position={[0, 0, 0.4]} open={1} scale={1.1} />
      <Cannon3D position={[-1.3, 0.3, -0.4]} rot={[0, 0.5, 0]} scale={0.6} />
      <spotLight position={[1, 3, 2]} angle={0.6} penumbra={0.6} intensity={60} distance={10} color="#FFE8B0" />
    </World>
    <Underwater />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,18,30,0.75) 0%, rgba(6,18,30,0.3) 40%, rgba(6,18,30,0) 55%)" }} />
    <Center top={220} style={{ ...big(96, "#FFFFFF") }}>Galeón</Center>
    <Center top={320} style={{ ...big(150, GOLD) }}>San José</Center>
    <Center top={490} style={{ ...big(70, "#BFE6FF") }}>el santo grial</Center>
    <Center top={570} style={{ ...big(70, "#BFE6FF") }}>de los naufragios</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: "6px solid #FFFFFF" }}>
        <Logo size={120} />
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
