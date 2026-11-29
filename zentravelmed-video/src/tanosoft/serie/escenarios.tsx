// Environments for the new TanoSoft series style: every example lives in its own world
// (studio colours, a street by day, a sunset, a night club, a vault, an archive…).
// Vinotinto and beige stay as accents (clothes, signs, the gift ribbon), not as the background.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { sans } from "../../fonts";
import { T } from "../gitgithub";
import { Stage, V3 } from "../led/kit3d";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const c01 = (x: number) => Math.min(1, Math.max(0, x));

export type EnvName = "azul" | "rosa" | "menta" | "arena" | "calle" | "atardecer" | "noche" | "boveda" | "archivo" | "restaurante" | "lila";

export const ENV: Record<EnvName, { top: string; bottom: string; floor: string; ambient?: number }> = {
  azul: { top: "#8EC3E8", bottom: "#DCEEF8", floor: "#B9D8EC" },
  rosa: { top: "#F39BB2", bottom: "#FBD9E2", floor: "#F4B9C8" },
  menta: { top: "#8FD3B4", bottom: "#DDF3E8", floor: "#B4E2CC" },
  arena: { top: "#F1C45A", bottom: "#FBE7B0", floor: "#F0D48A" },
  lila: { top: "#B9A6E8", bottom: "#E8E0FA", floor: "#CFC2F0" },
  calle: { top: "#6FB0E6", bottom: "#D3EAF9", floor: "#6B707A" },
  atardecer: { top: "#5A2A5E", bottom: "#F4A46A", floor: "#6B4A52", ambient: 0.8 },
  noche: { top: "#0E0A1E", bottom: "#2A1A44", floor: "#1B1626", ambient: 0.45 },
  boveda: { top: "#1E262E", bottom: "#4E5C68", floor: "#3A424A", ambient: 0.75 },
  archivo: { top: "#123040", bottom: "#3E6A7A", floor: "#2A4A58", ambient: 0.8 },
  restaurante: { top: "#CFE3EE", bottom: "#F2F7FA", floor: "#B07A4A" },
};

