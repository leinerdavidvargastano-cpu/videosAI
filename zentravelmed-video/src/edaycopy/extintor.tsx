// EdayCopy Digital · Curiosidades: "La fotocopiadora que venía con su propio extintor" — STYLE A
// (juguetes 3D) with 3D and 2D animated type, 2026-11-30. A story, not a list: the Xerox 914 (1959),
// the first plain-paper office copier, ran so hot it could catch fire, so Xerox put a small fire
// extinguisher in the box ("scorch eliminator"). Twist: it caught fire with pages full of zeros and
// letter O (according to Edward Tenner) and Ralph Nader's caught fire three times in four months.
// Gift: a trick so yours never overheats. Next: the copier almost nobody could afford.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-extintor.json";
import { heavy } from "../estilos/tipo";
import { Confetti, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../tanosoft/led/kit3d";
import { GiftOpen, MindBlown } from "../tanosoft/serie/apis";
import { GiftBox, Sky, Tag, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Box3D, Center, Copier3D, INK, Letters, M, OFFICE, outline, OWNER, pop, TECH, Text3D, Typed } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });

// 1959 look: beige copier, office people with tie and glasses.
const RETRO = "#E6D3AE";
const BOSS = { shirt: "#5A6B7A", hair: "#3A2618", skin: "#E7B58C", tie: "#8A1F2B", glasses: true } as const;
const CLERK = { shirt: "#B5482A", hair: "#2A1B12", skin: "#C98B5E", tie: "#1E3A5A" } as const;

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
const wordAt = (i: number, word: string, from = 0) => (WORDS[i].find((x) => x.start >= from && bare(x.w) === word)?.start ?? from) - from;

// ---------- 3D props ----------
// Flickering fire: a few emissive cones that grow and shrink every frame.
const Flames: React.FC<{ position: V3; scale?: number; on?: number }> = ({ position, scale = 1, on = 1 }) => {
  const f = useCurrentFrame();
  if (on <= 0) return null;
  return (
    <group position={position} scale={scale * on}>
      {[
        [0, 0, 0, 1.0, "#FF5A1F"],
        [0.18, 0, 0.05, 0.7, "#FFB000"],
        [-0.18, 0, -0.04, 0.75, "#FF7A1A"],
        [0.05, 0, 0.15, 0.55, "#FFE14D"],
        [-0.08, 0, -0.15, 0.6, "#FFB000"],
      ].map(([x, y, z, h, c], k) => {
        const fl = 1 + Math.sin(f * 0.9 + k * 1.7) * 0.18 + Math.sin(f * 0.37 + k) * 0.1;
        return (
          <mesh key={k} position={[x as number, ((h as number) * fl) / 2 + (y as number), z as number]} rotation={[0, 0, Math.sin(f * 0.5 + k) * 0.12]}>
            <coneGeometry args={[0.16, (h as number) * fl, 16]} />
            <meshStandardMaterial color={c as string} emissive={c as string} emissiveIntensity={1.6} transparent opacity={0.92} />
          </mesh>
        );
      })}
      <pointLight position={[0, 0.5, 0.3]} intensity={6} color="#FF8A2A" distance={4} />
    </group>
  );
};
// Small red fire extinguisher with hose; `spray` (0–1) shoots white foam forward.
const Extinguisher3D: React.FC<{ position: V3; rot?: V3; scale?: number; spray?: number }> = ({ position, rot = [0, 0, 0], scale = 1, spray = 0 }) => {
  const f = useCurrentFrame();
  return (
    <group position={position} rotation={rot} scale={scale}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.9, 32]} />
        <M c="#D62828" r={0.3} m={0.2} />
      </mesh>
      <mesh position={[0, 0.92, 0]}>
        <sphereGeometry args={[0.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <M c="#D62828" r={0.3} m={0.2} />
      </mesh>
      <mesh position={[0, 0.5, 0.205]}>
        <boxGeometry args={[0.26, 0.3, 0.01]} />
        <M c="#F4F1EA" />
      </mesh>
      <mesh position={[0, 1.12, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 0.12, 16]} />
        <M c="#2A2F3A" m={0.6} />
      </mesh>
      <mesh position={[0.08, 1.2, 0]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[0.26, 0.04, 0.08]} />
        <M c="#1B1B1F" />
      </mesh>
      <mesh position={[-0.1, 1.15, 0.1]} rotation={[0.9, 0, 0.3]}>
        <cylinderGeometry args={[0.03, 0.03, 0.4, 10]} />
        <M c="#1B1B1F" />
      </mesh>
      {spray > 0
        ? Array.from({ length: 14 }, (_, k) => {
            const t = ((f * 0.06 + k * 0.071) % 1) * spray;
            return (
              <mesh key={k} position={[-0.2 + Math.sin(k * 3) * t * 0.3, 1.0 - t * 0.4, 0.25 + t * 2.2]}>
                <sphereGeometry args={[0.06 + t * 0.12, 10, 8]} />
                <meshStandardMaterial color="#FFFFFF" transparent opacity={0.85 - t * 0.5} />
              </mesh>
            );
          })
        : null}
    </group>
  );
};
// Fuser: a pair of rollers, the top one glowing hot.
const Fuser3D: React.FC<{ position: V3; spin?: number; heat?: number; rotY?: number }> = ({ position, spin = 0, heat = 1, rotY = 0 }) => (
  <group position={position} rotation={[0, rotY, 0]}>
    {[0.3, -0.3].map((y, k) => (
      <group key={y} position={[0, y, 0]} rotation={[0, 0, k ? -spin : spin]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.28, 0.28, 1.7, 40]} />
          <meshStandardMaterial color={k ? "#2E3239" : "#C8572A"} emissive={k ? "#000000" : "#FF5A1F"} emissiveIntensity={k ? 0 : 0.6 * heat} roughness={0.4} />
        </mesh>
      </group>
    ))}
  </group>
);

