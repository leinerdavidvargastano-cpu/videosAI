// EdayCopy Digital · "Encontrando tu máquina perfecta" #3: ¿Qué es mejor, Ricoh M 2701 o IM 2702? (2026-12-02).
// Two small A3 black-and-white copiers, alike but with different prices. Hooks: "¿Qué es mejor?" (open),
// "¿Cuál es la diferencia?" (middle), a list of 3 things NOT to do, and the next-video hook (buy or rent?).
// Real photos: Ricoh's official product photos (ricoh-ap.com) in public/maquinas/comparar-2701-2702, kept
// out of the public repo. Effects: VS split with slam badge, twin print race, price tags with coin rain,
// series title card, ticking checklist, real panel close-ups, scan race bars, wifi waves, 3D scenes with
// toys, depth scatter, phone mockup, cloud upload, red X stamps, balance scale, next-video card.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-2701-vs-2702.json";
import { Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ChatBubble, CommentBubble, DepthScatter, Label3D, PhoneMockup } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, INK, OFFICE, outline, OWNER, Text3D, Toner3D } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const BLUE = "#3F51B5"; // EdayCopy brand blue (logo)
const BLUE_D = "#1E2A6E";
const RED = "#E5412D";
const GREEN = "#1E9E5A";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const img = (f: string) => staticFile(`maquinas/comparar-2701-2702/${f}`);
const pop = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: back });

// ---------- Timing from the voice ----------
type VW = { w: string; start: number; end: number };
const WORDS = voice.words as VW[][];
const bare = (w: string) => w.replace(/[¿?¡!.,:;…]/g, "").toLowerCase();
// Start times (voice seconds) of each shot of step i, cutting on the given words in order.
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
// Frame (inside a shot that starts at voice second t0) where `word` starts, first match at or after t0.
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

// Shot start times per step (voice seconds).
const M0 = ["estas", "pero", "hoy"];
const M1 = ["las"];
const M2 = ["im", "im", "im"];
const M3 = ["para", "ahí"];
const M4 = ["para", "imprime", "y"];
const M5 = ["metas", "pongas", "compres"];
const T0 = startsAt(0, M0);
const T2 = startsAt(2, M2);
const T3 = startsAt(3, M3);
const T4 = startsAt(4, M4);
const T5 = startsAt(5, M5);

