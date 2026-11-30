// EdayCopy Digital · "¿Cuándo cambiar insumos y repuestos?" — STYLE A (juguetes 3D) with 3D and 2D
// animated type, 2026-11-30. Three parts that wear out; the surprise is the SECOND (the drum and its
// cleaning blade also wear out). Gift: the copy-counter trick (write it down at every change).
// Sale: 6+ years, distributors of Ricoh, HP, Epson and Toshiba; contact by WhatsApp.
// ~35 shots, each one cut on a word of the voice (cutsAt), so the screen changes every ~2 s.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-insumos.json";
import { heavy } from "../estilos/tipo";
import { Confetti, lerp3, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../tanosoft/led/kit3d";
import { GiftOpen, MindBlown } from "../tanosoft/serie/apis";
import { GiftBox, Sky, Tag, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";

export const INK = "#14141C";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
export const pop = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: Easing.spring({ damping: 11 }) });
export const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
export const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
export const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);

// People of the video: the business owner and the EdayCopy technician (cap + wrench).
export const OWNER = { shirt: "#2B6CB0", hair: "#2A1B12", skin: "#C98B5E" } as const;
export const OFFICE = { shirt: "#EC008C", hair: "#5A3420", skin: "#E7B58C" } as const;
export const TECH = { shirt: "#00AEEF", hair: "#1B1B1F", skin: "#B97A50", helmet: "#FFD400", wrench: true } as const;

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

// ---------- Animated type ----------
// 3D type: the word is extruded (stacked shadows), enters with a 3D turn and keeps floating.
type In3D = "swing" | "flip" | "spin" | "drop";
export const Text3D: React.FC<{ text: string; y: number; size: number; color?: string; side?: string; at?: number; enter?: In3D; x?: number; tilt?: number; depth?: number }> = ({
  text,
  y,
  size,
  color = "#FFFFFF",
  side = INK,
  at = 0,
  enter = "swing",
  x = 540,
  tilt = -8,
  depth = 14,
}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = f - at;
  const p = interpolate(t, [0, 14], [0, 1], { ...clamp, easing: back });
  let ry = 0;
  let rx = 0;
  let ty = 0;
  if (enter === "swing") ry = interpolate(p, [0, 1], [-95, 0]);
  if (enter === "flip") rx = interpolate(p, [0, 1], [100, 0]);
  if (enter === "spin") ry = interpolate(t, [0, 18], [360, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (enter === "drop") ty = interpolate(p, [0, 1], [-700, 0]);
  const floatY = Math.sin(t / 12) * 10;
  const sway = Math.sin(t / 20) * 10;
  const layers = Array.from({ length: depth }, (_, k) => `${(k + 1) * 0.6}px ${(k + 1) * 1.1}px 0 ${side}`).join(", ");
  return (
    <div style={{ position: "absolute", left: x, top: y + ty + floatY, translate: "-50% -50%", perspective: 1400 }}>
      <div
        style={{
          transform: `rotateX(${rx + tilt * 0.6}deg) rotateY(${ry + sway}deg) rotateZ(${tilt * 0.25}deg)`,
          fontFamily: heavy,
          fontSize: size,
          lineHeight: 0.92,
          color,
          whiteSpace: "nowrap",
          textTransform: "uppercase",
          textShadow: `${layers}, 0 ${depth * 2}px ${depth * 2}px rgba(0,0,0,0.35)`,
          WebkitTextStroke: `${Math.max(3, Math.round(size / 40))}px ${side}`,
          paintOrder: "stroke fill",
        }}
      >
        {text}
      </div>
    </div>
  );
};

// 2D type: each letter pops in with a bounce, one after another.
export const Letters: React.FC<{ text: string; y: number; size: number; color?: string; at?: number; x?: number; font?: "heavy" | "serif" }> = ({ text, y, size, color = "#FFFFFF", at = 0, x = 540, font = "heavy" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", display: "flex", whiteSpace: "pre" }}>
      {text.split("").map((ch, k) => {
        const p = interpolate(f, [at + k * 1.6, at + k * 1.6 + 8], [0, 1], { ...clamp, easing: back });
        return (
          <span
            key={k}
            style={{
              display: "inline-block",
              opacity: p > 0 ? 1 : 0,
              transform: `translateY(${(1 - p) * -120}px) scale(${0.3 + 0.7 * p}) rotate(${(1 - p) * (k % 2 ? 25 : -25)}deg)`,
              fontFamily: font === "heavy" ? heavy : serif,
              fontWeight: font === "heavy" ? 400 : 800,
              fontSize: size,
              lineHeight: 1,
              color,
              textTransform: font === "heavy" ? "uppercase" : undefined,
              ...outline(Math.round(size / 14)),
            }}
          >
            {ch}
          </span>
        );
      })}
    </div>
  );
};

// 2D type that is typed out, with a blinking cursor.
export const Typed: React.FC<{ text: string; y: number; size: number; color?: string; at?: number; speed?: number }> = ({ text, y, size, color = "#FFFFFF", at = 0, speed = 1.3 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - at) * speed));
  return (
    <Center top={y} style={{ fontFamily: sans, fontWeight: 800, fontSize: size, color, ...outline(Math.round(size / 12)) }}>
      {text.slice(0, n)}
      <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0 }}>|</span>
    </Center>
  );
};

// ---------- 3D props ----------
export const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);