// ---------- 2D helpers ----------
const Emo: React.FC<{ e: string; x: number; y: number; size?: number; at?: number; spin?: boolean }> = ({ e, x, y, size = 160, at = 0, spin }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: back });
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", fontSize: size, scale: String(p), rotate: `${spin ? Math.sin(f / 4) * 14 : 0}deg`, filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.3))" }}>{e}</div>;
};
// Old-film look for the 1959 shots: sepia wash, grain lines and a vignette.
const OldFilm: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "rgba(150,100,40,0.16)", mixBlendMode: "multiply" }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(40,20,0,0.45) 100%)" }} />
      {[0, 1].map((k) => (
        <div key={k} style={{ position: "absolute", top: 0, bottom: 0, left: ((f * (37 + k * 53)) % 1080), width: 2, background: "rgba(255,255,255,0.18)" }} />
      ))}
    </AbsoluteFill>
  );
};

// ---------- 0. Hook ----------
const PrimeraCopiadora: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.5 + f * 0.015, 5.4, 2.2, [0, 0.8, 0])} look={[0, 0.9, 0]} ambient={1.1}>
        <Copier3D position={[0, 0, 0]} body={RETRO} paper={ramp(f, 10, 40)} />
      </World>
      <OldFilm />
      <Text3D text="¿sabías que la" y={330} size={100} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="primera" y={470} size={170} color={CMYK.y} at={6} enter="swing" />
    </AbsoluteFill>
  );
};
const ConExtintor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(f * 0.03, 3.6, 1.6, [0, 0.8, 0])} look={[0, 0.8, 0]} ambient={1.2}>
        <Extinguisher3D position={[0, 0.05, 0]} scale={1.2} />
        <Sparks origin={[0, 1.4, 0]} start={4} count={24} color="#FFD400" seed="ce" speed={0.07} />
        <spotLight position={[0, 4, 2]} angle={0.6} penumbra={0.5} intensity={40} distance={10} />
      </World>
      <Text3D text="venía con" y={330} size={120} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="¡extintor!" y={490} size={190} color="#FF4A3A" side="#4A0A06" at={6} enter="spin" depth={18} />
    </AbsoluteFill>
  );
};
const NoAdorno: React.FC = () => (
  <AbsoluteFill>
    <World env="atardecer" cam={[0.4, 1.8, 5.0]} look={[0, 1.0, 0]}>
      <Copier3D position={[0.7, 0, -0.2]} rotY={-0.4} body={RETRO} shake={1} />
      <Flames position={[0.7, 1.4, -0.2]} scale={0.9} />
      <Smoke origin={[0.7, 2.0, -0.2]} start={0} size={0.12} />
      <Toy position={[-0.9, 0, 0.5]} rotY={0.6} {...BOSS} mood="shock" anim="shake" />
    </World>
    <OldFilm />
    <Letters text="NO ERA DE" y={330} size={120} color="#FFFFFF" at={0} />
    <Letters text="ADORNO" y={470} size={170} color={CMYK.y} at={10} />
  </AbsoluteFill>
);
const TrucoFinal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.4 + f * 0.012, 4.4, 2.0)} look={[0, 0.8, 0]}>
        <GiftBox wiggle scale={1.1} />
        <Toy position={[-1.2, 0, 0.3]} rotY={0.5} {...TECH} anim="point" />
        <Sparks origin={[0, 1.4, 0]} loop={16} count={12} color="#F3CF6A" seed="tf" speed={0.04} />
      </World>
      <Text3D text="al final:" y={380} size={110} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="tu truco" y={520} size={160} color={CMYK.y} at={6} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 1. The novelty (1959) ----------
