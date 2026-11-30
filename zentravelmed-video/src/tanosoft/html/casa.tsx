// 3D house for "HTML, CSS y JavaScript": bricks = HTML (structure), paint = CSS (style),
// electricity = JavaScript (things happen). One <Casa> drives every stage of the build.
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { T } from "../gitgithub";
import { Toy, V3 } from "../led/kit3d";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: string, b: string, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), c01(t)).getStyle();

const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.7, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);

export const GRAY = "#8F8B87";
export const GRAY_DARK = "#6E6A66";

// Colour schemes the paint can switch between ("con el mismo HTML, otra página").
export const PALETTES = [
  { wall: T.beige, roof: T.wine, door: T.rose, trim: "#FFFFFF" },
  { wall: "#A9CBE0", roof: "#2E3440", door: "#E8C48A", trim: "#FFFFFF" },
  { wall: "#F3CF6A", roof: "#3E7C6B", door: "#7B1E33", trim: "#FFFFFF" },
  { wall: "#2A2430", roof: "#E8C48A", door: "#C4506A", trim: "#E8C48A" },
];
export type Palette = (typeof PALETTES)[number];

// Cast
export const BUILDER = { shirt: "#E07A3A", helmet: "#F3CF6A", hair: "#2A1B12", skin: "#D9A07A" } as const;
export const PAINTER = { shirt: "#F5F1EA", helmet: T.rose, hair: "#B07A3A", skin: "#F1C9A5" } as const;
export const ELECTRICIAN = { shirt: "#2B6CB0", helmet: "#F5F1EA", hair: "#151515", skin: "#C98B5E", glasses: true } as const;
export const KID = { shirt: T.wine, hair: "#3A2618", skin: "#E7B58C" } as const;

const W = 3.0; // house width
const D = 2.2; // depth
const H = 2.0; // wall height
const BW = 0.375; // brick
const BH = 0.2;
const COLS = 8;
const ROWS = 10;

const inDoor = (x: number, y: number) => Math.abs(x) < 0.36 && y < 1.32;
const inWindow = (x: number, y: number) => Math.abs(Math.abs(x) - 0.9) < 0.38 && y > 0.66 && y < 1.5;

const roofShape = (() => {
  const s = new THREE.Shape();
  s.moveTo(-W / 2 - 0.25, 0);
  s.lineTo(W / 2 + 0.25, 0);
  s.lineTo(0, 1.15);
  s.closePath();
  return s;
})();

