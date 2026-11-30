// EdayCopy Digital · "5 errores que dañan tu fotocopiadora" — STYLE A (juguetes 3D) with 3D and 2D
// animated type, 2026-11-30. Five mistakes; the surprise is the FIFTH and last (pulling a jammed sheet
// out with scissors or a knife can scratch the drum). Gift: a checklist. Sale: repair and maintenance.
// Reuses the 3D props, people and type of insumos.tsx. Every shot is cut on a word of the voice.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-errores-copiadora.json";
import { heavy } from "../estilos/tipo";
import { Confetti, lerp3, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../tanosoft/led/kit3d";
import { GiftOpen, MindBlown } from "../tanosoft/serie/apis";
import { Sky, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Box3D, Center, Copier3D, Drum3D, Escribenos, INK, Letters, M, OFFICE, outline, OWNER, pop, Sheet, Shelf, TECH, Text3D, Typed } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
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
const shotsOf = (i: number, cs: React.FC[], marks: string[]): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k] }));
};
// Second (0-based scene time) at which a word is spoken, relative to the start of a shot.
const wordAt = (i: number, word: string, from = 0) => (WORDS[i].find((x) => x.start >= from && bare(x.w) === word)?.start ?? from) - from;

// ---------- new 3D props ----------
const Staple3D: React.FC<{ position: V3; rot?: V3; scale?: number }> = ({ position, rot = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rot} scale={scale}>
    <mesh>
      <boxGeometry args={[0.5, 0.04, 0.04]} />
      <M c="#C9CED6" m={0.8} r={0.25} />
    </mesh>
    {[-0.24, 0.24].map((x) => (
      <mesh key={x} position={[x, -0.1, 0]}>
        <boxGeometry args={[0.04, 0.22, 0.04]} />
        <M c="#C9CED6" m={0.8} r={0.25} />
      </mesh>
    ))}
  </group>
);
const Clip3D: React.FC<{ position: V3; rot?: V3; scale?: number; color?: string }> = ({ position, rot = [0, 0, 0], scale = 1, color = "#C9CED6" }) => (
  <group position={position} rotation={rot} scale={scale}>
    {[0.22, 0.15].map((r, k) => (
      <mesh key={r} position={[k * 0.05, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[r, 0.025, 8, 24, Math.PI * 1.6]} />
        <M c={color} m={0.7} r={0.3} />
      </mesh>
    ))}
  </group>
);
const Resma3D: React.FC<{ position: V3; wet?: boolean; rot?: number }> = ({ position, wet, rot = 0 }) => (
  <group position={position} rotation={[0, rot, 0]}>
    <mesh>
      <boxGeometry args={[0.9, 0.3, 0.65]} />
      <M c={wet ? "#D8E4EC" : "#FAFAF7"} r={0.9} />
    </mesh>
    <mesh position={[0, 0, 0.326]}>
      <boxGeometry args={[0.9, 0.12, 0.005]} />
      <M c={CMYK.c} />
    </mesh>
  </group>
);
const Spray3D: React.FC<{ position: V3; rot?: V3; scale?: number }> = ({ position, rot = [0, 0, 0], scale = 1 }) => (
  <group position={position} rotation={rot} scale={scale}>
    <mesh position={[0, 0.3, 0]}>
      <cylinderGeometry args={[0.17, 0.2, 0.6, 24]} />
      <M c="#4FB3E8" r={0.2} />
    </mesh>
    <mesh position={[0, 0.66, 0]}>
      <boxGeometry args={[0.16, 0.14, 0.16]} />
      <M c="#F4F4F4" />
    </mesh>
    <mesh position={[0, 0.7, 0.14]}>
      <boxGeometry args={[0.08, 0.06, 0.2]} />
      <M c="#F4F4F4" />
    </mesh>
    <mesh position={[0, 0.58, 0.1]} rotation={[0.5, 0, 0]}>
      <boxGeometry args={[0.04, 0.16, 0.04]} />
      <M c="#E5412D" />
    </mesh>
  </group>
);
const Scissors3D: React.FC<{ position: V3; rot?: V3; scale?: number; open?: number }> = ({ position, rot = [0, 0, 0], scale = 1, open = 0.3 }) => (
  <group position={position} rotation={rot} scale={scale}>
    {[-1, 1].map((sd) => (
      <group key={sd} rotation={[0, 0, sd * open]}>
        <mesh position={[0.45, 0, sd * 0.01]}>
          <boxGeometry args={[0.8, 0.07, 0.02]} />
          <M c="#D5DAE1" m={0.85} r={0.2} />
        </mesh>
        <mesh position={[-0.28, sd * 0.13, sd * 0.01]}>
          <torusGeometry args={[0.13, 0.04, 8, 20]} />
          <M c="#E5412D" />
        </mesh>
      </group>
    ))}
  </group>
);
const Drops: React.FC<{ origin: V3; count?: number; speed?: number }> = ({ origin, count = 10, speed = 0.05 }) => {
  const f = useCurrentFrame();
  return (
    <group>
      {Array.from({ length: count }, (_, k) => {
        const t = (f * speed + k * 0.37) % 1.6;
        return (
          <mesh key={k} position={[origin[0] + Math.sin(k * 7) * 0.5, origin[1] - t, origin[2] + Math.cos(k * 5) * 0.3]}>
            <sphereGeometry args={[0.04, 10, 8]} />
            <M c="#5EC8F2" r={0.1} />
          </mesh>
        );
      })}
    </group>
  );
};
// A window frame with a sun behind it (for "ponerla al sol").
const WindowSun: React.FC<{ position: V3 }> = ({ position }) => {
  const f = useCurrentFrame();
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[1.6, 1.6, 0.05]} />
        <M c="#BFE6FF" e="#BFE6FF" ei={0.4} />
      </mesh>
      {[0, Math.PI / 2].map((r) => (
        <mesh key={r} rotation={[0, 0, r]}>
          <boxGeometry args={[1.6, 0.06, 0.08]} />
          <M c="#FFFFFF" />
        </mesh>
      ))}
      <mesh position={[0.35, 0.35, -0.2]} scale={1 + Math.sin(f / 6) * 0.05}>
        <sphereGeometry args={[0.32, 24, 16]} />
        <M c="#FFD400" e="#FFB000" ei={1.2} />
      </mesh>
    </group>
  );
};

