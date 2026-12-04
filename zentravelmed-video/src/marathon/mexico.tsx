// Zentravelmed · Curiosidades de México (2026-12-04). Checked facts (sources in voz-zen-mexico.json): Mexico City was
// built on an old lake and sinks 20+ cm a year in some zones, Chichén Itzá's equinox serpent of light and shadow, the
// ring of cenotes over the rim of the Chicxulub crater, monarch butterflies flying ~4,000 km to winter in Mexico's forests.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-mexico.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg, Polaroid } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const TR = { red: "#CE1126", blue: "#0E2A1E", sand: "#F6E7C8", turq: "#4FD1C5", gold: "#F2B134", green: "#006847", orange: "#F08A24" };
const NOR = { red: TR.red, blue: TR.blue };
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-mexico/${n}.jpg`;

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
  cdmx: "victorgrigas · CC BY-SA 3.0",
  cdmx2: "Cvmontuy · CC BY-SA 4.0",
  serpiente: "Bjørn Christian Tørrissen · CC BY-SA 3.0",
  castillo: "Fcb981 · CC BY-SA 3.0",
  cenote: "Shinya Suzuki · CC BY 2.0",
  cenote2: "Shinya Suzuki · CC BY 2.0",
  chicxulub: "Milan Studio · dominio público",
  monarcas: "U.S. Fish and Wildlife Service · dominio público",
  "monarcas-vuelo": "U.S. Fish and Wildlife Service · dominio público",
  monarca: "Rhododendrites · CC BY-SA 4.0",
  "mapa-mundo": "NASA · dominio público",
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



// ---------- Hook ----------
const M0 = ["y"];
const Hunde: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(0, "hunde") - 4;
  const d = interpolate(f, [a, a + 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, translate: `0 ${d * 60}px` }}>
        <FotoBg src={ph("cdmx")} s0={1.1} s1={1.2} />
      </div>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,${0.5 * d}) 100%)` }} />
      <Text3D text="¿Sabías que…" y={250} size={116} color="#FFFFFF" side={TR.green} at={0} enter="drop" />
      <Center top={480} style={{ ...big(100, TR.gold), opacity: pop(f, a, 10) }}>…se hunde ⬇️</Center>
      <Chip text="varios cm cada año" x={540} y={680} a={at(0, "varios") - 4} color={TR.red} fg="#FFFFFF" />
      <Credit text={credit("cdmx")} />
    </AbsoluteFill>
  );
};
const Mexico: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("castillo")} s0={1.5} s1={1.65} pos="50% 50%" />
    <Title text="MÉXICO 🇲🇽" sub="curiosidades reales" />
    <Credit text={credit("castillo")} />
  </AbsoluteFill>
);

