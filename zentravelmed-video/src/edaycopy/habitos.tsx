// EdayCopy Digital · 5 malos hábitos que están dañando tu fotocopiadora (2026-12-09). User request: "5 malos hábitos
// que están dañando tu fotocopiadora" + "pregúntale algo al usuario para que comente". The tinto on top of the machine,
// a power strip shared with other devices, never cleaning the glass, working it past its recommended monthly volume, and
// waiting for it to fail before maintenance. Sources in voz-eday-habitos.json ("verificacion"). No prices.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { orbit, Sparks, Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import voice from "../voiceover-eday-habitos.json";
import { Copier3D, OFFICE, OWNER, TECH } from "./insumos";
import {
  big, Center, Chip, clamp, CMYK, Cue, Cup3D, Dark, EdayLogo, Escena, Escribenos, Garabato, GREEN, Hoja, makeLista,
  pop, Pregunta, Punch, RED, Sello, Spill3D, Strip3D, timing, Titulo, Venta, VoiceJson, wordTime,
} from "./lista";

const RATE = 1.15;
const V = voice as unknown as VoiceJson;
const { W, startsAt, shotsOf, at } = timing(V, RATE);

// ---------- 0 · Hook ----------
const Cinco: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Punch a={0} amount={0.08}>
      <Dark tint="#2B1B3D">
        <Center top={300} style={{ ...big(420, CMYK.m), scale: String(interpolate(f, [0, 7], [2.6, 1], clamp)) }}>5</Center>
        <Center top={800} style={{ ...big(110), opacity: pop(f, at(0, "malos") - 2, 10) }}>malos hábitos</Center>
        <Center top={930} style={{ ...big(84, CMYK.y), opacity: pop(f, at(0, "dañando") - 2, 10) }}>que dañan tu</Center>
        <Center top={1030} style={{ ...big(84, CMYK.y), opacity: pop(f, at(0, "fotocopiadora") - 2, 10) }}>fotocopiadora</Center>
      </Dark>
    </Punch>
  );
};
const T0 = startsAt(0, ["y"]);
const NadieSeDa: React.FC = () => (
  <AbsoluteFill>
    <Escena env="noche" speed={0.004} copier={{ paper: 1, ugly: true }} person={{ ...OWNER, mood: "happy", anim: "idle" }} smoke />
    <Chip text="🐢 poco a poco…" x={540} y={330} a={0} size={54} />
    <Chip text="🙈 y nadie se da cuenta" x={540} y={460} a={at(0, "nadie", T0[1]) - 2} bg={CMYK.y} size={54} rot={-2} />
  </AbsoluteFill>
);

// ---------- 1 · The tinto on top ----------
const T1 = startsAt(1, ["si"]);
const Tinto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(0.5 + f * 0.008, 3.6, 2.4, [0.2, 1.2, 0])} look={[0.2, 1.2, 0]}>
        <Copier3D position={[0.35, 0, 0]} />
        <Cup3D position={[0.2, 1.46, 0.15]} scale={1.3} />
        <Toy position={[-1.0, 0, 0.5]} rotY={0.6} {...OFFICE} anim="wave" />
      </World>
      <Titulo t="el tinto ☕" sub="encima de la máquina" a={0} />
    </AbsoluteFill>
  );
};
const Riega: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T1[1];
  const tip = interpolate(f, [at(1, "riega", t0) - 4, at(1, "riega", t0) + 8], [0, 1], clamp);
  const spill = interpolate(f, [at(1, "riega", t0) + 4, at(1, "riega", t0) + 30], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(0.6 + f * 0.008, 3.4, 2.6, [0.2, 1.2, 0])} look={[0.2, 1.2, 0]}>
        <Copier3D position={[0.35, 0, 0]} shake={spill > 0.5 ? 0.6 : 0} alert={spill > 0.5} />
        <Cup3D position={[0.2, 1.46, 0.15]} scale={1.3} tip={tip} />
        <Spill3D position={[0.45, 1.47, 0.15]} amount={spill} />
        {spill > 0.6 ? <Sparks origin={[0.9, 1.2, 0.4]} count={16} /> : null}
      </World>
      <Chip text="💧 se riega por dentro" x={540} y={330} a={at(1, "riega", t0) - 2} bg={CMYK.c} fg="#FFFFFF" size={52} />
      <Sello text="🔥 riesgo de incendio" a={at(1, "incendio", t0) - 2} y={1200} size={56} />
    </AbsoluteFill>
  );
};

