// EdayCopy Digital · Ricoh MP C6004 remanufacturada (2026-12-14). User request: "un video para esta máquina" with
// their own flyer. Data from Ricoh's official MP C4504/MP C6004 brochure (ricoh-americalatina.com): 60 ppm color and
// B/W, first copy 3.1 s B/W, 1200 x 1200 dpi, 220-sheet single-pass feeder, color scan, fax OPTIONAL. "Used machines
// from the USA, one generation behind, checked by EdayCopy" and "office color = documents, heavy advertising = Pro"
// come from the client (clientes/edaycopy.md). The machine is cut out of the user's own flyer (upscaled; the
// upscaler invented "RECOM" on the front, repainted as "RICOH"). public/maquinas/ stays out of the repo. No prices.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Sparks } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { DepthScatter, Label3D } from "../efectos/efectos";
import voice from "../voiceover-eday-mpc6004.json";
import { Copier3D, TECH, Text3D } from "./insumos";
import {
  big, Center, Chip, clamp, CMYK, Cue, Dark, EdayLogo, Escena, Escribenos, Garabato, GREEN, INK, label, makeLista,
  pop, Pregunta, Sello, timing, VoiceJson, wordTime,
} from "./lista";

const RATE = 1.15;
const V = voice as unknown as VoiceJson;
const { W, startsAt, shotsOf, at } = timing(V, RATE);
const RAINBOW = "linear-gradient(90deg, #00AEEF 0%, #EC008C 50%, #FFD400 100%)";

