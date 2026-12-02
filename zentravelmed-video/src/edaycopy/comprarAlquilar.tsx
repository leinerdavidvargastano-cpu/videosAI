// EdayCopy Digital · ¿Comprar o alquilar una fotocopiadora? (2026-12-02). "Encontrando tu máquina perfecta" #4.
// Made from the user's master prompt (prompts/README.md); script approved by the user before production.
// No prices, percentages or statistics; what renting includes is said "según el plan que contrates"; no winner.
// Effects (chosen per scene): Paper Cut + Sticky Text (hook), Comment Bubble (belief), floating sealed envelope
// that opens later (curiosity loop), Headline Wall of costs on a timeline, car analogy with floating icons,
// Pull-back Reveal (service centre), UI World (EdayCopy app checklist), follow button, split comparison with a
// balance, Digital Zoom into the reveal sentence, paper-cut cards, WhatsApp chat.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-comprar-alquilar.json";
import { Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ChatBubble, CommentBubble, DepthScatter, Label3D, PhoneMockup } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, INK, OFFICE, outline, OWNER, TECH, Text3D } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const RED = "#E5412D";
const GREEN = "#1E9E5A";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });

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
const M0 = ["más"];
const M1 = ["pero", "la", "quédate"];
const M2 = ["pero", "y", "es", "después"];
const M3 = ["pagas", "y", "instalación"];
const M4 = ["esta"];
const M5 = ["depende", "comprar", "alquilar"];
const M6 = ["el", "sino", "por"];
const T1 = startsAt(1, M1);
const T2 = startsAt(2, M2);
const T3 = startsAt(3, M3);
const T5 = startsAt(5, M5);
const T6 = startsAt(6, M6);

// ---------- Building blocks ----------
// Paper cut-out copier: real photo with a thick white paper border, soft shadow and a slight wobble.
const PaperCopier: React.FC<{ x: number; y: number; h: number; tilt?: number; dim?: number }> = ({ x, y, h, tilt = 0, dim = 0 }) => {
  const f = useCurrentFrame();
  const w = (h * 811) / 954;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, rotate: `${tilt + Math.sin(f / 18 + x) * 0.6}deg`, filter: `drop-shadow(0 ${h * 0.02}px ${h * 0.025}px rgba(0,0,0,0.35))${dim ? ` grayscale(${dim}) brightness(${1 - dim * 0.35})` : ""}` }}>
      <Img src={staticFile("maquinas/comparar-2701-2702/im2702-papel.png")} style={{ width: "100%", height: "100%" }} />
    </div>
  );
};
const Tag: React.FC<{ text: string; x: number; y: number; a?: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ text, x, y, a = 0, bg = "#FFFFFF", fg = INK, size = 54, rot = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: bg, border: `6px solid ${INK}`, borderRadius: 18, padding: "8px 24px", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};
const Stamp: React.FC<{ text: string; a: number; y?: number; color?: string; size?: number }> = ({ text, a, y = 1000, color = RED, size = 96 }) => {
  const f = useCurrentFrame();
  const sc = interpolate(f, [a, a + 6], [2.4, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", rotate: "-8deg", scale: String(sc), opacity: f >= a ? 1 : 0, border: `12px solid ${color}`, color, borderRadius: 26, padding: "14px 34px", background: "rgba(255,255,255,0.92)", textAlign: "center", whiteSpace: "pre-line", ...label(size, color) }}>
      {text}
    </div>
  );
};
// The sealed envelope with "the cost nobody sees": shown closed in scene 2, opened in scene 7.
const Envelope: React.FC<{ open?: number; y?: number; scale?: number }> = ({ open = 0, y = 1050, scale = 1 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 540, top: y + Math.sin(f / 8) * 14, translate: "-50% -50%", scale: String(scale), width: 640, height: 420 }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 40 - open * 260, height: 360, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", ...big(70, INK), opacity: open }}>💡</div>
      <div style={{ position: "absolute", inset: 0, background: CMYK.y, border: `8px solid ${INK}`, borderRadius: 18 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 240, background: "#F2C200", border: `8px solid ${INK}`, clipPath: "polygon(0 0, 100% 0, 50% 100%)", transformOrigin: "50% 0", transform: `perspective(900px) rotateX(${open * 175}deg)` }} />
      <div style={{ position: "absolute", left: "50%", top: 180, translate: "-50% -50%", fontSize: 130, opacity: 1 - open }}>🔒</div>
    </div>
  );
};

