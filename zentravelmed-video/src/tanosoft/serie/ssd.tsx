// TanoSoft · "SSD o disco duro" — STYLE A (juguetes 3D), 2026-11-29. Five differences; the surprise
// is the SECOND (a fast SSD reads more than 30× faster than a hard disk). Gift: the trick to see
// whether your PC has an SSD or an HDD (Task Manager). Next: how much RAM you need.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-ssd.json";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { Desk, KID } from "../html/casa";
import { Confetti, lerp3, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../led/kit3d";
import { GiftOpen, MindBlown } from "./apis";
import { GiftBox, Sky, Tag, World } from "./escenarios";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const s = (sec: number) => Math.round(sec * 30);
const OWNER = { shirt: "#2B6CB0", hair: "#2A1B12", skin: "#C98B5E" } as const;

const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);

// ---------- 3D props ----------
// An open 3.5" hard disk: aluminium case, a spinning platter and the read arm sweeping over it.
const HDD3D: React.FC<{ position?: V3; rotation?: V3; scale?: number; spin?: number; arm?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spin = 0, arm = 0 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[0, 0.06, 0]}>
      <boxGeometry args={[2.0, 0.12, 2.6]} />
      <M c="#AEB5BE" r={0.45} m={0.6} />
    </mesh>
    <group position={[0, 0.15, 0.35]} rotation={[0, spin, 0]}>
      <mesh>
        <cylinderGeometry args={[0.85, 0.85, 0.04, 64]} />
        <M c="#C9D2DC" r={0.28} m={0.35} />
      </mesh>
      <mesh position={[0.55, 0.025, 0]}>
        <boxGeometry args={[0.35, 0.005, 0.05]} />
        <M c="#8A9099" />
      </mesh>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.06, 24]} />
        <M c="#6B717A" m={0.8} r={0.3} />
      </mesh>
    </group>
    <group position={[0.75, 0.2, -0.85]} rotation={[0, 0.55 + arm * 0.45, 0]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.16, 0.12, 20]} />
        <M c="#4A4F57" m={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.7]}>
        <boxGeometry args={[0.12, 0.04, 1.3]} />
        <M c="#C9CED3" m={0.85} r={0.25} />
      </mesh>
      <mesh position={[0, -0.03, 1.33]}>
        <boxGeometry args={[0.08, 0.04, 0.08]} />
        <M c="#E8C48A" m={0.9} r={0.2} />
      </mesh>
    </group>
  </group>
);

// An M.2 NVMe SSD stick: green board, black memory chips, gold contacts.
const SSD3D: React.FC<{ position?: V3; rotation?: V3; scale?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[0, 0.03, 0]}>
      <boxGeometry args={[2.4, 0.06, 0.62]} />
      <M c="#1E6B3A" />
    </mesh>
    {[-0.75, -0.15, 0.45].map((x, i) => (
      <mesh key={x} position={[x, 0.09, 0]}>
        <boxGeometry args={[i === 0 ? 0.36 : 0.5, 0.07, 0.46]} />
        <M c="#1B1B1F" r={0.4} />
      </mesh>
    ))}
    <mesh position={[1.12, 0.065, 0]}>
      <boxGeometry args={[0.16, 0.012, 0.56]} />
      <M c="#E8B43A" m={0.9} r={0.2} />
    </mesh>
    <mesh position={[0.18, 0.13, 0]}>
      <boxGeometry args={[1.25, 0.005, 0.4]} />
      <M c="#F4F1EA" />
    </mesh>
  </group>
);

// A simple open PC tower to show both drives inside.
const Tower: React.FC = () => (
  <group>
    <mesh position={[0, 1.2, -0.05]}>
      <boxGeometry args={[1.6, 2.4, 0.1]} />
      <M c="#2C3140" />
    </mesh>
    {([-0.8, 0.8] as const).map((x) => (
      <mesh key={x} position={[x, 1.2, 0.4]}>
        <boxGeometry args={[0.06, 2.4, 0.9]} />
        <M c="#3A3F4E" />
      </mesh>
    ))}
    <mesh position={[0, 2.37, 0.4]}>
      <boxGeometry args={[1.6, 0.06, 0.9]} />
      <M c="#3A3F4E" />
    </mesh>
    <mesh position={[0, 0.03, 0.4]}>
      <boxGeometry args={[1.6, 0.06, 0.9]} />
      <M c="#3A3F4E" />
    </mesh>
  </group>
);

