// TanoSoft · "SQL y MySQL no son lo mismo" — second video of the series style.
// Same structure as the APIs video (hook, gift promise, numbered points, follow, gift, next video)
// but new words, new environments and new visuals: warehouse, spreadsheet, a stage of "speakers",
// a phone full of databases, a detective scene and a sticky-note gift board.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-sql.json";
import { Finger, Phone } from "../frontback/telefono";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { Desk, KID } from "../html/casa";
import { CodeCard } from "../html/web";
import { Confetti, lerp3, orbit, ramp, Sparks, Toy, V3 } from "../led/kit3d";
import { GiftOpen, MindBlown } from "./apis";
import { Archive, GiftBox, Sky, Tag, World } from "./escenarios";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });

const WORKER = { shirt: "#3E7C6B", helmet: "#F3CF6A", hair: "#2A1B12", skin: "#C98B5E" } as const;
const FRIEND = { shirt: "#5B6FA8", hair: "#B07A3A", skin: "#F1C9A5", glasses: true } as const;
const SPEAKERS = [
  { name: "MySQL", who: { shirt: "#2B6CB0", hair: "#151515", skin: "#E7B58C" } },
  { name: "PostgreSQL", who: { shirt: "#3E7C6B", hair: "#5A3A2A", skin: "#C98B5E", glasses: true } },
  { name: "SQLite", who: { shirt: "#E07A3A", hair: "#B07A3A", skin: "#F1C9A5" } },
] as const;

// ---------- 1. Hook ----------
const TwoNames: React.FC = () => {
  const f = useCurrentFrame();
  const s = (at: number) => interpolate(f, [at, at + 6], [2.6, 1], clamp);
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", ...big(250), scale: String(s(0)) }}>SQL</div>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", ...big(130, "#F3CF6A"), opacity: pop(f, 14) }}>y</div>
      <div style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center", ...big(230, T.wine), opacity: f >= 22 ? 1 : 0, scale: String(s(22)) }}>MySQL</div>
    </AbsoluteFill>
  );
};

const NotEqual: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
        <div style={big(150)}>SQL</div>
        <div style={{ ...big(260, "#EF4444"), scale: String(interpolate(f, [2, 8], [3, 1], clamp)), opacity: f >= 2 ? 1 : 0, rotate: `${Math.sin(f) * (f < 14 ? 4 : 0)}deg` }}>≠</div>
      </div>
      <div style={{ position: "absolute", top: 830, left: 0, right: 0, textAlign: "center", ...big(170, T.wine) }}>MySQL</div>
    </AbsoluteFill>
  );
};

const Confused: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(-0.2 + f * 0.006, 4.8, 1.7)} look={[0, 1.1, 0]}>
        <Toy position={[-0.55, 0, 0]} rotY={0.4} {...KID} mood="sad" anim="shrug" />
        <Toy position={[0.6, 0, 0.1]} rotY={-0.4} {...FRIEND} mood="shock" anim="shake" phase={6} />
      </World>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ position: "absolute", left: 300 + i * 150, top: 560 - ((f * 3 + i * 40) % 160), fontSize: 110, ...big(110, i % 2 ? "#F3CF6A" : "#FFFFFF"), opacity: pop(f, 4 + i * 4) }}>
          ?
        </div>
      ))}
    </AbsoluteFill>
  );
};

const FourSteps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      {[1, 2, 3, 4].map((n, i) => {
        const p = pop(f, 4 + i * 7);
        return (
          <div key={n} style={{ position: "absolute", left: 110 + i * 200, top: 1180 - i * 150 - 150 * 0, width: 180, height: 150 + i * 150, background: [T.beige, "#9EC5E8", "#F3CF6A", T.rose][i], border: `8px solid ${INK}`, borderRadius: 18, transformOrigin: "50% 100%", scale: `1 ${p}`, opacity: p, display: "flex", justifyContent: "center", paddingTop: 16, boxSizing: "border-box" }}>
            <div style={big(110)}>{n}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 110, top: 400, ...big(120, "#FFFFFF"), opacity: pop(f, 30) }}>4 pasos</div>
    </AbsoluteFill>
  );
};

