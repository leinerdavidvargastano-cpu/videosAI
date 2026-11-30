// 3D restaurant props for "Frontend y backend": the dining room (frontend) and the kitchen (backend).
// All animation comes from useCurrentFrame(), like the rest of the 3D kit.
import React from "react";
import { random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { T } from "../gitgithub";
import { Anim, Mood, Smoke, Toy, V3 } from "../led/kit3d";

const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);

export const STEEL = "#9AA3AB";

// ---------- Cast ----------
export const CHEF = { coat: true, shirt: T.wine, hat: true, hair: "#2A1B12", skin: "#D9A07A" } as const;
export const WAITER = { shirt: T.wine, tie: T.beige, hair: "#1E140D", skin: "#E7B58C" } as const;
export const CUSTOMERS = [
  { shirt: "#E0A85A", hair: "#3A2618", skin: "#C98B5E" },
  { shirt: "#3E7C6B", hair: "#151515", skin: "#F1C9A5" },
  { shirt: T.rose, hair: "#B07A3A", skin: "#E7B58C", glasses: true },
  { shirt: "#5B6FA8", hair: "#5A3A2A", skin: "#D9A07A" },
] as const;

// A customer "sitting": sunk into the floor behind a table, so the table hides the legs.
export const Seated: React.FC<{ position: V3; rotY?: number; who: (typeof CUSTOMERS)[number]; mood?: Mood; anim?: Anim; phase?: number; chair?: string }> = ({
  position,
  rotY = 0,
  who,
  mood = "happy",
  anim = "idle",
  phase = 0,
  chair = T.wine,
}) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <Chair position={[0, 0, -0.12]} color={chair} />
    <Toy position={[0, -0.32, 0]} {...who} mood={mood} anim={anim} phase={phase} />
  </group>
);

// The waiter carries whatever is passed in `holding` with both hands.
export const Waiter: React.FC<{ position?: V3; rotY?: number; scale?: number; anim?: Anim; mood?: Mood; holding?: React.ReactNode; phase?: number }> = ({
  position = [0, 0, 0],
  rotY = 0,
  scale = 1,
  anim = "carry",
  mood = "happy",
  holding,
  phase = 0,
}) => (
  <group position={position} rotation={[0, rotY, 0]} scale={scale}>
    <Toy {...WAITER} anim={anim} mood={mood} phase={phase} />
    {holding ? <group position={[0, 0.95, 0.47]}>{holding}</group> : null}
  </group>
);

// ---------- Dining room ----------
export const Chair: React.FC<{ position: V3; rotY?: number; color?: string }> = ({ position, rotY = 0, color = T.wine }) => (
  <group position={position} rotation={[0, rotY, 0]}>
    <mesh position={[0, 0.42, 0]}>
      <boxGeometry args={[0.5, 0.06, 0.5]} />
      <M c={color} />
    </mesh>
    <mesh position={[0, 0.78, -0.23]}>
      <boxGeometry args={[0.5, 0.66, 0.06]} />
      <M c={color} />
    </mesh>
    {[
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ].map(([a, b], i) => (
      <mesh key={i} position={[a * 0.21, 0.21, b * 0.21]}>
        <cylinderGeometry args={[0.025, 0.025, 0.42, 6]} />
        <M c="#3A2A2F" />
      </mesh>
    ))}
  </group>
);

export const CafeTable: React.FC<{ position: V3; r?: number; cloth?: string; children?: React.ReactNode }> = ({ position, r = 0.6, cloth = T.beige, children }) => (
  <group position={position}>
    <mesh position={[0, 0.72, 0]}>
      <cylinderGeometry args={[r, r, 0.05, 36]} />
      <M c={cloth} r={0.85} />
    </mesh>
    <mesh position={[0, 0.62, 0]}>
      <cylinderGeometry args={[r * 1.03, r * 1.03, 0.16, 36, 1, true]} />
      <meshStandardMaterial color={cloth} roughness={0.9} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 0.3, 0]}>
      <cylinderGeometry args={[0.06, 0.08, 0.6, 10]} />
      <M c="#3A2A2F" />
    </mesh>
    <mesh position={[0, 0.02, 0]}>
      <cylinderGeometry args={[0.3, 0.3, 0.04, 20]} />
      <M c="#3A2A2F" />
    </mesh>
    <group position={[0, 0.75, 0]}>{children}</group>
  </group>
);

