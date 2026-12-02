// EdayCopy Digital · Publicidad (2026-12-01): "alquilamos, vendemos y hacemos mantenimiento de
// fotocopiadoras en Medellín". First video built with the lessons in aprendiendo-a-hacer-mejores-videos.md:
//  - flipped: the explosion first ("¿vas a pagar millones…?") and a chain of questions, each shown as a
//    comment bubble, that only get answered if you stay;
//  - 10 of the 16 effects: vertigo, comment bubble, before + after, pull-back reveal, headline wall,
//    depth scatter, zoom-through cut, sticky text, frame break and phone mockup;
//  - own sound effects made with Earshot (public/sfx/eday/), placed on the words of the voice.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-anuncio.json";
import { heavy } from "../estilos/tipo";
import { Confetti, orbit, Smoke, Sparks, Stage, Toy, V3 } from "../tanosoft/led/kit3d";
import { Sky, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { BeforeAfter, ChatBubble, CommentBubble, DepthScatter, FovRig, HeadlineWall, Label3D, PhoneMockup, vertigo } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Box3D, Copier3D, Drum3D, INK, Letters, M, OFFICE, outline, OWNER, Rollers3D, Sheet, TECH, Text3D, Toner3D } from "./insumos";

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

// ---------- Medellín backdrop: green mountains and the Metrocable ----------
const Medellin: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <group>
      {[
        [-8, -14, 7, "#2E7D4F"],
        [0, -16, 9, "#3B8F5A"],
        [8, -14, 7, "#2E7D4F"],
        [-14, -12, 6, "#4A9E66"],
        [14, -12, 6, "#4A9E66"],
      ].map(([x, z, h, c], k) => (
        <mesh key={k} position={[x as number, (h as number) / 2 - 0.5, z as number]} scale={[1.6, 1, 1]}>
          <coneGeometry args={[(h as number) * 0.9, h as number, 6]} />
          <M c={c as string} r={1} />
        </mesh>
      ))}
      {/* Metrocable: a line going up the mountain with cabins sliding */}
      <mesh position={[-4, 3.2, -10]} rotation={[0, 0, 0.42]}>
        <boxGeometry args={[14, 0.03, 0.03]} />
        <M c="#2A2A2A" />
      </mesh>
      {[0, 1, 2].map((k) => {
        const t = ((f * 0.004 + k / 3) % 1) - 0.5;
        return (
          <mesh key={k} position={[-4 + t * 12.8, 3.2 + t * 5.7 - 0.25, -10]}>
            <boxGeometry args={[0.5, 0.4, 0.4]} />
            <M c="#F2C230" />
          </mesh>
        );
      })}
    </group>
  );
};

// ---------- 0. Explosion ----------
// Vertigo on a copier with a huge price tag that sticks to it (sticky text) + the first comment.
const Millones: React.FC = () => {
  const f = useCurrentFrame();
  const { d, fov } = vertigo(f, 3.2, 9, 80, 2.0);
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0, 1.3, d]} look={[0, 0.9, 0]} ambient={1.1} floor="#6B707A">
        <FovRig fov={fov} />
        <Medellin />
        <Copier3D position={[0, 0, 0]} />
        <group position={[0, 0.55 + Math.sin(f / 6) * 0.04, 0.75]} rotation={[0, 0, Math.sin(f / 8) * 0.15]}>
          <Label3D text="$ $ $ millones" position={[0, 0, 0]} bg="#E5412D" color="#FFFFFF" scale={0.42} />
        </group>
        {Array.from({ length: 8 }, (_, k) => (
          <mesh key={k} position={[-2 + k * 0.6, 3 - ((f * 0.05 + k * 0.4) % 3), -1.5 - (k % 3)]} rotation={[f * 0.1, k, 0]}>
            <boxGeometry args={[0.36, 0.01, 0.18]} />
            <M c="#3BA55C" />
          </mesh>
        ))}
        <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <CommentBubble text="¿cuánto vale una fotocopiadora? 😳" user="papeleria_central" y={420} at={4} />
    </AbsoluteFill>
  );
};
const Espera: React.FC = () => {
  const f = useCurrentFrame();
  const freeze = f < 10;
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0, 1.3, 9]} look={[0, 0.9, 0]} ambient={1.1} floor="#6B707A">
        <FovRig fov={24} />
        <Medellin />
        <Copier3D position={[0, 0, 0]} />
      </World>
      <AbsoluteFill style={{ background: freeze ? "rgba(255,255,255,0.18)" : "transparent", filter: "grayscale(1)" }} />
      <Letters text="ESPERA…" y={500} size={190} color={CMYK.y} at={0} />
      <Text3D text="hay otra forma" y={720} size={110} color="#FFFFFF" at={s(1.1)} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 1. Rent vs buy (before + after) and the next fuse ----------
