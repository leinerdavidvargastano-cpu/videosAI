// TanoSoft · "Intel o Ryzen" — STYLE A (juguetes 3D), 2026-12-01. A boxing match in four rounds; the
// surprise is ROUND 2 (an 8-core Ryzen X3D beats a 24-core Intel in games thanks to stacked cache).
// Gift: three questions for the shop assistant. Next: the best value PC for 2 million pesos.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-intelryzen.json";
import { clamp, pop, T, TanoMark } from "../gitgithub";
import { Desk, KID } from "../html/casa";
import { Confetti, lerp3, orbit, ramp, Sparks, Toy, V3 } from "../led/kit3d";
import { GiftOpen, MindBlown } from "./apis";
import { AlarmLight, GiftBox, Sky, Tag, World } from "./escenarios";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const BLUE = "#2B7FD4";
const RED = "#E4572E";
const GOLD = "#F3CF6A";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
// Voice seconds (as ElevenLabs measured them) → frames inside a shot, at the series' speed 1.2.
const r = (sec: number) => Math.round((sec / 1.2) * 30);
const AZUL = { shirt: BLUE, hair: "#1B1B1F", skin: "#C98B5E" } as const;
const ROJO = { shirt: RED, hair: "#5A2A12", skin: "#E7B58C" } as const;

const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number; o?: number }> = ({ c, r: rough = 0.6, m = 0, e, ei = 0, o }) => (
  <meshStandardMaterial color={c} roughness={rough} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} transparent={o !== undefined} opacity={o ?? 1} />
);
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);

// ---------- 3D props ----------
// A desktop processor: green board, metal lid with a coloured stripe, gold corner mark. With `open`
// the lid is gone and the black die shows; `cache` (0→1) drops the extra memory layer onto it.
const CPU3D: React.FC<{ position?: V3; rotation?: V3; scale?: number; accent: string; open?: boolean; cache?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, accent, open, cache }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh position={[0, 0.04, 0]}>
      <boxGeometry args={[1.6, 0.08, 1.6]} />
      <M c="#1F5A3A" />
    </mesh>
    <mesh position={[-0.68, 0.085, 0.68]}>
      <boxGeometry args={[0.14, 0.01, 0.14]} />
      <M c="#E8B43A" m={0.9} r={0.2} />
    </mesh>
    {open ? (
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.72, 0.08, 0.72]} />
        <M c="#1B1B1F" r={0.35} />
      </mesh>
    ) : (
      <>
        <mesh position={[0, 0.14, 0]}>
          <boxGeometry args={[1.2, 0.12, 1.2]} />
          <M c="#C9CED3" m={0.8} r={0.3} />
        </mesh>
        <mesh position={[0, 0.205, 0.38]}>
          <boxGeometry args={[1.2, 0.01, 0.2]} />
          <M c={accent} />
        </mesh>
      </>
    )}
    {cache !== undefined ? (
      <mesh position={[0, 0.2 + (1 - cache) * 1.6, 0]}>
        <boxGeometry args={[0.62, 0.08, 0.62]} />
        <M c="#7FD3F7" e="#3BB4F0" ei={0.6} r={0.3} />
      </mesh>
    ) : null}
  </group>
);

// A boxing ring: blue corners on the left, red on the right.
const Ring: React.FC = () => (
  <group>
    <mesh position={[0, 0.175, 0]}>
      <boxGeometry args={[4, 0.35, 4]} />
      <M c="#2C3140" />
    </mesh>
    <mesh position={[0, 0.36, 0]}>
      <boxGeometry args={[3.8, 0.02, 3.8]} />
      <M c="#5B6B8C" />
    </mesh>
    {[
      [-1.85, -1.85, BLUE],
      [-1.85, 1.85, BLUE],
      [1.85, -1.85, RED],
      [1.85, 1.85, RED],
    ].map(([x, z, c]) => (
      <mesh key={`${x}${z}`} position={[x as number, 1.05, z as number]}>
        <cylinderGeometry args={[0.07, 0.07, 1.4, 12]} />
        <M c={c as string} />
      </mesh>
    ))}
    {[0.75, 1.05, 1.35].map((y) => (
      <React.Fragment key={y}>
        {[-1.85, 1.85].map((z) => (
          <mesh key={`x${z}`} position={[0, y, z]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 3.7, 6]} />
            <M c="#F4F4F4" />
          </mesh>
        ))}
        {[-1.85, 1.85].map((x) => (
          <mesh key={`z${x}`} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 3.7, 6]} />
            <M c="#F4F4F4" />
          </mesh>
        ))}
      </React.Fragment>
    ))}
  </group>
);
const Glove: React.FC<{ c: string }> = ({ c }) => (
  <mesh>
    <sphereGeometry args={[0.13, 16, 12]} />
    <M c={c} r={0.4} />
  </mesh>
);
const Fighters: React.FC<{ blue?: Parameters<typeof Toy>[0]["anim"]; red?: Parameters<typeof Toy>[0]["anim"]; blueMood?: Parameters<typeof Toy>[0]["mood"]; redMood?: Parameters<typeof Toy>[0]["mood"] }> = ({ blue = "idle", red = "idle", blueMood = "happy", redMood = "happy" }) => (
  <>
    <Toy position={[-0.8, 0.37, 0]} rotY={0.9} {...AZUL} anim={blue} mood={blueMood} tool={<Glove c={BLUE} />} />
    <Toy position={[0.8, 0.37, 0]} rotY={-0.9} {...ROJO} anim={red} mood={redMood} phase={5} tool={<Glove c={RED} />} />
  </>
);