// ---------- Building blocks ----------
const Machine: React.FC<{ which: "m" | "im"; x: number; y: number; h: number; sweepAt?: number; dim?: number }> = ({ which, x, y, h, sweepAt, dim = 0 }) => {
  const f = useCurrentFrame();
  // Paper cut-out: AI cutout with a thick white paper border, a soft drop shadow and a slight tilt.
  const src = which === "m" ? "m2701-papel.png" : "im2702-papel.png";
  const ar = which === "m" ? 860 / 952 : 811 / 954;
  const tilt = which === "m" ? -2.5 : 2.5;
  const w = h * ar;
  const sw = sweepAt === undefined ? -1 : interpolate(f, [sweepAt, sweepAt + 22], [-0.4, 1.4], clamp);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, rotate: `${tilt + Math.sin(f / 18 + (which === "m" ? 0 : 2)) * 0.6}deg`, filter: `drop-shadow(0 ${h * 0.02}px ${h * 0.025}px rgba(0,0,0,0.35))${dim ? ` grayscale(${dim}) brightness(${1 - dim * 0.4})` : ""}` }}>
      <Img src={img(src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {sw > -0.4 ? (
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${img(src)})`, WebkitMaskSize: "100% 100%", background: `linear-gradient(105deg, rgba(255,255,255,0) ${(sw - 0.15) * 100}%, rgba(255,255,255,0.85) ${sw * 100}%, rgba(255,255,255,0) ${(sw + 0.15) * 100}%)` }} />
      ) : null}
    </div>
  );
};
const NameTag: React.FC<{ text: string; x: number; y: number; at?: number; color?: string; fg?: string; size?: number }> = ({ text, x, y, at: a = 0, color = "#FFFFFF", fg = INK, size = 54 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, a, 9)), background: color, border: `6px solid ${INK}`, borderRadius: 18, padding: "8px 22px", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};
const Counter: React.FC<{ to: number; at: number; dur?: number; size?: number; color?: string; top: number; left?: number; suffix?: string }> = ({ to, at: a, dur = 24, size = 200, color = "#FFFFFF", top, left, suffix = "" }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [a, a + dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const style: React.CSSProperties = { position: "absolute", top, ...big(size, color), ...(left === undefined ? { left: 0, right: 0, textAlign: "center" } : { left, translate: "-50% 0" }) };
  return <div style={style}>{v.toLocaleString("es-CO")}{suffix}</div>;
};
const XMark: React.FC<{ at: number; x?: number; y?: number; size?: number }> = ({ at: a, x = 540, y = 1000, size = 520 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 8], [0, 1], clamp);
  const half = size / 2;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={x - half} y1={y - half} x2={x - half + size * p} y2={y - half + size * p} stroke={RED} strokeWidth={40} strokeLinecap="round" />
      <line x1={x + half} y1={y - half} x2={x + half - size * p} y2={y - half + size * p} stroke={RED} strokeWidth={40} strokeLinecap="round" />
    </svg>
  );
};
const BRAND_BG = `radial-gradient(circle at 50% 40%, #31409A 0%, ${BLUE_D} 80%)`;

// ---------- 0. Hook: ¿Qué es mejor? ----------
const QueEsMejor: React.FC = () => {
  const f = useCurrentFrame();
  const vs = interpolate(f, [8, 14], [3, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: "#E9EDF6" }} />
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: "#DDE3F3" }} />
      <div style={{ position: "absolute", inset: 0, translate: `${interpolate(f, [0, 10], [-400, 0], { ...clamp, easing: back })}px 0`, width: 540 }}>
        <Machine which="m" x={272} y={980} h={540} />
      </div>
      <div style={{ position: "absolute", inset: 0, translate: `${interpolate(f, [0, 10], [400, 0], { ...clamp, easing: back })}px 0` }}>
        <Machine which="im" x={808} y={980} h={540} />
      </div>
      <NameTag text="M 2701" x={270} y={1350} at={4} />
      <NameTag text="IM 2702" x={810} y={1350} at={6} color={BLUE} fg="#FFFFFF" />
      <div style={{ position: "absolute", left: 540, top: 980, translate: "-50% -50%", scale: String(f >= 8 ? vs : 0), width: 190, height: 190, borderRadius: 95, background: RED, border: `10px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(90) }}>VS</div>
      <Text3D text="¿QUÉ ES MEJOR?" y={270} size={140} color="#FFFFFF" side={BLUE_D} at={0} enter="drop" />
    </AbsoluteFill>
  );
};
const SHEETS = Array.from({ length: 7 }, (_, k) => k);
const IgualRapido: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BRAND_BG }}>
      {[270, 810].map((cx) =>
        SHEETS.map((k) => {
          const t = ((f + k * 9) % 63) / 63;
          return <div key={`${cx}-${k}`} style={{ position: "absolute", left: cx - 80 + t * 40, top: 1080 - t * 650, width: 160, height: 210, background: "#FFFFFF", border: `4px solid ${INK}`, borderRadius: 6, rotate: `${(t - 0.5) * 30}deg`, opacity: t < 0.1 ? t * 10 : 1 - Math.max(0, t - 0.8) * 5 }} />;
        }),
      )}
      <Machine which="m" x={272} y={1260} h={520} />
      <Machine which="im" x={808} y={1260} h={520} />
      <Center top={230} style={big(72)}>imprimen igual de rápido</Center>
      <Counter to={27} at={at(0, "igual", T0[1]) - 6} top={380} left={270} size={150} color={CMYK.y} />
      <Counter to={27} at={at(0, "igual", T0[1]) - 6} top={380} left={810} size={150} color={CMYK.y} />
      <div style={{ position: "absolute", left: 540, top: 455, translate: "-50% 0", ...big(120) }}>=</div>
    </AbsoluteFill>
  );
};
const COINS = Array.from({ length: 16 }, (_, k) => k);
const CuestaMas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      {COINS.map((k) => {
        const y = interpolate(f, [k * 2, k * 2 + 30], [-200, 1700 - (k % 4) * 40], { ...clamp, easing: Easing.in(Easing.quad) });
        return <div key={k} style={{ position: "absolute", left: 640 + ((k * 97) % 360), top: y, fontSize: 90, rotate: `${k * 40}deg` }}>🪙</div>;
      })}
      <Machine which="m" x={272} y={1000} h={540} />
      <Machine which="im" x={808} y={1000} h={540} />
      <NameTag text="$" x={270} y={640} at={2} color="#FFFFFF" size={110} />
      <NameTag text="$$$" x={810} y={640} at={8} color={CMYK.y} size={110} />
      <Center top={230} style={big(110, INK)}>pero una cuesta más</Center>
    </AbsoluteFill>
  );
};
const Serie: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BRAND_BG }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 12)) }}>
        <EdayLogo width={360} />
      </div>
      <Text3D text="encontrando" y={720} size={120} color="#FFFFFF" side={BLUE_D} at={4} enter="flip" />
      <Text3D text="tu máquina" y={860} size={140} color="#FFFFFF" side={BLUE_D} at={8} enter="flip" />
      <Text3D text="PERFECTA" y={1010} size={190} color={CMYK.y} side="#4A3300" at={at(0, "perfecta", T0[3])} enter="drop" />
      <div style={{ position: "absolute", left: 540, top: 1330, translate: "-50% 0", scale: String(pop(f, 14, 10)), background: "#FFFFFF", borderRadius: 40, padding: "10px 36px", ...label(52, BLUE) }}>serie · capítulo 3</div>
    </AbsoluteFill>
  );
};

// ---------- 1. What they share ----------
const LoIgual: React.FC = () => (
  <AbsoluteFill style={{ background: "#E9EDF6" }}>
    <Machine which="m" x={300} y={1150} h={520} />
    <Machine which="im" x={780} y={1150} h={520} />
    <Text3D text="lo que tienen" y={260} size={120} color="#FFFFFF" side={BLUE_D} at={0} enter="swing" />
    <Text3D text="IGUAL =" y={410} size={170} color={CMYK.y} side="#4A3300" at={6} enter="drop" />
  </AbsoluteFill>
);
const IGUALES = [
  { t: "Ricoh · blanco y negro", w: "blanco", e: "⚫⚪" },
  { t: "27 páginas por minuto", w: "veintisiete", e: "⚡" },
  { t: "hasta doble carta (A3)", w: "doble", e: "📄" },
  { t: "600 hojas", w: "seiscientas", e: "📚" },
];
const Checklist: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(1, M1)[1];
  return (
    <AbsoluteFill style={{ background: BRAND_BG }}>
      <Center top={200} style={big(96)}>las dos tienen</Center>
      {IGUALES.map((x, k) => {
        const p = pop(f, at(1, x.w, t0) - 4, 10);
        return (
          <div key={x.t} style={{ position: "absolute", left: 90, right: 90, top: 400 + k * 230, height: 190, borderRadius: 30, background: "#FFFFFF", border: `7px solid ${INK}`, display: "flex", alignItems: "center", gap: 26, padding: "0 34px", scale: String(p), translate: `${(1 - p) * 200}px 0` }}>
            <div style={{ fontSize: 80 }}>{x.e}</div>
            <div style={{ ...label(58, INK), flex: 1 }}>{x.t}</div>
            <div style={{ width: 90, height: 90, borderRadius: 45, background: GREEN, display: "flex", alignItems: "center", justifyContent: "center", ...label(64) }}>✓</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- 2. ¿Cuál es la diferencia? ----------
const Diferencia: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...OWNER} mood="shock" anim="shrug" />
    </World>
    <CommentBubble text="¿y cuál es la diferencia? 🤔" user="papeleria_belen" y={420} at={1} width={760} />
  </AbsoluteFill>
);
const Pantallas: React.FC = () => {
  const f = useCurrentFrame();
  const mAt = at(2, "m", T2[1]);
  return (
    <AbsoluteFill style={{ background: "#10151F" }}>
      <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", scale: String(pop(f, 0, 12)), width: 900, height: 491, borderRadius: 30, overflow: "hidden", border: `8px solid ${BLUE}` }}>
        <Img src={img("im2702-panel.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <NameTag text="IM · táctil de 7 pulgadas" x={540} y={250} at={at(2, "siete", T2[1]) - 4} color={BLUE} fg="#FFFFFF" />
      <div style={{ position: "absolute", left: 540, top: 1130, translate: "-50% -50%", scale: String(pop(f, mAt, 12)), width: 960, height: 153, borderRadius: 20, overflow: "hidden", border: "8px solid #FFFFFF" }}>
        <Img src={img("m2701-panel.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <NameTag text="M · pantallita de 4 líneas" x={540} y={950} at={at(2, "cuatro", T2[1]) - 4} />
    </AbsoluteFill>
  );
};
const Escaneo: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[2];
  const a = at(2, "cincuenta", t0) - 4;
  const b = at(2, "dieciocho", t0) - 4;
  const bar = (start: number, to: number) => interpolate(f, [start, start + 30], [0, to / 50], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: BRAND_BG }}>
      <Center top={200} style={big(96)}>escaneo por minuto</Center>
      {[
        { n: "IM 2702", to: 50, s: a, c: CMYK.y },
        { n: "M 2701", to: 18, s: b, c: "#FFFFFF" },
      ].map((x, k) => (
        <div key={x.n}>
          <div style={{ position: "absolute", left: 90, top: 460 + k * 420, ...label(56) }}>{x.n}</div>
          <div style={{ position: "absolute", left: 90, top: 540 + k * 420, width: 900, height: 140, borderRadius: 24, background: "rgba(255,255,255,0.15)", border: "6px solid #FFFFFF", overflow: "hidden" }}>
            <div style={{ width: `${bar(x.s, x.to) * 100}%`, height: "100%", background: x.c }} />
          </div>
          <Counter to={x.to} at={x.s} dur={30} top={700 + k * 420} left={540} size={110} color={x.c} />
        </div>
      ))}
      <Center top={1330} style={{ ...big(80, "#7CFFB2"), scale: String(pop(f, b + 34, 10)) }}>casi 3 veces más rápido</Center>
    </AbsoluteFill>
  );
};
const Wifi: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#E9EDF6" }}>
      <Machine which="im" x={700} y={1180} h={720} />
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 12) % 36) / 36;
        return <div key={k} style={{ position: "absolute", left: 700, top: 700, width: 200 + t * 420, height: 200 + t * 420, translate: "-50% -50%", borderRadius: "50%", border: `12px solid ${BLUE}`, opacity: 1 - t, clipPath: "polygon(50% 50%, 0 0, 100% 0)" }} />;
      })}
      <div style={{ position: "absolute", left: 220, top: 1180, fontSize: 200, rotate: "-12deg" }}>📱</div>
      <Text3D text="wifi de fábrica" y={260} size={120} color="#FFFFFF" side={BLUE_D} at={2} enter="flip" />
      <NameTag text="en la M es opcional" x={540} y={1640} at={20} size={46} />
    </AbsoluteFill>
  );
};

// ---------- 3. Who is the M 2701 for ----------
const QuienM: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #DDE3F3 100%)" }}>
    <Machine which="m" x={540} y={1150} h={980} sweepAt={4} />
    <Text3D text="¿para quién es" y={220} size={110} color="#FFFFFF" side={BLUE_D} at={0} enter="swing" />
    <Text3D text="la M 2701?" y={350} size={150} color={CMYK.y} side="#4A3300" at={at(3, "m 2701", T3[0]) - 2} enter="drop" />
  </AbsoluteFill>
);
const Papeleria: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[1];
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.4, 1.7, 6.0]} look={[0, 1.0, 0]}>
        <Copier3D position={[0.7, 0, -0.3]} rotY={-0.35} scale={0.85} />
        <Toy position={[-1.1, 0, 0.6]} rotY={0.5} {...OFFICE} anim="work" mood="happy" />
        <Label3D text="papelería" position={[0.7, 2.0, -0.3]} bg={CMYK.y} scale={0.34} />
      </World>
      {[
        { t: "copia ✓", w: "copia", c: GREEN },
        { t: "imprime ✓", w: "imprime", c: GREEN },
        { t: "escanea poquito", w: "escanea", c: "#F2A900" },
      ].map((x, k) => (
        <NameTag key={x.t} text={x.t} x={540} y={250 + k * 120} at={at(3, x.w, t0) - 2} color={x.c} fg="#FFFFFF" size={60} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1290, textAlign: "center", opacity: pop(f, 0, 8), ...big(64, INK) }}>oficina pequeña</div>
    </AbsoluteFill>
  );
};
const Ahorras: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0E3B2A" }}>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", fontSize: 380, scale: String(pop(f, 0, 12) * (1 + Math.sin(f / 5) * 0.03)) }}>🐷</div>
      {COINS.slice(0, 8).map((k) => {
        const t = Math.min(1, Math.max(0, (f - k * 4) / 16));
        return <div key={k} style={{ position: "absolute", left: 500 + (k % 2 ? 30 : -30), top: 300 + t * 520, fontSize: 90, opacity: t >= 1 ? 0 : 1 }}>🪙</div>;
      })}
      <Text3D text="te ahorras" y={1330} size={130} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="la diferencia" y={1470} size={120} color="#7CFFB2" side="#063A20" at={6} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 4. Who is the IM 2702 for ----------
const QuienIM: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #C9D3F0 100%)" }}>
    <Machine which="im" x={540} y={1150} h={980} sweepAt={4} />
    <Text3D text="¿y la IM 2702?" y={260} size={140} color="#FFFFFF" side={BLUE_D} at={0} enter="flip" />
  </AbsoluteFill>
);
const EscaneaDiario: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BRAND_BG }}>
      <DepthScatter items={["📄", "📑", "🗂️", "📄"]} count={20} seed="dia" />
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", width: 420, height: 420, borderRadius: 40, background: "#FFFFFF", border: `10px solid ${INK}`, overflow: "hidden", scale: String(pop(f, 4, 12)) }}>
        <div style={{ height: 110, background: RED, ...label(64), display: "flex", alignItems: "center", justifyContent: "center" }}>TODOS</div>
        <div style={{ ...big(150, INK), textAlign: "center", marginTop: 50 }}>{Math.min(31, 1 + Math.floor(f / 2))}</div>
      </div>
      <Text3D text="escanea todos los días" y={260} size={100} color="#FFFFFF" side={BLUE_D} at={0} enter="swing" />
    </AbsoluteFill>
  );
};
const Celular: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #E9EDF6 0%, #C9D3F0 100%)" }}>
    <PhoneMockup x={540} y={900} scale={0.72} tilt={-6} header={<div>Imprimir</div>}>
      <ChatBubble text="📄 cotizacion.pdf" me at={4} />
      <ChatBubble text="🖨️ Enviado a IM 2702 ✓" at={s(0.9)} />
    </PhoneMockup>
    <Text3D text="desde el celular" y={200} size={110} color="#FFFFFF" side={BLUE_D} at={0} enter="flip" />
    <NameTag text="sin cables 📶" x={540} y={1650} at={12} color={CMYK.y} />
  </AbsoluteFill>
);
const Nube: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #7FB8F0 0%, #D9ECFF 100%)" }}>
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% -50%", fontSize: 420, scale: String(1 + Math.sin(f / 6) * 0.03) }}>☁️</div>
      {[0, 1, 2, 3, 4].map((k) => {
        const t = Math.min(1, Math.max(0, (f - 6 - k * 6) / 22));
        return <div key={k} style={{ position: "absolute", left: 380 + k * 80, top: 1300 - t * 720, fontSize: 110, opacity: t >= 1 ? 0 : 1, scale: String(1 - t * 0.5) }}>📄</div>;
      })}
      <Machine which="im" x={540} y={1450} h={520} />
      <Text3D text="directo a la nube" y={160} size={110} color="#FFFFFF" side={BLUE_D} at={at(4, "nube", T4[3]) - 8} enter="drop" />
    </AbsoluteFill>
  );
};

// ---------- 5. Three things NOT to do ----------
const TresCosas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: f % 12 < 6 && f < 24 ? "#B3261E" : "#1A0B0B" }}>
      <World env="noche" cam={[0, 1.4, 4.0]} look={[0, 1.2, 0]} ambient={1.2}>
        <Toy {...OFFICE} mood="shock" anim="shake" />
      </World>
      <Text3D text="3 COSAS" y={230} size={170} color="#FFFFFF" side="#4A0A06" at={at(5, "tres") - 2} enter="drop" />
      <Text3D text="que NO debes hacer" y={420} size={100} color="#FF8A7A" side="#4A0A06" at={at(5, "no") - 2} enter="swing" />
    </AbsoluteFill>
  );
};
const NoCartulina: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T5[1];
  const ok = at(5, "va", t0);
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <Center top={180} style={big(100, RED)}>1 · ❌ por la bandeja</Center>
      {/* main tray with a thick card being rejected */}
      <div style={{ position: "absolute", left: 140, top: 560, width: 800, height: 220, borderRadius: 20, background: "#E9EDF2", border: `7px solid ${INK}`, ...label(54, INK), display: "flex", alignItems: "center", justifyContent: "center" }}>bandeja</div>
      <div style={{ position: "absolute", left: 300, top: 470 + interpolate(f, [0, 12], [-200, 0], clamp), width: 480, height: 60, background: "#F5D7A1", border: `6px solid ${INK}`, borderRadius: 6 }} />
      <XMark at={6} x={540} y={640} size={300} />
      {/* bypass */}
      <div style={{ position: "absolute", left: 140, right: 140, top: 1020, opacity: pop(f, ok, 10), scale: String(pop(f, ok, 10)) }}>
        <div style={{ height: 200, borderRadius: 20, background: GREEN, border: `7px solid ${INK}`, ...label(58), display: "flex", alignItems: "center", justifyContent: "center" }}>✓ bandeja de al lado (bypass)</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1270, textAlign: "center", ...big(110, INK), opacity: pop(f, at(5, "doscientos", t0) - 4, 8) }}>máx. 216 g</div>
    </AbsoluteFill>
  );
};
const NoToner: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0, 1.3, 4.6]} look={[0, 1.0, 0]}>
        <Toner3D position={[0, 1.1, 0]} rotation={[0.3, f * 0.03, 0.2]} scale={1.3} band="#8A8F99" />
      </World>
      <NameTag text="genérico barato $" x={540} y={1250} at={4} color={CMYK.y} size={60} />
      <XMark at={at(5, "barato", T5[2]) - 2} x={540} y={980} size={520} />
      <Center top={200} style={big(100, RED)}>2 · ❌ tóner barato</Center>
    </AbsoluteFill>
  );
};
const NoMasCara: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T5[3];
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <Machine which="im" x={540} y={1080} h={820} dim={interpolate(f, [at(5, "aprovechar", t0) - 6, at(5, "aprovechar", t0) + 6], [0, 0.8], clamp)} />
      <NameTag text="$$$" x={780} y={620} at={2} color={CMYK.y} size={100} />
      <Center top={180} style={big(96, RED)}>3 · ❌ la más cara</Center>
      <Center top={300} style={big(80, INK)}>si no la vas a aprovechar</Center>
      <XMark at={at(5, "aprovechar", t0)} x={540} y={1080} size={600} />
    </AbsoluteFill>
  );
};

// ---------- 6. Lesson + close + next video ----------
const Balanza: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [10, 40], [-10, 0], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <AbsoluteFill style={{ background: BRAND_BG }}>
      <div style={{ position: "absolute", left: 540, top: 1300, translate: "-50% 0", width: 30, height: 420, background: "#C9A227", borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 140, top: 1300, width: 800, height: 24, background: "#C9A227", borderRadius: 12, rotate: `${tilt}deg`, transformOrigin: "50% 50%" }}>
        <div style={{ position: "absolute", left: -40, top: -330, width: 300 }}>
          <Img src={img("m2701-papel.png")} style={{ width: 260, rotate: "-3deg", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.35))" }} />
        </div>
        <div style={{ position: "absolute", right: -40, top: -330, width: 300 }}>
          <Img src={img("im2702-papel.png")} style={{ width: 250, rotate: "3deg", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.35))" }} />
        </div>
      </div>
      <Text3D text="la perfecta" y={230} size={130} color="#FFFFFF" side={BLUE_D} at={0} enter="flip" />
      <Text3D text="NO es la más cara" y={380} size={110} color={CMYK.y} side="#4A3300" at={at(6, "no") - 2} enter="drop" />
      <Center top={560} style={{ ...big(70), opacity: pop(f, at(6, "es", 2.4), 8) }}>es la que tu negocio necesita</Center>
    </AbsoluteFill>
  );
};
const Whats: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={260} />
    </div>
    <PhoneMockup x={540} y={930} scale={0.66} tilt={-6} header={<><div style={{ width: 70, height: 70, borderRadius: 35, background: "#FFFFFF" }} /><div>EdayCopy Digital</div></>}>
      <ChatBubble text="Hola, ¿cuál me sirve: la M 2701 o la IM 2702? 🤔" me at={4} typing />
      <ChatBubble text="Cuéntanos qué imprimes y cuánto escaneas, y te ayudamos 💪" at={s(1.4)} />
    </PhoneMockup>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1420, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
    </div>
  </AbsoluteFill>
);
const Proximo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BRAND_BG }}>
      <Center top={220} style={{ ...label(60, "#BFD0FF"), letterSpacing: 4 }}>PRÓXIMO VIDEO</Center>
      <Text3D text="¿comprar" y={420} size={170} color="#FFFFFF" side={BLUE_D} at={2} enter="swing" />
      <Text3D text="o alquilar?" y={600} size={170} color={CMYK.y} side="#4A3300" at={8} enter="drop" />
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% 0", scale: String(pop(f, 16, 10)), background: RED, borderRadius: 30, padding: "18px 50px", ...label(70), boxShadow: "0 12px 0 #7A1A10" }}>➕ Síguenos</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, display: "flex", justifyContent: "center", scale: String(pop(f, 20, 10)) }}>
        <EdayLogo width={300} />
      </div>
    </AbsoluteFill>
  );
};

const T6 = startsAt(6, ["en", "y"]);
const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-2701-vs-2702",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  music: "music/warm.wav",
  Badge: () => null,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", left: 36, top: 100, pointerEvents: "none" }}>
        <EdayLogo width={120} />
      </div>
    ),
    highlight: CMYK.y,
    captionBox: "rgba(20,24,60,0.82)",
    base: INK,
  },
  cycle: ["cut", "whip", "zoom", "cut", "flash", "slide", "whip"],
  steps: [
    { name: "¿Qué es mejor?", shots: shotsOf(0, [QueEsMejor, IgualRapido, CuestaMas, Serie], M0) },
    { name: "Lo igual", shots: shotsOf(1, [LoIgual, Checklist], M1) },
    { name: "La diferencia", shots: shotsOf(2, [Diferencia, Pantallas, Escaneo, Wifi], M2) },
    { name: "M 2701", shots: shotsOf(3, [QuienM, Papeleria, Ahorras], M3) },
    { name: "IM 2702", shots: shotsOf(4, [QuienIM, EscaneaDiario, Celular, Nube], M4) },
    { name: "Tres cosas que NO", shots: shotsOf(5, [TresCosas, NoCartulina, NoToner, NoMasCara], M5, [1, 2, 3]) },
    {
      name: "Cierre",
      shots: [
        { C: Balanza, w: T6[1] / RATE },
        { C: Whats, w: (T6[2] - T6[1]) / RATE },
        { C: Proximo, w: CLOSE_S - T6[2] / RATE },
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
  { at: 10, file: "golpe", vol: 0.6 },
  { at: wordFrame(0, "estas"), file: "papel", vol: 0.45 },
  { at: wordFrame(0, "pero"), file: "monedas", vol: 0.5 },
  { at: wordFrame(0, "hoy"), file: "riser", vol: 0.35 },
  { at: wordFrame(0, "perfecta"), file: "golpe", vol: 0.5 },
  { at: wordFrame(1, "blanco"), file: "tap", vol: 0.6 },
  { at: wordFrame(1, "veintisiete"), file: "tap", vol: 0.6 },
  { at: wordFrame(1, "doble"), file: "tap", vol: 0.6 },
  { at: wordFrame(1, "seiscientas"), file: "tap", vol: 0.6 },
  { at: Base.starts[2] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(2, "im"), file: "tap", vol: 0.7 },
  { at: wordFrame(2, "cincuenta"), file: "escaner", vol: 0.3, dur: 40 },
  { at: wordFrame(2, "dieciocho"), file: "escaner", vol: 0.25, dur: 30 },
  { at: wordFrame(2, "wifi"), file: "whatsapp", vol: 0.3 },
  { at: wordFrame(3, "para"), file: "encendido", vol: 0.4 },
  { at: wordFrame(3, "ahí"), file: "monedas", vol: 0.5 },
  { at: wordFrame(4, "para"), file: "escaner", vol: 0.25, dur: 40 },
  { at: wordFrame(4, "imprime"), file: "whatsapp", vol: 0.35 },
  { at: wordFrame(4, "nube"), file: "zoom", vol: 0.45 },
  { at: Base.starts[5] + 1, file: "alerta", vol: 0.5 },
  { at: wordFrame(5, "metas") + 6, file: "golpe", vol: 0.5 },
  { at: wordFrame(5, "barato"), file: "alerta", vol: 0.45 },
  { at: wordFrame(5, "aprovechar"), file: "golpe", vol: 0.5 },
  { at: wordFrame(6, "necesita"), file: "sello", vol: 0.45 },
  { at: wordFrame(6, "escríbenos") + 2, file: "teclas", vol: 0.4 },
  { at: wordFrame(6, "escríbenos") + s(1.2), file: "whatsapp", vol: 0.6 },
  { at: wordFrame(6, "síguenos"), file: "burbuja", vol: 0.6 },
];

export const EdayComparar2701 = {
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

export const MiniEdayComparar2701: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: "#E9EDF6" }} />
    <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: "#C9D3F0" }} />
    <Machine which="m" x={272} y={1150} h={540} />
    <Machine which="im" x={808} y={1150} h={540} />
    <NameTag text="M 2701" x={270} y={1520} color="#FFFFFF" />
    <NameTag text="IM 2702" x={810} y={1520} color={BLUE} fg="#FFFFFF" />
    <div style={{ position: "absolute", left: 540, top: 1150, translate: "-50% -50%", width: 190, height: 190, borderRadius: 95, background: RED, border: `10px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(90) }}>VS</div>
    <Center top={190} style={big(150, BLUE_D)}>¿QUÉ ES</Center>
    <Center top={350} style={big(170, CMYK.y)}>MEJOR?</Center>
    <Center top={560} style={big(64, INK)}>encontrando tu máquina perfecta</Center>
    <div style={{ position: "absolute", left: 40, top: 1700 }}>
      <EdayLogo width={200} />
    </div>
  </AbsoluteFill>
);
