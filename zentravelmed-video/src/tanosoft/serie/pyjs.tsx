// TanoSoft · "¿Python o JavaScript para empezar?" — a 5-round boxing match.
// Same series structure (hook, gift promise, numbered rounds, follow, gift, next video) with new
// words and new worlds: a boxing ring, a browser playground, a data lab, a comedy stage, a fork in
// the road, a trophy and movie-ticket style gift.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-python-js.json";
import { Finger, Phone } from "../frontback/telefono";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { Desk, KID } from "../html/casa";
import { CodeCard } from "../html/web";
import { Confetti, lerp3, orbit, ramp, Sparks, Toy, V3 } from "../led/kit3d";
import { MindBlown, ProfileScreen } from "./apis";
import { Sky, Tag, World } from "./escenarios";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });

const PY_C = "#3E7C6B";
const JS_C = "#E8B020";
const PY = { shirt: PY_C, hair: "#151515", skin: "#C98B5E" } as const;
const JS = { shirt: JS_C, hair: "#B07A3A", skin: "#F1C9A5" } as const;
const REF = { shirt: "#F5F1EA", tie: "#1B1B1F", hair: "#9A9A9A", skin: "#E7B58C" } as const;

// ---------- 3D props ----------
const Glove: React.FC<{ color: string }> = ({ color }) => (
  <mesh position={[0, -0.02, 0.02]}>
    <sphereGeometry args={[0.16, 16, 12]} />
    <meshStandardMaterial color={color} roughness={0.4} />
  </mesh>
);

const Ring: React.FC<{ mat?: string }> = ({ mat = "#2B6CB0" }) => (
  <group>
    <mesh position={[0, 0.2, 0]}>
      <boxGeometry args={[4.4, 0.4, 4.4]} />
      <meshStandardMaterial color="#1B1B1F" />
    </mesh>
    <mesh position={[0, 0.41, 0]}>
      <boxGeometry args={[4.2, 0.02, 4.2]} />
      <meshStandardMaterial color={mat} roughness={0.8} />
    </mesh>
    {[
      [-2, -2],
      [2, -2],
      [-2, 2],
      [2, 2],
    ].map(([x, z], i) => (
      <mesh key={i} position={[x, 1.0, z]}>
        <cylinderGeometry args={[0.07, 0.07, 1.3, 10]} />
        <meshStandardMaterial color={i % 3 ? "#D5DBE0" : T.rose} metalness={0.5} roughness={0.3} />
      </mesh>
    ))}
    {[0.75, 1.05, 1.35].flatMap((y) =>
      [
        [0, -2, 4, 0],
        [0, 2, 4, 0],
        [-2, 0, 4, Math.PI / 2],
        [2, 0, 4, Math.PI / 2],
      ].map(([x, z, l, r], i) => (
        <mesh key={`${y}${i}`} position={[x, y, z]} rotation={[0, r, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, l, 8]} />
          <meshStandardMaterial color={y === 1.05 ? "#FFFFFF" : T.rose} />
        </mesh>
      )),
    )}
  </group>
);

const Fighters: React.FC<{ winner?: "py" | "js" | "both"; bounce?: boolean }> = ({ winner, bounce = true }) => {
  const f = useCurrentFrame();
  const anim = (who: "py" | "js") => (winner === who || winner === "both" ? "jump" : winner ? "sad" : bounce ? "shake" : "idle");
  const pyAnim = anim("py");
  const jsAnim = anim("js");
  return (
    <group>
      <Toy position={[-0.85 + (bounce && !winner ? Math.sin(f / 5) * 0.08 : 0), 0.42, 0]} rotY={1.2} {...PY} mood={winner === "js" ? "sad" : "happy"} anim={pyAnim === "sad" ? "shrug" : pyAnim} tool={<Glove color={PY_C} />} />
      <Toy position={[0.85 - (bounce && !winner ? Math.sin(f / 5) * 0.08 : 0), 0.42, 0]} rotY={-1.2} {...JS} mood={winner === "py" ? "sad" : "happy"} anim={jsAnim === "sad" ? "shrug" : jsAnim} tool={<Glove color={JS_C} />} phase={7} />
    </group>
  );
};

