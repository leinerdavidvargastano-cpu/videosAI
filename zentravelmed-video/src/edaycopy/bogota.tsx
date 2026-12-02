// EdayCopy Digital · Historia real: "la fotocopiadora que nadie pudo arreglar en Bogotá" (2026-12-01).
// Stories told by the owner; the technician Eduardo Vargas is named with permission; clients stay
// anonymous; the Google review is only mentioned (no invented review text is shown).
// Flipped: the explosion first and a chain of questions. Effects: sticky labels, map route, hero
// pull-back, before + after, exploded view, zoom-through with a doodle circle, frame break, comment
// bubbles, phone mockup, depth scatter.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-bogota.json";
import { heavy } from "../estilos/tipo";
import { hand } from "../estilos/papel";
import { Confetti, orbit, Smoke, Sparks, Stage, Toy, V3 } from "../tanosoft/led/kit3d";
import { Sky, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { BeforeAfter, ChatBubble, CommentBubble, DepthScatter, Label3D, PhoneMockup } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, Drum3D, INK, Letters, OFFICE, outline, OWNER, Rollers3D, TECH, Text3D, Toner3D } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const CLIENTA = { shirt: "#C2410C", hair: "#3A2618", skin: "#E7B58C", glasses: true } as const;
const OTHERS = { shirt: "#6B7280", hair: "#1B1B1F", skin: "#D9A37A" } as const;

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

// 2D map of Colombia (simplified outline) with city pins.
const CITIES: Record<string, [number, number]> = {
  Barranquilla: [470, 470],
  Cartagena: [400, 540],
  Montería: [380, 690],
  Medellín: [420, 880],
  Bogotá: [600, 1010],
  Cali: [360, 1140],
};
const ColombiaMap: React.FC<{ show: string[]; route?: number; at?: number; truck?: boolean }> = ({ show, route = 0, at = 0, truck }) => {
  const f = useCurrentFrame();
  const [bx, by] = CITIES["Bogotá"];
  const [mx, my] = CITIES["Medellín"];
  const tx = bx + (mx - bx) * route;
  const ty = by + (my - by) * route - Math.sin(route * Math.PI) * 120;
  return (
    <AbsoluteFill style={{ background: "#2F7FB8" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M 330 560 L 400 500 L 470 450 L 540 430 L 600 360 L 680 330 L 700 380 L 640 440 L 640 520 L 690 600 L 760 640 L 860 660 L 900 720 L 880 800 L 940 860 L 960 980 L 900 1060 L 930 1200 L 880 1330 L 900 1460 L 860 1560 L 780 1480 L 700 1420 L 600 1380 L 520 1300 L 420 1290 L 330 1240 L 300 1160 L 330 1080 L 290 980 L 300 880 L 270 800 L 300 700 L 290 620 Z" fill="#E9D8A6" stroke={INK} strokeWidth={6} />
        {route > 0 ? <path d={`M ${bx} ${by} Q ${(bx + mx) / 2} ${(by + my) / 2 - 240} ${mx} ${my}`} stroke="#E5412D" strokeWidth={10} fill="none" strokeDasharray="22 16" pathLength={1} style={{ strokeDasharray: `${route} 1` }} /> : null}
      </svg>
      {show.map((c, k) => {
        const [x, y] = CITIES[c];
        const p = interpolate(f, [at + k * 6, at + k * 6 + 10], [0, 1], { ...clamp, easing: back });
        return (
          <div key={c} style={{ position: "absolute", left: x, top: y, translate: "-50% -100%", scale: String(p), display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: INK, background: "#FFFFFF", borderRadius: 12, padding: "2px 12px", marginBottom: 6 }}>{c}</div>
            <div style={{ width: 34, height: 34, borderRadius: "50% 50% 50% 0", rotate: "-45deg", background: c === "Medellín" ? "#1E9E5A" : "#E5412D", border: "4px solid #FFFFFF" }} />
          </div>
        );
      })}
      {truck ? <div style={{ position: "absolute", left: tx, top: ty, translate: "-50% -50%", fontSize: 110, scale: `${mx < bx ? -1 : 1} 1` }}>🚚</div> : null}
    </AbsoluteFill>
  );
};

// ---------- 0. Explosion ----------
const NadieEnBogota: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.5 + f * 0.012, 7.0, 2.2, [0, 1.1, 0])} look={[0, 1.3, 0]} ambient={1.1}>
        <Copier3D position={[0, 0, 0]} alert jam />
        <Smoke origin={[0, 1.5, 0]} start={0} size={0.12} />
        <group position={[0, 2.1, 0]}>
          <Label3D text="BOGOTÁ" position={[0, 0, 0]} bg="#E5412D" color="#FFFFFF" scale={0.32} />
        </group>
        <Toy position={[-1.3, 0, 0.6]} rotY={0.6} {...OTHERS} anim="shrug" mood="sad" />
        <Toy position={[1.3, 0, 0.6]} rotY={-0.6} {...OTHERS} anim="shrug" mood="sad" phase={6} />
        <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <Text3D text="nadie pudo" y={360} size={170} color="#FF5A4A" side="#4A0A06" at={4} enter="drop" depth={18} />
    </AbsoluteFill>
  );
};
const AMedellin: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ColombiaMap show={["Bogotá", "Medellín"]} route={interpolate(f, [4, 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) })} truck />
      <Text3D text="hasta Medellín" y={300} size={130} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};