const Ano1959: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [0, 22], [2026, 1959], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <Sky env="atardecer" />
      <OldFilm />
      <Text3D text={String(n)} y={760} size={330} color="#F3CF6A" side="#5A3A00" at={0} enter="flip" depth={20} />
      <Typed text="viajamos al pasado…" y={1050} size={62} at={6} />
    </AbsoluteFill>
  );
};
const Xerox914: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(0.2 + f * 0.02, 5.0, 2.0, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0, 0, 0]} body={RETRO} />
        <Confetti count={20} area={2} top={3.5} />
      </World>
      <OldFilm />
      <Text3D text="Xerox" y={330} size={150} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="914" y={500} size={200} color="#E5412D" side="#4A0A06" at={6} enter="spin" depth={18} />
    </AbsoluteFill>
  );
};
const PapelNormal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[-1.2, 1.9, 3.8]} look={[-0.6, 1.0, 0]}>
        <Copier3D position={[0.3, 0, 0]} rotY={0.3} body={RETRO} paper={ramp(f, 4, 40)} />
      </World>
      <OldFilm />
      <Text3D text="papel normal" y={380} size={130} color="#FFFFFF" at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const UnBoton: React.FC = () => {
  const f = useCurrentFrame();
  const press = f > 14 && f < 22 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <div style={{ position: "absolute", left: 540, top: 950, translate: "-50% -50%", width: 420, height: 420, borderRadius: 210, background: "#2A2F3A", boxShadow: "0 30px 60px rgba(0,0,0,0.35)" }}>
        <div style={{ position: "absolute", left: 60, top: 60 - press * -18, width: 300, height: 300, borderRadius: 150, background: "radial-gradient(circle at 35% 30%, #FF8A7A, #E5412D 60%, #8A1F1F)", boxShadow: press ? "0 4px 0 #5A0E0A" : "0 22px 0 #5A0E0A" }} />
      </div>
      <div style={{ position: "absolute", left: 640, top: interpolate(f, [0, 14, 22, 30], [1400, 1000, 1010, 1100], clamp), fontSize: 150 }}>👆</div>
      <Text3D text="con un botón" y={380} size={140} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const OficinasLocas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.3 + f * 0.02, 5.8, 2.2, [0, 0.8, 0])} look={[0, 1.0, 0]}>
        <Copier3D position={[0, 0, -0.3]} body={RETRO} paper={ramp(f, 0, 30)} />
        <Toy position={[-1.2, 0, 0.6]} rotY={0.6} {...BOSS} anim="jump" />
        <Toy position={[1.2, 0, 0.6]} rotY={-0.6} {...CLERK} anim="jump" phase={4} />
        <Toy position={[0, 0, 1.2]} {...OFFICE} anim="wave" phase={8} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <OldFilm />
      <Letters text="¡SE VOLVIERON" y={320} size={110} color="#FFFFFF" at={0} />
      <Letters text="LOCAS!" y={460} size={170} color={CMYK.y} at={12} />
    </AbsoluteFill>
  );
};