// Sky / studio backdrop, plus a sun, clouds or stars depending on the environment.
export const Sky: React.FC<{ env: EnvName }> = ({ env }) => {
  const f = useCurrentFrame();
  const e = ENV[env];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${e.top} 0%, ${e.bottom} 70%)` }}>
      {env === "calle" ? (
        <>
          <div style={{ position: "absolute", left: 760, top: 300, width: 170, height: 170, borderRadius: 85, background: "#FFE08A", boxShadow: "0 0 90px 30px rgba(255,224,138,0.6)" }} />
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: ((i * 420 + f * (1.2 + i * 0.3)) % 1500) - 300, top: 380 + i * 130, width: 280, height: 80, borderRadius: 40, background: "rgba(255,255,255,0.85)", boxShadow: "60px -30px 0 10px rgba(255,255,255,0.85)" }} />
          ))}
        </>
      ) : null}
      {env === "atardecer" ? <div style={{ position: "absolute", left: 340, top: 860, width: 400, height: 400, borderRadius: 200, background: "#FFC26B", boxShadow: "0 0 120px 40px rgba(255,170,90,0.6)" }} /> : null}
      {env === "noche"
        ? Array.from({ length: 60 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: random(`sx${i}`) * 1080, top: random(`sy${i}`) * 900, width: 4, height: 4, borderRadius: 2, background: "#FFFFFF", opacity: 0.3 + 0.7 * Math.abs(Math.sin(f / 9 + i)) }} />
          ))
        : null}
      {["azul", "rosa", "menta", "arena", "lila"].includes(env) ? (
        // studio: soft spotlight circle behind the subject
        <div style={{ position: "absolute", left: 90, top: 420, width: 900, height: 900, borderRadius: 450, background: "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%)" }} />
      ) : null}
    </AbsoluteFill>
  );
};

// A 3D scene inside an environment.
export const World: React.FC<{ env: EnvName; cam: V3; look: V3; ambient?: number; floor?: string | null; children: React.ReactNode; fov?: number }> = ({ env, cam, look, ambient, floor, children, fov }) => (
  <AbsoluteFill>
    <Sky env={env} />
    <Stage cam={cam} look={look} floor={floor === undefined ? ENV[env].floor : floor} ambient={ambient ?? ENV[env].ambient ?? 1} fov={fov}>
      {children}
    </Stage>
  </AbsoluteFill>
);

// Callout tag that points down at something in the scene.
export const Tag: React.FC<{ x: number; y: number; text: string; bg?: string; color?: string; at?: number; size?: number }> = ({ x, y, text, bg = "#FFFFFF", color = T.ink, at = 0, size = 44 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -100%", opacity: p, scale: String(0.6 + 0.4 * p), transformOrigin: "50% 100%" }}>
      <div style={{ background: bg, color, fontFamily: sans, fontWeight: 700, fontSize: size, padding: "12px 26px", borderRadius: 18, boxShadow: "0 12px 26px rgba(0,0,0,0.25)", whiteSpace: "nowrap" }}>{text}</div>
      <div style={{ width: 0, height: 0, margin: "0 auto", borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: `18px solid ${bg}` }} />
    </div>
  );
};

// ---------- Props ----------
const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);

// Gift box: vinotinto box, beige ribbon. `open` lifts the lid away.
export const GiftBox: React.FC<{ position?: V3; scale?: number; open?: number; wiggle?: boolean }> = ({ position = [0, 0, 0], scale = 1, open = 0, wiggle }) => {
  const f = useCurrentFrame();
  const hop = wiggle ? Math.abs(Math.sin(f / 5)) * 0.18 : 0;
  const tilt = wiggle ? Math.sin(f / 2.5) * 0.08 : 0;
  return (
    <group position={[position[0], position[1] + hop, position[2]]} scale={scale} rotation={[0, 0.5, tilt]}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <M c={T.wine} />
      </mesh>
      {[0, Math.PI / 2].map((r) => (
        <mesh key={r} position={[0, 0.5, 0]} rotation={[0, r, 0]}>
          <boxGeometry args={[1.02, 1.0, 0.16]} />
          <M c={T.beige} />
        </mesh>
      ))}
      <group position={[open * 0.6, 1.0 + open * 1.4, 0]} rotation={[0, 0, -open * 0.9]}>
        <mesh position={[0, 0.08, 0]}>
          <boxGeometry args={[1.12, 0.18, 1.12]} />
          <M c={T.rose} />
        </mesh>
        {([-1, 1] as const).map((s) => (
          <mesh key={s} position={[s * 0.18, 0.28, 0]} rotation={[0, 0, s * 0.6]}>
            <torusGeometry args={[0.16, 0.05, 8, 20]} />
            <M c={T.beige} />
          </mesh>
        ))}
      </group>
      {open > 0.3 ? (
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.9, 20, 14]} />
          <meshBasicMaterial color="#FFE08A" transparent opacity={0.35 * c01(open * 2 - 0.6)} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ) : null}
    </group>
  );
};

export const Mailbox: React.FC<{ position?: V3; color?: string }> = ({ position = [0, 0, 0], color = T.wine }) => (
  <group position={position}>
    <mesh position={[0, 0.5, 0]}>
      <cylinderGeometry args={[0.06, 0.06, 1.0, 10]} />
      <M c="#3A3A40" />
    </mesh>
    <mesh position={[0, 1.2, 0]}>
      <boxGeometry args={[0.7, 0.6, 0.55]} />
      <M c={color} />
    </mesh>
    <mesh position={[0, 1.5, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.275, 0.275, 0.7, 20, 1, false, 0, Math.PI]} />
      <M c={color} />
    </mesh>
    <mesh position={[0, 1.32, 0.28]}>
      <boxGeometry args={[0.4, 0.05, 0.02]} />
      <M c="#1B1B1F" />
    </mesh>
    <mesh position={[0, 1.1, 0.28]}>
      <planeGeometry args={[0.36, 0.14]} />
      <meshBasicMaterial color={T.beige} />
    </mesh>
  </group>
);

export const Envelope: React.FC<{ position?: V3; rotation?: V3; scale?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh>
      <boxGeometry args={[0.5, 0.32, 0.02]} />
      <M c="#FFFFFF" r={0.9} />
    </mesh>
    <mesh position={[0, 0.07, 0.012]} rotation={[0, 0, Math.PI]}>
      <circleGeometry args={[0.25, 3, Math.PI / 2]} />
      <meshBasicMaterial color="#E9E2D8" />
    </mesh>
    <mesh position={[0.17, 0.08, 0.013]}>
      <planeGeometry args={[0.08, 0.1]} />
      <meshBasicMaterial color={T.rose} />
    </mesh>
  </group>
);

// A simple building for the street.
export const House2: React.FC<{ position: V3; w?: number; h?: number; color: string; roof?: string; seed?: string }> = ({ position, w = 1.6, h = 2.2, color, roof = T.wine, seed = "h" }) => (
  <group position={position}>
    <mesh position={[0, h / 2, 0]}>
      <boxGeometry args={[w, h, 1.2]} />
      <M c={color} r={0.9} />
    </mesh>
    <mesh position={[0, h + 0.06, 0]}>
      <boxGeometry args={[w + 0.12, 0.12, 1.3]} />
      <M c={roof} />
    </mesh>
    {Array.from({ length: Math.floor(h / 0.7) * 2 }, (_, k) => {
      const r = Math.floor(k / 2);
      const c = k % 2;
      return (
        <mesh key={k} position={[(c - 0.5) * w * 0.5, 0.55 + r * 0.7, 0.61]}>
          <planeGeometry args={[0.36, 0.42]} />
          <meshBasicMaterial color={random(`${seed}${k}`) > 0.5 ? "#9EC5E8" : "#5B7FA6"} />
        </mesh>
      );
    })}
  </group>
);

export const Key3D: React.FC<{ position?: V3; rotation?: V3; scale?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[-0.55, 0, 0]}>
      <torusGeometry args={[0.28, 0.09, 14, 32]} />
      <M c="#E2B33C" r={0.25} m={0.8} e="#5A3E00" ei={0.3} />
    </mesh>
    <mesh position={[0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.07, 0.07, 1.0, 16]} />
      <M c="#E2B33C" r={0.25} m={0.8} e="#5A3E00" ei={0.3} />
    </mesh>
    {[0.45, 0.6].map((x, i) => (
      <mesh key={x} position={[x, -0.13 - i * 0.03, 0]}>
        <boxGeometry args={[0.08, 0.2 + i * 0.06, 0.1]} />
        <M c="#E2B33C" r={0.25} m={0.8} e="#5A3E00" ei={0.3} />
      </mesh>
    ))}
  </group>
);

export const VaultDoor: React.FC<{ position?: V3; spin?: number }> = ({ position = [0, 0, 0], spin = 0 }) => (
  <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[1.8, 1.8, 0.3, 48]} />
      <M c="#8C969F" r={0.3} m={0.8} />
    </mesh>
    <mesh position={[0, 0, 0.16]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[1.45, 1.45, 0.05, 48]} />
      <M c="#A9B3BC" r={0.25} m={0.8} />
    </mesh>
    <group position={[0, 0, 0.25]} rotation={[0, 0, spin]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
          <boxGeometry args={[1.6, 0.09, 0.09]} />
          <M c="#5B6670" r={0.3} m={0.8} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.14, 24]} />
        <M c="#5B6670" r={0.3} m={0.8} />
      </mesh>
    </group>
  </group>
);

export const AlarmLight: React.FC<{ position: V3; on?: boolean }> = ({ position, on = true }) => {
  const f = useCurrentFrame();
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.16, 0.2, 0.25, 16]} />
        <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={on ? 1.2 : 0.1} transparent opacity={0.9} />
      </mesh>
      {on ? <pointLight color="#EF4444" intensity={(Math.sin(f / 2) + 1) * 6} distance={8} decay={1.3} /> : null}
    </group>
  );
};

// Night club front: dark wall, door and neon frame (rose), a velvet rope.
export const ClubFront: React.FC<{ position?: V3; glow?: number; open?: number }> = ({ position = [0, 0, 0], glow = 1, open = 0 }) => {
  const f = useCurrentFrame();
  const flick = 0.85 + 0.15 * Math.sin(f / 3);
  const neon = (c: string) => <meshBasicMaterial color={new THREE.Color(c).multiplyScalar(0.4 + 0.6 * glow * flick)} />;
  return (
    <group position={position}>
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[6, 3.2, 0.2]} />
        <M c="#241A33" r={0.9} />
      </mesh>
      <mesh position={[0, 0.95, 0.11]}>
        <planeGeometry args={[1.0, 1.9]} />
        <meshBasicMaterial color={new THREE.Color("#120C1C").lerp(new THREE.Color("#F39BB2"), open)} />
      </mesh>
      {[
        [0, 1.95, 1.3, 0.06],
        [-0.62, 0.95, 0.06, 2.0],
        [0.62, 0.95, 0.06, 2.0],
      ].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x, y, 0.13]}>
          <boxGeometry args={[w, h, 0.04]} />
          {neon(T.rose)}
        </mesh>
      ))}
      {/* neon sign: a heart and a wave */}
      <mesh position={[-1.7, 2.3, 0.13]} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[0.28, 0.035, 8, 32]} />
        {neon("#9EE6FF")}
      </mesh>
      <mesh position={[1.7, 2.3, 0.13]}>
        <torusGeometry args={[0.28, 0.035, 8, 32, Math.PI * 1.6]} />
        {neon(T.rose)}
      </mesh>
      <pointLight position={[0, 1.5, 1.2]} color={T.rose} intensity={6 * glow} distance={6} decay={1.4} />
      {/* velvet rope */}
      {[-1.2, 1.2].map((x) => (
        <mesh key={x} position={[x, 0.45, 0.9]}>
          <cylinderGeometry args={[0.05, 0.07, 0.9, 10]} />
          <M c="#E2B33C" m={0.8} r={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 0.78, 0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 2.4, 8]} />
        <M c={T.wine} />
      </mesh>
    </group>
  );
};

// Archive: long aisles of shelves with boxes (the next video: databases).
export const Archive: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  const colors = ["#C9A27A", "#B5865A", T.beige, T.rose, "#8FD3B4", "#9EC5E8"];
  return (
    <group>
      {([-1, 1] as const).flatMap((side) =>
        Array.from({ length: rows }, (_, r) => (
          <group key={`${side}${r}`} position={[side * 1.6, 0, -r * 1.6]} rotation={[0, (side * -Math.PI) / 2, 0]}>
            <mesh position={[0, 1.6, -0.25]}>
              <boxGeometry args={[1.4, 3.2, 0.05]} />
              <M c="#2E3A44" />
            </mesh>
            {[0.3, 1.0, 1.7, 2.4].map((y, s) => (
              <group key={y}>
                <mesh position={[0, y - 0.05, 0]}>
                  <boxGeometry args={[1.4, 0.05, 0.5]} />
                  <M c="#4A5A66" />
                </mesh>
                {[-0.45, 0, 0.45].map((x, b) => (
                  <mesh key={x} position={[x, y + 0.2, 0]}>
                    <boxGeometry args={[0.38, 0.4, 0.42]} />
                    <M c={colors[(r * 7 + s * 3 + b + (side > 0 ? 2 : 0)) % colors.length]} r={0.9} />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        )),
      )}
    </group>
  );
};