const Trophy: React.FC<{ position?: V3; spin?: number; scale?: number }> = ({ position = [0, 0, 0], spin = 0, scale = 1 }) => (
  <group position={position} rotation={[0, spin, 0]} scale={scale}>
    <mesh position={[0, 0.1, 0]}>
      <boxGeometry args={[0.7, 0.2, 0.7]} />
      <meshStandardMaterial color="#3A2A2F" />
    </mesh>
    <mesh position={[0, 0.45, 0]}>
      <cylinderGeometry args={[0.08, 0.14, 0.5, 16]} />
      <meshStandardMaterial color="#E2B33C" metalness={0.7} roughness={0.25} />
    </mesh>
    <mesh position={[0, 1.0, 0]}>
      <cylinderGeometry args={[0.45, 0.15, 0.7, 24, 1, true]} />
      <meshStandardMaterial color="#E2B33C" metalness={0.7} roughness={0.25} side={THREE.DoubleSide} />
    </mesh>
    {([-1, 1] as const).map((s) => (
      <mesh key={s} position={[s * 0.48, 1.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.16, 0.04, 8, 20, Math.PI]} />
        <meshStandardMaterial color="#E2B33C" metalness={0.7} roughness={0.25} />
      </mesh>
    ))}
  </group>
);

// ---------- Scoreboard ----------
const Score: React.FC<{ py: number; js: number; at?: number }> = ({ py, js, at = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  const box = (name: string, n: number, c: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 18, background: c, border: `6px solid ${INK}`, borderRadius: 20, padding: "10px 24px" }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", ...outline(5) }}>{name}</div>
      <div style={big(80)}>{n}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", top: 1180, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24, opacity: p, scale: String(0.6 + 0.4 * p) }}>
      {box("Python", py, PY_C)}
      {box("JavaScript", js, JS_C)}
    </div>
  );
};

// ---------- 1. Hook ----------
const Thinking: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0.2, 1.7, 4.6]} look={[0, 1.1, 0]}>
        <Desk position={[-0.45, 0, -0.3]} screen="#F3CF6A" />
        <Toy position={[0.7, 0, 0.35]} rotY={-0.3} {...KID} anim="shrug" />
      </World>
      <div style={{ position: "absolute", top: 420, left: 0, right: 0, textAlign: "center", ...big(120), opacity: pop(f, 4) }}>¿Qué es mejor?</div>
    </AbsoluteFill>
  );
};

const Poster: React.FC = () => {
  const f = useCurrentFrame();
  const sl = (from: number) => interpolate(f, [0, 8], [from, 0], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 960, background: `linear-gradient(180deg, ${PY_C} 0%, #8FD3B4 100%)`, translate: `${sl(-1080)}px 0px` }} />
      <div style={{ position: "absolute", left: 0, top: 960, width: 1080, height: 960, background: `linear-gradient(180deg, #F7E3A6 0%, ${JS_C} 100%)`, translate: `${sl(1080)}px 0px` }} />
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", ...big(170) }}>Python</div>
      <div style={{ position: "absolute", top: 860, left: 0, right: 0, textAlign: "center", ...big(150, "#EF4444"), scale: String(interpolate(f, [6, 12], [3, 1], clamp)), opacity: f >= 6 ? 1 : 0 }}>VS</div>
      <div style={{ position: "absolute", top: 1080, left: 0, right: 0, textAlign: "center", ...big(150) }}>JavaScript</div>
    </AbsoluteFill>
  );
};

const RingIntro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(-0.5 + f * 0.012, 6.6, 3.0)} look={[0, 1.0, 0]} ambient={0.75}>
        <Ring />
        <Fighters />
        <pointLight position={[0, 4.5, 0]} color="#FFFFFF" intensity={20} distance={10} decay={1.2} />
      </World>
      <Tag x={330} y={760} text="Python" at={6} bg={PY_C} color="#FFFFFF" />
      <Tag x={750} y={760} text="JavaScript" at={12} bg={JS_C} color={INK} />
    </AbsoluteFill>
  );
};