// ---------- 2. The problem ----------
const UnProblema: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 1.6, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...BOSS} mood="sad" anim="shrug" />
    </World>
    <OldFilm />
    <Text3D text="pero…" y={360} size={150} color="#FFFFFF" at={0} enter="drop" />
    <Text3D text="un problema" y={520} size={140} color="#E5412D" side="#4A0A06" at={6} enter="flip" />
  </AbsoluteFill>
);
const MuchoCalor: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = interpolate(f, [4, 60], [0.15, 0.97], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Sky env="atardecer" />
      <div style={{ position: "absolute", left: 540, top: 1150, translate: "-50% -100%", width: 120, height: 640, borderRadius: 60, background: "#FFFFFF", border: "10px solid #2A2F3A", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${lvl * 100}%`, background: "linear-gradient(0deg, #E5412D, #FF8A1F)" }} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1180, translate: "-50% -50%", width: 200, height: 200, borderRadius: 100, background: "#E5412D", border: "10px solid #2A2F3A" }} />
      <Emo e="🥵" x={800} y={700} size={150} at={20} spin />
      <Text3D text="tanto calor" y={360} size={150} color="#FF8A1F" side="#4A2006" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const AVeces: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.2, 1.7, lerpZ(f)]} look={[0, 1.0, 0]} ambient={1.0}>
        <Copier3D position={[0, 0, 0]} body={RETRO} shake={interpolate(f, [0, 40], [0.3, 2], clamp)} />
        <Smoke origin={[0, 1.5, 0]} start={4} size={0.1} />
      </World>
      <OldFilm />
      <Typed text="que a veces…" y={380} size={100} color="#FFFFFF" at={0} speed={0.8} />
    </AbsoluteFill>
  );
};
const lerpZ = (f: number) => interpolate(f, [0, 50], [5.4, 3.6], clamp);
const EnLlamas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.3, 1.8, 5.2]} look={[0, 1.1, 0]} ambient={0.9}>
        <Copier3D position={[0.5, 0, -0.2]} rotY={-0.3} body={RETRO} shake={1.5} />
        <Flames position={[0.5, 1.4, -0.2]} scale={interpolate(f, [0, 10], [0.2, 1.3], clamp)} />
        <Smoke origin={[0.5, 2.2, -0.2]} start={0} size={0.16} count={14} />
        <Sparks origin={[0.5, 1.8, -0.2]} start={2} loop={10} count={20} color="#FFB000" seed="ll" speed={0.08} />
        <Toy position={[-1.0, 0, 0.6]} rotY={0.6} {...CLERK} mood="shock" anim="shake" />
      </World>
      <OldFilm />
      <Text3D text="¡en llamas!" y={380} size={190} color="#FF5A1F" side="#4A0A06" at={0} enter="drop" depth={18} />
    </AbsoluteFill>
  );
};

// ---------- 3. The extinguisher ----------
const LaSolucion: React.FC = () => (
  <AbsoluteFill>
    <World env="azul" cam={[0, 1.6, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...BOSS} anim="point" />
    </World>
    <OldFilm />
    <Letters text="¿LA SOLUCIÓN?" y={380} size={140} color="#FFFFFF" at={0} />
  </AbsoluteFill>
);
const EnLaCaja: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [14, 34], [0, 1.4], { ...clamp, easing: back });
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.2, 2.2, 4.8]} look={[0, 1.0, 0]}>
        <Box3D position={[0, 0.45, 0]} color="#C49A6C" size={[1.6, 0.9, 1.1]} />
        <Extinguisher3D position={[0, up - 0.5, 0]} scale={0.8} rot={[0, f * 0.05, 0]} />
        {f > 30 ? <Sparks origin={[0, 1.6, 0]} start={30} count={20} color="#FFD400" seed="ec" speed={0.06} /> : null}
      </World>
      <OldFilm />
      <Text3D text="en la caja:" y={330} size={120} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="un extintor" y={480} size={150} color="#FF4A3A" side="#4A0A06" at={s(1.2)} enter="swing" />
    </AbsoluteFill>
  );
};
const Eliminador: React.FC = () => {
  const f = useCurrentFrame();
  const fire = interpolate(f, [10, 60], [1.1, 0], clamp);
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.2, 1.8, 5.4]} look={[0.2, 1.0, 0]} ambient={1.0}>
        <Copier3D position={[1.0, 0, -0.3]} rotY={-0.4} body={RETRO} />
        <Flames position={[1.0, 1.4, -0.3]} scale={1} on={fire} />
        <Toy position={[-1.1, 0, 0.4]} rotY={1.0} {...CLERK} anim="serve" />
        <Extinguisher3D position={[-0.6, 0.35, 0.6]} rot={[0, 1.2, 0]} scale={0.55} spray={ramp(f, 4, 14)} />
      </World>
      <OldFilm />
      <Text3D text="el eliminador" y={330} size={120} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="de quemaduras" y={470} size={120} color={CMYK.y} at={8} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const SigueHistorias: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(1.6);
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.5, 4.8]} look={[0, 1.3, 0]}>
        <Toy position={[-0.7, 0, 0]} {...TECH} anim={on ? "jump" : "point"} />
        <Toy position={[0.7, 0, 0]} {...BOSS} anim={on ? "jump" : "idle"} phase={5} />
        {on ? <Confetti count={30} area={2} top={3.5} /> : null}
      </World>
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", scale: String(pop(f, 2)) }}>
        <EdayLogo width={300} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 600, translate: "-50% -50%", background: on ? CMYK.m : "#FFFFFF", padding: "22px 60px", borderRadius: 24, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", fontFamily: sans, fontWeight: 800, fontSize: 72, color: on ? "#FFFFFF" : INK }}>
        {on ? "Siguiendo ✓" : "Seguir"}
      </div>
      <div style={{ position: "absolute", left: 640, top: 640 + interpolate(f, [0, s(1.4)], [200, 0], clamp), fontSize: 110, opacity: f < s(1.9) ? 1 : 0 }}>👆</div>
    </AbsoluteFill>
  );
};

// ---------- 5. The twist ----------
const LoMasLoco: React.FC = () => (
  <AbsoluteFill>
    <MindBlown env="rosa" />
    <Text3D text="lo más loco" y={400} size={160} color="#FFFFFF" at={2} enter="spin" />
  </AbsoluteFill>
);
const Ceros: React.FC = () => {
  const f = useCurrentFrame();
  const heat = interpolate(f, [s(1.2), s(3.0)], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <Tag x={540} y={300} text="según cuentan" bg="#FFFFFF" color={INK} size={52} at={0} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 820, padding: "50px 40px", background: `rgb(${255}, ${255 - heat * 70}, ${255 - heat * 150})`, borderRadius: 14, boxShadow: `0 20px 50px rgba(0,0,0,0.4), 0 0 ${heat * 120}px ${heat * 30}px rgba(255,110,30,${heat * 0.8})`, rotate: `${Math.sin(f / 3) * heat * 2}deg` }}>
        {["0000 OOOO 0000", "OOOO 0000 OOOO", "0000 OOOO 0000", "OOOO 0000 OOOO", "0000 OOOO 0000"].map((l, k) => (
          <div key={k} style={{ fontFamily: heavy, fontSize: 70, letterSpacing: 4, whiteSpace: "nowrap", textAlign: "center", color: INK, opacity: pop(f, 4 + k * 4), lineHeight: 1.15 }}>{l}</div>
        ))}
      </div>
      {heat > 0.6 ? <Emo e="🔥" x={540} y={560} size={200} at={s(2.4)} spin /> : null}
      <Text3D text="ceros y letras O" y={1250} size={100} color={CMYK.y} at={s(1.6)} enter="flip" />
    </AbsoluteFill>
  );
};
const Activista: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={orbit(0.6 + f * 0.01, 5.6, 2.2, [0, 0.9, 0])} look={[0, 1.0, 0]}>
        <Copier3D position={[0.7, 0, -0.2]} rotY={-0.4} body={RETRO} />
        <Flames position={[0.7, 1.4, -0.2]} scale={0.7} on={f > 30 ? 1 : 0} />
        <Toy position={[-0.8, 0, 0.5]} rotY={0.5} {...BOSS} anim={f > 30 ? "shake" : "point"} mood={f > 30 ? "shock" : "happy"} />
      </World>
      <OldFilm />
      <Text3D text="Ralph Nader" y={330} size={130} color="#FFFFFF" at={0} enter="swing" />
      <Typed text="activista famoso" y={470} size={64} color={CMYK.y} at={8} />
    </AbsoluteFill>
  );
};
const TresVeces: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sky env="atardecer" />
      {[0, 1, 2].map((k) => (
        <Emo key={k} e="🔥" x={260 + k * 280} y={860} size={220} at={2 + k * 8} spin />
      ))}
      <Text3D text="3 veces" y={360} size={200} color="#FF5A1F" side="#4A0A06" at={0} enter="spin" depth={18} />
      <Text3D text="en 4 meses" y={1150} size={130} color="#FFFFFF" at={s(1.0)} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 6. Today ----------
const YaNoSePrenden: React.FC = () => (
  <AbsoluteFill>
    <World env="menta" cam={[0, 1.9, 5.0]} look={[0, 0.9, 0]}>
      <Copier3D position={[0.4, 0, -0.2]} rotY={-0.3} />
      <Toy position={[-1.0, 0, 0.5]} rotY={0.6} {...OFFICE} anim="wave" />
    </World>
    <Text3D text="hoy ya no" y={330} size={140} color="#FFFFFF" at={0} enter="flip" />
    <Text3D text="se prenden" y={480} size={150} color="#22C55E" side="#0B3A20" at={6} enter="swing" />
  </AbsoluteFill>
);
const ElFusor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="boveda" cam={[1.2, 1.7, 4.4]} look={[0, 1.0, 0]} ambient={1.2}>
        <Fuser3D position={[0, 1.0, 0]} rotY={-Math.PI / 2.6} spin={f * 0.15} heat={0.7 + Math.sin(f / 5) * 0.3} />
        <Sparks origin={[0, 1.35, 0]} loop={12} count={10} color="#FF8A1F" seed="fu" speed={0.04} />
      </World>
      <Text3D text="el fusor" y={330} size={170} color="#FF8A1F" side="#4A2006" at={0} enter="spin" />
      <Typed text="sigue trabajando con calor" y={490} size={58} at={8} />
    </AbsoluteFill>
  );
};
const NoRespira: React.FC = () => (
  <AbsoluteFill>
    <World env="archivo" cam={[0.4, 2.2, 5.6]} look={[0, 0.8, 0]} ambient={1.2}>
      <Copier3D position={[0, 0, 0]} alert shake={0.6} />
      {[[-1.15, 0.25, 0], [1.15, 0.25, 0], [-1.15, 0.65, 0.1], [0, 0.25, -0.95]].map((p, k) => (
        <Box3D key={k} position={p as V3} color={["#C49A6C", "#B88A5A", "#D2A878", "#C49A6C"][k]} size={[0.6, 0.45, 0.6]} rot={k * 0.3} />
      ))}
      <Smoke origin={[0, 1.5, 0]} start={0} size={0.1} />
    </World>
    <Letters text="SE RECALIENTA" y={380} size={120} color="#FF8A1F" at={0} />
  </AbsoluteFill>
);

// ---------- Gift ----------
const GT = { rejillas: 0, espacio: 0, apagar: 0 };
const TrucoHoja: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    { e: "🌬️", t: "Rejillas libres", sub: "nada pegado ni encima", at: GT.rejillas },
    { e: "↔️", t: "Espacio a los lados", sub: "que el aire circule", at: GT.espacio },
    { e: "🔘", t: "Apágala con su botón", sub: "al final del día", at: GT.apagar },
  ];
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Text3D text="tu truco" y={260} size={130} color="#FFFFFF" at={0} enter="flip" />
      <div style={{ position: "absolute", left: 540, top: 800, translate: "-50% -50%", width: 940, background: "#FFFFFF", borderRadius: 28, padding: "36px 46px", boxShadow: "0 24px 60px rgba(0,0,0,0.3)", rotate: "-1.5deg" }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 56, color: INK, marginBottom: 14 }}>🧯 Que no se recaliente</div>
        {items.map((it, k) => {
          const p = interpolate(f, [s(it.at), s(it.at) + 9], [0, 1], { ...clamp, easing: back });
          return (
            <div key={it.t} style={{ display: "flex", alignItems: "center", gap: 26, padding: "18px 0", borderBottom: k < 2 ? "3px dashed #E5E7EB" : undefined, opacity: Math.max(0.25, p), scale: String(0.9 + 0.1 * p) }}>
              <div style={{ fontSize: 80 }}>{it.e}</div>
              <div>
                <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 56, color: INK }}>{it.t}</div>
                <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#6B7280" }}>{it.sub}</div>
              </div>
            </div>
          );
        })}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18 }}>
          <EdayLogo width={90} />
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#374151" }}>Servicio técnico en Medellín</div>
        </div>
      </div>
      <Emo e="📸" x={900} y={1240} size={110} at={s(GT.apagar) + 30} />
    </AbsoluteFill>
  );
};

// ---------- Sale ----------
const RuidosRaros: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.3, 1.8, 5.0]} look={[0, 1.0, 0]} ambient={1.1}>
        <Copier3D position={[0.6, 0, -0.2]} rotY={-0.4} shake={1.2} alert />
        <Toy position={[-0.9, 0, 0.5]} rotY={0.6} {...OWNER} mood="sad" anim="shrug" />
      </World>
      {[0, 1, 2].map((k) => (
        <div key={k} style={{ position: "absolute", left: 760, top: 820, translate: "-50% -50%", width: 160 + ((f * 6 + k * 70) % 210), height: 160 + ((f * 6 + k * 70) % 210), borderRadius: "50%", border: "8px solid rgba(255,255,255,0.5)", opacity: 1 - ((f * 6 + k * 70) % 210) / 210 }} />
      ))}
      <Text3D text="¿ruidos raros?" y={400} size={130} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const Revisamos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={orbit(0.3 + f * 0.012, 5.4, 2.0, [0, 0.9, 0])} look={[0, 1.0, 0]}>
        <Copier3D position={[0.4, 0, -0.2]} paper={ramp(f, 30, 60)} />
        <Toy position={[-0.8, 0, 0.5]} rotY={0.8} {...TECH} anim={f < 40 ? "work" : "jump"} />
        <Sparks origin={[0, 1.0, 0.3]} loop={10} count={8} color="#FFD400" seed="rv" speed={0.05} />
        {f > 40 ? <Confetti count={24} area={2} top={3.5} /> : null}
      </World>
      <div style={{ position: "absolute", left: 540, top: 270, translate: "-50% -50%", perspective: 1200 }}>
        <div style={{ transform: `rotateY(${interpolate(f, [0, 16], [-100, 0], { ...clamp, easing: back }) + Math.sin(f / 18) * 10}deg)` }}>
          <EdayLogo width={300} />
        </div>
      </div>
      <Text3D text="la revisamos" y={520} size={120} color="#FFFFFF" at={s(1.2)} enter="flip" />
      <Text3D text="y mantenimiento" y={650} size={100} color={CMYK.y} at={s(2.2)} enter="swing" />
      <Center top={760} style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: "#FFFFFF", ...outline(6), opacity: pop(f, s(2.6)) }}>
        {EDAY_CONTACT.slogan}
      </Center>
    </AbsoluteFill>
  );
};

// ---------- Close: WhatsApp, next video, follow ----------
const WhatsCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0, 1.5, 5.6]} look={[0, 1.4, 0]}>
        <Toy position={[-0.9, 0, 0]} {...TECH} anim="wave" />
        <Toy position={[0.9, 0, 0]} {...OFFICE} anim="jump" phase={4} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 250, translate: "-50% -50%", scale: String(pop(f, 0)) }}>
        <EdayLogo width={260} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% -50%", perspective: 1200 }}>
        <div style={{ transform: `rotateX(${interpolate(f, [2, 16], [90, 0], { ...clamp, easing: back })}deg)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, background: "#25D366", borderRadius: 34, padding: "26px 50px", boxShadow: "0 14px 0 #128C4A, 0 30px 50px rgba(0,0,0,0.3)" }}>
          <div style={{ fontFamily: heavy, fontSize: 84, color: "#FFFFFF", ...outline(4) }}>WHATSAPP</div>
          {EDAY_CONTACT.whatsapp.map((n, k) => (
            <div key={n} style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: "#FFFFFF", opacity: pop(f, 10 + k * 5) }}>
              {n}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
const ProximoCara: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.4 + f * 0.015, 5.4, 2.2, [0, 0.8, 0])} look={[0, 1.0, 0]}>
        <Copier3D position={[0, 0, 0]} body={RETRO} />
        {Array.from({ length: 6 }, (_, k) => (
          <mesh key={k} position={[Math.sin(k * 2) * 1.2, 2.6 - ((f * 0.03 + k * 0.45) % 2.6), Math.cos(k * 2) * 0.8]} rotation={[0, f * 0.1 + k, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.03, 20]} />
            <M c="#F3CF6A" m={0.6} r={0.3} />
          </mesh>
        ))}
      </World>
      <OldFilm />
      <Center top={250} style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>En el próximo video</Center>
      <Text3D text="la que casi nadie" y={430} size={110} color="#FFFFFF" at={4} enter="flip" />
      <Text3D text="podía comprar" y={570} size={130} color={CMYK.y} at={12} enter="swing" />
      <Emo e="💸" x={850} y={760} size={130} at={20} spin />
    </AbsoluteFill>
  );
};
const FinalSigue: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.5, 6.0]} look={[0, 1.6, 0]}>
        <Toy position={[-1.1, 0, 0]} {...TECH} anim="wave" />
        <Toy position={[0, 0, -0.2]} {...BOSS} anim="jump" phase={3} />
        <Toy position={[1.1, 0, 0]} {...OFFICE} anim="wave" phase={7} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", scale: String(pop(f, 0)) }}>
        <EdayLogo width={300} />
      </div>
      <Text3D text="¡síguenos!" y={580} size={150} color={CMYK.y} at={4} enter="spin" />
      <Center top={690} style={{ fontFamily: sans, fontWeight: 800, fontSize: 44, color: "#FFFFFF", ...outline(6), opacity: pop(f, 12) }}>
        WhatsApp {EDAY_CONTACT.whatsapp.join(" · ")}
      </Center>
    </AbsoluteFill>
  );
};