// A plate with a burger; `cloche` 0 = covered, 1 = lid lifted away.
export const Plate: React.FC<{ position?: V3; food?: boolean; cloche?: number; scale?: number }> = ({ position = [0, 0, 0], food = true, cloche, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.012, 0]}>
      <cylinderGeometry args={[0.22, 0.18, 0.025, 32]} />
      <M c="#FFFFFF" r={0.3} />
    </mesh>
    {food ? (
      <group>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.05, 24]} />
          <M c="#D99A4E" />
        </mesh>
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[0.135, 0.135, 0.04, 24]} />
          <M c="#5A2E1A" r={0.8} />
        </mesh>
        <mesh position={[0, 0.115, 0]}>
          <cylinderGeometry args={[0.145, 0.14, 0.015, 24]} />
          <M c="#5DBB4A" />
        </mesh>
        <mesh position={[0, 0.125, 0]} scale={[1, 0.7, 1]}>
          <sphereGeometry args={[0.125, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <M c="#E0A85A" r={0.5} />
        </mesh>
      </group>
    ) : null}
    {cloche !== undefined && cloche < 1 ? (
      <group position={[0.1 * cloche, 0.025 + cloche * 0.9, 0]} rotation={[0, 0, -cloche * 0.6]}>
        <mesh>
          <sphereGeometry args={[0.2, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <M c="#D5DBE0" r={0.2} m={0.85} />
        </mesh>
        <mesh position={[0, 0.21, 0]}>
          <sphereGeometry args={[0.035, 12, 10]} />
          <M c="#D5DBE0" r={0.2} m={0.85} />
        </mesh>
      </group>
    ) : null}
  </group>
);

export const Tray: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group>
    <mesh>
      <cylinderGeometry args={[0.3, 0.3, 0.02, 32]} />
      <M c="#C7CDD2" r={0.25} m={0.8} />
    </mesh>
    <group position={[0, 0.012, 0]}>{children}</group>
  </group>
);

export const MenuCard: React.FC<{ position?: V3; rotation?: V3; scale?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    {([-1, 1] as const).map((s) => (
      <group key={s} position={[s * 0.15, 0, 0]} rotation={[0, s * -0.35, 0]}>
        <mesh>
          <boxGeometry args={[0.3, 0.42, 0.015]} />
          <M c={T.wine} />
        </mesh>
        {[0.12, 0.05, -0.02, -0.09].map((y) => (
          <mesh key={y} position={[0, y, 0.009]}>
            <planeGeometry args={[0.2, 0.025]} />
            <meshBasicMaterial color={T.beige} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

// The order ticket ("comanda").
export const Ticket: React.FC<{ position?: V3; rotation?: V3; scale?: number; color?: string }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#FFFFFF" }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh>
      <boxGeometry args={[0.24, 0.34, 0.008]} />
      <M c={color} r={0.9} />
    </mesh>
    {[0.1, 0.04, -0.02, -0.08].map((y, i) => (
      <mesh key={y} position={[i === 3 ? 0.04 : 0, y, 0.006]}>
        <planeGeometry args={[i === 3 ? 0.1 : 0.17, 0.02]} />
        <meshBasicMaterial color={i === 0 ? T.wine : "#6B6B6B"} />
      </mesh>
    ))}
  </group>
);

// A round rug and a string of warm lights make the dining room feel "bonito".
export const Rug: React.FC<{ position?: V3; r?: number; color?: string }> = ({ position = [0, 0, 0], r = 2.4, color = "#6A2A36" }) => (
  <group position={position}>
    <mesh rotation-x={-Math.PI / 2} position={[0, 0.008, 0]}>
      <circleGeometry args={[r, 48]} />
      <M c={color} r={1} />
    </mesh>
    <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]}>
      <ringGeometry args={[r * 0.88, r * 0.92, 64]} />
      <meshBasicMaterial color={T.sand} />
    </mesh>
  </group>
);

export const LightString: React.FC<{ from: V3; to: V3; count?: number; on?: number }> = ({ from, to, count = 9, on = 1 }) => {
  const f = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const t = i / (count - 1);
        const sag = Math.sin(t * Math.PI) * 0.35;
        const p: V3 = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - sag, from[2] + (to[2] - from[2]) * t];
        const tw = 0.75 + 0.25 * Math.sin(f / 6 + i * 1.7);
        return (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.06, 10, 8]} />
            <meshBasicMaterial color={on > 0.5 ? new THREE.Color("#FFD99A").multiplyScalar(tw) : new THREE.Color("#4A3A30")} />
          </mesh>
        );
      })}
    </group>
  );
};