const GiftBooks: React.FC = () => {
  const f = useCurrentFrame();
  const books = [PY_C, "#2B6CB0", JS_C, T.rose];
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      {books.map((c, i) => {
        const p = pop(f, 4 + i * 6);
        return (
          <div key={c} style={{ position: "absolute", left: 200 + i * 20, top: 1120 - i * 120 - (1 - p) * 300, width: 680, height: 110, background: c, border: `6px solid ${INK}`, borderRadius: 12, opacity: p, rotate: `${(i % 2 ? 1 : -1) * 3}deg`, display: "flex", alignItems: "center", padding: "0 30px", boxSizing: "border-box" }}>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", ...outline(5) }}>Guía {i + 1}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", ...big(110, "#FFFFFF"), opacity: pop(f, 30) }}>gratis</div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", ...big(96, "#F3CF6A"), opacity: pop(f, 36) }}>y en español</div>
    </AbsoluteFill>
  );
};

// ---------- Round 1: what they are for ----------
const RoundSign: React.FC<{ env?: "lila" | "atardecer" | "noche"; n: number }> = ({ env = "lila", n }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env={env} cam={[0.4, 2.2, 6.2]} look={[0, 1.2, 0]}>
        <Ring mat={env === "noche" ? "#2B6CB0" : T.rose} />
        <Toy position={[0, 0.42, 0.6]} {...REF} anim="wave" />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center" }}>
        <div style={{ background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 24, padding: "14px 50px", ...big(110, INK), WebkitTextStroke: "0px", textShadow: "none", rotate: `${Math.sin(f / 8) * 3}deg`, opacity: pop(f, 2), scale: String(0.5 + 0.5 * pop(f, 2)) }}>ROUND {n}</div>
      </div>
    </AbsoluteFill>
  );
};
const Round1: React.FC = () => <RoundSign n={1} />;

const BrowserFrame: React.FC<{ children: React.ReactNode; url?: string; top?: number; h?: number }> = ({ children, url = "mi-juego.com", top = 440, h = 900 }) => (
  <div style={{ position: "absolute", left: 90, right: 90, top, height: h, borderRadius: 26, overflow: "hidden", background: "#FFFFFF", boxShadow: "0 40px 80px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column" }}>
    <div style={{ height: 60, background: "#2A2430", display: "flex", alignItems: "center", gap: 12, padding: "0 20px", flexShrink: 0 }}>
      {["#C4506A", "#E8C48A", "#8C969F"].map((c) => (
        <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
      ))}
      <div style={{ flex: 1, marginLeft: 12, height: 36, borderRadius: 18, background: "#3A3340", color: "#D8CFD2", fontFamily: sans, fontSize: 22, display: "flex", alignItems: "center", padding: "0 18px" }}>{url}</div>
    </div>
    <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
  </div>
);

const JsButtons: React.FC = () => {
  const f = useCurrentFrame();
  const open = ramp(f, 30, 40);
  const press = (at: number) => interpolate(f, [at, at + 3, at + 9], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <BrowserFrame url="mi-tienda.com">
        <div style={{ padding: 40, fontFamily: sans }}>
          <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 60, color: INK }}>Mi tienda</div>
          {["Ver productos", "Agregar al carrito", "Pagar"].map((b, i) => (
            <div key={b} style={{ marginTop: 30, padding: "24px 0", textAlign: "center", borderRadius: 999, fontSize: 40, fontWeight: 700, color: "#FFFFFF", background: f > 12 + i * 10 ? JS_C : "#9A8F94", scale: String(1 - press(12 + i * 10) * 0.07) }}>
              {b}
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", top: 0, bottom: 0, right: 0, width: 420, background: INK, translate: `${(1 - open) * 440}px 0px`, padding: 40, boxSizing: "border-box" }}>
          {["Inicio", "Ofertas", "Mi cuenta"].map((m) => (
            <div key={m} style={{ fontFamily: sans, fontWeight: 700, fontSize: 44, color: "#FFFFFF", padding: "20px 0" }}>
              {m}
            </div>
          ))}
        </div>
      </BrowserFrame>
      <Finger x={540} y={720} at={12} />
    </AbsoluteFill>
  );
};

const JsGame: React.FC = () => {
  const f = useCurrentFrame();
  const x = (f * 9) % 900;
  const jump = Math.max(0, Math.sin(((f % 24) / 24) * Math.PI)) * 220;
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <BrowserFrame url="mi-juego.com">
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #8EC3E8 0%, #DCEEF8 100%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 160, background: "#5E8A4E" }} />
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", bottom: 160, left: ((i * 340 - f * 9) % 1200 + 1200) % 1200 - 100, width: 70, height: 110, background: "#B07A4A", borderRadius: 10 }} />
        ))}
        <div style={{ position: "absolute", left: 160, bottom: 160 + jump, fontSize: 130 }}>🏃</div>
        <div style={{ position: "absolute", right: 40, top: 30, fontFamily: mono, fontWeight: 700, fontSize: 48, color: INK }}>Puntos: {Math.floor(x / 10)}</div>
      </BrowserFrame>
    </AbsoluteFill>
  );
};

