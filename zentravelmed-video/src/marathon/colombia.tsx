// Zentravelmed · Curiosidades de viajes #2: Colombia (2026-12-03). Five real, checked facts (sources in the voz json):
// Salt Cathedral of Zipaquirá (~180 m underground, 16 m cross), most bird species in the world (1,968, CCRO) and the
// Global Big Day, Las Lajas built inside a canyon (~100 m from the bottom), Piedra del Peñol (~700 steps), and the
// humpback whales that travel ~8,000 km from Antarctica (July–October). Style D: real Wikimedia photos animated on top.
// Series watermark top-right the whole video.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-colombia.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg, Marker, Polaroid } from "../estilos/fotos";
import { hand } from "../estilos/papel";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-colombia/${n}.jpg`;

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
  "sal-cruz": "Valefruit · CC BY-SA 3.0",
  "sal-angel": "Yulieth fuentes · CC BY-SA 4.0",
  lajas: "Diego Delso · CC BY-SA 4.0",
  "lajas-vertical": "Diego Delso · CC BY-SA 4.0",
  gallito: "Charles J. Sharp · CC BY-SA 4.0",
  "guatape-piedra": "Sebastian Reategui · CC0",
  "guatape-dron": "Juan Gómez · CC BY 2.0",
  ballena: "Giles Laurent · CC BY-SA 4.0",
  "ballena-salto": "Giles Laurent · CC BY-SA 4.0",
  "mapa-mundo": "NASA · dominio público",
};
const credit = (...ns: string[]) => `${ns.map((n) => CR[n]).join(" · ")} · Wikimedia Commons`;

const Card: React.FC<{ n: number; title: string; a?: number }> = ({ n, title, a = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 12);
  return (
    <div style={{ position: "absolute", left: 540, top: 340, translate: "-50% -50%", scale: String(p), display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: 1000 }}>
      <div style={{ background: ZEN.lime, borderRadius: 999, padding: "10px 30px", ...label(46, ZEN.greenDark) }}>CURIOSIDAD {n}/5</div>
      <div style={{ ...big(100), textAlign: "center" }}>{title}</div>
    </div>
  );
};
const Counter: React.FC<{ to: number; a: number; top: number; size?: number; color?: string; suffix?: string; dur?: number }> = ({ to, a, top, size = 200, color = ZEN.lime, suffix = "", dur = 26 }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [a, a + dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <Center top={top} style={{ ...big(size, color), opacity: f >= a ? 1 : 0 }}>{v.toLocaleString("es-CO")}{suffix}</Center>;
};

// ---------- Hook ----------
const MG = ["construida", "y"];
const Descenso: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(0, "180") - 6;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sal-cruz")} s0={1.6} s1={1.25} dur={130} />
      <Text3D text="¿Sabías que…" y={250} size={120} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="drop" />
      <Counter to={180} a={a} top={420} size={210} suffix=" m" />
      <Center top={650} style={{ ...big(70), opacity: f >= a ? 1 : 0 }}>bajo tierra ⬇️</Center>
      <Credit text={credit("sal-cruz")} />
    </AbsoluteFill>
  );
};
const Mina: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("sal-angel")} s0={1.15} s1={1.0} dur={70} pos="14% 60%" />
    <Center top={330} style={big(90, "#E8F4FF")}>¡una catedral dentro</Center>
    <Center top={440} style={big(90, ZEN.lime)}>de una mina de sal! 🧂</Center>
    <Credit text={credit("sal-angel")} />
  </AbsoluteFill>
);
const HayMas: React.FC = () => (
  <AbsoluteFill style={{ background: ZEN.greenDark }}>
    <Polaroid src={ph("lajas")} x={290} y={640} w={360} h={280} rot={-7} at={0} caption="?" seed="h1" />
    <Polaroid src={ph("gallito")} x={780} y={700} w={360} h={280} rot={6} at={3} caption="?" seed="h2" />
    <Polaroid src={ph("guatape-dron")} x={300} y={1120} w={360} h={280} rot={4} at={6} caption="?" seed="h3" />
    <Polaroid src={ph("ballena-salto")} x={770} y={1180} w={360} h={280} rot={-5} at={9} caption="?" seed="h4" />
    <Center top={230} style={{ fontFamily: hand, fontWeight: 700, fontSize: 90, color: ZEN.lime }}>y hay cosas más sorprendentes…</Center>
  </AbsoluteFill>
);

// ---------- 1. Zipaquirá ----------
const M1 = ["está", "y"];
const T1 = startsAt(1, M1);
const ZipaTitulo: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("sal-angel")} s0={1.0} s1={1.12} pos="16% 60%" />
    <Card n={1} title="Catedral de Sal de Zipaquirá" />
    <Credit text={credit("sal-angel")} />
  </AbsoluteFill>
);
const Tuneles: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("sal-angel")} s0={1.05} s1={1.25} pos="86% 70%" />
    <Center top={330} style={big(76)}>tallada en los túneles</Center>
    <Center top={430} style={big(76, ZEN.lime)}>de una mina de sal</Center>
    <Credit text={credit("sal-angel")} />
  </AbsoluteFill>
);
const Cruz: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(1, "16", T1[2]) - 8;
  const h = interpolate(f, [a, a + 26], [0, 820], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sal-cruz")} s0={1.15} s1={1.3} />
      <div style={{ position: "absolute", left: 150, top: 1360 - h, width: 18, height: h, background: ZEN.lime, borderRadius: 9 }} />
      {Array.from({ length: 9 }, (_, k) => (k * 100 < h ? <div key={k} style={{ position: "absolute", left: 130, top: 1360 - k * 100, width: 58, height: 6, background: ZEN.lime }} /> : null))}
      <Counter to={16} a={a} top={330} size={190} suffix=" m" />
      <Center top={540} style={{ ...big(64), opacity: f >= a ? 1 : 0 }}>mide su cruz ✝️</Center>
      <Credit text={credit("sal-cruz")} />
    </AbsoluteFill>
  );
};

// ---------- 2. Birds ----------
const M2 = ["colombia", "y"];
const T2 = startsAt(2, M2);
const AvesTitulo: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("gallito")} s0={1.3} s1={1.4} pos="55% 45%" />
    <Card n={2} title="País de las aves 🐦" />
    <Credit text={credit("gallito")} />
  </AbsoluteFill>
);
const Especies: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "casi", T2[1]) - 6;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("gallito")} s0={1.6} s1={1.9} pos="55% 40%" />
      <Center top={330} style={big(70)}>el país con más especies</Center>
      <Center top={420} style={big(70)}>de aves del mundo 🌎</Center>
      <Counter to={1968} a={a} top={1180} size={190} />
      <Center top={1390} style={{ ...label(40), opacity: f >= a ? 1 : 0, textShadow: "0 3px 8px #000" }}>especies registradas (CCRO)</Center>
      <Credit text={credit("gallito")} />
    </AbsoluteFill>
  );
};
const BigDay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("gallito")} s0={1.2} s1={1.3} blur={10} dim={0.4} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", fontSize: 320, scale: String(pop(f, 4, 14)), rotate: `${Math.sin(f / 6) * 5}deg` }}>🏆</div>
      <Center top={330} style={big(80, ZEN.lime)}>Global Big Day</Center>
      <Center top={440} style={big(64)}>el conteo mundial de aves</Center>
      <Center top={1180} style={{ ...big(72), opacity: pop(f, at(2, "varias", T2[2]) - 4, 10) }}>¡ganado varias veces!</Center>
      <Credit text={credit("gallito")} />
    </AbsoluteFill>
  );
};

// ---------- 3. Las Lajas ----------
const M3 = ["santuario", "sobre", "desde"];
const T3 = startsAt(3, M3);
const LajasTitulo: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("lajas")} s0={1.5} s1={1.35} />
    <Card n={3} title="Santuario de Las Lajas" />
    <Credit text={credit("lajas")} />
  </AbsoluteFill>
);
const Canon: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("lajas-vertical")} s0={1.0} s1={1.15} y0={-2} y1={2} />
    <Center top={330} style={big(80)}>construido dentro</Center>
    <Center top={430} style={big(80, ZEN.lime)}>de un cañón ⛰️</Center>
    <Credit text={credit("lajas-vertical")} />
  </AbsoluteFill>
);
const Puente: React.FC = () => {
  const t0 = T3[2];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("lajas")} s0={1.9} s1={2.1} pos="50% 70%" />
      <Marker kind="arrow" x={180} y={1450} to={[460, 1240]} at={at(3, "río", t0)} label="río Guáitara" color="#7FE3FF" />
      <Center top={330} style={big(84, ZEN.lime)}>¡como un puente! 🌉</Center>
      <Credit text={credit("lajas")} />
    </AbsoluteFill>
  );
};
const Altura: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(3, "100", T3[3]) - 10;
  const h = interpolate(f, [a, a + 26], [0, 900], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("lajas-vertical")} s0={1.15} s1={1.05} dur={90} />
      <div style={{ position: "absolute", right: 110, top: 1500 - h, width: 18, height: h, background: ZEN.lime, borderRadius: 9 }} />
      <Counter to={100} a={a} top={330} size={190} suffix=" m" />
      <Center top={540} style={{ ...big(60), opacity: f >= a ? 1 : 0 }}>desde el fondo del cañón</Center>
      <Credit text={credit("lajas-vertical")} />
    </AbsoluteFill>
  );
};

// ---------- 4. Peñol ----------
const M4 = ["una", "desde"];
const T4 = startsAt(4, M4);
const PenolTitulo: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("guatape-piedra")} s0={1.0} s1={1.15} y0={3} y1={-2} />
    <Card n={4} title="Piedra del Peñol" />
    <Credit text={credit("guatape-piedra")} />
  </AbsoluteFill>
);
const Escalones: React.FC = () => {
  const a = at(4, "700", T4[1]) - 8;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("guatape-piedra")} s0={1.4} s1={1.6} pos="75% 55%" />
      <Marker kind="circle" x={600} y={700} w={380} h={700} at={a} />
      <Counter to={700} a={a} top={330} size={190} />
      <Center top={540} style={big(64)}>escalones, más o menos 🧗</Center>
      <Credit text={credit("guatape-piedra")} />
    </AbsoluteFill>
  );
};
const Islas: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("guatape-dron")} s0={1.05} s1={1.25} y0={2} y1={-3} />
    <Center top={330} style={big(70)}>el embalse de Guatapé,</Center>
    <Center top={420} style={big(76, ZEN.lime)}>lleno de islas 🏝️</Center>
    <Credit text={credit("guatape-dron")} />
  </AbsoluteFill>
);

// ---------- 5. Whales ----------
const M5 = ["viajan", "para", "puedes"];

const BallenaTitulo: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("ballena-salto")} s0={1.5} s1={1.3} />
    <Card n={5} title="Ballenas jorobadas 🐋" />
    <Credit text={credit("ballena-salto")} />
  </AbsoluteFill>
);
// Equirectangular map: from Antarctica (Antarctic Peninsula) to the Colombian Pacific coast.
const MW = 5400;
const MH = 2700;
const mx = (lon: number) => ((lon + 180) / 360) * MW;
const my = (lat: number) => ((90 - lat) / 180) * MH;
const Viaje: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, 80], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const ax = mx(-62);
  const ay = my(-64);
  const bx = mx(-77.4);
  const by = my(5.7);
  const ox = 540 - (ax + bx) / 2;
  const oy = 960 - (ay + by) / 2;
  const wx = ax + (bx - ax) * p + Math.sin(p * Math.PI) * -140;
  const wy = ay + (by - ay) * p;
  const km = Math.round(p * 8000);
  return (
    <AbsoluteFill style={{ background: "#0B2A4A", overflow: "hidden" }}>
      <Img src={staticFile(ph("mapa-mundo"))} style={{ position: "absolute", left: ox, top: oy, width: MW, height: MH }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${ax + ox} ${ay + oy} Q ${(ax + bx) / 2 + ox - 280} ${(ay + by) / 2 + oy} ${wx + ox} ${wy + oy}`} fill="none" stroke={ZEN.lime} strokeWidth={8} strokeDasharray="20 14" />
      </svg>
      <div style={{ position: "absolute", left: wx + ox, top: wy + oy, translate: "-50% -50%", fontSize: 90 }}>🐋</div>
      <div style={{ position: "absolute", left: ax + ox, top: ay + oy + 30, translate: "-50% 0", ...label(36), textShadow: "0 2px 6px #000" }}>Antártida</div>
      <div style={{ position: "absolute", left: bx + ox + 30, top: by + oy, ...label(36, ZEN.lime), textShadow: "0 2px 6px #000", opacity: pop(f, 70, 10) }}>Pacífico colombiano 📍</div>
      <Center top={300} style={big(170, ZEN.lime)}>{km.toLocaleString("es-CO")} km</Center>
      <Credit text={credit("mapa-mundo")} />
    </AbsoluteFill>
  );
};
const Crias: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("ballena")} s0={1.4} s1={1.6} />
    <Center top={330} style={big(76)}>para tener y criar</Center>
    <Center top={430} style={big(80, ZEN.lime)}>a sus ballenatos 🐋</Center>
    <Credit text={credit("ballena")} />
  </AbsoluteFill>
);
const MESES = ["JUL", "AGO", "SEP", "OCT"];
const Temporada: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("ballena-salto")} s0={1.2} s1={1.3} blur={6} dim={0.35} />
      <Center top={300} style={big(80)}>temporada de ballenas</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", gap: 20 }}>
        {MESES.map((m, k) => (
          <div key={m} style={{ width: 200, height: 230, borderRadius: 22, background: "#FFFFFF", overflow: "hidden", scale: String(pop(f, 4 + k * 5, 8)) }}>
            <div style={{ height: 70, background: ZEN.green, ...label(40, ZEN.lime), display: "flex", alignItems: "center", justifyContent: "center" }}>{m}</div>
            <div style={{ fontSize: 100, textAlign: "center", marginTop: 20 }}>🐋</div>
          </div>
        ))}
      </div>
      <Center top={1000} style={{ ...big(70, ZEN.lime), opacity: pop(f, 26, 10) }}>julio – octubre</Center>
      <Credit text={credit("ballena-salto")} />
    </AbsoluteFill>
  );
};

