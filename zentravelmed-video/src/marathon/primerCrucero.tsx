// STYLE A version (3D toys) of the first-cruise video, replaced on 2026-11-29 by primerCruceroPapel.tsx
// (style B). Not registered in Root; kept for its reusable 3D props: Ship3D, Sea, Dock, Suitcase, Pool.
// Zen Travel Medellín · "5 trucos para tu primer crucero" (2026-11-29).
// Uses the series template (varied transitions, big numbers, gift badge) with Zen's own mark.
// Worlds: open sea, the port, a cabin, the pool deck, the buffet, a bar at night, the phone,
// a port at sunset, a cutaway of the ship, the packing list, the advisor chat, the airport.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Logo } from "../components/Logo";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-primer-crucero.json";
import { clamp, pop } from "../tanosoft/gitgithub";
import { Confetti, orbit, ramp, Sparks, Toy, V3 } from "../tanosoft/led/kit3d";
import { Sky, Tag, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";
import { AdvisorChat, RobotFrustration } from "./Scenes";

const INK = "#0B2E1A";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 700, fontSize: size, color, ...outline(Math.max(4, Math.round(size / 9))) });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", ...style }}>{children}</div>
);

// Travellers (Toy props)
const ANA = { shirt: "#FF6B4A", hair: "#3A2618", skin: "#C98B5E" } as const;
const LUIS = { shirt: "#2B6CB0", hair: "#1B1B1F", skin: "#E7B58C" } as const;
const MAMA = { shirt: "#F2B84B", hair: "#6B3A1E", skin: "#EBC29C" } as const;
const PORTER = { shirt: "#FFFFFF", hair: "#1B1B1F", skin: "#B98058", tie: "#1F3A5F" } as const;
const ASESORA = { shirt: ZEN.green, hair: "#6B3A1E", skin: "#EBC29C" } as const;

// ---------- 3D props ----------
const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);

export const Sea: React.FC<{ color?: string }> = ({ color = "#2E86C1" }) => {
  const f = useCurrentFrame();
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 0]}>
        <planeGeometry args={[80, 80]} />
        <M c={color} r={0.35} m={0.1} />
      </mesh>
      {Array.from({ length: 26 }, (_, i) => {
        const x = ((random(`wx${i}`) * 24 - f * 0.03) % 24) - 12;
        const z = random(`wz${i}`) * 14 - 9;
        return (
          <mesh key={i} position={[x, 0.01, z]} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[0.7, 0.06]} />
            <meshBasicMaterial color="#FFFFFF" transparent opacity={0.5 + 0.4 * Math.sin(f / 8 + i)} />
          </mesh>
        );
      })}
    </group>
  );
};

// A cruise ship, bow to +x. `rock` = how much it rolls.
export const Ship3D: React.FC<{ position?: V3; rotY?: number; scale?: number; rock?: number; children?: React.ReactNode; antenna?: boolean }> = ({
  position = [0, 0, 0],
  rotY = 0,
  scale = 1,
  rock = 0.02,
  children,
  antenna,
}) => {
  const f = useCurrentFrame();
  const tiers = [
    { y: 1.1, w: 4.0, d: 1.1 },
    { y: 1.5, w: 3.5, d: 1.0 },
    { y: 1.9, w: 2.8, d: 0.9 },
  ];
  return (
    <group position={position} rotation={[Math.sin(f / 16) * rock, rotY, Math.sin(f / 22) * rock * 0.5]} scale={scale}>
      {/* hull */}
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[4.6, 0.4, 1.3]} />
        <M c="#1F3A5F" />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[4.6, 0.5, 1.3]} />
        <M c="#FFFFFF" r={0.3} />
      </mesh>
      <mesh position={[2.3, 0.45, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.92, 0.9, 0.92]} />
        <M c="#FFFFFF" r={0.3} />
      </mesh>
      <mesh position={[2.3, 0.2, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.93, 0.41, 0.93]} />
        <M c="#1F3A5F" />
      </mesh>
      {/* decks with windows */}
      {tiers.map((t, k) => (
        <group key={k}>
          <mesh position={[-0.2, t.y - 0.1, 0]}>
            <boxGeometry args={[t.w, 0.4, t.d]} />
            <M c="#FFFFFF" r={0.3} />
          </mesh>
          {Array.from({ length: Math.floor(t.w / 0.28) }, (_, i) => (
            <mesh key={i} position={[-0.2 - t.w / 2 + 0.2 + i * 0.28, t.y - 0.1, t.d / 2 + 0.005]}>
              <planeGeometry args={[0.16, 0.16]} />
              <M c="#2C6E9E" r={0.2} e="#7FCBF2" ei={0.25} />
            </mesh>
          ))}
        </group>
      ))}
      {/* lifeboats */}
      {[-1.2, -0.4, 0.4, 1.2].map((x) => (
        <mesh key={x} position={[x, 0.95, 0.62]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.07, 0.3, 4, 8]} />
          <M c="#FF8A2A" />
        </mesh>
      ))}
      {/* funnel */}
      <mesh position={[-1.0, 2.35, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.6, 20]} />
        <M c="#D93B3B" />
      </mesh>
      <mesh position={[-1.0, 2.68, 0]}>
        <cylinderGeometry args={[0.225, 0.225, 0.08, 20]} />
        <M c="#1B1B1F" />
      </mesh>
      {antenna ? (
        <group position={[0.6, 2.1, 0]}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.7, 8]} />
            <M c="#C7CDD2" m={0.6} />
          </mesh>
          <mesh position={[0, 0.75, 0]}>
            <sphereGeometry args={[0.07, 12, 8]} />
            <M c="#E53935" e="#E53935" ei={0.5 + 0.5 * Math.sin(f / 4)} />
          </mesh>
        </group>
      ) : null}
      {children}
    </group>
  );
};