const DataLab: React.FC = () => {
  const f = useCurrentFrame();
  const bars = [0.8, 1.4, 1.1, 2.0, 1.6];
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(-0.3 + f * 0.01, 5.6, 2.4)} look={[0, 1.0, 0]}>
        {bars.map((h, i) => {
          const hh = h * ramp(f, i * 5, i * 5 + 20);
          return (
            <mesh key={i} position={[-1.2 + i * 0.6, hh / 2 + 0.001, -0.3]}>
              <boxGeometry args={[0.4, Math.max(0.01, hh), 0.4]} />
              <meshStandardMaterial color={[PY_C, "#8FD3B4", "#F3CF6A", T.rose, "#9EC5E8"][i]} />
            </mesh>
          );
        })}
        <Toy position={[1.2, 0, 0.8]} rotY={-0.6} {...PY} anim="point" />
      </World>
      <Tag x={540} y={560} text="Datos" at={4} bg={PY_C} color="#FFFFFF" size={52} />
    </AbsoluteFill>
  );
};

const ROBOT = { shirt: "#9AA3AB", helmet: "#C7CDD2", hair: "#9AA3AB", skin: "#D5DBE0", glasses: true } as const;
const RobotLab: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="boveda" cam={[0.3, 1.8, 4.8]} look={[0, 1.1, 0]}>
        <Toy position={[-0.5, 0, 0]} rotY={0.4} {...ROBOT} anim={f > 20 ? "wave" : "idle"} />
        <Toy position={[0.75, 0, 0.4]} rotY={-0.5} {...PY} anim="work" />
        <Sparks origin={[-0.5, 1.8, 0]} loop={16} count={10} color="#9EE6FF" seed="rb" speed={0.03} />
        <pointLight position={[-0.5, 2.2, 1]} color="#9EE6FF" intensity={6} distance={5} />
      </World>
      <Tag x={540} y={560} text="Inteligencia artificial" at={4} bg="#1B1220" color="#9EE6FF" size={48} />
    </AbsoluteFill>
  );
};

// ---------- Round 2: which reads easier ----------
const Reader: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.7, 4.8]} look={[0, 1.2, 0]}>
        <Toy position={[0, 0, 0.3]} {...KID} helmet="#5A3A2A" anim="point" tool={<LupaSmall />} />
        {([-1, 1] as const).map((s) => (
          <mesh key={s} position={[s * 1.1, 1.7, -0.6]}>
            <boxGeometry args={[0.9, 0.6, 0.04]} />
            <meshStandardMaterial color={s < 0 ? PY_C : JS_C} />
          </mesh>
        ))}
      </World>
      <div style={{ position: "absolute", top: 430, left: 0, right: 0, textAlign: "center", ...big(96), opacity: pop(f, 4) }}>¿Cuál se lee</div>
      <div style={{ position: "absolute", top: 530, left: 0, right: 0, textAlign: "center", ...big(96, "#F3CF6A"), opacity: pop(f, 10) }}>más fácil?</div>
    </AbsoluteFill>
  );
};
const LupaSmall: React.FC = () => (
  <group rotation={[1.0, 0, 0]}>
    <mesh position={[0, 0.12, 0]}>
      <cylinderGeometry args={[0.025, 0.025, 0.25, 8]} />
      <meshStandardMaterial color="#5A3A2A" />
    </mesh>
    <mesh position={[0, 0.34, 0]}>
      <torusGeometry args={[0.12, 0.025, 10, 24]} />
      <meshStandardMaterial color="#E2B33C" metalness={0.7} roughness={0.3} />
    </mesh>
  </group>
);

const CodePy: React.FC = () => (
  <AbsoluteFill>
    <Sky env="menta" />
    <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", ...big(100, "#FFFFFF") }}>Python</div>
    <CodeCard top={560} w={960} lines={['print("Hola")']} start={4} speed={1} size={74} file="saludo.py" />
  </AbsoluteFill>
);

const CodeBoth: React.FC = () => (
  <AbsoluteFill>
    <Sky env="arena" />
    <CodeCard top={420} w={960} lines={['print("Hola")']} start={-99} size={64} file="Python" />
    <CodeCard top={800} w={960} lines={['console.log("Hola");']} start={2} speed={1.2} size={64} file="JavaScript" />
  </AbsoluteFill>
);