// ---------- 1. Hook ----------
const VersusStage: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 3.0, 6.9]} look={[0, 0.5, 0]}>
        <HDD3D position={[-1.25, 0.4, 0]} rotation={[0.5, 0.3 + f * 0.01, 0]} scale={0.75} spin={f * 0.5} arm={Math.sin(f / 6)} />
        <SSD3D position={[1.25, 0.8, 0]} rotation={[0.7, -0.3 - f * 0.01, 0.2]} scale={0.8} />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, display: "flex", justifyContent: "center", alignItems: "center", gap: 28 }}>
        <div style={{ ...big(110, "#F3CF6A"), opacity: pop(f, 6) }}>SSD</div>
        <div style={{ ...big(60), opacity: pop(f, 10) }}>vs</div>
        <div style={{ ...big(84), opacity: pop(f, 14) }}>disco duro</div>
      </div>
    </AbsoluteFill>
  );
};
const MasDeLoQueCrees: React.FC = () => (
  <AbsoluteFill>
    <World env="rosa" cam={[0, 1.6, 4.2]} look={[0, 1.2, 0]}>
      <Toy {...KID} mood="shock" anim="shake" />
      <Sparks origin={[0, 1.75, 0]} start={4} count={30} color="#F3CF6A" seed="mc" speed={0.1} />
    </World>
    <Tag x={540} y={520} text="más de lo que crees" bg="#FFFFFF" color={INK} size={56} at={2} />
  </AbsoluteFill>
);
const CincoDif: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(0.3 + f * 0.015, 4.2, 2.4, [0, 0.4, 0])} look={[0, 0.5, 0]}>
        <HDD3D position={[0, 0.2, 0]} scale={0.9} spin={f * 0.5} arm={Math.sin(f / 6)} />
      </World>
      <Center top={330} style={{ ...big(260, "#F3CF6A"), opacity: pop(f, 0) }}>5</Center>
      <Center top={600} style={{ ...big(90), opacity: pop(f, 6) }}>diferencias</Center>
    </AbsoluteFill>
  );
};
const TrucoPromesa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.4 + f * 0.01, 4.4, 2.0)} look={[0, 0.8, 0]}>
        <GiftBox wiggle scale={1.1} />
        <Sparks origin={[0, 1.4, 0]} loop={16} count={12} color="#F3CF6A" seed="tp" speed={0.04} />
      </World>
      <Tag x={540} y={560} text="Al final: ¿cuál tienes tú?" at={6} bg={T.wine} color="#FFFFFF" size={52} />
    </AbsoluteFill>
  );
};

// ---------- 2. Difference 1: how they store ----------
const HddAbierto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={lerp3([0.4, 4.4, 4.9], [0.2, 3.8, 4.1], ramp(f, 0, 120))} look={[0, 0.1, 0.1]} ambient={1}>
        <HDD3D spin={f * 0.9} arm={Math.sin(f / 4)} />
        <spotLight position={[0, 4, 2]} angle={0.6} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <Tag x={540} y={470} text="disco duro" bg="#FFFFFF" color={INK} size={60} at={2} />
      <Center top={1150} style={{ ...big(76, "#F3CF6A"), opacity: pop(f, s(2.7)) }}>7.200 vueltas por minuto</Center>
    </AbsoluteFill>
  );
};
const SsdChips: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.2 + f * 0.01, 3.6, 2.6, [0, 0, 0])} look={[0, 0.1, 0]}>
        <SSD3D scale={1.0} />
      </World>
      <Tag x={540} y={470} text="SSD: chips" bg="#1E6B3A" color="#FFFFFF" size={60} at={2} />
      <Center top={1150} style={{ ...big(76, "#FFFFFF"), opacity: pop(f, s(2.0)) }}>nada se mueve</Center>
    </AbsoluteFill>
  );
};

