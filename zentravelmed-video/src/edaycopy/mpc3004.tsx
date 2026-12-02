// EdayCopy Digital · Serie de máquinas #2: Ricoh MP C3004, color de oficina (2026-12-01).
// Flipped: the shocking fact first (an office copier that prints 1.26 m banners in full color), then
// a chain of questions. Real photos: Ricoh's official photos (of the MP C3004ex, same body) in
// public/maquinas/mpc3004, kept out of the public repo. Effects: real-photo reveal with light sweep,
// banner unrolling against a ruler, CMYK multiply mixing, letter morph (C = color), 3D toners dropping
// on their words, speed race, photo cards, comment bubbles, calibration wheel with scan line, first =
// last sheet compare, depth scatter, PRO hero shot, three-machine lesson line-up.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-mpc3004.json";
import { Sparks, Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ChatBubble, CommentBubble, DepthScatter, Label3D, PhoneMockup } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, INK, OFFICE, outline, OWNER, Text3D, Toner3D } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const s = (sec: number) => Math.round(sec * 30);
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const img = (f: string) => staticFile(`maquinas/mpc3004/${f}`);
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
  const w = (h * 305) / 526;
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


// ---------- 0. Explosion: an office copier that prints 1.26 m banners in color ----------
const DeOficina: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="oficina-sq.jpg" y={1000} />
    <Text3D text="de oficina" y={250} size={140} color="#FFFFFF" at={wordIn(0, "oficina") - 4} enter="swing" />
  </AbsoluteFill>
);
const BANNER = "linear-gradient(180deg, #E5412D 0%, #F2A900 22%, #FFD400 38%, #1E9E5A 58%, #1B6FD1 78%, #8E44AD 100%)";
const Banner: React.FC = () => {
  const f = useCurrentFrame();
  const at = wordIn(0, "metro", "banners") - 8;
  const p = interpolate(f, [2, at + 26], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const H = 1500 * p;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #26324A 0%, #0B0F1A 80%)" }}>
      <div style={{ position: "absolute", left: 300, top: 220, width: 330, height: H, background: BANNER, border: `6px solid ${INK}`, borderTop: "none", overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>
        <div style={{ position: "absolute", top: 80, left: 0, right: 0, textAlign: "center", ...big(72) }}>GRAN</div>
        <div style={{ position: "absolute", top: 200, left: 0, right: 0, textAlign: "center", ...big(72) }}>VENTA</div>
        <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontSize: 160 }}>🎉</div>
        <div style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center", ...big(80) }}>-50%</div>
      </div>
      <div style={{ position: "absolute", left: 250, top: 160, width: 430, height: 70, borderRadius: 20, background: "#E9EDF2", border: `6px solid ${INK}` }} />
      {/* ruler */}
      <div style={{ position: "absolute", left: 690, top: 220, width: 60, height: H, background: CMYK.y, border: `5px solid ${INK}`, overflow: "hidden" }}>
        {Array.from({ length: 26 }, (_, k) => (
          <div key={k} style={{ position: "absolute", top: k * 60, left: 0, width: k % 5 === 0 ? 40 : 20, height: 5, background: INK }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 770, top: 220 + H - 70, ...big(90, CMYK.y) }}>{(1.26 * p).toFixed(2).replace(".", ",")} m</div>
    </AbsoluteFill>
  );
};
const TodoColor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      {[CMYK.c, CMYK.m, CMYK.y, "#1A1A1A"].map((c, k) => {
        const p = pop(f, k * 3, 12);
        return <div key={k} style={{ position: "absolute", left: 540 + Math.cos(k * 1.57 + 0.6) * 260, top: 1000 + Math.sin(k * 1.57 + 0.6) * 260, width: 900 * p, height: 900 * p, translate: "-50% -50%", borderRadius: "50%", background: c, opacity: 0.85, mixBlendMode: "multiply" }} />;
      })}
      <RealMachine x={540} y={1050} h={900} />
      <Text3D text="A TODO COLOR" y={250} size={140} color="#FFFFFF" side={INK} at={2} enter="drop" />
    </AbsoluteFill>
  );
};