// ---------- Mexico City ----------
const M1 = ["se", "y"];
const T1 = startsAt(1, M1);
const Cdmx: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("cdmx2")} s0={1.9} s1={2.1} />
    <Title text="Ciudad de México" sub="la capital" />
    <Credit text={credit("cdmx2")} />
  </AbsoluteFill>
);
// 2D animation: an old lake with an island; the city spreads over it and the lake dries.
const Lago: React.FC = () => {
  const f = useCurrentFrame();
  const city = interpolate(f, [at(1, "antiguo", T1[1]) - 2, at(1, "lago", T1[1]) + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const blocks = Array.from({ length: 70 }, (_, k) => ({ x: 120 + ((k * 137) % 840), y: 760 + ((k * 89) % 560), d: (k % 10) / 10 }));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #CFE7D6 0%, #A9C99C 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <ellipse cx={540} cy={1040} rx={470} ry={330} fill={`rgb(${Math.round(47 + 120 * city)},${Math.round(127 + 30 * city)},${Math.round(184 - 100 * city)})`} />
        <ellipse cx={520} cy={1020} rx={90} ry={60} fill="#D9C08E" />
        <rect x={505} y={985} width={30} height={30} fill="#8A5A2B" />
        {blocks.map((b, k) => {
          const p = interpolate(city, [b.d * 0.6, b.d * 0.6 + 0.4], [0, 1], clamp);
          return <rect key={k} x={b.x} y={b.y - 40 * p} width={46} height={40 * p} fill="#6E6A66" stroke="#4A4743" strokeWidth={2} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 540, top: 690, translate: "-50% 0", ...label(42, "#FFFFFF"), textShadow: "0 2px 8px #1B4F72", opacity: 1 - city }}>🌊 antiguo lago de Texcoco</div>
      <div style={{ position: "absolute", left: 540, top: 1400, translate: "-50% 0", ...label(40, TR.blue), opacity: 1 - city }}>🏝️ isla de Tenochtitlan</div>
      <Center top={290} style={big(76, TR.blue)}>se construyó sobre</Center>
      <Center top={390} style={big(82, "#1B6FA8")}>un antiguo lago 🌊</Center>
    </AbsoluteFill>
  );
};
const Hundimiento: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T1[2];
  const a = at(1, "20", t0) - 8;
  const n = Math.round(20 * interpolate(f, [a, a + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("cdmx")} s0={1.3} s1={1.4} y0={0} y1={3} dim={0.25} />
      <Center top={300} style={big(70)}>en algunas zonas</Center>
      <Center top={420} style={{ ...big(190, TR.gold), opacity: f >= a ? 1 : 0 }}>+{n} cm</Center>
      <Center top={620} style={{ ...big(70), opacity: f >= a ? 1 : 0 }}>al año ⬇️</Center>
      <Credit text={credit("cdmx")} />
    </AbsoluteFill>
  );
};

// ---------- Chichén Itzá ----------
const M2 = ["la", "baja"];
const Castillo: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("castillo")} s0={1.4} s1={1.55} pos="50% 50%" />
    <Title text="Chichén Itzá" sub="equinoccios: marzo y septiembre" />
    <Credit text={credit("castillo")} />
  </AbsoluteFill>
);
// 2D animation: triangles of sunlight appear one by one down the staircase edge, forming a serpent body.
const Serpiente: React.FC = () => {
  const f = useCurrentFrame();
  const steps = 9;
  const top = 640;
  const bottom = 1320;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F7C873 0%, #E9894A 60%, #5B3A29 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: steps }, (_, k) => {
          const y = bottom - (k + 1) * ((bottom - top) / steps);
          const w = 820 - k * 70;
          return <rect key={k} x={540 - w / 2} y={y} width={w} height={(bottom - top) / steps} fill={k % 2 ? "#8C7A62" : "#9A876C"} stroke="#5E5040" strokeWidth={3} />;
        })}
        <rect x={470} y={top - 90} width={140} height={90} fill="#8C7A62" stroke="#5E5040" strokeWidth={3} />
        {/* staircase */}
        <polygon points={`500,${top} 580,${top} 640,${bottom} 440,${bottom}`} fill="#B5A285" stroke="#5E5040" strokeWidth={3} />
        {/* balustrade in shadow */}
        <polygon points={`430,${bottom} 500,${top} 486,${top} 400,${bottom}`} fill="#3A2E24" />
        {Array.from({ length: 7 }, (_, k) => {
          const p = pop(f, 6 + k * 6, 8);
          const y1 = top + 20 + k * 90;
          const x = 486 - ((y1 - top) / (bottom - top)) * 86;
          return <polygon key={k} points={`${x + 14},${y1} ${x - 2},${y1 + 70} ${x + 26},${y1 + 70}`} fill="#FFE27A" opacity={p} style={{ filter: "drop-shadow(0 0 8px #FFD23F)" }} />;
        })}
        <ellipse cx={398} cy={bottom + 20} rx={44} ry={30} fill="#6E5A44" opacity={pop(f, 50, 8)} />
      </svg>
      <div style={{ position: "absolute", left: 300, top: bottom + 60, ...label(40, "#FFFFFF"), opacity: pop(f, 50, 8) }}>🐍 cabeza de serpiente</div>
      <Center top={290} style={big(76)}>luz y sombra dibujan</Center>
      <Center top={390} style={big(82, "#FFE27A")}>una serpiente 🐍</Center>
    </AbsoluteFill>
  );
};
const SerpienteFoto: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("serpiente")} s0={1.4} s1={1.6} pos="40% 50%" dim={0.05} />
    <Center top={300} style={big(80)}>que baja por</Center>
    <Center top={400} style={big(84, "#FFE27A")}>la escalera ✨</Center>
    <Credit text={credit("serpiente")} />
  </AbsoluteFill>
);

