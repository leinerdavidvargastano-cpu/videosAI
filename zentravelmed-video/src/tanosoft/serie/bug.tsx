// TanoSoft · Curiosidades: "¿Por qué a los errores les decimos bug?" — STYLE A (juguetes 3D), 2026-11-29.
// Story (no list): Harvard 1947 → the Mark II starts failing → relays checked one by one → a moth
// in relay 70 → taped into the logbook ("first actual case of bug being found") → twist: Edison
// already said "bugs" in 1878 → the logbook is at the Smithsonian. Gift: 5 programmer words.
// Next (user's choice): another computing curiosity, the first internet message ("LO").
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-bug.json";
import { hand } from "../../estilos/papel";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { Desk, KID } from "../html/casa";
import { Bulb, Confetti, lerp3, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../led/kit3d";
import { GiftOpen, MindBlown } from "./apis";
import { GiftBox, Sky, Tag, World } from "./escenarios";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const s = (sec: number) => Math.round(sec * 30);

const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number; o?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0, o }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} transparent={o !== undefined} opacity={o ?? 1} />
);

const SCI1 = { coat: true, glasses: true, shirt: "#2B6CB0", hair: "#151515", skin: "#E8B98F" } as const;
const SCI2 = { coat: true, shirt: T.wine, hair: "#6B3A1E", skin: "#F1C9A5" } as const;
const EDISON = { shirt: "#2A2A30", tie: "#FFFFFF", hair: "#C9C9C9", skin: "#F0C9A4" } as const;
const OWNER = { shirt: "#E07A3A", hair: "#2A1B12", skin: "#C98B5E" } as const;

// ---------- 3D props ----------
// A moth: furry body, two pairs of wings that flap, antennae.
const Moth3D: React.FC<{ position?: V3; scale?: number; rotY?: number; flap?: number; stuck?: boolean; pitch?: number }> = ({ position = [0, 0, 0], scale = 1, rotY = 0, flap = 1, stuck, pitch = 0.95 }) => {
  const f = useCurrentFrame();
  const a = stuck ? 0.12 + Math.sin(f * 1.3) * 0.06 : 0.35 + Math.sin(f * 0.9) * 0.55 * flap;
  const wing = (side: 1 | -1, front: boolean) => (
    <group rotation={[0, 0, side * a]}>
      <mesh position={[side * (front ? 0.36 : 0.28), 0, front ? 0.1 : -0.16]} rotation={[-Math.PI / 2, 0, side * (front ? 0.35 : -0.25)]} scale={front ? [0.42, 0.26, 1] : [0.3, 0.22, 1]}>
        <circleGeometry args={[1, 24]} />
        <meshStandardMaterial color={front ? "#B89A72" : "#A1835E"} roughness={0.9} side={2} />
      </mesh>
      <mesh position={[side * (front ? 0.42 : 0.3), 0.01, front ? 0.12 : -0.16]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.07, 16]} />
        <meshStandardMaterial color="#5A4028" side={2} />
      </mesh>
    </group>
  );
  return (
    <group position={position} rotation={[pitch, rotY, 0]} scale={scale}>
      <mesh scale={[0.12, 0.11, 0.34]}>
        <sphereGeometry args={[1, 20, 14]} />
        <M c="#7A5C3E" r={1} />
      </mesh>
      <mesh position={[0, 0.02, 0.33]}>
        <sphereGeometry args={[0.09, 16, 12]} />
        <M c="#6A4E33" r={1} />
      </mesh>
      {([-1, 1] as const).map((sd) => (
        <mesh key={sd} position={[sd * 0.05, 0.1, 0.5]} rotation={[0.9, 0, sd * 0.4]}>
          <cylinderGeometry args={[0.008, 0.008, 0.28, 6]} />
          <M c="#3A2818" />
        </mesh>
      ))}
      {([-1, 1] as const).map((sd) => (
        <React.Fragment key={sd}>
          {wing(sd, true)}
          {wing(sd, false)}
        </React.Fragment>
      ))}
    </group>
  );
};

