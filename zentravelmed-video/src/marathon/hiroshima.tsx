// Zen Travel Medellín · Hiroshima — STYLE A (juguetes 3D) told like a film, 2026-11-30.
// Structure from ejemplos-de-video.md (example 1): cold open with place/date/time, the story step by
// step, a simulation of the explosion with distances, three surprising facts, Hiroshima today as a
// destination, and the Zen sale. No gift and no "follow" in the middle: the story is not cut.
// Every shot moves the camera. Toys are never shown being hurt: the blast is a simulation over a toy
// city, and the cost is told with floating lanterns.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-hiroshima.json";
import { heavy } from "../estilos/tipo";
import { Confetti, lerp3, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../tanosoft/led/kit3d";
import { Sky, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { ZEN, ZenContact } from "./brand";
import { Letters, M, outline, Text3D, Typed } from "../edaycopy/insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const INK = "#14141C";
export const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
export const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
// Camera path between two points over the whole shot (frames), eased.
export const path = (f: number, a: V3, b: V3, d = 90) => lerp3(a, b, interpolate(f, [0, d], [0, 1], { ...clamp, easing: ease }));

// People: 1945 (muted colours) and today's travellers (bright).
const WORKER = { shirt: "#5C6B5A", hair: "#1B1B1F", skin: "#E2B48A" } as const;
const LADY = { shirt: "#7A5A6A", hair: "#1B1B1F", skin: "#E7B58C" } as const;
const KIDA = { shirt: "#F4F1EA", hair: "#1B1B1F", skin: "#E7B58C" } as const;
const KIDB = { shirt: "#2E3A5A", hair: "#1B1B1F", skin: "#D9A37A" } as const;
const ENGINEER = { shirt: "#4A5568", hair: "#1B1B1F", skin: "#E2B48A", tie: "#1E3A5A", glasses: true } as const;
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

// ---------- Film look ----------
export const Letterbox: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 90, background: "#000000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 90, background: "#000000" }} />
  </>
);
export const Sepia: React.FC<{ amount?: number }> = ({ amount = 1 }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: `rgba(140,100,50,${0.18 * amount})`, mixBlendMode: "multiply" }} />
    <AbsoluteFill style={{ background: `radial-gradient(circle, rgba(0,0,0,0) 50%, rgba(20,10,0,${0.5 * amount}) 100%)` }} />
  </AbsoluteFill>
);
// Location card typed like a film subtitle.
export const PlaceCard: React.FC<{ lines: string[]; at?: number; top?: number }> = ({ lines, at = 0, top = 300 }) => {
  const f = useCurrentFrame();
  let used = 0;
  return (
    <div style={{ position: "absolute", left: 80, top, fontFamily: "'Courier New', monospace", fontWeight: 700, color: "#FFFFFF", textShadow: "0 3px 10px rgba(0,0,0,0.8)" }}>
      {lines.map((l, k) => {
        const n = Math.max(0, Math.min(l.length, Math.floor((f - at) * 1.4) - used));
        used += l.length + 4;
        return (
          <div key={k} style={{ fontSize: k === 0 ? 84 : 52, lineHeight: 1.25 }}>
            {l.slice(0, n)}
          </div>
        );
      })}
    </div>
  );
};