// The machine from the user's flyer, with a soft floor shadow and an optional light sweep.
const Maquina: React.FC<{ x?: number; y?: number; w?: number; sweepAt?: number; rot?: number }> = ({ x = 540, y = 1150, w = 1000, sweepAt, rot = 0 }) => {
  const f = useCurrentFrame();
  const h = (w * 2258) / 2400;
  const src = staticFile("maquinas/mpc6004/recorte.png");
  const sw = sweepAt === undefined ? -1 : interpolate(f, [sweepAt, sweepAt + 26], [-0.4, 1.4], clamp);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, rotate: `${rot}deg` }}>
      <div style={{ position: "absolute", left: "0%", right: "0%", bottom: -h * 0.03, height: h * 0.09, borderRadius: "50%", background: "radial-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0) 70%)" }} />
      <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {sw > -0.4 ? (
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${src})`, WebkitMaskSize: "100% 100%", background: `linear-gradient(105deg, rgba(255,255,255,0) ${(sw - 0.15) * 100}%, rgba(255,255,255,0.8) ${sw * 100}%, rgba(255,255,255,0) ${(sw + 0.15) * 100}%)` }} />
      ) : null}
    </div>
  );
};
// Ink splashes behind the machine (like the flyer).
const Splash: React.FC<{ a?: number }> = ({ a = 0 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {[CMYK.c, CMYK.m, CMYK.y, "#1A1A1A"].map((c, k) => {
        const p = pop(f, a + k * 3, 14);
        const ang = -2.4 + k * 0.75;
        return <div key={k} style={{ position: "absolute", left: 540 + Math.cos(ang) * 330, top: 1000 + Math.sin(ang) * 330, width: 620 * p, height: 620 * p, translate: "-50% -50%", borderRadius: "46% 54% 40% 60%", background: c, opacity: 0.85, rotate: `${k * 40 + f}deg`, filter: "blur(2px)" }} />;
      })}
    </>
  );
};
const Counter: React.FC<{ to: number; a: number; dur?: number; top: number; size?: number; color?: string; suffix?: string }> = ({ to, a, dur = 22, top, size = 280, color = CMYK.y, suffix = "" }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [a, a + dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const kick = interpolate(f, [a + dur, a + dur + 4, a + dur + 10], [1, 1.12, 1], clamp);
  return <Center top={top} style={{ ...big(size, color), scale: String(kick) }}>{v.toLocaleString("es-CO")}{suffix}</Center>;
};
const NAVY = "radial-gradient(circle at 50% 40%, #1D3A78 0%, #070D1F 80%)";

// ---------- 0 · Hook ----------
const Sesenta: React.FC = () => (
  <AbsoluteFill style={{ background: NAVY }}>
    <Splash a={4} />
    <Maquina y={1240} w={980} />
    <Counter to={60} a={0} top={170} size={300} />
    <Center top={470} style={big(70)}>páginas por minuto</Center>
    <div style={{ position: "absolute", left: 140, right: 140, top: 580, height: 16, borderRadius: 8, background: RAINBOW, scale: `${interpolate(useCurrentFrame(), [at(0, "todo") - 4, at(0, "color")], [0, 1], clamp)} 1` }} />
  </AbsoluteFill>
);
const T01 = startsAt(0, ["y"])[1];
const NoNueva: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", rotate: "-6deg", scale: String(pop(f, 0, 10)), background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 30, padding: "30px 60px", ...big(120, INK) }}>
        🏷️ NUEVA
      </div>
      <Garabato kind="cross" x={540} y={820} w={620} h={260} a={at(0, "nueva", T01) - 6} color="#E5412D" />
      <Center top={260} style={{ ...big(84, INK), scale: String(pop(f, 2, 12)) }}>no tienes que pagar</Center>
      <Center top={370} style={{ ...big(84, INK), scale: String(pop(f, 6, 12)) }}>una máquina…</Center>
      <Sello ok text="REMANUFACTURADA" y={1240} a={at(0, "nueva", T01) + 6} size={74} />
    </AbsoluteFill>
  );
};

// ---------- 1 · Which one ----------
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #EAF2FF 0%, #C9D8F0 100%)" }}>
      <div style={{ position: "absolute", inset: 0, scale: String(interpolate(f, [0, 100], [1.08, 1], clamp)) }}>
        <Maquina y={1230} w={1040} sweepAt={6} />
      </div>
      <Center top={170} style={{ ...label(56, "#C8102E"), letterSpacing: 8 }}>RICOH</Center>
      <Text3D text="MP C6004" y={300} size={160} color="#FFFFFF" side="#1B2A44" at={2} enter="flip" />
      <Chip text="REMANUFACTURADA" x={540} y={590} a={at(1, "remanufacturada") - 2} bg={INK} fg="#FFFFFF" size={58} />
    </AbsoluteFill>
  );
};
const T11 = startsAt(1, ["viene", "y"]);
const Usa: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, 46], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const bx = 220 + 640 * p;
  const by = 1000 - Math.sin(p * Math.PI) * 330;
  return (
    <Dark tint="#16325C">
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M220 1000 Q540 340 860 1000" stroke="rgba(255,255,255,0.5)" strokeWidth={8} strokeDasharray="22 18" fill="none" />
      </svg>
      <div style={{ position: "absolute", left: 220, top: 1100, translate: "-50% -50%", fontSize: 200, scale: String(pop(f, 0, 10)) }}>🇺🇸</div>
      <div style={{ position: "absolute", left: 860, top: 1100, translate: "-50% -50%", fontSize: 200, scale: String(pop(f, 36, 10)) }}>🇨🇴</div>
      <div style={{ position: "absolute", left: bx, top: by, translate: "-50% -50%", fontSize: 150, rotate: `${-30 + 60 * p}deg` }}>✈️</div>
      <Center top={260} style={{ ...big(90), scale: String(pop(f, 0, 12)) }}>viene de Estados Unidos</Center>
      <Chip text="⏪ una generación atrás" x={540} y={600} a={at(1, "generación", T11[1]) - 2} bg={CMYK.y} size={60} />
    </Dark>
  );
};
const Revisamos: React.FC = () => (
  <AbsoluteFill>
    <Escena env="menta" person={{ ...TECH, anim: "work" }} copier={{ paper: 1 }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={300} />
    </div>
    <Chip text="🔧 la revisamos" x={540} y={520} a={at(1, "revisamos", T11[2]) - 2} bg={GREEN} fg="#FFFFFF" size={60} />
    <Chip text="antes de entregarla ✓" x={540} y={640} a={at(1, "entregarla", T11[2]) - 2} size={54} />
  </AbsoluteFill>
);

// ---------- 2 · Speed ----------
const Carrera: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, 60], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const lanes = [
    { t: "A COLOR", bg: RAINBOW, c: "#FFFFFF" },
    { t: "BLANCO Y NEGRO", bg: "#1A1A1A", c: "#FFFFFF" },
  ];
  return (
    <AbsoluteFill style={{ background: "#16213A" }}>
      <Counter to={60} a={2} top={200} size={280} />
      <Center top={480} style={big(70)}>páginas por minuto</Center>
      {lanes.map((l, k) => (
        <div key={k} style={{ position: "absolute", left: 90, top: 720 + k * 260, width: 900, height: 180, borderRadius: 24, background: "#0B1222", border: "6px solid #FFFFFF", overflow: "hidden" }}>
          <div style={{ width: `${p * 100}%`, height: "100%", background: l.bg, display: "flex", alignItems: "center", paddingLeft: 26, ...label(56, l.c), whiteSpace: "nowrap", textShadow: "0 3px 8px rgba(0,0,0,0.6)" }}>{l.t}</div>
        </div>
      ))}
      <Center top={1260} style={{ ...big(90, "#7CFFB2"), scale: String(pop(f, at(2, "misma"), 10)) }}>= misma velocidad</Center>
    </AbsoluteFill>
  );
};
const T21 = startsAt(2, ["primera"])[1];
const Cronometro: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "sale", T21);
  const t = interpolate(f, [a, a + 30], [0, 3.1], clamp);
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <Center top={240} style={big(86, INK)}>la primera copia</Center>
      <Center top={350} style={big(70, "#555")}>en blanco y negro</Center>
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", width: 460, height: 460, borderRadius: "50%", background: "#FFFFFF", border: `16px solid ${INK}` }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 12, height: 190, background: "#E5412D", transformOrigin: "50% 0%", translate: "-50% 0", rotate: `${180 + (t / 5) * 360}deg`, borderRadius: 6 }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", width: 40, height: 40, borderRadius: 20, background: INK }} />
      </div>
      <Center top={1150} style={{ ...big(150, INK), scale: String(pop(f, a + 30, 8) * 0.25 + 0.75) }}>{t.toFixed(1).replace(".", ",")} s</Center>
      <Chip text="⏱️ ficha oficial Ricoh: 3,1 s" x={540} y={1720} a={a + 32} size={42} />
    </AbsoluteFill>
  );
};

// ---------- 3 · What it has ----------
const Dpi: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 70], [1, 3.2], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#FFFFFF", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", scale: String(z), width: 700, height: 700, borderRadius: 40, backgroundImage: `radial-gradient(${CMYK.c} 22%, transparent 24%), radial-gradient(${CMYK.m} 22%, transparent 24%), radial-gradient(${CMYK.y} 22%, transparent 24%)`, backgroundSize: "28px 28px, 28px 28px, 28px 28px", backgroundPosition: "0 0, 9px 9px, 18px 4px" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, height: 420, background: "linear-gradient(180deg, rgba(255,255,255,0.97) 70%, rgba(255,255,255,0) 100%)" }} />
      <Center top={200} style={{ ...big(150, INK), scale: String(pop(f, 0, 12)) }}>1200 × 1200</Center>
      <Center top={380} style={{ ...big(70, "#E5412D"), scale: String(pop(f, at(3, "puntos") - 2, 10)) }}>puntos por pulgada</Center>
    </AbsoluteFill>
  );
};
const T31 = startsAt(3, ["copia", "si"]);
const Escaneo: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T31[1];
  return (
    <AbsoluteFill style={{ background: "#16213A" }}>
      <Center top={200} style={{ ...big(84), scale: String(pop(f, 0, 10)) }}>copia y escanea</Center>
      <Center top={310} style={{ ...big(100), backgroundImage: RAINBOW, WebkitBackgroundClip: "text", color: "transparent", WebkitTextStroke: "0", opacity: pop(f, 4, 10) }}>A COLOR</Center>
      {Array.from({ length: 8 }, (_, k) => {
        const p = ((f * 0.04 + k / 8) % 1);
        return <div key={k} style={{ position: "absolute", left: 200 + p * 680, top: 690, width: 200, height: 260, translate: "-50% -50%", background: "#FFFFFF", border: `4px solid ${INK}`, borderRadius: 8, rotate: `${(p - 0.5) * 10}deg`, opacity: p < 0.08 || p > 0.92 ? 0.3 : 1 }}>
          <div style={{ margin: 18, height: 70, background: RAINBOW, opacity: 0.8 }} />
        </div>;
      })}
      {[550, 830].map((y, k) => (
        <div key={k} style={{ position: "absolute", left: 470, width: 140, top: y, height: 12, background: "#7CFFB2", boxShadow: "0 0 30px #7CFFB2", opacity: 0.6 + 0.4 * Math.sin(f * 0.6 + k) }} />
      ))}
      <Chip text="📄 las 2 caras" x={540} y={940} a={at(3, "caras", t0) - 2} bg={CMYK.y} size={56} />
      <Chip text="⚡ de una sola pasada" x={540} y={1050} a={at(3, "pasada", t0) - 2} size={56} />
      <Counter to={220} a={at(3, "220", t0) - 4} top={1120} size={170} color="#FFFFFF" />
      <Center top={1300} style={{ ...big(64, CMYK.y), opacity: pop(f, at(3, "hojas", t0), 8) }}>hojas en el alimentador</Center>
    </AbsoluteFill>
  );
};
const Fax: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", fontSize: 380, scale: String(pop(f, 0, 12)), rotate: `${Math.sin(f * 0.1) * 4}deg` }}>📠</div>
      <Center top={260} style={{ ...big(100, INK), scale: String(pop(f, 2, 12)) }}>¿necesitas fax?</Center>
      <Chip text="➕ se le puede agregar" x={540} y={1260} a={at(3, "agregar", T31[2]) - 4} bg={GREEN} fg="#FFFFFF" size={60} />
      <Center top={1380} style={{ ...label(42, "#666"), opacity: pop(f, at(3, "agregar", T31[2]) + 4, 8) }}>(módulo de fax opcional)</Center>
    </AbsoluteFill>
  );
};

// ---------- 4 · Who it is for ----------
const PIEZAS = [
  { t: "DOCUMENTOS", e: "📄", w: "documentos", c: CMYK.c },
  { t: "INFORMES", e: "📊", w: "informes", c: CMYK.m },
  { t: "PRESENTACIONES", e: "🖥️", w: "presentaciones", c: CMYK.y },
];
const Empresas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <Center top={190} style={{ ...big(80, INK), scale: String(pop(f, 0, 10)) }}>para empresas</Center>
      <Center top={290} style={{ ...big(66, INK), scale: String(pop(f, 4, 10)) }}>y centros de copiado</Center>
      <Center top={385} style={{ ...big(66, "#E5412D"), opacity: pop(f, at(4, "volumen") - 2, 8) }}>con mucho volumen</Center>
      {PIEZAS.map((x, k) => {
        const p = pop(f, at(4, x.w), 10);
        return (
          <div key={x.t} style={{ position: "absolute", left: 540, top: 640 + k * 265, translate: "-50% -50%", scale: String(p), rotate: `${(1 - p) * (k % 2 ? 18 : -18)}deg`, width: 940, height: 210, borderRadius: 32, background: x.c, border: `8px solid ${INK}`, boxShadow: `0 14px 0 ${INK}`, display: "flex", alignItems: "center", gap: 30, padding: "0 40px" }}>
            <div style={{ fontSize: 100 }}>{x.e}</div>
            <div style={label(60, k === 2 ? INK : "#FFFFFF")}>{x.t}</div>
            <div style={{ marginLeft: "auto", fontSize: 76 }}>✅</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
const T41 = startsAt(4, ["pero"])[1];
const Pro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0, 2.6, 8.2]} look={[0, 2.3, 0]} ambient={1.2}>
        <Copier3D position={[0, 0, 0]} scale={1.6} body="#2C3440" />
        <Label3D text="PRO" position={[0, 3.6, 0]} bg={CMYK.y} color={INK} scale={0.6} />
        <Sparks origin={[0, 2.6, 0]} start={4} count={26} color="#FFD400" seed="pro6" speed={0.07} />
        <spotLight position={[0, 5, 3]} angle={0.7} penumbra={0.5} intensity={40} distance={12} />
      </World>
      <DepthScatter items={["🪧", "📰", "🖼️"]} count={6} seed="p6" />
      <Text3D text="PERO OJO 👀" y={200} size={120} color="#FFFFFF" side="#4A0A06" at={0} enter="drop" />
      <Center top={400} style={{ ...big(70, CMYK.y), opacity: pop(f, at(4, "publicidad", T41) - 2, 8) }}>¿publicidad pesada?</Center>
      <Center top={1700} style={{ ...big(70), opacity: pop(f, at(4, "pro", T41) - 4, 8) }}>👉 máquina Pro</Center>
    </AbsoluteFill>
  );
};

// ---------- 5 · Question · 6 · Close ----------
const Preg: React.FC = () => (
  <Pregunta q1="¿cuántas copias saca" q2="tu negocio al mes?" options={["📄 menos de 5.000", "📚 de 5.000 a 20.000", "🏭 más de 20.000"]} typed="como 12.000 🤓" aType={at(5, "cuéntanos")} aBottom={at(5, "comentarios")} />
);
const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Splash a={0} />
      <Maquina y={1250} w={900} sweepAt={10} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 12)) }}>
        <EdayLogo width={300} />
      </div>
      <Center top={500} style={{ ...big(66), opacity: pop(f, 4, 8) }}>Ricoh MP C6004</Center>
      <Chip text="♻️ REMANUFACTURADA" x={540} y={640} a={at(6, "remanufacturada") - 2} bg={INK} fg="#FFFFFF" size={54} />
      <Sello ok text="CALIDAD GARANTIZADA" y={1720} a={at(6, "garantizada") - 2} size={58} rot={-4} />
    </AbsoluteFill>
  );
};

const Base = makeLista({
  voice: V,
  folder: "eday-mpc6004",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Sesenta, NoNueva], ["y"]) },
    { name: "¿Cuál es?", shots: shotsOf(1, [Reveal, Usa, Revisamos], ["viene", "y"]) },
    { name: "Velocidad", shots: shotsOf(2, [Carrera, Cronometro], ["primera"]) },
    { name: "Lo que trae", shots: shotsOf(3, [Dpi, Escaneo, Fax], ["copia", "si"]) },
    { name: "Para quién", shots: shotsOf(4, [Empresas, Pro], ["pero"]) },
    { name: "Pregunta", shots: shotsOf(5, [Preg]) },
    { name: "Cierre", shots: shotsOf(6, [Cierre, Escribenos], ["escríbenos"]) },
  ],
});

const wt = wordTime(Base.starts, W, RATE);
export const MPC6004_CUES: Cue[] = [
  ...Base.cues,
  { t: 0, type: "hit" },
  { t: wt(0, "color"), type: "whoosh", from: "polvo" },
  { t: wt(0, "nueva") - 0.2, type: "paper", from: "lapiz" },
  { t: wt(0, "nueva") + 0.2, type: "x_sello", from: "sello" },
  { t: wt(1, "ricoh"), type: "riser" },
  { t: wt(1, "remanufacturada"), type: "pop" },
  { t: wt(1, "viene") + 0.2, type: "whoosh" },
  { t: wt(1, "generación"), type: "pop" },
  { t: wt(1, "revisamos"), type: "x_llave", from: "llave" },
  { t: wt(1, "entregarla"), type: "pop" },
  { t: wt(2, "60"), type: "whoosh" },
  { t: wt(2, "misma"), type: "hit" },
  { t: wt(2, "sale"), type: "x_latido", from: "latido" },
  { t: wt(2, "3"), type: "pop" },
  { t: wt(3, "puntos"), type: "pop" },
  { t: wt(3, "caras"), type: "x_escaner", from: "escaner" },
  { t: wt(3, "220"), type: "key", from: "teclas" },
  { t: wt(3, "agregar"), type: "pop" },
  { t: wt(4, "documentos"), type: "paper", from: "papel" },
  { t: wt(4, "informes"), type: "paper", from: "papel" },
  { t: wt(4, "presentaciones"), type: "paper", from: "papel" },
  { t: wt(4, "ojo"), type: "x_alerta", from: "alerta" },
  { t: wt(4, "pro"), type: "riser" },
  { t: wt(5, "cuéntanos"), type: "key", from: "teclas" },
  { t: wt(6, "remanufacturada"), type: "pop" },
  { t: wt(6, "garantizada"), type: "x_sello", from: "sello" },
  { t: wt(6, "whatsapp"), type: "chime", from: "whatsapp" },
];

export const EdayMPC6004 = { total: Base.total, Component: Base.Component };

export const MiniEdayMPC6004: React.FC = () => (
  <AbsoluteFill style={{ background: NAVY }}>
    {[CMYK.c, CMYK.m, CMYK.y].map((c, k) => (
      <div key={k} style={{ position: "absolute", left: 300 + k * 240, top: 1050 + (k % 2) * 120, width: 560, height: 560, translate: "-50% -50%", borderRadius: "46% 54% 40% 60%", background: c, opacity: 0.85 }} />
    ))}
    <Maquina y={1240} w={1000} />
    <Center top={150} style={{ ...label(56, "#BFE0FF"), letterSpacing: 6 }}>RICOH MP C6004</Center>
    <Center top={240} style={big(220, CMYK.y)}>60</Center>
    <Center top={470} style={big(80)}>páginas por minuto</Center>
    <Center top={570} style={{ ...big(80), backgroundImage: RAINBOW, WebkitBackgroundClip: "text", color: "transparent" }}>A TODO COLOR</Center>
    <div style={{ position: "absolute", left: 540, top: 1700, translate: "-50% -50%", background: INK, color: "#FFFFFF", borderRadius: 999, padding: "16px 40px", ...label(54) }}>♻️ REMANUFACTURADA</div>
    <div style={{ position: "absolute", left: 40, top: 1780 }}>
      <EdayLogo width={200} />
    </div>
  </AbsoluteFill>
);