// ---------- 1. Who fixed it ----------
const QuienLaArreglo: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...OFFICE} mood="shock" anim="shrug" />
    </World>
    <CommentBubble text="¿y quién la arregló? 🤔" user="empresa_bogota" y={420} at={1} width={720} />
  </AbsoluteFill>
);
// Hero shot: low angle on Eduardo with his name stuck to him, the camera rising and pulling back.
const Eduardo: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.6 - p * 0.6, 0.5 + p * 0.9, 2.2 + p * 2.6]} look={[0, 1.3, 0]}>
        <group>
          <Toy {...TECH} anim={p > 0.6 ? "wave" : "idle"} />
          <Label3D text="Eduardo Vargas" position={[0, 2.15, 0]} bg={CMYK.y} color={INK} scale={0.34} />
        </group>
        <Copier3D position={[1.6, 0, -1.2]} rotY={-0.5} scale={0.8} />
        <Sparks origin={[0, 1.6, 0]} start={4} count={24} color="#FFD400" seed="ed" speed={0.07} />
      </World>
      <Typed text="nuestro técnico" y={1180} size={70} at={s(1.6)} />
    </AbsoluteFill>
  );
};
const Typed: React.FC<{ text: string; y: number; size: number; color?: string; at?: number }> = ({ text, y, size, color = "#FFFFFF", at = 0 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.floor((f - at) * 1.4));
  return <Center top={y} style={{ fontFamily: sans, fontWeight: 800, fontSize: size, color, ...outline(Math.round(size / 12)) }}>{text.slice(0, n)}</Center>;
};
const Funcionando: React.FC = () => (
  <AbsoluteFill>
    <BeforeAfter
      before={
        <AbsoluteFill style={{ background: "#2A1414" }}>
          <Stage cam={[0, 1.6, 5.4]} look={[0, 0.9, 0]} floor={null}>
            <Copier3D position={[1.3, 0, 0]} rotY={-0.3} scale={0.75} alert jam />
            <Smoke origin={[1.3, 1.2, 0]} start={0} size={0.1} />
          </Stage>
          <div style={{ position: "absolute", left: 790, top: 420, translate: "-50% 0", fontFamily: heavy, fontSize: 80, color: "#FF8A7A", ...outline(6) }}>BOGOTÁ</div>
        </AbsoluteFill>
      }
      after={
        <AbsoluteFill style={{ background: "#0E2A1E" }}>
          <Stage cam={[0, 1.6, 5.4]} look={[0, 0.9, 0]} floor={null}>
            <Copier3D position={[-1.3, 0, 0]} rotY={0.3} scale={0.75} paper={1} />
            <Confetti count={16} area={1.6} top={3} />
          </Stage>
          <div style={{ position: "absolute", left: 290, top: 420, translate: "-50% 0", fontFamily: heavy, fontSize: 80, color: "#7CF5B0", ...outline(6) }}>MEDELLÍN</div>
        </AbsoluteFill>
      }
      labelBefore="no la pudieron arreglar"
      labelAfter="funcionando ✓"
      at={4}
      dur={34}
      to={0.5}
    />
  </AbsoluteFill>
);
const EnGoogle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <DepthScatter items={["💬", "👍", "🖨️"]} count={16} seed="go" />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", scale: String(interpolate(f, [0, 12], [0.6, 1], { ...clamp, easing: back })), background: "#FFFFFF", borderRadius: 40, padding: "40px 60px", boxShadow: "0 30px 60px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <EdayLogo width={260} />
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK }}>nos dejó una reseña</div>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#1A73E8" }}>en Google</div>
      </div>
      <Text3D text="hasta lo contó" y={360} size={120} color="#FFFFFF" at={0} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 2. One single piece ----------