// ---------- 3. Difference 2: speed (surprise) ----------
const Sorpresa: React.FC = () => (
  <AbsoluteFill>
    <MindBlown env="lila" />
    <Tag x={540} y={500} text="¡te va a sorprender!" bg="#FFFFFF" color={INK} size={56} at={2} />
  </AbsoluteFill>
);
const Carrera: React.FC = () => {
  const f = useCurrentFrame();
  const bar = (label: string, mbs: number, color: string, y: number, at: number) => {
    const v = interpolate(f, [at, at + 40], [0, mbs], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
    return (
      <div style={{ position: "absolute", left: 80, right: 80, top: y }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: sans, fontWeight: 700, fontSize: 50, color: "#FFFFFF", ...outline(6) }}>
          <span>{label}</span>
          <span>{Math.round(v).toLocaleString("es-CO")} MB/s</span>
        </div>
        <div style={{ height: 80, background: "rgba(255,255,255,0.25)", borderRadius: 14, marginTop: 10, overflow: "hidden" }}>
          <div style={{ width: `${(v / 7450) * 100}%`, height: "100%", background: color, borderRadius: 14 }} />
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <Center top={300} style={{ ...big(64, "#F3CF6A") }}>velocidad de lectura</Center>
      {bar("disco duro", 220, "#EF4444", 480, 4)}
      {bar("SSD rápido", 7450, "#22C55E", 720, 10)}
      <Center top={980} style={{ ...big(170, "#F3CF6A"), opacity: pop(f, s(2.4)), rotate: "-4deg" }}>× 30</Center>
      <Center top={1200} style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#C9CED6", opacity: pop(f, s(3)) }}>máximos de fábrica: Seagate BarraCuda vs Samsung 990 PRO</Center>
    </AbsoluteFill>
  );
};
const PrendeRapido: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > 14;
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0.3, 1.7, 4.2]} look={[0, 1.15, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen={on ? "#3C7DD9" : "#1B1B1F"} />
        <Toy position={[0.8, 0, 0.35]} rotY={-0.4} {...OWNER} mood="happy" anim={on ? "jump" : "idle"} />
      </World>
      <Tag x={540} y={520} text="prende y abre más rápido" bg="#22C55E" color="#FFFFFF" size={52} at={10} />
    </AbsoluteFill>
  );
};