export const Casa: React.FC<{
  position?: V3;
  rotY?: number;
  built?: number; // 0..1 bricks rise row by row, then the roof
  door?: number; // 0..1 door + window frames go in
  paint?: number; // 0..1 the paint sweeps from left to right
  palette?: Palette;
  decor?: number; // 0..1 flowers, curtains, lamp
  lights?: number; // 0..1 windows and lamps on
  bell?: number; // 0..1 the doorbell rings
}> = ({ position = [0, 0, 0], rotY = 0, built = 1, door = 1, paint = 0, palette = PALETTES[0], decor = 0, lights = 0, bell = 0 }) => {
  const f = useCurrentFrame();
  const paintAt = (x: number) => c01((paint * 1.25 - (x + W / 2) / W) / 0.25);
  const wallAll = c01(paint * 1.25 - 0.25);
  const sideH = Math.max(0.001, H * c01(built * 1.12));
  const roof = c01((built - 0.88) / 0.12);
  const glow = lights * (0.85 + 0.15 * Math.sin(f / 7));
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* front wall, brick by brick */}
      {Array.from({ length: ROWS * COLS + ROWS }, (_, k) => {
        const r = Math.floor(k / (COLS + 1));
        const c = k % (COLS + 1);
        let x = -W / 2 + BW / 2 + c * BW - (r % 2 ? BW / 2 : 0); // odd rows are offset by half a brick
        let w = BW * 0.96;
        if (x - BW / 2 < -W / 2 - 0.001) {
          w = BW / 2 - 0.01;
          x = -W / 2 + w / 2;
        }
        if (x + BW / 2 > W / 2 + 0.001) {
          if (x - BW / 2 >= W / 2 - 0.001) return null;
          w = BW / 2 - 0.01;
          x = W / 2 - w / 2;
        }
        const y = BH / 2 + r * BH;
        if (inDoor(x, y) || inWindow(x, y)) return null;
        const p = c01(built * ROWS * 1.12 - r);
        if (p <= 0) return null;
        const raw = random(`b${k}`);
        const base = mix(GRAY, GRAY_DARK, raw * 0.6);
        return (
          <mesh key={k} position={[x, y + (1 - p) * 0.9, D / 2]} scale={[1, 1, 1]}>
            <boxGeometry args={[w, BH * 0.92, 0.18]} />
            <M c={mix(base, palette.wall, paintAt(x))} r={0.85} />
          </mesh>
        );
      })}
      {/* mortar behind the bricks */}
      <mesh position={[0, sideH / 2, D / 2 - 0.06]} scale={[1, 1, 1]}>
        <boxGeometry args={[W - 0.02, sideH, 0.04]} />
        <M c={mix("#5E5A57", palette.wall, wallAll)} r={1} />
      </mesh>
      {/* side + back walls */}
      {([-1, 1] as const).map((s) => (
        <mesh key={s} position={[s * (W / 2 - 0.09), sideH / 2, 0]}>
          <boxGeometry args={[0.18, sideH, D]} />
          <M c={mix(GRAY, palette.wall, wallAll)} r={0.9} />
        </mesh>
      ))}
      <mesh position={[0, sideH / 2, -D / 2 + 0.09]}>
        <boxGeometry args={[W, sideH, 0.18]} />
        <M c={mix(GRAY, palette.wall, wallAll)} r={0.9} />
      </mesh>
      {/* inside light */}
      <pointLight position={[0, 1.1, 0]} color="#FFD99A" intensity={glow * 6} distance={4} decay={1.4} />
      {/* roof */}
      {roof > 0 ? (
        <group position={[0, H + (1 - roof) * 0.3, -D / 2 - 0.15]} scale={[1, roof, 1]}>
          <mesh>
            <extrudeGeometry args={[roofShape, { depth: D + 0.3, bevelEnabled: false }]} />
            <M c={mix(GRAY_DARK, palette.roof, wallAll)} r={0.7} />
          </mesh>
        </group>
      ) : null}
      {/* door */}
      {door > 0 ? (
        <group position={[0, 0, D / 2 + 0.02]} scale={[1, c01(door * 1.6), 1]}>
          <mesh position={[0, 0.64, 0]}>
            <boxGeometry args={[0.66, 1.28, 0.08]} />
            <M c={mix("#6B6560", palette.door, paintAt(0))} r={0.6} />
          </mesh>
          <mesh position={[0.2, 0.62, 0.05]}>
            <sphereGeometry args={[0.04, 10, 8]} />
            <M c="#E2B33C" r={0.3} m={0.7} />
          </mesh>
        </group>
      ) : null}
      {/* windows */}
      {([-1, 1] as const).map((s) => {
        const wp = c01(door * 1.6 - 0.4 - (s > 0 ? 0.2 : 0));
        if (wp <= 0) return null;
        const trim = mix("#7A7672", palette.trim, paintAt(s * 0.9));
        return (
          <group key={s} position={[s * 0.9, 1.08, D / 2 + 0.03]} scale={wp}>
            <mesh>
              <planeGeometry args={[0.72, 0.8]} />
              <meshBasicMaterial color={mix("#24242C", "#FFD99A", glow)} />
            </mesh>
            {[
              [0, 0.42, 0.8, 0.06],
              [0, -0.42, 0.8, 0.06],
              [-0.38, 0, 0.06, 0.9],
              [0.38, 0, 0.06, 0.9],
              [0, 0, 0.04, 0.8],
              [0, 0, 0.72, 0.04],
            ].map(([x, y, w, h], i) => (
              <mesh key={i} position={[x, y, 0.03]}>
                <boxGeometry args={[w, h, 0.05]} />
                <M c={trim} r={0.5} />
              </mesh>
            ))}
            {decor > 0 ? (
              <group scale={c01(decor * 1.5 - (s > 0 ? 0.3 : 0))}>
                {([-1, 1] as const).map((cs) => (
                  <mesh key={cs} position={[cs * 0.27, 0.02, 0.01]}>
                    <planeGeometry args={[0.18, 0.78]} />
                    <meshBasicMaterial color={T.rose} />
                  </mesh>
                ))}
                <mesh position={[0, -0.52, 0.1]}>
                  <boxGeometry args={[0.8, 0.16, 0.2]} />
                  <M c={palette.roof} />
                </mesh>
                {[-0.28, -0.1, 0.08, 0.26].map((fx, i) => (
                  <mesh key={fx} position={[fx, -0.4, 0.12]}>
                    <sphereGeometry args={[0.08, 10, 8]} />
                    <M c={i % 2 ? "#F3A3BA" : "#F3CF6A"} r={0.8} />
                  </mesh>
                ))}
              </group>
            ) : null}
          </group>
        );
      })}
      {/* porch lamp + doorbell */}
      {decor > 0 ? (
        <group position={[-0.55, 1.55, D / 2 + 0.12]} scale={c01(decor * 1.5 - 0.5)}>
          <mesh>
            <boxGeometry args={[0.16, 0.24, 0.16]} />
            <M c="#2B2B2B" />
          </mesh>
          <mesh position={[0, 0, 0.01]}>
            <sphereGeometry args={[0.07, 12, 10]} />
            <meshBasicMaterial color={mix("#4A4440", "#FFE2A8", glow)} />
          </mesh>
          <pointLight position={[0, 0, 0.3]} color="#FFD99A" intensity={glow * 3} distance={3} decay={1.5} />
        </group>
      ) : null}
      {door >= 1 ? (
        <group position={[0.5, 1.0, D / 2 + 0.05]}>
          <mesh>
            <boxGeometry args={[0.12, 0.18, 0.04]} />
            <M c={mix("#5A5652", palette.roof, paintAt(0.5))} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <circleGeometry args={[0.035, 14]} />
            <meshBasicMaterial color={bell > 0 ? "#FFE2A8" : "#C9C2BC"} />
          </mesh>
          {bell > 0
            ? [0, 1, 2].map((i) => {
                const t = ((f + i * 6) % 18) / 18;
                return (
                  <mesh key={i} position={[0, 0, 0.05]} scale={0.1 + t * 0.6}>
                    <ringGeometry args={[0.9, 1, 32]} />
                    <meshBasicMaterial color="#FFE2A8" transparent opacity={(1 - t) * bell} side={THREE.DoubleSide} />
                  </mesh>
                );
              })
            : null}
        </group>
      ) : null}
      {/* string lights under the roof edge */}
      {lights > 0
        ? Array.from({ length: 9 }, (_, i) => {
            const x = -1.4 + i * 0.35;
            const on = c01(lights * 12 - i);
            return (
              <mesh key={i} position={[x, H + 0.02 - Math.sin(((i % 4) / 4) * Math.PI) * 0.08, D / 2 + 0.2]}>
                <sphereGeometry args={[0.05, 10, 8]} />
                <meshBasicMaterial color={mix("#4A3A30", ["#FFD99A", "#F3A3BA", "#A9CBE0"][i % 3], on)} />
              </mesh>
            );
          })
        : null}
    </group>
  );
};