const GiftWiggle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.8, 4.4]} look={[0, 0.9, 0]}>
        <GiftBox wiggle open={f > 30 ? 0.15 + Math.sin(f / 3) * 0.05 : 0} scale={1.15} />
        <Sparks origin={[0, 1.4, 0]} loop={14} count={14} color="#FFFFFF" seed="gw" speed={0.05} />
      </World>
      <Tag x={540} y={560} text="Al final" at={6} bg={INK} color="#F3CF6A" size={56} />
    </AbsoluteFill>
  );
};

// A magnifying glass held by the detective (also used in the gift).
const Lupa: React.FC = () => (
  <group rotation={[1.0, 0, 0]}>
    <mesh position={[0, 0.12, 0]}>
      <cylinderGeometry args={[0.025, 0.025, 0.25, 8]} />
      <meshStandardMaterial color="#5A3A2A" />
    </mesh>
    <mesh position={[0, 0.34, 0]}>
      <torusGeometry args={[0.12, 0.025, 10, 24]} />
      <meshStandardMaterial color="#E2B33C" metalness={0.7} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.34, 0]}>
      <circleGeometry args={[0.11, 24]} />
      <meshBasicMaterial color="#BFE6FF" transparent opacity={0.5} side={2} />
    </mesh>
  </group>
);

const Detective: React.FC<{ tease?: boolean }> = ({ tease }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.3 - f * 0.008, 4.8, 2.2)} look={[0, 0.8, 0]}>
        {/* yellow police tape */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 1.4, 0.5, -0.6]}>
            <cylinderGeometry args={[0.05, 0.05, 1.0, 8]} />
            <meshStandardMaterial color="#3A3A40" />
          </mesh>
        ))}
        <mesh position={[0, 0.9, -0.6]}>
          <boxGeometry args={[2.8, 0.12, 0.01]} />
          <meshBasicMaterial color="#F3CF6A" />
        </mesh>
        {/* footprints */}
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} rotation-x={-Math.PI / 2} position={[-0.9 + i * 0.32, 0.01, 0.6 + (i % 2) * 0.16]} scale={[1, 1.6, 1]}>
            <circleGeometry args={[0.06, 12]} />
            <meshBasicMaterial color="#9EE6FF" />
          </mesh>
        ))}
        <Toy position={[0.2, 0, 0.1]} rotY={-0.4} {...KID} helmet="#5A3A2A" anim="point" tool={<Lupa />} />
        <pointLight position={[0.5, 2.2, 1.2]} color="#FFE08A" intensity={10} distance={6} decay={1.3} />
      </World>
      {tease ? null : <Tag x={540} y={560} text="Un juego para aprender SQL" at={6} bg="#F3CF6A" color={INK} size={46} />}
    </AbsoluteFill>
  );
};

// ---------- 2. The warehouse ----------
const Warehouse: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 62);
  return (
    <AbsoluteFill>
      <World env="archivo" cam={lerp3([0, 2.3, 5.2], [0, 2.0, 3.6], t)} look={[0, 1.4, -6]}>
        <Archive rows={7} />
        <Toy position={[0, 0, interpolate(f, [0, 62], [-0.6, -2.4], clamp)]} rotY={Math.PI} {...WORKER} anim="walk" />
        <pointLight position={[0, 2.8, -1]} color="#FFE2A8" intensity={6} distance={8} />
      </World>
      <Tag x={540} y={560} text="Base de datos" at={4} bg={INK} color="#9EE6FF" size={56} />
    </AbsoluteFill>
  );
};