// ---------- 0. Hook ----------
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const vs = interpolate(f, [6, 12], [3, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: CMYK.c }} />
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: CMYK.m }} />
      <div style={{ position: "absolute", inset: 0, translate: `${interpolate(f, [0, 10], [-420, 0], { ...clamp, easing: back })}px 0` }}>
        <PaperCopier x={272} y={980} h={520} tilt={-3} />
      </div>
      <div style={{ position: "absolute", inset: 0, translate: `${interpolate(f, [0, 10], [420, 0], { ...clamp, easing: back })}px 0` }}>
        <PaperCopier x={808} y={980} h={520} tilt={3} />
      </div>
      <Tag text="COMPRADA" x={272} y={680} a={3} bg={CMYK.y} rot={-4} />
      <Tag text="ALQUILADA" x={808} y={680} a={5} bg={CMYK.y} rot={4} />
      <div style={{ position: "absolute", left: 540, top: 980, translate: "-50% -50%", scale: String(f >= 6 ? vs : 0), width: 180, height: 180, borderRadius: 90, background: INK, border: "10px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...big(84) }}>VS</div>
      <Text3D text="¿COMPRAR" y={200} size={150} color="#FFFFFF" side={INK} at={0} enter="drop" />
      <Text3D text="o ALQUILAR?" y={360} size={150} color={CMYK.y} side={INK} at={4} enter="drop" />
    </AbsoluteFill>
  );
};
const MasBarato: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: INK }}>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", rotate: `${Math.sin(f / 4) * 6}deg`, scale: String(pop(f, 0, 10)), width: 520, height: 300, background: CMYK.y, borderRadius: "30px 140px 140px 30px", border: `10px solid #FFFFFF`, display: "flex", alignItems: "center", justifyContent: "center", ...big(130, INK) }}>
        ¿$?
      </div>
      <Center top={280} style={big(110)}>¿de verdad</Center>
      <Center top={420} style={big(130, CMYK.y)}>es más barato?</Center>
    </AbsoluteFill>
  );
};

// ---------- 1. Curiosity ----------
const ComprarEsAhorrar: React.FC = () => (
  <AbsoluteFill>
    <World env="azul" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...OWNER} mood="happy" anim="wave" />
    </World>
    <CommentBubble text="comprar es ahorrar 💪" user="empresario_medellin" y={420} at={1} width={700} />
  </AbsoluteFill>
);
const PeroOlvidan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: f < 8 && f % 4 < 2 ? RED : "#2A0F0F" }}>
      <World env="noche" cam={[0, 1.4, 4.2]} look={[0, 1.2, 0]} ambient={1.2}>
        <Toy {...OWNER} mood="shock" anim="shake" />
      </World>
      <Text3D text="pero se olvidan" y={260} size={120} color="#FFFFFF" side="#4A0A06" at={0} enter="swing" />
      <Text3D text="de algo…" y={400} size={120} color="#FF8A7A" side="#4A0A06" at={6} enter="flip" />
    </AbsoluteFill>
  );
};
const NoUnico: React.FC = () => (
  <AbsoluteFill style={{ background: "#F4F1E8" }}>
    <PaperCopier x={540} y={1000} h={760} />
    <Stamp text={"la máquina NO es\nel único gasto"} a={at(1, "no", T1[2]) - 4} y={1020} size={78} />
  </AbsoluteFill>
);
const Quedate: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #3A2A6A 0%, #120A2A 80%)` }}>
      <DepthScatter items={["❓", "💸", "❓"]} count={14} seed="q" />
      <Envelope />
      <Text3D text="el costo que" y={240} size={110} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="casi nadie ve" y={380} size={130} color={CMYK.y} side="#4A3300" at={at(1, "costo", T1[3]) - 4} enter="drop" />
      <Center top={1380} style={{ ...label(54, "#BFB5FF"), opacity: pop(f, 6, 10) }}>quédate hasta el final 👀</Center>
    </AbsoluteFill>
  );
};