// Little lot around the house: grass, a path, a fence.
export const Lot: React.FC<{ grass?: number }> = ({ grass = 1 }) => (
  <group>
    <mesh rotation-x={-Math.PI / 2} position={[0, 0.004, 0.6]}>
      <circleGeometry args={[4.2, 48]} />
      <meshStandardMaterial color={mix("#6E5A4A", "#5E8A4E", grass)} roughness={1} />
    </mesh>
    <mesh rotation-x={-Math.PI / 2} position={[0, 0.008, 2.3]}>
      <planeGeometry args={[0.7, 2.2]} />
      <meshStandardMaterial color="#B8A890" roughness={1} />
    </mesh>
  </group>
);

// ---------- Props ----------
export const BigBrick: React.FC<{ position?: V3; rotation?: V3; scale?: number; color?: string }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#B5654A" }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh>
      <boxGeometry args={[1.0, 0.45, 0.48]} />
      <M c={color} r={0.9} />
    </mesh>
    {[-0.25, 0.25].map((x) => (
      <mesh key={x} position={[x, 0.226, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.1, 16]} />
        <meshBasicMaterial color="#6A2E22" />
      </mesh>
    ))}
  </group>
);

export const PaintCan: React.FC<{ position?: V3; rotation?: V3; scale?: number; color?: string; drip?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = T.rose, drip = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[0, 0.3, 0]}>
      <cylinderGeometry args={[0.32, 0.3, 0.6, 28]} />
      <M c="#C7CDD2" r={0.3} m={0.7} />
    </mesh>
    <mesh position={[0, 0.3, 0]}>
      <cylinderGeometry args={[0.325, 0.325, 0.3, 28, 1, true]} />
      <meshStandardMaterial color={color} roughness={0.5} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 0.6, 0]} rotation-x={-Math.PI / 2}>
      <circleGeometry args={[0.29, 28]} />
      <M c={color} r={0.25} />
    </mesh>
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[Math.cos(i * 2.1) * 0.32, 0.58 - 0.12 * drip, Math.sin(i * 2.1) * 0.32]} scale={[1, 1 + drip * (1 + i * 0.4), 1]}>
        <capsuleGeometry args={[0.035, 0.12, 4, 8]} />
        <M c={color} r={0.25} />
      </mesh>
    ))}
    <mesh position={[0, 0.62, 0]} rotation={[0, 0, 0]}>
      <torusGeometry args={[0.3, 0.015, 6, 24, Math.PI]} />
      <M c="#9AA3AB" m={0.7} r={0.3} />
    </mesh>
  </group>
);