// ---------- 4. Follow ----------
const FollowSsd: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(2.2);
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.5, 4.6]} look={[0, 1.3, 0]}>
        <Toy {...KID} anim={on ? "jump" : "point"} />
        <SSD3D position={[0.95, 1.8, 0.2]} rotation={[0.9, 0.3, 0.3]} scale={0.35} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 470, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 22, background: on ? T.wine : "#FFFFFF", padding: "22px 50px", borderRadius: 24, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", scale: f > s(2.0) && f < s(2.2) ? "0.92" : "1" }}>
        <TanoMark size={90} />
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 70, color: on ? "#FFFFFF" : INK }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5. Difference 3: knocks ----------
const Table: React.FC<{ position?: V3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 0.9, 0]}>
      <boxGeometry args={[2.2, 0.08, 1.2]} />
      <M c="#8A5A3A" />
    </mesh>
    {[
      [-1, -0.5],
      [1, -0.5],
      [-1, 0.5],
      [1, 0.5],
    ].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.45, z]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <M c="#5A3A2A" />
      </mesh>
    ))}
  </group>
);
// Falls from the table edge: y(t) with a small bounce.
const fallY = (f: number, at: number, top: number) => {
  const t = Math.max(0, (f - at) / 30);
  const y = top - 4.9 * t * t;
  return Math.max(0.05, y);
};
const HddGolpe: React.FC = () => {
  const f = useCurrentFrame();
  const at = 12;
  const y = fallY(f, at, 1.05);
  const hit = y <= 0.06;
  const hitAt = at + Math.ceil(Math.sqrt(1.0 / 4.9) * 30);
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.6, 1.8, 4.6]} look={[0.6, 0.7, 0]}>
        <Table position={[-0.6, 0, 0]} />
        <HDD3D position={[f < at ? 0.25 : 0.9, y, 0]} rotation={[hit ? 0.3 : -(f - at) * 0.08, 0.4, hit ? 0.25 : 0]} scale={0.45} spin={f * 0.6} arm={hit ? 0.9 : Math.sin(f / 4)} />
        {hit ? <Sparks origin={[0.9, 0.2, 0]} start={hitAt} count={26} color="#FF8A2A" seed="hg" /> : null}
        {hit ? <Smoke origin={[0.9, 0.3, 0]} start={hitAt} size={0.1} /> : null}
        <Toy position={[-1.4, 0, 0.6]} rotY={0.5} {...OWNER} mood={hit ? "shock" : "happy"} anim={hit ? "shake" : "idle"} />
      </World>
      {hit ? <Tag x={540} y={520} text="¡golpe mientras trabaja!" bg="#EF4444" color="#FFFFFF" size={52} /> : null}
    </AbsoluteFill>
  );
};
const SsdGolpe: React.FC = () => {
  const f = useCurrentFrame();
  const at = 8;
  const y = fallY(f, at, 1.0);
  const landed = y <= 0.06;
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0.6, 1.8, 4.6]} look={[0.6, 0.7, 0]}>
        <Table position={[-0.6, 0, 0]} />
        <SSD3D position={[f < at ? 0.25 : 0.9, y + (landed ? Math.abs(Math.sin((f - at) / 3)) * 0.12 * Math.exp(-(f - at - 14) / 10) : 0), 0]} rotation={[0, 0.4, 0]} scale={0.45} />
        <Toy position={[-1.4, 0, 0.6]} rotY={0.5} {...OWNER} mood="happy" anim={landed ? "jump" : "idle"} />
      </World>
      {landed ? <Tag x={540} y={520} text="aguanta más · sin ruido" bg="#22C55E" color="#FFFFFF" size={52} /> : null}
    </AbsoluteFill>
  );
};

