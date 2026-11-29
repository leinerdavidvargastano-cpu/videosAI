// 3D kit (three.js via @remotion/three): toy characters ("muñequitos"), LEDs, machines…
// Everything is driven by useCurrentFrame(), so every render is identical.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";

export type V3 = [number, number, number];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- Stage: canvas + camera + lights + floor ----------
const Rig: React.FC<{ pos: V3; look: V3 }> = ({ pos, look }) => {
  const camera = useThree((s) => s.camera);
  camera.position.set(...pos);
  camera.lookAt(...look);
  camera.updateProjectionMatrix();
  return null;
};

export const Stage: React.FC<{
  cam: V3;
  look: V3;
  fov?: number;
  floor?: string | null;
  ambient?: number;
  children: React.ReactNode;
}> = ({ cam, look, fov = 50, floor = "#4A1A27", ambient = 1, children }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas flat width={width} height={height} camera={{ fov, position: cam, near: 0.1, far: 200 }} style={{ position: "absolute", inset: 0 }}>
      <Rig pos={cam} look={look} />
      <ambientLight intensity={0.55 * ambient} />
      <hemisphereLight args={["#FFF1E0", "#3A1420", 1.0 * ambient]} />
      <directionalLight position={[4, 8, 6]} intensity={1.9 * ambient} />
      <directionalLight position={[-5, 3, -4]} intensity={0.7 * ambient} color="#E9D8BE" />
      {floor ? (
        <mesh rotation-x={-Math.PI / 2}>
          <circleGeometry args={[14, 64]} />
          <meshStandardMaterial color={floor} roughness={0.95} />
        </mesh>
      ) : null}
      {children}
    </ThreeCanvas>
  );
};

export const orbit = (angle: number, radius: number, height: number, center: V3 = [0, 0, 0]): V3 => [
  center[0] + Math.sin(angle) * radius,
  height,
  center[2] + Math.cos(angle) * radius,
];
export const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// ---------- Toy character ----------
export type Mood = "happy" | "sad" | "shock" | "angry";
export type Anim = "idle" | "jump" | "shake" | "wave" | "work" | "shrug" | "point" | "walk" | "carry" | "serve";

const Mat: React.FC<{ c: string; r?: number; m?: number }> = ({ c, r = 0.55, m = 0 }) => <meshStandardMaterial color={c} roughness={r} metalness={m} />;