const NoEsLaUnica: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...TECH} anim="point" />
    </World>
    <Letters text="NO ES LA ÚNICA" y={420} size={130} color="#FFFFFF" at={0} />
  </AbsoluteFill>
);
// Exploded view: every part flies out with a "cambiar" tag — what others wanted to replace.
const MedioEquipo: React.FC = () => {
  const f = useCurrentFrame();
  const e = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <World env="boveda" cam={orbit(0.4 + f * 0.01, 7.2, 2.4, [0, 1, 0])} look={[0, 1.1, 0]} ambient={1.2}>
        <Copier3D position={[0, 0, 0]} />
        <group position={[-1.6 * e, 1.2 + 0.9 * e, 0.4]}>
          <Drum3D scale={0.4} />
          <Label3D text="cambiar" position={[0, 0.45, 0]} bg="#E5412D" color="#FFFFFF" scale={0.24} />
        </group>
        <group position={[1.7 * e, 1.0 + 0.7 * e, 0.3]}>
          <Rollers3D scale={0.25} rotY={-Math.PI / 2} />
          <Label3D text="cambiar" position={[0, 0.45, 0]} bg="#E5412D" color="#FFFFFF" scale={0.24} />
        </group>
        <group position={[0.2, 1.3 + 1.6 * e, 0.4]}>
          <Toner3D scale={0.35} band={CMYK.c} />
          <Label3D text="cambiar" position={[0, 0.4, 0]} bg="#E5412D" color="#FFFFFF" scale={0.24} />
        </group>
        <Toy position={[-1.9, 0, 1.2]} rotY={0.7} {...OTHERS} anim="point" />
      </World>
      <Text3D text="«cambien medio equipo»" y={340} size={96} color="#FF8A7A" at={0} enter="swing" />
      <Typed text="y actualizar el sistema" y={470} size={58} at={s(2.6)} />
    </AbsoluteFill>
  );
};
// Zoom-through to the one small part, circled by hand.
const UnaPieza: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cam: V3 = [1.8 * (1 - t) + 0.35 * t, 1.6 * (1 - t) + 0.85 * t, 4.8 * (1 - t) + 1.9 * t];
  const step = Math.floor(f / 3);
  const j = (k: number) => (random(`up${step}${k}`) - 0.5) * 10;
  return (
    <AbsoluteFill>
      <World env="noche" cam={cam} look={[0, 0.65, 0.55]} ambient={1.2}>
        <Copier3D position={[0, 0, 0]} />
        <mesh position={[0, 0.66, 0.62]}>
          <boxGeometry args={[0.09, 0.05, 0.03]} />
          <meshStandardMaterial color="#FFD400" emissive="#FFB000" emissiveIntensity={1.4} />
        </mesh>
        <pointLight position={[0, 0.8, 1.0]} intensity={3} color="#FFD27A" distance={2} />
      </World>
      {f > 36 ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={540 + j(1)} cy={1010 + j(2)} rx={170 + j(3)} ry={120 + j(4)} stroke="#FFD400" strokeWidth={12} fill="none" />
        </svg>
      ) : null}
      <Text3D text="una sola pieza" y={360} size={130} color={CMYK.y} side="#5A3A00" at={4} enter="flip" />
    </AbsoluteFill>
  );
};
const QuedoFuncionando: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.3 + f * 0.015, 5.6, 2, [0, 0.9, 0])} look={[0, 1.0, 0]}>
        <Copier3D position={[0.4, 0, -0.2]} paper={interpolate(f, [0, 30], [0, 1], clamp)} />
        <Toy position={[-1.1, 0, 0.5]} rotY={0.7} {...TECH} anim="jump" />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <Letters text="¡FUNCIONANDO!" y={400} size={140} color="#22C55E" at={0} />
    </AbsoluteFill>
  );
};