// One relay cabinet of the Mark II: grey case with rows of relays and a few blinking lamps.
const Cabinet: React.FC<{ position: V3; seed: string; alarm?: boolean; rotY?: number }> = ({ position, seed, alarm, rotY = 0 }) => {
  const f = useCurrentFrame();
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[1.1, 2.4, 0.7]} />
        <M c="#5D6B78" r={0.5} m={0.3} />
      </mesh>
      {Array.from({ length: 7 }, (_, r) =>
        Array.from({ length: 4 }, (_, c) => (
          <mesh key={`${r}-${c}`} position={[-0.36 + c * 0.24, 0.45 + r * 0.27, 0.36]}>
            <boxGeometry args={[0.18, 0.18, 0.04]} />
            <M c="#2E343B" />
          </mesh>
        )),
      )}
      {Array.from({ length: 5 }, (_, i) => {
        const on = alarm ? Math.floor(f / 5) % 2 === 0 : random(`${seed}${i}-${Math.floor(f / 6)}`) > 0.5;
        return (
          <mesh key={i} position={[-0.4 + i * 0.2, 2.3, 0.36]}>
            <sphereGeometry args={[0.05, 10, 8]} />
            <M c={alarm ? "#EF4444" : "#F3CF6A"} e={alarm ? "#EF4444" : "#F3CF6A"} ei={on ? 2 : 0.1} />
          </mesh>
        );
      })}
    </group>
  );
};
const MarkII: React.FC<{ alarm?: boolean; count?: number }> = ({ alarm, count = 7 }) => (
  <group>
    {Array.from({ length: count }, (_, i) => (
      <Cabinet key={i} position={[(i - (count - 1) / 2) * 1.16, 0, -0.6]} seed={`c${i}`} alarm={alarm && i % 2 === 0} />
    ))}
  </group>
);

// A relay up close: coil, a lever (armature) that snaps down and up with a click, two contacts.
const Relay3D: React.FC<{ position?: V3; scale?: number; click?: number; moth?: boolean }> = ({ position = [0, 0, 0], scale = 1, click = 0, moth }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.1, 0]}>
      <boxGeometry args={[1.8, 0.2, 0.9]} />
      <M c="#2E343B" />
    </mesh>
    <mesh position={[-0.4, 0.55, 0]}>
      <cylinderGeometry args={[0.28, 0.28, 0.7, 24]} />
      <M c="#C0703A" r={0.35} m={0.6} />
    </mesh>
    <mesh position={[0.75, 0.5, 0]}>
      <boxGeometry args={[0.1, 0.8, 0.3]} />
      <M c="#9AA3AB" m={0.7} r={0.3} />
    </mesh>
    {/* lever pivots at the right post */}
    <group position={[0.75, 0.98, 0]} rotation={[0, 0, -0.12 * click]}>
      <mesh position={[-0.7, 0, 0]}>
        <boxGeometry args={[1.4, 0.07, 0.24]} />
        <M c="#C9CED3" m={0.8} r={0.25} />
      </mesh>
      <mesh position={[-0.25, -0.07, 0]}>
        <sphereGeometry args={[0.06, 12, 8]} />
        <M c="#E8C48A" m={0.9} r={0.2} />
      </mesh>
    </group>
    <mesh position={[0.5, 0.62, 0]}>
      <cylinderGeometry args={[0.05, 0.05, 0.6, 10]} />
      <M c="#9AA3AB" m={0.7} />
    </mesh>
    <mesh position={[0.5, 0.86, 0]}>
      <sphereGeometry args={[0.06, 12, 8]} />
      <M c="#E8C48A" m={0.9} r={0.2} />
    </mesh>
    {moth ? <Moth3D position={[0.5, 0.95, 0.12]} scale={0.42} rotY={Math.PI} pitch={1.1} stuck /> : null}
  </group>
);

// Brick university hall with white columns.
const Hall: React.FC<{ position?: V3; sign?: string }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 1.6, 0]}>
      <boxGeometry args={[5.2, 3.2, 1.6]} />
      <M c="#9C4A35" r={0.9} />
    </mesh>
    {Array.from({ length: 2 }, (_, r) =>
      Array.from({ length: 6 }, (_, c) => (
        <mesh key={`${r}${c}`} position={[-2.0 + c * 0.8, 1.1 + r * 1.2, 0.81]}>
          <planeGeometry args={[0.42, 0.7]} />
          <meshStandardMaterial color="#FFE7A8" emissive="#FFC860" emissiveIntensity={0.6} />
        </mesh>
      )),
    )}
    {[-0.9, -0.3, 0.3, 0.9].map((x) => (
      <mesh key={x} position={[x, 1.3, 1.0]}>
        <cylinderGeometry args={[0.12, 0.12, 2.6, 16]} />
        <M c="#F4F1EA" />
      </mesh>
    ))}
    <mesh position={[0, 2.85, 1.0]} rotation={[0, 0, 0]}>
      <boxGeometry args={[2.4, 0.3, 0.5]} />
      <M c="#F4F1EA" />
    </mesh>
    <mesh position={[0, 3.25, 1.0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[1.3, 1.3, 0.4, 3, 1, false, Math.PI / 2, Math.PI]} />
      <M c="#F4F1EA" />
    </mesh>
    <mesh position={[0, 3.6, 0]}>
      <boxGeometry args={[0.8, 0.9, 0.8]} />
      <M c="#F4F1EA" />
    </mesh>
    <mesh position={[0, 4.3, 0]}>
      <coneGeometry args={[0.5, 0.8, 4]} />
      <M c="#2E5E4E" />
    </mesh>
  </group>
);

