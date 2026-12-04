// Zentravelmed · Curiosidades de Turquía (2026-12-04). Checked facts (sources in voz-zen-turquia.json): Istanbul on
// both sides of the Bosphorus (Europe + Asia), Derinkuyu ~85 m deep and up to ~20,000 people with livestock, fairy
// chimneys = volcanic tuff carved by erosion, Pamukkale travertine from calcium-carbonate thermal water ("cotton
// castle"), Grand Bazaar: one of the largest and oldest covered markets, 60+ covered streets, thousands of shops.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-turquia.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg, Polaroid } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const TR = { red: "#E30A17", blue: "#0B2545", sand: "#F4E3C1", turq: "#5CE1E6" };
const NOR = { red: TR.red, blue: TR.blue };
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-turquia/${n}.jpg`;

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
  puente: "Jorge Láscar · CC BY 2.0",
  "bosforo-iss": "NASA · dominio público",
  estambul: "Mufeedtt213 · CC BY-SA 4.0",
  derinkuyu: "Nevit Dilmen · CC BY-SA 3.0",
  derinkuyu2: "Bjørn Christian Tørrissen · CC BY-SA 3.0",
  globos: "MusikAnimal · CC BY-SA 4.0",
  "globos-v": "José Luiz · CC BY-SA 3.0",
  chimeneas: "Slyronit · CC BY-SA 4.0",
  pamukkale: "A.Savin · FAL",
  bazar: "Jorge Franganillo · CC BY 4.0",
  bazar2: "Jorge Franganillo · CC BY 4.0",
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
const M0 = ["está"];
const EuropaAsia: React.FC = () => {
  return (
    <AbsoluteFill>
      <FotoBg src={ph("estambul")} s0={1.4} s1={1.5} x0={6} x1={-6} />
      <Text3D text="¿Sabías que…" y={250} size={116} color="#FFFFFF" side={TR.red} at={0} enter="drop" />
      <Chip text="☕ desayunas en EUROPA" x={540} y={760} a={at(0, "desayunar") - 4} />
      <Chip text="🍽️ almuerzas en ASIA" x={540} y={900} a={at(0, "almorzar") - 4} color={TR.red} fg="#FFFFFF" />
      <Credit text={credit("estambul")} />
    </AbsoluteFill>
  );
};
const Turquia: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("globos")} s0={1.3} s1={1.45} />
    <Title text="TURQUÍA 🇹🇷" sub="curiosidades reales" />
    <Credit text={credit("globos")} />
  </AbsoluteFill>
);

// ---------- Istanbul ----------
const M1 = ["el", "una"];
const Estambul: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("puente")} s0={1.5} s1={1.65} />
    <Title text="Estambul" sub="la ciudad de dos continentes" />
    <Credit text={credit("puente")} />
  </AbsoluteFill>
);
const Satelite: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("bosforo-iss")} s0={1.0} s1={1.25} dim={0.1} />
      <Chip text="estrecho del Bósforo 🌊" x={540} y={1200} a={at(1, "bósforo", startsAt(1, M1)[1]) - 6} color={TR.turq} />
      <Center top={300} style={{ ...big(84), opacity: pop(f, 4, 10) }}>la parte en dos ✂️</Center>
      <Credit text={credit("bosforo-iss")} />
    </AbsoluteFill>
  );
};
const Orillas: React.FC = () => {
  const t0 = startsAt(1, M1)[2];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("puente")} s0={1.15} s1={1.2} />
      <Chip text="una orilla: EUROPA 🇪🇺" x={540} y={800} a={at(1, "europa", t0) - 4} />
      <Chip text="la otra: ASIA 🌏" x={540} y={940} a={at(1, "asia", t0) - 4} color={TR.red} fg="#FFFFFF" />
      <Center top={300} style={big(80)}>una ciudad,</Center>
      <Center top={400} style={big(86, TR.turq)}>dos continentes</Center>
      <Credit text={credit("puente")} />
    </AbsoluteFill>
  );
};

// ---------- Derinkuyu ----------
const M2 = ["baja", "y"];
const T2 = startsAt(2, M2);
const Derinkuyu: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("derinkuyu2")} s0={1.3} s1={1.5} />
    <Title text="Derinkuyu" sub="una ciudad bajo tierra" />
    <Credit text={credit("derinkuyu2")} />
  </AbsoluteFill>
);
const Profundidad: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "85", T2[1]) - 8;
  const d = interpolate(f, [a, a + 34], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("derinkuyu")} s0={1.05} s1={1.25} y0={-4} y1={4} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,0) 30%, rgba(0,0,0,${0.6 * d}) 100%)` }} />
      <div style={{ position: "absolute", left: 90, top: 640, width: 16, height: 880 * d, background: TR.sand, borderRadius: 8 }} />
      <div style={{ position: "absolute", left: 60, top: 640 + 880 * d, fontSize: 70, translate: "0 -50%" }}>⬇️</div>
      <Center top={330} style={{ ...big(200, TR.sand), opacity: f >= a ? 1 : 0 }}>{Math.round(85 * d)} m</Center>
      <Center top={540} style={{ ...big(64), opacity: f >= a ? 1 : 0 }}>bajo tierra 🕳️</Center>
      <Credit text={credit("derinkuyu")} />
    </AbsoluteFill>
  );
};
const Personas: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[2];
  const a = at(2, "20000", t0) - 6;
  const n = Math.round(20000 * interpolate(f, [a, a + 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const b = at(2, "animales", t0) - 6;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("derinkuyu2")} s0={1.2} s1={1.3} blur={6} dim={0.4} />
      <Center top={300} style={big(70)}>podía refugiar hasta</Center>
      <Center top={400} style={{ ...big(170, TR.sand), opacity: f >= a ? 1 : 0 }}>{n.toLocaleString("es-CO")}</Center>
      <Center top={590} style={{ ...big(70), opacity: f >= a ? 1 : 0 }}>personas 👥</Center>
      <div style={{ position: "absolute", left: 120, right: 120, top: 760, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
        {Array.from({ length: 48 }, (_, k) => (
          <svg key={k} width={56} height={80} viewBox="0 0 56 80" style={{ scale: String(pop(f, a + k * 0.5, 6)) }}>
            <circle cx={28} cy={16} r={13} fill={TR.sand} />
            <path d="M 8 78 L 8 46 Q 8 32 28 32 Q 48 32 48 46 L 48 78 Z" fill={TR.sand} />
          </svg>
        ))}
      </div>
      <Chip text="…con sus animales 🐐🐑" x={540} y={1300} a={b} color={TR.sand} />
      <Credit text={credit("derinkuyu2")} />
    </AbsoluteFill>
  );
};

// ---------- Cappadocia ----------
const M3 = ["formó", "y"];
const T3 = startsAt(3, M3);
// 2D animation: volcanic ash piles up as a layer, then erosion carves it into capped cones.
const Erosion: React.FC = () => {
  const f = useCurrentFrame();
  const fall = interpolate(f, [0, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const er = interpolate(f, [at(3, "gastada") - 4, at(3, "gastada") + 60], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const base = 1450;
  const H = 520 * fall;
  const cones = [140, 400, 680, 940];
  const sp = 270;
  const pts: string[] = [];
  for (let x = 0; x <= 1080; x += 10) {
    const dist = Math.min(...cones.map((c) => Math.abs(x - c))) / (sp / 2);
    const h = H * (1 - er * Math.min(1, Math.pow(Math.min(1, dist) * 1.15, 1.4)));
    pts.push(`${x},${base - h}`);
  }
  const path = `M 0 ${base} L ${pts.join(" L ")} L 1080 ${base} Z`;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F6C28B 0%, #FBE7C6 70%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* volcano far away throwing ash */}
        <path d="M 760 900 L 900 640 L 960 640 L 1080 900 Z" fill="#8C6E5D" opacity={1 - er} />
        {Array.from({ length: 30 }, (_, k) => {
          const t = ((f + k * 5) % 40) / 40;
          return <circle key={k} cx={930 - t * (200 + (k * 53) % 700)} cy={620 - Math.sin(t * Math.PI) * 220 + t * 500} r={10 + (k % 4) * 4} fill="#9E9690" opacity={(1 - er) * (1 - t) * 0.8} />;
        })}
        <path d={path} fill="#E8D3B0" stroke="#B89A72" strokeWidth={5} />
        {cones.map((c, k) => (
          <ellipse key={k} cx={c} cy={base - H + 6} rx={48} ry={26} fill="#6E5A4A" opacity={interpolate(er, [0.5, 0.9], [0, 1], clamp)} />
        ))}
        <rect x={0} y={base} width={1080} height={470} fill="#C9A77A" />
      </svg>
      <Center top={290} style={big(72, TR.blue)}>{er > 0.15 ? "la erosión la talló… 🌬️" : "ceniza de volcanes 🌋"}</Center>
      <Center top={1700} style={{ fontFamily: sans, fontWeight: 800, fontSize: 46, color: "#FBE7C6" }}>toba volcánica = ceniza endurecida</Center>
    </AbsoluteFill>
  );
};
const Chimeneas: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("chimeneas")} s0={1.15} s1={1.3} pos="70% 50%" />
    <Title text="Chimeneas de hadas" sub="Capadocia · UNESCO" />
    <Credit text={credit("chimeneas")} />
  </AbsoluteFill>
);
const Globos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("globos-v")} s0={1.05} s1={1.2} y0={2} y1={-2} />
      <Center top={330} style={{ ...big(84), opacity: pop(f, 0, 10) }}>al amanecer…</Center>
      <Center top={430} style={{ ...big(90, "#FFD27A"), opacity: pop(f, at(3, "globos", T3[2]) - 6, 10) }}>¡cielo de globos! 🎈</Center>
      <Credit text={credit("globos-v")} />
    </AbsoluteFill>
  );
};

