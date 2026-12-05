// EdayCopy Digital · ad: "¿la mejor empresa de fotocopiadoras en Medellín? 5 razones y tú decides" (2026-12-05).
// User asked for "somos la mejor empresa de fotocopiadoras en Medellín". An objective superlative must be verifiable
// (Ley 1480), so the video gives five reasons built only on client facts and lets the viewer judge. No prices.
// No photo of a stranger is presented as EdayCopy staff: the technician story uses the 3D toy kit.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-razones.json";
import { orbit, Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, INK, OFFICE, OWNER, outline, TECH, Text3D } from "./insumos";
import { Credit, FotoBg } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.15;
const RED = "#FF3B30";
const GREEN = "#16A34A";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const MED = "zen-destinos/medellin.jpg";
const SHOP = "eday-ricoh-hp/ricohmp-local.jpg";
const TONER = "eday-tinta/toner-cartuchos.jpg";
const IM2702 = "maquinas/comparar-2701-2702/im2702.jpg";
const CR: Record<string, string> = {
  med: "Steffen Schmitz · CC BY-SA 4.0 · Wikimedia Commons",
  shop: "Dinkun Chen · CC BY-SA 4.0 · Wikimedia Commons",
  toner: "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
  im: "Foto: Ricoh (IM 2702)",
};

// ---------- Timing from the voice ----------
type VW = { w: string; start: number; end: number };
const WORDS = voice.words as VW[][];
const bare = (w: string) => w.replace(/[¿?¡!.,:;…]/g, "").toLowerCase();
const startsAt = (i: number, marks: string[]) => {
  const ws = WORDS[i];
  const times = [0];
  let j = 1;
  for (const m of marks) {
    while (j < ws.length && bare(ws[j].w) !== m.toLowerCase()) j++;
    times.push(ws[j]?.start ?? (voice.seconds[i] as number));
    j++;
  }
  return times;
};
const shotsOf = (i: number, cs: React.FC[], marks: string[], cutIn: number[] = []): SerieShot[] => {
  const t = [...startsAt(i, marks), voice.seconds[i] as number];
  return cs.map((C, k) => ({ C, w: Math.max(0.4, t[k + 1] - t[k]), ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

const Chip: React.FC<{ text: string; x: number; y: number; a: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ text, x, y, a, bg = "#FFFFFF", fg = INK, size = 48, rot = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: bg, borderRadius: 999, padding: "12px 30px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};
// Reason badge: a big number in a yellow circle plus a short title.
const Num: React.FC<{ n: number; title: string; y?: number; dark?: boolean }> = ({ n, title, y = 300, dark }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
      <div style={{ width: 150, height: 150, borderRadius: 75, background: CMYK.y, border: "8px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...big(96, INK), scale: String(pop(f, 0, 12)), rotate: `${(1 - pop(f, 0, 12)) * -90}deg`, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>{n}</div>
      <div style={{ ...big(66, dark ? INK : "#FFFFFF"), maxWidth: 700, translate: `${(1 - pop(f, 4, 12)) * 400}px 0`, opacity: pop(f, 4, 12) }}>{title}</div>
    </div>
  );
};

// ---------- Scene 1 · Hook ----------
const M0 = ["no", "dar"];
const T0 = startsAt(0, M0);
const Pregunta: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={MED} s0={1.15} s1={1.35} dim={0.35} />
    <Text3D text="¿LA MEJOR?" y={330} size={150} color="#FFFFFF" side={CMYK.m} at={at(0, "mejor") - 4} enter="drop" />
    <Chip text="🖨️ empresa de fotocopiadoras" x={540} y={600} a={at(0, "empresa") - 4} bg="#FFFFFF" size={52} />
    <Chip text="📍 en Medellín" x={540} y={720} a={at(0, "medellín") - 4} bg={CMYK.y} size={56} />
    <Credit text={CR.med} />
  </AbsoluteFill>
);
const NoDecimos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2B2F3A 0%, #12141A 100%)" }}>
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", fontSize: 300, scale: String(pop(f, 2, 12)) }}>🤐</div>
      <Center top={300} style={big(76)}>no te lo vamos</Center>
      <Center top={390} style={big(76, CMYK.y)}>a decir nosotros…</Center>
    </AbsoluteFill>
  );
};
const Cinco: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T0[2];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${CMYK.m} 0%, #7A0050 100%)` }}>
      <Text3D text="5 RAZONES" y={560} size={170} color="#FFFFFF" side="#4A0030" at={at(0, "cinco", t0) - 6} enter="spin" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, display: "flex", justifyContent: "center", gap: 20 }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <div key={n} style={{ width: 120, height: 120, borderRadius: 60, background: CMYK.y, border: "6px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...big(70, INK), scale: String(pop(f, at(0, "razones", t0) - 4 + n * 3, 9)) }}>{n}</div>
        ))}
      </div>
      <Center top={1130} style={{ ...big(88, CMYK.y), scale: String(pop(f, at(0, "decides", t0) - 6, 10)) }}>y tú decides 👉</Center>
    </AbsoluteFill>
  );
};