// Museum pedestal with a glass case and the open logbook inside.
const GlassCase: React.FC<{ position?: V3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 0.5, 0]}>
      <boxGeometry args={[1.2, 1.0, 0.9]} />
      <M c="#F4F1EA" />
    </mesh>
    <mesh position={[-0.27, 1.05, 0]} rotation={[-Math.PI / 2 + 0.25, 0, 0.06]}>
      <planeGeometry args={[0.5, 0.66]} />
      <meshStandardMaterial color="#F7F2E4" side={2} />
    </mesh>
    <mesh position={[0.27, 1.05, 0]} rotation={[-Math.PI / 2 + 0.25, 0, -0.06]}>
      <planeGeometry args={[0.5, 0.66]} />
      <meshStandardMaterial color="#F7F2E4" side={2} />
    </mesh>
    <Moth3D position={[0.27, 1.12, 0.02]} scale={0.22} stuck />
    <mesh position={[0, 1.35, 0]}>
      <boxGeometry args={[1.1, 0.7, 0.8]} />
      <meshStandardMaterial color="#CFE8F5" transparent opacity={0.22} roughness={0.05} />
    </mesh>
    <spotLight position={[0, 3.5, 1]} angle={0.5} penumbra={0.6} intensity={30} distance={8} />
  </group>
);

const MuseumFront: React.FC = () => (
  <group>
    <mesh position={[0, 1.8, 0]}>
      <boxGeometry args={[6, 3.6, 2]} />
      <M c="#E7E2D8" r={0.8} />
    </mesh>
    {[-2.2, -1.32, -0.44, 0.44, 1.32, 2.2].map((x) => (
      <mesh key={x} position={[x, 1.7, 1.2]}>
        <cylinderGeometry args={[0.16, 0.16, 3.0, 16]} />
        <M c="#F7F4EE" />
      </mesh>
    ))}
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[0, 0.06 + i * 0.12, 1.7 - i * 0.22]}>
        <boxGeometry args={[6.4 - i * 0.3, 0.12, 0.5]} />
        <M c="#D8D2C6" />
      </mesh>
    ))}
    <mesh position={[0, 3.4, 1.2]}>
      <boxGeometry args={[5.4, 0.35, 0.5]} />
      <M c="#F7F4EE" />
    </mesh>
  </group>
);

// ---------- 2D pieces ----------
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);

// Moth drawn flat for the logbook page.
const MothSvg: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 200 140">
    <ellipse cx={55} cy={60} rx={52} ry={34} fill="#B89A72" transform="rotate(-18 55 60)" />
    <ellipse cx={145} cy={60} rx={52} ry={34} fill="#B89A72" transform="rotate(18 145 60)" />
    <ellipse cx={68} cy={100} rx={34} ry={22} fill="#A1835E" transform="rotate(20 68 100)" />
    <ellipse cx={132} cy={100} rx={34} ry={22} fill="#A1835E" transform="rotate(-20 132 100)" />
    <circle cx={60} cy={56} r={9} fill="#5A4028" />
    <circle cx={140} cy={56} r={9} fill="#5A4028" />
    <ellipse cx={100} cy={78} rx={12} ry={44} fill="#6A4E33" />
    <path d="M96 36 Q 84 10 70 6 M104 36 Q 116 10 130 6" stroke="#3A2818" strokeWidth={3} fill="none" />
  </svg>
);

const LogPage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#3A2A20" }}>
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 230,
        height: 1130,
        background: "#F7F2E4",
        rotate: "-1deg",
        boxShadow: "0 40px 80px rgba(0,0,0,0.45)",
        backgroundImage: "repeating-linear-gradient(180deg, transparent 0px, transparent 64px, #C9D8E8 64px, #C9D8E8 67px)",
        backgroundPosition: "0px 30px",
      }}
    >
      <div style={{ position: "absolute", left: 110, top: 0, bottom: 0, width: 3, background: "#E8A0A8" }} />
      {children}
    </div>
  </AbsoluteFill>
);
const LogLine: React.FC<{ top: number; text: string; at: number; color?: string; size?: number }> = ({ top, text, at, color = "#2A3A6A", size = 54 }) => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [at, at + text.length * 0.9], [0, text.length], clamp));
  return <div style={{ position: "absolute", left: 130, top, fontFamily: hand, fontSize: size, color, whiteSpace: "nowrap" }}>{text.slice(0, n)}</div>;
};
const TapeStrip: React.FC<{ x: number; y: number; rot: number; at: number }> = ({ x, y, rot, at }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 8);
  return <div style={{ position: "absolute", left: x, top: y, width: 220, height: 56, translate: "-50% -50%", rotate: `${rot}deg`, background: "rgba(240,235,215,0.8)", boxShadow: "0 2px 4px rgba(0,0,0,0.15)", scale: String(0.4 + 0.6 * p), opacity: p }} />;
};