// ---------- 3. Why they come back ----------
const PorQueVuelven: React.FC = () => (
  <AbsoluteFill>
    <World env="rosa" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...OWNER} anim="shrug" />
    </World>
    <CommentBubble text="¿y por qué la gente vuelve? 🤔" user="papeleria_estadio" y={420} at={1} />
  </AbsoluteFill>
);
// Frame break: the client walks out of the 2020 photo holding the invoice.
const LaFactura: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [10, 34], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "#2A1F3A" }}>
      <div style={{ position: "absolute", left: 140, top: 520, width: 800, height: 900, background: "#FFFFFF", padding: 26, rotate: "-3deg", boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}>
        <div style={{ position: "relative", width: "100%", height: "86%", overflow: "hidden", filter: "sepia(0.6)" }}>
          <World env="calle" cam={[0, 1.4, 5]} look={[0, 1.0, 0]} floor="#9AA0A8">
            <Copier3D position={[0.9, 0, -0.6]} rotY={-0.4} scale={0.8} />
          </World>
        </div>
        <div style={{ fontFamily: hand, fontSize: 64, color: INK, textAlign: "center", fontWeight: 700 }}>2020</div>
      </div>
      <AbsoluteFill>
        <Stage cam={[0, 1.2, 7.5]} look={[0, 0.4, 0]} floor={null}>
          <Toy position={[-0.6, -0.2 + out * 0.15, out * 1.8]} {...CLIENTA} anim={out > 0.9 ? "serve" : "walk"} />
        </Stage>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 640, top: 1180 - out * 120, rotate: "8deg", scale: String(out), width: 300, padding: "18px 22px", background: "#FFFDF6", borderRadius: 10, boxShadow: "0 16px 30px rgba(0,0,0,0.4)", fontFamily: sans, color: INK }}>
        <div style={{ fontFamily: heavy, fontSize: 52 }}>FACTURA</div>
        <div style={{ fontWeight: 800, fontSize: 30 }}>EdayCopy · 2020</div>
        {[0, 1, 2].map((k) => (
          <div key={k} style={{ height: 10, marginTop: 10, width: `${90 - k * 20}%`, background: "#D1D5DB", borderRadius: 5 }} />
        ))}
      </div>
      <Text3D text="volvió con la factura" y={300} size={100} color="#FFFFFF" at={4} enter="swing" />
    </AbsoluteFill>
  );
};
const OtraParte: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0.4, 1.8, 5.2]} look={[0, 1.0, 0]} ambient={1.1}>
      <Copier3D position={[0.6, 0, -0.2]} rotY={-0.4} alert jam shake={1} body="#D9D2C4" />
      <Smoke origin={[0.6, 1.5, -0.2]} start={0} size={0.12} />
      <Toy position={[-0.9, 0, 0.5]} rotY={0.6} {...CLIENTA} mood="angry" anim="shake" />
      <group position={[0.6, 2.2, -0.2]}>
        <Label3D text="comprada en otra parte" position={[0, 0, 0]} bg="#6B7280" color="#FFFFFF" scale={0.3} />
      </group>
    </World>
    <Letters text="LE SALIÓ MALA" y={380} size={130} color="#FF5A4A" at={2} />
  </AbsoluteFill>
);