export const Suitcase: React.FC<{ position?: V3; rotation?: V3; scale?: number; color?: string; tag?: boolean }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#E53935", tag }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[0, 0.42, 0]}>
      <boxGeometry args={[0.6, 0.8, 0.3]} />
      <M c={color} r={0.4} />
    </mesh>
    {[-0.15, 0.15].map((x) => (
      <mesh key={x} position={[x, 0.42, 0.155]}>
        <boxGeometry args={[0.05, 0.78, 0.01]} />
        <M c="#1B1B1F" />
      </mesh>
    ))}
    <mesh position={[0, 0.9, 0]}>
      <torusGeometry args={[0.1, 0.025, 8, 16, Math.PI]} />
      <M c="#1B1B1F" />
    </mesh>
    {[-0.22, 0.22].map((x) => (
      <mesh key={x} position={[x, 0.03, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.06, 12]} />
        <M c="#1B1B1F" />
      </mesh>
    ))}
    {tag ? (
      <mesh position={[0.32, 0.7, 0.05]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.04, 0.22, 0.14]} />
        <M c={ZEN.lime} />
      </mesh>
    ) : null}
  </group>
);

export const Dock: React.FC<{ width?: number }> = ({ width = 9 }) => (
  <group>
    <mesh position={[0, 0.15, 2.2]}>
      <boxGeometry args={[width, 0.3, 2.6]} />
      <M c="#9AA3AB" r={0.9} />
    </mesh>
    <mesh position={[0, 0.31, 1.0]}>
      <boxGeometry args={[width, 0.02, 0.12]} />
      <M c="#F2B84B" />
    </mesh>
    {[-3, -1, 1, 3].map((x) => (
      <mesh key={x} position={[x, 0.45, 1.1]}>
        <cylinderGeometry args={[0.08, 0.1, 0.3, 12]} />
        <M c="#1B1B1F" />
      </mesh>
    ))}
  </group>
);

export const Pool: React.FC<{ splash?: number }> = ({ splash = 0 }) => (
  <group>
    <mesh position={[0, 0.15, 0]}>
      <boxGeometry args={[3.2, 0.3, 1.8]} />
      <M c="#FFFFFF" r={0.4} />
    </mesh>
    <mesh position={[0, 0.31, 0]} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[2.9, 1.5]} />
      <M c="#3FC1E8" r={0.15} e="#3FC1E8" ei={0.2} />
    </mesh>
    {splash > 0
      ? Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const r = 0.2 + splash * 0.7;
          return (
            <mesh key={i} position={[Math.cos(a) * r, 0.35 + Math.sin(splash * Math.PI) * 0.9 * (0.6 + random(`sp${i}`) * 0.4), Math.sin(a) * r * 0.6]}>
              <sphereGeometry args={[0.06, 8, 6]} />
              <meshBasicMaterial color="#DFF6FF" />
            </mesh>
          );
        })
      : null}
  </group>
);

const Lounger: React.FC<{ position: V3; color?: string }> = ({ position, color = ZEN.lime }) => (
  <group position={position}>
    <mesh position={[0, 0.25, 0]} rotation={[0, 0, 0.12]}>
      <boxGeometry args={[1.1, 0.06, 0.45]} />
      <M c={color} />
    </mesh>
    <mesh position={[0.55, 0.42, 0]} rotation={[0, 0, 0.9]}>
      <boxGeometry args={[0.45, 0.06, 0.45]} />
      <M c={color} />
    </mesh>
  </group>
);

const Table: React.FC<{ position?: V3; w?: number; cloth?: string; children?: React.ReactNode }> = ({ position = [0, 0, 0], w = 3, cloth = "#FFFFFF", children }) => (
  <group position={position}>
    <mesh position={[0, 0.85, 0]}>
      <boxGeometry args={[w, 0.08, 0.9]} />
      <M c={cloth} />
    </mesh>
    <mesh position={[0, 0.45, 0.4]}>
      <boxGeometry args={[w, 0.8, 0.04]} />
      <M c={cloth} />
    </mesh>
    <group position={[0, 0.9, 0]}>{children}</group>
  </group>
);

const Dish: React.FC<{ position: V3; food: string }> = ({ position, food }) => (
  <group position={position}>
    <mesh position={[0, 0.03, 0]}>
      <cylinderGeometry args={[0.28, 0.24, 0.06, 24]} />
      <M c="#E9EEF2" m={0.3} />
    </mesh>
    <mesh position={[0, 0.12, 0]}>
      <sphereGeometry args={[0.18, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <M c={food} r={0.8} />
    </mesh>
  </group>
);

const Glass: React.FC<{ position: V3; drink: string }> = ({ position, drink }) => (
  <group position={position}>
    <mesh position={[0, 0.2, 0]}>
      <cylinderGeometry args={[0.13, 0.08, 0.36, 18]} />
      <meshStandardMaterial color={drink} transparent opacity={0.85} />
    </mesh>
    <mesh position={[0.06, 0.45, 0]} rotation={[0, 0, -0.3]}>
      <cylinderGeometry args={[0.012, 0.012, 0.35, 6]} />
      <M c="#FFFFFF" />
    </mesh>
    <mesh position={[0.12, 0.38, 0]}>
      <sphereGeometry args={[0.05, 10, 8]} />
      <M c="#FF8A2A" />
    </mesh>
  </group>
);

// ---------- 1. Hook ----------
const ShipHook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World env="azul" floor={null} cam={orbit(0.7 - f * 0.01, 9, 3.2)} look={[0, 1.2, 0]}>
      <Sea />
      <Ship3D position={[0, 0, 0]} rotY={0.2}>
        <Toy position={[0.8, 2.0, 0.15]} scale={0.32} {...ANA} anim="wave" />
        <Toy position={[1.2, 2.0, 0.15]} scale={0.32} {...LUIS} anim="jump" phase={6} />
      </Ship3D>
    </World>
  );
};

const FiveTitle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Center top={430} style={{ ...label(56), opacity: pop(f, 0) }}>
        Tu primer crucero
      </Center>
      <Center top={540} style={{ ...big(420, ZEN.lime), scale: String(interpolate(f, [2, 9], [2.6, 1], clamp)), opacity: f > 2 ? 1 : 0 }}>
        5
      </Center>
      <Center top={980} style={{ ...big(120), opacity: pop(f, 10) }}>
        trucos
      </Center>
      {["🚢", "🧳", "🍹", "📱", "⏰"].map((e, i) => (
        <div key={e} style={{ position: "absolute", left: 110 + i * 190, top: 1200, fontSize: 100, opacity: pop(f, 14 + i * 3), translate: `0px ${Math.sin(f / 6 + i) * 10}px` }}>
          {e}
        </div>
      ))}
    </AbsoluteFill>
  );
};