// ---------- 1. Hook ----------
const ErrorDesk: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.3, 1.7, 3.9]} look={[0, 1.15, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen={Math.floor(f / 4) % 2 ? "#EF4444" : "#7F1D1D"} />
        <Toy position={[0.75, 0, 0.35]} rotY={-0.4} {...KID} mood="shock" anim="shake" />
        <Sparks origin={[-0.3, 1.3, -0.1]} start={4} count={18} color="#FF8A2A" seed="ed" />
      </World>
      <Tag x={420} y={520} text="ERROR" bg="#EF4444" color="#FFFFFF" size={64} at={2} />
    </AbsoluteFill>
  );
};
const BugWord: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.4, 3.2]} look={[0, 1.2, 0]}>
        <Moth3D position={[Math.sin(f / 14) * 0.4, 0.9 + Math.sin(f / 9) * 0.12, 0]} scale={0.55} rotY={Math.PI + Math.sin(f / 14) * 0.6} />
      </World>
      <Center top={330} style={{ ...big(240), opacity: pop(f, 0) }}>bug</Center>
      <Center top={600} style={{ ...big(110, "#F3CF6A"), opacity: pop(f, s(1.4)) }}>= bicho</Center>
    </AbsoluteFill>
  );
};
const Alas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(0.3 + f * 0.012, 2.4, 1.6)} look={[0, 1.0, 0]}>
        <Moth3D position={[0, 0.9, 0]} scale={0.75} rotY={Math.PI + 0.4} />
      </World>
      <Center top={330} style={{ ...big(100), opacity: pop(f, 4) }}>la respuesta</Center>
      <Center top={460} style={{ ...big(130, "#F3CF6A"), opacity: pop(f, 10) }}>tiene alas</Center>
    </AbsoluteFill>
  );
};
const GiftPromise: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.4 + f * 0.01, 4.4, 2.0)} look={[0, 0.8, 0]}>
        <GiftBox wiggle scale={1.1} />
        <Sparks origin={[0, 1.4, 0]} loop={16} count={12} color="#F3CF6A" seed="gp" speed={0.04} />
      </World>
      <Tag x={540} y={560} text="Al final: palabras de programador" at={6} bg={T.wine} color="#FFFFFF" size={48} />
    </AbsoluteFill>
  );
};

// ---------- 2. Harvard ----------
const HarvardHall: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={lerp3([1.0, 2.2, 14], [0.2, 2.2, 12], ramp(f, 0, 90))} look={[0, 3.0, 0]}>
        <Hall />
        {[-3.4, 3.4].map((x) => (
          <group key={x} position={[x, 0, 1]}>
            <mesh position={[0, 0.8, 0]}>
              <cylinderGeometry args={[0.1, 0.12, 1.6, 8]} />
              <M c="#5A3A2A" />
            </mesh>
            <mesh position={[0, 2.0, 0]}>
              <sphereGeometry args={[0.8, 16, 12]} />
              <M c="#C0703A" />
            </mesh>
          </group>
        ))}
      </World>
      <Center top={300} style={{ ...big(150, "#F3CF6A"), opacity: pop(f, 0) }}>1947</Center>
      <Tag x={540} y={600} text="Universidad de Harvard" at={s(1.4)} bg="#9C4A35" color="#FFFFFF" size={50} />
    </AbsoluteFill>
  );
};
const MarkIIRoom: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="boveda" cam={lerp3([-3.2, 1.8, 6.2], [2.4, 1.8, 6.0], ramp(f, 0, 60))} look={[0, 1.3, 0]}>
        <MarkII />
        <Toy position={[-1.6, 0, 1.1]} rotY={0.3} {...SCI1} anim="work" />
      </World>
      <Tag x={540} y={470} text="Mark II" at={4} bg="#2B6CB0" color="#FFFFFF" size={64} />
    </AbsoluteFill>
  );
};
const Fallando: React.FC = () => (
  <AbsoluteFill>
    <World env="boveda" cam={[0.4, 1.9, 5.0]} look={[0, 1.3, 0]} ambient={0.7}>
      <MarkII alarm count={5} />
      <Toy position={[-0.7, 0, 1.0]} rotY={0.2} {...SCI1} mood="shock" anim="shake" />
      <Toy position={[0.8, 0, 1.2]} rotY={-0.3} {...SCI2} mood="angry" anim="shrug" phase={5} />
      <Smoke origin={[0.6, 2.4, -0.3]} start={-20} size={0.25} />
      <Sparks origin={[-1.2, 2.2, -0.2]} start={6} count={20} color="#FF8A2A" seed="fa" />
    </World>
    <Tag x={540} y={470} text="¡Falla!" at={6} bg="#EF4444" color="#FFFFFF" size={70} />
  </AbsoluteFill>
);