// Office copier: body, document feeder, control panel with a screen, two paper drawers and an output
// tray. `paper` (0–1) slides a sheet out; `ugly` prints it grey and streaky; `alert` blinks the screen red.
export const Copier3D: React.FC<{ position?: V3; rotY?: number; scale?: number; paper?: number; ugly?: boolean; alert?: boolean; jam?: boolean; body?: string; shake?: number }> = ({
  position = [0, 0, 0],
  rotY = 0,
  scale = 1,
  paper = 0,
  ugly,
  alert,
  jam,
  body = "#ECEFF3",
  shake = 0,
}) => {
  const f = useCurrentFrame();
  const sx = shake ? Math.sin(f * 2.3) * 0.03 * shake : 0;
  const screen = alert ? (Math.floor(f / 6) % 2 ? "#FF3B30" : "#5A0E0A") : "#3BD3FF";
  return (
    <group position={[position[0] + sx, position[1], position[2]]} rotation={[0, rotY + sx, 0]} scale={scale}>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[1.5, 0.12, 1.15]} />
        <M c="#3A3F4E" />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[1.4, 1.05, 1.1]} />
        <M c={body} r={0.45} />
      </mesh>
      {[0.32, 0.62].map((y) => (
        <group key={y}>
          <mesh position={[0, y, 0.56]}>
            <boxGeometry args={[1.3, 0.24, 0.03]} />
            <M c="#D5DAE1" />
          </mesh>
          <mesh position={[0, y, 0.585]}>
            <boxGeometry args={[0.36, 0.05, 0.03]} />
            <M c="#7A818C" />
          </mesh>
        </group>
      ))}
      {/* CMYK strip */}
      {[CMYK.c, CMYK.m, CMYK.y, CMYK.k].map((c, i) => (
        <mesh key={c} position={[-0.55 + i * 0.12, 0.92, 0.56]}>
          <boxGeometry args={[0.1, 0.05, 0.02]} />
          <M c={c} />
        </mesh>
      ))}
      <mesh position={[0, 1.24, 0]}>
        <boxGeometry args={[1.42, 0.12, 1.12]} />
        <M c="#C9CED6" />
      </mesh>
      <mesh position={[-0.1, 1.38, -0.05]}>
        <boxGeometry args={[1.1, 0.16, 0.8]} />
        <M c="#DDE1E7" />
      </mesh>
      {/* control panel */}
      <group position={[0.42, 1.3, 0.55]} rotation={[-0.6, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.55, 0.06, 0.3]} />
          <M c="#2A2F3A" />
        </mesh>
        <mesh position={[-0.06, 0.035, 0]}>
          <boxGeometry args={[0.32, 0.01, 0.2]} />
          <M c={screen} e={screen} ei={0.9} />
        </mesh>
        <mesh position={[0.2, 0.04, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
          <M c="#22C55E" e="#22C55E" ei={0.6} />
        </mesh>
      </group>
      {/* output tray and the sheet */}
      <mesh position={[-0.88, 0.95, 0]} rotation={[0, 0, 0.12]}>
        <boxGeometry args={[0.4, 0.03, 0.8]} />
        <M c="#B8BEC8" />
      </mesh>
      {paper > 0 ? (
        <group position={[-0.7 - 0.45 * paper, 1.0 - 0.04 * paper, 0]} rotation={[0, 0, 0.12 + (jam ? Math.sin(f / 2) * 0.1 : 0)]}>
          <mesh>
            <boxGeometry args={[0.62, 0.01, 0.75]} />
            <M c="#FAFAF7" r={0.9} />
          </mesh>
          {Array.from({ length: 6 }, (_, k) => (
            <mesh key={k} position={[0, 0.008, -0.27 + k * 0.1]}>
              <boxGeometry args={[0.45 - (k % 3) * 0.08, 0.003, 0.035]} />
              <M c={ugly ? "#9EA3AA" : "#20242C"} />
            </mesh>
          ))}
          {ugly ? (
            <mesh position={[0.1, 0.009, 0]}>
              <boxGeometry args={[0.025, 0.003, 0.74]} />
              <M c="#111111" />
            </mesh>
          ) : null}
        </group>
      ) : null}
      {jam ? (
        <mesh position={[0.74, 0.7, 0.1]} rotation={[0.3, 0.2, 0.5 + Math.sin(f / 3) * 0.05]}>
          <boxGeometry args={[0.3, 0.01, 0.4]} />
          <M c="#FAFAF7" />
        </mesh>
      ) : null}
    </group>
  );
};

// Toner cartridge: a long black bottle with a coloured band.
export const Toner3D: React.FC<{ position?: V3; rotation?: V3; scale?: number; band?: string }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, band = CMYK.c }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.22, 0.22, 1.6, 32]} />
      <M c="#1E1F24" r={0.35} />
    </mesh>
    <mesh position={[0.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.225, 0.225, 0.22, 32]} />
      <M c={band} r={0.4} />
    </mesh>
    <mesh position={[0.86, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.12, 0.16, 0.14, 24]} />
      <M c="#5A5F6A" />
    </mesh>
    <mesh position={[-0.86, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.2, 0.2, 0.08, 24]} />
      <M c="#2E3038" />
    </mesh>
  </group>
);

// Drum (photoconductor) with its cleaning blade on top. `worn` dulls it and adds scratches.
export const Drum3D: React.FC<{ position?: V3; rotation?: V3; scale?: number; spin?: number; worn?: boolean; blade?: boolean }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spin = 0, worn, blade = true }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <group rotation={[spin, 0, 0]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 2.0, 48]} />
        <M c={worn ? "#7A8F6E" : "#1F8A4C"} r={worn ? 0.8 : 0.25} m={0.1} />
      </mesh>
      {worn
        ? [-0.5, 0.1, 0.6].map((x) => (
            <mesh key={x} position={[x, 0.3, 0]}>
              <boxGeometry args={[0.02, 0.005, 0.2]} />
              <M c="#C9CED6" />
            </mesh>
          ))
        : null}
    </group>
    {[-1.05, 1.05].map((x) => (
      <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.18, 0.18, 0.1, 24]} />
        <M c="#B8BEC8" m={0.5} r={0.3} />
      </mesh>
    ))}
    {blade ? (
      <group position={[0, 0.36, -0.08]} rotation={[0.5, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.9, 0.18, 0.04]} />
          <M c="#A9B0BA" m={0.6} r={0.3} />
        </mesh>
        <mesh position={[0, -0.1, 0]}>
          <boxGeometry args={[1.9, 0.04, 0.05]} />
          <M c={worn ? "#6B4A2A" : "#E2B33A"} />
        </mesh>
      </group>
    ) : null}
  </group>
);