// ---------- 3D props ----------
// A toy city: blocks in a grid, two rivers and the T-shaped bridge in the middle.
const City: React.FC<{ ruin?: number; colorful?: boolean; topple?: number; blastAt?: V3 }> = ({ ruin = 0, colorful, topple = 0, blastAt = [0, 0, 0] }) => {
  const blocks = [];
  for (let i = -6; i <= 6; i++) {
    for (let j = -6; j <= 6; j++) {
      const x = i * 1.1;
      const z = j * 1.1;
      if (Math.abs(x - 0.0) < 0.6 || Math.abs(z + 0.0) < 0.5) continue; // rivers (the "T")
      const r = random(`b${i}${j}`);
      const h = 0.3 + r * (colorful ? 1.6 : 0.8);
      const dist = Math.hypot(x - blastAt[0], z - blastAt[2]);
      const down = ruin > 0 ? Math.min(1, Math.max(0, topple * 6 - dist) / 1.5) : 0;
      const hh = h * (1 - 0.85 * down * ruin);
      const col = colorful ? ["#F4F1EA", "#E9D8BE", "#BFE3F2", "#F7C6D0", "#D9E021", "#FFFFFF"][Math.floor(r * 6)] : ruin > 0.5 && down > 0.5 ? "#4A4038" : ["#B9A68A", "#A08C70", "#C9B79A", "#8E7E66"][Math.floor(r * 4)];
      blocks.push(
        <mesh key={`${i}${j}`} position={[x, hh / 2, z]} rotation={[down * ruin * (r - 0.5), 0, down * ruin * (0.5 - r) * 0.6]}>
          <boxGeometry args={[0.8, hh, 0.8]} />
          <M c={col} r={0.8} />
        </mesh>,
      );
    }
  }
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.005, 0]}>
        <planeGeometry args={[1.0, 15]} />
        <M c="#3E7FA8" r={0.3} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0]} rotation-z={Math.PI / 2}>
        <planeGeometry args={[0.9, 15]} />
        <M c="#3E7FA8" r={0.3} />
      </mesh>
      {/* T-shaped Aioi bridge */}
      <mesh position={[0, 0.05, 0]}>
        <boxGeometry args={[1.3, 0.06, 0.25]} />
        <M c="#C9C2B4" />
      </mesh>
      <mesh position={[0.45, 0.05, 0.6]}>
        <boxGeometry args={[0.22, 0.06, 1.0]} />
        <M c="#C9C2B4" />
      </mesh>
      {blocks}
    </group>
  );
};
const Tram3D: React.FC<{ position: V3; rotY?: number; color?: string; passengers?: boolean }> = ({ position, rotY = 0, color = "#3E7A4A", passengers = true }) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <mesh position={[0, 0.55, 0]}>
      <boxGeometry args={[2.4, 0.9, 0.9]} />
      <M c={color} />
    </mesh>
    <mesh position={[0, 1.04, 0]}>
      <boxGeometry args={[2.3, 0.08, 0.85]} />
      <M c="#E9D8BE" />
    </mesh>
    {[-0.8, -0.3, 0.2, 0.7].map((x) => (
      <mesh key={x} position={[x, 0.72, 0.455]}>
        <boxGeometry args={[0.36, 0.32, 0.02]} />
        <M c="#CFE7F2" e="#CFE7F2" ei={0.3} />
      </mesh>
    ))}
    {passengers
      ? [-0.8, 0.2].map((x) => (
          <mesh key={x} position={[x, 0.75, 0.3]}>
            <sphereGeometry args={[0.1, 12, 10]} />
            <M c="#E2B48A" />
          </mesh>
        ))
      : null}
    {[-0.8, 0.8].map((x) => (
      <mesh key={x} position={[x, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.95, 16]} />
        <M c="#2A2A2A" />
      </mesh>
    ))}
    <mesh position={[0, 1.35, 0]} rotation={[0, 0, 0.5]}>
      <boxGeometry args={[0.04, 0.6, 0.04]} />
      <M c="#2A2A2A" />
    </mesh>
  </group>
);
const Plane3D: React.FC<{ position: V3; rot?: V3; scale?: number; bay?: boolean }> = ({ position, rot = [0, 0, 0], scale = 1, bay }) => {
  const f = useCurrentFrame();
  return (
    <group position={position} rotation={rot} scale={scale}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.22, 2.6, 8, 20]} />
        <M c="#C9CED6" m={0.7} r={0.3} />
      </mesh>
      <mesh position={[0.1, 0, 0]}>
        <boxGeometry args={[0.7, 0.05, 4.2]} />
        <M c="#B8BEC8" m={0.6} r={0.35} />
      </mesh>
      <mesh position={[-1.45, 0.05, 0]}>
        <boxGeometry args={[0.4, 0.04, 1.4]} />
        <M c="#B8BEC8" m={0.6} r={0.35} />
      </mesh>
      <mesh position={[-1.5, 0.35, 0]}>
        <boxGeometry args={[0.45, 0.6, 0.05]} />
        <M c="#B8BEC8" m={0.6} r={0.35} />
      </mesh>
      {[-1.6, -0.8, 0.8, 1.6].map((z) => (
        <group key={z} position={[0.35, -0.05, z]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.1, 0.12, 0.45, 12]} />
            <M c="#8A9099" m={0.5} />
          </mesh>
          <mesh position={[0.25, 0, 0]} rotation={[f * 0.9, 0, 0]}>
            <boxGeometry args={[0.02, 0.5, 0.06]} />
            <M c="#2A2A2A" />
          </mesh>
        </group>
      ))}
      {bay ? (
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[0.6, 0.02, 0.3]} />
          <M c="#1B1B1F" />
        </mesh>
      ) : null}
    </group>
  );
};
const Bomb3D: React.FC<{ position: V3; rot?: V3; scale?: number }> = ({ position, rot = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rot} scale={scale}>
    <mesh>
      <capsuleGeometry args={[0.28, 1.2, 8, 20]} />
      <M c="#4A5A4A" m={0.4} r={0.5} />
    </mesh>
    <mesh position={[0, 0.95, 0]}>
      <boxGeometry args={[0.7, 0.35, 0.06]} />
      <M c="#3A473A" />
    </mesh>
    <mesh position={[0, 0.95, 0]} rotation={[0, Math.PI / 2, 0]}>
      <boxGeometry args={[0.7, 0.35, 0.06]} />
      <M c="#3A473A" />
    </mesh>
  </group>
);
export const Clouds: React.FC<{ y?: number; drift?: number }> = ({ y = 3, drift = 0 }) => (
  <group>
    {Array.from({ length: 10 }, (_, k) => (
      <mesh key={k} position={[((random(`cx${k}`) * 16 + drift) % 16) - 8, y + random(`cy${k}`) * 1.5, -4 + random(`cz${k}`) * 6]} scale={[1.6, 0.6, 1]}>
        <sphereGeometry args={[0.6 + random(`cr${k}`) * 0.5, 16, 12]} />
        <meshStandardMaterial color="#FFFFFF" transparent opacity={0.85} />
      </mesh>
    ))}
  </group>
);
// Mushroom cloud that grows with `g` (0–1).
const Mushroom: React.FC<{ position?: V3; g: number }> = ({ position = [0, 0, 0], g }) => {
  const f = useCurrentFrame();
  const h = 0.5 + g * 6;
  return (
    <group position={position}>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.35 + g * 0.3, 0.8 + g * 0.6, h, 24]} />
        <meshStandardMaterial color="#B9A89A" transparent opacity={0.9} />
      </mesh>
      {Array.from({ length: 9 }, (_, k) => {
        const a = (k / 9) * Math.PI * 2 + f * 0.01;
        const r = 0.9 * g + 0.2;
        return (
          <mesh key={k} position={[Math.cos(a) * r, h + Math.sin(k) * 0.3 * g, Math.sin(a) * r]}>
            <sphereGeometry args={[0.5 + g * 1.0, 18, 14]} />
            <meshStandardMaterial color={k % 2 ? "#D8C6B4" : "#C4AE9A"} emissive="#FF6A1A" emissiveIntensity={0.25 * (1 - g)} transparent opacity={0.95} />
          </mesh>
        );
      })}
    </group>
  );
};
const Ginkgo3D: React.FC<{ position: V3; grow: number; scale?: number }> = ({ position, grow, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.8, 0]}>
      <cylinderGeometry args={[0.12, 0.2, 1.6, 12]} />
      <M c="#4A3424" />
    </mesh>
    {Array.from({ length: 12 }, (_, k) => (
      <mesh key={k} position={[Math.sin(k * 2.1) * 0.7, 1.6 + (k % 4) * 0.3, Math.cos(k * 1.3) * 0.6]} scale={grow}>
        <sphereGeometry args={[0.35, 14, 10]} />
        <M c={k % 3 ? "#F2C230" : "#E2A920"} />
      </mesh>
    ))}
  </group>
);
// Atomic Bomb Dome: the ruined building with the bare steel dome on top.
const Dome3D: React.FC<{ position?: V3; scale?: number }> = ({ position = [0, 0, 0], scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.7, 0]}>
      <boxGeometry args={[2.2, 1.4, 1.4]} />
      <M c="#9C8F7E" r={0.95} />
    </mesh>
    {[-0.7, -0.2, 0.3, 0.8].map((x) => (
      <mesh key={x} position={[x, 0.85, 0.71]}>
        <boxGeometry args={[0.24, 0.45, 0.02]} />
        <M c="#2A2622" />
      </mesh>
    ))}
    <mesh position={[0, 1.7, 0]}>
      <cylinderGeometry args={[0.45, 0.5, 0.6, 16]} />
      <M c="#8E8272" r={0.95} />
    </mesh>
    {Array.from({ length: 8 }, (_, k) => (
      <mesh key={k} position={[0, 2.0, 0]} rotation={[0, (k / 8) * Math.PI, 0]}>
        <torusGeometry args={[0.45, 0.025, 6, 24, Math.PI]} />
        <M c="#3A3A36" m={0.6} r={0.5} />
      </mesh>
    ))}
  </group>
);
const PeaceFlame: React.FC<{ position?: V3 }> = ({ position = [0, 0, 0] }) => {
  const f = useCurrentFrame();
  return (
    <group position={position}>
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[1.8, 1.8, 0.12, 48]} />
        <M c="#5EA9D6" r={0.15} />
      </mesh>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[1.0, 0.7, 0.6]} />
        <M c="#7A7066" />
      </mesh>
      {[-0.3, 0.3].map((x) => (
        <mesh key={x} position={[x * 1.4, 0.95, 0]} rotation={[0, 0, x > 0 ? -0.5 : 0.5]}>
          <boxGeometry args={[0.6, 0.12, 0.5]} />
          <M c="#7A7066" />
        </mesh>
      ))}
      {[0, 1, 2].map((k) => {
        const fl = 1 + Math.sin(f * 0.8 + k * 2) * 0.2;
        return (
          <mesh key={k} position={[(k - 1) * 0.1, 1.15 + 0.25 * fl, 0]}>
            <coneGeometry args={[0.14, 0.6 * fl, 14]} />
            <meshStandardMaterial color={k === 1 ? "#FFE14D" : "#FF7A1A"} emissive={k === 1 ? "#FFD400" : "#FF5A1F"} emissiveIntensity={1.6} />
          </mesh>
        );
      })}
      <pointLight position={[0, 1.6, 0.4]} intensity={5} color="#FFA040" distance={4} />
    </group>
  );
};
const Torii3D: React.FC<{ position?: V3; scale?: number }> = ({ position = [0, 0, 0], scale = 1 }) => (
  <group position={position} scale={scale}>
    {[-1, 1].map((x) => (
      <mesh key={x} position={[x * 0.9, 1.3, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 2.6, 16]} />
        <M c="#D7372A" />
      </mesh>
    ))}
    <mesh position={[0, 2.55, 0]} rotation={[0, 0, 0]}>
      <boxGeometry args={[2.8, 0.16, 0.3]} />
      <M c="#1B1B1F" />
    </mesh>
    <mesh position={[0, 2.38, 0]}>
      <boxGeometry args={[2.5, 0.14, 0.24]} />
      <M c="#D7372A" />
    </mesh>
    <mesh position={[0, 1.95, 0]}>
      <boxGeometry args={[2.2, 0.12, 0.16]} />
      <M c="#D7372A" />
    </mesh>
  </group>
);
export const Sea: React.FC<{ color?: string }> = ({ color = "#2F7FB8" }) => {
  const f = useCurrentFrame();
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.02, 0]}>
        <circleGeometry args={[14, 64]} />
        <meshStandardMaterial color={color} roughness={0.2} metalness={0.2} />
      </mesh>
      {Array.from({ length: 14 }, (_, k) => (
        <mesh key={k} rotation-x={-Math.PI / 2} position={[((random(`wx${k}`) * 12 + f * 0.01) % 12) - 6, 0.03, -5 + random(`wz${k}`) * 9]}>
          <planeGeometry args={[0.8, 0.06]} />
          <meshStandardMaterial color="#FFFFFF" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
};
const Lanterns: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: 16 }, (_, k) => (
        <group key={k} position={[-6 + ((random(`lx${k}`) * 12 + f * 0.012 * (0.6 + random(`ls${k}`))) % 12), 0.15, -3 + random(`lz${k}`) * 6]}>
          <mesh>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshStandardMaterial color="#FFE3A0" emissive="#FFB347" emissiveIntensity={1.3} />
          </mesh>
          <pointLight position={[0, 0.3, 0]} intensity={0.8} color="#FFB347" distance={1.5} />
        </group>
      ))}
    </group>
  );
};