// A motherboard seen from above: socket in the middle, two memory slots on the right.
const Board3D: React.FC<{ position?: V3; color?: string }> = ({ position = [0, 0, 0], color = "#1E3B2E" }) => (
  <group position={position}>
    <mesh position={[0, 0.03, 0]}>
      <boxGeometry args={[2.6, 0.06, 3.0]} />
      <M c={color} />
    </mesh>
    <mesh position={[-0.25, 0.08, -0.3]}>
      <boxGeometry args={[0.95, 0.05, 0.95]} />
      <M c="#BFC4CA" m={0.6} r={0.35} />
    </mesh>
    {[0.75, 0.95].map((x) => (
      <mesh key={x} position={[x, 0.08, -0.3]}>
        <boxGeometry args={[0.08, 0.06, 2.2]} />
        <M c="#1B1B1F" />
      </mesh>
    ))}
    {[-0.9, -0.6, -0.3, 0.0].map((x) => (
      <mesh key={x} position={[x, 0.12, 0.8]}>
        <cylinderGeometry args={[0.07, 0.07, 0.14, 12]} />
        <M c="#2A2A2E" m={0.5} />
      </mesh>
    ))}
  </group>
);

// A balance with a processor on each pan; `tilt` shakes and settles level.
const Balance: React.FC<{ tilt: number }> = ({ tilt }) => (
  <group>
    <mesh position={[0, 0.75, 0]}>
      <cylinderGeometry args={[0.07, 0.1, 1.5, 12]} />
      <M c="#6B717A" m={0.6} />
    </mesh>
    <mesh position={[0, 0.03, 0]}>
      <cylinderGeometry args={[0.5, 0.55, 0.06, 24]} />
      <M c="#4A4F57" m={0.6} />
    </mesh>
    <group position={[0, 1.5, 0]} rotation={[0, 0, tilt]}>
      <mesh>
        <boxGeometry args={[2.8, 0.08, 0.12]} />
        <M c="#C9CED3" m={0.7} r={0.3} />
      </mesh>
      {([
        [-1.3, BLUE],
        [1.3, RED],
      ] as const).map(([x, c]) => (
        <group key={x} position={[x, 0, 0]} rotation={[0, 0, -tilt]}>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.7, 6]} />
            <M c="#8A9099" />
          </mesh>
          <mesh position={[0, -0.72, 0]}>
            <cylinderGeometry args={[0.5, 0.42, 0.06, 24]} />
            <M c="#E8C48A" m={0.7} r={0.3} />
          </mesh>
          <CPU3D position={[0, -0.69, 0]} scale={0.38} accent={c} rotation={[0, 0.4, 0]} />
        </group>
      ))}
    </group>
  </group>
);

// A PC tower with a glass side and coloured fans, for the next-video teaser.
const Gabinete: React.FC<{ position?: V3; rotY?: number }> = ({ position = [0, 0, 0], rotY = 0 }) => {
  const f = useCurrentFrame();
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[0.9, 2.0, 1.9]} />
        <M c="#3A4256" r={0.4} />
      </mesh>
      <mesh position={[0.46, 1.0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.8, 1.85]} />
        <M c="#9EC5E8" o={0.25} r={0.1} />
      </mesh>
      {[0.5, 1.0, 1.5].map((y, i) => (
        <mesh key={y} position={[0.2, y, 0.9]} rotation={[0, 0, f * 0.3 + i]}>
          <torusGeometry args={[0.22, 0.04, 8, 24]} />
          <M c={["#F39BB2", "#8FD3B4", "#9EC5E8"][i]} e={["#F39BB2", "#8FD3B4", "#9EC5E8"][i]} ei={1.2} />
        </mesh>
      ))}
    </group>
  );
};