// ---------- 3. Relays ----------
const RelayWall: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="archivo" cam={lerp3([0, 1.6, 2.6], [0, 1.4, 1.9], ramp(f, 0, 45))} look={[0, 1.4, 0]}>
        <Cabinet position={[0, 0, 0]} seed="rw" />
        <Cabinet position={[1.16, 0, 0]} seed="rw2" />
        <Cabinet position={[-1.16, 0, 0]} seed="rw3" />
      </World>
      <Center top={330} style={{ ...big(110), opacity: pop(f, 2) }}>llena de relés</Center>
    </AbsoluteFill>
  );
};
const RelayClick: React.FC = () => {
  const f = useCurrentFrame();
  const click = Math.floor(f / 12) % 2;
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0.6, 2.2, 4.2]} look={[0.1, 0.9, 0]}>
        <Relay3D scale={1.1} click={click} />
      </World>
      <Center top={300} style={{ ...big(90), opacity: pop(f, 2) }}>un interruptor</Center>
      {click ? <div style={{ position: "absolute", left: 720, top: 520, ...big(90, "#F3CF6A"), rotate: "-10deg" }}>¡clic!</div> : null}
      <div style={{ position: "absolute", left: 140, top: 1150, display: "flex", gap: 30, opacity: pop(f, s(1)) }}>
        <div style={{ ...big(64, click ? "#94A3B8" : "#22C55E") }}>abierto</div>
        <div style={{ ...big(64, "#FFFFFF") }}>/</div>
        <div style={{ ...big(64, click ? "#22C55E" : "#94A3B8") }}>cerrado</div>
      </div>
    </AbsoluteFill>
  );
};
const UnoPorUno: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="boveda" cam={lerp3([1.8, 1.9, 6.6], [-1.0, 1.9, 6.6], ramp(f, 0, 70))} look={[0, 1.2, 0]}>
        <MarkII count={5} />
        <Toy position={[-1.2 + ramp(f, 0, 70) * 1.6, 0, 0.7]} rotY={Math.PI * 0.95} {...SCI1} anim="point" />
        <Toy position={[1.4, 0, 0.8]} rotY={Math.PI} {...SCI2} anim="work" phase={7} />
      </World>
      <Center top={300} style={{ ...big(110, "#F3CF6A"), opacity: pop(f, 4) }}>uno por uno</Center>
    </AbsoluteFill>
  );
};

// ---------- 4. The moth ----------
const Relay70: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={lerp3([0.6, 2.2, 4.4], [0.5, 1.7, 3.0], ramp(f, 0, 60))} look={[0.3, 0.9, 0]} ambient={0.8}>
        <Relay3D scale={1.1} click={0} />
        <spotLight position={[0.6, 3, 1.5]} angle={0.35} penumbra={0.5} intensity={40} distance={6} />
      </World>
      <Tag x={540} y={520} text="relé 70" at={4} bg="#F3CF6A" color={INK} size={64} />
    </AbsoluteFill>
  );
};
const Culpable: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.35 + f * 0.006, 2.5, 1.9, [0.4, 0.9, 0])} look={[0.45, 0.95, 0]} ambient={0.9}>
        <Relay3D scale={1.1} click={0} moth />
        <spotLight position={[0.6, 3, 1.5]} angle={0.35} penumbra={0.5} intensity={40} distance={6} />
      </World>
      <Center top={300} style={{ ...big(130, "#F3CF6A"), opacity: pop(f, 2) }}>¡el culpable!</Center>
      <Center top={1180} style={{ ...big(70), opacity: pop(f, s(1.2)) }}>una polilla</Center>
    </AbsoluteFill>
  );
};
const SciShock: React.FC = () => (
  <AbsoluteFill>
    <World env="rosa" cam={[0, 1.6, 4.2]} look={[0, 1.3, 0]}>
      <Toy position={[-0.55, 0, 0]} rotY={0.3} {...SCI1} mood="shock" anim="jump" />
      <Toy position={[0.55, 0, 0]} rotY={-0.3} {...SCI2} mood="shock" anim="shake" phase={4} />
      <Moth3D position={[0, 2.3, 0.3]} scale={0.6} />
    </World>
  </AbsoluteFill>
);