// Pair of feed rollers with a sheet going through (`feed` 0–1). `bald` makes them shiny and smooth.
export const Rollers3D: React.FC<{ position?: V3; scale?: number; spin?: number; feed?: number; bald?: boolean; sheets?: number; skew?: number; rotY?: number }> = ({ position = [0, 0, 0], scale = 1, spin = 0, feed = 0, bald, sheets = 1, skew = 0, rotY = 0 }) => (
  <group position={position} scale={scale} rotation={[0, rotY, 0]}>
    {[0.33, -0.33].map((y, k) => (
      <group key={y} position={[0, y, 0]} rotation={[0, 0, k ? -spin : spin]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 1.6, 40]} />
          <M c={bald ? "#5B5F66" : "#22252B"} r={bald ? 0.15 : 0.95} m={bald ? 0.3 : 0} />
        </mesh>
        {!bald
          ? Array.from({ length: 8 }, (_, j) => (
              <mesh key={j} rotation={[0, 0, (j / 8) * Math.PI * 2]} position={[0, 0, 0]}>
                <boxGeometry args={[0.62, 0.03, 1.62]} />
                <M c="#2E3239" r={1} />
              </mesh>
            ))
          : null}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 2.0, 12]} />
          <M c="#B8BEC8" m={0.7} r={0.3} />
        </mesh>
      </group>
    ))}
    {Array.from({ length: sheets }, (_, k) => (
      <mesh key={k} position={[-1.6 + feed * 2.6, 0.005 + k * 0.03, 0]} rotation={[0, skew, 0]}>
        <boxGeometry args={[1.5, 0.012, 1.1]} />
        <M c="#FAFAF7" r={0.9} />
      </mesh>
    ))}
  </group>
);

export const Box3D: React.FC<{ position: V3; color: string; size?: V3; rot?: number }> = ({ position, color, size = [0.5, 0.4, 0.4], rot = 0 }) => (
  <group position={position} rotation={[0, rot, 0]}>
    <mesh>
      <boxGeometry args={size} />
      <M c={color} r={0.7} />
    </mesh>
    <mesh position={[0, size[1] / 2 + 0.002, 0]}>
      <boxGeometry args={[size[0] * 0.25, 0.005, size[2] + 0.01]} />
      <M c="#E9D8BE" />
    </mesh>
  </group>
);

export const Shelf: React.FC<{ position?: V3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    {[0.05, 0.75, 1.45, 2.15].map((y) => (
      <mesh key={y} position={[0, y, 0]}>
        <boxGeometry args={[3.2, 0.06, 0.7]} />
        <M c="#8A5A3A" />
      </mesh>
    ))}
    {[-1.57, 1.57].map((x) => (
      <mesh key={x} position={[x, 1.1, 0]}>
        <boxGeometry args={[0.06, 2.2, 0.7]} />
        <M c="#6B4430" />
      </mesh>
    ))}
  </group>
);

// 2D sheet of paper (for printed copies shown flat on screen).
export const Sheet: React.FC<{ x: number; y: number; w?: number; rot?: number; at?: number; kind: "ok" | "claro" | "gris" | "rayas" | "mancha"; label?: string }> = ({ x, y, w = 300, rot = 0, at = 0, kind, label }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 9);
  const h = w * 1.3;
  const ink = kind === "claro" ? "#C9CCD2" : "#2A2E36";
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(p), background: kind === "gris" ? "#C6C8CC" : "#FFFFFF", borderRadius: 10, boxShadow: "0 18px 40px rgba(0,0,0,0.35)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: w * 0.12, top: h * 0.1, width: w * 0.5, height: w * 0.08, background: ink, borderRadius: 4 }} />
      {Array.from({ length: 8 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: w * 0.12, top: h * 0.24 + k * h * 0.08, width: w * (0.76 - (k % 3) * 0.12), height: w * 0.035, background: ink, borderRadius: 3 }} />
      ))}
      {kind === "rayas"
        ? [0.3, 0.55, 0.72].map((xx) => <div key={xx} style={{ position: "absolute", left: w * xx, top: 0, width: 3, height: h, background: "#22252B" }} />)
        : null}
      {kind === "mancha"
        ? [0.15, 0.45, 0.75].map((yy) => <div key={yy} style={{ position: "absolute", left: w * 0.7, top: h * yy, width: w * 0.1, height: w * 0.1, borderRadius: "50%", background: "#1B1B1F" }} />)
        : null}
      {label ? (
        <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: w * 0.12, color: "#FFFFFF", ...outline(5) }}>{label}</div>
      ) : null}
    </div>
  );
};