// ---------- 2. Buying ----------
const EsTuya: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #E6F7FD 0%, ${CMYK.c} 100%)` }}>
      <PaperCopier x={540} y={1050} h={860} />
      <div style={{ position: "absolute", left: 540, top: 640, translate: "-50% -50%", fontSize: 220, scale: String(pop(f, 4, 12)), rotate: "-8deg" }}>🎀</div>
      <Text3D text="es TUYA" y={240} size={170} color="#FFFFFF" side={INK} at={at(2, "tuya") - 4} enter="drop" />
    </AbsoluteFill>
  );
};
const COSTOS = [
  { t: "TÓNER", w: "tóner", c: CMYK.c, m: "mes 1" },
  { t: "REPUESTOS", w: "repuestos", c: CMYK.m, m: "mes 6" },
  { t: "MANTENIMIENTO", w: "mantenimiento", c: "#F2A900", m: "año 1" },
  { t: "REPARACIONES", w: "reparaciones", c: RED, m: "año 2" },
];
const ParedCostos: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[1];
  const shown = COSTOS.filter((x) => f >= at(2, x.w, t0) - 4).length;
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <Center top={170} style={big(90, INK)}>también son tuyos…</Center>
      {COSTOS.map((x, k) => {
        const a = at(2, x.w, t0) - 4;
        const p = pop(f, a, 10);
        return (
          <div key={x.t} style={{ position: "absolute", left: k % 2 ? 560 : 70, top: 360 + k * 215, width: 450, padding: "22px 10px", background: "#FFFFFF", borderRadius: 24, textAlign: "center", ...label(54, x.c), boxShadow: `0 10px 0 ${x.c}, 0 24px 50px rgba(0,0,0,0.25)`, scale: String(p), rotate: `${k % 2 ? 3 : -3}deg`, opacity: p > 0 ? 1 : 0 }}>
            {x.t}
            <div style={{ ...label(30, "#7A7A86"), marginTop: 6 }}>{x.m}</div>
          </div>
        );
      })}
      {/* timeline */}
      <div style={{ position: "absolute", left: 90, right: 90, top: 1290, height: 14, background: "#D6CFC0", borderRadius: 7 }}>
        <div style={{ width: `${(shown / 4) * 100}%`, height: "100%", background: INK, borderRadius: 7 }} />
      </div>
      <Center top={1320} style={{ ...label(46, INK) }}>gastos que aparecen: {shown}</Center>
    </AbsoluteFill>
  );
};
const Renovacion: React.FC = () => {
  const f = useCurrentFrame();
  const old = interpolate(f, [0, 30], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#2B2B33" }}>
      <div style={{ filter: `sepia(${old}) contrast(${1 - old * 0.2})` }}>
        <PaperCopier x={330} y={1050} h={620} dim={old * 0.4} tilt={-4} />
      </div>
      <div style={{ position: "absolute", left: 330, top: 700, fontSize: 90, opacity: old }}>🕸️</div>
      <div style={{ position: "absolute", left: 760, top: 1050, translate: "-50% -50%", fontSize: 160, scale: String(pop(f, at(2, "cambiarla", T2[2]) - 4, 10)) }}>➡️✨</div>
      <Text3D text="y renovarla" y={260} size={130} color="#FFFFFF" side={INK} at={2} enter="swing" />
      <Tag text="RENOVACIÓN" x={540} y={1500} a={at(2, "cambiarla", T2[2]) - 2} bg={CMYK.m} fg="#FFFFFF" />
    </AbsoluteFill>
  );
};
const Carro: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 30], [-300, 540], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #8FD3F4 0%, #E0F5FF 60%, #7C7C86 60%, #5A5A63 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, height: 14, background: "repeating-linear-gradient(90deg, #FFFFFF 0 80px, transparent 80px 160px)", translate: `${-f * 12 % 160}px 0` }} />
      <div style={{ position: "absolute", left: x, top: 1130, translate: "-50% -50%", fontSize: 330, scale: "-1 1" }}>🚗</div>
      <Tag text="el precio = solo el comienzo" x={540} y={760} a={at(2, "precio", T2[3]) - 4} bg={CMYK.y} size={50} />
      <Text3D text="es como comprar carro" y={260} size={100} color="#FFFFFF" side={INK} at={0} enter="flip" />
    </AbsoluteFill>
  );
};
const CarroGastos: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[4];
  const items = [
    { e: "⛽", t: "gasolina", w: "gasolina", x: 220 },
    { e: "🔧", t: "taller", w: "taller", x: 540 },
    { e: "🛞", t: "llantas", w: "llantas", x: 860 },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #FFF6C7 0%, ${CMYK.y} 90%)` }}>
      <div style={{ position: "absolute", left: 540, top: 1250, translate: "-50% -50%", fontSize: 300, scale: "-1 1" }}>🚗</div>
      {items.map((x) => {
        const a = at(2, x.w, t0) - 4;
        const p = pop(f, a, 10);
        return (
          <div key={x.t} style={{ position: "absolute", left: x.x, top: 700 - p * 60 + Math.sin((f + x.x) / 9) * 10, translate: "-50% -50%", scale: String(p), textAlign: "center" }}>
            <div style={{ fontSize: 170 }}>{x.e}</div>
            <div style={label(52, INK)}>{x.t}</div>
          </div>
        );
      })}
      <Center top={240} style={big(100, INK)}>después vienen…</Center>
    </AbsoluteFill>
  );
};