export const Toy: React.FC<{
  position?: V3;
  rotY?: number;
  shirt: string;
  skin?: string;
  hair?: string;
  coat?: boolean;
  tie?: string;
  glasses?: boolean;
  mood?: Mood;
  anim?: Anim;
  scale?: number;
  phase?: number;
  wrench?: boolean;
  hat?: boolean; // chef's hat
  helmet?: string; // hard hat colour
  tool?: React.ReactNode; // anything held in the right hand (roller, trowel…)
}> = ({ position = [0, 0, 0], rotY = 0, shirt, skin = "#E7B58C", hair = "#2A1B12", coat, tie, glasses, mood = "happy", anim = "idle", scale = 1, phase = 0, wrench, hat, helmet, tool }) => {
  const f = useCurrentFrame() + phase;
  let y = Math.sin(f / 10) * 0.015;
  let armA: V3 = [0, 0, -0.15]; // viewer-left arm (x < 0)
  let armB: V3 = [0, 0, 0.15]; // viewer-right arm (x > 0)
  let head: V3 = [0, 0, 0];
  let legA = 0;
  let legB = 0;
  switch (anim) {
    case "jump":
      y = Math.abs(Math.sin(f / 5)) * 0.4;
      armA = [0, 0, -2.6 - Math.sin(f / 3) * 0.2];
      armB = [0, 0, 2.6 + Math.sin(f / 3) * 0.2];
      break;
    case "shake":
      armA = [0.3, 0, -2.5];
      armB = [0.3, 0, 2.5];
      head = [0, Math.sin(f / 2.5) * 0.35, 0];
      break;
    case "wave":
      armB = [0, 0, 2.5 + Math.sin(f / 3) * 0.4];
      y = Math.abs(Math.sin(f / 7)) * 0.06;
      break;
    case "work":
      armB = [-1.4 + Math.sin(f / 2.2) * 0.55, 0, 0.1];
      armA = [-1.0, 0, -0.2];
      head = [0.25, 0, 0];
      break;
    case "shrug":
      armA = [-0.2, 0, -0.9];
      armB = [-0.2, 0, 0.9];
      head = [0, 0, Math.sin(f / 8) * 0.15];
      break;
    case "point":
      armB = [-1.55 + Math.sin(f / 3) * 0.12, 0, 0.05];
      armA = [0, 0, -0.55];
      head = [0, 0, Math.sin(f / 2) * 0.05];
      break;
    case "walk":
      legA = Math.sin(f / 4) * 0.5;
      legB = -legA;
      armA = [-legA * 0.8, 0, -0.12];
      armB = [legA * 0.8, 0, 0.12];
      y = Math.abs(Math.sin(f / 4)) * 0.05;
      break;
    case "carry": // walking with both hands forward (a tray, a ticket…)
      legA = Math.sin(f / 4) * 0.45;
      legB = -legA;
      armA = [-1.35, 0, -0.1];
      armB = [-1.35, 0, 0.1];
      y = Math.abs(Math.sin(f / 4)) * 0.04;
      break;
    case "serve": // standing, both hands forward
      armA = [-1.35 + Math.sin(f / 9) * 0.05, 0, -0.1];
      armB = [-1.35 + Math.sin(f / 9) * 0.05, 0, 0.1];
      break;
    default:
      break;
  }
  const blink = (f + 45) % 90 < 4 ? 0.12 : 1; // never blinking on frame 0 (thumbnails, first frame)
  const eyeR = mood === "shock" ? 0.075 : 0.055;
  const body = coat ? "#F5F1EA" : shirt;
  const arm = coat ? "#F5F1EA" : shirt;

  const Arm: React.FC<{ side: -1 | 1; rot: V3 }> = ({ side, rot }) => (
    <group position={[side * 0.33, 1.02, 0]} rotation={rot}>
      <mesh position={[0, -0.2, 0]}>
        <capsuleGeometry args={[0.085, 0.3, 6, 12]} />
        <Mat c={arm} />
      </mesh>
      <mesh position={[0, -0.44, 0]}>
        <sphereGeometry args={[0.1, 16, 12]} />
        <Mat c={skin} />
      </mesh>
      {wrench && side === 1 ? (
        <group position={[0, -0.5, 0.05]} rotation={[1.2, 0, 0]}>
          <mesh position={[0, 0.0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.45, 8]} />
            <Mat c="#9AA6AF" r={0.3} m={0.7} />
          </mesh>
          <mesh position={[0, 0.25, 0]}>
            <torusGeometry args={[0.07, 0.03, 8, 16, Math.PI * 1.5]} />
            <Mat c="#9AA6AF" r={0.3} m={0.7} />
          </mesh>
        </group>
      ) : null}
      {tool && side === 1 ? <group position={[0, -0.5, 0.05]}>{tool}</group> : null}
    </group>
  );

  return (
    <group position={position} rotation={[0, rotY, 0]} scale={scale}>
      {/* soft contact shadow */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.006, 0]} scale={1 - y * 0.8}>
        <circleGeometry args={[0.45, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.28} depthWrite={false} />
      </mesh>
      <group position={[0, y, 0]}>
        {/* legs + shoes */}
        {([-1, 1] as const).map((s) => (
          <group key={s} position={[s * 0.13, 0.42, 0]} rotation={[s < 0 ? legA : legB, 0, 0]}>
            <mesh position={[0, -0.2, 0]}>
              <capsuleGeometry args={[0.1, 0.22, 6, 12]} />
              <Mat c="#2C2430" />
            </mesh>
            <mesh position={[0, -0.36, 0.05]} scale={[1, 0.55, 1.4]}>
              <sphereGeometry args={[0.12, 16, 12]} />
              <Mat c="#17121A" />
            </mesh>
          </group>
        ))}
        {/* body */}
        <mesh position={[0, 0.75, 0]}>
          <capsuleGeometry args={[0.3, 0.35, 8, 20]} />
          <Mat c={body} />
        </mesh>
        {coat ? (
          <mesh position={[0, 1.0, 0.25]} rotation={[0.35, 0, Math.PI / 4]}>
            <boxGeometry args={[0.16, 0.16, 0.05]} />
            <Mat c={shirt} />
          </mesh>
        ) : null}
        {tie ? (
          <mesh position={[0, 0.84, 0.3]} rotation={[-0.15, 0, 0]}>
            <boxGeometry args={[0.08, 0.32, 0.03]} />
            <Mat c={tie} />
          </mesh>
        ) : null}
        <Arm side={-1} rot={armA} />
        <Arm side={1} rot={armB} />
        {/* head */}
        <group position={[0, 1.38, 0]} rotation={head}>
          <mesh>
            <sphereGeometry args={[0.36, 32, 24]} />
            <Mat c={skin} />
          </mesh>
          <mesh rotation={[-0.35, 0, 0]}>
            <sphereGeometry args={[0.38, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.42]} />
            <Mat c={hair} r={0.8} />
          </mesh>
          {([-1, 1] as const).map((s) => (
            <group key={s}>
              <mesh position={[s * 0.12, 0.04, 0.325]} scale={[1, blink, 0.6]}>
                <sphereGeometry args={[eyeR, 16, 12]} />
                <meshStandardMaterial color="#111111" roughness={0.2} />
              </mesh>
              <mesh position={[s * 0.12 + 0.018, 0.06, 0.36]} scale={[1, blink, 1]}>
                <sphereGeometry args={[0.016, 8, 8]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
              <mesh position={[s * 0.2, -0.04, 0.29]} scale={[1, 0.6, 0.25]}>
                <sphereGeometry args={[0.06, 12, 10]} />
                <Mat c="#F28B9B" />
              </mesh>
              {glasses ? (
                <mesh position={[s * 0.12, 0.04, 0.35]}>
                  <torusGeometry args={[0.085, 0.014, 8, 24]} />
                  <Mat c="#1B1B1F" r={0.3} />
                </mesh>
              ) : null}
              {mood === "angry" ? (
                <mesh position={[s * 0.12, 0.15, 0.33]} rotation={[0, 0, s * -0.45]}>
                  <boxGeometry args={[0.13, 0.03, 0.03]} />
                  <Mat c="#1B1B1F" />
                </mesh>
              ) : null}
            </group>
          ))}
          {helmet ? (
            <group position={[0, 0.12, 0]}>
              <mesh>
                <sphereGeometry args={[0.4, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
                <Mat c={helmet} r={0.35} />
              </mesh>
              <mesh position={[0, 0.0, 0.06]} scale={[1, 1, 1.12]}>
                <cylinderGeometry args={[0.47, 0.47, 0.03, 28]} />
                <Mat c={helmet} r={0.35} />
              </mesh>
            </group>
          ) : null}
          {hat ? (
            <group position={[0, 0.3, -0.02]}>
              <mesh position={[0, 0.1, 0]}>
                <cylinderGeometry args={[0.27, 0.25, 0.26, 24]} />
                <Mat c="#FFFFFF" r={0.8} />
              </mesh>
              <mesh position={[0, 0.33, 0]} scale={[1, 0.62, 1]}>
                <sphereGeometry args={[0.36, 24, 16]} />
                <Mat c="#FFFFFF" r={0.8} />
              </mesh>
            </group>
          ) : null}
          {glasses ? (
            <mesh position={[0, 0.04, 0.36]}>
              <boxGeometry args={[0.07, 0.014, 0.014]} />
              <Mat c="#1B1B1F" />
            </mesh>
          ) : null}
          {/* mouth */}
          {mood === "shock" ? (
            <mesh position={[0, -0.12, 0.33]} scale={[1, 1.3, 0.5]}>
              <sphereGeometry args={[0.055, 16, 12]} />
              <meshStandardMaterial color="#3A0D14" />
            </mesh>
          ) : (
            <mesh position={[0, mood === "happy" ? -0.08 : -0.14, 0.335]} rotation={[0, 0, mood === "happy" ? Math.PI : 0]}>
              <torusGeometry args={[0.09, 0.02, 8, 20, Math.PI]} />
              <meshStandardMaterial color="#3A0D14" />
            </mesh>
          )}
        </group>
      </group>
    </group>
  );
};

// ---------- LED ----------
export const Led3D: React.FC<{ color: string; on: number; position?: V3; scale?: number }> = ({ color, on, position = [0, 0, 0], scale = 1 }) => (
  <group position={position} scale={scale}>
    {([-1, 1] as const).map((s) => (
      <mesh key={s} position={[s * 0.12, 0.5, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 1.0, 8]} />
        <Mat c="#C9CED3" r={0.3} m={0.8} />
      </mesh>
    ))}
    <mesh position={[0, 1.04, 0]}>
      <cylinderGeometry args={[0.42, 0.42, 0.08, 32]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.1 + on * 1.5} transparent opacity={0.92} roughness={0.25} />
    </mesh>
    <mesh position={[0, 1.35, 0]}>
      <cylinderGeometry args={[0.36, 0.36, 0.55, 32]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.1 + on * 2.2} transparent opacity={0.88} roughness={0.2} />
    </mesh>
    <mesh position={[0, 1.625, 0]}>
      <sphereGeometry args={[0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.1 + on * 2.2} transparent opacity={0.88} roughness={0.2} />
    </mesh>
    <mesh position={[0, 1.2, 0]}>
      <boxGeometry args={[0.12, 0.12, 0.12]} />
      <Mat c="#2B2B2B" />
    </mesh>
    {/* glow halos */}
    <mesh position={[0, 1.45, 0]}>
      <sphereGeometry args={[0.85, 24, 16]} />
      <meshBasicMaterial color={color} transparent opacity={on * 0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
    <mesh position={[0, 1.45, 0]}>
      <sphereGeometry args={[1.7, 24, 16]} />
      <meshBasicMaterial color={color} transparent opacity={on * 0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
    <pointLight position={[0, 1.6, 0.6]} color={color} intensity={on * 10} distance={7} decay={1.5} />
  </group>
);

// ---------- Particles ----------
export const Sparks: React.FC<{ origin: V3; start?: number; loop?: number; count?: number; color?: string; seed?: string; speed?: number }> = ({
  origin,
  start = 0,
  loop,
  count = 14,
  color = "#FFD36B",
  seed = "s",
  speed = 0.06,
}) => {
  const f = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const raw = f - start - (loop ? (i * loop) / count : 0);
        if (raw < 0) return null;
        const t = loop ? raw % loop : raw;
        const life = loop ?? 24;
        if (t > life) return null;
        const a = random(`${seed}a${i}`) * Math.PI * 2;
        const up = 0.4 + random(`${seed}u${i}`) * 0.8;
        const v = speed * (0.6 + random(`${seed}v${i}`));
        const p: V3 = [origin[0] + Math.cos(a) * v * t, origin[1] + up * v * t - 0.0025 * t * t, origin[2] + Math.sin(a) * v * t];
        return (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.035, 6, 6]} />
            <meshBasicMaterial color={color} transparent opacity={1 - t / life} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        );
      })}
    </group>
  );
};