// ---------- 0. Hook ----------
const CopiadoraTriste: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.5 - f * 0.012, 5.2, 2.4, [0, 0.8, 0])} look={[0, 0.9, 0]} ambient={1.1}>
        <Copier3D position={[0.3, 0, 0]} paper={ramp(f, 8, 40)} ugly alert />
        <Toy position={[-1.3, 0, 0.5]} rotY={0.6} {...OWNER} mood="shock" anim={f > 20 ? "shake" : "idle"} />
        <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <Text3D text="¿Tu fotocopiadora" y={360} size={92} color="#FFFFFF" at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const CopiasFeas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <Sheet x={320} y={900} kind="gris" rot={-8} at={0} />
      <Sheet x={760} y={940} kind="rayas" rot={7} at={4} />
      <Text3D text="copias" y={380} size={150} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="feas?" y={560} size={210} color={CMYK.y} at={6} enter="drop" side="#5A0E0A" />
      {f > 10 ? <div style={{ position: "absolute", left: 540, top: 1260, translate: "-50% -50%", fontSize: 140, rotate: `${Math.sin(f / 3) * 10}deg` }}>🤢</div> : null}
    </AbsoluteFill>
  );
};
const NoSiempre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(f * 0.03, 3.6, 1.4, [0, 0.6, 0])} look={[0, 0.6, 0]}>
        <Toner3D position={[0, 0.8, 0]} rotation={[0.3, f * 0.04, 0.2]} />
      </World>
      <Letters text="NO SIEMPRE" y={430} size={130} color="#FFFFFF" at={0} />
      <Letters text="ES EL TÓNER" y={580} size={130} color={CMYK.m} at={10} />
      <div style={{ position: "absolute", left: 540, top: 1100, translate: "-50% -50%", width: 620, height: 26, background: "#E5412D", borderRadius: 13, rotate: "-20deg", scale: `${pop(f, 16)} 1`, boxShadow: "0 6px 0 #5A0E0A" }} />
    </AbsoluteFill>
  );
};
const TresPiezas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(0.3 + f * 0.02, 5.4, 2.6, [0, 0.6, 0])} look={[0, 0.7, 0]}>
        <Toner3D position={[-1.5, 0.9 + Math.sin(f / 8) * 0.08, 0]} rotation={[0.4, 0.6, 0.3]} scale={0.6} />
        <Drum3D position={[0, 1.0 + Math.sin(f / 8 + 2) * 0.08, 0]} rotation={[0, 0.4, 0]} scale={0.55} spin={f * 0.1} />
        <Rollers3D position={[1.5, 0.9 + Math.sin(f / 8 + 4) * 0.08, 0]} scale={0.45} spin={f * 0.1} />
        {[-1.5, 0, 1.5].map((x) => (
          <mesh key={x} position={[x, 0.2, 0]}>
            <cylinderGeometry args={[0.5, 0.55, 0.4, 32]} />
            <M c="#FFFFFF" />
          </mesh>
        ))}
      </World>
      <Text3D text="3" y={430} size={300} color={CMYK.y} at={0} enter="spin" />
      <Text3D text="piezas que se gastan" y={640} size={84} color="#FFFFFF" at={8} enter="flip" />
    </AbsoluteFill>
  );
};
const TrucoFinal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.4 + f * 0.012, 4.4, 2.0)} look={[0, 0.8, 0]}>
        <GiftBox wiggle scale={1.1} />
        <Toy position={[-1.2, 0, 0.3]} rotY={0.5} {...TECH} anim="point" />
        <Sparks origin={[0, 1.4, 0]} loop={16} count={12} color="#F3CF6A" seed="tf" speed={0.04} />
      </World>
      <Text3D text="al final:" y={400} size={110} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="el truco" y={540} size={150} color={CMYK.y} at={6} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 1. Toner or ink ----------
const TonerTitulo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(f * 0.025, 3.4, 1.6, [0, 1.0, 0])} look={[0, 1.0, 0]}>
        <Toner3D position={[0, 1.0, 0]} rotation={[0.2, f * 0.05, 0.15]} scale={1.1} />
        <Sparks origin={[0, 1.0, 0]} start={4} count={20} color={CMYK.c} seed="tt" speed={0.06} />
      </World>
      <Text3D text="tóner" y={420} size={200} color="#FFFFFF" at={0} enter="spin" />
      <Text3D text="o tinta" y={600} size={110} color={CMYK.c} at={10} enter="flip" />
    </AbsoluteFill>
  );
};
const MaquinaAvisa: React.FC = () => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 6) % 2 === 0;
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      {/* the copier panel, big */}
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 860, height: 520, borderRadius: 40, background: "#2A2F3A", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", transform: `perspective(1400px) rotateX(${interpolate(f, [0, 20], [40, 14], clamp)}deg)` }}>
        <div style={{ position: "absolute", left: 50, top: 50, width: 560, height: 420, borderRadius: 20, background: blink ? "#5A0E0A" : "#1A0505", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
          <div style={{ fontSize: 130 }}>⚠️</div>
          <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 56, color: "#FF6B5E" }}>TÓNER BAJO</div>
        </div>
        {[0, 1, 2].map((k) => (
          <div key={k} style={{ position: "absolute", left: 660, top: 80 + k * 130, width: 140, height: 90, borderRadius: 18, background: ["#22C55E", "#3A3F4E", "#3A3F4E"][k] }} />
        ))}
      </div>
      <Letters text="TE AVISA" y={330} size={150} color={CMYK.y} at={2} />
    </AbsoluteFill>
  );
};
const CopiasClaras: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <Sheet x={300} y={880} kind="ok" rot={-6} at={0} label="normal" />
      <Sheet x={780} y={880} kind="claro" rot={5} at={6} label="clara" />
      <Text3D text="copias" y={360} size={130} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="claras" y={520} size={170} color="#FFFFFF" side="#9A9EA8" at={6} enter="flip" />
      <div style={{ position: "absolute", left: 780, top: 1240, translate: "-50% -50%", fontSize: 110, opacity: pop(f, 14) }}>👀</div>
    </AbsoluteFill>
  );
};
const Repuesto: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 40], [-2.4, -0.4], clamp);
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0, 1.8, 5.2]} look={[0, 1.0, 0]}>
        <Copier3D position={[1.1, 0, -0.3]} rotY={-0.4} scale={0.9} />
        <Toy position={[x, 0, 0.4]} rotY={1.2} {...OFFICE} anim={f < 40 ? "carry" : "jump"} />
        <Toner3D position={[x + 0.35, 1.0, 0.4]} rotation={[0, Math.PI / 2, 0]} scale={0.35} band={CMYK.m} />
      </World>
      <Text3D text="ten uno de" y={380} size={110} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="repuesto" y={530} size={160} color={CMYK.m} at={6} enter="swing" />
    </AbsoluteFill>
  );
};
const SaleCaro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.4, 1.8, 5.0]} look={[0, 1.0, 0]}>
        <Copier3D position={[0.8, 0, -0.2]} rotY={-0.3} alert />
        <Toy position={[-0.9, 0, 0.4]} rotY={0.6} {...OWNER} mood="angry" anim="shake" />
        {Array.from({ length: 5 }, (_, k) => (
          <mesh key={k} position={[-0.9 + Math.sin(k * 2) * 0.6, 2.4 - ((f * 0.04 + k * 0.5) % 2.4), 0.6]} rotation={[0, f * 0.1 + k, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.03, 20]} />
            <M c="#F3CF6A" m={0.6} r={0.3} />
          </mesh>
        ))}
      </World>
      <Text3D text="sale caro" y={420} size={170} color={CMYK.y} at={2} enter="drop" side="#5A0E0A" />
    </AbsoluteFill>
  );
};