// Gift timings (relative to the TrucoHoja shot, which starts on "deja").
const GIFT = cutsAt(7, ["deja"]);
const g0 = WORDS[7].find((w) => bare(w.w) === "deja")?.start ?? 0;
GT.rejillas = 0.1;
GT.espacio = wordAt(7, "déjale", g0);
GT.apagar = wordAt(7, "apágala", g0);

export const EdayExtintor = makeSerieVideo({
  voice,
  voiceFolder: "eday-extintor",
  rate: 1.2,
  listOf: 1,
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
  cycle: ["iris", "whip", "cube", "flash", "slide", "zoom", "clock", "push", "flip", "wipe"],
  steps: [
    { name: "Gancho", shots: shotsOf(0, [PrimeraCopiadora, ConExtintor, NoAdorno, TrucoFinal], ["venía", "Y", "Quédate"]) },
    { name: "La novedad", shots: shotsOf(1, [Ano1959, Xerox914, PapelNormal, UnBoton, OficinasLocas], ["Xerox", "primera", "con", "Las"]) },
    { name: "El problema", shots: shotsOf(2, [UnProblema, MuchoCalor, AVeces, EnLlamas], ["por", "que", "se"]) },
    { name: "El extintor", shots: shotsOf(3, [LaSolucion, EnLaCaja, Eliminador], ["Meter", "al"]) },
    { name: "Seguir", shots: [{ C: SigueHistorias }] },
    { name: "El giro", shots: shotsOf(5, [LoMasLoco, Ceros, Activista, TresVeces], ["se", "Y", "tres"]) },
    { name: "Hoy", shots: shotsOf(6, [YaNoSePrenden, ElFusor, NoRespira], ["pero", "si"]) },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: GIFT[0] }, { C: TrucoHoja, w: GIFT[1] + 100 / 30 }] },
    { name: "Venta", shots: shotsOf(8, [RuidosRaros, Revisamos], ["en"]) },
    { name: "Próximo video", shots: shotsOf(9, [WhatsCard, ProximoCara, FinalSigue], ["Y", "Síguenos"]) },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniEdayExtintor: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0, 2.0, 4.8]} look={[0, 1.25, 0]} ambient={1.1}>
      <Copier3D position={[0.6, 0, -0.3]} rotY={-0.4} body={RETRO} />
      <Flames position={[0.6, 1.4, -0.3]} scale={1.1} />
      <Extinguisher3D position={[-0.9, 0, 0.6]} scale={0.9} rot={[0, 0.5, 0]} />
      <Smoke origin={[0.6, 2.2, -0.3]} start={-60} size={0.14} />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.75) 0%, rgba(20,20,28,0.4) 40%, rgba(20,20,28,0) 55%)" }} />
    <Center top={200} style={{ ...big(110) }}>La fotocopiadora</Center>
    <Center top={330} style={{ ...big(110) }}>que venía con</Center>
    <Center top={460} style={{ ...big(170, "#FF4A3A") }}>¡extintor!</Center>
    <Center top={650} style={{ fontFamily: sans, fontWeight: 800, fontSize: 56, color: "#F3CF6A", ...outline(6) }}>Historia real de 1959</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={240} />
    </div>
  </AbsoluteFill>
);