const FourSecret: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={lerp(f, [0, 1.6, 5.2], [0, 1.5, 4.0])} look={[0, 1.2, 0]}>
        <Toy position={[0, 0, 0]} {...MAMA} mood="shock" anim={f > 8 ? "shake" : "idle"} />
        <Sparks origin={[0, 1.8, 0]} start={8} count={30} color={ZEN.lime} seed="fs" speed={0.1} />
      </World>
      <Center top={330} style={{ ...big(150, ZEN.lime), opacity: pop(f, 2) }}>
        El #4
      </Center>
      <Center top={500} style={{ ...label(62), opacity: pop(f, 10) }}>
        casi nadie lo sabe 🤫
      </Center>
    </AbsoluteFill>
  );
};

const lerp = (f: number, a: V3, b: V3, d = 60): V3 => {
  const t = ramp(f, 0, d);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
};

// ---------- 2. Gift promise ----------
const ZenGift: React.FC<{ open?: number; wiggle?: boolean; position?: V3 }> = ({ open = 0, wiggle, position = [0, 0, 0] }) => {
  const f = useCurrentFrame();
  const hop = wiggle ? Math.abs(Math.sin(f / 5)) * 0.18 : 0;
  return (
    <group position={[position[0], position[1] + hop, position[2]]} rotation={[0, 0.5, wiggle ? Math.sin(f / 2.5) * 0.08 : 0]}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <M c={ZEN.green} />
      </mesh>
      {[0, Math.PI / 2].map((r) => (
        <mesh key={r} position={[0, 0.5, 0]} rotation={[0, r, 0]}>
          <boxGeometry args={[1.02, 1.0, 0.16]} />
          <M c={ZEN.lime} />
        </mesh>
      ))}
      <group position={[open * 0.6, 1.0 + open * 1.4, 0]} rotation={[0, 0, -open * 0.9]}>
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[1.12, 0.18, 1.12]} />
          <M c="#1F7A45" />
        </mesh>
        {([-1, 1] as const).map((s) => (
          <mesh key={s} position={[s * 0.18, 0.28, 0]} rotation={[0, 0, s * 0.6]}>
            <torusGeometry args={[0.16, 0.05, 8, 20]} />
            <M c={ZEN.lime} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

const GiftDock: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" floor={null} cam={orbit(-0.3 + f * 0.008, 6.5, 2.4)} look={[0, 0.9, 1.6]}>
        <Sea color="#4A5E8A" />
        <Dock />
        <ZenGift wiggle position={[0, 0.3, 2.0]} />
        <Sparks origin={[0, 1.7, 2.0]} loop={16} count={12} color={ZEN.lime} seed="gd" speed={0.04} />
      </World>
      <Tag x={540} y={560} text="Al final del video" at={8} bg={ZEN.green} color="#FFFFFF" size={54} />
    </AbsoluteFill>
  );
};

const ListTease: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <div style={{ position: "absolute", left: 150, right: 150, top: 420, height: 820, background: "#FFFFFF", borderRadius: 14, rotate: "-3deg", boxShadow: "0 30px 60px rgba(0,0,0,0.25)", padding: 50, boxSizing: "border-box" }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 62, color: ZEN.green }}>Lista para empacar</div>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 40, filter: "blur(9px)" }}>
            <div style={{ width: 50, height: 50, borderRadius: 10, border: `5px solid ${ZEN.green}` }} />
            <div style={{ height: 28, width: 300 + random(`lt${i}`) * 200, borderRadius: 14, background: "#C9D2D7" }} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", fontSize: 220, scale: String(0.6 + 0.4 * pop(f, 6)), rotate: `${Math.sin(f / 4) * 6}deg` }}>🔒</div>
    </AbsoluteFill>
  );
};

// ---------- 3. Carry-on ----------
const CarryOnHero: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="rosa" cam={orbit(0.5 - f * 0.012, 4.6, 1.6)} look={[0, 0.9, 0]}>
        <Toy position={[-0.5, 0, 0]} rotY={0.3} {...ANA} anim="walk" />
        <Suitcase position={[0.35, 0, 0.2]} scale={0.9} color="#3D7BD9" />
      </World>
      <Tag x={540} y={520} text="Maleta de mano" at={6} bg="#3D7BD9" color="#FFFFFF" size={60} />
    </AbsoluteFill>
  );
};

const PortDrop: React.FC = () => {
  const f = useCurrentFrame();
  const move = ramp(f, 20, 60);
  return (
    <AbsoluteFill>
      <World env="calle" floor={null} cam={[0.5, 2.4, 8.6]} look={[0, 1.2, 1.2]}>
        <Sea />
        <Ship3D position={[0, 0, -1.6]} scale={1.3} rock={0.005} />
        <Dock width={14} />
        <Toy position={[-1.2, 0.3, 2.4]} rotY={0.6} {...LUIS} anim={f < 20 ? "point" : "wave"} />
        <Toy position={[1.1, 0.3, 2.2]} rotY={-0.5} {...PORTER} anim="carry" />
        <Suitcase position={[interpolate(move, [0, 1], [-0.4, 0.6]), 0.3, 2.5]} color="#E53935" tag />
      </World>
      <Tag x={760} y={640} text="Camarote 8241" at={10} bg={ZEN.lime} color={INK} size={46} />
    </AbsoluteFill>
  );
};