const MoneyPile: React.FC<{ n: number; label: string; color: string; cx: number }> = ({ n, label, color, cx }) => (
  <AbsoluteFill style={{ background: color }}>
    <div style={{ position: "absolute", left: cx, top: 420, translate: "-50% 0", fontFamily: heavy, fontSize: 110, color: "#FFFFFF", ...outline(7) }}>{label}</div>
    <div style={{ position: "absolute", left: cx, top: 620, translate: "-50% 0", display: "flex", flexWrap: "wrap", width: 420, justifyContent: "center", gap: 8 }}>
      {Array.from({ length: n }, (_, k) => (
        <div key={k} style={{ width: 92, height: 48, borderRadius: 8, background: "#3BA55C", border: "4px solid #1E6B3A", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 40, color: "#FFFFFF" }}>$</div>
      ))}
    </div>
  </AbsoluteFill>
);
const AlquilarVsComprar: React.FC = () => (
  <AbsoluteFill>
    <BeforeAfter
      before={<MoneyPile n={20} label="COMPRAR" color="#7A1F1F" cx={790} />}
      after={<MoneyPile n={3} label="ALQUILAR" color="#14532D" cx={290} />}
      labelBefore="la máquina completa"
      labelAfter="solo el alquiler"
      at={4}
      dur={40}
      to={0.55}
    />
  </AbsoluteFill>
);
const QuienArregla: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.6, 1.8, 5.4]} look={[0, 1.0, 0]}>
        <Copier3D position={[0.4, 0, -0.3]} rotY={-0.3} alert jam shake={f > 40 ? 1 : 0} />
        {f > 40 ? <Smoke origin={[0.4, 1.4, -0.3]} start={40} size={0.1} /> : null}
        <Toy position={[-1.0, 0, 0.5]} rotY={0.6} {...OWNER} mood={f > 40 ? "shock" : "happy"} anim={f > 40 ? "shake" : "shrug"} />
      </World>
      <CommentBubble text="¿y quién te la alquila? 🤔" user="oficina_poblado" y={360} at={2} tilt={2} />
      <CommentBubble text="¿y si se daña? 😩" user="colegio_envigado" y={620} at={s(1.8)} tilt={-3} width={700} />
    </AbsoluteFill>
  );
};