export const Smoke: React.FC<{ origin: V3; start?: number; count?: number; loop?: number; color?: string; seed?: string; size?: number }> = ({
  origin,
  start = 0,
  count = 8,
  loop = 60,
  color = "#8A7F86",
  seed = "k",
  size = 0.35,
}) => {
  const f = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const raw = f - start - (i * loop) / count;
        if (raw < 0) return null;
        const t = (raw % loop) / loop;
        return (
          <mesh key={i} position={[origin[0] + (random(`${seed}x${i}`) - 0.5) * 0.6 * t, origin[1] + t * 1.8, origin[2] + (random(`${seed}z${i}`) - 0.5) * 0.4]} scale={size * (0.6 + t * 1.8)}>
            <sphereGeometry args={[1, 14, 10]} />
            <meshStandardMaterial color={color} transparent opacity={0.6 * (1 - t)} depthWrite={false} roughness={1} />
          </mesh>
        );
      })}
    </group>
  );
};

export const Confetti: React.FC<{ count?: number; area?: number; top?: number }> = ({ count = 40, area = 4, top = 5 }) => {
  const f = useCurrentFrame();
  const colors = ["#E9D8BE", "#C4506A", "#3B82F6", "#FACC15", "#22C55E"];
  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const y = top - ((f * (0.03 + random(`cy${i}`) * 0.03) + random(`c0${i}`) * top) % top);
        return (
          <mesh key={i} position={[(random(`cx${i}`) - 0.5) * area * 2, y, (random(`cz${i}`) - 0.5) * area]} rotation={[f * 0.1 + i, f * 0.07, i]}>
            <boxGeometry args={[0.1, 0.16, 0.01]} />
            <meshBasicMaterial color={colors[i % colors.length]} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
};

// ---------- Props ----------
export const Tower: React.FC<{ position: V3; w: number; h: number; d: number; color: string; lit: string; litAmount: number; seed: string }> = ({ position, w, h, d, color, lit, litAmount, seed }) => {
  const floors = Math.floor(h / 0.42);
  const cols = Math.max(1, Math.floor(w / 0.36));
  return (
    <group position={position}>
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[w, h, d]} />
        <Mat c={color} r={0.7} />
      </mesh>
      {Array.from({ length: floors * cols }, (_, k) => {
        const r = Math.floor(k / cols);
        const c = k % cols;
        const on = random(`${seed}${k}`) < litAmount;
        return (
          <mesh key={k} position={[-w / 2 + (c + 0.5) * (w / cols), 0.3 + r * 0.42, d / 2 + 0.005]}>
            <planeGeometry args={[(w / cols) * 0.55, 0.22]} />
            <meshBasicMaterial color={on ? lit : "#2A1A20"} />
          </mesh>
        );
      })}
    </group>
  );
};