// ---------- Cenotes ----------
const M3 = ["sobre", "asteroide"];
const T3 = startsAt(3, M3);
const Cenote: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("cenote2")} s0={1.1} s1={1.25} y0={-2} y1={2} />
    <Title text="Cenotes" sub="Yucatán" />
    <Chip text="¡cientos en un anillo! ⭕" x={540} y={1150} a={at(3, "cientos") - 4} color={TR.turq} />
    <Credit text={credit("cenote2")} />
  </AbsoluteFill>
);
const Anillo: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#0B2A3A" }}>
      <Img src={staticFile(ph("chicxulub"))} style={{ position: "absolute", left: 40, top: 560, width: 1000, height: 1000, objectFit: "cover", borderRadius: 24, scale: String(1 + 0.08 * p) }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      </svg>
      <Chip text="⚪ puntos blancos = cenotes" x={540} y={1700} a={10} />
      <Center top={290} style={big(70)}>el borde del cráter</Center>
      <Center top={385} style={big(80, TR.gold)}>de Chicxulub ☄️</Center>
      <Credit text={credit("chicxulub")} />
    </AbsoluteFill>
  );
};
// 2D animation: an asteroid streaks in and hits; flash; dinosaurs fade.
const Asteroide: React.FC = () => {
  const f = useCurrentFrame();
  const hit = 22;
  const p = interpolate(f, [0, hit], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const flash = interpolate(f, [hit, hit + 4, hit + 30], [0, 1, 0], clamp);
  const after = interpolate(f, [hit, hit + 20], [0, 1], clamp);
  const dino = interpolate(f, [at(3, "dinosaurios", T3[2]) - 4, at(3, "dinosaurios", T3[2]) + 20], [1, 0.15], clamp);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #120A1F 0%, #3B1D2E ${60 + after * 20}%, #8A3B1D 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <ellipse cx={540} cy={2100} rx={1100} ry={560} fill="#2F5E3A" />
        {after > 0 ? <circle cx={540} cy={1560} r={60 + after * 260} fill="none" stroke="#FFB15C" strokeWidth={16 * (1 - after) + 2} opacity={1 - after * 0.6} /> : null}
        <line x1={980 - 440 * p + 120} y1={300 + 1260 * p - 260} x2={980 - 440 * p} y2={300 + 1260 * p} stroke="#FFD27A" strokeWidth={20} strokeLinecap="round" opacity={1 - after} />
        <circle cx={980 - 440 * p} cy={300 + 1260 * p} r={40} fill="#C2A27A" stroke="#FFF0C2" strokeWidth={6} opacity={1 - after} />
      </svg>
      <div style={{ position: "absolute", left: 160, top: 1420, fontSize: 140, opacity: dino, scale: "-1 1" }}>🦖</div>
      <div style={{ position: "absolute", right: 150, top: 1450, fontSize: 120, opacity: dino }}>🦕</div>
      <AbsoluteFill style={{ background: "#FFF6D8", opacity: flash }} />
      <Center top={290} style={big(76)}>el del asteroide que</Center>
      <Center top={385} style={big(76, TR.orange)}>acabó con los dinosaurios</Center>
    </AbsoluteFill>
  );
};