// ---------- 2. Drum and blade (surprise) ----------
const CasiNadie: React.FC = () => (
  <AbsoluteFill>
    <MindBlown env="lila" />
    <Text3D text="casi nadie" y={380} size={130} color="#FFFFFF" at={2} enter="swing" />
    <Text3D text="lo sabe" y={530} size={150} color={CMYK.y} at={8} enter="flip" />
  </AbsoluteFill>
);
const TamborCuchilla: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.6 + f * 0.015, 3.4, 1.6, [0, 1.0, 0])} look={[0, 1.0, 0]} ambient={1.1}>
        <Drum3D position={[0, 1.0, 0]} spin={f * 0.12} />
        <spotLight position={[0, 4, 2]} angle={0.6} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <Tag x={540} y={560} text="cuchilla de limpieza" bg={CMYK.y} color={INK} size={54} at={s(1.0)} />
      <Text3D text="tambor" y={360} size={190} color="#3BE08A" side="#0B3A20" at={0} enter="spin" />
      <Tag x={540} y={1240} text="tambor" bg="#1F8A4C" color="#FFFFFF" size={54} at={6} />
    </AbsoluteFill>
  );
};
const SeGastan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={lerp3([1.0, 2.0, 6.4], [0.6, 1.7, 5.4], ramp(f, 0, 40))} look={[0, 0.9, 0]} ambient={1.2}>
        <Drum3D position={[0, 0.9, 0]} spin={f * 0.2} worn />
        <Sparks origin={[0, 1.3, 0]} start={4} loop={12} count={16} color="#FF8A2A" seed="sg" speed={0.06} />
        <Smoke origin={[0, 1.3, 0]} start={6} size={0.08} />
      </World>
      <Letters text="TAMBIÉN" y={360} size={120} color="#FFFFFF" at={0} />
      <Letters text="SE GASTAN" y={500} size={140} color="#FF8A2A" at={8} />
    </AbsoluteFill>
  );
};
const VariosToneres: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.9, 6.5]} look={[0, 1.0, 0]}>
        <Drum3D position={[0, 1.45, -0.3]} scale={0.6} spin={f * 0.1} />
        {[0, 1, 2, 3].map((k) => (
          <Toner3D key={k} position={[-1.2 + k * 0.8, Math.max(0.3, 3 - Math.max(0, f - 8 - k * 6) * 0.12), 0.6]} rotation={[0, Math.PI / 2, 0]} scale={0.42} band={[CMYK.c, CMYK.m, CMYK.y, "#888888"][k]} />
        ))}
      </World>
      <Text3D text="1 tambor =" y={360} size={120} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="varios tóneres" y={500} size={110} color={CMYK.y} at={10} enter="swing" />
    </AbsoluteFill>
  );
};
const FondoGris: React.FC = () => (
  <AbsoluteFill>
    <Sky env="azul" />
    <Sheet x={540} y={940} w={420} kind="gris" at={0} />
    <Letters text="FONDO GRIS" y={360} size={150} color="#FFFFFF" at={2} />
  </AbsoluteFill>
);
const RayasFinas: React.FC = () => (
  <AbsoluteFill>
    <Sky env="rosa" />
    <Sheet x={540} y={940} w={420} kind="rayas" at={0} rot={-4} />
    <Text3D text="rayas finas" y={380} size={150} color="#FFFFFF" at={0} enter="swing" />
  </AbsoluteFill>
);
const Mancha: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <Sheet x={540} y={940} w={420} kind="mancha" at={0} rot={3} />
      {[0.15, 0.45, 0.75].map((yy, k) => (
        <div key={yy} style={{ position: "absolute", left: 540 + 420 * 0.25, top: 940 - 273 + 546 * yy + 21, width: 110, height: 110, translate: "-50% -50%", border: "8px solid #E5412D", borderRadius: "50%", scale: String(pop(f, 6 + k * 5)) }} />
      ))}
      <Text3D text="se repite" y={380} size={170} color="#E5412D" side="#4A0A06" at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const TocaCambiar: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0.2, 1.9, 5.0]} look={[0, 1.0, 0]}>
        <Copier3D position={[0.7, 0, -0.2]} rotY={-0.5} />
        <Toy position={[-0.5, 0, 0.5]} rotY={0.9} {...TECH} anim="work" />
        <Drum3D position={[-0.4, 0.1, 1.2]} scale={0.3} worn blade={false} />
        <Sparks origin={[0.2, 1.0, 0.4]} loop={10} count={8} color="#FFD400" seed="tc" speed={0.05} />
      </World>
      <Text3D text="¡toca cambiarlo!" y={400} size={120} color={CMYK.y} at={0} enter="drop" />
      <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", fontSize: 90, rotate: `${Math.sin(f / 3) * 15}deg` }}>🔧</div>
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const NegocioCopiadora: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="restaurante" cam={orbit(0.4 + f * 0.01, 5.6, 2.2, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0.6, 0, 0]} paper={ramp(f, 6, 30)} />
        <Toy position={[-0.8, 0, 0.4]} rotY={0.5} {...OFFICE} anim="wave" />
      </World>
      <Text3D text="¿en tu negocio?" y={400} size={120} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const SigueEday: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(1.3);
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.5, 4.8]} look={[0, 1.3, 0]}>
        <Toy position={[-0.7, 0, 0]} {...TECH} anim={on ? "jump" : "point"} />
        <Toy position={[0.7, 0, 0]} {...OFFICE} anim={on ? "jump" : "idle"} phase={5} />
        {on ? <Confetti count={30} area={2} top={3.5} /> : null}
      </World>
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", scale: String(pop(f, 2)) }}>
        <EdayLogo width={300} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 600, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 20, background: on ? CMYK.m : "#FFFFFF", padding: "22px 60px", borderRadius: 24, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", scale: f > s(1.1) && f < s(1.3) ? "0.9" : "1" }}>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 72, color: on ? "#FFFFFF" : INK }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
      <div style={{ position: "absolute", left: 640, top: 640 + interpolate(f, [0, s(1.1)], [200, 0], clamp), fontSize: 110, opacity: f < s(1.6) ? 1 : 0 }}>👆</div>
    </AbsoluteFill>
  );
};