// ---------- 1. Which one ----------
const CualEs: React.FC = () => (
  <AbsoluteFill>
    <World env="rosa" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy {...OWNER} mood="shock" anim="shrug" />
    </World>
    <CommentBubble text="¿cuál es esa máquina? 👀" user="publicidad_laureles" y={420} at={1} width={760} />
  </AbsoluteFill>
);
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FDF2F8 0%, #E0E7FF 100%)" }}>
      <div style={{ position: "absolute", inset: 0, scale: String(interpolate(f, [0, 90], [1.08, 1], clamp)) }}>
        <RealMachine x={540} y={1180} h={1100} sweepAt={6} />
      </div>
      <Center top={170} style={{ ...label(54, "#E5412D"), letterSpacing: 6 }}>RICOH</Center>
      <Text3D text="MP C3004" y={230} size={160} color="#FFFFFF" side="#1B2A44" at={2} enter="flip" />
    </AbsoluteFill>
  );
};
const LaC: React.FC = () => {
  const f = useCurrentFrame();
  const at = wordIn(1, "color", "esa");
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "#111318" }}>
      <Center top={260} style={{ ...big(150, "#9AA4B2") }}>
        MP <span style={{ color: CMYK.y }}>C</span>3004
      </Center>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", fontFamily: serif, fontWeight: 900, fontSize: 700, lineHeight: 1, backgroundImage: BANNER, WebkitBackgroundClip: "text", color: "transparent", WebkitTextStroke: `14px ${INK}`, rotate: `${(1 - p) * -30}deg`, scale: String(0.6 + 0.4 * p) }}>C</div>
      <Center top={1260} style={{ ...big(130), opacity: p }}>= COLOR</Center>
    </AbsoluteFill>
  );
};
const TONERS = [
  { w: "cian", c: CMYK.c, n: "CIAN" },
  { w: "magenta", c: CMYK.m, n: "MAGENTA" },
  { w: "amarillo", c: CMYK.y, n: "AMARILLO" },
  { w: "negro", c: "#1A1A1A", n: "NEGRO" },
];
const Toners: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 1.4, 5.6]} look={[0, 1.1, 0]}>
        {TONERS.map((x, k) => {
          const at = wordIn(1, x.w, "tiene");
          const p = interpolate(f, [at - 2, at + 8], [0, 1], { ...clamp, easing: back });
          return <Toner3D key={x.w} position={[0, 2.0 - k * 0.55 + (1 - p) * 3, 0]} rotation={[0.2, f * 0.02 + k, 0]} scale={0.9 * p + 0.001} band={x.c} />;
        })}
      </World>
      <Text3D text="4 tóners" y={170} size={130} color="#FFFFFF" at={0} enter="swing" />
      {TONERS.map((x, k) => (
        <div key={x.w} style={{ position: "absolute", left: 60, top: 640 + k * 250, scale: String(pop(f, wordIn(1, x.w, "tiene"), 8)), background: x.c, color: k === 2 ? INK : "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 14, padding: "6px 16px", ...label(44, k === 2 ? INK : "#FFFFFF") }}>{x.n}</div>
      ))}
    </AbsoluteFill>
  );
};
const Mezcla: React.FC = () => {
  const f = useCurrentFrame();
  const m = interpolate(f, [0, 30], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      {[CMYK.c, CMYK.m, CMYK.y].map((c, k) => {
        const a = (k * Math.PI * 2) / 3 - Math.PI / 2 + f * 0.03;
        const r = 160 + 260 * m;
        return <div key={k} style={{ position: "absolute", left: 540 + Math.cos(a) * r, top: 1000 + Math.sin(a) * r, width: 560, height: 560, translate: "-50% -50%", borderRadius: "50%", background: c, mixBlendMode: "multiply" }} />;
      })}
      <Center top={230} style={big(110, INK)}>mezclándolos…</Center>
      <Center top={360} style={{ ...big(100, "#E5412D"), opacity: 1 - m }}>todos los colores</Center>
    </AbsoluteFill>
  );
};