// ---------- Hook ----------
const RingIntro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.25 + f * 0.012, 6.6, 3.0, [0, 0.8, 0])} look={[0, 1.0, 0]} ambient={1.1}>
        <Ring />
        <Fighters blue="jump" red="jump" />
        <spotLight position={[0, 6, 1]} angle={0.6} penumbra={0.5} intensity={40} distance={12} />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", alignItems: "center", gap: 26 }}>
        <div style={{ ...big(110, BLUE), opacity: pop(f, 2), translate: `${(1 - pop(f, 2)) * -300}px 0` }}>Intel</div>
        <div style={{ ...big(60), opacity: pop(f, r(0.6)) }}>o</div>
        <div style={{ ...big(110, RED), opacity: pop(f, r(0.8)), translate: `${(1 - pop(f, r(0.8))) * 300}px 0` }}>Ryzen</div>
      </div>
    </AbsoluteFill>
  );
};
const CuatroRounds: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={lerp3([0, 8.5, 2.2], [0, 7.2, 1.6], ramp(f, 0, 50))} look={[0, 0, 0]} ambient={1.1}>
        <Ring />
        <Fighters blue="point" red="point" />
      </World>
      <Center top={480} style={{ ...big(240, GOLD), opacity: pop(f, 0), scale: `${1 + (1 - pop(f, 0)) * 1.5}` }}>4</Center>
      <Center top={740} style={{ ...big(100), opacity: pop(f, 6) }}>rounds</Center>
    </AbsoluteFill>
  );
};
const Callado: React.FC = () => (
  <AbsoluteFill>
    <World env="rosa" cam={[0, 1.6, 4.2]} look={[0, 1.2, 0]}>
      <Toy {...KID} mood="shock" anim="shake" />
      <Sparks origin={[0, 1.75, 0]} start={4} count={30} color={GOLD} seed="cl" speed={0.1} />
    </World>
    <Tag x={540} y={520} text="el segundo te deja callado" bg="#FFFFFF" color={INK} size={54} at={2} />
  </AbsoluteFill>
);
const PromesaRegalo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.4 + f * 0.01, 4.4, 2.0)} look={[0, 0.8, 0]}>
        <GiftBox wiggle scale={1.1} />
        <Sparks origin={[0, 1.4, 0]} loop={16} count={12} color={GOLD} seed="pr" speed={0.04} />
      </World>
      <Tag x={540} y={520} text="Al final: 3 preguntas" at={4} bg={T.wine} color="#FFFFFF" size={56} />
      <Tag x={540} y={630} text="para hacer en la tienda" at={10} bg="#FFFFFF" color={INK} size={48} />
    </AbsoluteFill>
  );
};

// ---------- Round title card (reused for every round, each in another place) ----------
const roundCard = (n: number, title: string, env: "azul" | "lila" | "arena" | "noche", alarm = false): React.FC => {
  const Card: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill>
        <World env={env} cam={orbit(-0.6 + f * 0.02, 8.6, 3.4, [0, 0, 0])} look={[0, 2.6, 0]} ambient={env === "noche" ? 1 : undefined}>
          <Ring />
          <Fighters blue={alarm ? "shake" : "work"} red={alarm ? "shake" : "work"} blueMood={alarm ? "shock" : "happy"} redMood={alarm ? "shock" : "happy"} />
          {alarm ? <AlarmLight position={[0, 2.6, -1.8]} /> : null}
        </World>
        <Center top={420} style={{ ...big(150, GOLD), opacity: pop(f, 0), rotate: `${(1 - pop(f, 0)) * -12}deg` }}>
          ROUND {n}
        </Center>
        <Center top={585} style={{ ...big(84), opacity: pop(f, 5) }}>{title}</Center>
      </AbsoluteFill>
    );
  };
  return Card;
};
const Round1 = roundCard(1, "el día a día", "azul");
const Round3 = roundCard(3, "el futuro", "lila");
const Round4 = roundCard(4, "la trampa", "noche", true);