// ---------- Pamukkale ----------
const M4 = ["por"];
const Pamukkale: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("pamukkale")} s0={1.3} s1={1.45} x0={-2} x1={2} />
    <Title text="Pamukkale" sub="terrazas de travertino" />
    <Chip text="💧 agua termal" x={540} y={1050} a={at(4, "agua") - 4} color={TR.turq} />
    <Chip text="+ carbonato de calcio" x={540} y={1180} a={at(4, "carbonato") - 4} />
    <Chip text="= terrazas blancas ✨" x={540} y={1310} a={at(4, "terrazas") - 4} color={TR.blue} fg="#FFFFFF" />
    <Credit text={credit("pamukkale")} />
  </AbsoluteFill>
);
const Algodon: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(4, M4)[1];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("pamukkale")} s0={1.5} s1={1.65} x0={4} x1={0} pos="30% 50%" />
      <Center top={300} style={big(78)}>Pamukkale =</Center>
      <Center top={400} style={{ ...big(92, "#FFFFFF"), scale: String(pop(f, at(4, "castillo", t0) - 4, 12)) }}>“castillo de algodón”</Center>
      <Center top={540} style={{ fontSize: 110, scale: String(pop(f, at(4, "algodón", t0) - 2, 10)) }}>🏰☁️</Center>
      <Credit text={credit("pamukkale")} />
    </AbsoluteFill>
  );
};