// ---------- Scene 2 · Reason 1 ----------
const Anos: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [at(1, "seis") - 10, at(1, "seis") + 10], [0, 6], clamp));
  return (
    <AbsoluteFill>
      <FotoBg src={SHOP} s0={1.15} s1={1.3} pos="50% 45%" dim={0.45} />
      <Num n={1} title="experiencia" />
      <Center top={520} style={{ ...big(240, CMYK.y), opacity: f >= at(1, "más") - 4 ? 1 : 0 }}>+{n}</Center>
      <Center top={770} style={{ ...big(90), opacity: pop(f, at(1, "años") - 4, 8) }}>años</Center>
      <Chip text="🔑 alquilando" x={290} y={1000} a={at(1, "alquilando") - 4} bg="#FFFFFF" size={48} rot={-3} />
      <Chip text="🤝 vendiendo" x={790} y={1000} a={at(1, "vendiendo") - 4} bg={CMYK.y} size={48} rot={3} />
      <Chip text="🔧 reparando" x={540} y={1120} a={at(1, "reparando") - 4} bg={GREEN} fg="#FFFFFF" size={52} />
      <Credit text={CR.shop} />
    </AbsoluteFill>
  );
};

// ---------- Scene 3 · Reason 2 ----------
const Marcas: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = [
    { t: "RICOH", c: "#E0283C", w: "ricoh" },
    { t: "HP", c: "#1A9BE0", w: "hp" },
    { t: "EPSON", c: "#1D3C8F", w: "epson" },
    { t: "TOSHIBA", c: "#C8102E", w: "toshiba" },
    { t: "+ MÁS", c: INK, w: "más" },
  ];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F3F4F6 0%, #CBD5E1 100%)" }}>
      <Num n={2} title="varias marcas" dark />
      {tiles.map((x, k) => (
        <div key={k} style={{ position: "absolute", left: k === 4 ? 540 : k % 2 ? 790 : 290, top: 600 + Math.floor(k / 2) * 190, translate: "-50% -50%", scale: String(pop(f, at(2, x.w) - 4, 10)), background: x.c, color: "#FFFFFF", borderRadius: 22, padding: "22px 0", width: 420, textAlign: "center", border: "6px solid #FFFFFF", boxShadow: "0 12px 30px rgba(0,0,0,0.3)", ...big(70), letterSpacing: 3 }}>{x.t}</div>
      ))}
      <Chip text="🎯 la que de verdad necesitas" x={540} y={1290} a={at(2, "escojas") - 4} bg={CMYK.m} fg="#FFFFFF" size={48} />
    </AbsoluteFill>
  );
};