// Lightning bolt (JavaScript = electricity).
const boltShape = (() => {
  const s = new THREE.Shape();
  s.moveTo(0.1, 0.6);
  s.lineTo(-0.3, -0.05);
  s.lineTo(-0.02, -0.05);
  s.lineTo(-0.12, -0.6);
  s.lineTo(0.3, 0.08);
  s.lineTo(0.02, 0.08);
  s.closePath();
  return s;
})();
export const Bolt: React.FC<{ position?: V3; rotation?: V3; scale?: number; on?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, on = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[0, 0, -0.06]}>
      <extrudeGeometry args={[boltShape, { depth: 0.12, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }]} />
      <M c="#F3CF6A" e="#F3CF6A" ei={0.2 + on * 0.9} r={0.3} />
    </mesh>
    <mesh>
      <sphereGeometry args={[0.75, 20, 14]} />
      <meshBasicMaterial color="#F3CF6A" transparent opacity={on * 0.15} blending={THREE.AdditiveBlending} depthWrite={false} />
    </mesh>
  </group>
);

// Tools held in the hand
export const Roller: React.FC<{ color?: string }> = ({ color = T.beige }) => (
  <group rotation={[1.2, 0, 0]}>
    <mesh position={[0, 0.05, 0]}>
      <cylinderGeometry args={[0.025, 0.025, 0.35, 8]} />
      <M c="#2B2B2B" />
    </mesh>
    <mesh position={[0, 0.25, 0.08]}>
      <boxGeometry args={[0.02, 0.06, 0.18]} />
      <M c="#9AA3AB" m={0.6} />
    </mesh>
    <mesh position={[0, 0.3, 0.17]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.07, 0.07, 0.36, 16]} />
      <M c={color} r={0.9} />
    </mesh>
  </group>
);

export const Trowel: React.FC = () => (
  <group rotation={[1.2, 0, 0]}>
    <mesh position={[0, 0.05, 0]}>
      <cylinderGeometry args={[0.03, 0.03, 0.18, 8]} />
      <M c="#8A5A3A" />
    </mesh>
    <mesh position={[0, 0.22, 0.04]} rotation={[0.3, 0, Math.PI / 4]}>
      <boxGeometry args={[0.18, 0.18, 0.015]} />
      <M c="#C7CDD2" m={0.7} r={0.3} />
    </mesh>
  </group>
);

export const Pliers: React.FC = () => (
  <group rotation={[1.2, 0, 0]}>
    {([-1, 1] as const).map((s) => (
      <mesh key={s} position={[s * 0.03, 0.12, 0]} rotation={[0, 0, s * 0.15]}>
        <boxGeometry args={[0.03, 0.3, 0.03]} />
        <M c={s < 0 ? "#E07A3A" : "#9AA3AB"} m={s < 0 ? 0 : 0.6} />
      </mesh>
    ))}
  </group>
);

// Blueprint held up / lying on the ground.
export const Blueprint: React.FC<{ position?: V3; rotation?: V3; scale?: number; unroll?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, unroll = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh scale={[1, c01(unroll), 1]}>
      <planeGeometry args={[1.2, 0.8]} />
      <meshBasicMaterial color="#2B5C9E" side={THREE.DoubleSide} />
    </mesh>
    {unroll > 0.9
      ? [
          [0, 0.2, 0.7, 0.02],
          [0, -0.25, 0.7, 0.02],
          [-0.35, -0.02, 0.02, 0.47],
          [0.35, -0.02, 0.02, 0.47],
          [-0.17, 0.32, 0.4, 0.02],
          [0, -0.1, 0.02, 0.3],
        ].map(([x, y, w, h], i) => (
          <mesh key={i} position={[x, y, 0.005]}>
            <planeGeometry args={[w, h]} />
            <meshBasicMaterial color="#E6F0FF" side={THREE.DoubleSide} />
          </mesh>
        ))
      : null}
    <mesh position={[0, 0.4 * c01(unroll), 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.04, 0.04, 1.22, 12]} />
      <meshBasicMaterial color="#1E4478" />
    </mesh>
  </group>
);