// Restaurant from the street: beige walls, striped wine awning, warm windows.
export const RestaurantFront: React.FC<{ position?: V3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 1.15, 0]}>
      <boxGeometry args={[3.0, 2.3, 2.0]} />
      <M c={T.beige} r={0.85} />
    </mesh>
    <mesh position={[0, 2.37, 0]}>
      <boxGeometry args={[3.2, 0.16, 2.2]} />
      <M c={T.wine} />
    </mesh>
    <mesh position={[0, 2.05, 1.05]}>
      <boxGeometry args={[1.7, 0.42, 0.08]} />
      <M c={T.wine} />
    </mesh>
    {/* the sign: a plate with fork and knife */}
    <mesh position={[0, 2.05, 1.1]}>
      <circleGeometry args={[0.15, 28]} />
      <meshBasicMaterial color={T.beige} />
    </mesh>
    {([-1, 1] as const).map((s) => (
      <mesh key={s} position={[s * 0.24, 2.05, 1.1]}>
        <planeGeometry args={[0.035, 0.3]} />
        <meshBasicMaterial color={T.beige} />
      </mesh>
    ))}
    {/* awning */}
    {Array.from({ length: 8 }, (_, i) => (
      <mesh key={i} position={[-1.3125 + i * 0.375, 1.62, 1.28]} rotation={[0.55, 0, 0]}>
        <boxGeometry args={[0.375, 0.04, 0.62]} />
        <M c={i % 2 ? T.beige : T.rose} r={0.8} />
      </mesh>
    ))}
    {/* door + windows */}
    <mesh position={[0, 0.62, 1.005]}>
      <planeGeometry args={[0.62, 1.24]} />
      <meshBasicMaterial color="#3A1A12" />
    </mesh>
    <mesh position={[0, 0.85, 1.01]}>
      <planeGeometry args={[0.42, 0.5]} />
      <meshBasicMaterial color="#FFD99A" />
    </mesh>
    {([-1, 1] as const).map((s) => (
      <group key={s}>
        <mesh position={[s * 1.0, 0.95, 1.005]}>
          <planeGeometry args={[0.72, 0.72]} />
          <meshBasicMaterial color="#FFE2A8" />
        </mesh>
        <mesh position={[s * 1.0, 0.95, 1.01]}>
          <planeGeometry args={[0.04, 0.72]} />
          <meshBasicMaterial color={T.wine} />
        </mesh>
        <mesh position={[s * 0.52, 0.2, 1.15]}>
          <cylinderGeometry args={[0.13, 0.1, 0.4, 14]} />
          <M c={T.wine} />
        </mesh>
        <mesh position={[s * 0.52, 0.52, 1.15]}>
          <sphereGeometry args={[0.2, 16, 12]} />
          <M c="#4E8F4A" r={0.9} />
        </mesh>
      </group>
    ))}
    <pointLight position={[0, 1.0, 1.8]} color="#FFD99A" intensity={4} distance={4} decay={1.5} />
  </group>
);

export const Tumbleweed: React.FC<{ position: V3; roll: number }> = ({ position, roll }) => (
  <group position={position} rotation={[0, 0, -roll]}>
    <mesh>
      <icosahedronGeometry args={[0.3, 1]} />
      <meshBasicMaterial color="#B08A55" wireframe />
    </mesh>
    <mesh rotation={[0.6, 0.4, 0]}>
      <icosahedronGeometry args={[0.24, 1]} />
      <meshBasicMaterial color="#8A6A3E" wireframe />
    </mesh>
  </group>
);

