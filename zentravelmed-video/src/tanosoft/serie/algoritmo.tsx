// TanoSoft · "¿Qué es un algoritmo?" — explained with an arepa recipe.
// Series structure with new words; worlds: a Colombian kitchen with a budare, a recipe notebook,
// a short-video feed, a shop that repeats the same steps every day (sales: software a tu medida).
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-algoritmo.json";
import { Phone } from "../frontback/telefono";
import { CHEF, Clock } from "../frontback/restaurante";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { KID } from "../html/casa";
import { CodeCard } from "../html/web";
import { Confetti, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../led/kit3d";
import { GiftOpen, MindBlown } from "./apis";
import { GiftBox, Sky, Tag, World } from "./escenarios";
import { Arepa } from "./primer";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const COOK = { shirt: T.rose, hair: "#3A2618", skin: "#C98B5E" } as const;
const ROBOT = { shirt: "#9AA3AB", helmet: "#C7CDD2", hair: "#9AA3AB", skin: "#D5DBE0", glasses: true } as const;

// ---------- Kitchen props ----------
const Budare: React.FC<{ position?: V3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 0.45, 0]}>
      <boxGeometry args={[2.2, 0.9, 1.0]} />
      <meshStandardMaterial color="#E9E2D8" />
    </mesh>
    <mesh position={[0, 0.93, 0]}>
      <cylinderGeometry args={[0.8, 0.8, 0.06, 40]} />
      <meshStandardMaterial color="#1B1B1F" roughness={0.5} metalness={0.4} />
    </mesh>
    <pointLight position={[0, 0.7, 0.8]} color="#FF8A2A" intensity={2} distance={2} />
  </group>
);

const Bowl: React.FC<{ position?: V3; fill?: number }> = ({ position = [0, 0, 0], fill = 0 }) => (
  <group position={position}>
    <mesh position={[0, 0.25, 0]}>
      <sphereGeometry args={[0.5, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
      <meshStandardMaterial color="#9EC5E8" side={THREE.DoubleSide} />
    </mesh>
    {fill > 0 ? (
      <mesh position={[0, 0.06 + fill * 0.16, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.25 + fill * 0.22, 32]} />
        <meshStandardMaterial color="#F0D9A8" roughness={0.9} />
      </mesh>
    ) : null}
  </group>
);

const FlourBag: React.FC<{ position: V3; rotation?: V3 }> = ({ position, rotation = [0, 0, 0] }) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <boxGeometry args={[0.36, 0.5, 0.2]} />
      <meshStandardMaterial color="#F3CF6A" />
    </mesh>
    <mesh position={[0, 0.02, 0.105]}>
      <planeGeometry args={[0.26, 0.18]} />
      <meshBasicMaterial color={T.wine} />
    </mesh>
  </group>
);
const Jug: React.FC<{ position: V3; rotation?: V3 }> = ({ position, rotation = [0, 0, 0] }) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <cylinderGeometry args={[0.14, 0.17, 0.42, 20]} />
      <meshStandardMaterial color="#BFE6FF" transparent opacity={0.75} />
    </mesh>
  </group>
);
const Salt: React.FC<{ position: V3; rotation?: V3 }> = ({ position, rotation = [0, 0, 0] }) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <cylinderGeometry args={[0.07, 0.08, 0.22, 16]} />
      <meshStandardMaterial color="#FFFFFF" />
    </mesh>
    <mesh position={[0, 0.13, 0]}>
      <sphereGeometry args={[0.075, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
      <meshStandardMaterial color="#C7CDD2" metalness={0.6} />
    </mesh>
  </group>
);

const Kitchen: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <>
    <mesh position={[0, 1.6, -1.4]}>
      <boxGeometry args={[8, 3.2, 0.1]} />
      <meshStandardMaterial color="#9ED3C0" />
    </mesh>
    {/* tiles */}
    {Array.from({ length: 24 }, (_, i) => (
      <mesh key={i} position={[-2.75 + (i % 12) * 0.5, 1.3 + Math.floor(i / 12) * 0.5, -1.34]}>
        <planeGeometry args={[0.46, 0.46]} />
        <meshStandardMaterial color={(i + Math.floor(i / 12)) % 2 ? "#FFFFFF" : "#E3F3EA"} />
      </mesh>
    ))}
    {children}
  </>
);