// ---------- Grand Bazaar ----------
const M5 = ["uno", "mundo"];
const T5 = startsAt(5, M5);
const Bazar: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("bazar2")} s0={1.3} s1={1.45} />
    <Title text="Gran Bazar" sub="Estambul" />
    <Credit text={credit("bazar2")} />
  </AbsoluteFill>
);
const Antiguo: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(5, "grandes", T5[1]) - 6;
  const sc = interpolate(f, [a, a + 6], [2.4, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("bazar")} s0={1.4} s1={1.55} />
      <Center top={320} style={big(72)}>uno de los mercados cubiertos</Center>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", rotate: "-6deg", scale: String(sc), opacity: f >= a ? 1 : 0, border: `10px solid ${TR.red}`, borderRadius: 24, padding: "14px 34px", background: "rgba(255,255,255,0.92)", textAlign: "center" }}>
        <div style={label(56, TR.red)}>MÁS GRANDES</div>
        <div style={label(56, TR.red)}>Y ANTIGUOS</div>
        <div style={label(40, TR.blue)}>DEL MUNDO 🌍</div>
      </div>
      <Credit text={credit("bazar")} />
    </AbsoluteFill>
  );
};
const Calles: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T5[2];
  const a = at(5, "60", t0) - 8;
  const n = Math.round(60 * interpolate(f, [a, a + 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("bazar2")} s0={1.15} s1={1.25} blur={5} dim={0.35} />
      <Center top={330} style={{ ...big(190, "#FFD27A"), opacity: f >= a ? 1 : 0 }}>+{n}</Center>
      <Center top={540} style={{ ...big(70), opacity: f >= a ? 1 : 0 }}>calles techadas</Center>
      <Chip text="🛍️ ¡miles de tiendas!" x={540} y={900} a={at(5, "miles", t0) - 4} color={TR.red} fg="#FFFFFF" size={60} />
      <Credit text={credit("bazar2")} />
    </AbsoluteFill>
  );
};