const BoxesIn: React.FC = () => {
  const f = useCurrentFrame();
  const labels = [
    { t: "Usuarios", at: 50, c: "#9EC5E8" },
    { t: "Pedidos", at: 68, c: "#F3CF6A" },
    { t: "Mensajes", at: 86, c: T.rose },
  ];
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.2, 1.9, 5.4]} look={[0, 1.1, 0]}>
        <mesh position={[0, 1.4, -0.9]}>
          <boxGeometry args={[3.6, 2.8, 0.1]} />
          <meshStandardMaterial color="#6B4A52" />
        </mesh>
        {[0.35, 1.05, 1.75].map((y) => (
          <mesh key={y} position={[0, y, -0.6]}>
            <boxGeometry args={[3.2, 0.06, 0.6]} />
            <meshStandardMaterial color="#C9A27A" />
          </mesh>
        ))}
        {labels.map((l, i) => {
          const p = ramp(f, l.at - 20, l.at);
          const pos: V3 = lerp3([1.6, 0.9, 1.0], [-0.9 + i * 0.9, 1.28, -0.6], p);
          return (
            <mesh key={l.t} position={pos}>
              <boxGeometry args={[0.6, 0.4, 0.45]} />
              <meshStandardMaterial color={l.c} roughness={0.9} />
            </mesh>
          );
        })}
        <Toy position={[1.35, 0, 0.9]} rotY={-1.2} {...WORKER} anim="carry" />
      </World>
      {labels.map((l, i) => (
        <Tag key={l.t} x={300 + i * 240} y={760} text={l.t} at={l.at} bg="#FFFFFF" size={40} />
      ))}
    </AbsoluteFill>
  );
};

const ROWS = [
  ["Laura", "Medellín", "28"],
  ["Andrés", "Cali", "34"],
  ["Sofía", "Medellín", "22"],
  ["Camilo", "Bogotá", "41"],
  ["Valentina", "Medellín", "30"],
];
const Sheet: React.FC<{ rowsAt?: number; colsAt?: number; only?: boolean; title?: string }> = ({ rowsAt, colsAt, only, title = "clientes" }) => {
  const f = useCurrentFrame();
  const rowGlow = rowsAt !== undefined && f >= rowsAt && f < rowsAt + 18;
  const colGlow = colsAt !== undefined && f >= colsAt;
  const rows = only ? ROWS.filter((r) => r[1] === "Medellín") : ROWS;
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: 520, background: "#FFFFFF", borderRadius: 20, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.35)", fontFamily: sans }}>
      <div style={{ background: "#3E7C6B", color: "#FFFFFF", fontWeight: 700, fontSize: 40, padding: "18px 30px", fontFamily: mono }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1.3fr 0.7fr" }}>
        {["nombre", "ciudad", "edad"].map((h, c) => (
          <div key={h} style={{ padding: "18px 26px", fontWeight: 700, fontSize: 36, background: colGlow && c === 1 ? "#F3CF6A" : "#E8F2EE", color: INK, borderRight: "2px solid #D5E3DD" }}>
            {h}
          </div>
        ))}
        {rows.flatMap((r, i) =>
          r.map((cell, c) => (
            <div
              key={`${i}${c}`}
              style={{
                padding: "18px 26px",
                fontSize: 36,
                color: INK,
                borderTop: "2px solid #E2ECE8",
                borderRight: "2px solid #E2ECE8",
                background: rowGlow && i === 1 ? "#FBD9E2" : colGlow && c === 1 ? "#FFF3C4" : only ? "#E6F7EC" : "#FFFFFF",
                opacity: pop(f, (only ? 2 : 4) + i * 4),
                translate: only ? `${(1 - pop(f, 2 + i * 4)) * 200}px 0px` : undefined,
              }}
            >
              {cell}
            </div>
          )),
        )}
      </div>
    </div>
  );
};
const SpreadSheet: React.FC = () => (
  <AbsoluteFill>
    <Sky env="menta" />
    <Sheet rowsAt={57} colsAt={72} />
  </AbsoluteFill>
);

// ---------- 3. SQL is a language ----------
const Bubble: React.FC<{ x: number; y: number; text: string; at: number; size?: number; color?: string }> = ({ x, y, text, at, size = 56, color = INK }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -100%", opacity: p, scale: String(0.5 + 0.5 * p), transformOrigin: "30% 100%" }}>
      <div style={{ background: "#FFFFFF", color, fontFamily: mono, fontWeight: 700, fontSize: size, padding: "16px 30px", borderRadius: 30, border: `6px solid ${INK}`, whiteSpace: "nowrap" }}>{text}</div>
      <div style={{ width: 0, height: 0, marginLeft: 40, borderLeft: "18px solid transparent", borderRight: "18px solid transparent", borderTop: `26px solid ${INK}` }} />
    </div>
  );
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.2, 1.9, 5.2]} look={[0, 1.1, 0]}>
        <mesh position={[0.55, 0.5, 0]}>
          <boxGeometry args={[1.4, 1.0, 0.6]} />
          <meshStandardMaterial color="#B07A4A" />
        </mesh>
        <Toy position={[0.55, 0, -0.6]} {...WORKER} anim="idle" />
        <Toy position={[-0.8, 0, 0.6]} rotY={0.9} {...KID} anim={f > 8 ? "point" : "idle"} />
      </World>
      <Bubble x={330} y={640} text="SQL" at={10} size={80} color={T.wine} />
    </AbsoluteFill>
  );
};