const CabinWait: React.FC = () => {
  const f = useCurrentFrame();
  const hours = Math.floor(interpolate(f, [0, 70], [0, 5], clamp));
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.8, 5.2]} look={[0, 1.0, 0]}>
        {/* the cabin: bed and an empty corner */}
        <mesh position={[0, 1.6, -1.2]}>
          <boxGeometry args={[6, 3.2, 0.1]} />
          <M c="#E6F2F8" />
        </mesh>
        <mesh position={[1.2, 1.7, -1.14]}>
          <planeGeometry args={[1.4, 1.0]} />
          <M c="#7FCBF2" e="#7FCBF2" ei={0.3} />
        </mesh>
        <mesh position={[-0.8, 0.3, -0.3]}>
          <boxGeometry args={[2.0, 0.5, 1.6]} />
          <M c="#FFFFFF" />
        </mesh>
        <mesh position={[-0.8, 0.58, -0.3]}>
          <boxGeometry args={[2.0, 0.08, 1.6]} />
          <M c={ZEN.green} />
        </mesh>
        <Toy position={[1.0, 0, 0.4]} rotY={-0.4} {...LUIS} mood="sad" anim="shrug" />
      </World>
      <Center top={340} style={{ ...label(54), opacity: pop(f, 2) }}>
        ¿Y mi maleta?
      </Center>
      <Center top={430} style={{ ...big(130, ZEN.lime) }}>+{hours} h ⏳</Center>
    </AbsoluteFill>
  );
};

const CarryItems: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    { e: "🛂", t: "Pasaporte" },
    { e: "💊", t: "Medicamentos" },
    { e: "👙", t: "Vestido de baño" },
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #3D7BD9 0%, #9EC5E8 100%)" }}>
      {/* open suitcase seen from above */}
      <div style={{ position: "absolute", left: 140, right: 140, top: 760, height: 520, background: "#1F4E8C", borderRadius: 40, border: "10px solid #10294A" }} />
      <div style={{ position: "absolute", left: 140, right: 140, top: 300, height: 440, background: "#2F63A8", borderRadius: 40, border: "10px solid #10294A", rotate: "-2deg" }} />
      {items.map((it, i) => {
        const p = pop(f, 6 + i * 16);
        return (
          <div
            key={it.t}
            style={{
              position: "absolute",
              left: 170 + i * 250,
              top: interpolate(p, [0, 1], [180, 820]),
              width: 240,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: p,
              rotate: `${(i - 1) * 8}deg`,
            }}
          >
            <div style={{ fontSize: 150 }}>{it.e}</div>
            <div style={{ ...label(38), textAlign: "center" }}>{it.t}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const PoolJump: React.FC = () => {
  const f = useCurrentFrame();
  const jump = ramp(f, 6, 30);
  const y = 1.0 + Math.sin(jump * Math.PI) * 1.4 - jump * 1.0;
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.3, 6.4, 3.0)} look={[0, 0.6, 0]} floor="#D9C9A8">
        <Pool splash={ramp(f, 28, 50)} />
        {f < 32 ? <Toy position={[-1.8 + jump * 1.8, y, 0]} scale={0.8} {...ANA} anim="jump" /> : <Toy position={[0, 0.0, 0]} scale={0.8} {...ANA} anim="wave" />}
        <Lounger position={[-2.4, 0, 1.4]} />
        <Lounger position={[2.0, 0, 1.4]} color="#FF8A2A" />
      </World>
      <Center top={350} style={{ ...big(96, ZEN.lime), opacity: pop(f, 30) }}>
        ¡Desde el día 1!
      </Center>
    </AbsoluteFill>
  );
};

// ---------- 4. What you pay ----------
const NotAll: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FF8A2A 0%, #FFD08A 100%)" }}>
      <Center top={520} style={{ ...big(130), opacity: pop(f, 0) }}>
        No todo
      </Center>
      <Center top={680} style={{ ...big(130), opacity: pop(f, 6) }}>
        está incluido
      </Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontSize: 220, opacity: pop(f, 14), rotate: `${Math.sin(f / 5) * 8}deg` }}>🧾</div>
    </AbsoluteFill>
  );
};

const Buffet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="restaurante" cam={orbit(-0.2 + f * 0.006, 5.4, 2.6)} look={[0, 0.9, 0]}>
        <Table w={3.4} cloth="#FFFFFF">
          <Dish position={[-1.2, 0, 0]} food="#F2B84B" />
          <Dish position={[-0.4, 0, 0.1]} food="#7BBF7A" />
          <Dish position={[0.4, 0, 0]} food="#E07A3A" />
          <Dish position={[1.2, 0, 0.1]} food="#F0D9A8" />
        </Table>
        <Toy position={[0.4, 0, -0.9]} {...MAMA} anim="serve" />
      </World>
      <Tag x={540} y={500} text="Bufé y restaurante principal ✓" at={6} bg={ZEN.green} color="#FFFFFF" size={46} />
    </AbsoluteFill>
  );
};

const Drinks: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0, 1.7, 4.4]} look={[0, 1.1, 0]}>
        <Table w={3} cloth="#5A2A5E">
          <Glass position={[-0.9, 0, 0]} drink="#FF6B8A" />
          <Glass position={[-0.3, 0, 0.1]} drink="#3FC1E8" />
          <Glass position={[0.3, 0, 0]} drink="#F2B84B" />
          <Glass position={[0.9, 0, 0.1]} drink="#7BBF7A" />
        </Table>
        <pointLight position={[0, 2.5, 1]} color="#FF6BD5" intensity={4} distance={6} />
        <Toy position={[0, 0, -0.9]} {...PORTER} anim="serve" />
      </World>
      <Center top={340} style={{ ...label(52), opacity: pop(f, 2) }}>
        Restaurantes especiales y bebidas
      </Center>
      <Center top={430} style={{ ...big(110, "#FF6B8A"), opacity: pop(f, 10), rotate: "-3deg" }}>
        se pagan aparte 💳
      </Center>
    </AbsoluteFill>
  );
};

