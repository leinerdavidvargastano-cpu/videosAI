// EdayCopy Digital · "¿Qué tóner comprar? ¿Los genéricos son buenos?" (2026-12-01). Flipped: the
// explosion first (cheap toner can cost you a lot) and the most frequent questions, each one as a
// comment bubble, answered in a chain. Gift: how to buy toner well (checklist for a screenshot).
// Effects: pull-back reveal, digital zoom, comment bubble, doodle circle, sticky text, zoom-through
// (a microscope), before + after, depth scatter, a falling "health" line, stamp, phone mockup.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-toner.json";
import { heavy } from "../estilos/tipo";
import { hand } from "../estilos/papel";
import { Confetti, orbit, Smoke, Sparks, Stage, Toy, V3 } from "../tanosoft/led/kit3d";
import { GiftOpen } from "../tanosoft/serie/apis";
import { Sky, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { BeforeAfter, ChatBubble, CommentBubble, DepthScatter, Label3D, PhoneMockup } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Box3D, Copier3D, Drum3D, INK, Letters, M, OFFICE, outline, OWNER, Rollers3D, Shelf, TECH, Text3D, Toner3D } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });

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
const shotsOf = (i: number, cs: React.FC[], marks: string[], cutIn: number[] = []): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k], ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
// Second (in the shot) at which a word is said, for shots that start on another word.
const wordIn = (i: number, word: string, shotStartWord: string) => {
  const a = WORDS[i].find((w) => bare(w.w) === shotStartWord.toLowerCase())?.start ?? 0;
  const b = WORDS[i].find((w) => w.start >= a && bare(w.w) === word.toLowerCase())?.start ?? a;
  return (b - a) / RATE;
};

// ---------- props ----------
// A cheap toner bag: a soft pouch with a crude hand-written label.
const Bolsa3D: React.FC<{ position: V3; rot?: V3; scale?: number }> = ({ position, rot = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rot} scale={scale}>
    <mesh scale={[1, 1.3, 0.55]}>
      <sphereGeometry args={[0.5, 24, 16]} />
      <M c="#D8D2C4" r={0.9} />
    </mesh>
    <mesh position={[0, 0.66, 0]}>
      <cylinderGeometry args={[0.12, 0.2, 0.15, 12]} />
      <M c="#B8B2A4" />
    </mesh>
    <Label3D text="TÓNER barato" position={[0, 0, 0.32]} bg="#F2C230" color={INK} scale={0.22} />
  </group>
);
// Toner particles under the microscope: `bad` mixes sizes and shapes.
const Particulas: React.FC<{ bad?: boolean; seed: string }> = ({ bad, seed }) => {
  const f = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: 70 }, (_, k) => {
        const r = bad ? 0.06 + random(`${seed}r${k}`) * 0.28 : 0.14;
        const x = (random(`${seed}x${k}`) - 0.5) * 4.4;
        const y = (random(`${seed}y${k}`) - 0.5) * 6;
        const z = (random(`${seed}z${k}`) - 0.5) * 2;
        return (
          <mesh key={k} position={[x, y + Math.sin(f / 20 + k) * 0.05, z]} scale={bad ? [1, 0.6 + random(`${seed}s${k}`) * 0.8, 1] : [1, 1, 1]}>
            {bad && k % 3 === 0 ? <dodecahedronGeometry args={[r]} /> : <sphereGeometry args={[r, 16, 12]} />}
            <M c={bad ? (k % 4 === 0 ? "#5A4A3A" : "#1B1B1F") : "#22252B"} r={bad ? 0.9 : 0.4} />
          </mesh>
        );
      })}
    </group>
  );
};
// Hand-drawn circle that keeps "boiling" (redrawn every 3 frames).
const DoodleCircle: React.FC<{ x: number; y: number; rx: number; ry: number; at?: number; color?: string }> = ({ x, y, rx, ry, at = 0, color = "#E5412D" }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 12], [0, 1], clamp);
  const step = Math.floor(f / 3);
  const j = (k: number) => (random(`dc${step}${k}`) - 0.5) * 10;
  const d = `M ${x - rx + j(1)} ${y + j(2)} C ${x - rx + j(3)} ${y - ry * 1.3 + j(4)}, ${x + rx + j(5)} ${y - ry * 1.3 + j(6)}, ${x + rx + j(7)} ${y + j(8)} C ${x + rx + j(9)} ${y + ry * 1.3 + j(10)}, ${x - rx * 1.1 + j(11)} ${y + ry * 1.2 + j(12)}, ${x - rx + 20 + j(13)} ${y - 10 + j(14)}`;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <path d={d} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    </svg>
  );
};