// ---------- 2. How fast + what it has ----------
const QueTanRapida: React.FC = () => (
  <AbsoluteFill>
    <World env="menta" cam={[0, 1.5, 4.8]} look={[0, 1.1, 0]}>
      <Toy {...OFFICE} anim="walk" mood="happy" />
    </World>
    <CommentBubble text="¿y qué tan rápida es? ⚡" user="oficina_envigado" y={420} at={1} width={720} />
  </AbsoluteFill>
);
const Carrera: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, 60], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const lanes = [
    { t: "A COLOR", bg: BANNER.replace("180deg", "90deg"), c: "#FFFFFF" },
    { t: "BLANCO Y NEGRO", bg: "#1A1A1A", c: "#FFFFFF" },
  ];
  const eq = wordIn(2, "misma", "treinta");
  return (
    <AbsoluteFill style={{ background: "#16213A" }}>
      <Counter from={0} to={30} at={2} dur={22} top={200} size={280} color={CMYK.y} />
      <Center top={480} style={big(70)}>páginas por minuto</Center>
      {lanes.map((l, k) => (
        <div key={k} style={{ position: "absolute", left: 90, top: 720 + k * 260, width: 900, height: 180, borderRadius: 24, background: "#0B1222", border: `6px solid #FFFFFF`, overflow: "hidden" }}>
          <div style={{ width: `${p * 100}%`, height: "100%", background: l.bg, display: "flex", alignItems: "center", paddingLeft: 26, ...label(56, l.c), whiteSpace: "nowrap" }}>{l.t}</div>
        </div>
      ))}
      <Center top={1260} style={{ ...big(90, "#7CFFB2"), scale: String(pop(f, eq, 10)) }}>= misma velocidad</Center>
    </AbsoluteFill>
  );
};
const EscaneaColor: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="escaneo-color.jpg" />
    <Text3D text="escanea a color" y={240} size={120} color="#FFFFFF" at={0} enter="flip" />
  </AbsoluteFill>
);
const Pantalla: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="panel.jpg" />
    <Center top={180} style={big(110, CMYK.y)}>pantalla táctil</Center>
    <Callout text="10,1 pulgadas" x={540} y={330} tx={540} ty={560} at={wordIn(2, "diez", "tiene")} />
  </AbsoluteFill>
);
const Cartulina: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [2, 14], [-500, 0], { ...clamp, easing: Easing.bezier(0.5, 0, 0.8, 1.4) });
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      <div style={{ position: "absolute", left: 160, right: 160, top: 760 + drop, height: 70, background: "#F5D7A1", border: `6px solid ${INK}`, borderRadius: 8, rotate: "-4deg", boxShadow: "0 24px 30px rgba(0,0,0,0.25)" }} />
      <Center top={220} style={big(100, INK)}>cartulina</Center>
      <Counter from={60} to={300} at={6} dur={20} top={960} size={240} color={INK} />
      <Center top={1220} style={big(80, INK)}>gramos</Center>
    </AbsoluteFill>
  );
};

// ---------- 3. The trick: self-calibration ----------
const NoSeDanan: React.FC = () => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [10, 60], [1, 0.25], clamp);
  return (
    <AbsoluteFill style={{ background: "#2A1B3D" }}>
      {[0, 1, 2].map((k) => (
        <div key={k} style={{ position: "absolute", left: 120 + k * 290, top: 720, width: 250, height: 330, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 8, padding: 18, rotate: `${(k - 1) * 6}deg` }}>
          <div style={{ height: "100%", background: BANNER, opacity: k === 0 ? 1 : fade + (1 - fade) * (k === 1 ? 0.5 : 0), filter: k === 2 ? `saturate(${fade})` : "none" }} />
        </div>
      ))}
      <CommentBubble text="¿y si los colores se dañan a mitad del trabajo? 😬" user="eventos_poblado" y={330} at={1} width={820} />
    </AbsoluteFill>
  );
};
const Recalibra: React.FC = () => {
  const f = useCurrentFrame();
  const scan = (f * 18) % 900;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #12324F 0%, #050B14 80%)" }}>
      <div style={{ position: "absolute", left: 540, top: 980, translate: "-50% -50%", width: 620, height: 620, borderRadius: "50%", background: "conic-gradient(#E5412D, #F2A900, #FFD400, #1E9E5A, #1B6FD1, #8E44AD, #E5412D)", border: `10px solid #FFFFFF`, rotate: `${f * 3}deg` }} />
      <div style={{ position: "absolute", left: 540, top: 980, translate: "-50% -50%", fontSize: 220, rotate: `${-f * 5}deg` }}>⚙️</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 530 + scan, height: 10, background: "rgba(124,255,178,0.9)", boxShadow: "0 0 30px #7CFFB2" }} />
      <Text3D text="se recalibra sola" y={240} size={120} color="#7CFFB2" side="#063A20" at={wordIn(3, "recalibra", "porque") - 6} enter="spin" />
    </AbsoluteFill>
  );
};
const PrimeraUltima: React.FC = () => {
  const f = useCurrentFrame();
  const eq = wordIn(3, "igual", "para");
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      {["primera", "última"].map((t, k) => (
        <div key={t} style={{ position: "absolute", left: 110 + k * 470, top: 600, width: 390, height: 520, background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 10, padding: 24, scale: String(pop(f, k === 0 ? 0 : wordIn(3, "última", "para"), 10)), boxShadow: "0 18px 0 rgba(0,0,0,0.15)" }}>
          <div style={{ height: "78%", background: BANNER }} />
          <div style={{ ...label(54, INK), textAlign: "center", marginTop: 20 }}>{t}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 540, top: 860, translate: "-50% -50%", scale: String(pop(f, eq, 10)), width: 150, height: 150, borderRadius: 75, background: "#1E9E5A", border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(110) }}>=</div>
      <Center top={250} style={big(100, INK)}>la última = la primera</Center>
    </AbsoluteFill>
  );
};