// ---------- Scene 4 · Reason 3 ----------
const M3 = ["una", "y"];
const T3 = startsAt(3, M3);
const Tecnicos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.5 + f * 0.012, 4.8, 2.0, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0.4, 0, 0]} />
        <Toy position={[-1.0, 0, 0.6]} rotY={0.7} {...TECH} anim="work" />
      </World>
      <Num n={3} title="técnicos de verdad" />
    </AbsoluteFill>
  );
};
// 2D: a route from Bogotá to Medellín; the truck brings the machine nobody could fix.
const Ruta: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[1];
  const p = interpolate(f, [at(3, "llegó", t0) - 4, at(3, "llegó", t0) + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const B = { x: 800, y: 1150 };
  const M = { x: 300, y: 700 };
  const x = B.x + (M.x - B.x) * p;
  const y = B.y + (M.y - B.y) * p - Math.sin(p * Math.PI) * 120;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #DDF0E6 0%, #A7D7BC 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${B.x} ${B.y} Q ${(B.x + M.x) / 2} ${(B.y + M.y) / 2 - 240} ${M.x} ${M.y}`} stroke={INK} strokeWidth={8} strokeDasharray="22 18" fill="none" opacity={0.5} />
        <circle cx={B.x} cy={B.y} r={22} fill={RED} />
        <circle cx={M.x} cy={M.y} r={22} fill={GREEN} />
      </svg>
      <div style={{ position: "absolute", left: B.x, top: B.y + 40, translate: "-50% 0", ...label(48, INK) }}>Bogotá</div>
      <div style={{ position: "absolute", left: M.x, top: M.y + 40, translate: "-50% 0", ...label(48, INK) }}>Medellín</div>
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -100%", fontSize: 110, scale: "-1 1" }}>🚚</div>
      <Center top={300} style={big(66, INK)}>una máquina que llegó</Center>
      <Center top={390} style={big(72, CMYK.m)}>desde Bogotá</Center>
      <Chip text="❌ allá nadie la pudo reparar" x={540} y={1330} a={at(3, "nadie", t0) - 4} bg={RED} fg="#FFFFFF" size={46} />
    </AbsoluteFill>
  );
};
const Eduardo: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[2];
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.3 + f * 0.012, 4.8, 2.0, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0.4, 0, 0]} paper={f > at(3, "funcionando", t0) ? (f % 12) / 12 : 0} />
        <Toy position={[-1.0, 0, 0.6]} rotY={0.7} {...TECH} anim={f > at(3, "funcionando", t0) ? "jump" : "work"} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 380, translate: "-50% -50%", scale: String(pop(f, at(3, "eduardo", t0) - 4, 10)), background: "#FFFFFF", borderRadius: 24, padding: "18px 40px", boxShadow: "0 14px 34px rgba(0,0,0,0.35)", textAlign: "center" }}>
        <div style={label(32, "#5B6475")}>🔧 técnico EdayCopy</div>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 72, color: INK, whiteSpace: "nowrap" }}>Eduardo Vargas</div>
      </div>
      <Chip text="✅ la dejó funcionando" x={540} y={1300} a={at(3, "funcionando", t0) - 4} bg={GREEN} fg="#FFFFFF" size={54} />
    </AbsoluteFill>
  );
};

// ---------- Scene 5 · Reason 4 ----------
const Dure: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={TONER} s0={1.5} s1={1.7} dim={0.45} />
    <Num n={4} title="que tu máquina dure" />
    <Chip text="✅ cartucho con su chip" x={540} y={760} a={at(4, "cartucho") - 4} bg={GREEN} fg="#FFFFFF" size={58} />
    <Chip text="🚫 recargas que la dañan" x={540} y={900} a={at(4, "recargas") - 4} bg={RED} fg="#FFFFFF" size={58} />
    <Credit text={CR.toner} />
  </AbsoluteFill>
);