// ---------- 3. Renting ----------
const SinInversion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #FFE3F2 0%, ${CMYK.m} 100%)` }}>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", fontSize: 300, scale: String(1 - pop(f, at(3, "inversión") + 4, 12) * 0.25) }}>💰</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={300} y1={760} x2={300 + 480 * interpolate(f, [at(3, "grande"), at(3, "grande") + 8], [0, 1], clamp)} y2={760 + 480 * interpolate(f, [at(3, "grande"), at(3, "grande") + 8], [0, 1], clamp)} stroke="#FFFFFF" strokeWidth={34} strokeLinecap="round" />
      </svg>
      <Text3D text="cuando alquilas" y={230} size={120} color="#FFFFFF" side={INK} at={0} enter="swing" />
      <Center top={1420} style={big(80)}>sin inversión grande</Center>
    </AbsoluteFill>
  );
};
const Cuota: React.FC = () => {
  const f = useCurrentFrame();
  const months = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN"];
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <Center top={220} style={big(110, INK)}>pagas una cuota</Center>
      {months.map((m, k) => {
        const p = pop(f, 2 + k * 3, 8);
        return (
          <div key={m} style={{ position: "absolute", left: 140 + (k % 3) * 280, top: 620 + Math.floor(k / 3) * 360, width: 240, height: 300, borderRadius: 24, background: "#FFFFFF", border: `6px solid ${INK}`, overflow: "hidden", scale: String(p) }}>
            <div style={{ height: 80, background: CMYK.m, ...label(46), display: "flex", alignItems: "center", justifyContent: "center" }}>{m}</div>
            <div style={{ fontSize: 110, textAlign: "center", marginTop: 30 }}>🧾</div>
          </div>
        );
      })}
      <Center top={1380} style={{ ...label(52, INK) }}>el gasto repartido mes a mes</Center>
    </AbsoluteFill>
  );
};
// Pull-back reveal: starts tight on the technician, pulls back to the service scene.
const Servicio: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 60], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0.3 - p * 0.3, 1.3 + p * 0.6, 2.2 + p * 4.2]} look={[0, 1.1, 0]}>
        <Toy {...TECH} anim={p > 0.5 ? "wave" : "work"} />
        <Copier3D position={[1.4, 0, -0.6]} rotY={-0.4} scale={0.9} />
        <Label3D text="EdayCopy" position={[1.4, 2.2, -0.6]} bg={CMYK.y} scale={0.34} />
      </World>
      <Text3D text="nosotros nos encargamos" y={220} size={96} color="#FFFFFF" side={INK} at={at(3, "encargamos", T3[2]) - 6} enter="flip" />
    </AbsoluteFill>
  );
};
const SERV = [
  { t: "Instalación", w: "instalación" },
  { t: "Mantenimiento preventivo y correctivo", w: "mantenimiento" },
  { t: "Soporte técnico", w: "soporte" },
  { t: "Tóner e insumos*", w: "tóner" },
];
const AppServicio: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[3];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${CMYK.c} 0%, #0B6E99 100%)` }}>
      <PhoneMockup x={540} y={860} scale={0.92} tilt={-4} header={<><div style={{ width: 70, height: 70, borderRadius: 35, background: "#FFFFFF" }} /><div>Mi plan EdayCopy</div></>}>
        {SERV.map((x) => {
          const a = at(3, x.w, t0) - 4;
          const p = pop(f, a, 8);
          return (
            <div key={x.t} style={{ display: "flex", alignItems: "center", gap: 18, background: "#FFFFFF", borderRadius: 18, padding: "20px 18px", opacity: 0.35 + 0.65 * Math.min(1, p) }}>
              <div style={{ width: 64, height: 64, borderRadius: 32, background: p > 0.5 ? GREEN : "#C9CED6", ...label(42), display: "flex", alignItems: "center", justifyContent: "center", scale: String(0.6 + 0.4 * p) }}>✓</div>
              <div style={label(44, INK)}>{x.t}</div>
            </div>
          );
        })}
      </PhoneMockup>
      <Center top={1640} style={{ ...label(44), opacity: pop(f, at(3, "según", t0) - 2, 8) }}>* según el plan que contrates</Center>
    </AbsoluteFill>
  );
};