// ---------- 4. The philosophy ----------
const NoBarato: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      {[0, 1, 2].map((k) => {
        const at = 4 + k * 6;
        const p = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: back });
        return (
          <div key={k} style={{ position: "absolute", left: 200 + k * 340, top: 900 + (k % 2) * 80, translate: "-50% -50%", scale: String(p), rotate: `${(k - 1) * 12}deg` }}>
            <div style={{ background: "#F2C230", padding: "18px 30px", borderRadius: "12px 40px 40px 12px", fontFamily: heavy, fontSize: 60, color: INK, boxShadow: "0 12px 24px rgba(0,0,0,0.25)" }}>BARATO</div>
            <div style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 12, background: "#E5412D", rotate: "-14deg", scale: `${interpolate(f, [at + 10, at + 16], [0, 1], clamp)} 1` }} />
          </div>
        );
      })}
      <Text3D text="no vendemos" y={330} size={130} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="cualquier cosa barata" y={470} size={96} color="#E5412D" side="#4A0A06" at={8} enter="swing" />
    </AbsoluteFill>
  );
};
const QueDure: React.FC = () => {
  const f = useCurrentFrame();
  const year = Math.round(interpolate(f, [4, 60], [2020, 2026], clamp));
  return (
    <AbsoluteFill>
      <World env="calle" cam={orbit(0.3 + f * 0.012, 5.6, 2, [0, 0.9, 0])} look={[0, 1.0, 0]}>
        <Copier3D position={[0, 0, 0]} paper={(f % 40) / 40} />
        <Toy position={[-1.2, 0, 0.6]} rotY={0.6} {...OFFICE} anim="wave" />
      </World>
      <Center top={300} style={{ fontFamily: heavy, fontSize: 200, color: "#FFFFFF", ...outline(9) }}>{year}</Center>
      <Typed text="y sigue funcionando" y={520} size={66} color={CMYK.y} at={20} />
    </AbsoluteFill>
  );
};
const NoNosLlames: React.FC = () => {
  const f = useCurrentFrame();
  const ring = f < 24 ? Math.sin(f * 2) * 10 : 0;
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.6, 5]} look={[0, 1.0, 0]}>
        <Toy position={[-0.6, 0, 0]} {...TECH} anim="idle" />
        <Toy position={[0.8, 0, 0.2]} {...OWNER} anim="wave" phase={4} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 800, translate: "-50% -50%", rotate: `${ring}deg`, fontSize: 200, filter: f > 24 ? "grayscale(1)" : "none", opacity: f > 24 ? 0.6 : 1 }}>📞</div>
      {f > 24 ? <div style={{ position: "absolute", left: 540, top: 800, translate: "-50% -50%", width: 260, height: 16, background: "#E5412D", rotate: "-30deg", borderRadius: 8 }} /> : null}
      <Text3D text="entre menos nos llames," y={320} size={92} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="mejor" y={460} size={170} color="#22C55E" side="#0B3A20" at={s(1.6)} enter="spin" />
    </AbsoluteFill>
  );
};

// ---------- 5. Close ----------
const Ciudades: React.FC = () => (
  <AbsoluteFill>
    <ColombiaMap show={["Medellín", "Bogotá", "Cali", "Montería", "Cartagena", "Barranquilla"]} at={2} />
    <Text3D text="alquilamos, vendemos" y={240} size={90} color="#FFFFFF" at={0} enter="flip" />
    <Text3D text="y reparamos" y={350} size={110} color={CMYK.y} at={s(1.0)} enter="swing" />
  </AbsoluteFill>
);
const Whats: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
    <PhoneMockup x={540} y={800} scale={0.76} tilt={-8} header={<><div style={{ width: 70, height: 70, borderRadius: 35, background: "#FFFFFF" }} /><div>EdayCopy Digital</div></>}>
      <ChatBubble text="Hola, mi fotocopiadora no la ha podido arreglar nadie 😩" me at={4} typing />
      <ChatBubble text="Tranquilo, mándanos el modelo y la revisamos 💪" at={s(1.5)} />
    </PhoneMockup>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1340, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
    </div>
  </AbsoluteFill>
);