// ---------- 0. Cold open ----------
const CiudadAerea: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={path(f, [6, 9, 10], [2.5, 4.2, 6.5], 110)} look={[0, 0, 0]} floor="#7E8C6A">
        <City />
        <Clouds y={5} drift={f * 0.02} />
      </World>
      <Sepia />
      <Letterbox />
      <PlaceCard lines={["HIROSHIMA", "6 de agosto de 1945"]} at={4} top={160} />
    </AbsoluteFill>
  );
};
const Reloj814: React.FC = () => {
  const f = useCurrentFrame();
  const sec = interpolate(f, [0, 90], [40, 52], clamp);
  const z = interpolate(f, [0, 80], [0.8, 1.15], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Sky env="atardecer" />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", scale: String(z), width: 620, height: 620, borderRadius: 310, background: "#F6EEDC", border: "26px solid #5A3A20", boxShadow: "0 40px 80px rgba(0,0,0,0.5)" }}>
        {Array.from({ length: 12 }, (_, k) => (
          <div key={k} style={{ position: "absolute", left: 310 - 26 - 6, top: 30 - 26, width: 12, height: 40, background: "#2A1B12", transformOrigin: "6px 281px", rotate: `${k * 30}deg` }} />
        ))}
        <div style={{ position: "absolute", left: 284 - 8, top: 284 - 170, width: 16, height: 170, background: "#1B1B1F", borderRadius: 8, transformOrigin: "8px 170px", rotate: `${8 * 30 + 14 * 0.5}deg` }} />
        <div style={{ position: "absolute", left: 284 - 6, top: 284 - 230, width: 12, height: 230, background: "#1B1B1F", borderRadius: 6, transformOrigin: "6px 230px", rotate: `${14 * 6}deg` }} />
        <div style={{ position: "absolute", left: 284 - 2, top: 284 - 240, width: 4, height: 240, background: "#C0392B", transformOrigin: "2px 240px", rotate: `${sec * 6}deg` }} />
        <div style={{ position: "absolute", left: 284 - 20, top: 284 - 20, width: 40, height: 40, borderRadius: 20, background: "#1B1B1F" }} />
      </div>
      <Sepia />
      <Letterbox />
      <Text3D text="8:14 a. m." y={330} size={150} color="#F3CF6A" side="#5A3A00" at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const Tranvia: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 90], [-3, 2], clamp);
  return (
    <AbsoluteFill>
      <World env="calle" cam={[x + 1.8, 1.4, 4.2]} look={[x, 0.8, 0]} floor="#8A8070">
        <Tram3D position={[x, 0, 0]} />
        {[-6, -3.5, -1, 1.5, 4, 6.5].map((bx, k) => (
          <mesh key={bx} position={[bx, 1.0 + (k % 2) * 0.4, -2.2]}>
            <boxGeometry args={[2.0, 2.0 + (k % 2) * 0.8, 1.2]} />
            <M c={["#B9A68A", "#A08C70", "#C9B79A"][k % 3]} />
          </mesh>
        ))}
        <Toy position={[x - 2.6, 0, 1.2]} rotY={Math.PI / 2} {...WORKER} anim="walk" scale={0.8} />
      </World>
      <Sepia />
      <Letterbox />
    </AbsoluteFill>
  );
};
const Escuela: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 90], [1.5, -0.5], clamp);
  return (
    <AbsoluteFill>
      <World env="calle" cam={[1.8, 1.2, z + 3.6]} look={[0, 0.7, z]} floor="#8A8070">
        <Toy position={[-0.5, 0, z]} rotY={Math.PI} {...KIDA} anim="walk" scale={0.65} />
        <Toy position={[0.4, 0, z + 0.3]} rotY={Math.PI} {...KIDB} anim="walk" scale={0.6} phase={6} />
        <Toy position={[1.4, 0, z - 0.8]} rotY={Math.PI} {...LADY} anim="walk" scale={0.85} phase={3} />
        <mesh position={[0, 1.2, -4]}>
          <boxGeometry args={[5, 2.4, 1]} />
          <M c="#C9B79A" />
        </mesh>
      </World>
      <Sepia />
      <Letterbox />
    </AbsoluteFill>
  );
};
const UnMinuto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 1.2, 5]} look={[0, interpolate(f, [0, 60], [1, 6], { ...clamp, easing: ease }), -2]} floor="#7E8C6A">
        <Clouds y={4} drift={f * 0.03} />
        <Toy position={[0, 0, 0]} rotY={Math.PI} {...WORKER} anim="idle" />
      </World>
      <Sepia />
      <Letterbox />
      <Text3D text="en 1 minuto…" y={420} size={140} color="#FFFFFF" at={8} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 1. The plane ----------