// ---------- 6. Difference 4: price ----------
const MasEspacio: React.FC = () => {
  const f = useCurrentFrame();
  const box = (x: number, w: number, h: number, color: string, label: string, at: number) => {
    const p = pop(f, at);
    return (
      <div style={{ position: "absolute", left: x, top: 1150 - h * p, width: w, height: h * p, background: color, border: `8px solid ${INK}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", ...big(64), overflow: "hidden" }}>
        {label}
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Center top={300} style={{ ...big(64) }}>por la misma plata</Center>
      {box(110, 380, 360, "#22C55E", "SSD", 6)}
      {box(570, 400, 640, "#EF8A3A", "disco duro", 12)}
      <Center top={1220} style={{ ...big(58, "#F3CF6A"), opacity: pop(f, s(1.4)) }}>más espacio en el disco duro</Center>
    </AbsoluteFill>
  );
};
const Archivos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.3 + f * 0.01, 3.6, 2.6, [0, 0.3, 0])} look={[0, 0.3, 0]}>
        <HDD3D scale={0.9} spin={f * 0.5} arm={Math.sin(f / 5)} />
      </World>
      {["📷 fotos", "🎬 videos", "💾 copias"].map((t, i) => (
        <div key={t} style={{ position: "absolute", left: 540, top: 330 + i * 120, translate: "-50% 0", background: "#FFFFFF", borderRadius: 18, padding: "10px 30px", fontFamily: sans, fontWeight: 700, fontSize: 54, color: INK, opacity: pop(f, 6 + i * 10), boxShadow: "0 12px 26px rgba(0,0,0,0.25)" }}>
          {t}
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 7. Difference 5: use both ----------
const UsaLosDos: React.FC = () => (
  <AbsoluteFill>
    <World env="rosa" cam={[0, 1.6, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...KID} anim="wave" />
      <SSD3D position={[-1.0, 1.6, 0.2]} rotation={[0.9, 0.2, 0.2]} scale={0.4} />
      <HDD3D position={[1.05, 1.4, 0.2]} rotation={[1.0, -0.3, 0]} scale={0.35} />
    </World>
    <Tag x={540} y={500} text="la jugada: usa los dos" bg="#FFFFFF" color={INK} size={56} at={2} />
  </AbsoluteFill>
);
const TorreDos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(-0.15 + f * 0.004, 5.0, 1.8, [0, 1.2, 0])} look={[0, 1.2, 0.3]}>
        <Tower />
        <SSD3D position={[0, 1.75, 0.15]} rotation={[Math.PI / 2, 0, 0]} scale={0.45} />
        <HDD3D position={[0, 0.55, 0.15]} rotation={[Math.PI / 2, 0, 0]} scale={0.35} spin={f * 0.5} arm={Math.sin(f / 5)} />
      </World>
      <Tag x={540} y={470} text="SSD: Windows y programas" bg="#22C55E" color="#FFFFFF" size={46} at={s(0.6)} />
      <Tag x={540} y={1260} text="disco duro: archivos grandes" bg="#EF8A3A" color="#FFFFFF" size={46} at={s(2.6)} />
    </AbsoluteFill>
  );
};

// ---------- 8. Gift: which one do you have? ----------
const TaskTipo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <Center top={250} style={{ ...big(70, "#F3CF6A") }}>¿SSD o HDD? Así lo ves:</Center>
      <div style={{ position: "absolute", left: 90, right: 90, top: 380, display: "flex", justifyContent: "center", gap: 18, alignItems: "center", opacity: pop(f, 4) }}>
        {["Ctrl", "Shift", "Esc"].map((k, i) => (
          <React.Fragment key={k}>
            {i ? <div style={{ ...big(60) }}>+</div> : null}
            <div style={{ background: "#FFFFFF", border: `6px solid ${INK}`, borderBottomWidth: 16, borderRadius: 18, padding: "10px 28px", fontFamily: sans, fontWeight: 700, fontSize: 56, color: INK }}>{k}</div>
          </React.Fragment>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 560, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 12, overflow: "hidden", opacity: pop(f, 14) }}>
        <div style={{ background: "#E8EAF0", padding: "16px 24px", fontFamily: sans, fontWeight: 700, fontSize: 38, color: INK }}>Administrador de tareas · Rendimiento</div>
        {[
          { n: "Disco 0 (C:)", t: "SSD", c: "#22C55E", at: 30 },
          { n: "Disco 1 (D:)", t: "HDD", c: "#EF8A3A", at: 44 },
        ].map((d) => (
          <div key={d.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "26px 24px", borderTop: "3px solid #EEE", fontFamily: sans, fontWeight: 700, fontSize: 50, color: INK }}>
            <span>{d.n}</span>
            <span style={{ background: d.c, color: "#FFFFFF", padding: "6px 22px", borderRadius: 12, opacity: pop(f, d.at), outline: f > d.at + 6 ? `5px solid ${INK}` : "none" }}>{d.t}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 1000, fontFamily: mono, fontWeight: 700, fontSize: 40, color: "#FFFFFF", textAlign: "center", opacity: pop(f, 60), ...outline(5) }}>Rendimiento → toca el disco → mira el tipo</div>
      <Center top={1100} style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#C9CED6", opacity: pop(f, 80) }}>Windows 10 y 11 · ejemplo con dos discos</Center>
    </AbsoluteFill>
  );
};

// ---------- 9. Sale ----------
const Regado: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.3, 1.7, 4.4]} look={[0, 1.0, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen="#EF4444" />
        <Toy position={[0.85, 0, 0.35]} rotY={-0.4} {...OWNER} mood="angry" anim="shrug" />
        {Array.from({ length: 7 }, (_, i) => (
          <mesh key={i} position={[-1.2 + i * 0.38, 0.05 + (i % 2) * 0.02, 0.6 + Math.sin(i * 2) * 0.3]} rotation={[-Math.PI / 2, 0, i * 0.7 + f * 0.002]}>
            <planeGeometry args={[0.36, 0.28]} />
            <meshStandardMaterial color={["#F3CF6A", "#E9D8BE", "#9EC5E8"][i % 3]} side={2} />
          </mesh>
        ))}
      </World>
      <Tag x={540} y={500} text="información regada en carpetas" bg="#FFFFFF" color={INK} size={46} at={4} />
    </AbsoluteFill>
  );
};
const EnOrden: React.FC = () => {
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

// ---------- 10. Next video + follow ----------
const ProximoRam: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <Center top={290} style={{ fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>En el próximo video</Center>
      <Center top={380} style={{ ...big(110, "#F3CF6A"), opacity: pop(f, 4) }}>¿cuánta RAM</Center>
      <Center top={500} style={{ ...big(110), opacity: pop(f, 8) }}>necesitas?</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 40 }}>
        {["8", "16", "32"].map((n, i) => (
          <div key={n} style={{ width: 240, height: 240, borderRadius: 30, background: ["#9EC5E8", "#F3CF6A", "#F39BB2"][i], border: `8px solid ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: pop(f, s(1.2) + i * 8) }}>
            <div style={{ ...big(110) }}>{n}</div>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: INK }}>GB</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
const OutroSsd: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.5, 6.0]} look={[0, 1.7, 0]}>
        <Toy position={[-0.8, 0, 0]} {...OWNER} anim="wave" />
        <Toy position={[0.8, 0, 0]} {...KID} anim="jump" phase={4} />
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