// ---------- Scene 6 · Reason 5 ----------
// Cities placed from their real coordinates (same scale for latitude and longitude; a schematic, not a full map).
const CITIES = [
  { n: "Medellín", lat: 6.25, lon: -75.56, w: "medellín" },
  { n: "Bogotá", lat: 4.71, lon: -74.07, w: "bogotá" },
  { n: "Cali", lat: 3.45, lon: -76.53, w: "cali" },
  { n: "Barranquilla", lat: 10.96, lon: -74.8, w: "barranquilla" },
  { n: "Cartagena", lat: 10.39, lon: -75.51, w: "cartagena" },
  { n: "Montería", lat: 8.75, lon: -75.88, w: "montería" },
];
const px = (lon: number) => 540 + (lon + 75.3) * 100;
const py = (lat: number) => 1290 - (lat - 3.45) * 100;
const Cobertura: React.FC = () => {
  const f = useCurrentFrame();
  const med = CITIES[0];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0E2A47 0%, #081A2E 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {CITIES.slice(1).map((c, k) => {
          const g = interpolate(f, [at(5, c.w) - 4, at(5, c.w) + 10], [0, 1], clamp);
          return <line key={k} x1={px(med.lon)} y1={py(med.lat)} x2={px(med.lon) + (px(c.lon) - px(med.lon)) * g} y2={py(med.lat) + (py(c.lat) - py(med.lat)) * g} stroke={CMYK.y} strokeWidth={6} strokeDasharray="14 10" />;
        })}
      </svg>
      {CITIES.map((c, k) => {
        const s = pop(f, at(5, c.w) - 4, 9);
        const left = c.lon < -75.6 || c.n === "Cartagena";
        return (
          <React.Fragment key={k}>
            <div style={{ position: "absolute", left: px(c.lon), top: py(c.lat), translate: "-50% -50%", width: k === 0 ? 48 : 34, height: k === 0 ? 48 : 34, borderRadius: 30, background: k === 0 ? CMYK.m : CMYK.y, border: "5px solid #FFFFFF", scale: String(s) }} />
            <div style={{ position: "absolute", left: px(c.lon) + (left ? -36 : 36), top: py(c.lat), translate: `${left ? "-100%" : "0"} -50%`, ...label(44), whiteSpace: "nowrap", opacity: s }}>{c.n}</div>
          </React.Fragment>
        );
      })}
      <Num n={5} title="llegamos lejos" />
    </AbsoluteFill>
  );
};

// ---------- Scene 7 · Trust ----------
const Confianza: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={orbit(0.4 + f * 0.01, 5.6, 2.0, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0, 0, 0]} />
        <Toy position={[-1.4, 0, 0.6]} rotY={0.6} {...OFFICE} anim="wave" />
        <Toy position={[1.4, 0, 0.6]} rotY={-0.6} {...OWNER} anim="jump" phase={0.5} />
      </World>
      <Center top={300} style={big(72)}>empresas que nos compran</Center>
      <Center top={390} style={big(76, CMYK.y)}>desde hace años 🏢</Center>
      <Chip text="👍 y nos recomiendan" x={540} y={1300} a={at(6, "recomiendan") - 4} bg={GREEN} fg="#FFFFFF" size={56} />
    </AbsoluteFill>
  );
};

// ---------- Scene 8 · Close ----------
const M7 = ["escríbenos"];
const T7 = startsAt(7, M7);
const Servicios: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F3F4F6" }}>
      <Img src={staticFile(IM2702)} style={{ position: "absolute", left: 190, top: 640, width: 700, height: 700, objectFit: "contain", scale: String(1 + f * 0.0012) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", scale: String(pop(f, at(7, "edaycopy") - 6, 14)) }}>
        <EdayLogo width={380} />
      </div>
      <Chip text="🔑 alquiler" x={250} y={700} a={0} bg={CMYK.y} size={52} rot={-3} />
      <Chip text="🤝 venta" x={830} y={700} a={at(7, "venta") - 4} bg={GREEN} fg="#FFFFFF" size={52} rot={3} />
      <Chip text="🔧 mantenimiento" x={540} y={1330} a={at(7, "mantenimiento") - 4} bg={INK} fg="#FFFFFF" size={52} />
      <Credit text={CR.im} />
    </AbsoluteFill>
  );
};
const Whats: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T7[1];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <EdayLogo width={500} />
      </div>
      <Center top={850} style={big(66)}>fotocopiadoras en Medellín</Center>
      <Center top={940} style={{ ...big(76, CMYK.y), scale: String(pop(f, at(7, "juzga", t0) - 4, 10)) }}>…y juzga tú 😉</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1070, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, scale: String(pop(f, 8, 10)) }}>
        <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 54, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={label(40)}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
      </div>
    </AbsoluteFill>
  );
};