// ---------- Monarch butterflies ----------
const M4 = ["viajan", "para"];
const T4 = startsAt(4, M4);
const Monarca: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("monarca")} s0={1.3} s1={1.45} pos="65% 50%" />
    <Title text="Mariposa monarca" sub="millones cada año" a={at(4, "millones") - 8} />
    <Credit text={credit("monarca")} />
  </AbsoluteFill>
);
const Viaje: React.FC = () => {
  const f = useCurrentFrame();
  const W = 5400;
  const H = 2700;
  const px = (lon: number) => 540 + (lon + 90) * 15;
  const py = (lat: number) => 1000 - (lat - 32) * 15;
  const ox = px(-180);
  const oy = py(90);
  const A = { x: px(-80), y: py(45) };
  const B = { x: px(-100.2), y: py(19.6) };
  const C = { x: (A.x + B.x) / 2 + 260, y: (A.y + B.y) / 2 };
  const p = interpolate(f, [4, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const q = (t: number) => ({ x: (1 - t) ** 2 * A.x + 2 * (1 - t) * t * C.x + t ** 2 * B.x, y: (1 - t) ** 2 * A.y + 2 * (1 - t) * t * C.y + t ** 2 * B.y });
  const b = q(p);
  const a = at(4, "4000", T4[1]) - 8;
  const n = Math.round(4000 * interpolate(f, [a, a + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: "#0E3A5A", overflow: "hidden" }}>
      <Img src={staticFile(ph("mapa-mundo"))} style={{ position: "absolute", left: ox, top: oy, width: W, height: H }} />
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.15)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${A.x} ${A.y} Q ${C.x} ${C.y} ${B.x} ${B.y}`} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={6} strokeDasharray="14 12" />
        <path d={`M ${A.x} ${A.y} Q ${C.x} ${C.y} ${B.x} ${B.y}`} fill="none" stroke={TR.orange} strokeWidth={10} strokeDasharray="2000" strokeDashoffset={2000 * (1 - p)} />
        <circle cx={A.x} cy={A.y} r={14} fill="#FFFFFF" />
        <circle cx={B.x} cy={B.y} r={16} fill={TR.orange} stroke="#FFFFFF" strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: b.x, top: b.y, translate: "-50% -50%", fontSize: 80 }}>🦋</div>
      <div style={{ position: "absolute", left: A.x + 24, top: A.y - 70, ...label(42), textShadow: "0 2px 8px #000" }}>Canadá</div>
      <div style={{ position: "absolute", left: B.x - 40, top: B.y + 30, ...label(42), textShadow: "0 2px 8px #000", opacity: pop(f, 60, 8) }}>México</div>
      <Center top={260} style={{ ...big(170, TR.orange), opacity: f >= a ? 1 : 0 }}>~{n.toLocaleString("es-CO")} km</Center>
      <Center top={450} style={big(60)}>volando 🦋</Center>
      <Credit text={credit("mapa-mundo")} />
    </AbsoluteFill>
  );
};
const Bosque: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("monarcas")} s0={1.05} s1={1.2} y0={2} y1={-2} />
    <Center top={300} style={big(80)}>a pasar el invierno</Center>
    <Center top={400} style={big(80, TR.orange)}>en los bosques</Center>
    <Center top={500} style={big(80, TR.orange)}>de México 🌲</Center>
    <Credit text={credit("monarcas")} />
  </AbsoluteFill>
);

// ---------- Close ----------
const M5 = ["en", "síguenos"];
const T5 = startsAt(5, M5);
const Pregunta: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${TR.sand} 0%, #F2C38B 100%)` }}>
    <Polaroid src={ph("cdmx2")} x={300} y={720} w={380} h={280} rot={-7} at={0} caption="Ciudad de México" seed="p1" />
    <Polaroid src={ph("serpiente")} x={780} y={700} w={380} h={280} rot={6} at={3} caption="Chichén Itzá" seed="p2" />
    <Polaroid src={ph("cenote2")} x={300} y={1120} w={330} h={330} rot={5} at={6} caption="Cenotes" seed="p3" />
    <Polaroid src={ph("monarcas")} x={780} y={1100} w={330} h={330} rot={-5} at={9} caption="Monarcas" seed="p4" />
    <Center top={290} style={big(84, TR.blue)}>¿cuál te sorprendió</Center>
    <Center top={390} style={big(90, TR.red)}>más? 👇</Center>
  </AbsoluteFill>
);
const Plan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("castillo")} s0={1.2} s1={1.3} blur={8} dim={0.35} />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={320} />
        </div>
      </div>
      <Center top={300} style={big(70)}>te ayudamos a planear</Center>
      <Center top={400} style={big(76, ZEN.lime)}>tu viaje a México 🇲🇽</Center>
      <Credit text={credit("castillo")} />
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
    <div style={{ background: NOR.red, borderRadius: 999, padding: "4px 14px", ...label(22) }}>🇲🇽 CURIOSIDADES · MÉXICO</div>
  </div>
);