// 2D sticker with an emoji that bounces in.
const Emo: React.FC<{ e: string; x: number; y: number; size?: number; at?: number; spin?: boolean }> = ({ e, x, y, size = 160, at = 0, spin }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: back });
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", fontSize: size, scale: String(p), rotate: `${spin ? Math.sin(f / 4) * 14 : 0}deg`, filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.3))" }}>{e}</div>;
};
// Big red X stamp that slams.
const XStamp: React.FC<{ x: number; y: number; at?: number; size?: number }> = ({ x, y, at = 0, size = 260 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: back });
  if (f < at) return null;
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(interpolate(p, [0, 1], [2.4, 1])), fontFamily: heavy, fontSize: size, color: "#E5412D", lineHeight: 1, ...outline(10), rotate: "-8deg" }}>✕</div>;
};

// ---------- 0. Hook ----------
const CincoErrores: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.6 + f * 0.015, 5.6, 2.4, [0, 0.8, 0])} look={[0, 0.9, 0]} ambient={1.1}>
        <Copier3D position={[0, 0, 0]} alert jam />
        <Smoke origin={[0.2, 1.5, 0]} start={4} size={0.12} />
        <Sparks origin={[0.7, 0.8, 0.3]} start={6} loop={14} count={12} color="#FF8A2A" seed="ce" speed={0.05} />
        <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <Text3D text="5" y={380} size={320} color="#E5412D" side="#4A0A06" at={0} enter="spin" depth={18} />
      <Text3D text="errores" y={600} size={150} color="#FFFFFF" at={6} enter="flip" />
    </AbsoluteFill>
  );
};
const SeguroCometes: React.FC = () => (
  <AbsoluteFill>
    <World env="rosa" cam={[0, 1.6, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...OWNER} mood="shock" anim="shrug" />
    </World>
    <Letters text="¿Y TÚ?" y={400} size={200} color={CMYK.y} at={0} />
    <Typed text="seguro cometes alguno" y={560} size={60} at={6} />
  </AbsoluteFill>
);
const ElUltimo: React.FC = () => (
  <AbsoluteFill>
    <MindBlown env="lila" />
    <Text3D text="el último" y={380} size={150} color="#FFFFFF" at={0} enter="swing" />
    <Text3D text="le pasa a casi todos" y={540} size={80} color={CMYK.y} at={8} enter="flip" />
  </AbsoluteFill>
);
const ListaPromesa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.3 + f * 0.012, 4.6, 2.0)} look={[0, 1.0, 0]}>
        <Toy position={[-0.7, 0, 0]} {...TECH} anim="point" />
        <Toy position={[0.7, 0, 0]} {...OFFICE} anim="wave" phase={4} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 470, translate: "-50% -50%", perspective: 1200 }}>
        <div style={{ transform: `rotateY(${interpolate(f, [0, 16], [-100, 0], { ...clamp, easing: back }) + Math.sin(f / 15) * 10}deg)`, background: "#FFFFFF", borderRadius: 24, padding: "26px 40px", boxShadow: "0 20px 40px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontFamily: heavy, fontSize: 70, color: INK }}>AL FINAL: TU LISTA</div>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 16, opacity: pop(f, 10 + k * 6) }}>
              <div style={{ width: 46, height: 46, borderRadius: 10, background: "#22C55E", color: "#FFF", fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900 }}>✓</div>
              <div style={{ width: 360 - k * 60, height: 22, borderRadius: 11, background: "#E5E7EB" }} />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 1. Damp paper ----------
const PapelHumedo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="archivo" cam={orbit(0.4 + f * 0.02, 3.4, 2.0, [0, 0.4, 0])} look={[0, 0.5, 0]} ambient={1.2}>
        <Resma3D position={[0, 0.3, 0]} wet />
        <Resma3D position={[0.05, 0.6, 0]} wet rot={0.1} />
        <Drops origin={[0, 2.2, 0]} count={18} speed={0.06} />
      </World>
      <Text3D text="papel" y={360} size={150} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="húmedo" y={520} size={170} color="#5EC8F2" side="#06324A" at={6} enter="swing" />
    </AbsoluteFill>
  );
};
const Arrugado: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <div style={{ position: "absolute", left: 540, top: 950, translate: "-50% -50%", width: 460, height: 560, background: "#FFFFFF", boxShadow: "0 20px 40px rgba(0,0,0,0.3)", clipPath: "polygon(4% 8%, 22% 0%, 40% 6%, 61% 1%, 82% 7%, 100% 2%, 95% 26%, 100% 48%, 93% 71%, 99% 96%, 74% 92%, 52% 100%, 30% 93%, 9% 99%, 3% 74%, 8% 50%, 0% 27%)", rotate: `${Math.sin(f / 6) * 4}deg`, scale: String(pop(f, 0)) }}>
        {[0.2, 0.42, 0.65].map((t) => <div key={t} style={{ position: "absolute", left: 0, right: 0, top: `${t * 100}%`, height: 3, background: "rgba(0,0,0,0.12)", rotate: `${(t - 0.4) * 30}deg` }} />)}
      </div>
      <Letters text="ARRUGADO" y={400} size={160} color="#FFFFFF" at={2} />
    </AbsoluteFill>
  );
};
const SeAtasca: React.FC = () => {
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.4, 1.9, 5.2]} look={[0, 1.0, 0]}>
        <Copier3D position={[0.7, 0, -0.2]} rotY={-0.4} jam alert />
        <Toy position={[-0.9, 0, 0.5]} rotY={0.6} {...OFFICE} mood="angry" anim="shake" />
      </World>
      <Text3D text="¡se atasca!" y={420} size={150} color={CMYK.y} side="#5A0E0A" at={2} enter="drop" />
      <Emo e="💥" x={820} y={760} size={140} at={6} spin />
    </AbsoluteFill>
  );
};
const GuardaResmas: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 30], [0.4, 0.98], clamp);
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0.4, 1.8, 5.6]} look={[0, 1.1, 0]}>
        <Shelf position={[0.4, 0, -0.6]} />
        {[-0.6, 0.3].map((x) => (
          <Resma3D key={x} position={[x + 0.4, 0.98, -0.6]} />
        ))}
        <Resma3D position={[1.4, y, -0.4]} />
        <Toy position={[1.3, 0, 0.5]} rotY={-0.6} {...TECH} anim="carry" />
      </World>
      <Text3D text="guárdalas" y={360} size={140} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="cerradas" y={510} size={140} color="#22C55E" side="#0B3A20" at={6} enter="flip" />
    </AbsoluteFill>
  );
};
const LejosBano: React.FC = () => (
  <AbsoluteFill>
    <Sky env="azul" />
    <Letters text="LEJOS DE" y={340} size={130} color="#FFFFFF" at={0} />
    <Emo e="🚿" x={320} y={820} size={260} at={4} />
    <XStamp x={320} y={820} at={10} />
    <Emo e="🧱" x={760} y={820} size={240} at={14} />
    <XStamp x={760} y={820} at={20} />
    <Center top={1050} style={{ fontFamily: sans, fontWeight: 800, fontSize: 60, color: "#FFFFFF", ...outline(6) }}>
      <span style={{ marginRight: 230 }}>el baño</span>
      <span>el piso</span>
    </Center>
  </AbsoluteFill>
);