export const Factory: React.FC<{ position?: V3; nightLight?: number }> = ({ position = [0, 0, 0], nightLight = 0 }) => (
  <group position={position}>
    <mesh position={[0, 0.5, 0]}>
      <boxGeometry args={[2.0, 1.0, 1.4]} />
      <Mat c="#E9D8BE" r={0.8} />
    </mesh>
    <mesh position={[0, 1.25, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.5, 1, 1]}>
      <cylinderGeometry args={[1.05, 1.05, 1.5, 3]} />
      <Mat c="#7B1E33" r={0.7} />
    </mesh>
    <mesh position={[0.65, 1.6, -0.3]}>
      <cylinderGeometry args={[0.12, 0.14, 1.0, 16]} />
      <Mat c="#8A7F86" />
    </mesh>
    <mesh position={[0, 0.32, 0.705]}>
      <planeGeometry args={[0.4, 0.62]} />
      <meshBasicMaterial color={nightLight > 0.5 ? "#FFE7A8" : "#5A3A2A"} />
    </mesh>
    {[-0.62, 0.62].map((x) => (
      <mesh key={x} position={[x, 0.58, 0.705]}>
        <planeGeometry args={[0.36, 0.3]} />
        <meshBasicMaterial color={nightLight > 0.5 ? "#FFE7A8" : "#9EC5E8"} />
      </mesh>
    ))}
  </group>
);