// ---------- 5. The logbook ----------
const TapeIt: React.FC = () => (
  <LogPage>
    <LogLine top={60} text="9 / 9 / 1947" at={0} />
    <LogLine top={130} text="1545  Relay #70 Panel F" at={6} />
    <div style={{ position: "absolute", left: 250, top: 300 }}>
      <MothSvg w={420} />
    </div>
    <TapeStrip x={350} y={330} rot={-14} at={s(0.6)} />
    <TapeStrip x={580} y={560} rot={10} at={s(1.0)} />
  </LogPage>
);
const FirstCase: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <LogPage>
      <div style={{ position: "absolute", left: 300, top: 40, scale: "0.6", transformOrigin: "0 0" }}>
        <MothSvg w={420} />
      </div>
      <TapeStrip x={420} y={70} rot={-14} at={-20} />
      <LogLine top={330} text="First actual case of" at={4} size={78} color="#B02A2A" />
      <LogLine top={430} text="bug being found." at={22} size={78} color="#B02A2A" />
      <div style={{ position: "absolute", left: 130, right: 60, top: 640, fontFamily: sans, fontWeight: 700, fontSize: 50, color: INK, lineHeight: 1.2, opacity: pop(f, s(2.0)) }}>
        «Primer caso de un bicho encontrado de verdad»
      </div>
    </LogPage>
  );
};

// ---------- 6. Follow ----------
const FollowToy: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(1.6);
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.5, 4.6]} look={[0, 1.3, 0]}>
        <Toy position={[0, 0, 0]} {...KID} anim={on ? "jump" : "point"} />
        <Moth3D position={[0.8, 1.9, 0.3]} scale={0.5} rotY={-0.6} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 470, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 22, background: on ? T.wine : "#FFFFFF", padding: "22px 50px", borderRadius: 24, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", scale: f > s(1.4) && f < s(1.6) ? "0.92" : "1" }}>
        <TanoMark size={90} />
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 70, color: on ? "#FFFFFF" : INK }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7. Twist: Edison ----------
const DeVerdad: React.FC = () => {
  const f = useCurrentFrame();
  const circle = interpolate(f, [6, 20], [0, 1], clamp);
  return (
    <LogPage>
      <div style={{ position: "absolute", left: 130, top: 300, fontFamily: hand, fontSize: 92, color: "#B02A2A", lineHeight: 1.3 }}>
        First <span style={{ position: "relative" }}>actual
          <svg width={330} height={170} style={{ position: "absolute", left: -50, top: -20, overflow: "visible" }}>
            <ellipse cx={160} cy={80} rx={150} ry={70} fill="none" stroke="#1E7A3A" strokeWidth={9} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circle} />
          </svg>
        </span>
        <br />
        case of bug…
      </div>
      <div style={{ position: "absolute", left: 130, top: 640, fontFamily: sans, fontWeight: 800, fontSize: 70, color: "#1E7A3A", opacity: pop(f, 14) }}>actual = de verdad</div>
    </LogPage>
  );
};
const YaExistia: React.FC = () => (
  <AbsoluteFill>
    <MindBlown env="azul" />
    <Tag x={540} y={500} text="¿La palabra ya existía?" bg="#FFFFFF" color={INK} size={54} at={4} />
  </AbsoluteFill>
);
const Years: React.FC = () => {
  const f = useCurrentFrame();
  const y = Math.round(interpolate(f, [4, 40], [1947, 1878], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 }));
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Center top={560} style={{ ...big(280, y === 1878 ? "#F3CF6A" : "#FFFFFF") }}>{y}</Center>
      <Center top={900} style={{ ...big(80), opacity: pop(f, 34) }}>casi 70 años antes</Center>
    </AbsoluteFill>
  );
};
const EdisonLab: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.2 + f * 0.006, 4.4, 1.8, [0, 1.1, 0])} look={[0, 1.3, 0]}>
        <Toy position={[0.3, 0, 0.2]} rotY={-0.3} {...EDISON} anim={f > s(1.8) ? "point" : "work"} />
        <mesh position={[-0.8, 0.45, 0]}>
          <boxGeometry args={[1.2, 0.9, 0.7]} />
          <M c="#6B4A32" />
        </mesh>
        <Bulb position={[-0.8, 2.0, 0]} on={Math.floor(f / 7) % 3 === 0 ? 0.2 : 1} />
        <Sparks origin={[-0.8, 1.0, 0.2]} loop={18} count={10} color="#FFC860" seed="el" speed={0.05} />
      </World>
      <Tag x={540} y={470} text="Thomas Edison, 1878" at={2} bg="#2A2A30" color="#FFFFFF" size={54} />
      <Center top={1170} style={{ ...big(76, "#F3CF6A"), opacity: pop(f, s(1.8)) }}>«bugs» = fallas</Center>
    </AbsoluteFill>
  );
};
const ChistePerfecto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="rosa" cam={[0, 1.5, 3.6]} look={[0, 1.2, 0]}>
        <Moth3D position={[0, 1.0 + Math.abs(Math.sin(f / 6)) * 0.3, 0]} scale={0.6} rotY={Math.PI + Math.sin(f / 10) * 0.5} />
        <Confetti count={30} area={2.2} top={3.5} />
      </World>
      <Center top={320} style={{ ...big(110), opacity: pop(f, 2) }}>el chiste</Center>
      <Center top={450} style={{ ...big(130, "#F3CF6A"), opacity: pop(f, 8) }}>perfecto</Center>
    </AbsoluteFill>
  );
};