const EnolaGay: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 120], [-1, 2], clamp);
  return (
    <AbsoluteFill>
      <World env="azul" cam={[x - 4.2, 6.6, 7.4]} look={[x, 5, 0]} floor={null}>
        <Plane3D position={[x, 5, 0]} rot={[Math.sin(f / 20) * 0.05, 0, 0]} />
        <Clouds y={3.6} drift={-f * 0.06} />
      </World>
      <Letterbox />
      <PlaceCard lines={["ENOLA GAY", "bombardero B-29"]} at={6} top={170} />
    </AbsoluteFill>
  );
};
const PuenteT: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 80], [14, 6], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0.2, z, 0.6]} look={[0, 0, 0]} floor="#7E8C6A">
        <City />
      </World>
      <Sepia amount={0.6} />
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", width: 360, height: 360, border: "8px solid #FF3B30", borderRadius: 180, scale: String(interpolate(f, [0, 40], [2.2, 1], { ...clamp, easing: ease })), opacity: 0.9 }}>
        <div style={{ position: "absolute", left: 172, top: -40, width: 8, height: 440, background: "#FF3B30" }} />
        <div style={{ position: "absolute", top: 172, left: -40, height: 8, width: 440, background: "#FF3B30" }} />
      </div>
      <Letterbox />
      <Text3D text="puente en T" y={380} size={150} color="#FFFFFF" at={6} enter="swing" />
    </AbsoluteFill>
  );
};