export const SakuraTree: React.FC<{ position: V3; scale?: number }> = ({ position, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.5, 0]}>
      <cylinderGeometry args={[0.07, 0.1, 1.0, 8]} />
      <Mat c="#5A3A2A" />
    </mesh>
    {[
      [0, 1.15, 0, 0.45],
      [-0.3, 1.0, 0.1, 0.32],
      [0.3, 1.05, -0.05, 0.34],
      [0.05, 1.4, 0.05, 0.3],
    ].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]}>
        <sphereGeometry args={[r, 16, 12]} />
        <Mat c={i % 2 ? "#F6B8C8" : "#F3A3BA"} r={0.9} />
      </mesh>
    ))}
  </group>
);

// The crystal-growing machine (reactor) that Nakamura kept rebuilding.
export const Reactor: React.FC<{ position?: V3; glow?: string; glowAmount?: number; shake?: number }> = ({ position = [0, 0, 0], glow = "#3B82F6", glowAmount = 0.2, shake = 0 }) => {
  const f = useCurrentFrame();
  const dx = shake ? Math.sin(f * 2.3) * 0.03 * shake : 0;
  return (
    <group position={[position[0] + dx, position[1], position[2]]}>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[1.6, 0.6, 1.1]} />
        <Mat c="#5B6670" r={0.5} m={0.3} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.48, 0.48, 1.1, 32]} />
        <meshStandardMaterial color="#BFD6E8" transparent opacity={0.35} roughness={0.1} />
      </mesh>
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={0.3 + glowAmount * 2.5} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <sphereGeometry args={[0.45, 16, 12]} />
        <meshBasicMaterial color={glow} transparent opacity={glowAmount * 0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[0, 1.78, 0]}>
        <cylinderGeometry args={[0.55, 0.5, 0.18, 32]} />
        <Mat c="#8C969F" r={0.35} m={0.6} />
      </mesh>
      <mesh position={[0.75, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.35, 0.06, 10, 24, Math.PI]} />
        <Mat c="#C4506A" r={0.4} m={0.3} />
      </mesh>
      <mesh position={[-0.6, 0.75, 0.56]}>
        <boxGeometry args={[0.45, 0.3, 0.05]} />
        <Mat c="#1F262C" />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-0.74 + i * 0.14, 0.78, 0.59]}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color={(Math.floor(f / 6) + i) % 3 === 0 ? ["#22C55E", "#FACC15", "#EF4444"][i] : "#333333"} />
        </mesh>
      ))}
      <pointLight position={[0, 1.2, 0.8]} color={glow} intensity={glowAmount * 8} distance={5} decay={1.5} />
    </group>
  );
};