// ---------- 2 · Power strip ----------
const T2 = startsAt(2, ["los"]);
const Multitoma: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "aparatos");
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(0.3 + f * 0.01, 2.6, 1.6, [0, 0.2, 0])} look={[0, 0.2, -0.2]}>
        <Strip3D position={[0, 0, 0]} plugs={Math.min(6, 1 + Math.max(0, Math.floor((f - 4) / 5)))} glow={f > a ? 0.8 : 0} />
        {f > a ? <Sparks origin={[0, 0.3, 0]} count={14} /> : null}
      </World>
      <Titulo t="una multitoma" sub="con otros aparatos" a={0} />
      <Sello text="sobrecarga" a={a - 2} y={1200} />
    </AbsoluteFill>
  );
};
const Pared: React.FC = () => {
  const t0 = T2[1];
  const f = useCurrentFrame();
  const plug = interpolate(f, [at(2, "enchufarla", t0) - 2, at(2, "enchufarla", t0) + 10], [0, 1], clamp);
  return (
    <Dark tint="#0F3D2A">
      <Center top={280} style={big(60, "#86EFAC")}>lo que piden</Center>
      <Center top={350} style={big(60, "#86EFAC")}>los fabricantes</Center>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={0} y={460} width={1080} height={800} fill="#E7E5E4" />
        <rect x={360} y={640} width={360} height={440} rx={36} fill="#FAFAF9" stroke="#A8A29E" strokeWidth={8} />
        <rect x={480} y={790} width={18} height={66} rx={6} fill="#44403C" />
        <rect x={582} y={790} width={18} height={66} rx={6} fill="#44403C" />
        <g transform={`translate(0 ${(1 - plug) * 320})`}>
          <rect x={440} y={760} width={200} height={150} rx={22} fill="#1F2937" />
          <path d="M 540 910 L 540 1300" stroke="#1F2937" strokeWidth={26} />
        </g>
      </svg>
      <Sello ok text="directo a la pared" a={at(2, "pared", t0) - 2} y={1330} size={58} />
    </Dark>
  );
};

// ---------- 3 · Dirty glass ----------
const T3 = startsAt(3, ["polvo"]);
const Vidrio: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark>
      <Titulo t="nunca limpiar" sub="el vidrio" a={0} />
      <div style={{ position: "absolute", left: 110, top: 600, width: 860, height: 560, background: "linear-gradient(160deg, rgba(186,230,253,0.6), rgba(125,211,252,0.25))", border: "10px solid #64748B", borderRadius: 18, overflow: "hidden" }}>
        {Array.from({ length: 60 }, (_, k) => (
          <div key={k} style={{ position: "absolute", left: random(`dx${k}`) * 840, top: random(`dy${k}`) * 540, width: 6 + random(`ds${k}`) * 12, height: 6 + random(`ds${k}`) * 12, borderRadius: 99, background: "rgba(80,70,60,0.75)", opacity: interpolate(f, [k * 0.6, k * 0.6 + 6], [0, 1], clamp) }} />
        ))}
        {[0, 1, 2].map((k) => (
          <div key={k} style={{ position: "absolute", left: 200 + k * 230, top: 180 + (k % 2) * 140, width: 110, height: 150, borderRadius: "50%", border: "5px dotted rgba(90,80,70,0.55)", opacity: pop(f, 14 + k * 5, 8) }} />
        ))}
      </div>
      <Garabato kind="circle" x={280} y={760} w={520} h={300} a={22} color={RED} />
    </Dark>
  );
};
const Copias: React.FC = () => {
  const t0 = T3[1];
  return (
    <Dark>
      <Center top={280} style={big(72)}>en cada copia</Center>
      {[0, 1, 2].map((k) => (
        <Hoja key={k} x={230 + k * 310} y={780} w={260} rot={(k - 1) * 5} a={at(3, "manchas", t0) - 4 + k * 4} stain />
      ))}
      <Chip text="polvo + huellas = manchas" x={540} y={1200} a={at(3, "huellas", t0) - 2} bg={CMYK.y} size={46} />
    </Dark>
  );
};