// ---------- 2. Who: pull-back reveal + the three verbs + brands ----------
// Starts on the logo filling the screen, then pulls back to the store in Medellín.
const Nosotros: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cam: V3 = [0, 2.4 + p * 1.2, 2.2 + p * 9];
  return (
    <AbsoluteFill>
      <World env="calle" cam={cam} look={[0, 2.2 - p * 0.6, 0]} floor="#9AA0A8">
        <Medellin />
        <mesh position={[0, 1.6, -0.8]}>
          <boxGeometry args={[6, 3.2, 1.6]} />
          <M c="#F4F1EA" />
        </mesh>
        <mesh position={[0, 3.35, 0.05]}>
          <boxGeometry args={[4.4, 0.9, 0.1]} />
          <M c="#FFFFFF" />
        </mesh>
        <mesh position={[0, 1.0, 0.02]}>
          <boxGeometry args={[4.6, 1.8, 0.05]} />
          <M c="#9FD3E8" e="#9FD3E8" ei={0.15} />
        </mesh>
        {[-1.4, 0, 1.4].map((x) => (
          <Copier3D key={x} position={[x, 0, -0.6]} scale={0.55} />
        ))}
        <Toy position={[-1.8, 0, 1.4]} rotY={0.4} {...TECH} anim="wave" />
        <Toy position={[1.8, 0, 1.4]} rotY={-0.4} {...OFFICE} anim="wave" phase={5} />
      </World>
      {/* the logo on the sign: huge at first (pull-back start) and parked on the sign */}
      <div style={{ position: "absolute", left: 540, top: interpolate(p, [0, 1], [900, 520]), translate: "-50% -50%", scale: String(interpolate(p, [0, 1], [3.2, 0.95])) }}>
        <EdayLogo width={300} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", opacity: interpolate(f, [s(1.6), s(2.0)], [0, 1], clamp) }}>
        <div style={{ ...big(90) }}>en Medellín</div>
      </div>
    </AbsoluteFill>
  );
};
const Verbo: React.FC<{ word: string; color: string; children: React.ReactNode; env: "menta" | "azul" | "arena" }> = ({ word, color, children, env }) => (
  <AbsoluteFill>
    <Sky env={env} />
    {children}
    <Text3D text={word} y={360} size={170} color={color} side={INK} at={0} enter="spin" depth={18} />
  </AbsoluteFill>
);
const Alquilamos: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 25], [-3, -0.6], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <Verbo word="alquilamos" color={CMYK.c} env="azul">
      <AbsoluteFill>
        <Stage cam={[0, 1.6, 6]} look={[0, 1.0, 0]} floor={null}>
          <Copier3D position={[x, 0, 0]} />
          <Toy position={[1.6, 0, 0.3]} rotY={-0.6} {...OWNER} anim={f > 25 ? "jump" : "idle"} />
        </Stage>
      </AbsoluteFill>
    </Verbo>
  );
};
const Vendemos: React.FC = () => {
  const f = useCurrentFrame();
  const stamp = interpolate(f, [6, 12], [2.4, 1], { ...clamp, easing: back });
  return (
    <Verbo word="vendemos" color={CMYK.m} env="arena">
      <AbsoluteFill>
        <Stage cam={orbit(f * 0.02, 5.6, 2, [0, 0.8, 0])} look={[0, 0.9, 0]} floor={null}>
          <Copier3D position={[0, 0, 0]} />
          <Confetti count={20} area={2} top={3.5} />
        </Stage>
      </AbsoluteFill>
      {f > 6 ? <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", scale: String(stamp), rotate: "-12deg", border: "12px solid #E5412D", color: "#E5412D", fontFamily: heavy, fontSize: 120, padding: "0 30px", borderRadius: 18, background: "rgba(255,255,255,0.85)" }}>¡TUYA!</div> : null}
    </Verbo>
  );
};
const Mantenimiento: React.FC = () => (
  <Verbo word="mantenimiento" color={CMYK.y} env="menta">
    <AbsoluteFill>
      <Stage cam={[0.4, 1.6, 7]} look={[0, 0.8, 0]} floor={null}>
        <Copier3D position={[0.6, 0, -0.2]} rotY={-0.5} />
        <Toy position={[-0.6, 0, 0.5]} rotY={0.9} {...TECH} anim="work" />
        <Sparks origin={[0.2, 1.0, 0.4]} loop={10} count={10} color="#FFD400" seed="mt" speed={0.05} />
      </Stage>
    </AbsoluteFill>
  </Verbo>
);
const Marcas: React.FC = () => (
  <AbsoluteFill>
    <Sky env="lila" />
    <DepthScatter items={["🖨️", "📄", "⚙️", "🖨️", "📄"]} count={18} seed="mk" />
    <HeadlineWall
      cards={[
        { text: "RICOH", color: "#E5412D" },
        { text: "HP", color: "#0096D6" },
        { text: "EPSON", color: "#1A3E9A" },
        { text: "TOSHIBA", color: "#E60012" },
        { text: "y más…", color: INK },
      ]}
      at={0}
      every={s(0.62)}
      top={560}
    />
    <DepthScatter items={["🖨️", "📄", "⚙️"]} count={18} seed="mk" front />
  </AbsoluteFill>
);

// ---------- 3. If it fails: zoom-through into the copier, repair with sticky labels ----------
const TeFalla: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.4, 1.9, 5.2]} look={[0, 1.0, 0]} ambient={1.1}>
        <Copier3D position={[0.6, 0, -0.2]} rotY={-0.4} alert jam shake={1} />
        <Smoke origin={[0.6, 1.5, -0.2]} start={0} size={0.12} />
        <Toy position={[-0.9, 0, 0.5]} rotY={0.6} {...OFFICE} mood="angry" anim="shake" />
      </World>
      <CommentBubble text="¿y si ya tengo una y me falla? 😤" user="cdi_laureles" y={400} at={2} tilt={-2} />
      {f > 30 ? <div style={{ position: "absolute", left: 780, top: 760, fontSize: 120, rotate: `${Math.sin(f / 3) * 15}deg` }}>💥</div> : null}
    </AbsoluteFill>
  );
};
// Zoom-through: the camera flies into the copier's panel; the screen fills the frame and the next shot
// starts inside the machine (cut transition, no catalogue wipe).
const AdentroZoom: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 34], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const cam: V3 = [0.42 * t + 0.3 * (1 - t), 1.6 * (1 - t) + 1.34 * t, 4.6 * (1 - t) + 0.62 * t];
  const fill = interpolate(f, [26, 36], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <World env="noche" cam={cam} look={[0.42, 1.28, 0.55]} ambient={1.1}>
        <Copier3D position={[0, 0, 0]} alert />
      </World>
      <AbsoluteFill style={{ background: `rgba(90,14,10,${fill})` }} />
      <Text3D text="la revisamos" y={380} size={120} color="#FFFFFF" at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const Reparamos: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [0, 8], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#14141C" }}>
      <World env="boveda" cam={orbit(0.5 + f * 0.012, 6.2, 2.6, [0, 1.0, 0])} look={[0, 1.0, 0]} ambient={1.3} floor="#2A2F3A">
        <group position={[0, 1.6, -0.3]}>
          <Drum3D position={[0, 0, 0]} scale={0.55} spin={f * 0.15} />
          <Label3D text="tambor" position={[0, 0.55, 0]} bg={CMYK.c} color="#FFFFFF" scale={0.32} />
        </group>
        <group position={[-1.1, 0.7, 0.3]}>
          <Toner3D position={[0, 0, 0]} rotation={[0, 0.6, 0]} scale={0.5} band={CMYK.m} />
          <Label3D text="tóner" position={[0, 0.45, 0]} bg={CMYK.m} color="#FFFFFF" scale={0.32} />
        </group>
        <group position={[1.2, 0.7, 0.3]}>
          <Rollers3D position={[0, 0, 0]} scale={0.3} spin={f * 0.2} rotY={-Math.PI / 2} />
          <Label3D text="rodillos" position={[0, 0.5, 0]} bg={CMYK.y} color={INK} scale={0.32} />
        </group>
        <Toy position={[0, 0, 1.1]} rotY={Math.PI} {...TECH} anim="work" scale={0.9} />
        <Sparks origin={[0, 1.2, 0.6]} loop={10} count={12} color="#FFD400" seed="rp" speed={0.05} />
      </World>
      <AbsoluteFill style={{ background: `rgba(90,14,10,${open})` }} />
      <Text3D text="la reparamos" y={380} size={120} color={CMYK.y} at={4} enter="swing" />
    </AbsoluteFill>
  );
};
const Lista: React.FC = () => (
  <AbsoluteFill>
    <BeforeAfter
      before={
        <AbsoluteFill style={{ background: "#3A1414" }}>
          <Sheet x={540} y={900} w={460} kind="rayas" at={-20} rot={-3} />
        </AbsoluteFill>
      }
      after={
        <AbsoluteFill style={{ background: "#0E3A24" }}>
          <Sheet x={540} y={900} w={460} kind="ok" at={-20} rot={-3} />
        </AbsoluteFill>
      }
      labelBefore="antes"
      labelAfter="lista ✓"
      at={2}
      dur={26}
      to={1}
    />
    <Text3D text="y la dejamos lista" y={360} size={110} color="#FFFFFF" at={0} enter="flip" />
  </AbsoluteFill>
);
const Repuestos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="archivo" cam={orbit(f * 0.02, 5.4, 2, [0, 1, 0])} look={[0, 1.1, 0]} ambient={1.2}>
        {[CMYK.c, CMYK.m, CMYK.y, "#888888"].map((c, k) => (
          <Toner3D key={c} position={[-1.5 + k, 1.0 + Math.sin(f / 8 + k) * 0.25, (k % 2) * 0.6 - 0.3]} rotation={[0.3, f * 0.03 + k, 0.2]} scale={0.45} band={c} />
        ))}
        <Box3D position={[0, 0.25, 0]} color="#C49A6C" size={[1.2, 0.5, 0.8]} />
      </World>
      <DepthScatter items={["⚙️", "🔩", "📦"]} count={20} seed="rq" front />
      <Text3D text="tóner y repuestos" y={380} size={110} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};