// ---------- 2. Staples and clips ----------
const Grapas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.8, 4.2]} look={[0, 1.0, 0]}>
        {Array.from({ length: 9 }, (_, k) => (
          <Staple3D key={k} position={[Math.sin(k * 2.3) * 1.3, 3.2 - ((f * 0.05 + k * 0.35) % 3.2), Math.cos(k * 1.7) * 0.5]} rot={[f * 0.05 + k, f * 0.04, k]} scale={1.4} />
        ))}
      </World>
      <Text3D text="grapas" y={420} size={200} color="#FFFFFF" at={0} enter="spin" />
    </AbsoluteFill>
  );
};
const Clips: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(f * 0.03, 3.4, 1.6, [0, 1.0, 0])} look={[0, 1.0, 0]}>
        {[CMYK.c, CMYK.m, CMYK.y, "#C9CED6"].map((c, k) => (
          <Clip3D key={c} position={[-0.9 + k * 0.6, 1.0 + Math.sin(f / 7 + k) * 0.2, 0]} rot={[0.4, f * 0.05 + k, 0.3]} scale={1.3} color={c} />
        ))}
      </World>
      <Text3D text="o clips" y={420} size={190} color={CMYK.m} at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const CaenDentro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={lerp3([0.3, 2.8, 3.8], [0.1, 2.3, 2.9], ramp(f, 0, 50))} look={[0, 1.3, 0]}>
        <Copier3D position={[0, 0, 0]} />
        <Staple3D position={[-0.1, Math.max(1.5, 2.6 - f * 0.04), 0.1]} rot={[f * 0.2, 0, 0.4]} scale={0.6} />
        <Clip3D position={[0.3, Math.max(1.5, 3.0 - f * 0.04), 0]} rot={[0.3, f * 0.2, 0]} scale={0.5} />
      </World>
      <Text3D text="caen adentro" y={400} size={130} color="#FFFFFF" at={2} enter="drop" />
    </AbsoluteFill>
  );
};
const RayanVidrio: React.FC = () => {
  const f = useCurrentFrame();
  const len = interpolate(f, [4, 22], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 860, height: 560, borderRadius: 18, background: "linear-gradient(135deg, rgba(160,220,255,0.55), rgba(90,160,210,0.35))", border: "14px solid #C9CED6", transform: "perspective(1400px) rotateX(35deg)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 60, top: 270, width: 740 * len, height: 6, background: "#FFFFFF", rotate: "-6deg", boxShadow: "0 0 10px #FFFFFF" }} />
        <div style={{ position: "absolute", left: 120, top: 60, width: 200, height: 460, background: "rgba(255,255,255,0.25)", rotate: "20deg" }} />
      </div>
      <Text3D text="rayan el vidrio" y={380} size={120} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const TodasCopias: React.FC = () => (
  <AbsoluteFill>
    <Sky env="rosa" />
    {[0, 1, 2, 3].map((k) => (
      <Sheet key={k} x={300 + k * 160} y={900 + (k % 2) * 40} w={260} rot={-10 + k * 7} kind="rayas" at={k * 4} />
    ))}
    <Text3D text="en todas" y={360} size={150} color="#FFFFFF" at={0} enter="flip" />
    <Text3D text="tus copias" y={510} size={150} color={CMYK.y} at={6} enter="swing" />
  </AbsoluteFill>
);

// ---------- Follow ----------
const TeSirve: React.FC = () => (
  <AbsoluteFill>
    <World env="azul" cam={[0, 1.5, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...OFFICE} anim="jump" />
      <Confetti count={20} area={1.6} top={3} />
    </World>
    <Letters text="¿TE SIRVE?" y={420} size={170} color="#FFFFFF" at={0} />
  </AbsoluteFill>
);
const SigueEday: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(1.0);
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.5, 4.8]} look={[0, 1.3, 0]}>
        <Toy position={[-0.7, 0, 0]} {...TECH} anim={on ? "jump" : "point"} />
        <Toy position={[0.7, 0, 0]} {...OWNER} anim={on ? "jump" : "idle"} phase={5} />
        {on ? <Confetti count={30} area={2} top={3.5} /> : null}
      </World>
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", scale: String(pop(f, 2)) }}>
        <EdayLogo width={300} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 600, translate: "-50% -50%", background: on ? CMYK.m : "#FFFFFF", padding: "22px 60px", borderRadius: 24, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", fontFamily: sans, fontWeight: 800, fontSize: 72, color: on ? "#FFFFFF" : INK }}>
        {on ? "Siguiendo ✓" : "Seguir"}
      </div>
      <div style={{ position: "absolute", left: 640, top: 640 + interpolate(f, [0, s(0.8)], [200, 0], clamp), fontSize: 110, opacity: f < s(1.3) ? 1 : 0 }}>👆</div>
    </AbsoluteFill>
  );
};