// ---------- 3. Rollers ----------
const RodillosTitulo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.4 + f * 0.02, 3.6, 1.8, [0, 1.0, 0])} look={[0, 1.0, 0]}>
        <Rollers3D position={[0, 1.0, 0]} spin={f * 0.15} feed={ramp(f, 0, 50)} />
      </World>
      <Text3D text="rodillos" y={400} size={200} color={CMYK.c} side="#06324A" at={0} enter="spin" />
    </AbsoluteFill>
  );
};
const Lisos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="boveda" cam={lerp3([0, 2.4, 3.8], [0, 2.0, 3.0], ramp(f, 0, 60))} look={[0, 0.9, 0]} ambient={1.2}>
        <Rollers3D position={[0, 0.9, 0]} rotY={-Math.PI / 2} spin={f * 0.3} bald feed={0.35 + Math.sin(f / 3) * 0.02} />
        <spotLight position={[0, 4, 2]} angle={0.6} penumbra={0.5} intensity={40} distance={10} />
      </World>
      <Letters text="SE PONEN LISOS" y={380} size={110} color="#FFFFFF" at={0} />
      <Typed text="y no agarran el papel" y={520} size={64} color={CMYK.y} at={s(1.2)} />
    </AbsoluteFill>
  );
};
const DosHojas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="rosa" cam={[0, 2.6, 3.8]} look={[0, 0.8, 0]}>
        <Rollers3D position={[0, 0.9, 0]} rotY={-Math.PI / 2} spin={f * 0.15} feed={ramp(f, 0, 40)} sheets={2} />
      </World>
      <Text3D text="toma 2 hojas" y={400} size={140} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const Ninguna: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={[0, 2.6, 3.8]} look={[0, 0.8, 0]}>
      <Rollers3D position={[0, 0.9, 0]} rotY={-Math.PI / 2} spin={useCurrentFrame() * 0.25} feed={0.15} bald />
    </World>
    <Letters text="NINGUNA" y={400} size={170} color="#E5412D" at={0} />
  </AbsoluteFill>
);
const Torcida: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0, 2.8, 3.8]} look={[0, 0.8, 0]}>
        <Rollers3D position={[0, 0.9, 0]} rotY={-Math.PI / 2} spin={f * 0.15} feed={ramp(f, 0, 30) * 0.8} skew={0.45} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 400, translate: "-50% -50%", rotate: `${-10 + Math.sin(f / 4) * 4}deg` }}>
        <Text3D text="torcida" y={0} x={0} size={180} color={CMYK.y} at={0} enter="flip" />
      </div>
    </AbsoluteFill>
  );
};
const SonRodillos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0.3, 1.9, 5.0]} look={[0, 1.0, 0]}>
        <Copier3D position={[0.7, 0, -0.2]} rotY={-0.5} jam />
        <Toy position={[-0.7, 0, 0.5]} rotY={0.7} {...OWNER} mood="sad" anim="shrug" />
      </World>
      <Text3D text="son los" y={360} size={110} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="rodillos" y={500} size={170} color={CMYK.c} side="#06324A" at={5} enter="swing" />
      {f > 10 ? <div style={{ position: "absolute", left: 760, top: 700, fontSize: 100, rotate: `${Math.sin(f / 4) * 12}deg` }}>💡</div> : null}
    </AbsoluteFill>
  );
};