// ---------- 8. Museum ----------
const VitrinaShot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="boveda" cam={orbit(-0.3 + f * 0.01, 2.6, 1.9, [0, 1.0, 0])} look={[0, 1.1, 0]} ambient={0.6}>
        <GlassCase />
      </World>
      <Center top={430} style={{ ...big(80), opacity: pop(f, 2) }}>con la polilla pegada</Center>
    </AbsoluteFill>
  );
};
const MuseoFront: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={lerp3([0, 1.6, 10], [0, 1.8, 8.6], ramp(f, 0, 70))} look={[0, 1.8, 0]}>
        <MuseumFront />
        <Toy position={[-1.6, 0, 2.6]} {...KID} anim="walk" rotY={0.4} />
      </World>
      <Tag x={540} y={560} text="Museo Smithsonian · Washington" at={4} bg="#FFFFFF" color={INK} size={46} />
    </AbsoluteFill>
  );
};

// ---------- 9. Gift: 5 words ----------
const WORDS = [
  { w: "bug", es: "error en un programa" },
  { w: "debug", es: "buscar y arreglar errores (depurar)" },
  { w: "crash", es: "el programa se cierra de golpe" },
  { w: "deploy", es: "publicar la app para que la usen" },
  { w: "feature", es: "una función del programa" },
];
const GiftWords: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <div style={{ position: "absolute", left: 60, right: 60, top: 240, background: "#FFFFFF", borderRadius: 18, boxShadow: "0 40px 80px rgba(0,0,0,0.3)", padding: "40px 46px 30px" }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: T.wine, lineHeight: 1.05 }}>5 palabras de programador</div>
        {WORDS.map((x, i) => (
          <div key={x.w} style={{ display: "flex", alignItems: "baseline", gap: 24, borderTop: "3px solid #EEE", marginTop: 22, paddingTop: 18, opacity: pop(f, 6 + i * 8) }}>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 56, color: "#2B6CB0", width: 230, flexShrink: 0 }}>{x.w}</div>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 42, color: INK, lineHeight: 1.15 }}>{x.es}</div>
          </div>
        ))}
        <div style={{ marginTop: 28, fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#6B7280", fontStyle: "italic", opacity: pop(f, 52) }}>El chiste clásico: «no es un bug, es un feature».</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 10. Sale ----------
const BuggyShop: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.3, 1.7, 4.2]} look={[0, 1.15, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen="#EF4444" />
        <Toy position={[0.8, 0, 0.35]} rotY={-0.4} {...OWNER} mood="angry" anim="shrug" />
        {[0, 1, 2].map((i) => (
          <Moth3D key={i} position={[-0.3 + Math.sin(f / 10 + i * 2) * 0.7, 1.6 + Math.sin(f / 7 + i) * 0.3, 0.1]} scale={0.35} rotY={f / 12 + i} />
        ))}
      </World>
      <Tag x={540} y={500} text="¿tu negocio necesita un programa?" at={4} bg="#FFFFFF" color={INK} size={46} />
    </AbsoluteFill>
  );
};
const CleanShop: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0.3, 1.7, 4.2]} look={[0, 1.15, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen="#22C55E" />
        <Toy position={[0.8, 0, 0.35]} rotY={-0.4} {...OWNER} mood="happy" anim="jump" />
        <Confetti count={24} area={2} top={3.5} />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: pop(f, 2) }}>
        <TanoMark size={110} />
        <div style={{ ...big(100) }}>TanoSoft</div>
      </div>
      <Center top={480} style={{ ...big(76, "#F3CF6A"), opacity: pop(f, 8) }}>Software a tu medida</Center>
    </AbsoluteFill>
  );
};