// ---------- 3. Glass cleaner ----------
const Spray: React.FC = () => {
  return (
    <AbsoluteFill>
      <World env="restaurante" cam={[0.6, 2.4, 4.6]} look={[0, 1.2, 0]}>
        <Copier3D position={[0.3, 0, -0.3]} rotY={-0.2} />
        <Toy position={[-1.0, 0, 0.4]} rotY={0.8} {...OFFICE} anim="serve" />
        <Spray3D position={[-0.5, 1.0, 0.6]} rot={[0, 0.8, -0.3]} scale={0.7} />
        <Drops origin={[0, 1.7, 0.2]} count={14} speed={0.08} />
      </World>
      <Text3D text="limpiavidrios" y={360} size={130} color="#5EC8F2" side="#06324A" at={0} enter="swing" />
      <Text3D text="directo" y={500} size={130} color="#FFFFFF" at={6} enter="flip" />
    </AbsoluteFill>
  );
};
const SeFiltra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      {/* cross-section: glass on top, the gap at its border and the inside */}
      <div style={{ position: "absolute", left: 90, top: 760, width: 900, height: 40, background: "rgba(160,220,255,0.8)", borderRadius: 8 }} />
      <div style={{ position: "absolute", left: 990, top: 740, width: 20, height: 400, background: "#C9CED6" }} />
      <div style={{ position: "absolute", left: 90, top: 800, width: 900, height: 340, background: "#2A2F3A", borderRadius: 8 }} />
      <div style={{ position: "absolute", left: 120, top: 700, fontFamily: sans, fontWeight: 800, fontSize: 46, color: "#BFE6FF", ...outline(5) }}>vidrio</div>
      <div style={{ position: "absolute", left: 140, top: 900, fontFamily: sans, fontWeight: 800, fontSize: 54, color: "#FFFFFF", opacity: 0.9 }}>adentro: escáner y circuitos ⚡</div>
      {Array.from({ length: 6 }, (_, k) => {
        const t = ((f + k * 9) % 54) / 54;
        const x = interpolate(t, [0, 0.6, 1], [300 + k * 90, 975, 975]);
        const y = interpolate(t, [0, 0.6, 1], [740, 740, 1100]);
        return <div key={k} style={{ position: "absolute", left: x, top: y, width: 30, height: 38, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#5EC8F2", boxShadow: "0 0 10px #5EC8F2" }} />;
      })}
      <Text3D text="se mete" y={360} size={150} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="por los bordes" y={510} size={110} color="#5EC8F2" at={6} enter="swing" />
    </AbsoluteFill>
  );
};
const MojaDentro: React.FC = () => (
  <AbsoluteFill>
    <World env="boveda" cam={[0.5, 1.8, 5.4]} look={[0, 0.9, 0]} ambient={1.2}>
      <Copier3D position={[0, 0, 0]} alert />
      <Sparks origin={[0.2, 0.9, 0.5]} start={2} loop={10} count={16} color="#5EC8F2" seed="md" speed={0.06} />
      <Smoke origin={[0, 1.4, 0]} start={4} size={0.09} />
    </World>
    <Letters text="MOJA POR DENTRO" y={400} size={110} color="#FFFFFF" at={0} />
  </AbsoluteFill>
);
const EnPano: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 460, height: 360, background: "#FFD400", borderRadius: 30, boxShadow: "0 20px 40px rgba(0,0,0,0.25)", rotate: `${Math.sin(f / 5) * 8}deg`, scale: String(pop(f, 0)), backgroundImage: "repeating-linear-gradient(45deg, rgba(0,0,0,0.06) 0 12px, transparent 12px 24px)" }} />
      <Emo e="🧴" x={760} y={720} size={180} at={4} />
      <Emo e="✅" x={300} y={1150} size={150} at={10} />
      <Text3D text="en un paño" y={400} size={150} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const NuncaMaquina: React.FC = () => (
  <AbsoluteFill>
    <World env="azul" cam={[0, 1.9, 5.0]} look={[0, 0.9, 0]}>
      <Copier3D position={[0, 0, 0]} />
      <Spray3D position={[-1.1, 0.0, 0.6]} rot={[0, 0.6, 0]} scale={0.8} />
    </World>
    <XStamp x={540} y={980} at={2} size={420} />
    <Text3D text="¡nunca en la máquina!" y={400} size={100} color="#E5412D" side="#4A0A06" at={0} enter="drop" />
  </AbsoluteFill>
);