// ---------- Kitchen ----------
// Beige / wine checkered tiles.
export const TileFloor: React.FC<{ position?: V3; cols?: number; rows?: number; size?: number }> = ({ position = [0, 0, 0], cols = 8, rows = 6, size = 0.5 }) => (
  <group position={position}>
    {Array.from({ length: cols * rows }, (_, k) => {
      const c = k % cols;
      const r = Math.floor(k / cols);
      return (
        <mesh key={k} rotation-x={-Math.PI / 2} position={[(c - (cols - 1) / 2) * size, 0.006, (r - (rows - 1) / 2) * size]}>
          <planeGeometry args={[size, size]} />
          <M c={(c + r) % 2 ? "#D8C6A8" : "#5E1A2A"} r={0.5} />
        </mesh>
      );
    })}
  </group>
);

export const Stove: React.FC<{ position?: V3; fire?: number; overload?: number }> = ({ position = [0, 0, 0], fire = 1, overload = 0 }) => {
  const f = useCurrentFrame();
  const flick = 0.75 + 0.25 * Math.sin(f / 2.3);
  return (
    <group position={position}>
      <mesh position={[0, 0.43, 0]}>
        <boxGeometry args={[1.4, 0.86, 0.75]} />
        <M c="#6B747C" r={0.4} m={0.5} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <boxGeometry args={[1.44, 0.04, 0.79]} />
        <M c="#2B2F33" r={0.4} m={0.4} />
      </mesh>
      {[
        [-0.36, -0.17],
        [0.36, -0.17],
        [-0.36, 0.17],
        [0.36, 0.17],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.905, z]} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.07, 0.13, 24]} />
          <meshBasicMaterial color={new THREE.Color("#3A2E2A").lerp(new THREE.Color(overload ? "#FF5A1F" : "#FF8A2A"), fire * flick)} />
        </mesh>
      ))}
      <mesh position={[0, 0.42, 0.38]}>
        <planeGeometry args={[1.0, 0.45]} />
        <meshBasicMaterial color={new THREE.Color("#1B1B1F").lerp(new THREE.Color("#FF8A2A"), 0.25 * fire + 0.35 * overload * flick)} />
      </mesh>
      <mesh position={[0, 0.7, 0.385]}>
        <boxGeometry args={[0.8, 0.04, 0.04]} />
        <M c="#D5DBE0" r={0.2} m={0.8} />
      </mesh>
      {[-0.5, -0.25, 0.25, 0.5].map((x) => (
        <mesh key={x} position={[x, 0.78, 0.38]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.04, 0.04, 0.03, 12]} />
          <M c="#1B1B1F" />
        </mesh>
      ))}
      <pointLight position={[0, 1.2, 0.3]} color="#FF8A2A" intensity={fire * 3 + overload * 4} distance={3} decay={1.5} />
    </group>
  );
};

export const Pot: React.FC<{ position?: V3; steam?: boolean; soup?: string; boil?: number }> = ({ position = [0, 0, 0], steam = true, soup = "#E07A3A", boil = 1 }) => {
  const f = useCurrentFrame();
  return (
    <group position={position}>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.26, 0.24, 0.34, 28, 1, true]} />
        <meshStandardMaterial color={STEEL} roughness={0.25} metalness={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.005, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.01, 28]} />
        <M c={STEEL} r={0.25} m={0.85} />
      </mesh>
      <mesh position={[0, 0.29 + Math.sin(f / 3) * 0.01 * boil, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.25, 28]} />
        <M c={soup} r={0.4} e={soup} ei={0.15} />
      </mesh>
      {Array.from({ length: 5 }, (_, i) => {
        const t = ((f + i * 7) % 20) / 20;
        return (
          <mesh key={i} position={[Math.cos(i * 2.3) * 0.13, 0.3, Math.sin(i * 2.3) * 0.13]} scale={boil * (0.3 + t) * (1 - t)}>
            <sphereGeometry args={[0.05, 8, 6]} />
            <M c="#F4A46A" />
          </mesh>
        );
      })}
      {([-1, 1] as const).map((s) => (
        <mesh key={s} position={[s * 0.3, 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.05, 0.015, 8, 16]} />
          <M c={STEEL} r={0.25} m={0.85} />
        </mesh>
      ))}
      {steam ? <Smoke origin={[0, 0.4, 0]} size={0.12} count={7} loop={42} color="#F5F1EA" seed={`p${position[0]}`} /> : null}
    </group>
  );
};