const AskFirst: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0.2, 1.6, 4.6]} look={[0, 1.2, 0]}>
        <Toy position={[-0.6, 0, 0]} rotY={0.4} {...LUIS} anim="point" />
        <Toy position={[0.7, 0, 0]} rotY={-0.4} {...ASESORA} anim="wave" phase={8} />
      </World>
      <Tag x={330} y={640} text="¿Qué incluye?" at={4} bg="#FFFFFF" color={INK} size={52} />
      <Center top={340} style={{ ...big(92, ZEN.lime), opacity: pop(f, 30) }}>
        Pregunta antes
      </Center>
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const ZenFollow: React.FC = () => {
  const f = useCurrentFrame();
  const press = f > 40 && f < 52;
  const done = f >= 48;
  return (
    <AbsoluteFill>
      <AnimatedBackground base={`linear-gradient(180deg, ${ZEN.greenDark} 0%, ${ZEN.green} 100%)`} blobs={["#1F7A45", "#0B2E1A", "#5A8F1F"]} patterns={["symbols"]} accent="#FFFFFF" symbols={["✈", "🌴", "🧳", "🗺", "⛵"]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", opacity: pop(f, 0), scale: String(0.6 + 0.4 * pop(f, 0)) }}>
        <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}>
          <Logo size={280} />
        </div>
      </div>
      <Center top={720} style={{ ...big(76), opacity: pop(f, 6) }}>
        Zen Travel Medellín
      </Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: sans,
            fontWeight: 700,
            fontSize: 70,
            padding: "26px 80px",
            borderRadius: 999,
            background: done ? "#FFFFFF" : ZEN.lime,
            color: INK,
            scale: press ? "0.9" : String(0.6 + 0.4 * pop(f, 12)),
            boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
          }}
        >
          {done ? "Siguiendo ✓" : "Seguir"}
        </div>
      </div>
      <div style={{ position: "absolute", left: 640, top: interpolate(f, [20, 42], [1300, 960], clamp), fontSize: 150, rotate: "-20deg" }}>👆</div>
      {done ? (
        <Center top={1130} style={{ ...label(46), opacity: pop(f, 50) }}>
          Un destino nuevo en cada video
        </Center>
      ) : null}
    </AbsoluteFill>
  );
};

const Destinos: React.FC = () => {
  const f = useCurrentFrame();
  const cards = [
    { e: "🏰", t: "Cartagena", bg: "#F2B84B" },
    { e: "🗾", t: "Japón", bg: "#FF9FC2" },
    { e: "🚢", t: "Caribe", bg: "#3FC1E8" },
  ];
  return (
    <AbsoluteFill>
      <Sky env="calle" />
      {cards.map((c, i) => {
        const p = pop(f, i * 7);
        return (
          <div
            key={c.t}
            style={{
              position: "absolute",
              left: 120 + i * 260,
              top: 560 + (i % 2) * 90,
              width: 320,
              height: 420,
              background: c.bg,
              border: "10px solid #FFFFFF",
              borderRadius: 18,
              rotate: `${(i - 1) * 9}deg`,
              translate: `0px ${(1 - p) * 900}px`,
              boxShadow: "0 24px 50px rgba(0,0,0,0.3)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: 170 }}>{c.e}</div>
            <div style={{ ...label(44) }}>{c.t}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 5. Airplane mode ----------
const PhoneBody: React.FC<{ children: React.ReactNode; tilt?: number }> = ({ children, tilt = 0 }) => (
  <div style={{ position: "absolute", left: 270, top: 330, width: 540, height: 1020, borderRadius: 70, background: "#1B1B1F", padding: 22, boxSizing: "border-box", rotate: `${tilt}deg`, boxShadow: "0 30px 70px rgba(0,0,0,0.4)" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 50, background: "#F4F6F8", overflow: "hidden", position: "relative" }}>{children}</div>
  </div>
);

const AirplaneMode: React.FC = () => {
  const f = useCurrentFrame();
  const on = ramp(f, 28, 36);
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <PhoneBody tilt={-4}>
        <div style={{ position: "absolute", top: 120, left: 0, right: 0, textAlign: "center", fontSize: 170, rotate: `${on * 360}deg` }}>✈️</div>
        <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 56, color: INK }}>Modo avión</div>
        <div style={{ position: "absolute", top: 500, left: 140, width: 220, height: 120, borderRadius: 60, background: on > 0.5 ? "#2FA36B" : "#C9D2D7" }}>
          <div style={{ position: "absolute", top: 10, left: 10 + on * 100, width: 100, height: 100, borderRadius: 50, background: "#FFFFFF", boxShadow: "0 4px 12px rgba(0,0,0,0.25)" }} />
        </div>
        <div style={{ position: "absolute", top: 700, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 44, color: on > 0.5 ? "#2FA36B" : "#8A97A0" }}>{on > 0.5 ? "Activado" : "Desactivado"}</div>
      </PhoneBody>
      <Center top={1400} style={{ ...label(54), opacity: pop(f, 4) }}>
        Al zarpar ⚓
      </Center>
    </AbsoluteFill>
  );
};

const ShipAntenna: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" floor={null} cam={orbit(0.9 - f * 0.01, 7, 2.6)} look={[0.4, 1.8, 0]}>
        <Sea color="#13314F" />
        <Ship3D antenna rotY={0.1} />
        {[0, 1, 2].map((i) => {
          const r = ((f / 24 + i / 3) % 1) * 1.6;
          return (
            <mesh key={i} position={[0.6, 2.85, 0]} rotation={[0, 0, 0]}>
              <torusGeometry args={[0.1 + r, 0.015, 6, 40]} />
              <meshBasicMaterial color="#E53935" transparent opacity={1 - r / 1.6} />
            </mesh>
          );
        })}
      </World>
      <Tag x={540} y={520} text="Antena del barco 📡" at={6} bg="#E53935" color="#FFFFFF" size={52} />
    </AbsoluteFill>
  );
};

const RoamingBill: React.FC = () => {
  const f = useCurrentFrame();
  const signs = Math.min(8, 1 + Math.floor(f / 6));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #5A1A1A 0%, #D93B3B 100%)" }}>
      <div style={{ position: "absolute", left: 200, right: 200, top: 300, height: 260 + signs * 90, background: "#FFFFFF", borderRadius: "10px 10px 0 0", padding: 40, boxSizing: "border-box", rotate: "2deg" }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 50, color: INK }}>Roaming en alta mar</div>
        {Array.from({ length: signs }, (_, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", fontFamily: sans, fontSize: 44, color: "#55707F", marginTop: 26 }}>
            <span>Datos 📶</span>
            <span style={{ color: "#D93B3B", fontWeight: 700 }}>$$$</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 90, top: 1250, fontSize: 200, rotate: `${Math.sin(f / 2) * 10}deg` }}>😱</div>
    </AbsoluteFill>
  );
};

const WifiBoard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0, 1.5, 4.2]} look={[0, 1.1, 0]}>
        <Lounger position={[-0.2, 0, 0.2]} />
        <Toy position={[0.4, 0, 0.6]} rotY={-0.3} {...MAMA} anim="jump" />
      </World>
      <Center top={340} style={{ fontSize: 220, scale: String(0.6 + 0.4 * pop(f, 0)) }}>📶</Center>
      <Center top={600} style={{ ...big(100, ZEN.lime), opacity: pop(f, 6) }}>
        Wifi de a bordo
      </Center>
    </AbsoluteFill>
  );
};