// ---------- Round 1: everyday use ----------
const Estudiar: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={lerp3([0, 2.8, 9.2], [0, 2.5, 8.2], ramp(f, 0, 110))} look={[0, 0.9, 0]}>
        <Desk position={[-1.3, 0, -0.4]} screen={BLUE} />
        <Desk position={[1.3, 0, -0.4]} screen={RED} />
        <Toy position={[-1.3, 0, 0.45]} rotY={Math.PI} {...AZUL} anim="work" />
        <Toy position={[1.3, 0, 0.45]} rotY={Math.PI} {...ROJO} anim="work" phase={7} />
      </World>
      {["estudiar", "oficina", "internet"].map((t, i) => (
        <Tag key={t} x={[300, 780, 540][i]} y={[480, 480, 610][i]} text={t} bg="#FFFFFF" color={INK} size={54} at={r([1.2, 2.1, 3.0][i])} />
      ))}
    </AbsoluteFill>
  );
};
const Empate: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 3.5) * 0.3 * Math.exp(-f / 14);
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.6, 6.6]} look={[0, 0.9, 0]}>
        <Balance tilt={tilt} />
      </World>
      <Center top={480} style={{ ...big(150), opacity: pop(f, 6), scale: `${1 + (1 - pop(f, 6)) * 0.8}` }}>EMPATE</Center>
    </AbsoluteFill>
  );
};
const GamaNueva: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [r(1.4), r(1.9)], [0, 100], clamp);
  const row = (a: string, b: string, i: number) => (
    <div key={a} style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: pop(f, r(2.3) + i * 8), marginTop: 26 }}>
      <div style={{ ...big(66, "#BFE0FF"), width: 330, textAlign: "right" }}>{a}</div>
      <div style={{ ...big(66, GOLD) }}>=</div>
      <div style={{ ...big(66, "#FFC2AE"), width: 330, textAlign: "left" }}>{b}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center" }}>
        <div style={{ position: "relative", ...big(110), opacity: pop(f, 0) }}>
          la marca
          <div style={{ position: "absolute", left: -10, top: "48%", height: 16, width: `${strike * 1.06}%`, background: "#EF4444", borderRadius: 8, rotate: "-4deg" }} />
        </div>
      </div>
      <Center top={620} style={{ ...big(84, GOLD), opacity: pop(f, r(2.0)) }}>la gama:</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700 }}>
        {row("Core i5", "Ryzen 5", 0)}
        {row("Core i7", "Ryzen 7", 1)}
      </div>
      <Center top={1000} style={{ ...big(76, GOLD), opacity: pop(f, r(2.9)) }}>y qué tan nuevo es</Center>
      <Center top={1110} style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", opacity: pop(f, r(3.4)), ...outline(5) }}>compara siempre de la misma generación</Center>
    </AbsoluteFill>
  );
};