export const Hood: React.FC<{ position?: V3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 4, 0]}>
      <cylinderGeometry args={[0.45, 1.0, 0.5, 4, 1]} />
      <M c="#B9C1C8" r={0.3} m={0.7} />
    </mesh>
    <mesh position={[0, 0.7, 0]}>
      <boxGeometry args={[0.4, 0.9, 0.4]} />
      <M c="#B9C1C8" r={0.3} m={0.7} />
    </mesh>
  </group>
);

export const PanRail: React.FC<{ position?: V3; w?: number }> = ({ position = [0, 0, 0], w = 1.8 }) => {
  const f = useCurrentFrame();
  const pans = [-0.6, -0.2, 0.2, 0.6].map((x) => x * (w / 1.8));
  return (
    <group position={position}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, w, 8]} />
        <M c="#3A2A2F" />
      </mesh>
      {pans.map((x, i) => (
        <group key={x} position={[x, 0, 0]} rotation={[0, 0, Math.sin(f / 14 + i) * 0.05]}>
          <mesh position={[0, -0.2, 0]}>
            <boxGeometry args={[0.03, 0.4, 0.02]} />
            <M c="#2B2F33" />
          </mesh>
          <mesh position={[0, -0.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13 + (i % 2) * 0.04, 0.13 + (i % 2) * 0.04, 0.03, 20]} />
            <M c={i % 2 ? "#B07A3A" : "#2B2F33"} r={0.35} m={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// The pantry: shelves of jars, where the kitchen keeps its ingredients (= the database).
const JAR_COLORS = ["#E0A85A", "#C4506A", "#5DBB4A", "#E9D8BE", "#E07A3A", "#8A5A3A", "#F3CF6A", "#7B1E33"];
export const Pantry: React.FC<{ position?: V3; rotY?: number; scan?: number; found?: number; foundAt?: number }> = ({ position = [0, 0, 0], rotY = 0, scan, found, foundAt = 0 }) => {
  const f = useCurrentFrame();
  const shelves = [0.42, 0.98, 1.54];
  const cols = 5;
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {([-1, 1] as const).map((s) => (
        <mesh key={s} position={[s * 0.85, 1.05, 0]}>
          <boxGeometry args={[0.07, 2.1, 0.5]} />
          <M c="#6A3B2A" />
        </mesh>
      ))}
      <mesh position={[0, 1.05, -0.24]}>
        <boxGeometry args={[1.7, 2.1, 0.03]} />
        <M c="#4A2A20" />
      </mesh>
      {[0.12, ...shelves.map((y) => y + 0.44), 2.08].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <boxGeometry args={[1.7, 0.05, 0.5]} />
          <M c="#7A4A35" />
        </mesh>
      ))}
      {shelves.flatMap((y, r) =>
        Array.from({ length: cols }, (_, c) => {
          const k = r * cols + c;
          const scanning = scan !== undefined && Math.floor(scan) % (shelves.length * cols) === k;
          const isFound = found === k && f >= foundAt;
          const lift = isFound ? Math.min(1, (f - foundAt) / 8) : 0;
          const color = JAR_COLORS[(k * 3) % JAR_COLORS.length];
          const h = 0.24 + random(`jar${k}`) * 0.12;
          return (
            <group key={k} position={[-0.64 + c * 0.32, y - 0.25 + h / 2, 0.02 + lift * 0.3]} scale={1 + lift * 0.25}>
              <mesh>
                <cylinderGeometry args={[0.1, 0.1, h, 16]} />
                <meshStandardMaterial color={color} roughness={0.35} emissive={isFound ? "#22C55E" : scanning ? T.beige : "#000000"} emissiveIntensity={isFound ? 1.2 : scanning ? 0.7 : 0} />
              </mesh>
              <mesh position={[0, h / 2 + 0.03, 0]}>
                <cylinderGeometry args={[0.105, 0.105, 0.06, 16]} />
                <M c={isFound ? "#22C55E" : "#3A2A2F"} />
              </mesh>
              {isFound ? (
                <mesh>
                  <sphereGeometry args={[0.28, 16, 12]} />
                  <meshBasicMaterial color="#22C55E" transparent opacity={0.25} blending={THREE.AdditiveBlending} depthWrite={false} />
                </mesh>
              ) : null}
            </group>
          );
        }),
      )}
    </group>
  );
};

// A wall with a swinging kitchen door (with a round window). `open` 0..1.
export const KitchenWall: React.FC<{ position?: V3; w?: number; h?: number; open?: number; doorX?: number; glow?: number }> = ({ position = [0, 0, 0], w = 6, h = 2.4, open = 0, doorX = 0, glow = 0.6 }) => {
  const dw = 0.9;
  const left = doorX - dw / 2 - (doorX - dw / 2 + w / 2) / 2;
  const leftW = doorX - dw / 2 + w / 2;
  const rightW = w / 2 - (doorX + dw / 2);
  return (
    <group position={position}>
      <mesh position={[left, h / 2, 0]}>
        <boxGeometry args={[leftW, h, 0.15]} />
        <M c={T.beige} r={0.85} />
      </mesh>
      <mesh position={[doorX + dw / 2 + rightW / 2, h / 2, 0]}>
        <boxGeometry args={[rightW, h, 0.15]} />
        <M c={T.beige} r={0.85} />
      </mesh>
      <mesh position={[doorX, (h + 1.85) / 2, 0]}>
        <boxGeometry args={[dw, h - 1.85, 0.15]} />
        <M c={T.beige} r={0.85} />
      </mesh>
      {/* kitchen light behind the door */}
      <mesh position={[doorX, 0.925, -0.09]}>
        <planeGeometry args={[dw, 1.85]} />
        <meshBasicMaterial color={new THREE.Color("#2A1410").lerp(new THREE.Color("#FFB36B"), glow)} />
      </mesh>
      <group position={[doorX - dw / 2, 0, 0]} rotation={[0, -open * 1.6, 0]}>
        <mesh position={[dw / 2, 0.92, 0]}>
          <boxGeometry args={[dw - 0.04, 1.82, 0.06]} />
          <M c={T.wine} />
        </mesh>
        <mesh position={[dw / 2, 1.3, 0.035]}>
          <circleGeometry args={[0.17, 24]} />
          <meshBasicMaterial color={new THREE.Color("#2A1410").lerp(new THREE.Color("#FFC98A"), glow)} />
        </mesh>
        <mesh position={[dw / 2, 1.3, 0.034]}>
          <ringGeometry args={[0.17, 0.21, 24]} />
          <M c={STEEL} r={0.3} m={0.7} />
        </mesh>
      </group>
    </group>
  );
};

// Wall clock; the hands spin faster with `speed` (the slow kitchen).
export const Clock: React.FC<{ position?: V3; speed?: number; scale?: number }> = ({ position = [0, 0, 0], speed = 1, scale = 1 }) => {
  const f = useCurrentFrame();
  return (
    <group position={position} scale={scale}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.42, 0.42, 0.06, 36]} />
        <M c="#FFFFFF" r={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <torusGeometry args={[0.42, 0.05, 10, 36]} />
        <M c={T.wine} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[Math.sin((i / 12) * Math.PI * 2) * 0.33, Math.cos((i / 12) * Math.PI * 2) * 0.33, 0.035]}>
          <circleGeometry args={[0.022, 8]} />
          <meshBasicMaterial color="#2A0E15" />
        </mesh>
      ))}
      <group position={[0, 0, 0.045]} rotation={[0, 0, -f * 0.03 * speed]}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[0.045, 0.22, 0.01]} />
          <meshBasicMaterial color="#2A0E15" />
        </mesh>
      </group>
      <group position={[0, 0, 0.05]} rotation={[0, 0, -f * 0.36 * speed]}>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[0.025, 0.3, 0.01]} />
          <meshBasicMaterial color={T.red} />
        </mesh>
      </group>
    </group>
  );
};

// The pass-through counter where finished plates wait.
export const PassCounter: React.FC<{ position?: V3; w?: number; children?: React.ReactNode }> = ({ position = [0, 0, 0], w = 2.2, children }) => (
  <group position={position}>
    <mesh position={[0, 0.5, 0]}>
      <boxGeometry args={[w, 1.0, 0.6]} />
      <M c="#8C969F" r={0.35} m={0.6} />
    </mesh>
    <mesh position={[0, 1.02, 0]}>
      <boxGeometry args={[w + 0.06, 0.05, 0.66]} />
      <M c="#D5DBE0" r={0.2} m={0.7} />
    </mesh>
    <group position={[0, 1.05, 0]}>{children}</group>
  </group>
);