// ---------- 1. Hook ----------
const ArepasHook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World env="arena" cam={[0.3, 2.2, 4.4]} look={[0, 1.0, 0]}>
      <Kitchen>
        <Budare />
        {[-0.36, 0.36].map((x, i) => (
          <Arepa key={x} position={[x, 1.01, 0.05 * i]} done={0.6 + 0.4 * ramp(f, 0, 50)} />
        ))}
        <Smoke origin={[0.6, 1.05, 0.2]} size={0.08} count={5} loop={40} color="#F5F1EA" seed="h1" />
        <Toy position={[0, 0, -0.85]} {...COOK} anim="work" />
      </Kitchen>
    </World>
  );
};

const AlgoWord: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <div style={{ position: "absolute", top: 640, left: 0, right: 0, textAlign: "center", ...big(170), scale: String(interpolate(f, [0, 6], [2.4, 1], clamp)) }}>algoritmo</div>
      {["1.", "2.", "3.", "4.", "5."].map((n, i) => (
        <div key={n} style={{ position: "absolute", left: 140 + (i % 2) * 520, top: 880 + i * 70, fontFamily: mono, fontSize: 40, color: "#FFFFFF", opacity: 0.4 * pop(f, 4 + i * 3), ...outline(4) }}>
          {n} ______
        </div>
      ))}
    </AbsoluteFill>
  );
};