const CW = cutsAt(5, ["Escríbenos"]);
const CLOSE_S = (Math.ceil(((voice.seconds[5] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-bogota",
  rate: RATE,
  listOf: 1,
  giftStep: 5,
  music: "music/warm.wav",
  Badge: () => null,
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
  cycle: ["cut", "whip", "zoom", "cut", "flash", "slide", "whip"],
  steps: [
    { name: "Explosión", shots: shotsOf(0, [NadieEnBogota, AMedellin], ["así"]) },
    { name: "¿Quién la arregló?", shots: shotsOf(1, [QuienLaArreglo, Eduardo, Funcionando, EnGoogle], ["Eduardo", "La", "y"]) },
    { name: "Una sola pieza", shots: shotsOf(2, [NoEsLaUnica, MedioEquipo, UnaPieza, QuedoFuncionando], ["A", "Eduardo", "y"], [2]) },
    { name: "¿Por qué vuelven?", shots: shotsOf(3, [PorQueVuelven, LaFactura, OtraParte], ["Una", "máquina"]) },
    { name: "Filosofía", shots: shotsOf(4, [NoBarato, QueDure, NoNosLlames], ["preferimos", "Entre"]) },
    { name: "Cierre", shots: [{ C: Ciudades, w: CW[0] / RATE }, { C: Whats, w: CLOSE_S - CW[0] / RATE }] },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number }[] = [
  { at: 0, file: "encendido", vol: 0.5 },
  { at: 6, file: "golpe", vol: 0.6 },
  { at: wordFrame(0, "así"), file: "camion", vol: 0.45 },
  { at: Base.starts[1] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(1, "eduardo"), file: "golpe", vol: 0.5 },
  { at: wordFrame(1, "la"), file: "zoom", vol: 0.5 },
  { at: wordFrame(1, "y"), file: "burbuja", vol: 0.5 },
  { at: wordFrame(2, "a"), file: "riser", vol: 0.35 },
  { at: wordFrame(2, "eduardo"), file: "llave", vol: 0.6 },
  { at: wordFrame(2, "y", 8), file: "golpe", vol: 0.5 },
  { at: Base.starts[3] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(3, "una"), file: "papel", vol: 0.5 },
  { at: wordFrame(3, "máquina"), file: "encendido", vol: 0.4 },
  { at: wordFrame(4, "porque") + 8, file: "sello", vol: 0.5 },
  { at: wordFrame(4, "entre"), file: "telefono", vol: 0.5 },
  { at: wordFrame(5, "escríbenos") + 4, file: "teclas", vol: 0.4 },
  { at: wordFrame(5, "escríbenos") + s(1.5), file: "whatsapp", vol: 0.7 },
];

export const EdayBogota = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

export const MiniEdayBogota: React.FC = () => (
  <AbsoluteFill>
    <World env="noche" cam={[0.4, 1.6, 5.2]} look={[0, 1.2, 0]} ambient={1.2}>
      <Copier3D position={[0.5, 0, -0.3]} rotY={-0.3} alert />
      <Toy position={[-0.9, 0, 0.6]} rotY={0.6} {...TECH} anim="point" />
      <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.8) 0%, rgba(20,20,28,0.3) 40%, rgba(20,20,28,0) 55%)" }} />
    <Center top={220} style={{ ...big(96) }}>En Bogotá</Center>
    <Center top={330} style={{ ...big(130, "#FF5A4A") }}>nadie pudo</Center>
    <Center top={480} style={{ ...big(86, CMYK.y) }}>arreglarla…</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={240} />
    </div>
  </AbsoluteFill>
);