const PointFor: React.FC<{ who: "py" | "js"; env: "lila" | "noche" | "atardecer"; score: [number, number] }> = ({ who, env, score }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env={env} cam={orbit(0.3 - f * 0.006, 6.4, 2.6)} look={[0, 1.2, 0]} ambient={env === "noche" ? 0.75 : 1}>
        <Ring mat={env === "noche" ? "#2B6CB0" : T.rose} />
        <Fighters winner={who} />
        <Toy position={[0, 0.42, 0.9]} {...REF} anim="point" />
        <Confetti count={24} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", ...big(96, who === "py" ? "#8FD3B4" : "#F3CF6A"), opacity: pop(f, 4) }}>
        Punto para {who === "py" ? "Python" : "JavaScript"}
      </div>
      <Score py={score[0]} js={score[1]} at={10} />
    </AbsoluteFill>
  );
};
const PointPy: React.FC = () => <PointFor who="py" env="lila" score={[1, 0]} />;
const PointJs: React.FC = () => <PointFor who="js" env="noche" score={[1, 1]} />;

// ---------- Round 3: where to try it ----------
const Round3: React.FC = () => <RoundSign n={3} env="atardecer" />;

const F12: React.FC = () => {
  const f = useCurrentFrame();
  const press = interpolate(f, [10, 14, 22], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <div style={{ position: "absolute", left: 340, top: 640, width: 400, height: 340, borderRadius: 40, background: "#F5F1EA", border: `10px solid ${INK}`, boxShadow: `0 ${30 - press * 24}px 0 ${INK}`, translate: `0px ${press * 24}px`, display: "flex", alignItems: "center", justifyContent: "center", ...big(150, INK), WebkitTextStroke: "0px", textShadow: "none" }}>F12</div>
      <div style={{ position: "absolute", top: 420, left: 0, right: 0, textAlign: "center", ...big(80), opacity: pop(f, 2) }}>abre la consola</div>
    </AbsoluteFill>
  );
};

const ConsoleDemo: React.FC = () => {
  const f = useCurrentFrame();
  const type = (s: string, at: number) => s.slice(0, Math.max(0, Math.floor((f - at) * 0.9)));
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <BrowserFrame url="cualquier página" top={420} h={960}>
        <div style={{ position: "absolute", inset: 0, background: "#FFFFFF" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 560, background: "#1A1420", padding: "26px 30px", fontFamily: mono, fontSize: 40, color: "#F3EADC", boxSizing: "border-box" }}>
          <div style={{ fontFamily: sans, fontSize: 26, color: "#A89CA4", marginBottom: 14 }}>Consola</div>
          <div>
            <span style={{ color: "#9EC5E8" }}>&gt; </span>
            {type("2 + 2", 4)}
          </div>
          {f > 18 ? <div style={{ color: "#A8D8A0" }}>4</div> : null}
          {f > 24 ? (
            <div>
              <span style={{ color: "#9EC5E8" }}>&gt; </span>
              {type('"Hola, " + "mundo"', 26)}
            </div>
          ) : null}
          {f > 50 ? <div style={{ color: "#A8D8A0" }}>'Hola, mundo'</div> : null}
        </div>
      </BrowserFrame>
      <Tag x={540} y={400} text="Sin instalar nada" at={20} bg={JS_C} color={INK} size={48} />
    </AbsoluteFill>
  );
};

// ---------- Follow: the series path ----------
const FollowTap: React.FC = () => (
  <AbsoluteFill>
    <Sky env="rosa" />
    <Phone top={400} tilt={-5} front={<ProfileScreen tapAt={24} />} />
    <Finger x={540} y={985} at={24} />
  </AbsoluteFill>
);

