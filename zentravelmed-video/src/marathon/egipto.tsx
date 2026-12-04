// Zentravelmed · Curiosidades de Egipto (2026-12-04). Checked facts (sources in voz-zen-egipto.json): Cleopatra lived
// closer in time to the Moon landing than to the Great Pyramid, the pyramid was ~146 m and the tallest human-made
// structure for 3,800+ years with ~2.3 million blocks, Abu Simbel's twice-a-year sunlight on 3 of 4 statues, the temple
// cut into blocks and moved higher (1964-68) away from Lake Nasser, ~95 % of Egyptians live by the Nile on ~5 % of the land.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-egipto.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { outline } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg, Polaroid } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const TR = { red: "#CE1126", blue: "#1E1A14", sand: "#F3DDB0", turq: "#7FD1E8", gold: "#E8B04B" };
const NOR = { red: TR.red, blue: TR.blue };
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-egipto/${n}.jpg`;

// ---------- Timing ----------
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
  return cs.map((Comp, k) => ({ C: Comp, w: Math.max(0.4, t[k + 1] - t[k]), ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};




const CR: Record<string, string> = {
  piramide: "Warren LeMay · CC0",
  piramide2: "kallerna · CC BY-SA 3.0",
  piramides: "Ludovic Delot · CC BY 4.0",
  cleopatra: "José Luiz · dominio público",
  luna: "Neil A. Armstrong (NASA) · dominio público",
  abusimbel: "Abumalek ahmed mohamed · CC BY-SA 4.0",
  abusimbel2: "Arian Zwegers · CC BY 2.0",
  santuario: "Ahmed Emad Hamdy · CC BY-SA 4.0",
  nasser: "European Space Agency · atribución",
  "nilo-noche": "NASA · dominio público",
  "nilo-noche2": "NASA (ISS) · dominio público",
  faluca: "Vyacheslav Argenberg · CC BY 4.0",
};
const credit = (...ns: string[]) => `${ns.map((n) => CR[n]).join(" · ")} · Wikimedia Commons`;
const Title: React.FC<{ text: string; sub?: string; a?: number }> = ({ text, sub, a = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, scale: String(p) }}>
      {sub ? <div style={{ background: NOR.red, borderRadius: 999, padding: "8px 26px", ...label(40) }}>{sub}</div> : null}
      <div style={{ ...big(108), textAlign: "center" }}>{text}</div>
    </div>
  );
};


const Chip: React.FC<{ text: string; x: number; y: number; a: number; color?: string; fg?: string; size?: number }> = ({ text, x, y, a, color = "#FFFFFF", fg = TR.blue, size = 50 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, a, 10)), background: color, borderRadius: 999, padding: "12px 32px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};


// ---------- Hook: timeline ----------
const M0 = ["así"];
const yx = (y: number) => 90 + ((y + 2600) / 4600) * 900;
const Linea: React.FC = () => {
  const f = useCurrentFrame();
  const aC = at(0, "cleopatra") - 4;
  const aL = at(0, "luna") - 4;
  const aP = at(0, "pirámide") - 6;
  const draw = interpolate(f, [0, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const g1 = interpolate(f, [aL + 4, aL + 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const g2 = interpolate(f, [aP + 4, aP + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const Y = 1080;
  const xP = yx(-2560);
  const xC = yx(-30);
  const xL = yx(1969);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #2A2116 0%, #120E09 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={60} y1={Y} x2={60 + 960 * draw} y2={Y} stroke={TR.sand} strokeWidth={8} strokeLinecap="round" />
        {[{ x: xP, a: aP }, { x: xC, a: aC }, { x: xL, a: aL }].map((p, k) => (
          <circle key={k} cx={p.x} cy={Y} r={18 * pop(f, p.a, 8)} fill={TR.gold} stroke="#FFFFFF" strokeWidth={4} />
        ))}
        {/* Cleopatra → Moon gap */}
        <path d={`M ${xC} ${Y + 60} L ${xC + (xL - xC) * g1} ${Y + 60}`} stroke="#7FD1E8" strokeWidth={10} strokeLinecap="round" />
        {/* Cleopatra → Pyramid gap */}
        <path d={`M ${xC} ${Y + 200} L ${xC - (xC - xP) * g2} ${Y + 200}`} stroke={TR.red} strokeWidth={10} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", left: (xC + xL) / 2, top: Y + 80, translate: "-50% 0", ...label(42, "#7FD1E8"), opacity: g1 }}>~2.000 años</div>
      <div style={{ position: "absolute", left: (xC + xP) / 2, top: Y + 220, translate: "-50% 0", ...label(42, "#FF6B6B"), opacity: g2 }}>~2.500 años</div>
      {[{ x: xP, t: "2560 a. C." }, { x: xC, t: "30 a. C." }, { x: xL, t: "1969" }].map((p, k) => (
        <div key={k} style={{ position: "absolute", left: Math.min(Math.max(p.x, 110), 970), top: Y + 300, translate: "-50% 0", ...label(34, TR.sand), opacity: 0.8 }}>{p.t}</div>
      ))}
      <Polaroid src={ph("piramides")} x={190} y={740} w={250} h={210} rot={-6} at={aP} caption="Pirámide" seed="t1" pos="35% 50%" />
      <Polaroid src={ph("cleopatra")} x={540} y={680} w={230} h={290} rot={3} at={aC} caption="Cleopatra" seed="t2" pos="50% 25%" />
      <Polaroid src={ph("luna")} x={890} y={740} w={240} h={220} rot={6} at={aL} caption="Luna, 1969" seed="t3" />
      <Center top={250} style={big(76)}>¿más cerca de la Luna</Center>
      <Center top={345} style={big(76, TR.gold)}>que de la pirámide? 🤯</Center>
      <Credit text={credit("piramides", "cleopatra", "luna")} />
    </AbsoluteFill>
  );
};
const Egipto: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("piramides")} s0={1.5} s1={1.7} pos="40% 50%" />
    <Title text="EGIPTO 🇪🇬" sub="curiosidades reales" />
    <Credit text={credit("piramides")} />
  </AbsoluteFill>
);

// ---------- Great Pyramid ----------
const M1 = ["y", "se"];
const T1 = startsAt(1, M1);
const Altura: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(1, "146") - 8;
  const d = interpolate(f, [a, a + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("piramide")} s0={1.05} s1={1.2} y0={3} y1={-3} />
      <Title text="Gran Pirámide" sub="Guiza · Keops" />
      <div style={{ position: "absolute", right: 90, bottom: 380, width: 16, height: 900 * d, background: TR.gold, borderRadius: 8 }} />
      <div style={{ position: "absolute", right: 60, bottom: 380 + 900 * d, fontSize: 60, translate: "0 50%" }}>⬆️</div>
      <Center top={620} style={{ ...big(190, TR.gold), opacity: f >= a ? 1 : 0 }}>{Math.round(146 * d)} m</Center>
      <Credit text={credit("piramide")} />
    </AbsoluteFill>
  );
};
const Record: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(1, "3800", T1[1]) - 8;
  const n = Math.round(3800 * interpolate(f, [a, a + 28], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("piramides")} s0={1.2} s1={1.35} pos="35% 50%" />
      <Center top={290} style={big(70)}>la construcción más alta</Center>
      <Center top={385} style={big(70, TR.gold)}>del mundo 🏆</Center>
      <Center top={560} style={{ ...big(150), opacity: f >= a ? 1 : 0 }}>+{n.toLocaleString("es-CO")}</Center>
      <Center top={720} style={{ ...big(70), opacity: f >= a ? 1 : 0 }}>años</Center>
      <Credit text={credit("piramides")} />
    </AbsoluteFill>
  );
};
const Bloques: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(1, "tiene", T1[2]);
  const n = Math.round(2300000 * interpolate(f, [a, a + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("piramide2")} s0={1.3} s1={1.5} />
      <Center top={330} style={{ ...big(140, TR.gold), opacity: f >= a ? 1 : 0 }}>~{n.toLocaleString("es-CO")}</Center>
      <Center top={490} style={big(70)}>bloques de piedra 🧱</Center>
      <Credit text={credit("piramide2")} />
    </AbsoluteFill>
  );
};

// ---------- Abu Simbel: the sun ----------
const M2 = ["entra", "cuarta"];
const T2 = startsAt(2, M2);
const AbuSimbel: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("abusimbel")} s0={1.35} s1={1.5} />
      <Title text="Abu Simbel" sub="templo de Ramsés II" />
      <Chip text="☀️ 2 veces al año" x={540} y={1150} a={at(2, "dos") - 4} color={TR.gold} />
      <Center top={1260} style={{ ...label(42, "#FFFFFF"), opacity: pop(f, at(2, "dos") + 6, 10), textShadow: "0 2px 8px #000" }}>~22 de febrero · ~22 de octubre</Center>
      <Credit text={credit("abusimbel")} />
    </AbsoluteFill>
  );
};
// A golden beam travels from the rising sun into the temple door.
const Rayo: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("abusimbel2")} s0={1.6} s1={1.9} dim={0.45} pos="52% 60%" />
      <AbsoluteFill style={{ background: "rgba(10,6,0,0.35)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="beam" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#FFE9A8" stopOpacity="0.95" />
            <stop offset="1" stopColor="#FFB627" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <polygon points={`500,${1920} 580,${1920} ${560 - 10 * p},${1920 - 900 * p} ${520 + 10 * p},${1920 - 900 * p}`} fill="url(#beam)" style={{ filter: "blur(4px)" }} />
      </svg>
      <Center top={300} style={big(78)}>el sol entra</Center>
      <Center top={400} style={big(82, TR.gold)}>hasta el fondo ☀️</Center>
      <Chip text="💡 ilumina 3 de 4 estatuas" x={540} y={1300} a={at(2, "ilumina", T2[1]) - 4} color={TR.gold} />
      <Credit text={credit("abusimbel2")} />
    </AbsoluteFill>
  );
};
const Santuario: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "sombra", T2[2]) - 8;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("santuario")} s0={1.15} s1={1.25} pos="50% 50%" dim={0.25} />
      <Center top={300} style={big(80)}>la cuarta estatua…</Center>
      <Center top={400} style={{ ...big(84, "#BFB7FF"), opacity: pop(f, a, 10) }}>¡se queda en la sombra! 🌑</Center>
      <Credit text={credit("santuario")} />
    </AbsoluteFill>
  );
};

// ---------- Abu Simbel: the move ----------
const M3 = ["para"];
// 2D animation: the temple is cut into blocks, the blocks are lifted to higher ground, then the water rises.
const Mudanza: React.FC = () => {
  const f = useCurrentFrame();
  const cut = interpolate(f, [at(3, "cortaron") - 4, at(3, "bloques")], [0, 1], clamp);
  const lift = interpolate(f, [at(3, "trasladaron") - 6, at(3, "trasladaron") + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const water = interpolate(f, [at(3, "alto") , at(3, "alto") + 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const cols = 4;
  const rows = 3;
  const bw = 110;
  const bh = 100;
  const x0 = 100;
  const y0 = 990;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F7D9A8 0%, #F3C98B 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* old riverbank (low) and new plateau (high) */}
        <path d="M 0 1300 L 1080 1300 L 1080 1920 L 0 1920 Z" fill="#C79A5E" />
        <path d="M 560 760 L 1080 760 L 1080 1920 L 560 1920 Z" fill="#B98A50" />
        <rect x={0} y={1300 - water * 420} width={560} height={water * 420 + 10} fill="#2F7FB8" opacity={0.85} />
        <line x1={0} y1={1300 - water * 420} x2={560} y2={1300 - water * 420} stroke="#BFE3FF" strokeWidth={6} opacity={water} />
        {Array.from({ length: cols * rows }, (_, k) => {
          const c = k % cols;
          const r = Math.floor(k / cols);
          const gap = cut * 10;
          const delay = (k % 5) * 0.06;
          const lp = Math.min(1, Math.max(0, (lift - delay) / (1 - 0.24)));
          const bx = x0 + c * (bw + gap) + lp * 470;
          const by = y0 + r * (bh + gap) - lp * 540 - Math.sin(lp * Math.PI) * 120;
          return (
            <g key={k}>
              <rect x={bx} y={by} width={bw} height={bh} fill="#E2B875" stroke="#8A6234" strokeWidth={cut > 0.05 ? 4 : 0} />
              {r === 2 && (c === 1 || c === 2) ? null : <rect x={bx + 34} y={by + 18} width={42} height={64} rx={20} fill="#B98A50" opacity={0.7} />}
            </g>
          );
        })}
        <rect x={x0 + 2 * bw - 25 + lift * 470} y={y0 + 2 * bh + 20 - lift * 540} width={50} height={80} fill="#5A3E22" opacity={1 - cut} />
      </svg>
      <div style={{ position: "absolute", left: 60, top: 1300 - water * 420 + 30, ...label(44, "#FFFFFF"), opacity: water, textShadow: "0 2px 8px #000" }}>🌊 el agua sube</div>
      <div style={{ position: "absolute", left: 600, top: 790, ...label(42, "#FFFFFF"), opacity: lift, textShadow: "0 2px 8px #5A3E22" }}>⬆️ lugar más alto</div>
      <Center top={290} style={big(76, TR.blue)}>{lift > 0.1 ? "…y lo subieron entero 🏗️" : "lo cortaron en bloques ✂️"}</Center>
      <Center top={400} style={{ ...label(44, "#5A3E22"), opacity: pop(f, 6, 10) }}>1964 – 1968 · campaña de la UNESCO</Center>
    </AbsoluteFill>
  );
};
const Nasser: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("nasser")} s0={1.1} s1={1.25} />
    <Chip text="Lago Nasser 🌊" x={540} y={1100} a={2} color={TR.turq} />
    <Center top={300} style={big(74)}>para salvarlo de</Center>
    <Center top={400} style={big(78, TR.turq)}>las aguas de una represa</Center>
    <Credit text={credit("nasser")} />
  </AbsoluteFill>
);

// ---------- Nile ----------
const M4 = ["cerca", "en"];
const T4 = startsAt(4, M4);
const Desierto: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("faluca")} s0={1.3} s1={1.45} x0={-4} x1={2} pos="60% 50%" />
    <Center top={300} style={big(80)}>casi todo Egipto</Center>
    <Center top={400} style={big(86, TR.gold)}>es desierto 🏜️</Center>
    <Credit text={credit("faluca")} />
  </AbsoluteFill>
);
const Noventa: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(4, "del", T4[1]) - 4;
  const n = Math.round(95 * interpolate(f, [a, a + 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("nilo-noche2")} s0={1.4} s1={1.6} pos="45% 60%" dim={0.1} />
      <Center top={290} style={{ ...big(200, TR.gold), opacity: f >= a ? 1 : 0 }}>~{n} %</Center>
      <Center top={500} style={big(66)}>de los egipcios</Center>
      <Chip text="vive junto al Nilo 💡" x={540} y={1250} a={at(4, "vive", T4[1]) - 4} color={TR.gold} />
      <Credit text={credit("nilo-noche2")} />
    </AbsoluteFill>
  );
};
const Cinco: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("nilo-noche")} s0={1.3} s1={1.45} dim={0.1} />
      <Center top={290} style={big(76)}>en apenas un</Center>
      <Center top={380} style={{ ...big(170, TR.gold), scale: String(pop(f, at(4, "un", T4[2]) - 2, 12)) }}>~5 %</Center>
      <Center top={570} style={big(66)}>del país 😮</Center>
      <Credit text={credit("nilo-noche")} />
    </AbsoluteFill>
  );
};

// ---------- Close ----------
const M5 = ["en", "síguenos"];
const T5 = startsAt(5, M5);
const Pregunta: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${TR.sand} 0%, #E9B872 100%)` }}>
    <Polaroid src={ph("cleopatra")} x={300} y={720} w={360} h={300} rot={-7} at={0} caption="Cleopatra" seed="p1" pos="50% 25%" />
    <Polaroid src={ph("piramides")} x={780} y={700} w={380} h={280} rot={6} at={3} caption="Gran Pirámide" seed="p2" />
    <Polaroid src={ph("santuario")} x={300} y={1120} w={380} h={280} rot={5} at={6} caption="Abu Simbel" seed="p3" />
    <Polaroid src={ph("nilo-noche2")} x={780} y={1100} w={380} h={280} rot={-5} at={9} caption="el Nilo" seed="p4" />
    <Center top={290} style={big(84, TR.blue)}>¿cuál te sorprendió</Center>
    <Center top={390} style={big(90, TR.red)}>más? 👇</Center>
  </AbsoluteFill>
);
const Plan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("piramides")} s0={1.2} s1={1.3} blur={8} dim={0.35} />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={320} />
        </div>
      </div>
      <Center top={300} style={big(70)}>te ayudamos a planear</Center>
      <Center top={400} style={big(76, ZEN.lime)}>tu viaje a Egipto 🇪🇬</Center>
      <Credit text={credit("piramides")} />
    </AbsoluteFill>
  );
};
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1F6B3E 0%, ${ZEN.greenDark} 85%)` }}>
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF" }}>
          <Logo size={380} />
        </div>
      </div>
      <Center top={1030} style={big(90)}>Zentravelmed</Center>
      <div style={{ position: "absolute", left: 540, top: 1170, translate: "-50% 0", scale: String(pop(f, 6, 10) * (1 + Math.max(0, Math.sin(f / 4)) * 0.05)), background: ZEN.lime, borderRadius: 40, padding: "16px 50px", ...label(66, ZEN.greenDark) }}>+ SÍGUENOS</div>
      <Center top={1320} style={{ ...label(44, "#CFE8D8"), opacity: pop(f, 14, 10) }}>más curiosidades de viajes muy pronto ✈️</Center>
    </AbsoluteFill>
  );
};

const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, opacity: 0.78, pointerEvents: "none" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ ...label(26), textShadow: "0 2px 8px rgba(0,0,0,0.6)", letterSpacing: 1 }}>ZENTRAVELMED</div>
      <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
        <Logo size={60} />
      </div>
    </div>
    <div style={{ background: NOR.red, borderRadius: 999, padding: "4px 14px", ...label(22) }}>🇪🇬 CURIOSIDADES · EGIPTO</div>
  </div>
);

const CLOSE_S = (Math.ceil(((voice.seconds[5] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-egipto",
  rate: RATE,
  listOf: 1,
  giftStep: 5,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(30,26,20,0.85)", base: "#0B0B10" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Linea, Egipto], M0) },
    { name: "Gran Pirámide", shots: shotsOf(1, [Altura, Record, Bloques], M1) },
    { name: "Abu Simbel sol", shots: shotsOf(2, [AbuSimbel, Rayo, Santuario], M2) },
    { name: "Abu Simbel mudanza", shots: shotsOf(3, [Mudanza, Nasser], M3) },
    { name: "Nilo", shots: shotsOf(4, [Desierto, Noventa, Cinco], M4) },
    {
      name: "Cierre",
      shots: [
        { C: Pregunta, w: T5[1] / RATE },
        { C: Plan, w: (T5[2] - T5[1]) / RATE },
        { C: Siguenos, w: CLOSE_S - T5[2] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "top10/whoosh", vol: 0.45 },
  { at: wordFrame(0, "cleopatra") - 4, file: "eday/papel", vol: 0.4 },
  { at: wordFrame(0, "luna") - 4, file: "eday/papel", vol: 0.4 },
  { at: wordFrame(0, "pirámide") - 6, file: "eday/papel", vol: 0.4 },
  { at: wordFrame(0, "así"), file: "eday/riser", vol: 0.3 },
  { at: Base.starts[1] + 2, file: "top10/desierto", vol: 0.3, dur: 90 },
  { at: wordFrame(1, "146") - 8, file: "eday/zoom", vol: 0.35 },
  { at: wordFrame(1, "3800") - 6, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(1, "tiene"), file: "eday/polvo", vol: 0.35, dur: 60 },
  { at: Base.starts[2] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(2, "entra"), file: "eday/riser", vol: 0.35 },
  { at: wordFrame(2, "sombra") - 8, file: "eday/latido", vol: 0.4, dur: 50 },
  { at: wordFrame(3, "cortaron"), file: "eday/llave", vol: 0.4 },
  { at: wordFrame(3, "trasladaron"), file: "eday/camion", vol: 0.3, dur: 60 },
  { at: wordFrame(3, "aguas") - 10, file: "zen/agua", vol: 0.45, dur: 70 },
  { at: Base.starts[4] + 2, file: "top10/desierto", vol: 0.3, dur: 70 },
  { at: wordFrame(4, "del") - 4, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(4, "en", 6) - 2, file: "eday/golpe", vol: 0.4 },
  { at: Base.starts[5] + 2, file: "eday/papel", vol: 0.4 },
  { at: wordFrame(5, "síguenos"), file: "eday/burbuja", vol: 0.55 },
];

export const ZenEgipto = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Watermark />
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

export const MiniZenEgipto: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(ph("piramides"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "38% 50%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,26,20,0.85) 0%, rgba(0,0,0,0) 45%, rgba(30,26,20,0.55) 100%)" }} />
    <Center top={180} style={{ ...label(50), letterSpacing: 4 }}>CURIOSIDADES DE VIAJES</Center>
    <Center top={270} style={big(160)}>EGIPTO 🇪🇬</Center>
    <Center top={450} style={big(70, TR.gold)}>Cleopatra, más cerca</Center>
    <Center top={540} style={big(70, TR.gold)}>de la Luna 🌙</Center>
    <div style={{ position: "absolute", left: 540, top: 1640, translate: "-50% -50%" }}>
      <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}>
        <Logo size={200} />
      </div>
    </div>
  </AbsoluteFill>
);
