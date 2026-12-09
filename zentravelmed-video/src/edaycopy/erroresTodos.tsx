// EdayCopy Digital · 5 errores que todo el mundo comete con la fotocopiadora (2026-12-09). User request: "los 5 errores
// que siempre comete todo el mundo" + "pregúntale algo al usuario para que comente". Five errors different from the
// EdayCopy-Errores video: overfilling the tray past the limit mark, card stock in the normal tray (bypass tray), originals
// with wet correction fluid or glue, pressing the lid on a thick book, and switching it off by pulling the cable.
// Sources in voz-eday-errores-todos.json ("verificacion"). 3D toys + 2D graphics. No prices.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import voice from "../voiceover-eday-errores-todos.json";
import { OWNER } from "./insumos";
import {
  big, Book3D, Center, Chip, clamp, CMYK, Cue, Dark, EdayLogo, Escena, Escribenos, Garabato, GREEN, Hoja, label,
  makeLista, pop, Pregunta, Punch, RED, Sello, timing, Titulo, Venta, VoiceJson, wordTime,
} from "./lista";

const RATE = 1.15;
const V = voice as unknown as VoiceJson;
const { W, startsAt, shotsOf, at } = timing(V, RATE);

// ---------- 0 · Hook ----------
const Cinco: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Punch a={0} amount={0.08}>
      <Dark tint="#3A1520">
        <Center top={300} style={{ ...big(420, RED), scale: String(interpolate(f, [0, 7], [2.6, 1], clamp)) }}>5</Center>
        <Center top={800} style={{ ...big(100), opacity: pop(f, 6, 10) }}>errores que</Center>
        <Center top={920} style={{ ...big(92, CMYK.y), opacity: pop(f, at(0, "todo") - 2, 10) }}>TODO el mundo</Center>
        <Center top={1030} style={{ ...big(92, CMYK.y), opacity: pop(f, at(0, "comete") - 2, 10) }}>comete 😬</Center>
      </Dark>
    </Punch>
  );
};
const Ultimo: React.FC = () => (
  <AbsoluteFill>
    <Escena env="noche" copier={{ alert: true }} person={{ ...OWNER, mood: "shock", anim: "shake" }} />
    <Chip text="y seguro tú cometes el último 👀" x={540} y={330} a={2} bg={CMYK.y} size={50} rot={-2} />
  </AbsoluteFill>
);

// ---------- 1 · Overfilled tray ----------
const T1 = startsAt(1, ["si"]);
const Bandeja: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [2, at(1, "arriba") - 4], [3, 26], clamp));
  const over = n > 18;
  return (
    <Dark>
      <Titulo t="llenar la bandeja" sub="hasta arriba" a={0} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={190} y={620} width={700} height={560} rx={24} fill="none" stroke="#9CA3AF" strokeWidth={14} />
        {Array.from({ length: n }, (_, k) => (
          <rect key={k} x={230 + (random(`b${k}`) - 0.5) * 10} y={1150 - k * 21} width={620} height={16} rx={3} fill={k > 18 ? "#FECACA" : "#FFFFFF"} />
        ))}
        <line x1={150} x2={930} y1={760} y2={760} stroke={RED} strokeWidth={8} strokeDasharray="26 16" />
        <text x={940} y={740} textAnchor="end" fontFamily="sans-serif" fontWeight={900} fontSize={46} fill={RED}>MÁX</text>
      </svg>
      {over ? <Sello text="se pasó de la línea" a={at(1, "arriba") - 2} y={1290} size={58} /> : null}
    </Dark>
  );
};
const Atasco: React.FC = () => {
  const t0 = T1[1];
  return (
    <AbsoluteFill>
      <Escena env="arena" copier={{ jam: true, alert: true, paper: 1, shake: 1 }} person={{ ...OWNER, mood: "angry", anim: "shake" }} />
      <Chip text="📄 se atasca" x={540} y={330} a={at(1, "atasca", t0) - 2} bg={RED} fg="#FFFFFF" size={56} />
      <Chip text="🚫 o ni lo toma" x={540} y={450} a={at(1, "toma", t0) - 4} size={56} rot={2} />
    </AbsoluteFill>
  );
};