// ---------- 2. The drop ----------
const Reloj815: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0B10" }}>
      <Center top={760} style={{ fontFamily: heavy, fontSize: 330, color: "#FF3B30", scale: String(interpolate(f, [0, 8], [1.6, 1], { ...clamp, easing: ease })), textShadow: "0 0 40px rgba(255,59,48,0.6)" }}>
        8:15
      </Center>
      <Letterbox />
    </AbsoluteFill>
  );
};
const Suelta: React.FC = () => {
  const f = useCurrentFrame();
  const y = 5 - Math.max(0, f - 6) ** 2 * 0.0016;
  return (
    <AbsoluteFill>
      <World env="azul" cam={[2.8, 4.6, 3.4]} look={[0, Math.max(3.2, y), 0]} floor={null}>
        <Plane3D position={[interpolate(f, [0, 60], [0, 1.8], clamp), 5.6, 0]} bay />
        <Bomb3D position={[0, y, 0]} rot={[0, 0, Math.PI]} scale={0.5} />
        <Clouds y={2.8} />
      </World>
      <Letterbox />
    </AbsoluteFill>
  );
};
const Cronometro: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 70], [0, 43], clamp);
  const alt = Math.round(interpolate(f, [0, 70], [9400, 600], clamp));
  return (
    <AbsoluteFill>
      <World env="azul" cam={[1.2, 1.0, 3.4]} look={[0, 0.4, 0]} floor={null}>
        <Bomb3D position={[0, 0.4 + Math.sin(f / 4) * 0.03, 0]} rot={[0, f * 0.02, Math.PI]} scale={0.9} />
        <Clouds y={-2 + ((f * 0.15) % 8)} />
      </World>
      <Letterbox />
      <div style={{ position: "absolute", left: 70, top: 320, fontFamily: heavy, fontSize: 150, color: "#FFFFFF", ...outline(8) }}>{t.toFixed(0)} s</div>
      <div style={{ position: "absolute", right: 70, top: 340, fontFamily: sans, fontWeight: 800, fontSize: 60, color: "#F3CF6A", ...outline(6), textAlign: "right" }}>
        altura
        <br />
        {alt.toLocaleString("es-CO")} m
      </div>
    </AbsoluteFill>
  );
};
const Altura600: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 30], [700, 1060], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, height: 620, background: "#7E8C6A" }} />
      {[140, 260, 380, 760, 880].map((x, k) => (
        <div key={x} style={{ position: "absolute", left: x, top: 1300 - (60 + (k % 3) * 40), width: 90, height: 60 + (k % 3) * 40, background: "#B9A68A" }} />
      ))}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1060, borderTop: "6px dashed #FF3B30" }} />
      <div style={{ position: "absolute", right: 70, top: 1080, fontFamily: heavy, fontSize: 90, color: "#FF3B30", ...outline(6) }}>600 m</div>
      <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -100%", width: 70, height: 160, borderRadius: 35, background: "#4A5A4A" }} />
      <div style={{ position: "absolute", left: 140, top: 1080, height: 220, borderLeft: "6px solid #FFFFFF" }} />
      <Letterbox />
      <Text3D text="no toca el suelo" y={380} size={120} color="#FFFFFF" at={4} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 3. The simulation ----------