// ---------- Close ----------
const M6 = ["en", "síguenos"];
const T6 = startsAt(6, M6);
const Pregunta: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${TR.sand} 0%, #F7C59F 100%)` }}>
    <Polaroid src={ph("puente")} x={300} y={720} w={380} h={280} rot={-7} at={0} caption="Estambul" seed="p1" />
    <Polaroid src={ph("derinkuyu2")} x={780} y={700} w={380} h={280} rot={6} at={3} caption="Derinkuyu" seed="p2" />
    <Polaroid src={ph("globos")} x={300} y={1120} w={380} h={280} rot={5} at={6} caption="Capadocia" seed="p3" />
    <Polaroid src={ph("pamukkale")} x={780} y={1100} w={380} h={280} rot={-5} at={9} caption="Pamukkale" seed="p4" />
    <Polaroid src={ph("bazar")} x={540} y={1450} w={380} h={280} rot={-2} at={12} caption="Gran Bazar" seed="p5" />
    <Center top={290} style={big(84, TR.blue)}>¿cuál te sorprendió</Center>
    <Center top={390} style={big(90, TR.red)}>más? 👇</Center>
  </AbsoluteFill>
);
const Plan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("globos")} s0={1.2} s1={1.3} blur={8} dim={0.35} />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={320} />
        </div>
      </div>
      <Center top={300} style={big(70)}>te ayudamos a planear</Center>
      <Center top={400} style={big(76, ZEN.lime)}>tu viaje a Turquía 🇹🇷</Center>
      <Credit text={credit("globos")} />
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
    <div style={{ background: NOR.red, borderRadius: 999, padding: "4px 14px", ...label(22) }}>🇹🇷 CURIOSIDADES · TURQUÍA</div>
  </div>
);

const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-turquia",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(11,37,69,0.85)", base: "#0B0B10" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [EuropaAsia, Turquia], M0) },
    { name: "Estambul", shots: shotsOf(1, [Estambul, Satelite, Orillas], M1) },
    { name: "Derinkuyu", shots: shotsOf(2, [Derinkuyu, Profundidad, Personas], M2) },
    { name: "Capadocia", shots: shotsOf(3, [Erosion, Chimeneas, Globos], M3) },
    { name: "Pamukkale", shots: shotsOf(4, [Pamukkale, Algodon], M4) },
    { name: "Gran Bazar", shots: shotsOf(5, [Bazar, Antiguo, Calles], M5) },
    {
      name: "Cierre",
      shots: [
        { C: Pregunta, w: T6[1] / RATE },
        { C: Plan, w: (T6[2] - T6[1]) / RATE },
        { C: Siguenos, w: CLOSE_S - T6[2] / RATE },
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
  { at: wordFrame(0, "desayunar"), file: "eday/burbuja", vol: 0.4 },
  { at: wordFrame(0, "almorzar"), file: "eday/burbuja", vol: 0.4 },
  { at: wordFrame(0, "está"), file: "eday/riser", vol: 0.3 },
  { at: Base.starts[1] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(1, "bósforo"), file: "zen/agua", vol: 0.35, dur: 60 },
  { at: Base.starts[2] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(2, "85") - 8, file: "eday/polvo", vol: 0.4, dur: 60 },
  { at: wordFrame(2, "20000") - 6, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(3, "ceniza"), file: "zen/volcan", vol: 0.35, dur: 70 },
  { at: wordFrame(3, "gastada"), file: "top10/desierto", vol: 0.3, dur: 80 },
  { at: wordFrame(3, "globos"), file: "top10/whoosh", vol: 0.35 },
  { at: Base.starts[4] + 2, file: "zen/agua", vol: 0.35, dur: 60 },
  { at: wordFrame(4, "castillo"), file: "eday/tap", vol: 0.45 },
  { at: Base.starts[5] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(5, "grandes") - 6, file: "eday/sello", vol: 0.55 },
  { at: wordFrame(5, "miles"), file: "eday/monedas", vol: 0.4 },
  { at: Base.starts[6] + 2, file: "eday/papel", vol: 0.4 },
  { at: wordFrame(6, "síguenos"), file: "eday/burbuja", vol: 0.55 },
];

export const ZenTurquia = {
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

export const MiniZenTurquia: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(ph("globos-v"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(11,37,69,0.8) 0%, rgba(0,0,0,0) 45%, rgba(11,37,69,0.5) 100%)" }} />
    <Center top={180} style={{ ...label(50), letterSpacing: 4 }}>CURIOSIDADES DE VIAJES</Center>
    <Center top={270} style={big(160)}>TURQUÍA 🇹🇷</Center>
    <Center top={450} style={big(84, "#FFD27A")}>5 datos reales</Center>
    <div style={{ position: "absolute", left: 540, top: 1640, translate: "-50% -50%" }}>
      <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}>
        <Logo size={200} />
      </div>
    </div>
  </AbsoluteFill>
);