// ---------- 11. Next video + follow ----------
const FirstMessage: React.FC = () => {
  const f = useCurrentFrame();
  const sent = "LOGIN".slice(0, Math.max(0, Math.min(5, Math.floor((f - 16) / 6))));
  const got = "LO".slice(0, Math.max(0, Math.min(2, Math.floor((f - 26) / 8))));
  const crash = f > 48;
  const screen = (label: string, text: string, color: string, left: number) => (
    <div style={{ position: "absolute", left, top: 740, width: 420 }}>
      <div style={{ height: 260, background: "#1B1F2A", border: "10px solid #9AA3AB", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontWeight: 700, fontSize: 96, color, letterSpacing: 8 }}>{text}</div>
      <div style={{ textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", marginTop: 14 }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <Center top={290} style={{ fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>En el próximo video</Center>
      <Center top={380} style={{ ...big(92, "#F3CF6A"), opacity: pop(f, 4) }}>el primer mensaje</Center>
      <Center top={490} style={{ ...big(92), opacity: pop(f, 8) }}>de internet</Center>
      {screen("envía", sent, "#22C55E", 50)}
      {screen("recibe", got, crash ? "#EF4444" : "#22C55E", 610)}
      <div style={{ position: "absolute", left: 470, top: 860, width: 140, height: 10, background: crash ? "#EF4444" : "#9AA3AB" }} />
      {crash ? <div style={{ position: "absolute", left: 540, top: 865, translate: "-50% -50%", ...big(120, "#EF4444") }}>✕</div> : null}
      {crash ? <Center top={1110} style={{ ...big(90, "#EF4444"), rotate: "-5deg" }}>¡se cayó!</Center> : null}
    </AbsoluteFill>
  );
};
const OutroBug: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.5, 6.0]} look={[0, 1.7, 0]}>
        <Toy position={[-0.8, 0, 0]} {...SCI1} anim="wave" />
        <Toy position={[0.8, 0, 0]} {...SCI2} anim="jump" phase={4} />
        <Moth3D position={[0, 2.6 + Math.sin(f / 8) * 0.15, 0.4]} scale={0.6} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: pop(f, 2) }}>
        <TanoMark size={180} />
      </div>
      <Center top={550} style={{ ...big(110), opacity: pop(f, 6) }}>TanoSoft</Center>
      <Center top={680} style={{ ...big(64, "#F3CF6A"), opacity: pop(f, 12) }}>Síguenos para la próxima</Center>
    </AbsoluteFill>
  );
};

export const TanoBug = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-bug",
  rate: 1.2,
  listOf: 1, // story: no numbered list
  giftStep: 8,
  steps: [
    { name: "Gancho", shots: [{ C: ErrorDesk, w: 2.0 }, { C: BugWord, w: 2.1 }, { C: Alas, w: 1.9 }, { C: GiftPromise, w: 3.1 }] },
    { name: "Harvard", shots: [{ C: HarvardHall, w: 3.1 }, { C: MarkIIRoom, w: 1.6 }, { C: Fallando, w: 2.0 }] },
    { name: "Relés", shots: [{ C: RelayWall, w: 1.5 }, { C: RelayClick, w: 2.9 }, { C: UnoPorUno, w: 2.3 }] },
    { name: "Polilla", shots: [{ C: Relay70, w: 2.3 }, { C: Culpable, w: 2.2 }, { C: SciShock, w: 1.1 }] },
    { name: "Bitácora", shots: [{ C: TapeIt, w: 3.0 }, { C: FirstCase, w: 3.9 }] },
    { name: "Seguir", shots: [{ C: FollowToy, w: 3 }] },
    { name: "Edison", shots: [{ C: DeVerdad, w: 1.9 }, { C: YaExistia, w: 1.7 }, { C: Years, w: 2.4 }, { C: EdisonLab, w: 3.4 }, { C: ChistePerfecto, w: 2.6 }] },
    { name: "Museo", shots: [{ C: VitrinaShot, w: 2.6 }, { C: MuseoFront, w: 2.6 }] },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: 1.4 }, { C: GiftWords, w: 7.3 }] },
    { name: "Venta", shots: [{ C: BuggyShop, w: 3.0 }, { C: CleanShop, w: 2.8 }] },
    { name: "Próximo video", shots: [{ C: FirstMessage, w: 4.4 }, { C: OutroBug, w: 5.8 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniBug: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0, 2.0, 3.4]} look={[0, 1.25, 0]} ambient={1.1}>
      <Moth3D position={[0, 0.75, 0]} scale={0.8} rotY={Math.PI} pitch={1.25} />
      <spotLight position={[0, 4, 2]} angle={0.5} penumbra={0.5} intensity={40} distance={8} />
    </World>
    <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ ...big(120) }}>¿Por qué le</div>
      <div style={{ ...big(120) }}>decimos</div>
      <div style={{ ...big(230, "#F3CF6A") }}>bug?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1530, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={86} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: "#FFFFFF", ...outline(7) }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#F3CF6A", ...outline(6) }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