const Destello: React.FC = () => {
  const f = useCurrentFrame();
  const w = interpolate(f, [0, 4, 30], [0, 1, 0.75], clamp);
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <World env="azul" cam={[5, 6, 9]} look={[0, 0.5, 0]} floor="#7E8C6A">
        <City />
      </World>
      <AbsoluteFill style={{ background: `rgba(255,255,245,${w})` }} />
      <Text3D text="más brillante que el sol" y={420} size={86} color="#FFB000" side="#5A3A00" at={6} enter="flip" />
    </AbsoluteFill>
  );
};
const BolaFuego: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [0, 50], [0.2, 2.4], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.4 + f * 0.01, 11, 5.5, [0, 1, 0])} look={[0, 1.5, 0]} floor="#5A5040" ambient={0.9}>
        <City ruin={1} topple={ramp(f, 0, 60) * 0.5} blastAt={[0.2, 0, 0.3]} />
        <mesh position={[0.2, 2.2, 0.3]} scale={r}>
          <sphereGeometry args={[1, 32, 24]} />
          <meshStandardMaterial color="#FFB347" emissive="#FF6A1A" emissiveIntensity={1.8} transparent opacity={0.92} />
        </mesh>
        <pointLight position={[0.2, 2.2, 0.3]} intensity={30} color="#FF8A2A" distance={20} />
      </World>
      <Letterbox />
      <Text3D text="bola de fuego" y={380} size={140} color="#FF8A1F" side="#4A2006" at={4} enter="swing" />
    </AbsoluteFill>
  );
};
const OndaExpansiva: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 70);
  const ring = 0.2 + t * 7;
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={path(f, [0.5, 13, 6], [0.5, 10, 4], 90)} look={[0, 0, 0]} floor="#5A5040" ambient={0.9}>
        <City ruin={1} topple={t} blastAt={[0.2, 0, 0.3]} />
        <mesh position={[0.2, 0.2, 0.3]} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[ring, ring + 0.35, 64]} />
          <meshStandardMaterial color="#FFE3B0" emissive="#FF8A2A" emissiveIntensity={1} transparent opacity={0.85 * (1 - t * 0.6)} side={2} />
        </mesh>
        {[3, 6].map((rr) => (
          <mesh key={rr} position={[0.2, 0.08, 0.3]} rotation-x={-Math.PI / 2}>
            <ringGeometry args={[rr, rr + 0.06, 64]} />
            <meshStandardMaterial color="#FFFFFF" side={2} />
          </mesh>
        ))}
        <Smoke origin={[0.2, 0.5, 0.3]} start={0} size={0.2} count={14} />
      </World>
      <Letterbox />
      <div style={{ position: "absolute", left: 600, top: 870, fontFamily: sans, fontWeight: 800, fontSize: 46, color: "#FFFFFF", ...outline(6), opacity: t > 0.3 ? 1 : 0 }}>1 km</div>
      <div style={{ position: "absolute", left: 820, top: 1150, fontFamily: sans, fontWeight: 800, fontSize: 46, color: "#FFFFFF", ...outline(6), opacity: t > 0.7 ? 1 : 0 }}>2 km</div>
      <Text3D text="2 km arrasados" y={380} size={130} color="#FFFFFF" at={4} enter="flip" />
    </AbsoluteFill>
  );
};
const Hongo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={path(f, [0, 2, 16], [0, 5, 15], 90)} look={[0, interpolate(f, [0, 90], [2, 5], clamp), 0]} floor="#5A5040" ambient={0.9}>
        <City ruin={1} topple={1} blastAt={[0.2, 0, 0.3]} />
        <Mushroom position={[0.2, 0, 0.3]} g={ramp(f, 0, 80)} />
      </World>
      <Letterbox />
      <Text3D text="nube en forma de hongo" y={330} size={90} color="#FFFFFF" at={6} enter="swing" />
    </AbsoluteFill>
  );
};

// ---------- 4. The cost (told with lanterns) ----------
const Faroles: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={path(f, [0, 3.2, 9], [0, 2.6, 7.5], 120)} look={[0, 0.6, -1]} floor={null} ambient={0.6}>
        <Sea color="#0E2A44" />
        <Lanterns />
      </World>
      <Center top={330} style={{ fontFamily: heavy, fontSize: 190, color: "#FFE3A0", opacity: interpolate(f, [10, 40], [0, 1], clamp), textShadow: "0 0 40px rgba(255,180,70,0.6)" }}>140.000</Center>
      <Center top={550} style={{ fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", opacity: interpolate(f, [30, 60], [0, 1], clamp) }}>personas, antes de terminar 1945</Center>
      <Letterbox />
    </AbsoluteFill>
  );
};

