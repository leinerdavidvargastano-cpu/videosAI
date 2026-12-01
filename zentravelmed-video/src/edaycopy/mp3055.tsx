// EdayCopy Digital · Serie de máquinas #1: Ricoh MP 3055 (2026-12-01).
// Flipped: the shocking contrast first (scans 180 sides/min, prints 30), then a chain of questions.
// Real photos: Ricoh's official product photos in public/maquinas/mp3055 (kept out of the public repo).
// Effects: real-photo product reveal with light sweep, sticky labels, Ken Burns on real photos, tap
// ripple on the real touch panel, counters that climb, paper-weight slider, size morph, gauge to the
// red line, comment bubbles, depth scatter, phone mockup, three-machine lesson line-up.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-mp3055.json";
import { Sparks, Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ChatBubble, CommentBubble, DepthScatter, Label3D, PhoneMockup } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, INK, OFFICE, outline, OWNER, TECH, Text3D } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const img = (f: string) => staticFile(`maquinas/mp3055/${f}`);
const pop = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: back });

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
// Frame inside a shot where a word of that step starts (shots begin at the step's first word).
const wordIn = (i: number, word: string, shotStartWord?: string) => {
  const ws = WORDS[i];
  const t0 = shotStartWord ? ws.find((x) => bare(x.w) === shotStartWord.toLowerCase())?.start ?? 0 : 0;
  const w = ws.find((x) => x.start >= t0 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? 0) - t0) / RATE) * 30));
};

// The real machine, cut out of its white background, with an optional light sweep.
const RealMachine: React.FC<{ x?: number; y?: number; h?: number; sweepAt?: number; tilt?: number; shadow?: boolean }> = ({ x = 540, y = 1000, h = 1000, sweepAt, tilt = 0, shadow = true }) => {
  const f = useCurrentFrame();
  const w = (h * 328) / 528;
  const sw = sweepAt === undefined ? -1 : interpolate(f, [sweepAt, sweepAt + 24], [-0.4, 1.4], clamp);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, rotate: `${tilt}deg` }}>
      {shadow ? <div style={{ position: "absolute", left: "-10%", right: "-10%", bottom: -h * 0.03, height: h * 0.08, borderRadius: "50%", background: "radial-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0) 70%)" }} /> : null}
      <Img src={img("recorte.png")} style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }} />
      {sw > -0.4 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            WebkitMaskImage: `url(${img("recorte.png")})`,
            WebkitMaskSize: "100% 100%",
            background: `linear-gradient(105deg, rgba(255,255,255,0) ${(sw - 0.15) * 100}%, rgba(255,255,255,0.85) ${sw * 100}%, rgba(255,255,255,0) ${(sw + 0.15) * 100}%)`,
          }}
        />
      ) : null}
    </div>
  );
};
// A real photo as a tilted card over a blurred copy of itself, with a slow push-in.
const PhotoCard: React.FC<{ src: string; y?: number; size?: number }> = ({ src, y = 980, size = 920 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "#111" }}>
      <Img src={img(src)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.55)", scale: "1.2" }} />
      <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", width: size, height: size, borderRadius: 36, overflow: "hidden", border: "10px solid #FFFFFF", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", scale: String(0.6 + 0.4 * p), rotate: `${interpolate(f, [0, 90], [-5, 1], clamp)}deg` }}>
        <Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(f, [0, 120], [1.0, 1.15], clamp)) }} />
      </div>
    </AbsoluteFill>
  );
};
// Sticky label with a leader line pointing at a spot.
const Callout: React.FC<{ text: string; x: number; y: number; tx: number; ty: number; at: number; color?: string }> = ({ text, x, y, tx, ty, at, color = CMYK.y }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 9);
  const line = interpolate(f, [at, at + 8], [0, 1], clamp);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={tx} y1={ty} x2={tx + (x - tx) * line} y2={ty + (y - ty) * line} stroke={color} strokeWidth={6} />
        <circle cx={tx} cy={ty} r={14 * p} fill={color} stroke={INK} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p), background: color, color: INK, ...label(46, INK), padding: "10px 22px", borderRadius: 16, border: `5px solid ${INK}`, whiteSpace: "nowrap" }}>{text}</div>
    </>
  );
};
const Counter: React.FC<{ from: number; to: number; at: number; dur?: number; size?: number; color?: string; top: number }> = ({ from, to, at, dur = 24, size = 260, color = "#FFFFFF", top }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + dur], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const kick = interpolate(f, [at + dur, at + dur + 4, at + dur + 10], [1, 1.12, 1], clamp);
  return <Center top={top} style={{ ...big(size, color), scale: String(kick) }}>{v.toLocaleString("es-CO")}</Center>;
};