// ---------- 0. Explosion ----------
const TonerBarato: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cam: V3 = [0.6 + p * 1.4, 1.05 + p * 0.9, 1.3 + p * 4.6];
  return (
    <AbsoluteFill>
      <World env="noche" cam={cam} look={[0.4 - p * 0.4, 1.0, 0.6]} ambient={1.2}>
        <Copier3D position={[-0.4, 0, -0.4]} rotY={-0.2} alert shake={p > 0.6 ? 1 : 0} />
        {p > 0.6 ? <Smoke origin={[-0.4, 1.5, -0.4]} start={40} size={0.12} /> : null}
        <Bolsa3D position={[0.45, 0.95, 0.6]} rot={[0, -0.4, 0.15]} scale={0.6} />
        <Toy position={[1.2, 0, 0.6]} rotY={-0.7} {...OWNER} mood={p > 0.6 ? "shock" : "happy"} anim={p > 0.6 ? "shake" : "idle"} />
        <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <Text3D text="ese tóner barato…" y={360} size={110} color="#FFFFFF" at={2} enter="flip" />
    </AbsoluteFill>
  );
};
const Carisimo: React.FC = () => {
  const f = useCurrentFrame();
  const punch = interpolate(f, [0, 5, 14], [1.35, 1.0, 1.0], clamp);
  return (
    <AbsoluteFill style={{ scale: String(punch) }}>
      <World env="boveda" cam={orbit(0.3 + f * 0.02, 4.8, 1.6, [0, 1, 0])} look={[0, 1.0, 0]} ambient={1.1}>
        <Rollers3D position={[0, 1, 0]} scale={0.8} spin={f * 0.2} rotY={-Math.PI / 2} />
        <Sparks origin={[0, 1.2, 0]} start={0} loop={8} count={18} color="#FF8A1F" seed="ca" speed={0.07} />
        <Smoke origin={[0, 1.3, 0]} start={0} size={0.1} />
      </World>
      <Letters text="¡CARÍSIMO!" y={420} size={170} color="#FF5A1F" at={2} />
      <Center top={560} style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>
        un fusor dañado
      </Center>
    </AbsoluteFill>
  );
};
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const PorQue: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 1.5, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...OFFICE} mood="shock" anim="shrug" />
    </World>
    <CommentBubble text="¿y por qué? 🤔" user="papeleria_belen" y={400} at={2} width={620} />
    <Text3D text="casi nadie sabe" y={640} size={110} color={CMYK.y} at={8} enter="swing" />
  </AbsoluteFill>
);