// ---------- 6. The ship does not wait ----------
const SecretFour: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="rosa" cam={lerp(f, [0, 1.5, 4.8], [0, 1.45, 3.6])} look={[0, 1.2, 0]}>
        <Toy {...LUIS} mood="shock" anim={f > 10 ? "shake" : "idle"} />
        <Sparks origin={[0, 1.75, 0]} start={10} count={40} color={ZEN.lime} seed="s4" speed={0.12} />
        {f > 10 ? <Confetti count={30} area={2} top={3} /> : null}
      </World>
      <Center top={340} style={{ ...label(54), opacity: pop(f, 4) }}>
        El que casi nadie sabe
      </Center>
    </AbsoluteFill>
  );
};

const ShipLeaves: React.FC = () => {
  const f = useCurrentFrame();
  const away = ramp(f, 10, 110);
  return (
    <AbsoluteFill>
      <World env="atardecer" floor={null} cam={[0, 2.2, 8.6]} look={[0, 1.1, 0.5]}>
        <Sea color="#4A5E8A" />
        <Dock width={14} />
        <Ship3D position={[1.5 + away * 5, 0, -2.4 - away * 3]} rotY={-0.25} scale={1.2} rock={0.01} />
        <Toy position={[-2.5 + away * 2.2, 0.3, 2.2]} rotY={Math.PI / 2} {...ANA} mood="shock" anim="walk" />
        <Suitcase position={[-3.0 + away * 2.2, 0.3, 2.5]} scale={0.6} color="#F2B84B" />
      </World>
      <Center top={350} style={{ ...big(100, "#FFFFFF"), opacity: pop(f, 14) }}>
        ¡Se va sin ti!
      </Center>
      <Center top={480} style={{ fontSize: 120, opacity: pop(f, 20) }}>📯</Center>
    </AbsoluteFill>
  );
};