const CLOSE_S = (Math.ceil(((voice.seconds[7] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-razones",
  rate: RATE,
  listOf: 1,
  giftStep: 7,
  music: "music/warm.wav",
  Badge: () => null,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", left: 36, top: 100, pointerEvents: "none", opacity: 0.92 }}>
        <EdayLogo width={130} />
      </div>
    ),
    highlight: CMYK.y,
    captionBox: "rgba(20,20,28,0.82)",
    base: INK,
  },
  cycle: ["cut", "whip", "zoom", "flash", "slide", "push", "whip"],
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Pregunta, NoDecimos, Cinco], M0) },
    { name: "Razón 1", shots: shotsOf(1, [Anos], []) },
    { name: "Razón 2", shots: shotsOf(2, [Marcas], []) },
    { name: "Razón 3", shots: shotsOf(3, [Tecnicos, Ruta, Eduardo], M3) },
    { name: "Razón 4", shots: shotsOf(4, [Dure], []) },
    { name: "Razón 5", shots: shotsOf(5, [Cobertura], []) },
    { name: "Confianza", shots: shotsOf(6, [Confianza], []) },
    {
      name: "Cierre",
      shots: [
        { C: Servicios, w: T7[1] / RATE },
        { C: Whats, w: CLOSE_S - T7[1] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "zoom", vol: 0.5 },
  { at: wordFrame(0, "mejor"), file: "golpe", vol: 0.55 },
  { at: wordFrame(0, "cinco"), file: "riser", vol: 0.4, dur: 40 },
  { at: wordFrame(0, "decides"), file: "sello", vol: 0.5 },
  ...[1, 2, 3, 4, 5].map((k) => ({ at: Base.starts[k] + 2, file: "tap", vol: 0.55 })),
  { at: wordFrame(1, "seis"), file: "camara", vol: 0.45 },
  { at: wordFrame(2, "ricoh"), file: "burbuja", vol: 0.4 },
  { at: wordFrame(2, "toshiba"), file: "burbuja", vol: 0.4 },
  { at: wordFrame(3, "llegó"), file: "camion", vol: 0.45, dur: 60 },
  { at: wordFrame(3, "nadie"), file: "alerta", vol: 0.4 },
  { at: wordFrame(3, "eduardo"), file: "llave", vol: 0.5 },
  { at: wordFrame(3, "funcionando"), file: "encendido", vol: 0.5 },
  { at: wordFrame(4, "cartucho"), file: "sello", vol: 0.45 },
  { at: wordFrame(4, "recargas"), file: "alerta", vol: 0.4 },
  { at: wordFrame(5, "bogotá"), file: "tap", vol: 0.4 },
  { at: wordFrame(5, "barranquilla"), file: "tap", vol: 0.4 },
  { at: wordFrame(5, "montería"), file: "tap", vol: 0.4 },
  { at: wordFrame(6, "recomiendan"), file: "burbuja", vol: 0.5 },
  { at: wordFrame(7, "escríbenos") + 2, file: "teclas", vol: 0.4 },
  { at: wordFrame(7, "whatsapp") + 4, file: "whatsapp", vol: 0.6 },
];

export const EdayRazones = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

export const MiniEdayRazones: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(MED)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.5)" }} />
    <Center top={250} style={{ ...big(170), whiteSpace: "nowrap" }}>¿LA MEJOR</Center>
    <Center top={430} style={{ ...big(72, CMYK.y), whiteSpace: "nowrap" }}>empresa de fotocopiadoras</Center>
    <Center top={520} style={{ ...big(80, CMYK.y), whiteSpace: "nowrap" }}>en Medellín?</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", gap: 18 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <div key={n} style={{ width: 130, height: 130, borderRadius: 65, background: CMYK.y, border: "7px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...big(76, INK) }}>{n}</div>
      ))}
    </div>
    <Center top={1000} style={{ ...big(110), whiteSpace: "nowrap" }}>razones</Center>
    <Center top={1140} style={{ ...big(80, CMYK.m), whiteSpace: "nowrap" }}>y tú decides 👉</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={320} />
    </div>
  </AbsoluteFill>
);