// ---------- 4 · More than it can take ----------
const T4 = startsAt(4, ["si"]);
const Medidor: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [6, at(4, "recomendado") + 10], [0.1, 0.92], clamp);
  const ang = -Math.PI + v * Math.PI;
  return (
    <Dark>
      <Titulo t="trabajar más de" sub="lo que aguanta" a={0} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M 190 1060 A 350 350 0 0 1 760 777" stroke={GREEN} strokeWidth={60} fill="none" />
        <path d="M 760 777 A 350 350 0 0 1 890 1060" stroke={RED} strokeWidth={60} fill="none" />
        <line x1={540} y1={1060} x2={540 + Math.cos(ang) * 300} y2={1060 + Math.sin(ang) * 300} stroke="#FFFFFF" strokeWidth={18} strokeLinecap="round" />
        <circle cx={540} cy={1060} r={34} fill="#FFFFFF" />
      </svg>
      <Chip text="📋 volumen al mes recomendado" x={540} y={600} a={at(4, "volumen") - 2} size={46} />
      <Chip text="✓ aquí" x={330} y={1160} a={at(4, "recomendado") - 4} bg={GREEN} fg="#FFFFFF" size={44} />
    </Dark>
  );
};
const Desgaste: React.FC = () => {
  const t0 = T4[1];
  return (
    <AbsoluteFill>
      <Escena env="arena" speed={0.02} copier={{ shake: 1, alert: true, paper: 1 }} person={{ ...OWNER, mood: "shock", anim: "shake" }} smoke />
      <Chip text="📈 si te pasas…" x={540} y={330} a={0} bg={RED} fg="#FFFFFF" size={54} />
      <Sello text="se desgasta más rápido" a={at(4, "rápido", t0) - 6} y={1200} size={54} />
    </AbsoluteFill>
  );
};

// ---------- 5 · Waiting for it to break ----------
const T5 = startsAt(5, ["una"]);
const Espera: React.FC = () => (
  <AbsoluteFill>
    <Escena env="noche" copier={{ alert: true, jam: true }} person={{ ...OWNER, mood: "sad", anim: "shrug" }} smoke />
    <Titulo t="esperar a que se dañe ⏳" a={0} />
    <Sello text="mantenimiento tarde" a={at(5, "mantenimiento") - 2} y={1200} size={56} />
  </AbsoluteFill>
);
const Revision: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T5[1];
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.4 + f * 0.012, 4.6, 2.2, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0.5, 0, 0]} />
        <Toy position={[-1.0, 0, 0.5]} rotY={0.6} {...TECH} anim="work" />
      </World>
      <Chip text="🔧 revisión a tiempo" x={540} y={330} a={at(5, "revisión", t0) - 2} bg={GREEN} fg="#FFFFFF" size={56} />
      <Sello ok text="evita daños grandes" a={at(5, "evita", t0) - 2} y={1200} size={56} />
    </AbsoluteFill>
  );
};