const AskShelves: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="archivo" cam={orbit(0.4 - f * 0.008, 5.6, 2.0, [0, 0, -1.0])} look={[0, 1.3, -2.6]}>
        <Archive rows={4} />
        <Toy position={[0, 0, -2.6]} rotY={Math.PI - 0.8} {...WORKER} anim="point" />
        <pointLight position={[0, 2.6, -0.5]} color="#FFE2A8" intensity={6} distance={8} />
      </World>
      <Bubble x={420} y={620} text="¿clientes de Medellín?" at={4} size={44} />
    </AbsoluteFill>
  );
};

const SqlCode: React.FC = () => (
  <AbsoluteFill>
    <Sky env="lila" />
    <CodeCard top={560} w={980} lines={["-- selecciona los clientes", "SELECT * FROM clientes", "-- que vivan en Medellín", "WHERE ciudad = 'Medellín';"]} start={2} speed={2.6} size={44} file="consulta.sql" />
  </AbsoluteFill>
);

const SqlResult: React.FC = () => (
  <AbsoluteFill>
    <Sky env="menta" />
    <Sheet only title="resultado: 3 filas" />
  </AbsoluteFill>
);

// ---------- 4. MySQL is a program that speaks SQL ----------
const ProgramMySQL: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 1.6, 4.4]} look={[0, 1.1, 0]}>
        <Toy position={[0, 0, 0]} {...SPEAKERS[0].who} anim={f > 30 ? "wave" : "idle"} />
      </World>
      <Tag x={540} y={1260} text="MySQL" at={2} bg="#2B6CB0" color="#FFFFFF" size={60} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center" }}>
        <div style={{ ...big(90, "#EF4444"), border: "10px solid #EF4444", borderRadius: 22, padding: "6px 26px", background: "rgba(27,18,32,0.9)", rotate: "-6deg", opacity: f >= 26 ? 1 : 0, scale: String(interpolate(f, [26, 32], [2.4, 1], clamp)), WebkitTextStroke: "0px" }}>
          NO es un idioma
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ProgramWindow: React.FC = () => {
  const f = useCurrentFrame();
  const lines = ["mysql> SELECT 'hola';", "+------+", "| hola |", "+------+"];
  return (
    <AbsoluteFill>
      <Sky env="boveda" />
      <div style={{ position: "absolute", left: 90, right: 90, top: 520, borderRadius: 24, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.5)", background: "#0E0A14" }}>
        <div style={{ background: "#2B6CB0", color: "#FFFFFF", fontFamily: sans, fontWeight: 700, fontSize: 36, padding: "16px 28px" }}>Programa: MySQL</div>
        <div style={{ padding: "26px 30px", fontFamily: mono, fontSize: 44, color: "#A8D8A0", lineHeight: 1.5 }}>
          {lines.map((l, i) => (
            <div key={i} style={{ opacity: i === 0 ? 1 : pop(f, 40 + i * 4), whiteSpace: "pre" }}>
              {i === 0 ? l.slice(0, Math.max(0, Math.floor((f - 4) * 0.9))) : l}
            </div>
          ))}
        </div>
      </div>
      <Bubble x={300} y={480} text="habla SQL" at={20} size={48} color="#2B6CB0" />
    </AbsoluteFill>
  );
};

const Speakers: React.FC<{ tags?: boolean }> = ({ tags }) => {
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.9, 6.4]} look={[0, 1.1, 0]}>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[3.6, 0.3, 1.2]} />
          <meshStandardMaterial color={T.beige} />
        </mesh>
        {SPEAKERS.map((s, i) => (
          <Toy key={s.name} position={[-1.15 + i * 1.15, 0.3, 0]} {...s.who} anim={tags ? "jump" : "wave"} phase={i * 6} scale={0.9} />
        ))}
      </World>
      {SPEAKERS.map((s, i) =>
        tags ? (
          <Tag key={s.name} x={250 + i * 290} y={1270} text={s.name} at={2 + i * 8} bg={s.who.shirt} color="#FFFFFF" size={40} />
        ) : (
          <Bubble key={s.name} x={250 + i * 290} y={700 - (i % 2) * 70} text="¡Hola!" at={4 + i * 8} size={44} />
        ),
      )}
    </AbsoluteFill>
  );
};
const SpeakersHola: React.FC = () => <Speakers />;
const SpeakersNames: React.FC = () => <Speakers tags />;