// ---------- 2 · Card stock in the normal tray ----------
const T2 = startsAt(2, ["el"]);
const Cartulina: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [6, 40], [-300, 540], clamp);
  return (
    <Dark>
      <Titulo t="cartulina por la" sub="bandeja normal" a={0} />
      <div style={{ position: "absolute", left: x, top: 820, translate: "-50% -50%", rotate: "-4deg", width: 560, height: 70, background: "#F97316", borderRadius: 8, boxShadow: "0 14px 0 #C2410C, 0 26px 30px rgba(0,0,0,0.4)" }} />
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", width: 700, height: 90, border: "12px solid #9CA3AF", borderRadius: 16, ...label(40, "#9CA3AF"), display: "flex", alignItems: "center", justifyContent: "center" }}>bandeja 1</div>
      <Sello text="muy gruesa" a={at(2, "normal") - 10} y={1180} />
    </Dark>
  );
};
const Bypass: React.FC = () => {
  const t0 = T2[1];
  return (
    <AbsoluteFill>
      <Escena env="menta" person={null} radius={4.0} />
      <Chip text="papel grueso 👉 bandeja manual" x={540} y={330} a={at(2, "manual", t0) - 6} bg={GREEN} fg="#FFFFFF" size={46} />
      <Chip text="la de un lado" x={540} y={1240} a={at(2, "lado", t0) - 2} size={52} />
    </AbsoluteFill>
  );
};

// ---------- 3 · Wet correction fluid / glue ----------
const T3 = startsAt(3, ["manchan"]);
const Corrector: React.FC = () => {
  const f = useCurrentFrame();
  const drip = interpolate(f, [at(3, "húmedo") - 4, at(3, "húmedo") + 20], [0, 1], clamp);
  return (
    <Dark>
      <Titulo t="hojas con corrector" sub="todavía húmedo" a={0} />
      <Hoja x={540} y={800} w={440} a={2} />
      <div style={{ position: "absolute", left: 600, top: 760, width: 180 * (0.4 + drip), height: 90 * (0.4 + drip), translate: "-50% -50%", background: "#FFFFFF", border: "4px solid #E5E7EB", borderRadius: "50% 40% 55% 45%", boxShadow: "0 0 0 6px rgba(255,255,255,0.25)" }} />
      <div style={{ position: "absolute", left: 830, top: 600, fontSize: 130, rotate: "25deg", opacity: pop(f, at(3, "corrector") - 2, 8) }}>🧴</div>
      <Chip text="💧 húmedo" x={300} y={600} a={at(3, "húmedo") - 2} bg={CMYK.c} fg="#FFFFFF" size={50} rot={-4} />
      <Chip text="🩹 o con pegante" x={540} y={1240} a={at(3, "pegante") - 2} size={54} />
    </Dark>
  );
};
const Manchas: React.FC = () => {
  const t0 = T3[1];
  return (
    <Dark>
      <div style={{ position: "absolute", left: 140, top: 300, width: 800, height: 260, background: "linear-gradient(160deg, rgba(186,230,253,0.55), rgba(125,211,252,0.25))", border: "8px solid #64748B", borderRadius: 16 }}>
        <div style={{ position: "absolute", left: 470, top: 90, width: 120, height: 80, background: "rgba(240,240,240,0.95)", borderRadius: "50% 40% 55% 45%" }} />
        <div style={{ position: "absolute", left: 20, top: 14, ...label(36, "#E2E8F0") }}>vidrio</div>
      </div>
      <Garabato kind="circle" x={570} y={350} w={200} h={160} a={at(3, "vidrio", t0) - 2} color={RED} />
      {[0, 1, 2].map((k) => (
        <Hoja key={k} x={230 + k * 310} y={900} w={260} rot={(k - 1) * 5} a={at(3, "todas", t0) - 4 + k * 4} stain />
      ))}
      <Sello text="sale en TODAS" a={at(3, "copias", t0) - 2} y={1240} size={62} />
    </Dark>
  );
};