// ---------- Close ----------
const M6 = ["cuéntanos", "y", "síguenos"];
const T6 = startsAt(6, M6);
const Pregunta: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("guatape-dron")} blur={14} dim={0.35} s0={1.2} s1={1.3} />
    <Center top={230} style={big(90)}>¿cuál ya conocías?</Center>
    <Polaroid src={ph("sal-cruz")} x={270} y={650} w={300} h={230} rot={-7} at={0} caption="Zipaquirá" seed="p1" />
    <Polaroid src={ph("gallito")} x={790} y={660} w={300} h={230} rot={6} at={2} caption="aves" seed="p2" />
    <Polaroid src={ph("lajas")} x={540} y={960} w={300} h={230} rot={-2} at={4} caption="Las Lajas" seed="p3" />
    <Polaroid src={ph("guatape-piedra")} x={270} y={1260} w={300} h={230} rot={5} at={6} caption="El Peñol" seed="p4" pos="50% 40%" />
    <Polaroid src={ph("ballena-salto")} x={790} y={1270} w={300} h={230} rot={-6} at={8} caption="ballenas" seed="p5" />
  </AbsoluteFill>
);
const Comentarios: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.pink} 0%, #FFFFFF 100%)` }}>
    <Center top={230} style={big(90, ZEN.greenDark)}>cuéntanos 👇</Center>
    <CommentBubble text="¡No sabía lo de las ballenas! 🐋" user="paisa_viajero" y={600} at={2} width={700} tilt={-3} />
    <CommentBubble text="Las Lajas es increíble 😍" user="nari.viaja" y={860} at={8} width={640} tilt={2} />
  </AbsoluteFill>
);
const Planear: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("lajas")} s0={1.3} s1={1.15} dur={150} dim={0.3} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", scale: String(pop(f, at(6, "zentravelmed", T6[2]) - 6, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={320} />
        </div>
      </div>
      <Center top={300} style={big(70)}>te ayudamos a planear</Center>
      <Center top={400} style={big(76, ZEN.lime)}>tu viaje por Colombia 🇨🇴</Center>
      <Credit text={credit("lajas")} />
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
      <Center top={1320} style={{ ...label(44, "#CFE8D8"), opacity: pop(f, 14, 10) }}>más curiosidades de viaje ✈️</Center>
    </AbsoluteFill>
  );
};