const Accents: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    { n: "MySQL", code: "id INT AUTO_INCREMENT", c: "#2B6CB0" },
    { n: "PostgreSQL", code: "id SERIAL", c: "#3E7C6B" },
    { n: "SQLite", code: "id INTEGER PRIMARY KEY", c: "#E07A3A" },
  ];
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center", ...big(96) }}>mismo idioma,</div>
      <div style={{ position: "absolute", top: 490, left: 0, right: 0, textAlign: "center", ...big(96, "#F3CF6A") }}>otro acento</div>
      {rows.map((r, i) => (
        <div key={r.n} style={{ position: "absolute", left: 70, right: 70, top: 680 + i * 220, opacity: pop(f, 6 + i * 10), translate: `${(1 - pop(f, 6 + i * 10)) * (i % 2 ? 300 : -300)}px 0px` }}>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#FFFFFF", background: r.c, display: "inline-block", padding: "8px 22px", borderRadius: "14px 14px 0 0" }}>{r.n}</div>
          <div style={{ background: "#1A1420", color: "#F3EADC", fontFamily: mono, fontSize: 42, padding: "22px 26px", borderRadius: "0 18px 18px 18px" }}>{r.code}</div>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const StepAhead: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={[1.2, 2.3, 7.0]} look={[0.2, 1.3, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[-1.2 + i * 0.8, 0.25 + i * 0.25, 0]}>
            <boxGeometry args={[0.8, 0.5 + i * 0.5, 1.2]} />
            <meshStandardMaterial color={[T.beige, "#9EC5E8", "#F3CF6A", T.rose][i]} />
          </mesh>
        ))}
        <Toy position={[interpolate(f, [0, 30], [0.4, 1.2], clamp), interpolate(f, [0, 30], [1.5, 2.0], clamp), 0]} rotY={1.2} {...KID} anim={f > 30 ? "jump" : "walk"} scale={0.8} />
        <Toy position={[-1.2, 0.5, 0.1]} rotY={0.8} {...FRIEND} anim="idle" scale={0.8} />
      </World>
      <Tag x={700} y={520} text="Un paso adelante" at={8} bg={INK} color="#F3CF6A" size={48} />
    </AbsoluteFill>
  );
};

const FollowBig: React.FC = () => {
  const f = useCurrentFrame();
  const tap = 26;
  const done = f >= tap + 3;
  const press = interpolate(f, [tap, tap + 3, tap + 9], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <TanoMark size={260} />
      </div>
      <div style={{ position: "absolute", top: 780, left: 0, right: 0, textAlign: "center", ...big(110) }}>TanoSoft</div>
      <div style={{ position: "absolute", top: 940, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "30px 140px", borderRadius: 26, fontFamily: sans, fontWeight: 700, fontSize: 64, background: done ? "#FFFFFF" : T.wine, color: done ? INK : "#FFFFFF", border: `6px solid ${INK}`, scale: String(1 - press * 0.07) }}>
          {done ? "Siguiendo ✓" : "Seguir"}
        </div>
      </div>
      <Finger x={560} y={1010} at={tap} />
      {done
        ? Array.from({ length: 12 }, (_, i) => {
            const t = (f - tap) / 30;
            const a = (i / 12) * Math.PI * 2;
            return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * 380 * t - 30, top: 1000 + Math.sin(a) * 380 * t - 30, fontSize: 60, opacity: Math.max(0, 1 - t) }}>{i % 2 ? "💛" : "⭐"}</div>;
          })
        : null}
    </AbsoluteFill>
  );
};