// ---------- 1. Which one? ----------
const CualLePongo: React.FC = () => (
  <AbsoluteFill>
    <World env="azul" cam={orbit(0.2, 4.6, 1.6, [0, 1.1, 0])} look={[0, 1.1, 0]}>
      <Toy position={[0, 0, 0]} {...OWNER} anim="shrug" />
      {[CMYK.c, CMYK.m, CMYK.y].map((c, k) => (
        <Toner3D key={c} position={[-1.3 + k * 1.3, 2.4 + Math.sin(k * 2) * 0.2, -0.6]} rotation={[0.3, k, 0.2]} scale={0.35} band={c} />
      ))}
    </World>
    <CommentBubble text="¿qué tóner le pongo a mi máquina? 🙏" user="oficina_belen" y={420} at={2} />
  </AbsoluteFill>
);
// The cartridge label with the code circled by hand.
const ElCodigo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 860, padding: "40px 50px", background: "#FFFFFF", borderRadius: 24, boxShadow: "0 30px 60px rgba(0,0,0,0.3)", rotate: `${interpolate(f, [0, 14], [-10, -2], { ...clamp, easing: back })}deg`, fontFamily: sans, color: INK }}>
        <div style={{ fontWeight: 800, fontSize: 46, color: "#6B7280" }}>Cartucho de tóner</div>
        <div style={{ fontWeight: 800, fontSize: 64, marginTop: 10 }}>Modelo de la máquina</div>
        <div style={{ fontWeight: 800, fontSize: 92, marginTop: 30, letterSpacing: 6, fontFamily: heavy }}>CÓDIGO: TN-0000</div>
        <div style={{ height: 22, marginTop: 30, background: "repeating-linear-gradient(90deg, #14141C 0 6px, transparent 6px 12px)" }} />
      </div>
      <DoodleCircle x={540} y={950} rx={420} ry={80} at={10} />
      <Text3D text="el código exacto" y={380} size={120} color="#FFFFFF" at={0} enter="flip" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, textAlign: "center", fontFamily: hand, fontSize: 60, color: "#E5412D", opacity: interpolate(f, [24, 30], [0, 1], clamp) }}>← el de TU modelo</div>
    </AbsoluteFill>
  );
};
const DondeVerlo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0, 1.4, 5.8]} look={[0, 1.0, 0]}>
        <group position={[-0.6, 1.1, 0]} rotation={[0.2, f * 0.03, 0.1]}>
          <Toner3D position={[0, 0, 0]} scale={0.6} band={CMYK.c} />
          <Label3D text="aquí está" position={[0, 0.5, 0]} bg="#E5412D" color="#FFFFFF" scale={0.28} />
        </group>
        <group position={[0.75, 1.0, 0]} rotation={[0.2, -0.4 + Math.sin(f / 20) * 0.2, 0]}>
          <Box3D position={[0, 0, 0]} color="#2F5BEA" size={[0.9, 1.2, 0.18]} />
          <Label3D text="manual" position={[0, 0.85, 0]} bg="#FFFFFF" color={INK} scale={0.26} />
        </group>
      </World>
      <Text3D text="cartucho viejo" y={330} size={100} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="o el manual" y={460} size={100} color={CMYK.c} at={s(1.3)} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 2. Generics ----------