// ---------- 5–7. Surprising facts ----------
const DatosNadie: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(f * 0.02, 4.4, 1.6, [0, 1, 0])} look={[0, 1.1, 0]}>
        <Toy {...TRAVEL2} mood="shock" anim="shake" />
        <Sparks origin={[0, 1.8, 0]} start={4} count={30} color="#F3CF6A" seed="dn" speed={0.1} />
      </World>
      <Text3D text="datos que" y={330} size={130} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="casi nadie conoce" y={470} size={110} color={ZEN.lime} side={ZEN.greenDark} at={6} enter="swing" />
    </AbsoluteFill>
  );
};
const TranviaVuelve: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 110], [-3, 2.5], clamp);
  const day = Math.min(9, 6 + Math.floor(f / 8));
  return (
    <AbsoluteFill>
      <World env="boveda" cam={[x + 2.2, 1.6, 4.6]} look={[x, 0.8, 0]} floor="#4A4038" ambient={0.9}>
        <Tram3D position={[x, 0, 0]} color="#5A7A5A" />
        {[-6, -3.5, -1, 1.5, 4].map((bx, k) => (
          <mesh key={bx} position={[bx, 0.3, -2.2]} rotation={[0, 0, (k % 2 ? 1 : -1) * 0.2]}>
            <boxGeometry args={[1.6, 0.6, 1.0]} />
            <M c="#4A4038" />
          </mesh>
        ))}
      </World>
      <Sepia />
      <div style={{ position: "absolute", left: 80, top: 300, width: 230, background: "#FFFFFF", borderRadius: 18, overflow: "hidden", textAlign: "center", boxShadow: "0 16px 40px rgba(0,0,0,0.4)" }}>
        <div style={{ background: "#C0392B", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 40, padding: 8 }}>agosto</div>
        <div style={{ fontFamily: heavy, fontSize: 130, color: INK }}>{day}</div>
      </div>
      <Letterbox />
      <Text3D text="3 días después" y={340} size={110} color="#FFFFFF" at={0} enter="flip" x={640} />
    </AbsoluteFill>
  );
};
const TranviaHoy: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 90], [2, -2], clamp);
  return (
    <AbsoluteFill>
      <World env="calle" cam={[x - 1.5, 1.6, 4.4]} look={[x, 0.8, 0]}>
        <Tram3D position={[x, 0, 0]} color="#3E7A4A" />
        {[-6, -3, 0, 3, 6].map((bx, k) => (
          <mesh key={bx} position={[bx, 1.6, -2.4]}>
            <boxGeometry args={[2.2, 3.2 + (k % 2), 1.2]} />
            <M c={["#F4F1EA", "#BFE3F2", "#F7C6D0"][k % 3]} />
          </mesh>
        ))}
        <Toy position={[x - 2.2, 0, 1.3]} rotY={0.3} {...TRAVEL1} anim="wave" scale={0.8} />
      </World>
      <Text3D text="¡todavía andan!" y={380} size={130} color={ZEN.lime} side={ZEN.greenDark} at={4} enter="spin" />
    </AbsoluteFill>
  );
};
const Arboles170: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 50], [0, 170], clamp));
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.3 + f * 0.012, 8, 4, [0, 0, 0])} look={[0, 0.5, 0]} floor="#5A5040">
        {Array.from({ length: 18 }, (_, k) => (
          <Ginkgo3D key={k} position={[Math.cos(k * 2.4) * (1 + (k % 5)), 0, Math.sin(k * 2.4) * (1 + (k % 5))]} grow={ramp(f, k * 2, k * 2 + 20)} scale={0.4} />
        ))}
      </World>
      <Text3D text={String(n)} y={360} size={260} color="#F2C230" side="#5A3A00" at={0} enter="flip" depth={18} />
      <Text3D text="árboles sobrevivieron" y={560} size={90} color="#FFFFFF" at={8} enter="swing" />
    </AbsoluteFill>
  );
};
const GinkgoVivo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(f * 0.02, 5, 1.8, [0, 1.6, 0])} look={[0, 1.8, 0]}>
        <Ginkgo3D position={[0, 0, 0]} grow={ramp(f, 0, 40)} scale={1.3} />
        <Toy position={[1.3, 0, 0.8]} rotY={-0.5} {...TRAVEL2} anim="point" scale={0.8} />
      </World>
      <Letters text="SIGUEN VIVOS" y={380} size={140} color="#FFFFFF" at={4} />
    </AbsoluteFill>
  );
};
const Ingeniero: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={path(f, [2.4, 1.6, 4.4], [1.2, 1.4, 3.4], 90)} look={[0, 1.1, 0]}>
        <Toy {...ENGINEER} anim="walk" />
        <mesh position={[0.45, 0.4, 0.2]}>
          <boxGeometry args={[0.35, 0.28, 0.1]} />
          <M c="#5A3A20" />
        </mesh>
      </World>
      <Text3D text="Tsutomu Yamaguchi" y={330} size={110} color="#FFFFFF" at={0} enter="swing" />
      <Typed text="ingeniero" y={470} size={64} color="#F3CF6A" at={10} />
    </AbsoluteFill>
  );
};
const DosBombas: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [10, 60], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M 300 520 C 420 600, 560 700, 620 820 C 700 980, 760 1080, 780 1220 C 640 1260, 520 1200, 420 1180 C 330 1160, 260 1120, 230 1040 C 200 900, 240 700, 300 520 Z" fill="#F4F1EA" stroke="#14141C" strokeWidth={8} />
        <path d="M 600 840 Q 500 980 330 1110" stroke="#C0392B" strokeWidth={10} fill="none" strokeDasharray="1200" strokeDashoffset={1200 * (1 - p)} />
        <circle cx={600} cy={840} r={22} fill="#C0392B" />
        {p > 0.95 ? <circle cx={330} cy={1110} r={22} fill="#C0392B" /> : null}
      </svg>
      <div style={{ position: "absolute", left: 640, top: 800, fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK }}>Hiroshima</div>
      <div style={{ position: "absolute", left: 120, top: 1150, fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK, opacity: p > 0.9 ? 1 : 0 }}>Nagasaki</div>
      <Text3D text="sobrevivió a las 2" y={330} size={110} color="#FFFFFF" at={0} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 8. Today ----------
const LlenaDeVida: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={path(f, [7, 6, 9], [3, 3, 6], 80)} look={[0, 0.5, 0]} floor="#7FB77E">
        <City colorful />
        <Confetti count={30} area={3} top={5} />
      </World>
      <Text3D text="hoy: llena de vida" y={360} size={120} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const Cupula: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={orbit(0.5 + f * 0.015, 6.0, 2.2, [0, 1.2, 0])} look={[0, 1.3, 0]} floor="#8FBF7E">
        <Dome3D position={[0, 0, -0.5]} />
        <Toy position={[1.6, 0, 1.0]} rotY={-2.4} {...TRAVEL1} anim="point" scale={0.7} />
        <Toy position={[-1.4, 0, 1.2]} rotY={2.4} {...TRAVEL2} anim="wave" scale={0.7} phase={4} />
      </World>
      <Text3D text="la Cúpula" y={330} size={150} color="#FFFFFF" at={0} enter="flip" />
      <Typed text="quedó en pie" y={470} size={62} color={ZEN.lime} at={10} />
    </AbsoluteFill>
  );
};
const LlamaPaz: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(-0.4 + f * 0.015, 5, 1.8, [0, 0.8, 0])} look={[0, 1.0, 0]} floor="#9A8E80">
        <PeaceFlame />
      </World>
      <Text3D text="Llama de la Paz" y={330} size={120} color="#FFE3A0" side="#5A3A00" at={0} enter="swing" />
      <Typed text="no se apagará hasta que no existan armas nucleares" y={470} size={44} at={14} speed={2} />
    </AbsoluteFill>
  );
};
const Miyajima: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={path(f, [0, 1.4, 11], [0.6, 1.6, 6], 130)} look={[0, 1.6, 0]} floor={null}>
        <Sea />
        <Torii3D position={[0, 0, 0]} scale={1.2} />
        <mesh position={[0, 1.5, -9]} scale={[6, 2, 2]}>
          <sphereGeometry args={[1, 24, 16]} />
          <M c="#3E6B4A" />
        </mesh>
      </World>
      <Text3D text="Miyajima" y={330} size={170} color="#FFFFFF" at={0} enter="spin" />
      <Typed text="la puerta roja sobre el mar" y={500} size={56} color="#FFE3A0" at={10} />
    </AbsoluteFill>
  );
};