// ---------- 4th point: your phone is full of databases ----------
const MindBlownArena: React.FC = () => <MindBlown env="arena" />;

const DbScreen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, background: "#16121A" }}>
      {Array.from({ length: 8 }, (_, i) => {
        const p = pop(f, 6 + i * 4);
        return (
          <svg key={i} width={150} height={170} viewBox="0 0 150 170" style={{ position: "absolute", left: 40 + (i % 2) * 210 + (i % 4 > 1 ? 30 : 0), top: 60 + Math.floor(i / 2) * 205, opacity: p, scale: String(0.4 + 0.6 * p) }}>
            {[2, 1, 0].map((k) => (
              <g key={k} transform={`translate(0 ${k * 45})`}>
                <path d="M10,30 v35 a65,18 0 0 0 130,0 v-35" fill={[T.wine, "#2B6CB0", "#3E7C6B", "#E07A3A"][i % 4]} />
                <ellipse cx={75} cy={30} rx={65} ry={18} fill={k === 0 ? "#F3EADC" : [T.wine, "#2B6CB0", "#3E7C6B", "#E07A3A"][i % 4]} stroke="#16121A" strokeWidth={4} />
              </g>
            ))}
          </svg>
        );
      })}
    </div>
  );
};
const PhoneFull: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <Phone top={400} turn={interpolate(f, [4, 18], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 })} tilt={Math.sin(f / 10) * 5} front={<ChatScreen still />} back={<DbScreen />} />
    </AbsoluteFill>
  );
};

const MSGS = [
  { me: false, t: "¿Vamos a cine hoy?" },
  { me: true, t: "¡Sí! ¿A las 7?" },
  { me: false, t: "Listo, nos vemos 👍" },
  { me: true, t: "Llevo las crispetas 🍿" },
];
const ChatScreen: React.FC<{ still?: boolean; flyAt?: number }> = ({ still, flyAt }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, background: "#EFE7DE", fontFamily: sans }}>
      <div style={{ background: "#3E7C6B", color: "#FFFFFF", padding: "70px 30px 22px", fontSize: 40, fontWeight: 700 }}>Laura</div>
      {MSGS.map((m, i) => {
        const p = still ? 1 : pop(f, 4 + i * 8);
        const fly = flyAt === undefined ? 0 : ramp(f, flyAt + i * 3, flyAt + i * 3 + 12);
        return (
          <div key={i} style={{ display: "flex", justifyContent: m.me ? "flex-end" : "flex-start", padding: "16px 24px 0", opacity: p * (1 - fly), translate: `${(m.me ? 1 : -1) * 0}px ${fly * 520}px`, scale: String(1 - fly * 0.7) }}>
            <div style={{ background: m.me ? "#D9F2C9" : "#FFFFFF", borderRadius: 22, padding: "16px 24px", fontSize: 34, color: INK, maxWidth: 330, boxShadow: "0 2px 4px rgba(0,0,0,0.12)" }}>{m.t}</div>
          </div>
        );
      })}
      {flyAt !== undefined ? (
        <svg width={220} height={240} viewBox="0 0 150 170" style={{ position: "absolute", left: 109, bottom: 60, scale: String(1 + Math.max(0, Math.sin((f - flyAt) / 3)) * 0.05 * (f > flyAt ? 1 : 0)) }}>
          {[2, 1, 0].map((k) => (
            <g key={k} transform={`translate(0 ${k * 45})`}>
              <path d="M10,30 v35 a65,18 0 0 0 130,0 v-35" fill="#3E7C6B" />
              <ellipse cx={75} cy={30} rx={65} ry={18} fill={k === 0 ? "#F3EADC" : "#3E7C6B"} stroke="#16121A" strokeWidth={4} />
            </g>
          ))}
        </svg>
      ) : null}
    </div>
  );
};
const ChatPhone: React.FC = () => (
  <AbsoluteFill>
    <Sky env="menta" />
    <Phone top={400} tilt={-6} front={<ChatScreen />} />
  </AbsoluteFill>
);
const ChatsToDb: React.FC = () => (
  <AbsoluteFill>
    <Sky env="lila" />
    <Phone top={400} tilt={5} front={<ChatScreen still flyAt={6} />} />
    <Tag x={540} y={400} text="SQLite" at={20} bg="#3E7C6B" color="#FFFFFF" size={52} />
  </AbsoluteFill>
);
const DbFile: React.FC = () => (
  <AbsoluteFill>
    <Sky env="boveda" />
    <CodeCard top={560} w={980} lines={["SELECT texto FROM mensajes;", "", "'¿Vamos a cine hoy?'", "'¡Sí! ¿A las 7?'"]} start={0} speed={3.4} size={42} file="msgstore.db  (en tu celular)" />
  </AbsoluteFill>
);