// ---------- 4. Mid-video follow ----------
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  const beat = 1 + Math.max(0, Math.sin(f / 4)) * 0.08;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #FFFFFF 0%, ${CMYK.y} 90%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 10)) }}>
        <EdayLogo width={360} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", scale: String(pop(f, at(4, "síguenos") - 4, 10) * beat), background: RED, borderRadius: 40, padding: "24px 70px", ...label(96), boxShadow: "0 16px 0 #7A1A10" }}>+ SÍGUENOS</div>
    </AbsoluteFill>
  );
};
const SerieCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Text3D text="encontrando" y={560} size={120} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="tu máquina" y={700} size={140} color={CMYK.c} at={3} enter="flip" />
      <Text3D text="PERFECTA" y={850} size={190} color={CMYK.y} side="#4A3300" at={at(4, "perfecta", startsAt(4, M4)[1]) - 4} enter="drop" />
      <div style={{ position: "absolute", left: 540, top: 1200, translate: "-50% 0", scale: String(pop(f, 8, 10)), background: CMYK.m, borderRadius: 40, padding: "10px 36px", ...label(50) }}>serie · capítulo 4</div>
    </AbsoluteFill>
  );
};

// ---------- 5. Comparison ----------
const QueEsMejor: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...OFFICE} mood="shock" anim="shrug" />
    </World>
    <CommentBubble text="¿entonces qué es mejor? 🤔" user="oficina_envigado" y={420} at={1} width={760} />
  </AbsoluteFill>
);
const Depende: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = Math.sin(f / 5) * 8 * Math.max(0, 1 - f / 40);
  return (
    <AbsoluteFill style={{ background: INK }}>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% 0", width: 26, height: 380, background: "#C9A227", borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 160, top: 1000, width: 760, height: 22, background: "#C9A227", borderRadius: 11, rotate: `${tilt}deg` }}>
        <div style={{ position: "absolute", left: -30, top: -120, ...label(60, CMYK.c) }}>COMPRAR</div>
        <div style={{ position: "absolute", right: -30, top: -120, ...label(60, CMYK.m) }}>ALQUILAR</div>
      </div>
      <Text3D text="DEPENDE" y={420} size={200} color={CMYK.y} side="#4A3300" at={0} enter="drop" />
    </AbsoluteFill>
  );
};
const Lado: React.FC<{ step: number; t0: number; title: string; color: string; items: { t: string; w: string }[]; side: "l" | "r" }> = ({ step, t0, title, color, items, side }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <div style={{ position: "absolute", top: 0, bottom: 0, width: 540, left: side === "l" ? 0 : 540, background: color, opacity: 0.95 }} />
      <div style={{ position: "absolute", top: 0, bottom: 0, width: 540, left: side === "l" ? 540 : 0, background: "#D9D4C7" }} />
      <div style={{ position: "absolute", left: side === "l" ? 270 : 810, top: 260, translate: "-50% 0", ...big(84) }}>{title}</div>
      <div style={{ position: "absolute", left: side === "l" ? 810 : 270, top: 260, translate: "-50% 0", ...big(60, "#9A9486") }}>{side === "l" ? "ALQUILAR" : "COMPRAR"}</div>
      <div style={{ position: "absolute", left: side === "l" ? 270 : 810, top: 500 }}>
        <PaperCopier x={0} y={0} h={340} tilt={side === "l" ? -3 : 3} />
      </div>
      {items.map((x, k) => (
        <div key={x.t} style={{ position: "absolute", left: side === "l" ? 40 : 580, width: 470, top: 760 + k * 190, scale: String(pop(f, at(step, x.w, t0) - 4, 9)), background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 20, padding: "18px 18px", ...label(52, INK) }}>
          ✓ {x.t}
        </div>
      ))}
    </AbsoluteFill>
  );
};
const ComprarLado: React.FC = () => <Lado step={5} t0={T5[2]} title="COMPRAR" color={CMYK.c} side="l" items={[{ t: "tienes el presupuesto", w: "presupuesto" }, { t: "equipo propio", w: "equipo" }]} />;
const AlquilarLado: React.FC = () => <Lado step={5} t0={T5[3]} title="ALQUILAR" color={CMYK.m} side="r" items={[{ t: "cuidas tu caja", w: "cuidar" }, { t: "soporte técnico", w: "soporte" }, { t: "sabes cuánto gastas al mes", w: "saber" }]} />;