// ---------- 4. Blocked vents / sun ----------
const Tapadas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="archivo" cam={orbit(0.9 + f * 0.012, 5.4, 2.2, [0, 0.8, 0])} look={[0, 0.8, 0]} ambient={1.2}>
        <Copier3D position={[0, 0, 0]} />
        {[[-1.15, 0.25, 0], [-1.15, 0.65, 0.1], [1.15, 0.25, -0.1], [1.15, 0.65, 0], [0, 0.25, -0.95]].map((p, k) => (
          <Box3D key={k} position={p as V3} color={["#C49A6C", "#B88A5A", "#D2A878", "#C49A6C", "#B88A5A"][k]} size={[0.6, 0.45, 0.6]} rot={k * 0.3} />
        ))}
      </World>
      <Text3D text="rejillas" y={360} size={160} color="#FFFFFF" at={0} enter="spin" />
      <Text3D text="tapadas" y={520} size={150} color="#FF8A1F" side="#4A2006" at={6} enter="flip" />
    </AbsoluteFill>
  );
};
const AlSol: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={[0.4, 1.8, 5.0]} look={[0, 1.1, 0]}>
      <WindowSun position={[-0.6, 1.9, -1.0]} />
      <Copier3D position={[0.5, 0, -0.2]} rotY={-0.3} />
      <pointLight position={[-0.3, 2.2, -0.6]} intensity={8} color="#FFB000" distance={5} />
    </World>
    <Text3D text="al sol" y={400} size={200} color={CMYK.y} side="#5A3A00" at={0} enter="drop" />
  </AbsoluteFill>
);
const Termometro: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [4, 50], [0.15, 0.95], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Sky env="atardecer" />
      <div style={{ position: "absolute", left: 540, top: 1100, translate: "-50% -100%", width: 110, height: 600, borderRadius: 55, background: "#FFFFFF", border: "10px solid #2A2F3A", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${lvl * 100}%`, background: "linear-gradient(0deg, #E5412D, #FF8A1F)" }} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1130, translate: "-50% -50%", width: 190, height: 190, borderRadius: 95, background: "#E5412D", border: "10px solid #2A2F3A" }} />
      <Text3D text="trabaja" y={340} size={140} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="con calor" y={480} size={140} color="#FF8A1F" at={6} enter="swing" />
    </AbsoluteFill>
  );
};
const Recalienta: React.FC = () => {
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.4, 1.8, 5.2]} look={[0, 1.0, 0]}>
        <Copier3D position={[0.6, 0, -0.2]} rotY={-0.4} alert />
        <Smoke origin={[0.6, 1.5, 0]} start={0} size={0.14} count={14} />
        <Sparks origin={[0.6, 1.4, 0]} start={4} loop={12} count={14} color="#FF8A2A" seed="rc" speed={0.06} />
        <Toy position={[-1.0, 0, 0.5]} rotY={0.6} {...OWNER} mood="shock" anim="shake" />
      </World>
      <Letters text="SE RECALIENTA" y={400} size={120} color="#FF8A1F" at={0} />
      <Emo e="🥵" x={540} y={600} size={140} at={10} spin />
    </AbsoluteFill>
  );
};
const Espacio: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [4, 20], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0, 3.6, 4.6]} look={[0, 0.6, 0]}>
        <Copier3D position={[0, 0, 0]} />
        <Toy position={[-1.6, 0, 0.8]} rotY={0.5} {...TECH} anim="point" />
      </World>
      {[-1, 1].map((d) => (
        <div key={d} style={{ position: "absolute", left: 540 + d * 380 * a, top: 1000, translate: "-50% -50%", fontFamily: heavy, fontSize: 150, color: "#22C55E", ...outline(8) }}>
          {d < 0 ? "⟵" : "⟶"}
        </div>
      ))}
      <Text3D text="déjale espacio" y={400} size={120} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};

// ---------- 5. Scissors (surprise) ----------
const CasiTodos: React.FC = () => (
  <AbsoluteFill>
    <MindBlown env="rosa" />
    <Text3D text="el que casi" y={360} size={130} color="#FFFFFF" at={2} enter="swing" />
    <Text3D text="todos hacen" y={500} size={140} color={CMYK.m} at={8} enter="flip" />
  </AbsoluteFill>
);
const ConTijeras: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.5, 1.9, 4.6]} look={[0, 1.0, 0]} ambient={1.2}>
        <Copier3D position={[0.6, 0, -0.2]} rotY={-0.5} jam />
        <Toy position={[-0.6, 0, 0.5]} rotY={0.9} {...OWNER} anim="work" />
        <Scissors3D position={[-0.1, 0.85, 0.7]} rot={[0.3, 0.6, 0.2]} scale={0.6} open={0.25 + Math.abs(Math.sin(f / 3)) * 0.3} />
        <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <Text3D text="con tijeras" y={400} size={150} color="#FFFFFF" at={2} enter="drop" />
    </AbsoluteFill>
  );
};
const Cuchillo: React.FC = () => (
  <AbsoluteFill>
    <Sky env="lila" />
    <Emo e="🔪" x={540} y={900} size={420} at={0} spin />
    <XStamp x={540} y={900} at={8} size={420} />
    <Letters text="¡O UN CUCHILLO!" y={400} size={120} color="#FFFFFF" at={0} />
  </AbsoluteFill>
);
const RayaTambor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="boveda" cam={orbit(0.5 + f * 0.01, 5.6, 1.6, [0, 0.9, 0])} look={[0, 0.9, 0]} ambient={1.3}>
        <Drum3D position={[0, 0.9, 0]} spin={f * 0.08} worn />
        <Scissors3D position={[0.3, 1.35, 0.3]} rot={[0.2, 0.3, -0.6]} scale={0.5} open={0.1} />
        <Sparks origin={[0.1, 1.15, 0.2]} start={4} loop={8} count={18} color="#FFFFFF" seed="rt" speed={0.07} />
      </World>
      <Text3D text="rayas" y={360} size={150} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="el tambor" y={510} size={150} color="#3BE08A" side="#0B3A20" at={6} enter="spin" />
    </AbsoluteFill>
  );
};
const MasCara: React.FC = () => {
  const f = useCurrentFrame();
  const bar = (label: string, h: number, color: string, x: number, at: number, txt: string) => {
    const p = interpolate(f, [at, at + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    return (
      <div style={{ position: "absolute", left: x, top: 1250, translate: "-50% -100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ fontFamily: heavy, fontSize: 90, color, ...outline(6), opacity: p }}>{txt}</div>
        <div style={{ width: 240, height: h * p, background: color, borderRadius: 20, border: `8px solid ${INK}` }} />
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 48, color: "#FFFFFF", ...outline(6) }}>{label}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      {bar("la hoja", 60, "#22C55E", 300, 2, "$")}
      {bar("la reparación", 560, "#E5412D", 780, 10, "$$$$")}
      <Text3D text="sale más cara" y={360} size={130} color={CMYK.y} at={0} enter="swing" />
    </AbsoluteFill>
  );
};

// ---------- Gift: checklist ----------
const G = { sin: 0, papel: 0, liquido: 0, rejillas: 0, nada: 0 };
const Checklist: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    { t: "Sin grapas ni clips", at: G.sin },
    { t: "Papel seco y liso", at: G.papel },
    { t: "Líquido en el paño", at: G.liquido },
    { t: "Rejillas libres", at: G.rejillas },
    { t: "Nada de metal adentro", at: G.nada },
  ];
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Text3D text="tu lista" y={270} size={130} color="#FFFFFF" at={0} enter="flip" />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 940, background: "#FFFFFF", borderRadius: 28, padding: "36px 46px", boxShadow: "0 24px 60px rgba(0,0,0,0.3)", rotate: "-1.5deg" }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 56, color: INK, marginBottom: 12 }}>✅ Antes de copiar</div>
        {items.map((it, k) => {
          const p = interpolate(f, [s(it.at), s(it.at) + 8], [0, 1], { ...clamp, easing: back });
          return (
            <div key={it.t} style={{ display: "flex", alignItems: "center", gap: 24, padding: "16px 0", borderBottom: k < 4 ? "3px dashed #E5E7EB" : undefined }}>
              <div style={{ width: 66, height: 66, borderRadius: 16, border: "6px solid #22C55E", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, fontWeight: 900, color: "#22C55E", fontFamily: sans }}>
                <span style={{ scale: String(p) }}>✓</span>
              </div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 54, color: INK }}>{it.t}</div>
            </div>
          );
        })}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18 }}>
          <EdayLogo width={90} />
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#374151" }}>Servicio técnico en Medellín</div>
        </div>
      </div>
      <Emo e="📸" x={900} y={1250} size={110} at={s(G.nada) + 20} />
    </AbsoluteFill>
  );
};

// ---------- Sale ----------
const YaSeDano: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0.3, 1.8, 5.0]} look={[0, 1.0, 0]} ambient={1.1}>
      <Copier3D position={[0.6, 0, -0.2]} rotY={-0.4} alert />
      <Smoke origin={[0.6, 1.5, 0]} start={0} size={0.12} />
      <Toy position={[-0.9, 0, 0.5]} rotY={0.6} {...OWNER} mood="sad" anim="shrug" />
    </World>
    <Text3D text="¿ya se dañó?" y={400} size={140} color="#FFFFFF" at={0} enter="swing" />
  </AbsoluteFill>
);
const Reparamos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={orbit(0.3 + f * 0.012, 5.4, 2.0, [0, 0.9, 0])} look={[0, 1.0, 0]}>
        <Copier3D position={[0.4, 0, -0.2]} paper={ramp(f, 30, 60)} />
        <Toy position={[-0.8, 0, 0.5]} rotY={0.8} {...TECH} anim={f < 40 ? "work" : "jump"} />
        <Sparks origin={[0, 1.0, 0.3]} loop={10} count={8} color="#FFD400" seed="rp" speed={0.05} />
        {f > 40 ? <Confetti count={24} area={2} top={3.5} /> : null}
      </World>
      <div style={{ position: "absolute", left: 540, top: 270, translate: "-50% -50%", perspective: 1200 }}>
        <div style={{ transform: `rotateY(${interpolate(f, [0, 16], [-100, 0], { ...clamp, easing: back }) + Math.sin(f / 18) * 10}deg)` }}>
          <EdayLogo width={300} />
        </div>
      </div>
      <Text3D text="reparación" y={520} size={120} color="#FFFFFF" at={s(1.6)} enter="flip" />
      <Text3D text="y mantenimiento" y={650} size={100} color={CMYK.y} at={s(2.9)} enter="swing" />
      <Center top={760} style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: "#FFFFFF", ...outline(6), opacity: pop(f, s(3.2)) }}>
        {EDAY_CONTACT.slogan}
      </Center>
    </AbsoluteFill>
  );
};

// Gift timings: each check appears when the voice says it (relative to the Checklist shot).
const GIFT = cutsAt(7, ["sin"]);
const g0 = WORDS[7].find((w) => bare(w.w) === "sin")?.start ?? 0;
G.sin = 0.1;
G.papel = wordAt(7, "papel", g0);
G.liquido = wordAt(7, "líquido", g0);
G.rejillas = wordAt(7, "rejillas", g0);
G.nada = wordAt(7, "nada", g0);

export const EdayErrores = makeSerieVideo({
  voice,
  voiceFolder: "eday-errores-copiadora",
  rate: 1.2,
  listOf: 5,
  giftStep: 7,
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
  cycle: ["push", "cube", "zoom", "iris", "flip", "whip", "slide", "clock", "flash", "wipe", "cube", "drop"],
  steps: [
    { name: "Gancho", shots: shotsOf(0, [CincoErrores, SeguroCometes, ElUltimo, ListaPromesa], ["y", "El", "Quédate"]) },
    { name: "1 Papel húmedo", n: 1, shots: shotsOf(1, [PapelHumedo, Arrugado, SeAtasca, GuardaResmas, LejosBano], ["o", "Se", "Guarda", "lejos"]) },
    { name: "2 Grapas y clips", n: 2, shots: shotsOf(2, [Grapas, Clips, CaenDentro, RayanVidrio, TodasCopias], ["o", "Caen", "o", "y"]) },
    { name: "Seguir", shots: shotsOf(3, [TeSirve, SigueEday], ["sigue"]) },
    { name: "3 Limpiavidrios", n: 3, shots: shotsOf(4, [Spray, SeFiltra, MojaDentro, EnPano, NuncaMaquina], ["El", "moja", "Échalo", "nunca"]) },
    { name: "4 Rejillas y sol", n: 4, shots: shotsOf(5, [Tapadas, AlSol, Termometro, Recalienta, Espacio], ["o", "Por", "si", "Déjale"]) },
    { name: "5 Tijeras", n: 5, shots: shotsOf(6, [CasiTodos, ConTijeras, Cuchillo, RayaTambor, MasCara], ["sacar", "cuchillo", "Puedes", "esa"]) },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: GIFT[0] }, { C: Checklist, w: GIFT[1] + 100 / 30 }] },
    { name: "Venta", shots: shotsOf(8, [YaSeDano, Reparamos], ["en"]) },
    { name: "Cierre", shots: [{ C: Escribenos }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniEdayErrores: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0, 2.6, 6.2]} look={[0, 1.6, 0]} ambient={1.2}>
      <Copier3D position={[0.5, 0, -0.3]} rotY={-0.4} alert jam />
      <Toy position={[-1.0, 0, 0.4]} rotY={0.5} {...OWNER} mood="shock" anim="shake" />
      <Scissors3D position={[-0.4, 1.0, 0.8]} rot={[0.3, 0.6, 0.2]} scale={0.6} />
      <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.75) 0%, rgba(20,20,28,0.4) 40%, rgba(20,20,28,0) 55%)" }} />
    <Center top={170} style={{ ...big(300, "#E5412D") }}>5</Center>
    <Center top={480} style={{ ...big(116) }}>errores que</Center>
    <Center top={605} style={{ ...big(116, CMYK.y) }}>dañan tu</Center>
    <Center top={730} style={{ ...big(100, "#7CD8FF") }}>fotocopiadora</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={240} />
    </div>
  </AbsoluteFill>
);