export const TanoSsd = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-ssd",
  rate: 1.2,
  listOf: 5,
  giftStep: 7,
  steps: [
    { name: "Gancho", shots: [{ C: VersusStage, w: 2.8 }, { C: MasDeLoQueCrees, w: 1.2 }, { C: CincoDif, w: 1.6 }, { C: TrucoPromesa, w: 2.5 }] },
    { name: "1 Cómo guarda", n: 1, shots: [{ C: HddAbierto, w: 5.6 }, { C: SsdChips, w: 3.6 }] },
    { name: "2 Velocidad", n: 2, shots: [{ C: Sorpresa, w: 1.9 }, { C: Carrera, w: 5.1 }, { C: PrendeRapido, w: 3.7 }] },
    { name: "Seguir", shots: [{ C: FollowSsd, w: 4.5 }] },
    { name: "3 Golpes", n: 3, shots: [{ C: HddGolpe, w: 4.8 }, { C: SsdGolpe, w: 3.5 }] },
    { name: "4 Precio", n: 4, shots: [{ C: MasEspacio, w: 4.1 }, { C: Archivos, w: 3.9 }] },
    { name: "5 Los dos", n: 5, shots: [{ C: UsaLosDos, w: 3.2 }, { C: TorreDos, w: 4.8 }] },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: 1.4 }, { C: TaskTipo, w: 11.8 }] },
    { name: "Venta", shots: [{ C: Regado, w: 2.7 }, { C: EnOrden, w: 3.5 }] },
    { name: "Próximo video", shots: [{ C: ProximoRam, w: 6.3 }, { C: OutroSsd, w: 4.0 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniSsd: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0, 3.4, 6.4]} look={[0, 0.2, 0]} ambient={1.1}>
      <HDD3D position={[-0.95, 0.3, 0.2]} rotation={[0.45, 0.35, 0]} scale={0.55} spin={0.4} arm={0.3} />
      <SSD3D position={[0.95, 0.75, 0]} rotation={[0.8, -0.35, 0.2]} scale={0.55} />
      <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
    </World>
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ ...big(220, "#F3CF6A") }}>SSD</div>
      <div style={{ ...big(90) }}>o disco duro</div>
      <div style={{ ...big(80, "#9EE6B4"), marginTop: 18 }}>¿cuál te conviene?</div>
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