// ---------- 4 · Pressing the lid on a thick book ----------
const T4 = startsAt(4, ["ese"]);
const Libro: React.FC = () => {
  const f = useCurrentFrame();
  const press = Math.max(0, Math.sin((f - at(4, "aplastar")) / 3)) * (f > at(4, "aplastar") ? 1 : 0);
  return (
    <Punch a={at(4, "aplastar")} amount={0.08}>
      <Escena env="lila" person={{ ...OWNER, anim: "work" }} copier={{ shake: press * 0.6 }}>
        <Book3D position={[0.25, 1.46, 0]} press={press} rotY={0.2} />
      </Escena>
      <Titulo t="aplastar la tapa" sub="para copiar un libro grueso" a={0} />
      <div style={{ position: "absolute", left: 540, top: 600, translate: "-50% -50%", fontSize: 120, opacity: pop(f, at(4, "aplastar"), 6) }}>⬇️💪⬇️</div>
    </Punch>
  );
};
const Bisagras: React.FC = () => {
  const t0 = T4[1];
  const f = useCurrentFrame();
  const crack = interpolate(f, [at(4, "daña", t0) - 2, at(4, "daña", t0) + 12], [0, 1], clamp);
  return (
    <Dark tint="#3A1520">
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={140} y={560} width={800} height={70} rx={14} fill="#D1D5DB" />
        <rect x={140} y={640} width={800} height={260} rx={14} fill="#E5E7EB" />
        {[260, 820].map((x) => (
          <g key={x}>
            <rect x={x - 50} y={600} width={100} height={80} rx={12} fill="#6B7280" />
            <path d={`M ${x - 30} 620 L ${x - 5} 650 L ${x - 20} 670 L ${x + 20} 700`} stroke={RED} strokeWidth={8} fill="none" pathLength={1} style={{ strokeDasharray: `${crack} 1` }} />
          </g>
        ))}
      </svg>
      <Chip text="⚠️ las bisagras" x={300} y={1000} a={at(4, "bisagras", t0) - 2} bg={RED} fg="#FFFFFF" size={50} />
      <Chip text="⚠️ el alimentador" x={760} y={1110} a={at(4, "alimentador", t0) - 2} bg={RED} fg="#FFFFFF" size={50} />
    </Dark>
  );
};

// ---------- 5 · Pulling the cable ----------
const T5 = startsAt(5, ["apágala"]);
const Jalar: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(5, "jalando");
  const pull = interpolate(f, [a - 2, a + 10], [0, 1], clamp);
  return (
    <Dark tint="#3A1520">
      <Titulo t="casi todos lo hacen 😬" a={0} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={340} y={560} width={400} height={520} rx={40} fill="#F3F4F6" stroke="#9CA3AF" strokeWidth={8} />
        <rect x={470} y={720} width={20} height={70} rx={6} fill="#374151" />
        <rect x={590} y={720} width={20} height={70} rx={6} fill="#374151" />
        <g transform={`translate(${pull * 260} ${pull * 120}) rotate(${pull * 18} 540 860)`}>
          <rect x={430} y={700} width={220} height={170} rx={24} fill="#111827" />
          <path d="M 540 870 C 540 1000, 700 1050, 900 1120" stroke="#111827" strokeWidth={26} fill="none" strokeLinecap="round" />
        </g>
        {pull > 0.3
          ? Array.from({ length: 10 }, (_, k) => (
              <line key={k} x1={540} y1={760} x2={540 + Math.cos(k * 0.63) * (60 + random(`s${k}${Math.floor(f / 3)}`) * 80)} y2={760 + Math.sin(k * 0.63) * (60 + random(`t${k}${Math.floor(f / 3)}`) * 80)} stroke={CMYK.y} strokeWidth={8} strokeLinecap="round" />
            ))
          : null}
      </svg>
      <Sello text="apagarla jalando el cable" a={at(5, "cable") - 2} y={1260} size={54} />
    </Dark>
  );
};
const Boton: React.FC = () => {
  const t0 = T5[1];
  const steps = [
    { w: "botón", t: "⏻ apágala con su botón" },
    { w: "espera", t: "⏳ espera a que termine" },
    { w: "desconectas", t: "🔌 ahí sí, desconéctala" },
  ];
  return (
    <Dark tint="#0F3D2A">
      <Center top={270} style={big(84, "#86EFAC")}>así sí ✅</Center>
      {steps.map((s, k) => (
        <Chip key={k} text={`${k + 1}. ${s.t}`} x={540} y={600 + k * 190} a={at(5, s.w, t0) - 3} size={54} bg={k === 2 ? CMYK.y : "#FFFFFF"} />
      ))}
    </Dark>
  );
};