// ---------- Round 2: games (surprise) ----------
const Sorpresa: React.FC = () => (
  <AbsoluteFill>
    <MindBlown env="lila" />
    <Tag x={540} y={500} text="ROUND 2: juegos" bg={GOLD} color={INK} size={62} at={2} />
    <Tag x={540} y={620} text="lo inesperado" bg="#FFFFFF" color={INK} size={50} at={r(2.6)} />
  </AbsoluteFill>
);
const ChipX3D: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.3 + f * 0.03, 3.4, 2.4, [0, 0, 0])} look={[0, 0.1, 0]} ambient={1.2}>
        <CPU3D accent={RED} scale={1.1} />
        <spotLight position={[0, 4, 1]} angle={0.6} penumbra={0.5} intensity={25} distance={9} />
        <Sparks origin={[0, 0.5, 0]} start={3} count={22} color={RED} seed="x3" speed={0.06} />
      </World>
      <Center top={480} style={{ ...big(120, "#FFFFFF"), opacity: pop(f, 0) }}>
        Ryzen <span style={{ color: RED }}>X3D</span>
      </Center>
    </AbsoluteFill>
  );
};
const Nucleos: React.FC = () => {
  const f = useCurrentFrame();
  const grid = (n: number, cols: number, color: string, at: number) => (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 56px)`, gap: 10, justifyContent: "center" }}>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ width: 56, height: 56, borderRadius: 10, background: color, border: `4px solid ${INK}`, opacity: pop(f, at + i * 1.2, 6) }} />
      ))}
    </div>
  );
  const win = f > r(2.0);
  return (
    <AbsoluteFill>
      <Sky env="atardecer" />
      <div style={{ position: "absolute", left: 40, right: 40, top: 520, display: "flex", justifyContent: "space-around", alignItems: "flex-start" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: 440 }}>
          <div style={{ ...big(70, "#FFC2AE") }}>Ryzen X3D</div>
          {grid(8, 4, RED, 4)}
          <div style={{ ...big(56) }}>8 núcleos</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, width: 440 }}>
          <div style={{ ...big(70, "#BFE0FF") }}>Intel</div>
          {grid(24, 6, BLUE, r(3.0))}
          <div style={{ ...big(56), opacity: pop(f, r(3.4)) }}>24 núcleos</div>
        </div>
      </div>
      {win ? (
        <div style={{ position: "absolute", left: 40, width: 500, top: 430, textAlign: "center", fontSize: 90, scale: `${pop(f, r(2.0))}` }}>🏆</div>
      ) : null}
      <Center top={1060} style={{ ...big(78, GOLD), opacity: pop(f, r(2.1)) }}>gana en juegos</Center>
      <Center top={1170} style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#F4E3D8", opacity: pop(f, r(2.6)), ...outline(4) }}>Ryzen 7 9800X3D contra Core Ultra 9 285K (Tom's Hardware)</Center>
    </AbsoluteFill>
  );
};
const Apilada: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [r(1.2), r(2.4)], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.5 + f * 0.012, 2.6, 2.0, [0, 0, 0])} look={[0, 0.2, 0]}>
        <CPU3D accent={RED} open cache={c} scale={1.2} />
        {c >= 1 ? <Sparks origin={[0, 0.35, 0]} start={r(2.4)} count={20} color="#7FD3F7" seed="ap" speed={0.05} /> : null}
      </World>
      <Tag x={540} y={500} text="memoria extra apilada" bg="#3BB4F0" color="#FFFFFF" size={56} at={r(1.2)} />
      <Center top={1150} style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: INK, opacity: pop(f, r(2.6)) }}>se llama caché 3D: el chip encuentra los datos más rápido</Center>
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const Equipos: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > r(4.3);
  return (
    <AbsoluteFill>
      <World env="rosa" cam={[0, 1.5, 5.2]} look={[0, 1.2, 0]}>
        <Toy position={[-0.8, 0, 0]} rotY={0.3} {...AZUL} anim={f > r(0.8) && f < r(1.6) ? "jump" : "wave"} />
        <Toy position={[0.8, 0, 0]} rotY={-0.3} {...ROJO} anim={f > r(1.6) && f < r(2.4) ? "jump" : "wave"} phase={5} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 480, translate: "-50% -50%", display: "flex", gap: 24, opacity: pop(f, 2) }}>
        <div style={{ ...big(80, BLUE), scale: f > r(0.8) && f < r(1.6) ? "1.2" : "1" }}>azul</div>
        <div style={{ ...big(80) }}>o</div>
        <div style={{ ...big(80, RED), scale: f > r(1.6) && f < r(2.4) ? "1.2" : "1" }}>rojo</div>
      </div>
      <div style={{ position: "absolute", left: 120, top: 590, background: "#FFFFFF", borderRadius: 28, borderBottomLeftRadius: 4, padding: "16px 30px", fontFamily: sans, fontWeight: 700, fontSize: 44, color: INK, opacity: pop(f, r(2.2)), boxShadow: "0 12px 26px rgba(0,0,0,0.25)" }}>💬 yo soy del rojo</div>
      <div style={{ position: "absolute", left: 540, top: 1200, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 22, background: on ? T.wine : "#FFFFFF", padding: "22px 50px", borderRadius: 24, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", opacity: pop(f, r(3.6)), scale: f > r(4.1) && f < r(4.3) ? "0.92" : "1" }}>
        <TanoMark size={90} />
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 70, color: on ? "#FFFFFF" : INK }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Round 3: the future (socket) ----------
// Three AMD chips land one after another in the same board.
const PlacaAmd: React.FC = () => {
  const f = useCurrentFrame();
  const drops = [0, r(1.6), r(3.2)];
  const idx = drops.filter((d) => f >= d).length - 1;
  const at = drops[Math.max(0, idx)];
  const y = interpolate(f - at, [0, 12], [2.2, 0.1], { ...clamp, easing: (t) => t * t });
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.35 + f * 0.006, 4.0, 3.4, [0, 0, 0])} look={[0, 0, 0]}>
        <Board3D />
        <CPU3D key={idx} position={[-0.25, y, -0.3]} scale={0.5} accent={["#E4572E", "#C2410C", "#F97316"][Math.max(0, idx)]} />
        {f - at > 12 && f - at < 30 ? <Sparks origin={[-0.25, 0.2, -0.3]} start={at + 12} count={14} color={GOLD} seed={`pa${idx}`} speed={0.05} /> : null}
      </World>
      <Tag x={540} y={480} text="AMD: conector AM5" bg={RED} color="#FFFFFF" size={56} at={r(0.4)} />
      <Center top={1100} style={{ ...big(120, GOLD), opacity: pop(f, r(4.6)) }}>hasta 2029</Center>
      <Center top={1240} style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: INK, opacity: pop(f, r(5.2)) }}>AMD, Computex 2026</Center>
    </AbsoluteFill>
  );
};
// Intel: the old board slides out and a new one comes in.
const PlacaIntel: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [r(0.9), r(1.9)], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 4.2, 3.2]} look={[0, 0, 0]}>
        <group position={[-t * 4.2, 0, 0]}>
          <Board3D />
          <CPU3D position={[-0.25, 0.1, -0.3]} scale={0.5} accent={BLUE} />
        </group>
        <group position={[(1 - t) * 4.2, 0, 0]}>
          <Board3D color="#1F2F4A" />
          <CPU3D position={[-0.25, 0.1, -0.3]} scale={0.5} accent="#60A5FA" />
        </group>
      </World>
      <Tag x={540} y={480} text="Intel: placa nueva" bg={BLUE} color="#FFFFFF" size={56} at={2} />
      <Center top={1120} style={{ ...big(70), opacity: pop(f, r(2.0)) }}>cada 1 o 2 generaciones</Center>
    </AbsoluteFill>
  );
};
const MismaPlaca: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.7, 2.0, 6.8]} look={[0.4, 1.2, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen={RED} />
        <Toy position={[0.85, 0, 0.35]} rotY={-0.4} {...ROJO} anim="jump" />
        <CPU3D position={[1.5, 1.5 + Math.sin(f / 8) * 0.08, 0.35]} rotation={[1.1, f * 0.04, 0]} scale={0.35} accent={RED} />
        <Confetti count={18} area={2} top={3.5} />
      </World>
      <Tag x={540} y={480} text="mejoras sin cambiar la placa" bg="#FFFFFF" color={INK} size={52} at={4} />
    </AbsoluteFill>
  );
};

// ---------- Round 4: no integrated video ----------
const LetraF: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [r(1.6), r(2.0)], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <World env="boveda" cam={orbit(0.2 + f * 0.015, 3.4, 2.2)} look={[0, 0.1, 0]}>
        <CPU3D accent={BLUE} scale={1.1} />
      </World>
      <Center top={460} style={{ ...big(70), opacity: pop(f, 0) }}>
        Intel que termina en <span style={{ ...big(140, GOLD), display: "inline-block", scale: `${1 + Math.max(0, Math.sin(f / 4)) * 0.08}` }}>F</span>
      </Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: pop(f, r(1.3)) }}>
        <div style={{ position: "relative", ...big(84) }}>
          🖥️ video integrado
          <div style={{ position: "absolute", left: 0, top: "46%", height: 14, width: `${x * 100}%`, background: "#EF4444", borderRadius: 7 }} />
        </div>
      </div>
      <Center top={1220} style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#E6ECF2", opacity: pop(f, r(2.0)) }}>ej. Core i5-12400F (fuente: intel.com)</Center>
    </AbsoluteFill>
  );
};
const AlgunosRyzen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(-0.3 + f * 0.02, 3.4, 2.2)} look={[0, 0.1, 0]} ambient={1}>
        <CPU3D accent={RED} scale={1.1} />
      </World>
      <Tag x={540} y={480} text="algunos Ryzen tampoco" bg={RED} color="#FFFFFF" size={56} at={2} />
      <Center top={1120} style={{ ...big(64), opacity: pop(f, 10) }}>como el Ryzen 5 5600</Center>
    </AbsoluteFill>
  );
};
const PantallaNegra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={lerp3([0.3, 1.8, 4.6], [0.3, 1.5, 3.6], ramp(f, 0, 90))} look={[0, 1.1, 0]} ambient={1.1}>
        <Desk position={[-0.3, 0, -0.3]} screen="#050507" />
        <Toy position={[0.85, 0, 0.35]} rotY={-0.4} {...AZUL} mood="shock" anim={f > r(1.6) ? "shake" : "idle"} />
        <pointLight position={[0, 2.5, 2]} intensity={6} distance={6} />
      </World>
      <Tag x={540} y={480} text="sin tarjeta de video" bg="#FFFFFF" color={INK} size={56} at={2} />
      <Center top={1130} style={{ ...big(100, "#EF4444"), opacity: pop(f, r(2.0)) }}>pantalla negra</Center>
    </AbsoluteFill>
  );
};

// ---------- Verdict ----------
const QuienGana: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.1 + f * 0.012, 8.4, 3.0, [0, 0, 0])} look={[0, 2.2, 0]} ambient={1}>
        <Ring />
        <Fighters blue="wave" red="wave" />
        <Confetti count={26} area={2.4} top={4} />
      </World>
      <Center top={480} style={{ ...big(110), opacity: pop(f, 0) }}>¿Quién gana?</Center>
      <Center top={630} style={{ ...big(70, GOLD), opacity: pop(f, r(1.1)) }}>el que encaje con lo que haces</Center>
      <Center top={730} style={{ ...big(70, GOLD), opacity: pop(f, r(3.2)) }}>y con tu bolsillo 💰</Center>
    </AbsoluteFill>
  );
};

// ---------- Gift: three questions ----------
const Preguntas: React.FC = () => {
  const f = useCurrentFrame();
  const qs = [
    { q: "¿Trae video integrado?", a: "si no vas a comprar tarjeta de video", at: r(2.0) },
    { q: "¿Mi placa lo recibe?", a: "mismo conector y BIOS actualizada", at: r(4.0) },
    { q: "¿De qué generación es?", a: "compara con uno de la misma época", at: r(6.3) },
  ];
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <Center top={260} style={{ ...big(66, GOLD) }}>Pregúntale al vendedor:</Center>
      <div style={{ position: "absolute", left: 70, right: 70, top: 380, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 12, padding: "20px 34px 30px", backgroundImage: "repeating-linear-gradient(#FFFFFF 0 88px, #C9D8EE 88px 91px)" }}>
        {qs.map((x, i) => (
          <div key={x.q} style={{ display: "flex", gap: 22, alignItems: "flex-start", padding: "22px 0", opacity: pop(f, x.at), translate: `${(1 - pop(f, x.at)) * 60}px 0` }}>
            <div style={{ ...big(84, [BLUE, RED, "#22A06B"][i]) }}>{i + 1}</div>
            <div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 54, color: INK }}>{x.q}</div>
              <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 36, color: "#5A5F6A", marginTop: 6 }}>{x.a}</div>
            </div>
          </div>
        ))}
      </div>
      <Center top={1220} style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", opacity: pop(f, r(9.0)), ...outline(5) }}>📸 tómale captura</Center>
    </AbsoluteFill>
  );
};

// ---------- Sale ----------
const TallaUnica: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0, 2.0, 7.6]} look={[0, 1.4, 0]}>
        {[
          { x: -1.4, s: 0.75, m: "sad" as const },
          { x: 0, s: 1.0, m: "angry" as const },
          { x: 1.4, s: 1.25, m: "sad" as const },
        ].map((p, i) => (
          <group key={p.x}>
            <Toy position={[p.x, 0, 0]} scale={p.s} shirt="#9AA3AF" mood={p.m} anim="shrug" phase={i * 6} />
          </group>
        ))}
      </World>
      <Tag x={540} y={480} text="talla única" bg="#FFFFFF" color={INK} size={60} at={2} />
      <Center top={600} style={{ ...big(64), opacity: pop(f, r(3.5)) }}>no le sirve a nadie</Center>
    </AbsoluteFill>
  );
};
const ALaMedida: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0.3, 1.7, 4.2]} look={[0, 1.15, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen="#22C55E" />
        <Toy position={[0.8, 0, 0.35]} rotY={-0.4} shirt="#22A06B" mood="happy" anim="jump" />
        <Confetti count={24} area={2} top={3.5} />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 460, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: pop(f, 2) }}>
        <TanoMark size={110} />
        <div style={{ ...big(100) }}>TanoSoft</div>
      </div>
      <Center top={610} style={{ ...big(72, GOLD), opacity: pop(f, 8) }}>a la medida de tu negocio</Center>
    </AbsoluteFill>
  );
};

// ---------- Next video + follow ----------
const ProximoPc: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(0.9 + f * 0.012, 7.2, 2.6, [0, 0, 0])} look={[0, 2.1, 0]}>
        <Gabinete />
        <CPU3D position={[-1.4, 1.9 + Math.sin(f / 9) * 0.1, 0.4]} rotation={[1.0, f * 0.03, 0]} scale={0.3} accent={RED} />
        <CPU3D position={[1.4, 1.6 + Math.sin(f / 9 + 2) * 0.1, 0.4]} rotation={[1.0, -f * 0.03, 0]} scale={0.3} accent={BLUE} />
      </World>
      <Center top={460} style={{ fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>En el próximo video</Center>
      <Center top={550} style={{ ...big(110), opacity: pop(f, r(1.4)) }}>el mejor PC</Center>
      <Center top={680} style={{ ...big(70, "#9EE6B4"), opacity: pop(f, r(2.6)) }}>calidad precio</Center>
      <Center top={800} style={{ ...big(120, GOLD), opacity: pop(f, r(3.8)), scale: `${1 + (1 - pop(f, r(3.8))) * 0.6}` }}>$2.000.000</Center>
    </AbsoluteFill>
  );
};
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.5, 6.0]} look={[0, 1.7, 0]}>
        <Toy position={[-0.8, 0, 0]} {...AZUL} anim="wave" />
        <Toy position={[0.8, 0, 0]} {...ROJO} anim="jump" phase={4} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: pop(f, 2) }}>
        <TanoMark size={170} />
      </div>
      <Center top={610} style={{ ...big(110), opacity: pop(f, 6) }}>TanoSoft</Center>
      <Center top={740} style={{ ...big(62, GOLD), opacity: pop(f, 12) }}>pieza por pieza, muy pronto</Center>
    </AbsoluteFill>
  );
};

export const TanoIntelRyzen = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-intelryzen",
  rate: 1.2,
  listOf: 4,
  giftStep: 7,
  cycle: ["iris", "cube", "clock", "flip", "push", "slide", "cube", "iris", "wipe", "flip", "clock", "push"],
  steps: [
    { name: "Gancho", shots: [{ C: RingIntro, w: 3.0 }, { C: CuatroRounds, w: 1.7 }, { C: Callado, w: 2.9 }, { C: PromesaRegalo, w: 3.8 }] },
    { name: "1 Día a día", n: 1, shots: [{ C: Round1, w: 1.3 }, { C: Estudiar, w: 3.9 }, { C: Empate, w: 1.7 }, { C: GamaNueva, w: 4.4 }] },
    { name: "2 Juegos", n: 2, shots: [{ C: Sorpresa, w: 3.6 }, { C: ChipX3D, w: 1.5 }, { C: Nucleos, w: 4.5 }, { C: Apilada, w: 3.5 }] },
    { name: "Seguir", shots: [{ C: Equipos, w: 6.4 }] },
    { name: "3 Futuro", n: 3, shots: [{ C: Round3, w: 1.8 }, { C: PlacaAmd, w: 6.4 }, { C: PlacaIntel, w: 3.4 }, { C: MismaPlaca, w: 3.0 }] },
    { name: "4 Video integrado", n: 4, shots: [{ C: Round4, w: 2.3 }, { C: LetraF, w: 3.2 }, { C: AlgunosRyzen, w: 2.3 }, { C: PantallaNegra, w: 3.6 }] },
    { name: "Veredicto", shots: [{ C: QuienGana, w: 4.2 }] },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: 0.8 }, { C: Preguntas, w: 9.5 }] },
    { name: "Venta", shots: [{ C: TallaUnica, w: 5.0 }, { C: ALaMedida, w: 3.7 }] },
    { name: "Próximo video", shots: [{ C: ProximoPc, w: 5.8 }, { C: Outro, w: 2.9 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniIntelRyzen: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={orbit(0.25, 8.6, 3.4, [0, 0, 0])} look={[0, 2.6, 0]} ambient={1.2}>
      <Ring />
      <Fighters blue="point" red="point" blueMood="angry" redMood="angry" />
      <spotLight position={[0, 6, 1]} angle={0.6} penumbra={0.5} intensity={40} distance={12} />
    </World>
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{ ...big(200, BLUE) }}>Intel</div>
      <div style={{ ...big(90) }}>o</div>
      <div style={{ ...big(200, RED) }}>Ryzen</div>
      <div style={{ ...big(76, GOLD), marginTop: 14 }}>¿cuál te conviene?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1530, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={86} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: "#FFFFFF", ...outline(7) }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: GOLD, ...outline(6) }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