// ---------- 4. Why trust: frame break ----------
const PorQueConfiar: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 1.5, 4.4]} look={[0, 1.2, 0]}>
      <Toy {...OWNER} anim="shrug" mood="sad" />
    </World>
    <CommentBubble text="¿y por qué confiar en ustedes? 🤨" user="emprendedora_itagui" y={420} at={1} />
  </AbsoluteFill>
);
// The technician steps out of a photo: the scene is clipped to the frame, his toy (drawn again, unclipped)
// leans out over the border.
const SeisAnos: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [8, 28], [0, 1], { ...clamp, easing: back });
  const n = Math.round(interpolate(f, [4, 30], [0, 6], clamp));
  const tech: V3 = [0.2, -0.2 + out * 0.15, out * 1.6];
  return (
    <AbsoluteFill style={{ background: "#2A1F3A" }}>
      <div style={{ position: "absolute", left: 140, top: 560, width: 800, height: 900, background: "#FFFFFF", padding: 26, rotate: "-3deg", boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}>
        <div style={{ position: "relative", width: "100%", height: "86%", overflow: "hidden" }}>
          <World env="calle" cam={[0, 1.4, 4.4]} look={[0, 1.2, 0]} floor="#9AA0A8">
            <Medellin />
            <Copier3D position={[1.1, 0, -0.6]} rotY={-0.4} scale={0.8} />
          </World>
        </div>
        <div style={{ fontFamily: "'Caveat', cursive", fontSize: 64, color: INK, textAlign: "center", fontWeight: 700 }}>EdayCopy, Medellín</div>
      </div>
      <AbsoluteFill>
        <Stage cam={[0, 1.2, 7.5]} look={[0, 0.4, 0]} floor={null}>
          <Toy position={tech} {...TECH} anim={out > 0.9 ? "wave" : "walk"} />
        </Stage>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center" }}>
        <span style={{ ...big(220, CMYK.y) }}>+{n}</span>
        <span style={{ ...big(110) }}> años</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5. Last rocket: WhatsApp on a phone ----------
const WhatsCotiza: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [0, 20], [-35, -8], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
      <DepthScatter items={["💬", "🖨️", "✅"]} count={14} seed="wa" />
      <PhoneMockup x={540} y={820} scale={0.78} tilt={tilt} header={<><div style={{ width: 70, height: 70, borderRadius: 35, background: "#FFFFFF" }} /><div>EdayCopy Digital</div></>}>
        <ChatBubble text="Hola 👋 quiero cotizar una fotocopiadora" me at={4} typing />
        <ChatBubble text="¡Hola! Con gusto, ¿alquiler, compra o mantenimiento? 😊" at={s(1.6)} />
        <ChatBubble text="¡Las tres cosas! 😅" me at={s(2.8)} />
      </PhoneMockup>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: interpolate(f, [s(1.0), s(1.4)], [0, 1], clamp) }}>
        <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
      </div>
      <div style={{ position: "absolute", left: 40, top: 110 }}>
        <EdayLogo width={150} />
      </div>
    </AbsoluteFill>
  );
};

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-anuncio",
  rate: RATE,
  listOf: 1,
  giftStep: 5,
  music: "music/playful.wav",
  Badge: () => null,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", right: 36, top: 100, pointerEvents: "none" }}>
        <EdayLogo width={120} />
      </div>
    ),
    highlight: CMYK.y,
    captionBox: "rgba(20,20,28,0.8)",
    base: INK,
  },
  cycle: ["cut", "whip", "flash", "zoom", "cut", "whip"],
  steps: [
    { name: "Explosión", shots: shotsOf(0, [Millones, Espera], ["Espera"]) },
    { name: "Alquilar o comprar", shots: shotsOf(1, [AlquilarVsComprar, QuienArregla], ["Pero"]) },
    { name: "Nosotros", shots: shotsOf(2, [Nosotros, Alquilamos, Vendemos, Mantenimiento, Marcas], ["alquilamos", "vendemos", "hacemos", "Ricoh"]) },
    { name: "¿Y si falla?", shots: shotsOf(3, [TeFalla, AdentroZoom, Reparamos, Lista, Repuestos], ["La", "reparamos", "dejamos", "con"], [2]) },
    { name: "¿Por qué confiar?", shots: shotsOf(4, [PorQueConfiar, SeisAnos], ["Llevamos"]) },
    { name: "WhatsApp", shots: [{ C: WhatsCotiza }] },
  ],
});