const GenericosMalos: React.FC = () => (
  <AbsoluteFill>
    <World env="rosa" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...OFFICE} mood="sad" anim="shrug" />
    </World>
    <CommentBubble text="¿y los genéricos son malos? 😬" user="colegio_sabaneta" y={420} at={1} />
  </AbsoluteFill>
);
const NoTodos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(f * 0.02, 5.6, 1.6, [0, 1.0, 0])} look={[0, 1.0, 0]}>
        <Toner3D position={[-0.7, 1.0, 0]} rotation={[0.2, f * 0.04, 0]} scale={0.55} band="#22C55E" />
        <Toner3D position={[0.7, 1.0, 0]} rotation={[0.2, -f * 0.04, 0]} scale={0.55} band="#9CA3AF" />
        <Confetti count={16} area={2} top={3} />
      </World>
      <Text3D text="no todos" y={360} size={190} color="#22C55E" side="#0B3A20" at={0} enter="spin" depth={18} />
      <Typed text="hay genéricos buenos" y={540} size={64} at={s(1.0)} />
    </AbsoluteFill>
  );
};
const Typed: React.FC<{ text: string; y: number; size: number; color?: string; at?: number }> = ({ text, y, size, color = "#FFFFFF", at = 0 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - at) * 1.4));
  return <Center top={y} style={{ fontFamily: sans, fontWeight: 800, fontSize: size, color, ...outline(Math.round(size / 12)) }}>{text.slice(0, n)}</Center>;
};
// Zoom-through: we fly into a microscope lens.
const Microscopio: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 50], [1, 6], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#0B0B10" }}>
      <AbsoluteFill style={{ clipPath: `circle(${Math.min(80, 22 * z)}% at 50% 50%)` }}>
        <World env="boveda" cam={[0, 0, interpolate(f, [0, 60], [9, 5], clamp)]} look={[0, 0, 0]} floor={null} ambient={1.4}>
          <Particulas bad seed="mi" />
        </World>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", width: 520 * z, height: 520 * z, borderRadius: "50%", border: `${Math.max(4, 30 - z * 4)}px solid #2A2F3A`, opacity: interpolate(f, [30, 50], [1, 0], clamp) }} />
      <Text3D text="el polvo barato" y={360} size={120} color="#FFFFFF" at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const PolvoBuenoMalo: React.FC = () => (
  <AbsoluteFill>
    <BeforeAfter
      before={
        <AbsoluteFill style={{ background: "#2A1414" }}>
          <Stage cam={[0, 0, 7]} look={[0, 0, 0]} floor={null} ambient={1.4}>
            <group position={[1.1, 0, 0]}>
              <Particulas bad seed="bm" />
            </group>
          </Stage>
          <div style={{ position: "absolute", left: 790, top: 360, translate: "-50% 0", fontFamily: heavy, fontSize: 90, color: "#FF8A7A", ...outline(6) }}>BARATO</div>
          <div style={{ position: "absolute", left: 790, top: 470, translate: "-50% 0", fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>granos de todos los tamaños</div>
        </AbsoluteFill>
      }
      after={
        <AbsoluteFill style={{ background: "#0E2A1E" }}>
          <Stage cam={[0, 0, 7]} look={[0, 0, 0]} floor={null} ambient={1.4}>
            <group position={[-1.1, 0, 0]}>
              <Particulas seed="bg" />
            </group>
          </Stage>
          <div style={{ position: "absolute", left: 290, top: 360, translate: "-50% 0", fontFamily: heavy, fontSize: 90, color: "#7CF5B0", ...outline(6) }}>BUENO</div>
          <div style={{ position: "absolute", left: 290, top: 470, translate: "-50% 0", fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>granos iguales</div>
        </AbsoluteFill>
      }
      labelBefore="se derrite a otra temperatura"
      labelAfter="se pega parejo"
      at={6}
      dur={40}
      to={0.5}
    />
  </AbsoluteFill>
);
const Mancha: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.4 + f * 0.012, 4.6, 1.8, [0, 1.0, 0])} look={[0, 1.0, 0]}>
        <group position={[0, 1.0, 0]}>
          <Rollers3D position={[0, 0, 0]} scale={0.7} spin={f * 0.15} rotY={-Math.PI / 2} feed={((f * 0.02) % 1.4) - 0.2} />
          <Label3D text="fusor sucio" position={[0, 0.75, 0]} bg="#E5412D" color="#FFFFFF" scale={0.3} />
        </group>
        <Smoke origin={[0, 1.2, 0]} start={0} size={0.08} />
      </World>
      <DepthScatter items={["⚫", "▪️"]} count={18} seed="mn" front />
      <Text3D text="manchan" y={330} size={150} color="#FFFFFF" at={0} enter="drop" />
      <Text3D text="y ensucian el fusor" y={480} size={96} color="#FF8A1F" at={s(1.2)} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 3. Refills ----------
const Recargar: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={[0, 1.5, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...OWNER} anim="shrug" />
    </World>
    <CommentBubble text="¿y si lo recargo? 💸" user="copias_robledo" y={400} at={1} width={680} />
  </AbsoluteFill>
);
const EchanPolvo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="boveda" cam={[0.6, 1.8, 4.6]} look={[0, 1.0, 0]} ambient={1.2}>
        <Toner3D position={[0, 0.5, 0]} rotation={[0, Math.PI / 2, 0]} scale={0.7} band="#9CA3AF" />
        <Bolsa3D position={[0.2, 1.7, 0]} rot={[0, 0, -2.2]} scale={0.55} />
        {Array.from({ length: 30 }, (_, k) => (
          <mesh key={k} position={[0.05 + Math.sin(k) * 0.08, 1.3 - ((f * 0.03 + k * 0.05) % 0.8), Math.cos(k) * 0.08]}>
            <sphereGeometry args={[0.025, 6, 6]} />
            <M c="#1B1B1F" />
          </mesh>
        ))}
        <Smoke origin={[0, 0.8, 0]} start={0} size={0.07} count={12} color="#2A2A2A" />
        <Toy position={[-1.2, 0, 0.4]} rotY={0.8} {...TECH} helmet={undefined} anim="serve" />
      </World>
      <Text3D text="solo le echan polvo" y={360} size={110} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const Gastados: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.6 + f * 0.012, 4.4, 1.6, [0, 1.0, 0])} look={[0, 1.0, 0]} ambient={1.2}>
        <group position={[0, 1.0, 0]}>
          <Drum3D position={[0, 0, 0]} scale={0.75} spin={f * 0.1} worn />
          <Label3D text="tambor gastado" position={[0, -0.55, 0]} bg="#E5412D" color="#FFFFFF" scale={0.3} />
          <Label3D text="cuchilla gastada" position={[0, 0.7, 0]} bg="#F2C230" color={INK} scale={0.3} />
        </group>
      </World>
      <Text3D text="el daño se acumula" y={360} size={110} color="#FFFFFF" at={0} enter="flip" />
    </AbsoluteFill>
  );
};
// "Health" of the machine: a monitor line that goes down.
const Salud: React.FC = () => {
  const f = useCurrentFrame();
  const pts = Array.from({ length: 60 }, (_, k) => {
    const x = 80 + k * 15.5;
    const base = 300 - (k / 60) * 200 * interpolate(f, [0, 60], [0.2, 1], clamp);
    const beat = k % 10 === 5 ? -60 * (1 - k / 70) : 0;
    return `${x},${560 + 300 - base + beat}`;
  });
  const shown = Math.floor(interpolate(f, [0, 50], [10, 60], clamp));
  return (
    <AbsoluteFill style={{ background: "#06120C" }}>
      <div style={{ position: "absolute", left: 60, top: 520, width: 960, height: 600, borderRadius: 30, border: "8px solid #1E3A2A", background: "#0A1F14" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polyline points={pts.slice(0, shown).join(" ")} fill="none" stroke="#22E07A" strokeWidth={8} />
      </svg>
      <div style={{ position: "absolute", left: 100, top: 550, fontFamily: sans, fontWeight: 800, fontSize: 44, color: "#22E07A" }}>salud de tu máquina</div>
      <div style={{ position: "absolute", right: 100, top: 550, fontFamily: heavy, fontSize: 70, color: f > 40 ? "#FF5A4A" : "#22E07A" }}>{Math.round(interpolate(f, [0, 60], [100, 18], clamp))}%</div>
      <Text3D text="como una enfermedad" y={300} size={100} color="#FFFFFF" at={0} enter="swing" />
      <Typed text="que no avisa" y={1180} size={70} color="#FF8A7A" at={s(0.8)} />
    </AbsoluteFill>
  );
};
const NoDaMas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.3, 1.8, 5.2]} look={[0, 1.0, 0]} ambient={interpolate(f, [20, 50], [1.1, 0.5], clamp)}>
        <Copier3D position={[0.6, 0, -0.2]} rotY={-0.4} alert jam shake={f < 30 ? 1.5 : 0} />
        <Smoke origin={[0.6, 1.5, -0.2]} start={0} size={0.16} count={16} />
        <Toy position={[-0.9, 0, 0.5]} rotY={0.6} {...OWNER} mood="sad" anim="shrug" />
      </World>
      <Letters text="NO DA MÁS" y={380} size={170} color="#FF5A4A" at={4} />
    </AbsoluteFill>
  );
};