// ---------- 4. What it is for, and what not ----------
const ParaOficina: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={[0.4, 1.6, 5.6]} look={[0, 1.0, 0]}>
      <Copier3D position={[0.6, 0, -0.3]} rotY={-0.3} />
      <Toy position={[-1.2, 0, 0.6]} rotY={0.5} {...OFFICE} anim="point" />
    </World>
    <Text3D text="PERO OJO 👀" y={220} size={130} color="#FFFFFF" side="#4A0A06" at={0} enter="drop" />
    <Center top={420} style={big(76, INK)}>oficina que necesita color</Center>
  </AbsoluteFill>
);
const PIEZAS = [
  { t: "PRESENTACIONES", e: "📊", w: "presentaciones", c: CMYK.c },
  { t: "VOLANTES", e: "📰", w: "volantes", c: CMYK.m },
  { t: "COTIZACIONES", e: "🧾", w: "cotizaciones", c: CMYK.y },
];
const Piezas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      {PIEZAS.map((x, k) => {
        const p = pop(f, wordIn(4, x.w, "presentaciones"), 10);
        return (
          <div key={x.t} style={{ position: "absolute", left: 540, top: 420 + k * 300, translate: "-50% -50%", scale: String(p), rotate: `${(1 - p) * (k % 2 ? 18 : -18)}deg`, width: 940, height: 220, borderRadius: 32, background: x.c, border: `8px solid ${INK}`, boxShadow: `0 14px 0 ${INK}`, display: "flex", alignItems: "center", gap: 30, padding: "0 40px" }}>
            <div style={{ fontSize: 110 }}>{x.e}</div>
            <div style={label(62, k === 2 ? INK : "#FFFFFF")}>{x.t}</div>
            <div style={{ marginLeft: "auto", fontSize: 80 }}>✅</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
const MilesDePiezas: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #5B1A1A 0%, #1A0606 85%)" }}>
    <DepthScatter items={["📰", "🪧", "📄", "🖼️", "📰"]} count={26} seed="mp" />
    <Text3D text="publicidad" y={300} size={140} color="#FFFFFF" at={wordIn(4, "publicidad", "si") - 4} enter="swing" />
    <Text3D text="miles de piezas" y={560} size={110} color={CMYK.y} side="#4A3300" at={wordIn(4, "miles", "si") - 2} enter="drop" />
  </AbsoluteFill>
);
const MaquinaPro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0, 2.0, 7.2]} look={[0, 1.4, 0]} ambient={1.2}>
        <Copier3D position={[0, 0, 0]} scale={1.6} body="#2C3440" />
        <Label3D text="PRO" position={[0, 3.6, 0]} bg={CMYK.y} color={INK} scale={0.6} />
        <Sparks origin={[0, 2.6, 0]} start={4} count={26} color="#FFD400" seed="pro" speed={0.07} />
        <spotLight position={[0, 5, 3]} angle={0.7} penumbra={0.5} intensity={40} distance={12} />
      </World>
      <Text3D text="máquina Pro" y={230} size={140} color="#FFFFFF" at={wordIn(4, "pro", "eso") - 6} enter="flip" />
      <Center top={1660} style={{ ...label(48), opacity: interpolate(f, [24, 34], [0, 1], clamp) }}>👉 la vemos en el próximo video</Center>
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
      <Label3D text="oficina B/N" position={[-1.7, 2.1, 0.4]} bg="#FFFFFF" scale={0.3} />
      <Label3D text="color ✓" position={[0, 2.5, -0.6]} bg={CMYK.y} scale={0.3} />
      <Label3D text="Pro" position={[1.8, 3.0, 0.2]} bg="#FFFFFF" scale={0.3} />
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
        <div key={t} style={{ position: "absolute", left: 640, top: 900 + k * 170, scale: String(pop(f, wordIn(5, t, "en"), 9)), background: [CMYK.c, CMYK.m, CMYK.y][k], border: `6px solid ${INK}`, borderRadius: 18, padding: "10px 24px", ...label(52, INK) }}>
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
      <ChatBubble text="Hola, necesito una máquina a color para mi oficina 🎨" me at={4} typing />
      <ChatBubble text="¡Listo! Cuéntanos qué imprimes y te recomendamos la ideal 💪" at={s(1.5)} />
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
  voiceFolder: "eday-mpc3004",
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
    { name: "Explosión", shots: shotsOf(0, [DeOficina, Banner, TodoColor], ["banners", "y"], [2]) },
    { name: "¿Cuál es?", shots: shotsOf(1, [CualEs, Reveal, LaC, Toners, Mezcla], ["La", "Esa", "tiene", "mezclándolos"]) },
    { name: "Lo que trae", shots: shotsOf(2, [QueTanRapida, Carrera, EscaneaColor, Pantalla, Cartulina], ["Treinta", "Escanea", "tiene", "aguanta"]) },
    { name: "El truco", shots: shotsOf(3, [NoSeDanan, Recalibra, PrimeraUltima], ["Porque", "para"]) },
    { name: "Para qué NO", shots: shotsOf(4, [ParaOficina, Piezas, MilesDePiezas, MaquinaPro], ["Presentaciones", "Si", "eso"], [1]) },
    { name: "Cierre", shots: [{ C: UnaTarea, w: CW[0] / RATE }, { C: Escoger, w: CW[1] / RATE }, { C: Whats, w: CLOSE_S - (CW[0] + CW[1]) / RATE }] },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "encendido", vol: 0.45 },
  { at: wordFrame(0, "banners"), file: "papel", vol: 0.55 },
  { at: wordFrame(0, "banners") + 4, file: "escaner", vol: 0.3, dur: 60 },
  { at: wordFrame(0, "y"), file: "golpe", vol: 0.55 },
  { at: Base.starts[1] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(1, "la"), file: "riser", vol: 0.35 },
  { at: wordFrame(1, "color"), file: "sello", vol: 0.5 },
  { at: wordFrame(1, "cian"), file: "tap", vol: 0.6 },
  { at: wordFrame(1, "magenta"), file: "tap", vol: 0.6 },
  { at: wordFrame(1, "amarillo"), file: "tap", vol: 0.6 },
  { at: wordFrame(1, "negro"), file: "tap", vol: 0.6 },
  { at: wordFrame(1, "mezclándolos"), file: "zoom", vol: 0.45 },
  { at: Base.starts[2] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(2, "treinta"), file: "zoom", vol: 0.5 },
  { at: wordFrame(2, "misma"), file: "golpe", vol: 0.45 },
  { at: wordFrame(2, "escanea"), file: "escaner", vol: 0.3, dur: 45 },
  { at: wordFrame(2, "diez"), file: "tap", vol: 0.7 },
  { at: wordFrame(2, "aguanta") + 10, file: "golpe", vol: 0.5 },
  { at: Base.starts[3] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(3, "recalibra"), file: "riser", vol: 0.35 },
  { at: wordFrame(3, "igual"), file: "sello", vol: 0.5 },
  { at: Base.starts[4] + 1, file: "alerta", vol: 0.45 },
  { at: wordFrame(4, "presentaciones"), file: "papel", vol: 0.45 },
  { at: wordFrame(4, "volantes"), file: "papel", vol: 0.45 },
  { at: wordFrame(4, "cotizaciones"), file: "papel", vol: 0.45 },
  { at: wordFrame(4, "publicidad"), file: "riser", vol: 0.35 },
  { at: wordFrame(4, "pro") - 4, file: "encendido", vol: 0.45 },
  { at: wordFrame(5, "diseñada"), file: "golpe", vol: 0.5 },
  { at: wordFrame(5, "en"), file: "sello", vol: 0.45 },
  { at: wordFrame(5, "escríbenos") + 4, file: "teclas", vol: 0.4 },
  { at: wordFrame(5, "escríbenos") + s(1.5), file: "whatsapp", vol: 0.7 },
];

export const EdayMPC3004 = {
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

export const MiniEdayMPC3004: React.FC = () => (
  <AbsoluteFill style={{ background: "#111318" }}>
    <div style={{ position: "absolute", left: 640, top: 760, width: 300, height: 1100, background: BANNER, border: `8px solid ${INK}`, rotate: "6deg" }} />
    <RealMachine x={400} y={1260} h={1000} />
    <Center top={170} style={{ ...label(54, "#BFE0FF"), letterSpacing: 4 }}>RICOH MP C3004</Center>
    <Center top={260} style={big(110)}>fotocopiadora</Center>
    <Center top={380} style={big(110)}>de oficina que imprime</Center>
    <Center top={520} style={big(150, CMYK.y)}>banners de 1,26 m</Center>
    <div style={{ position: "absolute", left: 40, top: 1720 }}>
      <EdayLogo width={220} />
    </div>
  </AbsoluteFill>
);