// ---------- 6. Reveal ----------
const SobreAbre: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at(6, "nadie") - 4, at(6, "ve") + 4], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #3A2A6A 0%, #120A2A 80%)` }}>
      <Envelope open={o} />
      <Text3D text="lo que casi nadie ve" y={260} size={110} color="#FFFFFF" at={0} enter="swing" />
    </AbsoluteFill>
  );
};
// Digital zoom: the camera pushes into the reveal sentence.
const Frase: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 90], [1.35, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: INK }}>
      <div style={{ position: "absolute", inset: 0, scale: String(z), filter: `blur(${Math.max(0, (z - 1) * 10)}px)` }}>
        <Center top={460} style={big(96)}>el verdadero costo</Center>
        <Center top={600} style={big(72, "#BFC4D0")}>de una fotocopiadora</Center>
        <Center top={760} style={big(96)}>no está solo en</Center>
        <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center" }}>
          <span style={{ ...big(130, CMYK.c), textDecoration: f > at(6, "comprarla", T6[1]) ? `line-through 14px ${RED}` : "none" }}>comprarla</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
const Mantenerla: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#0E3B2A" }}>
      <PaperCopier x={540} y={900} h={600} />
      <div style={{ position: "absolute", left: 140, right: 140, top: 1260, height: 50, borderRadius: 25, background: "rgba(255,255,255,0.2)", border: "5px solid #FFFFFF", overflow: "hidden" }}>
        <div style={{ width: `${g * 100}%`, height: "100%", background: "#7CFFB2" }} />
      </div>
      <Center top={1330} style={label(46, "#7CFFB2")}>funcionando ✓</Center>
      <Text3D text="sino en mantenerla" y={220} size={110} color="#FFFFFF" at={0} enter="flip" />
      <Text3D text="FUNCIONANDO" y={370} size={150} color="#7CFFB2" side="#063A20" at={at(6, "funcionando", T6[2]) - 4} enter="drop" />
    </AbsoluteFill>
  );
};
const NoSoloPrecio: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T6[3];
  const swap = at(6, "mira", t0) - 2;
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", scale: String(pop(f, 0, 10) * (f > swap ? 0.75 : 1)), opacity: f > swap ? 0.5 : 1, width: 460, height: 250, background: CMYK.y, borderRadius: "26px 120px 120px 26px", border: `10px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(90, INK) }}>
        precio
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={320} y1={660} x2={320 + 440 * interpolate(f, [8, 16], [0, 1], clamp)} y2={660 + 200 * interpolate(f, [8, 16], [0, 1], clamp)} stroke={RED} strokeWidth={30} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: 540, top: 1080, translate: "-50% -50%", scale: String(pop(f, swap, 12)), textAlign: "center" }}>
        <div style={{ fontSize: 200, rotate: `${f * 4}deg`, display: "inline-block" }}>⚙️</div>
        <div style={big(76, INK)}>cuánto te cuesta</div>
        <div style={big(90, GREEN)}>tenerla trabajando</div>
      </div>
      <Center top={200} style={big(90, INK)}>no mires solo…</Center>
    </AbsoluteFill>
  );
};