// ---------- 4. Warranty ----------
const Garantia: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 1.5, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...OFFICE} mood="shock" anim="shake" />
    </World>
    <CommentBubble text="¿y pierdo la garantía? 😰" user="emprende_envigado" y={420} at={1} width={760} />
  </AbsoluteFill>
);
const Documento: React.FC<{ stamp?: boolean }> = ({ stamp }) => {
  const f = useCurrentFrame();
  const st = interpolate(f, [8, 14], [2.6, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <div style={{ position: "absolute", left: 540, top: 930, translate: "-50% -50%", width: 820, padding: "50px 56px", background: "#FFFDF6", borderRadius: 18, boxShadow: "0 30px 70px rgba(0,0,0,0.3)", rotate: "-2deg", fontFamily: sans, color: INK }}>
        <div style={{ fontFamily: heavy, fontSize: 96, letterSpacing: 4 }}>GARANTÍA</div>
        {["Usar un genérico: no la anula ✓", "Daño causado por ese tóner:", "________________________"].map((t, k) => (
          <div key={k} style={{ fontWeight: 800, fontSize: 46, marginTop: 26, opacity: k === 0 || stamp ? 1 : 0.4, color: k === 0 ? "#1E9E5A" : INK }}>{t}</div>
        ))}
      </div>
      {stamp && f > 8 ? (
        <div style={{ position: "absolute", left: 560, top: 1080, translate: "-50% -50%", scale: String(st), rotate: "-14deg", border: "12px solid #E5412D", color: "#E5412D", fontFamily: heavy, fontSize: 110, padding: "0 30px", borderRadius: 16, background: "rgba(255,255,255,0.7)" }}>NO CUBRE</div>
      ) : null}
    </AbsoluteFill>
  );
};
const NoLaAnula: React.FC = () => <Documento />;
const NoCubre: React.FC = () => <Documento stamp />;

// ---------- 5. Gift: how to buy well ----------
const GT = { codigo: 0, original: 0, barato: 0, donde: 0 };
const ComoComprar: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    { t: "Busca el código exacto", at: GT.codigo },
    { t: "Original o compatible con garantía", at: GT.original },
    { t: "Desconfía de lo demasiado barato", at: GT.barato },
    { t: "Cómpralo donde conozcan tu máquina", at: GT.donde },
  ];
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Text3D text="para comprar bien" y={260} size={110} color="#FFFFFF" at={0} enter="flip" />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 950, background: "#FFFFFF", borderRadius: 28, padding: "36px 44px", boxShadow: "0 24px 60px rgba(0,0,0,0.3)", rotate: "-1.5deg" }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 56, color: INK, marginBottom: 10 }}>🖨️ Cómo comprar tóner</div>
        {items.map((it, k) => {
          const p = interpolate(f, [s(it.at), s(it.at) + 8], [0, 1], { ...clamp, easing: back });
          return (
            <div key={it.t} style={{ display: "flex", alignItems: "center", gap: 22, padding: "18px 0", borderBottom: k < 3 ? "3px dashed #E5E7EB" : undefined }}>
              <div style={{ width: 66, height: 66, flexShrink: 0, borderRadius: 16, border: "6px solid #22C55E", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, fontWeight: 900, color: "#22C55E", fontFamily: sans }}>
                <span style={{ scale: String(p) }}>✓</span>
              </div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 50, color: INK, lineHeight: 1.1 }}>{it.t}</div>
            </div>
          );
        })}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18 }}>
          <EdayLogo width={90} />
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#374151" }}>{EDAY_CONTACT.slogan}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 880, top: 1250, fontSize: 110, opacity: interpolate(f, [s(GT.donde) + 30, s(GT.donde) + 36], [0, 1], clamp) }}>📸</div>
    </AbsoluteFill>
  );
};