// ---------- 9. Zen ----------
const QuieresJapon: React.FC = () => {
  const f = useCurrentFrame();
  const up = Math.max(0, f - 30);
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0, 1.6, 6]} look={[0, 1.6, 0]} floor="#6B707A">
        <Plane3D position={[up * 0.08, 3.2 + up * 0.03, -3]} rot={[0, Math.PI, 0.15]} scale={0.6} />
        <Toy position={[-0.8, 0, 0.5]} {...TRAVEL1} anim="wave" />
        <Toy position={[0.8, 0, 0.5]} {...TRAVEL2} anim="jump" phase={5} />
      </World>
      <Text3D text="¿quieres conocer" y={330} size={110} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="Japón?" y={470} size={170} color="#D7372A" side="#4A0A06" at={6} enter="spin" />
    </AbsoluteFill>
  );
};
const ZenPlanes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={path(f, [0.8, 1.2, 7.2], [-0.6, 1.2, 6.2], 120)} look={[0, 1.6, 0]}>
        <Toy position={[0, 0, 0]} {...AGENT} anim="wave" />
        <Torii3D position={[-2.0, 0, -2.2]} scale={0.5} />
        <Dome3D position={[2.0, 0, -2.2]} scale={0.45} />
        <Confetti count={20} area={2} top={3.5} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 300, translate: "-50% -50%", scale: String(interpolate(f, [0, 12], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 1.6, 0.5, 1) })), borderRadius: "50%", border: "8px solid #FFFFFF", boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>
        <Logo size={200} />
      </div>
      <Text3D text="los mejores planes" y={530} size={110} color="#FFFFFF" at={6} enter="swing" />
      <Typed text="te cotiza una persona" y={650} size={60} color={ZEN.lime} at={s(3)} />
    </AbsoluteFill>
  );
};
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
  </AbsoluteFill>
);

export const ZenBug: React.FC = () => (
  <div style={{ position: "absolute", left: 36, top: 110, display: "flex", alignItems: "center", gap: 12, pointerEvents: "none" }}>
    <div style={{ borderRadius: "50%", border: "4px solid #FFFFFF" }}>
      <Logo size={70} />
    </div>
    <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 32, color: "#FFFFFF", ...outline(5) }}>Zen Travel Medellín</div>
  </div>
);

const ZW = cutsAt(9, ["En", "a"]);
// Length of the last step in video seconds (voice / rate + 6 frames + the 90-frame end hold).
const ZEN_STEP_S = (Math.ceil(((voice.seconds[9] as number) / 1.2) * 30) + 6 + 90) / 30;

export const ZenHiroshima = makeSerieVideo({
  voice,
  voiceFolder: "zen-hiroshima",
  rate: 1.2,
  listOf: 3,
  giftStep: 9,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "iris", "slide", "cube", "zoom", "push", "wipe", "clock"],
  brand: { Bug: ZenBug, highlight: ZEN.lime, captionBox: "rgba(15,30,22,0.8)", base: "#0B0B10" },
  steps: [
    { name: "Arranque", shots: shotsOf(0, [CiudadAerea, Reloj814, Tranvia, Escuela, UnMinuto], ["Son", "La", "los", "y"]) },
    { name: "El avión", shots: shotsOf(1, [EnolaGay, PuenteT], ["un"]) },
    { name: "La caída", shots: shotsOf(2, [Reloj815, Suelta, Cronometro, Altura600], ["Suelta", "Cae", "y"]) },
    { name: "La explosión", shots: shotsOf(3, [Destello, BolaFuego, OndaExpansiva, Hongo], ["Una", "una", "y"]) },
    { name: "El costo", shots: [{ C: Faroles }] },
    { name: "Dato: tranvía", n: 1, shots: shotsOf(5, [DatosNadie, TranviaVuelve, TranviaHoy], ["Tres", "y"]) },
    { name: "Dato: árboles", n: 2, shots: shotsOf(6, [Arboles170, GinkgoVivo], ["Los"]) },
    { name: "Dato: Yamaguchi", n: 3, shots: shotsOf(7, [Ingeniero, DosBombas], ["y"]) },
    { name: "Hoy", shots: shotsOf(8, [LlenaDeVida, Cupula, LlamaPaz, Miyajima], ["Puedes", "Llama", "y"]) },
    // The contact card takes the end hold (3 s) on top of its words, so it stays on screen ~6 s.
    { name: "Zen", shots: [{ C: QuieresJapon, w: ZW[0] / 1.2 }, { C: ZenPlanes, w: ZW[1] / 1.2 }, { C: Contacto, w: ZEN_STEP_S - (ZW[0] + ZW[1]) / 1.2 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniZenHiroshima: React.FC = () => (
  <AbsoluteFill>
    <World env="atardecer" cam={[0, 3, 15]} look={[0, 4, 0]} floor="#5A5040" ambient={0.9}>
      <City ruin={1} topple={1} blastAt={[0.2, 0, 0.3]} />
      <Mushroom position={[0.2, 0, 0.3]} g={0.8} />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,10,16,0.7) 0%, rgba(10,10,16,0.2) 45%, rgba(10,10,16,0) 60%)" }} />
    <Center top={230} style={{ ...big(150) }}>Hiroshima</Center>
    <Center top={400} style={{ ...big(84, "#F3CF6A") }}>lo que casi nadie</Center>
    <Center top={500} style={{ ...big(84, "#F3CF6A") }}>sabe de la bomba</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: "6px solid #FFFFFF" }}>
        <Logo size={120} />
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