const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", alignItems: "center", gap: 12, opacity: 0.72, pointerEvents: "none" }}>
    <div style={{ ...label(26), textShadow: "0 2px 8px rgba(0,0,0,0.6)", letterSpacing: 1 }}>ZENTRAVELMED</div>
    <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
      <Logo size={60} />
    </div>
  </div>
);

const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-colombia",
  rate: RATE,
  listOf: 5,
  giftStep: 6,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom", "whip"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(15,30,22,0.8)", base: "#0B0B10" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Descenso, Mina, HayMas], MG) },
    { name: "Zipaquirá", shots: shotsOf(1, [ZipaTitulo, Tuneles, Cruz], M1) },
    { name: "Aves", shots: shotsOf(2, [AvesTitulo, Especies, BigDay], M2) },
    { name: "Las Lajas", shots: shotsOf(3, [LajasTitulo, Canon, Puente, Altura], M3) },
    { name: "Peñol", shots: shotsOf(4, [PenolTitulo, Escalones, Islas], M4) },
    { name: "Ballenas", shots: shotsOf(5, [BallenaTitulo, Viaje, Crias, Temporada], M5) },
    {
      name: "Cierre",
      shots: [
        { C: Pregunta, w: T6[1] / RATE },
        { C: Comentarios, w: (T6[2] - T6[1]) / RATE },
        { C: Planear, w: (T6[3] - T6[2]) / RATE },
        { C: Siguenos, w: CLOSE_S - T6[3] / RATE },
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
  { at: wordFrame(0, "180") - 6, file: "eday/riser", vol: 0.35 },
  { at: wordFrame(0, "sal"), file: "top10/boom", vol: 0.45, dur: 40 },
  { at: wordFrame(0, "y"), file: "eday/papel", vol: 0.45 },
  ...[1, 2, 3, 4, 5].map((i) => ({ at: Base.starts[i] + 2, file: "eday/golpe", vol: 0.4 })),
  { at: wordFrame(1, "túneles"), file: "top10/hielo", vol: 0.3, dur: 60 },
  { at: wordFrame(1, "16") - 8, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(2, "aves"), file: "top10/niebla", vol: 0.35, dur: 90 },
  { at: wordFrame(2, "ganado"), file: "eday/sello", vol: 0.45 },
  { at: wordFrame(3, "río"), file: "top10/rio", vol: 0.35, dur: 80 },
  { at: wordFrame(3, "100") - 10, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(4, "700") - 8, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(4, "islas"), file: "zen/agua", vol: 0.3, dur: 50 },
  { at: wordFrame(5, "viajan"), file: "top10/whoosh", vol: 0.35 },
  { at: wordFrame(5, "ballenatos"), file: "zen/agua", vol: 0.45, dur: 60 },
  { at: wordFrame(5, "saltar"), file: "zen/agua", vol: 0.5, dur: 60 },
  { at: wordFrame(6, "cuéntanos"), file: "eday/burbuja", vol: 0.5 },
  { at: wordFrame(6, "síguenos"), file: "eday/burbuja", vol: 0.55 },
];

export const ZenColombia = {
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

export const MiniZenColombia: React.FC = () => (
  <AbsoluteFill style={{ background: ZEN.greenDark }}>
    {["sal-cruz", "lajas-vertical", "ballena-salto", "guatape-dron"].map((n, k) => (
      <div key={n} style={{ position: "absolute", left: (k % 2) * 540, top: 640 + Math.floor(k / 2) * 640, width: 540, height: 640, overflow: "hidden" }}>
        <Img src={staticFile(ph(n))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    ))}
    <Center top={170} style={big(110)}>¿Sabías que…?</Center>
    <Center top={320} style={big(110, ZEN.lime)}>Colombia 🇨🇴</Center>
    <Center top={470} style={big(60)}>5 curiosidades reales</Center>
    <Watermark />
  </AbsoluteFill>
);