// ---------- The gift: sticky notes on a cork board ----------
const NOTES = [
  { t: "SQL Murder Mystery", u: "mystery.knightlab.com", d: "Resuelve un crimen con SQL (en inglés)", c: "#F3CF6A", r: -4 },
  { t: "SQLBolt", u: "sqlbolt.com", d: "Lecciones cortas con ejercicios (en inglés)", c: "#9EC5E8", r: 3 },
  { t: "DB Fiddle", u: "db-fiddle.com", d: "MySQL y PostgreSQL en el navegador", c: "#F39BB2", r: 2 },
  { t: "SQLite Online", u: "sqliteonline.com", d: "Practica SQLite sin instalar nada", c: "#B4E2CC", r: -3 },
];
const GiftBoard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "#B5865A", backgroundImage: "radial-gradient(rgba(0,0,0,0.12) 2px, transparent 2px)", backgroundSize: "26px 26px" }} />
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", ...big(92) }}>Para practicar SQL</div>
      <div style={{ position: "absolute", top: 405, left: 0, right: 0, textAlign: "center", ...big(64, "#F3CF6A") }}>gratis y sin instalar</div>
      {NOTES.map((n, i) => {
        const p = pop(f, 6 + i * 7);
        return (
          <div
            key={n.t}
            style={{
              position: "absolute",
              left: 70 + (i % 2) * 480,
              top: 540 + Math.floor(i / 2) * 430,
              width: 440,
              height: 390,
              background: n.c,
              rotate: `${n.r}deg`,
              boxShadow: "0 18px 30px rgba(0,0,0,0.35)",
              padding: "46px 30px 0",
              boxSizing: "border-box",
              fontFamily: sans,
              opacity: p,
              scale: String(0.6 + 0.4 * p),
            }}
          >
            <div style={{ position: "absolute", top: 14, left: 200, width: 34, height: 34, borderRadius: 17, background: "#EF4444", boxShadow: "0 4px 6px rgba(0,0,0,0.4)" }} />
            <div style={{ fontSize: 44, fontWeight: 700, color: INK, lineHeight: 1.1 }}>{n.t}</div>
            <div style={{ fontSize: 30, fontFamily: mono, color: "#1E4478", fontWeight: 700, marginTop: 14, wordBreak: "break-all" }}>{n.u}</div>
            <div style={{ fontSize: 30, color: "#3A2A30", marginTop: 14, lineHeight: 1.25 }}>{n.d}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Next video ----------
const Millon: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0, 1.6, 4.2]} look={[0, 1.2, 0]}>
        <Toy {...KID} anim="shrug" />
        <Desk position={[0, 0, -1.4]} screen="#F3CF6A" />
      </World>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 160 + i * 140, top: 520 - ((f * 2.5 + i * 37) % 150), ...big(90, i % 2 ? "#F3CF6A" : "#FFFFFF"), opacity: pop(f, 2 + i * 3) }}>
          ?
        </div>
      ))}
    </AbsoluteFill>
  );
};