// ---------- 6. Sale ----------
const Tienda: React.FC = () => {
  const f = useCurrentFrame();
  const give = interpolate(f, [20, 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <World env="calle" cam={orbit(0.4 + f * 0.01, 8.2, 2.6, [0, 1.1, 0])} look={[0, 1.0, 0]}>
        <Shelf position={[0, 0, -1.4]} />
        {Array.from({ length: 12 }, (_, k) => (
          <Toner3D key={k} position={[-1.2 + (k % 4) * 0.8, 0.25 + Math.floor(k / 4) * 0.7, -1.4]} rotation={[0, Math.PI / 2, 0]} scale={0.28} band={[CMYK.c, CMYK.m, CMYK.y, "#888888"][k % 4]} />
        ))}
        <Toy position={[-0.7, 0, 0.6]} rotY={0.8} {...TECH} anim="serve" />
        <Toy position={[0.9, 0, 0.6]} rotY={-0.8} {...OWNER} anim={give > 0.95 ? "jump" : "idle"} />
        <Toner3D position={[-0.5 + give * 1.0, 0.95, 0.75]} rotation={[0, Math.PI / 2, 0]} scale={0.3} band="#22C55E" />
      </World>
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%" }}>
        <EdayLogo width={260} />
      </div>
      <Text3D text="te decimos cuál es" y={560} size={100} color="#FFFFFF" at={s(1.6)} enter="flip" />
    </AbsoluteFill>
  );
};
const Chat: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
    <PhoneMockup x={540} y={800} scale={0.76} tilt={-8} header={<><div style={{ width: 70, height: 70, borderRadius: 35, background: "#FFFFFF" }} /><div>EdayCopy Digital</div></>}>
      <ChatBubble text="¿cuál es el tóner de mi Ricoh? 🤔" me at={4} typing />
      <ChatBubble text="¡Mándanos el modelo y te decimos el correcto! 😉" at={s(1.4)} />
    </PhoneMockup>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1340, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
    </div>
  </AbsoluteFill>
);