const FourArepas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      {[1, 2, 3, 4].map((n, i) => {
        const p = pop(f, 4 + i * 8);
        return (
          <div key={n} style={{ position: "absolute", left: 80 + (i % 2) * 470, top: 560 + Math.floor(i / 2) * 400, width: 450, height: 350, display: "flex", alignItems: "center", justifyContent: "center", opacity: p, scale: String(0.4 + 0.6 * p), rotate: `${(i % 2 ? 1 : -1) * 4}deg` }}>
            <div style={{ width: 300, height: 300, borderRadius: 150, background: "radial-gradient(circle at 40% 35%, #F7E3B8 0%, #E6BF7E 60%, #C99653 100%)", border: `8px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(150) }}>{n}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", ...big(100), opacity: pop(f, 2) }}>4 ideas</div>
    </AbsoluteFill>
  );
};

const GiftCounter: React.FC = () => (
  <World env="lila" cam={[0, 1.8, 4.4]} look={[0, 0.9, 0]}>
    <GiftBox wiggle scale={1.1} />
    <Sparks origin={[0, 1.4, 0]} loop={16} count={12} color="#F3CF6A" seed="ga" speed={0.05} />
  </World>
);

const ToolsTease: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 150 + i * 420, top: 680, width: 360, height: 360, borderRadius: 70, background: i ? "#F39B3A" : "#2B6CB0", filter: "blur(14px)", opacity: pop(f, 2 + i * 6) }} />
      ))}
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", fontSize: 170, opacity: pop(f, 10) }}>🔒</div>
      <div style={{ position: "absolute", top: 430, left: 0, right: 0, textAlign: "center", ...big(90, "#F3CF6A"), opacity: pop(f, 4) }}>2 herramientas gratis</div>
      <div style={{ position: "absolute", top: 1110, left: 0, right: 0, textAlign: "center", ...big(70), opacity: pop(f, 14) }}>al final</div>
    </AbsoluteFill>
  );
};

// ---------- Idea 1: a list of steps; inputs → output ----------
const STEPS = ["Agua tibia y sal", "Agrega la harina", "Amasa", "Forma la arepa", "Al budare"];
const RecipeNotebook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <div style={{ position: "absolute", left: 120, right: 120, top: 380, height: 900, background: "#FFFFFF", borderRadius: 14, rotate: "-2deg", boxShadow: "0 30px 60px rgba(0,0,0,0.3)", backgroundImage: "repeating-linear-gradient(180deg, transparent 0px, transparent 88px, #CFE0F2 88px, #CFE0F2 91px)", backgroundPosition: "0 60px" }}>
        <div style={{ position: "absolute", left: 80, top: 0, bottom: 0, width: 4, background: "#F39BB2" }} />
        <div style={{ padding: "48px 40px 0 120px", fontFamily: serif, fontWeight: 800, fontSize: 64, color: T.wine }}>Receta: arepa</div>
        {STEPS.map((s, i) => (
          <div key={s} style={{ position: "absolute", left: 120, top: 190 + i * 91, fontFamily: sans, fontSize: 48, color: INK, opacity: pop(f, 10 + i * 12), translate: `${(1 - pop(f, 10 + i * 12)) * 60}px 0px` }}>
            <b style={{ color: T.rose }}>{i + 1}.</b> {s}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const IngredientsIn: React.FC = () => {
  const f = useCurrentFrame();
  const drop = (at: number) => ramp(f, at, at + 14);
  const items: { C: React.FC<{ position: V3; rotation?: V3 }>; x: number; at: number }[] = [
    { C: FlourBag, x: -1.3, at: 10 },
    { C: Jug, x: 0, at: 30 },
    { C: Salt, x: 1.3, at: 48 },
  ];
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0, 2.4, 4.8]} look={[0, 0.9, 0]}>
        <Kitchen>
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[3.4, 0.8, 1.2]} />
            <meshStandardMaterial color="#B07A4A" />
          </mesh>
          <Bowl position={[0, 0.8, 0.1]} fill={ramp(f, 20, 70)} />
          {items.map(({ C, x, at }) => {
            const t = drop(at);
            return t < 1 ? <C key={x} position={[x * (1 - t), 2.4 - t * 1.4, 0.1]} rotation={[0, 0, (x > 0 ? 1 : -1) * t * 1.8]} /> : null;
          })}
        </Kitchen>
      </World>
      <Tag x={540} y={560} text="Entradas" at={4} bg="#2B6CB0" color="#FFFFFF" size={52} />
    </AbsoluteFill>
  );
};

const ArepaOut: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [4, 16], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.6, 3.4]} look={[0, 1.2, 0]}>
        <group position={[0, 0.6 + up * 0.7, 0]} rotation={[0.9 - up * 0.4, f * 0.05, 0]} scale={1.6}>
          <Arepa position={[0, 0, 0]} done={1} />
        </group>
        <Sparks origin={[0, 1.3, 0]} start={10} count={24} color="#F3CF6A" seed="ao2" speed={0.07} />
      </World>
      <Tag x={540} y={600} text="Salida" at={8} bg="#3E7C6B" color="#FFFFFF" size={52} />
    </AbsoluteFill>
  );
};

// ---------- Idea 2: order matters ----------
const Shuffle: React.FC = () => {
  const f = useCurrentFrame();
  const order = f < 22 ? [0, 1, 2, 3, 4] : [4, 2, 0, 3, 1];
  const p = ramp(f, 22, 34);
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      {STEPS.map((s, i) => {
        const from = i;
        const to = order.indexOf(i);
        const y = 520 + (from + (to - from) * p) * 150;
        return (
          <div key={s} style={{ position: "absolute", left: 160, right: 160, top: y, height: 120, background: f > 22 ? (to === from ? "#FFFFFF" : "#FBD9E2") : "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 20, display: "flex", alignItems: "center", padding: "0 30px", fontFamily: sans, fontWeight: 700, fontSize: 44, color: INK, rotate: `${f > 22 ? Math.sin(f / 2 + i) * 2 : 0}deg` }}>
            {i + 1}. {s}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const WrongOrder: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 6, 30);
  return (
    <World env="arena" cam={[0.4, 2.2, 4.4]} look={[0, 1.0, 0]}>
      <Kitchen>
        <Budare />
        <FlourBag position={[0.2 - t * 0.2, 1.7 - t * 0.2, 0.1]} rotation={[0, 0, Math.PI * 0.75 * t]} />
        {Array.from({ length: 24 }, (_, i) => {
          const tt = Math.max(0, Math.min(1, (f - 12 - i * 1.2) / 14));
          return tt > 0 ? (
            <mesh key={i} position={[(random(`fx${i}`) - 0.5) * 0.9, 1.55 - tt * 0.6, (random(`fz${i}`) - 0.5) * 0.6]}>
              <sphereGeometry args={[0.04, 6, 6]} />
              <meshStandardMaterial color="#F0D9A8" />
            </mesh>
          ) : null;
        })}
        <Smoke origin={[0, 1.0, 0]} start={20} size={0.3} count={8} loop={40} color="#EDE6DA" seed="wo" />
        <Toy position={[0.9, 0, -0.7]} rotY={-0.4} {...COOK} mood="shock" anim="shake" />
      </Kitchen>
    </World>
  );
};

const Desastre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="rosa" cam={[0.2, 1.8, 4.2]} look={[0, 1.1, 0]}>
        <Budare position={[0, 0, -0.3]} />
        <Smoke origin={[0, 1.0, -0.3]} size={0.35} count={10} loop={30} color="#6E6268" seed="ds" />
        <Toy position={[-0.9, 0, 0.5]} rotY={0.5} {...COOK} mood="shock" anim="shake" />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center" }}>
        <div style={{ ...big(110, "#EF4444"), border: "12px solid #EF4444", borderRadius: 24, padding: "6px 30px", background: "rgba(27,18,32,0.9)", rotate: "-7deg", WebkitTextStroke: "0px", opacity: f >= 10 ? 1 : 0, scale: String(interpolate(f, [10, 16], [2.6, 1], clamp)) }}>¡DESASTRE!</div>
      </div>
    </AbsoluteFill>
  );
};

const CodeError: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="boveda" />
      <CodeCard top={560} w={980} lines={['alert("Hola, " + nombre)', 'let nombre = "Laura"']} start={-99} size={42} file="orden al revés" />
      <div style={{ position: "absolute", left: 50, right: 50, top: 840, background: "#3A1418", border: "4px solid #EF4444", borderRadius: 18, padding: "20px 26px", fontFamily: mono, fontSize: 32, color: "#FFB3B3", opacity: pop(f, 10) }}>
        ✖ Uncaught ReferenceError: Cannot access 'nombre' before initialization
      </div>
    </AbsoluteFill>
  );
};

// ---------- Idea 3: each step must be clear, and must know when to stop ----------
const RobotReads: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0.3, 1.7, 4.6]} look={[0, 1.1, 0]}>
        <Toy position={[0, 0, 0]} {...ROBOT} anim={f > 30 ? "shrug" : "idle"} />
        <mesh position={[0.5, 1.0, 0.55]} rotation={[-0.3, -0.3, 0]}>
          <boxGeometry args={[0.5, 0.65, 0.02]} />
          <meshStandardMaterial color="#FFFFFF" />
        </mesh>
      </World>
      <Tag x={540} y={560} text="Pasos clarísimos" at={6} bg={INK} color="#F3CF6A" size={50} />
    </AbsoluteFill>
  );
};

const Speech: React.FC<{ text: string; ok: boolean; at: number }> = ({ text, ok, at }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", flexDirection: "column", alignItems: "center", opacity: p, scale: String(0.5 + 0.5 * p) }}>
      <div style={{ background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 40, padding: "30px 50px", fontFamily: sans, fontWeight: 700, fontSize: 70, color: INK }}>{text}</div>
      <div style={{ marginTop: 40, width: 200, height: 200, borderRadius: 100, background: ok ? T.green : "#EF4444", color: "#FFFFFF", fontSize: 130, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", border: `8px solid ${INK}`, opacity: pop(f, at + 14), scale: String(0.4 + 0.6 * pop(f, at + 14)) }}>{ok ? "✓" : "✗"}</div>
    </div>
  );
};
const Poquito: React.FC = () => (
  <AbsoluteFill>
    <Sky env="rosa" />
    <Speech text="un poquito de sal" ok={false} at={2} />
  </AbsoluteFill>
);
const Cucharadita: React.FC = () => (
  <AbsoluteFill>
    <Sky env="menta" />
    <Speech text="1 cucharadita de sal" ok at={2} />
  </AbsoluteFill>
);

const FlipLoop: React.FC = () => {
  const f = useCurrentFrame();
  const flip = Math.floor(f / 14);
  const rot = ((f % 14) / 14) * Math.PI;
  const done = Math.min(1, flip / 3 + 0.2);
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.2, 2.2, 3.6]} look={[0, 1.0, 0]}>
        <Budare />
        <group position={[0, 1.01 + Math.sin(rot) * 0.4, 0]} rotation={[rot, 0, 0]}>
          <Arepa position={[0, 0, 0]} done={done} />
        </group>
        <Smoke origin={[0, 1.05, 0]} size={0.12} count={6} loop={36} color="#F5F1EA" seed="fl" />
      </World>
      <div style={{ position: "absolute", left: 140, right: 140, top: 430, height: 56, borderRadius: 28, background: "#FFFFFF", border: `6px solid ${INK}`, overflow: "hidden" }}>
        <div style={{ width: `${done * 100}%`, height: "100%", background: "linear-gradient(90deg, #F0D9A8, #C99653)" }} />
      </div>
      <div style={{ position: "absolute", top: 510, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 46, color: "#FFFFFF", ...outline(6) }}>{done >= 1 ? "¡Dorada! Paramos ✓" : "¿Dorada? Todavía no…"}</div>
    </AbsoluteFill>
  );
};

const LoopCode: React.FC = () => (
  <AbsoluteFill>
    <Sky env="lila" />
    <CodeCard top={600} w={980} lines={["mientras no esté dorada:", "    voltear la arepa", "servir"]} start={2} speed={2} size={52} file="saber cuándo parar" glow={[0]} />
  </AbsoluteFill>
);

// ---------- Follow: a giant button ----------
const BigButton: React.FC = () => {
  const f = useCurrentFrame();
  const at = 40;
  const press = interpolate(f, [at, at + 4, at + 12], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0.3, 2.0, 4.6]} look={[0, 0.9, 0]}>
        <mesh position={[0.5, 0.3, 0]}>
          <cylinderGeometry args={[0.7, 0.75, 0.6, 40]} />
          <meshStandardMaterial color="#3A3340" />
        </mesh>
        <mesh position={[0.5, 0.68 - press * 0.12, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.2, 40]} />
          <meshStandardMaterial color={f > at ? T.green : T.rose} emissive={f > at ? T.green : T.rose} emissiveIntensity={0.3} />
        </mesh>
        <Toy position={[-0.6, 0, 0.3]} rotY={1.1} {...KID} anim={f > at + 6 ? "jump" : "point"} />
        {f > at ? <Confetti count={30} area={2} top={3.5} /> : null}
      </World>
      <Tag x={620} y={800} text={f > at ? "Siguiendo ✓" : "Seguir"} at={4} bg={f > at ? T.green : T.wine} color="#FFFFFF" size={54} />
    </AbsoluteFill>
  );
};

// ---------- Idea 4: the feed algorithm ----------
const MindBlownLila: React.FC = () => <MindBlown env="lila" />;

const FEED = [
  { e: "🐶", c: "#F3CF6A", t: "perritos" },
  { e: "⚽", c: "#8FD3B4", t: "fútbol" },
  { e: "🍳", c: "#F39BB2", t: "recetas" },
  { e: "🎸", c: "#9EC5E8", t: "música" },
  { e: "🐶", c: "#F3CF6A", t: "más perritos" },
];
const FeedScreen: React.FC = () => {
  const f = useCurrentFrame();
  const y = -Math.floor(f / 18) * 900 - interpolate(f % 18, [12, 18], [0, 900], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: INK }}>
      <div style={{ translate: `0px ${Math.max(y, -900 * (FEED.length - 1))}px` }}>
        {FEED.map((v, i) => (
          <div key={i} style={{ height: 900, background: v.c, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: sans }}>
            <div style={{ fontSize: 260 }}>{v.e}</div>
            <div style={{ fontWeight: 700, fontSize: 46, color: INK }}>{v.t}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 24, bottom: 160, display: "flex", flexDirection: "column", gap: 30, fontSize: 60 }}>
        <div>❤️</div>
        <div>💬</div>
      </div>
    </div>
  );
};
const FeedPhone: React.FC = () => (
  <AbsoluteFill>
    <Sky env="azul" />
    <Phone top={400} tilt={-6} front={<FeedScreen />} />
  </AbsoluteFill>
);

const Decision: React.FC = () => {
  const f = useCurrentFrame();
  const box = (text: string, x: number, y: number, at: number, bg = "#FFFFFF", color = INK) => (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", background: bg, color, border: `6px solid ${INK}`, borderRadius: 22, padding: "20px 30px", fontFamily: sans, fontWeight: 700, fontSize: 46, opacity: pop(f, at), scale: String(0.5 + 0.5 * pop(f, at)), whiteSpace: "nowrap" }}>{text}</div>
  );
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M540 640 L300 900 M540 640 L780 900 M300 960 L300 1130 M780 960 L780 1130" stroke={INK} strokeWidth={8} strokeDasharray="1000" strokeDashoffset={1000 - ramp(f, 10, 40) * 1000} fill="none" />
      </svg>
      {box("¿Te gustó el video? 🐶", 540, 600, 2, "#F3CF6A")}
      {box("Sí", 300, 930, 16, T.green, "#FFFFFF")}
      {box("No", 780, 930, 20, "#EF4444", "#FFFFFF")}
      {box("Más perritos", 300, 1160, 30)}
      {box("Otra cosa", 780, 1160, 34)}
    </AbsoluteFill>
  );
};

// ---------- The gift ----------
const PSEINT = ["Algoritmo HacerArepa", '    Escribir "Mezcla agua tibia y sal"', '    Escribir "Agrega la harina y amasa"', '    Escribir "Forma la arepa"', '    Escribir "Al budare y voltéala"', '    Escribir "¡A comer!"', "FinAlgoritmo"];
const GiftSheet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <div style={{ position: "absolute", left: 50, right: 50, top: 290, background: "#FFFFFF", borderRadius: 28, padding: "34px 34px 30px", boxShadow: "0 40px 80px rgba(0,0,0,0.3)", fontFamily: sans }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 60, color: T.wine }}>La arepa como algoritmo</div>
        <div style={{ marginTop: 20, background: "#1A1420", borderRadius: 18, padding: "22px 24px", fontFamily: mono, fontSize: 30, lineHeight: 1.45, color: "#F3EADC", whiteSpace: "pre" }}>
          {PSEINT.map((l, i) => (
            <div key={i} style={{ opacity: pop(f, 4 + i * 3), color: /^(Algoritmo|FinAlgoritmo)/.test(l.trim()) ? "#F08AA0" : l.includes('"') ? "#A8D8A0" : "#F3EADC" }}>
              {l}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 26, fontSize: 40, fontWeight: 700, color: INK }}>Practica gratis y en español:</div>
        {[
          { n: "PSeInt", u: "pseint.sourceforge.net", d: "pseudocódigo como este" },
          { n: "Scratch", u: "scratch.mit.edu", d: "programa con bloques" },
        ].map((t, i) => (
          <div key={t.n} style={{ marginTop: 18, display: "flex", gap: 18, alignItems: "baseline", opacity: pop(f, 30 + i * 8) }}>
            <div style={{ fontSize: 40, fontWeight: 700, color: i ? "#E07A3A" : "#2B6CB0" }}>{t.n}</div>
            <div style={{ fontSize: 30, fontFamily: mono, color: "#1E4478", fontWeight: 700 }}>{t.u}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Sales: a business that repeats the same steps ----------
const SHOP = { shirt: "#3E7C6B", hair: "#B07A3A", skin: "#F1C9A5" } as const;
const Repetitive: React.FC = () => {
  const f = useCurrentFrame();
  const papers = Math.min(8, Math.floor(f / 10) + 1);
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.3, 2.0, 5.0]} look={[0, 1.1, 0]}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[2.0, 1.0, 0.8]} />
          <meshStandardMaterial color="#B07A4A" />
        </mesh>
        {Array.from({ length: papers }, (_, i) => (
          <mesh key={i} position={[0.45, 1.01 + i * 0.03, 0.05]} rotation={[-Math.PI / 2, 0, (random(`pp${i}`) - 0.5) * 0.4]}>
            <planeGeometry args={[0.4, 0.5]} />
            <meshStandardMaterial color="#FFFFFF" side={THREE.DoubleSide} />
          </mesh>
        ))}
        <Toy position={[-0.3, 0, -0.75]} {...SHOP} mood="sad" anim="work" />
        <Clock position={[0.9, 2.3, -1.2]} speed={10} scale={0.9} />
        <mesh position={[0, 1.6, -1.3]}>
          <boxGeometry args={[4, 3.2, 0.1]} />
          <meshStandardMaterial color="#6B4A52" />
        </mesh>
      </World>
      <Tag x={540} y={560} text="Todos los días lo mismo" at={6} bg={INK} color="#F3CF6A" size={48} />
    </AbsoluteFill>
  );
};

const NotebookToApp: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 10, 30);
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <div style={{ position: "absolute", left: 200, right: 200, top: 560, height: 700, background: "#FFFFFF", borderRadius: 16, rotate: `${-4 * (1 - t)}deg`, opacity: 1 - t, scale: String(1 - t * 0.4), boxShadow: "0 20px 40px rgba(0,0,0,0.3)", padding: 40, boxSizing: "border-box", fontFamily: "'Segoe Print', cursive", fontSize: 40, color: "#3A3A8A", lineHeight: 1.7 }}>
        <div>pedido 1 ... ✓</div>
        <div>pedido 2 ... ✓</div>
        <div>pedido 3 ... ?</div>
        <div>pedido 4 ...</div>
      </div>
      <div style={{ position: "absolute", inset: 0, opacity: t, scale: String(0.6 + 0.4 * t) }}>
        <Phone top={420} scale={0.95} front={<AppDone />} />
      </div>
    </AbsoluteFill>
  );
};
const AppDone: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", fontFamily: sans }}>
    <div style={{ background: T.wine, color: "#FFFFFF", padding: "70px 30px 26px", fontSize: 50, fontWeight: 700 }}>📋 Mis pedidos</div>
    {["Pedido 1", "Pedido 2", "Pedido 3", "Pedido 4"].map((p, i) => (
      <div key={p} style={{ margin: "22px 26px 0", padding: "24px", borderRadius: 18, background: "#F4F1F5", fontSize: 36, color: INK, display: "flex", justifyContent: "space-between" }}>
        {p}
        <span style={{ color: i < 3 ? T.green : "#9A8F94", fontWeight: 700 }}>{i < 3 ? "✓ listo" : "en camino"}</span>
      </div>
    ))}
  </div>
);

const TEAM = [
  { shirt: T.wine, hair: "#151515", skin: "#C98B5E", glasses: true },
  { shirt: "#2B6CB0", hair: "#B07A3A", skin: "#F1C9A5" },
  { shirt: "#E07A3A", hair: "#3A2618", skin: "#E7B58C" },
] as const;
const MeasureApp: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.3 - f * 0.008, 6.0, 2.2)} look={[0, 1.4, 0]}>
        <mesh position={[0, 1.6, -0.4]}>
          <boxGeometry args={[1.3, 2.3, 0.15]} />
          <meshStandardMaterial color="#1B1B1F" />
        </mesh>
        <mesh position={[0, 1.6, -0.32]}>
          <planeGeometry args={[1.1, 2.0]} />
          <meshBasicMaterial color={T.beige} />
        </mesh>
        {/* tape measure along the side of the giant phone */}
        <mesh position={[0.78, 0.45 + ramp(f, 6, 40) * 1.15, -0.3]}>
          <boxGeometry args={[0.08, Math.max(0.01, ramp(f, 6, 40) * 2.3), 0.01]} />
          <meshStandardMaterial color="#F3CF6A" />
        </mesh>
        {TEAM.map((m, i) => (
          <Toy key={i} position={[-1.2 + i * 1.2, 0, 0.7]} rotY={Math.PI + (i - 1) * 0.4} {...m} anim={i === 1 ? "point" : "work"} phase={i * 5} />
        ))}
      </World>
      <Tag x={540} y={520} text="Diseñado a tu medida" at={8} bg={T.wine} color="#FFFFFF" size={52} />
    </AbsoluteFill>
  );
};

// ---------- Next video: if… then… ----------
const IfThen: React.FC = () => {
  const f = useCurrentFrame();
  const rain = f > 20;
  return (
    <AbsoluteFill>
      <Sky env={rain ? "boveda" : "azul"} />
      {rain
        ? Array.from({ length: 40 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: random(`rx${i}`) * 1080, top: ((f * 26 + random(`ry${i}`) * 1920) % 1920) - 60, width: 6, height: 60, borderRadius: 3, background: "#BFE6FF", opacity: 0.7 }} />
          ))
        : null}
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 50, color: "#FFFFFF", ...outline(8) }}>En el próximo video</div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", ...big(130, "#F3CF6A"), opacity: pop(f, 4) }}>SI llueve…</div>
      <div style={{ position: "absolute", top: 700, left: 0, right: 0, textAlign: "center", ...big(110), opacity: pop(f, 30) }}>ENTONCES</div>
      <div style={{ position: "absolute", top: 860, left: 0, right: 0, textAlign: "center", fontSize: 260, opacity: pop(f, 40), rotate: `${Math.sin(f / 6) * 8}deg` }}>☂️</div>
    </AbsoluteFill>
  );
};

const OutroCocina: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.5, 6.0]} look={[0, 1.7, 0]}>
        <Toy position={[-0.8, 0, 0]} {...COOK} anim="wave" />
        <Toy position={[0.8, 0, 0]} {...CHEF} anim="jump" phase={4} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", top: 360, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: pop(f, 2) }}>
        <TanoMark size={190} />
      </div>
      <div style={{ position: "absolute", top: 590, left: 0, right: 0, textAlign: "center", ...big(110), opacity: pop(f, 6) }}>TanoSoft</div>
      <div style={{ position: "absolute", top: 710, left: 0, right: 0, textAlign: "center", ...big(68, "#F3CF6A"), opacity: pop(f, 12) }}>Software a tu medida</div>
    </AbsoluteFill>
  );
};

export const TanoAlgoritmo = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-algoritmo",
  rate: 1.2,
  listOf: 4,
  giftStep: 6,
  steps: [
    { name: "Gancho", shots: [{ C: ArepasHook, w: 53 }, { C: AlgoWord, w: 33 }, { C: FourArepas, w: 57 }, { C: GiftCounter, w: 54 }, { C: ToolsTease, w: 53 }] },
    { name: "1 Pasos", n: 1, shots: [{ C: RecipeNotebook, w: 104 }, { C: IngredientsIn, w: 87 }, { C: ArepaOut, w: 69 }] },
    { name: "2 Orden", n: 2, shots: [{ C: Shuffle, w: 56 }, { C: WrongOrder, w: 74 }, { C: Desastre, w: 73 }, { C: CodeError, w: 53 }] },
    { name: "3 Claro", n: 3, shots: [{ C: RobotReads, w: 83 }, { C: Poquito, w: 60 }, { C: Cucharadita, w: 63 }, { C: FlipLoop, w: 52 }, { C: LoopCode, w: 52 }] },
    { name: "Seguir", shots: [{ C: BigButton, w: 118 }] },
    { name: "4 Feed", n: 4, shots: [{ C: MindBlownLila, w: 59 }, { C: FeedPhone, w: 93 }, { C: Decision, w: 104 }] },
    { name: "Regalo", hold: 75, shots: [{ C: GiftOpen, w: 50 }, { C: GiftSheet, w: 293 }] },
    { name: "Venta", shots: [{ C: Repetitive, w: 101 }, { C: NotebookToApp, w: 54 }, { C: MeasureApp, w: 67 }] },
    { name: "Próximo video", shots: [{ C: IfThen, w: 104 }, { C: OutroCocina, w: 216 }] },
  ],
});