// ---------- 7. Close ----------
const Comercial: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = at(7, "comprando") - 4;
  const a2 = at(7, "alquilando") - 4;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #FFFFFF 0%, #E3E9F1 100%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 12)) }}>
        <EdayLogo width={400} />
      </div>
      <Center top={640} style={big(76, INK)}>te ayudamos a encontrar</Center>
      <Center top={740} style={big(76, INK)}>tu solución</Center>
      <div style={{ position: "absolute", left: 80, top: 960, width: 430, height: 360, rotate: "-4deg", translate: `${(1 - pop(f, a1, 12)) * -600}px 0`, background: CMYK.c, border: "14px solid #FFFFFF", borderRadius: 24, boxShadow: "0 18px 30px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <div style={{ fontSize: 110 }}>🏢</div>
        <div style={label(62)}>COMPRAR ✓</div>
      </div>
      <div style={{ position: "absolute", left: 570, top: 990, width: 430, height: 360, rotate: "4deg", translate: `${(1 - pop(f, a2, 12)) * 600}px 0`, background: CMYK.m, border: "14px solid #FFFFFF", borderRadius: 24, boxShadow: "0 18px 30px rgba(0,0,0,0.3)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <div style={{ fontSize: 110 }}>🔑</div>
        <div style={label(62)}>ALQUILAR ✓</div>
      </div>
    </AbsoluteFill>
  );
};
const Duda: React.FC = () => {
  const t0 = startsAt(7, ["todavía"])[1];
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0, 1.5, 4.8]} look={[0, 1.2, 0]}>
        <Toy {...OWNER} mood="shock" anim="shrug" />
      </World>
      <CommentBubble text="¿y cuál me conviene a mí? 🤔" user="colegio_sabaneta" y={400} at={1} width={760} />
      <Tag text="te asesoramos 💪" x={540} y={1560} a={at(7, "asesoramos", t0) - 4} bg={CMYK.y} size={64} />
    </AbsoluteFill>
  );
};
const Whats: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={260} />
    </div>
    <PhoneMockup x={540} y={930} scale={0.66} tilt={-6} header={<><div style={{ width: 70, height: 70, borderRadius: 35, background: "#FFFFFF" }} /><div>EdayCopy Digital</div></>}>
      <ChatBubble text="Hola, ¿me conviene comprar o alquilar? 🤔" me at={4} typing />
      <ChatBubble text="Cuéntanos cuánto imprimes y te asesoramos 💪" at={s(1.4)} />
    </PhoneMockup>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1420, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
    </div>
  </AbsoluteFill>
);