const SERIES = ["Git", "Frontend y backend", "HTML, CSS y JS", "APIs", "SQL", "Python o JS"];
const SeriesPath: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M200 1300 C 500 1300, 600 1150, 880 1120 S 500 900, 220 880 S 600 640, 860 600 S 500 420, 300 400" fill="none" stroke={INK} strokeWidth={10} strokeDasharray="30 20" strokeDashoffset={-f * 3} />
      </svg>
      {SERIES.map((s, i) => {
        const pos = [
          [240, 1300],
          [740, 1120],
          [300, 880],
          [760, 600],
          [300, 420],
          [680, 300],
        ][i];
        const p = pop(f, 4 + i * 8);
        const last = i === SERIES.length - 1;
        return (
          <div key={s} style={{ position: "absolute", left: pos[0], top: pos[1], translate: "-50% -50%", opacity: p, scale: String(0.5 + 0.5 * p) }}>
            <div style={{ background: last ? T.wine : "#FFFFFF", color: last ? "#FFFFFF" : INK, border: `6px solid ${INK}`, borderRadius: 20, padding: "14px 24px", fontFamily: sans, fontWeight: 700, fontSize: 36, whiteSpace: "nowrap" }}>
              {i + 1}. {s}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Round 4: the names ----------
const MindBlownAzul: React.FC = () => <MindBlown env="azul" />;

const NotSnake: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", fontSize: 420, lineHeight: 1 }}>🐍</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={260} y1={560} x2={260 + 560 * ramp(f, 8, 16)} y2={560 + 520 * ramp(f, 8, 16)} stroke="#EF4444" strokeWidth={50} strokeLinecap="round" />
        <line x1={820} y1={560} x2={820 - 560 * ramp(f, 14, 22)} y2={560 + 520 * ramp(f, 14, 22)} stroke="#EF4444" strokeWidth={50} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};

const ComedyStage: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0, 1.8, 6.2]} look={[0, 1.3, 0]} ambient={0.7}>
        <mesh position={[0, 0.2, -0.2]}>
          <boxGeometry args={[4.4, 0.4, 2.2]} />
          <meshStandardMaterial color="#6A3B2A" />
        </mesh>
        {Array.from({ length: 14 }, (_, i) => (
          <mesh key={i} position={[-2.2 + i * 0.34, 1.6, -1.2]}>
            <cylinderGeometry args={[0.17, 0.17, 3.2, 12]} />
            <meshStandardMaterial color={T.wine} roughness={0.9} />
          </mesh>
        ))}
        <Toy position={[0, 0.4, 0]} {...FRIEND_COMIC} anim="wave" />
        <mesh position={[0.3, 1.1, 0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 1.1, 8]} />
          <meshStandardMaterial color="#1B1B1F" />
        </mesh>
        <pointLight position={[0, 3.5, 2]} color="#FFE08A" intensity={14} distance={8} decay={1.2} />
        {[-1.4, -0.5, 0.5, 1.4].map((x, i) => (
          <Toy key={x} position={[x, 0, 2.2]} rotY={Math.PI} {...[PY, JS, KID, REF][i]} anim="jump" phase={i * 4} scale={0.7} />
        ))}
      </World>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontSize: 140, opacity: pop(f, 4) }}>🎭</div>
      <Tag x={540} y={720} text="Monty Python" at={30} bg="#F3CF6A" color={INK} size={54} />
    </AbsoluteFill>
  );
};
const FRIEND_COMIC = { shirt: "#E07A3A", hair: "#3A2618", skin: "#E7B58C", glasses: true, tie: "#1B1B1F" } as const;

const JavaNot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <div style={{ position: "absolute", top: 420, left: 0, right: 0, textAlign: "center", ...big(130) }}>Java</div>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", ...big(200, "#EF4444"), scale: String(interpolate(f, [4, 10], [3, 1], clamp)), opacity: f >= 4 ? 1 : 0 }}>≠</div>
      <div style={{ position: "absolute", top: 780, left: 0, right: 0, textAlign: "center", ...big(130, "#F3CF6A") }}>JavaScript</div>
      <div style={{ position: "absolute", top: 980, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 30, opacity: pop(f, 24) }}>
        <div style={{ fontSize: 150 }}>🚗</div>
        <div style={big(110, "#EF4444")}>≠</div>
        <div style={{ fontSize: 150 }}>🎠</div>
      </div>
      <div style={{ position: "absolute", top: 1180, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", ...outline(7), opacity: pop(f, 32) }}>como carro y carrusel</div>
    </AbsoluteFill>
  );
};

// ---------- Round 5: the verdict ----------
const Round5: React.FC = () => <RoundSign n={5} env="noche" />;