// ---------- 6 · Question · 7 · Close ----------
const Preg: React.FC = () => (
  <Pregunta
    q1="¿cuál has cometido tú?"
    q2="confiésalo 🤫"
    options={["1 📄 bandeja llena", "2 🟧 cartulina", "3 🧴 corrector", "4 📚 la tapa", "5 🔌 el cable"]}
    typed="el 5… todos los días 😅"
    aType={at(6, "confiésalo")}
    aBottom={at(6, "comentarios")}
  />
);
const VentaRep: React.FC = () => <Venta l1="¿ya se dañó?" l2="la reparamos 🔧" a2={at(7, "reparamos") - 2} />;

const Base = makeLista({
  voice: V,
  folder: "eday-errores-todos",
  rate: RATE,
  listOf: 5,
  giftStep: 6,
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Cinco, Ultimo], ["y"]) },
    { name: "1 Bandeja", n: 1, shots: shotsOf(1, [Bandeja, Atasco], ["si"]) },
    { name: "2 Cartulina", n: 2, shots: shotsOf(2, [Cartulina, Bypass], ["el"]) },
    { name: "3 Corrector", n: 3, shots: shotsOf(3, [Corrector, Manchas], ["manchan"]) },
    { name: "4 Tapa", n: 4, shots: shotsOf(4, [Libro, Bisagras], ["ese"]) },
    { name: "5 Cable", n: 5, shots: shotsOf(5, [Jalar, Boton], ["apágala"]) },
    { name: "Pregunta", shots: shotsOf(6, [Preg]) },
    { name: "Cierre", shots: shotsOf(7, [VentaRep, Escribenos], ["escríbenos"]) },
  ],
});

const wt = wordTime(Base.starts, W, RATE);
export const ERRORES_TODOS_CUES: Cue[] = [
  ...Base.cues,
  { t: 0, type: "hit" },
  { t: wt(0, "todo"), type: "pop" },
  { t: wt(0, "último"), type: "x_alerta", from: "alerta" },
  { t: wt(1, "llenar"), type: "paper", from: "papel" },
  { t: wt(1, "arriba") + 0.2, type: "hit", from: "sello" },
  { t: wt(1, "atasca"), type: "x_alerta", from: "alerta" },
  { t: wt(1, "toma"), type: "pop" },
  { t: wt(2, "cartulina"), type: "whoosh" },
  { t: wt(2, "normal"), type: "hit", from: "sello" },
  { t: wt(2, "lado"), type: "pop" },
  { t: wt(3, "húmedo"), type: "pop", from: "burbuja" },
  { t: wt(3, "pegante"), type: "pop" },
  { t: wt(3, "vidrio"), type: "paper", from: "lapiz" },
  { t: wt(3, "copias"), type: "hit", from: "sello" },
  { t: wt(4, "aplastar"), type: "hit", from: "golpe" },
  { t: wt(4, "daña"), type: "glitch" },
  { t: wt(4, "alimentador"), type: "pop" },
  { t: wt(5, "jalando"), type: "glitch", from: "chisporroteo" },
  { t: wt(5, "cable"), type: "hit", from: "sello" },
  { t: wt(5, "botón"), type: "click" },
  { t: wt(5, "espera"), type: "click" },
  { t: wt(5, "desconectas"), type: "click" },
  { t: wt(6, "confiésalo"), type: "key", from: "teclas" },
  { t: wt(7, "reparamos"), type: "click", from: "llave" },
  { t: wt(7, "whatsapp"), type: "chime", from: "whatsapp" },
];

export const EdayErroresTodos = { total: Base.total, Component: Base.Component };

export const MiniEdayErroresTodos: React.FC = () => (
  <AbsoluteFill>
    <Escena env="noche" copier={{ alert: true, jam: true, paper: 1 }} person={{ ...OWNER, mood: "shock", anim: "shake" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.8) 0%, rgba(20,20,28,0.4) 45%, rgba(20,20,28,0) 60%)" }} />
    <Center top={150} style={big(320, RED)}>5</Center>
    <Center top={500} style={big(104)}>errores que</Center>
    <Center top={620} style={big(104, CMYK.y)}>TODOS cometen</Center>
    <Center top={750} style={big(80, "#7CD8FF")}>con la fotocopiadora</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={260} />
    </div>
  </AbsoluteFill>
);