const CLOSE_S = (Math.ceil(((voice.seconds[5] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-mexico",
  rate: RATE,
  listOf: 1,
  giftStep: 5,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(14,42,30,0.85)", base: "#0B0B10" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Hunde, Mexico], M0) },
    { name: "Ciudad de México", shots: shotsOf(1, [Cdmx, Lago, Hundimiento], M1) },
    { name: "Chichén Itzá", shots: shotsOf(2, [Castillo, Serpiente, SerpienteFoto], M2) },
    { name: "Cenotes", shots: shotsOf(3, [Cenote, Anillo, Asteroide], M3) },
    { name: "Mariposas", shots: shotsOf(4, [Monarca, Viaje, Bosque], M4) },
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
  { at: wordFrame(0, "hunde") - 4, file: "eday/zoom", vol: 0.35 },
  { at: wordFrame(0, "y"), file: "eday/riser", vol: 0.3 },
  { at: Base.starts[1] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(1, "lago"), file: "zen/agua", vol: 0.35, dur: 60 },
  { at: wordFrame(1, "20") - 8, file: "eday/golpe", vol: 0.4 },
  { at: Base.starts[2] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(2, "la", 3) + 4, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(2, "baja"), file: "top10/desierto", vol: 0.25, dur: 60 },
  { at: Base.starts[3] + 2, file: "zen/agua", vol: 0.35, dur: 60 },
  { at: wordFrame(3, "asteroide") + 22, file: "top10/boom", vol: 0.45 },
  { at: Base.starts[4] + 2, file: "eday/burbuja", vol: 0.35 },
  { at: wordFrame(4, "viajan"), file: "top10/whoosh", vol: 0.35 },
  { at: wordFrame(4, "para"), file: "top10/viento-nieve", vol: 0.2, dur: 70 },
  { at: Base.starts[5] + 2, file: "eday/papel", vol: 0.4 },
  { at: wordFrame(5, "síguenos"), file: "eday/burbuja", vol: 0.55 },
];

export const ZenMexico = {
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

export const MiniZenMexico: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(ph("castillo"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,42,30,0.85) 0%, rgba(0,0,0,0) 45%, rgba(14,42,30,0.55) 100%)" }} />
    <Center top={180} style={{ ...label(50), letterSpacing: 4 }}>CURIOSIDADES DE VIAJES</Center>
    <Center top={270} style={big(160)}>MÉXICO 🇲🇽</Center>
    <Center top={450} style={big(76, TR.gold)}>una ciudad que se hunde</Center>
    <div style={{ position: "absolute", left: 540, top: 1640, translate: "-50% -50%" }}>
      <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}>
        <Logo size={200} />
      </div>
    </div>
  </AbsoluteFill>
);