const Fork: React.FC<{ side: "js" | "py" }> = ({ side }) => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 60);
  const sx = side === "js" ? -1 : 1;
  return (
    <AbsoluteFill>
      <World env="calle" cam={lerp3([0, 2.6, 6.2], [sx * 0.8, 2.3, 4.2], t)} look={[sx * 0.8, 1.0, -2]}>
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 1.5]}>
          <planeGeometry args={[1.2, 3]} />
          <meshStandardMaterial color="#B8A890" />
        </mesh>
        {([-1, 1] as const).map((s) => (
          <mesh key={s} rotation={[-Math.PI / 2, 0, s * 0.5]} position={[s * 1.0, 0.012, -1.4]}>
            <planeGeometry args={[1.1, 4]} />
            <meshStandardMaterial color="#B8A890" />
          </mesh>
        ))}
        {/* destination: JS = a city of screens; Python = data towers */}
        {[-2.6, -1.6].map((x, i) => (
          <mesh key={x} position={[x, 1.0 + i * 0.3, -3.6]}>
            <boxGeometry args={[0.8, 2 + i * 0.6, 0.8]} />
            <meshStandardMaterial color={JS_C} emissive={JS_C} emissiveIntensity={side === "js" ? 0.25 : 0} />
          </mesh>
        ))}
        {[1.6, 2.6].map((x, i) => (
          <mesh key={x} position={[x, 0.8 + i * 0.4, -3.6]}>
            <cylinderGeometry args={[0.45, 0.45, 1.6 + i * 0.8, 24]} />
            <meshStandardMaterial color={PY_C} emissive={PY_C} emissiveIntensity={side === "py" ? 0.25 : 0} />
          </mesh>
        ))}
        <Toy position={lerp3([0, 0, 2.0], [sx * 0.9, 0, -0.6], t)} rotY={Math.PI - sx * 0.5} {...KID} anim="walk" />
      </World>
      <Tag x={side === "js" ? 330 : 750} y={560} text={side === "js" ? "Páginas y apps" : "Datos e IA"} at={6} bg={side === "js" ? JS_C : PY_C} color={side === "js" ? INK : "#FFFFFF"} size={48} />
    </AbsoluteFill>
  );
};
const ForkJs: React.FC = () => <Fork side="js" />;
const ForkPy: React.FC = () => <Fork side="py" />;

const Friends: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(-0.2 + f * 0.01, 6.0, 2.6)} look={[0, 1.2, 0]}>
        <Ring mat={T.rose} />
        <Fighters winner="both" bounce={false} />
        <Confetti count={40} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontSize: 170, opacity: pop(f, 6) }}>🤝</div>
    </AbsoluteFill>
  );
};