// ---------- Gift ----------
const Contador: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [6, 60], [0, 125430], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <Text3D text="contador" y={330} size={170} color={CMYK.y} at={0} enter="spin" />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 880, height: 460, borderRadius: 40, background: "#2A2F3A", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", transform: `perspective(1400px) rotateX(${interpolate(f, [0, 20], [45, 12], clamp)}deg) rotateY(${Math.sin(f / 30) * 6}deg)` }}>
        <div style={{ position: "absolute", left: 50, top: 50, right: 50, bottom: 50, borderRadius: 22, background: "#0E2A1E", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 40px", gap: 18 }}>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 44, color: "#7CF5B0" }}>Menú › Contador</div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#7CF5B0", opacity: 0.8 }}>Total de copias</div>
          <div style={{ fontFamily: heavy, fontSize: 130, color: "#B8FFD8", letterSpacing: 6 }}>{n.toLocaleString("es-CO")}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
// The gift sheet (stays ~3 s extra for a screenshot): the change log.
const Bitacora: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    ["Tóner", "125.430"],
    ["Tambor + cuchilla", "—"],
    ["Rodillos", "—"],
  ];
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Text3D text="anótalo así" y={290} size={120} color="#FFFFFF" at={0} enter="flip" />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 940, background: "#FFFFFF", borderRadius: 26, padding: "40px 46px", boxShadow: "0 24px 60px rgba(0,0,0,0.3)", rotate: `${interpolate(f, [0, 14], [-8, -1.5], { ...clamp, easing: back })}deg`, scale: String(pop(f, 2)) }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 60, color: INK, marginBottom: 20 }}>📋 Mi bitácora de cambios</div>
        <div style={{ display: "flex", fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#6B7280", borderBottom: "4px solid #E5E7EB", paddingBottom: 12 }}>
          <div style={{ flex: 1.4 }}>Pieza</div>
          <div style={{ flex: 1, textAlign: "right" }}>Contador</div>
        </div>
        {rows.map(([a, b], k) => (
          <div key={a} style={{ display: "flex", fontFamily: sans, fontWeight: 700, fontSize: 50, color: INK, padding: "20px 0", borderBottom: "3px dashed #E5E7EB", opacity: pop(f, 10 + k * 8) }}>
            <div style={{ flex: 1.4 }}>{a}</div>
            <div style={{ flex: 1, textAlign: "right", fontFamily: heavy, color: k === 0 ? CMYK.m : "#9CA3AF" }}>{b}</div>
          </div>
        ))}
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#374151", marginTop: 22 }}>Así sabes cuánto te dura cada pieza.</div>
      </div>
      <div style={{ position: "absolute", left: 870, top: 1200, fontSize: 110, opacity: pop(f, 30), rotate: `${Math.sin(f / 5) * 10}deg` }}>📸</div>
    </AbsoluteFill>
  );
};

// ---------- Sale ----------
const EdayLogo3D: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(f * 0.02, 5.2, 2.0, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0, 0, 0]} paper={ramp(f, 4, 30)} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 420, translate: "-50% -50%", perspective: 1200 }}>
        <div style={{ transform: `rotateY(${interpolate(f, [0, 16], [-100, 0], { ...clamp, easing: back }) + Math.sin(f / 18) * 12}deg)` }}>
          <EdayLogo width={420} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