// Grey rain cloud ("sin gracia").
export const RainCloud: React.FC<{ position: V3 }> = ({ position }) => {
  const f = useCurrentFrame();
  return (
    <group position={position}>
      {[
        [-0.45, 0, 0, 0.42],
        [0.1, 0.15, 0, 0.55],
        [0.6, -0.02, 0, 0.4],
        [0, -0.12, 0.2, 0.42],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[r, 18, 14]} />
          <M c="#7E7B80" r={1} />
        </mesh>
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const t = ((f * 0.9 + i * 5.3) % 24) / 24;
        return (
          <mesh key={i} position={[-0.7 + (i % 7) * 0.24, -0.4 - t * 2.4, (i % 2) * 0.25]}>
            <capsuleGeometry args={[0.015, 0.12, 2, 6]} />
            <meshBasicMaterial color="#A9CBE0" transparent opacity={1 - t} />
          </mesh>
        );
      })}
    </group>
  );
};

// Electric pole and the cable to the house.
export const Pole: React.FC<{ position: V3; cableTo?: V3; spark?: number }> = ({ position, cableTo, spark = 0 }) => {
  const f = useCurrentFrame();
  const pts = cableTo
    ? Array.from({ length: 12 }, (_, i) => {
        const t = i / 11;
        return new THREE.Vector3(
          (cableTo[0] - position[0]) * t,
          2.9 + (cableTo[1] - 2.9 - position[1]) * t - Math.sin(t * Math.PI) * 0.35,
          (cableTo[2] - position[2]) * t,
        );
      })
    : [];
  const pulse = (f % 20) / 20;
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.07, 0.09, 3.0, 10]} />
        <M c="#6A4A35" />
      </mesh>
      <mesh position={[0, 2.85, 0]}>
        <boxGeometry args={[0.8, 0.07, 0.07]} />
        <M c="#6A4A35" />
      </mesh>
      {pts.length ? (
        <>
          <mesh>
            <tubeGeometry args={[new THREE.CatmullRomCurve3(pts), 40, 0.018, 6, false]} />
            <meshBasicMaterial color="#1B1B1F" />
          </mesh>
          {spark > 0 ? (
            <mesh position={new THREE.CatmullRomCurve3(pts).getPoint(pulse)}>
              <sphereGeometry args={[0.07, 10, 8]} />
              <meshBasicMaterial color="#F3CF6A" />
            </mesh>
          ) : null}
        </>
      ) : null}
    </group>
  );
};

// Desk with a monitor (a TV-like screen) for "mira este video".
export const Desk: React.FC<{ position?: V3; screen?: string; children?: React.ReactNode }> = ({ position = [0, 0, 0], screen = T.rose, children }) => (
  <group position={position}>
    <mesh position={[0, 0.72, 0]}>
      <boxGeometry args={[1.6, 0.06, 0.7]} />
      <M c="#8A5A3A" />
    </mesh>
    {[
      [-0.72, -0.28],
      [0.72, -0.28],
      [-0.72, 0.28],
      [0.72, 0.28],
    ].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.36, z]}>
        <boxGeometry args={[0.06, 0.72, 0.06]} />
        <M c="#5A3A2A" />
      </mesh>
    ))}
    <mesh position={[0, 1.2, -0.15]}>
      <boxGeometry args={[1.0, 0.64, 0.05]} />
      <M c="#1B1B1F" r={0.4} />
    </mesh>
    <mesh position={[0, 1.2, -0.12]}>
      <planeGeometry args={[0.92, 0.56]} />
      <meshBasicMaterial color={screen} />
    </mesh>
    <mesh position={[0, 0.85, -0.15]}>
      <boxGeometry args={[0.08, 0.26, 0.05]} />
      <M c="#1B1B1F" />
    </mesh>
    {children}
  </group>
);

export const useLights = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
export { Toy };