const T7 = startsAt(7, ["todavía", "escríbenos"]);
const CLOSE_S = (Math.ceil(((voice.seconds[7] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-comprar-alquilar",
  rate: RATE,
  listOf: 1,
  giftStep: 7,
  music: "music/warm.wav",
  Badge: () => null,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", left: 36, top: 100, pointerEvents: "none" }}>
        <EdayLogo width={120} />
      </div>
    ),
    highlight: CMYK.y,
    captionBox: "rgba(20,20,28,0.82)",
    base: INK,
  },
  cycle: ["cut", "whip", "zoom", "cut", "flash", "slide", "whip"],
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Gancho, MasBarato], M0, [1]) },
    { name: "Curiosidad", shots: shotsOf(1, [ComprarEsAhorrar, PeroOlvidan, NoUnico, Quedate], M1, [1]) },
    { name: "La compra", shots: shotsOf(2, [EsTuya, ParedCostos, Renovacion, Carro, CarroGastos], M2) },
    { name: "El alquiler", shots: shotsOf(3, [SinInversion, Cuota, Servicio, AppServicio], M3) },
    { name: "Síguenos", shots: shotsOf(4, [Siguenos, SerieCard], M4) },
    { name: "Comparación", shots: shotsOf(5, [QueEsMejor, Depende, ComprarLado, AlquilarLado], M5, [1]) },
    { name: "Revelación", shots: shotsOf(6, [SobreAbre, Frase, Mantenerla, NoSoloPrecio], M6) },
    {
      name: "Cierre",
      shots: [
        { C: Comercial, w: T7[1] / RATE },
        { C: Duda, w: (T7[2] - T7[1]) / RATE },
        { C: Whats, w: CLOSE_S - T7[2] / RATE },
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
  { at: 8, file: "golpe", vol: 0.6 },
  { at: wordFrame(0, "más"), file: "monedas", vol: 0.45 },
  { at: Base.starts[1] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(1, "pero"), file: "alerta", vol: 0.45 },
  { at: wordFrame(1, "no", T1[2]), file: "sello", vol: 0.55 },
  { at: wordFrame(1, "quédate"), file: "riser", vol: 0.3 },
  { at: wordFrame(2, "tuya"), file: "golpe", vol: 0.45 },
  { at: wordFrame(2, "tóner"), file: "papel", vol: 0.5 },
  { at: wordFrame(2, "repuestos"), file: "papel", vol: 0.5 },
  { at: wordFrame(2, "mantenimiento"), file: "llave", vol: 0.5 },
  { at: wordFrame(2, "reparaciones"), file: "papel", vol: 0.5 },
  { at: wordFrame(2, "cambiarla"), file: "zoom", vol: 0.4 },
  { at: wordFrame(2, "carro"), file: "camion", vol: 0.4 },
  { at: wordFrame(2, "gasolina"), file: "tap", vol: 0.6 },
  { at: wordFrame(2, "taller"), file: "llave", vol: 0.5 },
  { at: wordFrame(2, "llantas"), file: "tap", vol: 0.6 },
  { at: wordFrame(3, "grande"), file: "golpe", vol: 0.45 },
  { at: wordFrame(3, "cuota"), file: "monedas", vol: 0.4 },
  { at: wordFrame(3, "instalación"), file: "tap", vol: 0.6 },
  { at: wordFrame(3, "mantenimiento"), file: "tap", vol: 0.6 },
  { at: wordFrame(3, "soporte"), file: "tap", vol: 0.6 },
  { at: wordFrame(3, "tóner"), file: "tap", vol: 0.6 },
  { at: wordFrame(4, "síguenos"), file: "burbuja", vol: 0.6 },
  { at: Base.starts[5] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(5, "depende"), file: "golpe", vol: 0.5 },
  { at: wordFrame(5, "comprar"), file: "zoom", vol: 0.35 },
  { at: wordFrame(5, "alquilar"), file: "zoom", vol: 0.35 },
  { at: wordFrame(6, "nadie") - 4, file: "riser", vol: 0.35 },
  { at: wordFrame(6, "comprarla"), file: "sello", vol: 0.5 },
  { at: wordFrame(6, "funcionando"), file: "encendido", vol: 0.4 },
  { at: wordFrame(6, "mira"), file: "llave", vol: 0.4 },
  { at: wordFrame(7, "comprando"), file: "papel", vol: 0.5 },
  { at: wordFrame(7, "alquilando"), file: "papel", vol: 0.5 },
  { at: wordFrame(7, "todavía") + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(7, "escríbenos") + 2, file: "teclas", vol: 0.4 },
  { at: wordFrame(7, "escríbenos") + s(1.2), file: "whatsapp", vol: 0.6 },
];

export const EdayComprarAlquilar = {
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

export const MiniEdayComprarAlquilar: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: CMYK.c }} />
    <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: CMYK.m }} />
    <PaperCopier x={272} y={1150} h={520} tilt={-3} />
    <PaperCopier x={808} y={1150} h={520} tilt={3} />
    <div style={{ position: "absolute", left: 540, top: 1150, translate: "-50% -50%", width: 180, height: 180, borderRadius: 90, background: INK, border: "10px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...big(84) }}>VS</div>
    <Center top={230} style={big(160)}>¿COMPRAR</Center>
    <Center top={420} style={big(130, CMYK.y)}>O ALQUILAR?</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1560, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={260} />
    </div>
  </AbsoluteFill>
);