// ---------- 6 · Question · 7 · Close ----------
const Preg: React.FC = () => (
  <Pregunta
    q1="¿cuál de estos hábitos"
    q2="hay en tu oficina?"
    options={["☕ el tinto", "🔌 la multitoma", "🧽 vidrio sucio", "📈 trabajo de más", "🔧 sin mantenimiento"]}
    typed="el tinto ☕ jajaja"
    aType={at(6, "te")}
    aBottom={at(6, "comentarios")}
  />
);
const VentaMant: React.FC = () => <Venta l1="le hacemos mantenimiento" l2="a tu fotocopiadora 🔧" a2={at(7, "fotocopiadora") - 2} />;

const Base = makeLista({
  voice: V,
  folder: "eday-habitos",
  rate: RATE,
  listOf: 5,
  giftStep: 6,
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Cinco, NadieSeDa], ["y"]) },
    { name: "1 Tinto", n: 1, shots: shotsOf(1, [Tinto, Riega], ["si"]) },
    { name: "2 Multitoma", n: 2, shots: shotsOf(2, [Multitoma, Pared], ["los"]) },
    { name: "3 Vidrio", n: 3, shots: shotsOf(3, [Vidrio, Copias], ["polvo"]) },
    { name: "4 Volumen", n: 4, shots: shotsOf(4, [Medidor, Desgaste], ["si"]) },
    { name: "5 Mantenimiento", n: 5, shots: shotsOf(5, [Espera, Revision], ["una"]) },
    { name: "Pregunta", shots: shotsOf(6, [Preg]) },
    { name: "Cierre", shots: shotsOf(7, [VentaMant, Escribenos], ["escríbenos"]) },
  ],
});

const wt = wordTime(Base.starts, W, RATE);
export const HABITOS_CUES: Cue[] = [
  ...Base.cues,
  { t: 0, type: "hit" },
  { t: wt(0, "malos"), type: "pop" },
  { t: wt(0, "nadie"), type: "pop" },
  { t: wt(1, "tinto"), type: "pop" },
  { t: wt(1, "riega"), type: "pop", from: "burbuja" },
  { t: wt(1, "dañar"), type: "glitch", from: "chisporroteo" },
  { t: wt(1, "incendio"), type: "hit", from: "sello" },
  { t: wt(2, "multitoma"), type: "click" },
  { t: wt(2, "aparatos"), type: "glitch", from: "chisporroteo" },
  { t: wt(2, "enchufarla") + 0.3, type: "click" },
  { t: wt(2, "pared"), type: "hit", from: "sello" },
  { t: wt(3, "limpiar"), type: "whoosh", from: "polvo" },
  { t: wt(3, "manchas"), type: "paper", from: "papel" },
  { t: wt(4, "volumen"), type: "pop" },
  { t: wt(4, "recomendado"), type: "riser" },
  { t: wt(4, "rápido"), type: "hit", from: "sello" },
  { t: wt(5, "mantenimiento"), type: "hit", from: "sello" },
  { t: wt(5, "revisión"), type: "click", from: "llave" },
  { t: wt(5, "evita"), type: "hit", from: "sello" },
  { t: wt(6, "te"), type: "key", from: "teclas" },
  { t: wt(7, "whatsapp"), type: "chime", from: "whatsapp" },
];

export const EdayHabitos = { total: Base.total, Component: Base.Component };

export const MiniEdayHabitos: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={orbit(0.5, 3.6, 2.4, [0.2, 1.2, 0])} look={[0.2, 1.2, 0]}>
      <Copier3D position={[0.35, 0, 0]} alert />
      <Cup3D position={[0.2, 1.46, 0.15]} scale={1.3} tip={0.6} />
      <Spill3D position={[0.45, 1.47, 0.15]} amount={0.8} />
    </World>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.85) 0%, rgba(20,20,28,0.4) 45%, rgba(20,20,28,0) 60%)" }} />
    <Center top={150} style={big(300, CMYK.m)}>5</Center>
    <Center top={470} style={big(110)}>malos hábitos</Center>
    <Center top={600} style={big(84, CMYK.y)}>que dañan tu</Center>
    <Center top={700} style={big(84, CMYK.y)}>fotocopiadora</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={260} />
    </div>
  </AbsoluteFill>
);