const Versus: React.FC = () => {
  const f = useCurrentFrame();
  const slide = (from: number, at: number) => interpolate(f, [at, at + 10], [from, 0], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: "linear-gradient(180deg, #3E7C6B 0%, #8FD3B4 100%)", translate: `${slide(-540, 0)}px 0px` }} />
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: "linear-gradient(180deg, #E8B020 0%, #F7E3A6 100%)", translate: `${slide(540, 0)}px 0px` }} />
      <div style={{ position: "absolute", left: 0, width: 540, top: 600, textAlign: "center", opacity: pop(f, 8) }}>
        <div style={{ fontSize: 200 }}>🐍</div>
        <div style={big(96)}>Python</div>
      </div>
      <div style={{ position: "absolute", left: 540, width: 540, top: 600, textAlign: "center", opacity: pop(f, 12) }}>
        <div style={{ fontSize: 200 }}>⚡</div>
        <div style={big(84)}>JavaScript</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", ...big(80, "#FFFFFF"), opacity: pop(f, 4) }}>Próximo video</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1060, textAlign: "center", ...big(170, "#EF4444"), scale: String(interpolate(f, [16, 22], [3, 1], clamp)), opacity: f >= 16 ? 1 : 0 }}>VS</div>
    </AbsoluteFill>
  );
};

const BellEnd: React.FC = () => {
  const f = useCurrentFrame();
  const tap = 40;
  const done = f >= tap + 3;
  const press = interpolate(f, [tap, tap + 3, tap + 9], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 1.4, 6.2]} look={[0, 1.6, 0]}>
        <Toy position={[0, 0, 0]} {...KID} anim={done ? "jump" : "wave"} />
        {done ? <Confetti count={30} area={2} top={3.5} /> : null}
      </World>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontSize: 150, rotate: `${Math.sin(f / 2) * (f > tap ? 18 : 6)}deg` }}>🔔</div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <TanoMark size={96} />
        <div style={big(80)}>TanoSoft</div>
      </div>
      <div style={{ position: "absolute", top: 660, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "22px 110px", borderRadius: 22, fontFamily: sans, fontWeight: 700, fontSize: 54, background: done ? "#FFFFFF" : "#2B6CB0", color: done ? INK : "#FFFFFF", border: `5px solid ${INK}`, scale: String(1 - press * 0.07) }}>
          {done ? "Siguiendo ✓" : "Seguir"}
        </div>
      </div>
      <Finger x={560} y={720} at={tap} />
    </AbsoluteFill>
  );
};

const DetectiveTease: React.FC = () => <Detective tease />;

export const TanoSql = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-sql",
  rate: 1.2,
  listOf: 4,
  giftStep: 6,
  steps: [
    { name: "Gancho", shots: [{ C: TwoNames, w: 77 }, { C: NotEqual, w: 36 }, { C: Confused, w: 66 }, { C: FourSteps, w: 57 }, { C: GiftWiggle, w: 56 }, { C: DetectiveTease, w: 60 }] },
    { name: "1 Bodega", n: 1, shots: [{ C: Warehouse, w: 62 }, { C: BoxesIn, w: 111 }, { C: SpreadSheet, w: 93 }] },
    { name: "2 Idioma", n: 2, shots: [{ C: Counter, w: 62 }, { C: AskShelves, w: 69 }, { C: SqlCode, w: 78 }, { C: SqlResult, w: 43 }] },
    { name: "3 Programa", n: 3, shots: [{ C: ProgramMySQL, w: 80 }, { C: ProgramWindow, w: 81 }, { C: SpeakersHola, w: 78 }, { C: SpeakersNames, w: 60 }, { C: Accents, w: 63 }] },
    { name: "Seguir", shots: [{ C: StepAhead, w: 70 }, { C: FollowBig, w: 82 }] },
    { name: "4 Celular", n: 4, shots: [{ C: MindBlownArena, w: 71 }, { C: PhoneFull, w: 78 }, { C: ChatPhone, w: 60 }, { C: ChatsToDb, w: 50 }, { C: DbFile, w: 49 }] },
    { name: "Regalo", hold: 75, shots: [{ C: Detective, w: 70 }, { C: GiftOpen, w: 70 }, { C: GiftBoard, w: 199 }] },
    { name: "Próximo video", shots: [{ C: Millon, w: 60 }, { C: Versus, w: 80 }, { C: BellEnd, w: 164 }] },
  ],
});