// ---------- Sound effects on the words of the voice ----------
const wordFrame = (i: number, word: string) => {
  const w = WORDS[i].find((x) => bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number }[] = [
  { at: 0, file: "golpe", vol: 0.7 },
  { at: wordFrame(0, "millones"), file: "monedas", vol: 0.5 },
  { at: Base.starts[0] + 6, file: "burbuja", vol: 0.6 },
  { at: wordFrame(0, "espera"), file: "zoom", vol: 0.6 },
  { at: wordFrame(1, "alquilas"), file: "zoom", vol: 0.4 },
  { at: wordFrame(1, "pero"), file: "burbuja", vol: 0.6 },
  { at: wordFrame(1, "quién") + s(1.8), file: "burbuja", vol: 0.6 },
  { at: wordFrame(2, "nosotros"), file: "golpe", vol: 0.6 },
  { at: wordFrame(2, "vendemos") + 6, file: "golpe", vol: 0.5 },
  { at: wordFrame(2, "hacemos"), file: "llave", vol: 0.5 },
  { at: wordFrame(2, "ricoh"), file: "burbuja", vol: 0.4 },
  { at: Base.starts[3] + 4, file: "burbuja", vol: 0.6 },
  { at: wordFrame(3, "la"), file: "riser", vol: 0.35 },
  { at: wordFrame(3, "reparamos"), file: "llave", vol: 0.6 },
  { at: wordFrame(3, "dejamos"), file: "zoom", vol: 0.5 },
  { at: Base.starts[4] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(4, "llevamos"), file: "camara", vol: 0.6 },
  { at: Base.starts[5] + 4, file: "teclas", vol: 0.4 },
  { at: Base.starts[5] + s(1.6), file: "whatsapp", vol: 0.7 },
  { at: Base.starts[5] + s(2.8), file: "whatsapp", vol: 0.7 },
];

export const EdayAnuncio = {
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
export const MiniEdayAnuncio: React.FC = () => (
  <AbsoluteFill>
    <World env="calle" cam={[0, 2.2, 7.5]} look={[0, 1.6, 0]} floor="#9AA0A8">
      <Medellin />
      {[-1.5, 0, 1.5].map((x) => (
        <Copier3D key={x} position={[x, 0, -0.4]} scale={0.7} />
      ))}
      <Toy position={[-2.2, 0, 1]} rotY={0.5} {...TECH} anim="point" />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.8) 0%, rgba(20,20,28,0.35) 40%, rgba(20,20,28,0) 55%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ ...big(120, CMYK.c) }}>Alquilamos</div>
      <div style={{ ...big(120, CMYK.m) }}>vendemos</div>
      <div style={{ ...big(86, CMYK.y) }}>y reparamos</div>
      <div style={{ ...big(70) }}>fotocopiadoras en Medellín</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={260} />
    </div>
  </AbsoluteFill>
);