const SeisAnos: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 24], [0, 6], clamp));
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0, 1.6, 5.4]} look={[0, 1.2, 0]}>
        <Toy position={[-1.0, 0, 0]} {...TECH} anim="wave" />
        <Toy position={[0, 0, -0.2]} {...OFFICE} anim="jump" phase={3} />
        <Toy position={[1.0, 0, 0]} {...OWNER} anim="wave" phase={7} />
      </World>
      <Text3D text={`+${n}`} y={400} size={300} color={CMYK.y} at={0} enter="spin" depth={18} />
      <Text3D text="años de servicio" y={620} size={100} color="#FFFFFF" at={8} enter="flip" />
    </AbsoluteFill>
  );
};
const Distribuidores: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="archivo" cam={orbit(0.2 + f * 0.01, 5.6, 2.2, [0, 1.0, 0])} look={[0, 1.1, 0]}>
        <Shelf position={[0, 0, -0.6]} />
        {Array.from({ length: 12 }, (_, k) => (
          <Box3D key={k} position={[-1.2 + (k % 4) * 0.8, 0.28 + Math.floor(k / 4) * 0.7, -0.6]} color={[CMYK.c, CMYK.m, CMYK.y, "#E9D8BE"][k % 4]} />
        ))}
        <Toy position={[0.9, 0, 0.6]} rotY={-0.4} {...TECH} anim="carry" />
      </World>
      <Letters text="DISTRIBUIDORES" y={380} size={110} color="#FFFFFF" at={0} />
    </AbsoluteFill>
  );
};
const Marcas: React.FC = () => {
  const f = useCurrentFrame();
  const brands = [
    { t: "RICOH", c: "#E5412D", at: s(0.0) },
    { t: "HP", c: "#0096D6", at: s(0.6) },
    { t: "EPSON", c: "#1A3E9A", at: s(1.4) },
    { t: "TOSHIBA", c: "#E60012", at: s(2.5) },
    { t: "y más", c: INK, at: s(3.0) },
  ];
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      {brands.map((b, k) => {
        const p = interpolate(f, [b.at, b.at + 12], [0, 1], { ...clamp, easing: back });
        const y = 360 + k * 200;
        return (
          <div key={b.t} style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", perspective: 1200 }}>
            <div style={{ transform: `rotateX(${(1 - p) * 90}deg) rotateY(${Math.sin(f / 15 + k) * 8}deg)`, opacity: p > 0 ? 1 : 0, background: "#FFFFFF", borderRadius: 26, padding: "18px 70px", minWidth: 520, textAlign: "center", boxShadow: `0 12px 0 ${b.c}, 0 24px 40px rgba(0,0,0,0.3)`, fontFamily: heavy, fontSize: 104, color: b.c, letterSpacing: 4 }}>
              {b.t}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Products ----------
const Productos: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    { t: "tóner", c: CMYK.c, at: s(0.6) },
    { t: "tintas", c: CMYK.m, at: s(1.3) },
    { t: "repuestos", c: CMYK.y, at: s(1.9) },
  ];
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.3 + f * 0.02, 4.6, 2.0, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Toner3D position={[-1.0, 0.4 + Math.abs(Math.sin(f / 6)) * 0.3, 0]} rotation={[0, f * 0.05, 0]} scale={0.55} band={CMYK.c} />
        <Toner3D position={[0, 0.4 + Math.abs(Math.sin(f / 6 + 1)) * 0.3, 0.3]} rotation={[0, -f * 0.05, 0]} scale={0.55} band={CMYK.m} />
        <Toner3D position={[1.0, 0.4 + Math.abs(Math.sin(f / 6 + 2)) * 0.3, 0]} rotation={[0, f * 0.04, 0]} scale={0.55} band={CMYK.y} />
      </World>
      <Text3D text="tenemos" y={300} size={110} color="#FFFFFF" at={0} enter="flip" />
      {items.map((it, k) => (
        <Text3D key={it.t} text={it.t} y={460 + k * 150} size={120} color={it.c} at={it.at} enter={k % 2 ? "swing" : "drop"} />
      ))}
    </AbsoluteFill>
  );
};
const CuchillasRodillos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(0.3 + f * 0.02, 4.0, 1.8, [0, 1.0, 0])} look={[0, 1.0, 0]}>
        <Drum3D position={[0, 1.5, 0]} scale={0.5} spin={f * 0.1} />
        <Rollers3D position={[0, 0.6, 0]} scale={0.4} spin={f * 0.15} />
      </World>
      <Text3D text="cuchillas" y={360} size={130} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="y rodillos" y={510} size={130} color={CMYK.c} at={s(0.7)} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- Close: WhatsApp + follow ----------
export const Escribenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0, 1.5, 5.6]} look={[0, 1.4, 0]}>
        <Toy position={[-0.9, 0, 0]} {...TECH} anim="wave" />
        <Toy position={[0.9, 0, 0]} {...OFFICE} anim="jump" phase={4} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 250, translate: "-50% -50%", scale: String(pop(f, 0)) }}>
        <EdayLogo width={260} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% -50%", perspective: 1200 }}>
        <div style={{ transform: `rotateX(${interpolate(f, [4, 18], [90, 0], { ...clamp, easing: back })}deg)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, background: "#25D366", borderRadius: 34, padding: "26px 50px", boxShadow: "0 14px 0 #128C4A, 0 30px 50px rgba(0,0,0,0.3)" }}>
          <div style={{ fontFamily: heavy, fontSize: 84, color: "#FFFFFF", ...outline(4) }}>WHATSAPP</div>
          {EDAY_CONTACT.whatsapp.map((n, k) => (
            <div key={n} style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: "#FFFFFF", opacity: pop(f, 14 + k * 6) }}>
              {n}
            </div>
          ))}
        </div>
      </div>
      <Center top={780} style={{ fontFamily: sans, fontWeight: 800, fontSize: 46, color: "#FFFFFF", ...outline(6), opacity: pop(f, 26) }}>
        {EDAY_CONTACT.web}
      </Center>
    </AbsoluteFill>
  );
};

const GIFT = cutsAt(5, ["busca", "Anota"]);

export const EdayInsumos = makeSerieVideo({
  voice,
  voiceFolder: "eday-insumos",
  rate: 1.2,
  listOf: 3,
  giftStep: 5,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", left: 36, top: 100, pointerEvents: "none" }}>
        <EdayLogo width={130} />
      </div>
    ),
    highlight: CMYK.y,
    captionBox: "rgba(20,20,28,0.8)",
    base: INK,
  },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [CopiadoraTriste, CopiasFeas, NoSiempre, TresPiezas, TrucoFinal], ["copias", "No", "Te", "y"]) },
    { name: "1 Tóner o tinta", n: 1, shots: shotsOf(1, [TonerTitulo, MaquinaAvisa, CopiasClaras, Repuesto, SaleCaro], ["Cámbialo", "las", "Y", "quedarte"]) },
    {
      name: "2 Tambor y cuchilla",
      n: 2,
      shots: shotsOf(2, [CasiNadie, TamborCuchilla, SeGastan, VariosToneres, FondoGris, RayasFinas, Mancha, TocaCambiar], ["el", "también", "El", "Si", "rayas", "una", "ya"]),
    },
    { name: "Seguir", shots: shotsOf(3, [NegocioCopiadora, SigueEday], ["sigue"]) },
    { name: "3 Rodillos", n: 3, shots: shotsOf(4, [RodillosTitulo, Lisos, DosHojas, Ninguna, Torcida, SonRodillos], ["Con", "Si", "ninguna", "o", "son"]) },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: GIFT[0] }, { C: Contador, w: GIFT[1] }, { C: Bitacora, w: GIFT[2] + 100 / 30 }] },
    { name: "Venta", shots: shotsOf(6, [EdayLogo3D, SeisAnos, Distribuidores, Marcas], ["llevamos", "somos", "Ricoh"]) },
    { name: "Productos", shots: shotsOf(7, [Productos, CuchillasRodillos], ["cuchillas"]) },
    { name: "Cierre", shots: [{ C: Escribenos }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniEdayInsumos: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0, 2.4, 6.0]} look={[0, 0.9, 0]} ambient={1.2}>
      <Copier3D position={[0.5, 0, -0.3]} rotY={-0.4} paper={0.8} ugly />
      <Toy position={[-1.1, 0, 0.4]} rotY={0.5} {...TECH} mood="shock" anim="point" />
      <Toner3D position={[-0.2, 2.6, 0.5]} rotation={[0.4, 0.5, 0.3]} scale={0.5} />
      <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.55) 0%, rgba(20,20,28,0) 45%)" }} />
    <Center top={300} style={{ ...big(150, CMYK.y) }}>¿Cuándo</Center>
    <Center top={450} style={{ ...big(150) }}>cambiar</Center>
    <Center top={610} style={{ ...big(96, "#7CD8FF") }}>tóner, tambor</Center>
    <Center top={710} style={{ ...big(96, "#7CD8FF") }}>y rodillos?</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={240} />
    </div>
  </AbsoluteFill>
);