// ---------- The gift: tickets ----------
const GUIDES = [
  { t: "Python para todos", u: "es.py4e.com", c: PY_C },
  { t: "Tutorial oficial de Python", u: "docs.python.org/es/3/tutorial", c: "#2B6CB0" },
  { t: "JavaScript moderno", u: "es.javascript.info", c: JS_C },
  { t: "Guía de JavaScript (MDN)", u: "developer.mozilla.org/es", c: T.rose },
];
const TrophyShot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World env="arena" cam={[0, 1.6, 4.0]} look={[0, 1.0, 0]}>
      <Trophy spin={f * 0.06} scale={1.3} />
      <Sparks origin={[0, 1.4, 0]} loop={14} count={20} color="#FFFFFF" seed="tr" speed={0.05} />
      {f > 10 ? <Confetti count={30} area={2} top={3.5} /> : null}
    </World>
  );
};
const GiftTickets: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", ...big(88) }}>4 guías gratis</div>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", ...big(66, "#F3CF6A") }}>y en español</div>
      {GUIDES.map((g, i) => {
        const p = pop(f, 6 + i * 7);
        return (
          <div key={g.t} style={{ position: "absolute", left: 70, right: 70, top: 540 + i * 205, height: 180, display: "flex", opacity: p, translate: `${(1 - p) * (i % 2 ? 500 : -500)}px 0px`, rotate: `${(i % 2 ? 1 : -1) * 1.2}deg`, filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.3))" }}>
            <div style={{ width: 170, background: g.c, borderRadius: "22px 0 0 22px", display: "flex", alignItems: "center", justifyContent: "center", borderRight: "6px dashed #FFFFFF" }}>
              <div style={big(70)}>{i + 1}</div>
            </div>
            <div style={{ flex: 1, background: "#FFFFFF", borderRadius: "0 22px 22px 0", padding: "26px 30px", fontFamily: sans }}>
              <div style={{ fontSize: 42, fontWeight: 700, color: INK }}>{g.t}</div>
              <div style={{ fontSize: 32, fontFamily: mono, fontWeight: 700, color: "#1E4478", marginTop: 8 }}>{g.u}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Next video ----------
const FirstProgram: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", ...outline(8), opacity: pop(f, 2) }}>En el próximo video</div>
      <div style={{ position: "absolute", top: 460, left: 30, right: 30, textAlign: "center", ...big(120, "#F3CF6A"), opacity: pop(f, 8) }}>tu primer programa</div>
      <CodeCard top={760} w={960} lines={['print("Hola, mundo")']} start={20} speed={1} size={60} file="mi_primer_programa.py" />
      <div style={{ position: "absolute", top: 1060, left: 0, right: 0, textAlign: "center", fontFamily: mono, fontWeight: 700, fontSize: 60, color: "#1E4478", opacity: pop(f, 60) }}>Hola, mundo</div>
    </AbsoluteFill>
  );
};

const NotifyBell: React.FC = () => {
  const f = useCurrentFrame();
  const tap = 50;
  const done = f >= tap + 3;
  const press = interpolate(f, [tap, tap + 3, tap + 9], [0, 1, 0], clamp);
  const drop = interpolate(f, [70, 82], [-260, 0], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <World env="rosa" cam={[0, 1.5, 6.4]} look={[0, 1.6, 0]}>
        <Toy position={[0, 0, 0]} {...KID} anim={done ? "jump" : "idle"} />
        {done ? <Confetti count={30} area={2} top={3.5} /> : null}
      </World>
      <div style={{ position: "absolute", top: 340, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <TanoMark size={100} />
        <div style={big(84)}>TanoSoft</div>
      </div>
      <div style={{ position: "absolute", top: 490, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 60px", borderRadius: 22, fontFamily: sans, fontWeight: 700, fontSize: 52, background: done ? "#FFFFFF" : T.wine, color: done ? INK : "#FFFFFF", border: `5px solid ${INK}`, scale: String(1 - press * 0.07) }}>
          <span style={{ rotate: `${done ? Math.sin(f / 2) * 18 : 0}deg`, display: "inline-block" }}>🔔</span>
          {done ? "Activada" : "Activar"}
        </div>
      </div>
      <Finger x={560} y={545} at={tap} />
      {f > 70 ? (
        <div style={{ position: "absolute", left: 60, right: 60, top: 640, translate: `0px ${drop}px`, background: "#FFFFFF", borderRadius: 30, padding: "22px 26px", display: "flex", alignItems: "center", gap: 20, boxShadow: "0 20px 40px rgba(0,0,0,0.3)", fontFamily: sans }}>
          <TanoMark size={76} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 32, color: INK }}>TanoSoft</div>
            <div style={{ fontSize: 30, color: "#5A4A50" }}>Nuevo video: tu primer programa</div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const TanoPythonJs = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-python-js",
  rate: 1.2,
  listOf: 5,
  giftStep: 7,
  steps: [
    { name: "Gancho", shots: [{ C: Thinking, w: 62 }, { C: Poster, w: 36 }, { C: RingIntro, w: 63 }, { C: GiftBooks, w: 111 }] },
    { name: "Round 1", n: 1, shots: [{ C: Round1, w: 50 }, { C: JsButtons, w: 72 }, { C: JsGame, w: 72 }, { C: DataLab, w: 60 }, { C: RobotLab, w: 60 }] },
    { name: "Round 2", n: 2, shots: [{ C: Reader, w: 86 }, { C: CodePy, w: 66 }, { C: CodeBoth, w: 66 }, { C: PointPy, w: 92 }] },
    { name: "Round 3", n: 3, shots: [{ C: Round3, w: 62 }, { C: F12, w: 45 }, { C: ConsoleDemo, w: 90 }, { C: PointJs, w: 45 }] },
    { name: "Seguir", shots: [{ C: FollowTap, w: 70 }, { C: SeriesPath, w: 90 }] },
    { name: "Round 4", n: 4, shots: [{ C: MindBlownAzul, w: 98 }, { C: NotSnake, w: 57 }, { C: ComedyStage, w: 102 }, { C: JavaNot, w: 85 }] },
    { name: "Round 5", n: 5, shots: [{ C: Round5, w: 68 }, { C: ForkJs, w: 96 }, { C: ForkPy, w: 102 }, { C: Friends, w: 74 }] },
    { name: "Regalo", hold: 75, shots: [{ C: TrophyShot, w: 60 }, { C: GiftTickets, w: 209 }] },
    { name: "Próximo video", shots: [{ C: FirstProgram, w: 122 }, { C: NotifyBell, w: 182 }] },
  ],
});