// Gift check timings (relative to the ComoComprar shot, which starts on "busca").
const GIFT = cutsAt(5, ["busca"]);
GT.codigo = 0.2;
GT.original = wordIn(5, "elige", "busca");
GT.barato = wordIn(5, "desconfía", "busca");
GT.donde = wordIn(5, "cómpralo", "busca");
// Last step: the chat takes the end hold.
const SW = cutsAt(6, ["Escríbenos"]);
const SALE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-toner",
  rate: RATE,
  listOf: 4,
  giftStep: 5,
  music: "music/playful.wav",
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", left: 36, top: 100, pointerEvents: "none" }}>
        <EdayLogo width={120} />
      </div>
    ),
    highlight: CMYK.y,
    captionBox: "rgba(20,20,28,0.8)",
    base: INK,
  },
  cycle: ["whip", "cut", "zoom", "flash", "cut", "slide", "whip", "cut"],
  steps: [
    { name: "Explosión", shots: shotsOf(0, [TonerBarato, Carisimo, PorQue], ["puede", "Y"], [1]) },
    { name: "1 ¿Cuál le pongo?", n: 1, shots: shotsOf(1, [CualLePongo, ElCodigo, DondeVerlo], ["El", "Lo"]) },
    { name: "2 ¿Genéricos?", n: 2, shots: shotsOf(2, [GenericosMalos, NoTodos, Microscopio, PolvoBuenoMalo, Mancha], ["No", "El", "granos", "No"], [3]) },
    { name: "3 ¿Recargar?", n: 3, shots: shotsOf(3, [Recargar, EchanPolvo, Gastados, Salud, NoDaMas], ["Si", "daño", "como", "hasta"]) },
    { name: "4 ¿Garantía?", n: 4, shots: shotsOf(4, [Garantia, NoLaAnula, NoCubre], ["Usar", "pero"], [2]) },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: GIFT[0] }, { C: ComoComprar, w: GIFT[1] + 100 / 30 }] },
    { name: "Venta", shots: [{ C: Tienda, w: SW[0] / RATE }, { C: Chat, w: SALE_S - SW[0] / RATE }] },
  ],
});

// ---------- Sound effects on the words ----------
const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number }[] = [
  { at: 0, file: "golpe", vol: 0.6 },
  { at: wordFrame(0, "carísimo"), file: "chisporroteo", vol: 0.45 },
  { at: wordFrame(0, "carísimo"), file: "golpe", vol: 0.6 },
  { at: wordFrame(0, "y") + 2, file: "burbuja", vol: 0.6 },
  { at: Base.starts[1] + 4, file: "burbuja", vol: 0.6 },
  { at: wordFrame(1, "código"), file: "lapiz", vol: 0.5 },
  { at: Base.starts[2] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(2, "el"), file: "riser", vol: 0.35 },
  { at: wordFrame(2, "granos"), file: "zoom", vol: 0.5 },
  { at: wordFrame(2, "manchan"), file: "chisporroteo", vol: 0.4 },
  { at: Base.starts[3] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(3, "echan"), file: "polvo", vol: 0.5 },
  { at: wordFrame(3, "como"), file: "latido", vol: 0.5 },
  { at: wordFrame(3, "hasta"), file: "golpe", vol: 0.5 },
  { at: Base.starts[4] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(4, "pero") + 10, file: "sello", vol: 0.7 },
  { at: wordFrame(5, "busca"), file: "lapiz", vol: 0.4 },
  { at: wordFrame(5, "tómale"), file: "camara", vol: 0.6 },
  { at: wordFrame(6, "escríbenos") + 4, file: "teclas", vol: 0.4 },
  { at: wordFrame(6, "escríbenos") + s(1.4), file: "whatsapp", vol: 0.7 },
];

export const EdayToner = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={150} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

// ---------- Thumbnail (also frame 0) ----------
export const MiniEdayToner: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0.8, 1.5, 4.2]} look={[0, 1.1, 0]} ambient={1.2}>
      <Copier3D position={[-0.4, 0, -0.4]} rotY={-0.2} alert />
      <Smoke origin={[-0.4, 1.5, -0.4]} start={-60} size={0.12} />
      <Bolsa3D position={[0.55, 1.0, 0.6]} rot={[0, -0.4, 0.15]} scale={0.6} />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.8) 0%, rgba(20,20,28,0.3) 40%, rgba(20,20,28,0) 55%)" }} />
    <Center top={220} style={{ ...big(110) }}>¿Tóner</Center>
    <Center top={340} style={{ ...big(150, CMYK.y) }}>genérico?</Center>
    <Center top={520} style={{ ...big(76, "#FF8A7A") }}>no todos son buenos</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={240} />
    </div>
  </AbsoluteFill>
);