const ClockFace: React.FC<{ h: number; m: number; size: number; color: string }> = ({ h, m, size, color }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <circle cx={100} cy={100} r={92} fill="#FFFFFF" stroke={color} strokeWidth={12} />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={100} y1={18} x2={100} y2={32} stroke={INK} strokeWidth={6} transform={`rotate(${i * 30} 100 100)`} />
    ))}
    <line x1={100} y1={100} x2={100} y2={52} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${h * 30 + m * 0.5} 100 100)`} />
    <line x1={100} y1={100} x2={100} y2={30} stroke={color} strokeWidth={6} strokeLinecap="round" transform={`rotate(${m * 6} 100 100)`} />
    <circle cx={100} cy={100} r={8} fill={INK} />
  </svg>
);

const ShipTime: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1F3A5F 0%, #3D7BD9 100%)" }}>
      <Center top={340} style={{ ...label(60), opacity: pop(f, 0) }}>
        La hora que manda
      </Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, display: "flex", justifyContent: "center", scale: String(0.6 + 0.4 * pop(f, 4)) }}>
        <ClockFace h={4} m={30 + Math.min(f, 40) * 0.05} size={520} color="#2FA36B" />
      </div>
      <Center top={1060} style={{ ...big(110, ZEN.lime), opacity: pop(f, 10) }}>
        la del barco 🚢
      </Center>
    </AbsoluteFill>
  );
};

const TimeVersus: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      {[
        { x: 70, t: "Barco", e: "🚢", h: 4, color: "#2FA36B", ok: true, at: 0 },
        { x: 560, t: "Tu celular", e: "📱", h: 3, color: "#D93B3B", ok: false, at: 10 },
      ].map((c) => (
        <div key={c.t} style={{ position: "absolute", left: c.x, top: 470, width: 450, display: "flex", flexDirection: "column", alignItems: "center", opacity: pop(f, c.at), scale: String(0.6 + 0.4 * pop(f, c.at)) }}>
          <div style={{ fontSize: 110 }}>{c.e}</div>
          <ClockFace h={c.h} m={30} size={360} color={c.color} />
          <div style={{ ...label(52), marginTop: 20 }}>{c.t}</div>
          <div style={{ fontSize: 120, marginTop: 10, opacity: pop(f, 26) }}>{c.ok ? "✅" : "❌"}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 7. Seasickness ----------
const Seasick: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.6, 4.4]} look={[0, 1.1, 0]}>
        <group rotation={[0, 0, Math.sin(f / 9) * 0.12]}>
          <Toy {...MAMA} mood="sad" anim="shake" />
        </group>
      </World>
      <Center top={360} style={{ fontSize: 170, rotate: `${Math.sin(f / 7) * 14}deg` }}>🤢</Center>
      <Center top={570} style={{ ...label(56), opacity: pop(f, 6) }}>
        ¿Te mareas fácil?
      </Center>
    </AbsoluteFill>
  );
};

const Cutaway: React.FC = () => {
  const f = useCurrentFrame();
  const rows = 5;
  const cols = 9;
  const mark = pop(f, 30);
  const rock = Math.sin(f / 14) * 3;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #7FCBF2 0%, #DDF3FC 60%, #2E86C1 60%)" }}>
      <div style={{ position: "absolute", left: 60, top: 520, width: 960, height: 640, rotate: `${rock}deg` }}>
        <svg width={960} height={640} viewBox="0 0 960 640">
          <path d="M20 200 H900 L960 420 Q940 600 860 620 H110 Q40 600 20 420 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} />
          <path d="M40 520 H930 Q920 600 860 620 H110 Q60 605 40 520 Z" fill="#1F3A5F" />
          {Array.from({ length: rows * cols }, (_, i) => {
            const r = Math.floor(i / cols);
            const c = i % cols;
            const best = c === 4 && r === 4;
            return (
              <rect
                key={i}
                x={70 + c * 92}
                y={230 + r * 56}
                width={78}
                height={42}
                rx={6}
                fill={best && mark > 0.5 ? ZEN.lime : r < 2 && (c < 2 || c > 6) ? "#FFB4B4" : "#BFE6FF"}
                stroke={best && mark > 0.5 ? INK : "none"}
                strokeWidth={6}
              />
            );
          })}
          <path d="M120 200 V120 H780 V200" fill="#FFFFFF" stroke={INK} strokeWidth={8} />
          <rect x={300} y={40} width={90} height={80} fill="#D93B3B" stroke={INK} strokeWidth={6} />
        </svg>
      </div>
      <Tag x={60 + 70 + 4 * 92 + 39} y={500 + 230 + 4 * 56} text="Aquí ✓" at={30} bg={ZEN.green} color="#FFFFFF" size={50} />
      <Center top={330} style={{ ...label(52), opacity: pop(f, 2) }}>
        En la mitad y abajo
      </Center>
      {[
        { x: 70, t: "Proa" },
        { x: 860, t: "Popa" },
      ].map((p) => (
        <div key={p.t} style={{ position: "absolute", left: p.x, top: 1220, ...label(40), opacity: pop(f, 14) }}>
          ↕ {p.t}
        </div>
      ))}
    </AbsoluteFill>
  );
};

const CalmCabin: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" floor={null} cam={orbit(0.4 + f * 0.01, 8.5, 3.0)} look={[0, 1.2, 0]}>
        <Sea />
        <Ship3D rock={0.05}>
          <Toy position={[0.2, 0.9, 0.7]} scale={0.3} {...MAMA} anim="wave" />
        </Ship3D>
      </World>
      <Center top={350} style={{ ...big(92, ZEN.lime), opacity: pop(f, 4) }}>
        Menos vaivén 😌
      </Center>
    </AbsoluteFill>
  );
};

// ---------- Gift ----------
const GiftOpenZen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World env="menta" cam={[0, 2.0, 4.6]} look={[0, 1.0, 0]}>
      <ZenGift open={ramp(f, 8, 22)} wiggle={f < 8} />
      {f > 14 ? <Confetti count={50} area={2.5} top={4} /> : null}
      <Sparks origin={[0, 1.6, 0]} start={14} count={30} color={ZEN.lime} seed="zg" speed={0.09} />
    </World>
  );
};

const PACK = [
  { e: "🛂", t: "Pasaporte y documentos" },
  { e: "🎒", t: "Maleta de mano para el día 1" },
  { e: "🧴", t: "Bloqueador" },
  { e: "💊", t: "Algo para el mareo" },
  { e: "👗", t: "Pinta elegante para la noche de gala" },
  { e: "👜", t: "Bolsito para bajar en los puertos" },
];
// Ticks follow the voice: the six items are said across the scene (~2 s apart).
const PackList: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <div style={{ position: "absolute", left: 60, right: 60, top: 290, height: 1120, background: "#FFFFFF", borderRadius: 16, boxShadow: "0 30px 60px rgba(0,0,0,0.2)", padding: "44px 50px", boxSizing: "border-box" }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: ZEN.green, lineHeight: 1.05 }}>Lista para tu primer crucero</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#8A97A0", marginTop: 8 }}>Toma captura 📸</div>
        {PACK.map((p, i) => {
          const at = 70 + i * 58;
          const tick = ramp(f, at, at + 8);
          return (
            <div key={p.t} style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 34, opacity: 0.35 + 0.65 * ramp(f, at - 10, at) }}>
              <div style={{ width: 64, height: 64, borderRadius: 12, border: `6px solid ${ZEN.green}`, background: tick > 0.5 ? ZEN.green : "#FFFFFF", color: "#FFFFFF", fontSize: 46, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {tick > 0.5 ? "✓" : ""}
              </div>
              <div style={{ fontSize: 60, flexShrink: 0 }}>{p.e}</div>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 44, color: INK, lineHeight: 1.1 }}>{p.t}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", bottom: 34, left: 50, display: "flex", alignItems: "center", gap: 14 }}>
          <Logo size={60} />
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: ZEN.green }}>Zen Travel Medellín</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Sales ----------
const Lazy: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="rosa" cam={orbit(-0.3 + f * 0.01, 5, 2.0)} look={[0, 0.9, 0]}>
        <Toy position={[0, 0, 0]} {...LUIS} mood="sad" anim="shrug" />
        <Suitcase position={[-0.9, 0, 0.3]} rotation={[0, 0.4, 0.3]} color="#E53935" />
        <Suitcase position={[0.9, 0, 0.2]} rotation={[0, -0.5, -0.2]} color="#3D7BD9" />
        <Suitcase position={[0.6, 0, -0.8]} rotation={[1.4, 0, 0]} color="#F2B84B" scale={0.8} />
      </World>
      <Center top={340} style={{ ...big(96, "#FFFFFF"), opacity: pop(f, 4) }}>
        ¿Qué pereza?
      </Center>
    </AbsoluteFill>
  );
};

const GroupDeck: React.FC = () => {
  const f = useCurrentFrame();
  const people = [ANA, LUIS, MAMA, { shirt: "#7BBF7A", hair: "#1B1B1F", skin: "#C98B5E" }, { shirt: "#B9A6E8", hair: "#B07A3A", skin: "#F1C9A5" }];
  return (
    <AbsoluteFill>
      <World env="azul" floor={null} cam={orbit(0.2 - f * 0.005, 9.5, 4.2)} look={[0.4, 2.4, 0]}>
        <Sea />
        <Ship3D scale={1.5} rock={0.01}>
          {people.map((p, i) => (
            <Toy key={i} position={[-0.4 + i * 0.36, 2.0, 0.2]} scale={0.4} {...p} anim={i % 2 ? "jump" : "wave"} phase={i * 4} />
          ))}
        </Ship3D>
      </World>
      <Center top={330} style={{ ...label(50), opacity: pop(f, 2) }}>
        Especialistas en grupos de
      </Center>
      <Center top={410} style={{ ...big(104, ZEN.lime), opacity: pop(f, 8) }}>
        Royal Caribbean
      </Center>
    </AbsoluteFill>
  );
};

const Asesora: React.FC = () => <AdvisorChat lines={["¡Hola! Soy tu asesora 👋", "Quiero mi primer crucero 🚢", "Te lo cotizo como tú lo deseas"]} />;

// ---------- Next video + outro ----------
const NextCarryOn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(f * 0.02, 3.6, 1.4)} look={[0, 0.7, 0]}>
        <Suitcase scale={1.3} color="#FF6B4A" tag />
        <Sparks origin={[0, 1.2, 0]} loop={18} count={10} color="#FFFFFF" seed="nc" speed={0.04} />
      </World>
      <Center top={330} style={{ ...label(50), opacity: pop(f, 0) }}>
        En el próximo video
      </Center>
      <Center top={420} style={{ ...big(100, ZEN.lime), opacity: pop(f, 6) }}>
        La maleta de mano perfecta
      </Center>
      <Center top={1260} style={{ fontSize: 120, opacity: pop(f, 14) }}>✈️</Center>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => (
  <AbsoluteFill>
    <AnimatedBackground base={`linear-gradient(180deg, ${ZEN.greenDark} 0%, ${ZEN.green} 100%)`} blobs={["#1F7A45", "#0B2E1A", "#5A8F1F"]} patterns={["symbols"]} accent="#FFFFFF" symbols={["✈", "🌴", "🧳", "🗺", "⛵"]} />
    <ZenContact />
  </AbsoluteFill>
);

// Corner mark for every shot.
const ZenBug: React.FC = () => (
  <div style={{ position: "absolute", left: 40, top: 110, display: "flex", alignItems: "center", gap: 14, pointerEvents: "none" }}>
    <div style={{ borderRadius: "50%", border: `4px solid ${INK}` }}>
      <Logo size={70} />
    </div>
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
      <div style={{ ...label(36) }}>Zen Travel Medellín</div>
      <div style={{ ...label(24, ZEN.lime) }}>Viajes hechos por personas</div>
    </div>
  </div>
);

export const ZenPrimerCrucero3D = makeSerieVideo({
  voice,
  voiceFolder: "zen-primer-crucero",
  rate: 1.2,
  listOf: 5,
  giftStep: 8,
  brand: { Bug: ZenBug, highlight: ZEN.lime, captionBox: "rgba(11,46,26,0.82)", base: ZEN.greenDark },
  steps: [
    { name: "Gancho", shots: [{ C: ShipHook, w: 26 }, { C: FiveTitle, w: 20 }, { C: FourSecret, w: 22 }] },
    { name: "Promesa", shots: [{ C: GiftDock, w: 1 }, { C: ListTease, w: 1 }] },
    { name: "1 Maleta", n: 1, shots: [{ C: CarryOnHero, w: 22 }, { C: PortDrop, w: 28 }, { C: CabinWait, w: 25 }, { C: CarryItems, w: 35 }, { C: PoolJump, w: 25 }] },
    { name: "2 Se paga", n: 2, shots: [{ C: NotAll, w: 20 }, { C: Buffet, w: 27 }, { C: Drinks, w: 38 }, { C: AskFirst, w: 29 }] },
    { name: "Seguir", shots: [{ C: ZenFollow, w: 62 }, { C: Destinos, w: 38 }] },
    { name: "3 Modo avión", n: 3, shots: [{ C: AirplaneMode, w: 28 }, { C: ShipAntenna, w: 23 }, { C: RoamingBill, w: 20 }, { C: WifiBoard, w: 18 }] },
    { name: "4 No espera", n: 4, shots: [{ C: SecretFour, w: 23 }, { C: ShipLeaves, w: 37 }, { C: ShipTime, w: 23 }, { C: TimeVersus, w: 23 }] },
    { name: "5 Mareo", n: 5, shots: [{ C: Seasick, w: 20 }, { C: Cutaway, w: 36 }, { C: CalmCabin, w: 26 }] },
    { name: "Regalo", hold: 75, shots: [{ C: GiftOpenZen, w: 40 }, { C: PackList, w: 400 }] },
    { name: "Venta", shots: [{ C: Lazy, w: 22 }, { C: GroupDeck, w: 37 }, { C: RobotFrustration, w: 18 }, { C: Asesora, w: 33 }] },
    { name: "Próximo video", shots: [{ C: NextCarryOn, w: 80 }, { C: Outro, w: 220 }] },
  ],
});

// ---------- Thumbnail (also frame 0 of the video) ----------
export const MiniZenPrimerCrucero3D: React.FC = () => (
  <AbsoluteFill>
    <World env="atardecer" floor={null} cam={[0.4, 4.4, 12.5]} look={[0, 4.0, 0]}>
      <Sea color="#4A5E8A" />
      <Ship3D position={[0.8, 0, -1.6]} rotY={-0.3} scale={1.3} rock={0} />
      <Dock width={16} />
      <Toy position={[-2.0, 0.3, 1.9]} rotY={0.35} scale={1.1} {...ANA} mood="shock" anim="shake" />
      <Suitcase position={[-0.9, 0.3, 2.2]} scale={0.8} color="#F2B84B" tag />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,46,26,0.55) 0%, rgba(11,46,26,0) 45%, rgba(11,46,26,0) 72%, rgba(11,46,26,0.75) 100%)" }} />
    <div style={{ position: "absolute", top: 300, left: 30, right: 30, textAlign: "center" }}>
      <div style={{ ...big(160), rotate: "-1.5deg", whiteSpace: "nowrap" }}>Tu primer</div>
      <div style={{ ...big(210, ZEN.lime), rotate: "1.5deg", whiteSpace: "nowrap" }}>crucero</div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 34 }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 60, color: INK, background: ZEN.lime, border: `6px solid ${INK}`, borderRadius: 18, padding: "10px 34px", rotate: "-4deg", boxShadow: "0 14px 30px rgba(0,0,0,0.35)" }}>
          5 trucos que debes saber
        </div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1530, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: `5px solid ${INK}` }}>
        <Logo size={96} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ ...big(62) }}>Zen Travel Medellín</div>
        <div style={{ ...label(34, ZEN.lime) }}>Viajes hechos por personas</div>
      </div>
    </div>
  </AbsoluteFill>
);