// ---------- 0. Explosion: 180 vs 30 ----------
const SHEETS = Array.from({ length: 14 }, (_, k) => k);
const Escanea180: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, #1B5FAF 0%, #0A1F44 75%)" }}>
      {SHEETS.map((k) => {
        const t = ((f * 2.2 + k * 9) % 120) / 120;
        return <div key={k} style={{ position: "absolute", left: 380 + Math.sin(k * 2.1) * 60, top: 1240 - t * 1300, width: 170, height: 220, background: "#FFFFFF", border: `4px solid ${INK}`, rotate: `${Math.sin(k + t * 6) * 40}deg`, opacity: t < 0.08 ? t / 0.08 : 1 - Math.max(0, t - 0.75) * 4, borderRadius: 6 }} />;
      })}
      <RealMachine x={540} y={1320} h={900} sweepAt={2} />
      <Counter from={0} to={180} at={wordIn(0, "ciento")} dur={20} top={260} size={300} color={CMYK.y} />
      <Center top={570} style={big(84)}>caras por minuto</Center>
      <Center top={680} style={label(52, "#BFE0FF")}>escaneando 🔍</Center>
    </AbsoluteFill>
  );
};
const Imprime30: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.5, 1.6, 5.4]} look={[0, 1.0, 0]}>
        <Copier3D position={[0.4, 0, -0.2]} rotY={-0.3} paper={interpolate(f, [0, 60], [0, 0.6], clamp)} />
        <Toy position={[-1.2, 0, 0.7]} rotY={0.5} {...OFFICE} anim="shrug" mood="shock" />
      </World>
      <Center top={250} style={label(60, INK)}>pero imprime solo</Center>
      <Text3D text="30" y={340} size={300} color="#FF5A4A" side="#4A0A06" at={wordIn(0, "treinta", "pero")} enter="drop" depth={20} />
    </AbsoluteFill>
  );
};
const NoEsError: React.FC = () => {
  const f = useCurrentFrame();
  const st = interpolate(f, [6, 12], [2.2, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <RealMachine x={540} y={1150} h={980} />
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% -50%", rotate: "-10deg", scale: String(st), opacity: f >= 6 ? 1 : 0, border: "12px solid #1E9E5A", color: "#1E9E5A", borderRadius: 24, padding: "10px 40px", ...label(110, "#1E9E5A"), textAlign: "center" }}>
        NO ES
        <br />
        UN ERROR
      </div>
    </AbsoluteFill>
  );
};

// ---------- 1. What it is for ----------
const ParaQue: React.FC = () => (
  <AbsoluteFill>
    <World env="lila" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...OWNER} mood="shock" anim="shrug" />
    </World>
    <CommentBubble text="¿entonces para qué es? 🤔" user="oficina_medellin" y={420} at={1} width={760} />
  </AbsoluteFill>
);
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 120], [1.08, 1.0], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #EEF2F7 0%, #C9D3E0 100%)" }}>
      <div style={{ position: "absolute", inset: 0, scale: String(z) }}>
        <RealMachine x={540} y={1180} h={1100} sweepAt={6} />
      </div>
      <Center top={170} style={{ ...label(54, "#E5412D"), letterSpacing: 6 }}>RICOH</Center>
      <Text3D text="MP 3055" y={230} size={170} color="#FFFFFF" side="#1B2A44" at={2} enter="flip" />
      <Callout text="para la oficina 🏢" x={760} y={560} tx={600} ty={760} at={wordIn(1, "oficina", "la")} />
    </AbsoluteFill>
  );
};
const FUNCS = [
  { t: "IMPRIME", e: "🖨️", w: "imprime", bg: "#1A1A1A", tag: "B/N" },
  { t: "COPIA", e: "📄", w: "copia", bg: "#1A1A1A", tag: "B/N" },
  { t: "ESCANEA", e: "🔍", w: "escanea", bg: "linear-gradient(90deg, #E5412D, #F2A900, #1E9E5A, #1B6FD1, #8E44AD)", tag: "A COLOR" },
];
const Funciones: React.FC = () => {
  const f = useCurrentFrame();
  const colorAt = wordIn(1, "color", "imprime");
  const tonerAt = wordIn(1, "escáner", "imprime");
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      {FUNCS.map((x, k) => {
        const p = pop(f, wordIn(1, x.w, "imprime"), 10);
        const tp = pop(f, k < 2 ? wordIn(1, "blanco", "imprime") : colorAt, 9);
        return (
          <div key={x.t} style={{ position: "absolute", left: 540, top: 380 + k * 300, translate: "-50% -50%", scale: String(p), rotate: `${(1 - p) * (k % 2 ? 20 : -20)}deg`, width: 800, height: 230, borderRadius: 36, background: x.bg, border: `8px solid ${INK}`, boxShadow: `0 16px 0 ${INK}`, display: "flex", alignItems: "center", gap: 34, padding: "0 44px" }}>
            <div style={{ fontSize: 120, filter: k < 2 ? "grayscale(1)" : "none" }}>{x.e}</div>
            <div style={label(100)}>{x.t}</div>
            <div style={{ position: "absolute", right: -30, top: -40, scale: String(tp), rotate: "8deg", background: k < 2 ? "#FFFFFF" : CMYK.y, border: `6px solid ${INK}`, borderRadius: 16, padding: "6px 18px", ...label(48, INK) }}>{x.tag}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1170, display: "flex", justifyContent: "center", scale: String(pop(f, tonerAt, 10)) }}>
        <div style={{ background: "#1E9E5A", border: `6px solid ${INK}`, borderRadius: 22, padding: "14px 30px", ...label(56) }}>el escáner no gasta tóner ✓</div>
      </div>
    </AbsoluteFill>
  );
};
const Superpoder: React.FC = () => {
  const f = useCurrentFrame();
  const suck = interpolate(f, [wordIn(1, "pasar", "superpoder"), wordIn(1, "pasar", "superpoder") + 50], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, #3B1F7A 0%, #120A2A 80%)" }}>
      <DepthScatter items={["📄", "📄", "📑", "🗂️"]} count={18} seed="pp" />
      {Array.from({ length: 10 }, (_, k) => {
        const t = Math.max(0, Math.min(1, suck * 1.6 - k * 0.06));
        const a = k * 0.63;
        return <div key={k} style={{ position: "absolute", left: 540 + Math.cos(a) * 420 * (1 - t), top: 1100 + Math.sin(a) * 380 * (1 - t), translate: "-50% -50%", fontSize: 110, scale: String(1 - t * 0.9), opacity: t >= 1 ? 0 : 1 }}>📄</div>;
      })}
      <div style={{ position: "absolute", left: 540, top: 1100, translate: "-50% -50%", fontSize: 280, scale: String(1 + Math.sin(f / 4) * 0.03 + suck * 0.1) }}>💻</div>
      <Text3D text="superpoder" y={260} size={140} color={CMYK.y} side="#4A3300" at={0} enter="spin" />
      <Center top={460} style={big(70)}>papel ➜ computador</Center>
    </AbsoluteFill>
  );
};

// ---------- 2. What it has ----------
const QueMas: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="oficina-sq.jpg" />
    <Text3D text="¿qué más trae?" y={360} size={130} color="#FFFFFF" at={0} enter="swing" />
  </AbsoluteFill>
);
const Pantalla: React.FC = () => {
  const f = useCurrentFrame();
  const tap = wordIn(2, "tableta", "una");
  const r = interpolate(f, [tap, tap + 18], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0F1B33 0%, #06101F 100%)" }}>
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", width: 940, height: 940, borderRadius: 40, overflow: "hidden", border: "10px solid #FFFFFF", rotate: `${interpolate(f, [0, 60], [-6, 0], clamp)}deg`, boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}>
        <Img src={img("panel.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(f, [0, 120], [1.05, 1.2], clamp)) }} />
        {r > 0 && r < 1 ? <div style={{ position: "absolute", left: 470, top: 420, width: 260 * r, height: 260 * r, translate: "-50% -50%", borderRadius: "50%", border: `10px solid rgba(255,212,0,${1 - r})` }} /> : null}
        {f >= tap - 6 ? <div style={{ position: "absolute", left: 440 + interpolate(f, [tap - 6, tap], [120, 30], clamp), top: 400 + interpolate(f, [tap - 6, tap], [160, 20], clamp), fontSize: 150 }}>👆</div> : null}
      </div>
      <Center top={180} style={big(110, CMYK.y)}>pantalla táctil</Center>
      <Callout text="10,1 pulgadas" x={540} y={330} tx={540} ty={560} at={wordIn(2, "diez", "una")} />
    </AbsoluteFill>
  );
};
const Celular: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="movil-sq.jpg" />
    <Text3D text="desde el celular" y={260} size={110} color="#FFFFFF" at={2} enter="flip" />
  </AbsoluteFill>
);
const Bandejas: React.FC<{ to: number; trays: number; extra?: boolean }> = ({ to, trays, extra }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: extra ? "#0E3B2A" : "#16213A" }}>
      <Counter from={extra ? 1200 : 0} to={to} at={2} dur={26} top={240} size={250} color={extra ? "#7CFFB2" : CMYK.y} />
      <Center top={520} style={big(80)}>hojas</Center>
      {Array.from({ length: trays }, (_, k) => {
        const p = pop(f, 4 + k * 5, 9);
        const isNew = extra && k >= 2;
        return (
          <div key={k} style={{ position: "absolute", left: 540, top: 720 + k * 125, translate: "-50% 0", width: 720, height: 105, scale: `${p} 1`, background: isNew ? "#1E9E5A" : "#E9EDF2", border: `6px solid ${INK}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", ...label(54, isNew ? "#FFFFFF" : INK) }}>
            {k < 2 ? "bandeja · 550" : isNew ? "bandeja extra +" : ""}
          </div>
        );
      })}
      {!extra ? <div style={{ position: "absolute", left: 540, top: 980, translate: "-50% 0", ...label(46, "#BFD0E8") }}>+ 100 por el lado (bypass)</div> : null}
    </AbsoluteFill>
  );
};
const Hojas1200: React.FC = () => <Bandejas to={1200} trays={2} />;
const Hojas4700: React.FC = () => <Bandejas to={4700} trays={5} extra />;

// ---------- 3. Paper ----------
const QuePapel: React.FC = () => (
  <AbsoluteFill>
    <World env="menta" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...TECH} anim="point" />
    </World>
    <CommentBubble text="¿y qué papel aguanta? 📄" user="papeleria_centro" y={420} at={1} width={720} />
  </AbsoluteFill>
);
const Grosor: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [wordIn(3, "hasta", "desde"), wordIn(3, "gramos", "desde") + 6], [60, 300], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const p = (g - 60) / 240;
  const thick = 6 + p * 60;
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <Center top={200} style={big(100, INK)}>{p < 0.5 ? "hoja delgada" : "cartulina"}</Center>
      <div style={{ position: "absolute", left: 140, right: 140, top: 560, height: thick, background: p < 0.5 ? "#FFFFFF" : "#F5D7A1", border: `5px solid ${INK}`, borderRadius: 6, rotate: `${-8 + p * 8}deg`, boxShadow: "0 20px 30px rgba(0,0,0,0.25)" }} />
      <div style={{ position: "absolute", left: 140, right: 140, top: 880, height: 40, borderRadius: 20, background: "#DDD4C2", border: `5px solid ${INK}` }}>
        <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 20, background: "linear-gradient(90deg, #1E9E5A, #F2A900, #E5412D)" }} />
        <div style={{ position: "absolute", left: `${p * 100}%`, top: -40, translate: "-50% 0", width: 110, height: 110, borderRadius: 55, background: "#FFFFFF", border: `6px solid ${INK}` }} />
      </div>
      <Center top={1010} style={{ ...big(220, INK) }}>
        {Math.round(g)}
        <span style={{ fontSize: 90 }}> g</span>
      </Center>
    </AbsoluteFill>
  );
};
const Tamanos: React.FC = () => {
  const f = useCurrentFrame();
  const at = wordIn(3, "doble", "media");
  const p = interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "#1B6FD1" }}>
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", width: 300 + 300 * p, height: 390 + 390 * p, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", ...label(70 + 30 * p, INK), textAlign: "center" }}>
        {p < 0.5 ? "media carta" : "doble carta"}
      </div>
      <Center top={240} style={big(96)}>de media carta</Center>
      <Center top={360} style={{ ...big(96, CMYK.y), opacity: p }}>a doble carta</Center>
    </AbsoluteFill>
  );
};

// ---------- 4. What it is NOT for ----------
const PeroOjo: React.FC = () => {
  const f = useCurrentFrame();
  const flash = f % 10 < 5 && f < 30;
  return (
    <AbsoluteFill style={{ background: flash ? "#B3261E" : "#1A0B0B" }}>
      <World env="noche" cam={[0, 1.4, 4.0]} look={[0, 1.2, 0]} ambient={1.2}>
        <Toy {...OFFICE} mood="shock" anim="shake" />
      </World>
      <Text3D text="PERO OJO 👀" y={300} size={150} color="#FFFFFF" side="#4A0A06" at={0} enter="drop" />
    </AbsoluteFill>
  );
};
const Libros: React.FC = () => {
  const f = useCurrentFrame();
  const xAt = wordIn(4, "libros", "no") + 4;
  const xp = interpolate(f, [xAt, xAt + 10], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <World env="calle" cam={[0.3, 1.7, 5.4]} look={[0, 1.0, 0]}>
        <Copier3D position={[0, 0, 0]} alert shake={1} paper={1} />
        <Sparks origin={[0, 1.4, 0]} start={xAt} count={20} color="#FF5A4A" seed="lb" speed={0.06} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 1200, translate: "-50% -50%", fontSize: 200 }}>📚📚📚</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={240} y1={1060} x2={240 + 600 * xp} y2={1060 + 280 * xp} stroke="#E5412D" strokeWidth={34} strokeLinecap="round" />
        <line x1={840} y1={1060} x2={840 - 600 * xp} y2={1060 + 280 * xp} stroke="#E5412D" strokeWidth={34} strokeLinecap="round" />
      </svg>
      <Center top={230} style={big(96)}>libros todo el día</Center>
    </AbsoluteFill>
  );
};
const Medidor: React.FC = () => {
  const f = useCurrentFrame();
  const at = wordIn(4, "veinte", "su");
  const p = interpolate(f, [at - 6, at + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const ang = -120 + p * 240;
  return (
    <AbsoluteFill style={{ background: "#10151F" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, translate: "0 -170px" }}>
        <path d="M 190 1150 A 350 350 0 1 1 890 1150" fill="none" stroke="#2A3346" strokeWidth={70} />
        <path d="M 190 1150 A 350 350 0 0 1 540 800" fill="none" stroke="#1E9E5A" strokeWidth={70} />
        <path d="M 540 800 A 350 350 0 0 1 790 900" fill="none" stroke="#F2A900" strokeWidth={70} />
        <path d="M 790 900 A 350 350 0 0 1 890 1150" fill="none" stroke="#E5412D" strokeWidth={70} />
        <g transform={`rotate(${ang} 540 1150)`}>
          <line x1={540} y1={1150} x2={540} y2={850} stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" />
        </g>
        <circle cx={540} cy={1150} r={40} fill="#FFFFFF" />
      </svg>
      <Center top={220} style={big(80)}>su máximo</Center>
      <Counter from={0} to={20000} at={at} dur={24} top={1060} size={190} color={CMYK.y} />
      <Center top={1260} style={big(70)}>páginas al mes</Center>
    </AbsoluteFill>
  );
};
const OtraMaquina: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 1.8, 6.4]} look={[0, 1.2, 0]}>
        <Toy position={[-1.4, 0, 0.8]} rotY={0.6} {...TECH} anim="point" />
        <Copier3D position={[0.9, 0, -0.4]} rotY={-0.3} scale={1.45} body="#2C3440" />
        <Label3D text="¿?" position={[0.9, 2.7, -0.4]} bg={CMYK.y} color={INK} scale={0.5} />
      </World>
      <Text3D text="otra máquina" y={260} size={130} color="#FFFFFF" at={wordIn(4, "otra", "si")} enter="swing" />
      <Center top={1640} style={{ ...label(48), opacity: interpolate(f, [20, 30], [0, 1], clamp) }}>👉 la vemos en el próximo video</Center>
    </AbsoluteFill>
  );
};

// ---------- 5. Lesson + close ----------
const UnaTarea: React.FC = () => (
  <AbsoluteFill>
    <World env="atardecer" cam={[0, 2.6, 11.5]} look={[0, 1.3, 0]}>
      <Copier3D position={[-1.7, 0, 0.4]} rotY={0.25} scale={0.8} />
      <Copier3D position={[0, 0, -0.6]} scale={1.0} body="#3B6FB6" />
      <Copier3D position={[1.8, 0, 0.2]} rotY={-0.25} scale={1.25} body="#2C3440" />
      <Label3D text="oficina" position={[-1.7, 2.1, 0.4]} bg="#FFFFFF" scale={0.3} />
      <Label3D text="color" position={[0, 2.5, -0.6]} bg="#FFFFFF" scale={0.3} />
      <Label3D text="producción" position={[1.8, 3.0, 0.2]} bg="#FFFFFF" scale={0.3} />
    </World>
    <Text3D text="cada máquina," y={200} size={110} color="#FFFFFF" at={0} enter="flip" />
    <Text3D text="una tarea" y={330} size={140} color={CMYK.y} side="#4A3300" at={wordIn(5, "diseñada")} enter="drop" />
  </AbsoluteFill>
);
const Escoger: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #E3E9F1 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 10)) }}>
        <EdayLogo width={420} />
      </div>
      <RealMachine x={330} y={1180} h={820} />
      {["alquiler", "venta", "mantenimiento"].map((t, k) => (
        <div key={t} style={{ position: "absolute", left: 640, top: 900 + k * 170, scale: String(pop(f, wordIn(5, ["alquiler", "venta", "mantenimiento"][k], "en"), 9)), background: [CMYK.c, CMYK.m, CMYK.y][k], border: `6px solid ${INK}`, borderRadius: 18, padding: "10px 24px", ...label(52, INK) }}>
          ✓ {t}
        </div>
      ))}
      <Center top={480} style={big(84, INK)}>te ayudamos a escoger</Center>
    </AbsoluteFill>
  );
};
const Whats: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
    <PhoneMockup x={540} y={800} scale={0.76} tilt={-8} header={<><div style={{ width: 70, height: 70, borderRadius: 35, background: "#FFFFFF" }} /><div>EdayCopy Digital</div></>}>
      <ChatBubble text="Hola, ¿la MP 3055 me sirve para mi oficina? 🤔" me at={4} typing />
      <ChatBubble text="¡Claro! Cuéntanos cuánto imprimes y te ayudamos 💪" at={s(1.5)} />
    </PhoneMockup>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1340, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
    </div>
  </AbsoluteFill>
);

const CW = cutsAt(5, ["En", "Escríbenos"]);
const CLOSE_S = (Math.ceil(((voice.seconds[5] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-mp3055",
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
    { name: "Explosión", shots: shotsOf(0, [Escanea180, Imprime30, NoEsError], ["pero", "Y"], [2]) },
    { name: "¿Para qué es?", shots: shotsOf(1, [ParaQue, Reveal, Funciones, Superpoder], ["La", "imprime", "superpoder"]) },
    { name: "Lo que trae", shots: shotsOf(2, [QueMas, Pantalla, Celular, Hojas1200, Hojas4700], ["Una", "Imprimes", "Y", "hasta"], [4]) },
    { name: "Papel", shots: shotsOf(3, [QuePapel, Grosor, Tamanos], ["Desde", "media"]) },
    { name: "Para qué NO", shots: shotsOf(4, [PeroOjo, Libros, Medidor, OtraMaquina], ["no", "Su", "Si"], [1]) },
    { name: "Cierre", shots: [{ C: UnaTarea, w: CW[0] / RATE }, { C: Escoger, w: CW[1] / RATE }, { C: Whats, w: CLOSE_S - (CW[0] + CW[1]) / RATE }] },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "escaner", vol: 0.35, dur: 80 },
  { at: wordFrame(0, "ciento"), file: "golpe", vol: 0.55 },
  { at: wordFrame(0, "treinta"), file: "alerta", vol: 0.45 },
  { at: wordFrame(0, "y") + 6, file: "sello", vol: 0.6 },
  { at: Base.starts[1] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(1, "la"), file: "riser", vol: 0.35 },
  { at: wordFrame(1, "imprime"), file: "papel", vol: 0.5 },
  { at: wordFrame(1, "copia"), file: "papel", vol: 0.5 },
  { at: wordFrame(1, "escanea"), file: "papel", vol: 0.5 },
  { at: wordFrame(1, "pasar"), file: "zoom", vol: 0.5 },
  { at: wordFrame(2, "tableta"), file: "tap", vol: 0.7 },
  { at: wordFrame(2, "celular"), file: "whatsapp", vol: 0.35 },
  { at: wordFrame(2, "mil") + 2, file: "monedas", vol: 0.35 },
  { at: wordFrame(2, "hasta") + 2, file: "monedas", vol: 0.4 },
  { at: Base.starts[3] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(3, "gramos"), file: "golpe", vol: 0.45 },
  { at: wordFrame(3, "doble"), file: "zoom", vol: 0.45 },
  { at: Base.starts[4] + 1, file: "alerta", vol: 0.5 },
  { at: wordFrame(4, "libros") + 4, file: "golpe", vol: 0.55 },
  { at: wordFrame(4, "veinte") - 6, file: "riser", vol: 0.35 },
  { at: wordFrame(4, "otra"), file: "encendido", vol: 0.4 },
  { at: wordFrame(5, "diseñada"), file: "golpe", vol: 0.5 },
  { at: wordFrame(5, "en"), file: "sello", vol: 0.45 },
  { at: wordFrame(5, "escríbenos") + 4, file: "teclas", vol: 0.4 },
  { at: wordFrame(5, "escríbenos") + s(1.5), file: "whatsapp", vol: 0.7 },
];

export const EdayMP3055 = {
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

export const MiniEdayMP3055: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, #1B5FAF 0%, #0A1F44 75%)" }}>
    <RealMachine x={540} y={1250} h={1050} />
    <Center top={170} style={{ ...label(54, "#BFE0FF"), letterSpacing: 4 }}>RICOH MP 3055</Center>
    <Center top={260} style={big(120)}>escanea</Center>
    <Center top={390} style={big(190, CMYK.y)}>180</Center>
    <Center top={590} style={big(80)}>pero imprime</Center>
    <Center top={680} style={big(150, "#FF5A4A")}>30</Center>
    <div style={{ position: "absolute", left: 40, top: 1700 }}>
      <EdayLogo width={220} />
    </div>
  </AbsoluteFill>
);