export const TV: React.FC<{ position?: V3; on: number; screen?: string }> = ({ position = [0, 0, 0], on, screen = "#3B82F6" }) => (
  <group position={position}>
    <mesh position={[0, 0.35, 0]}>
      <cylinderGeometry args={[0.06, 0.06, 0.7, 12]} />
      <Mat c="#2B2B2B" />
    </mesh>
    <mesh position={[0, 0.02, 0]}>
      <cylinderGeometry args={[0.4, 0.45, 0.04, 24]} />
      <Mat c="#2B2B2B" />
    </mesh>
    <mesh position={[0, 1.2, 0]}>
      <boxGeometry args={[1.9, 1.15, 0.1]} />
      <Mat c="#1B1B1F" r={0.4} />
    </mesh>
    <mesh position={[0, 1.2, 0.055]}>
      <planeGeometry args={[1.75, 1.0]} />
      <meshBasicMaterial color={on > 0 ? new THREE.Color("#0E0E12").lerp(new THREE.Color(screen), on) : "#0E0E12"} />
    </mesh>
    <pointLight position={[0, 1.2, 0.8]} color={screen} intensity={on * 4} distance={4} decay={1.5} />
  </group>
);

export const Bulb: React.FC<{ position?: V3; on: number; color?: string }> = ({ position = [0, 0, 0], on, color = "#FFF6E0" }) => (
  <group position={position}>
    <mesh position={[0, 0.9, 0]}>
      <cylinderGeometry args={[0.01, 0.01, 1.4, 6]} />
      <Mat c="#1B1B1F" />
    </mesh>
    <mesh position={[0, 0.15, 0]}>
      <cylinderGeometry args={[0.13, 0.15, 0.25, 16]} />
      <Mat c="#B8B8B8" r={0.3} m={0.8} />
    </mesh>
    <mesh position={[0, -0.2, 0]}>
      <sphereGeometry args={[0.3, 24, 16]} />
      <meshStandardMaterial color={on ? color : "#D9D9D9"} emissive={color} emissiveIntensity={on * 2} transparent opacity={0.9} roughness={0.15} />
    </mesh>
    <mesh position={[0, -0.2, 0]}>
      <sphereGeometry args={[0.9, 20, 14]} />
      <meshBasicMaterial color={color} transparent opacity={on * 0.25} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
    <pointLight position={[0, -0.3, 0.3]} color={color} intensity={on * 8} distance={6} decay={1.5} />
  </group>
);

export const Medal: React.FC<{ position?: V3; spin: number; scale?: number }> = ({ position = [0, 0, 0], spin, scale = 1 }) => (
  <group position={position} scale={scale}>
    {([-1, 1] as const).map((s) => (
      <mesh key={s} position={[s * 0.18, 0.75, -0.02]} rotation={[0, 0, s * 0.35]}>
        <boxGeometry args={[0.28, 0.9, 0.02]} />
        <Mat c={s < 0 ? "#7B1E33" : "#C4506A"} />
      </mesh>
    ))}
    <group rotation={[0, spin, 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.09, 48]} />
        <meshStandardMaterial color="#E2B33C" metalness={0.55} roughness={0.28} emissive="#5A3E00" emissiveIntensity={0.4} />
      </mesh>
      {([-1, 1] as const).map((s) => (
        <mesh key={s} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, s * 0.05]}>
          <cylinderGeometry args={[0.45, 0.45, 0.02, 48]} />
          <meshStandardMaterial color="#F3CF6A" metalness={0.5} roughness={0.25} emissive="#5A3E00" emissiveIntensity={0.3} />
        </mesh>
      ))}
    </group>
  </group>
);

export const RoundTable: React.FC<{ position?: V3; top?: string }> = ({ position = [0, 0, 0], top = "#E9D8BE" }) => (
  <group position={position}>
    <mesh position={[0, 0.8, 0]}>
      <cylinderGeometry args={[1.1, 1.1, 0.08, 40]} />
      <Mat c={top} r={0.6} />
    </mesh>
    <mesh position={[0, 0.4, 0]}>
      <cylinderGeometry args={[0.08, 0.12, 0.8, 12]} />
      <Mat c="#3A2A2F" />
    </mesh>
  </group>
);

export const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
