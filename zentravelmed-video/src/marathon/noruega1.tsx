// Zentravelmed · Serie Noruega, capítulo 1: los fiordos (2026-12-04). Checked facts (sources in the voz json):
// Sognefjord ~205 km long and 1,308 m deep (≈ almost 4 Eiffel towers), more than 1,000 fjords, valleys carved by glaciers
// and flooded by the sea, Nærøyfjord ~250 m at its narrowest, Geirangerfjord + Nærøyfjord UNESCO since 2005.
// Style D (real Wikimedia photos animated on top) + a 2D animation of how a fjord forms. Hook to chapter 2.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-noruega-1.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg, Polaroid } from "../estilos/fotos";
import { hand } from "../estilos/papel";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const NOR = { red: "#BA0C2F", blue: "#00205B", ice: "#CFEFFF" };
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-noruega/${n}.jpg`;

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
  sogne: "Bjørn Erik Pedersen · CC BY-SA 4.0",
  sogne2: "Holger Uwe Schmitt · CC BY-SA 4.0",
  "geiranger-vertical": "Jörg Hempel · CC BY-SA 2.0 de",
  "geiranger-dron": "Diego Delso · CC BY-SA 4.0",
  "geiranger-crucero": "Virtual-Pano · CC BY-SA 4.0",
  naeroy: "Cbliu · CC BY-SA 4.0",
  "naeroy-ferry": "Erik · CC BY-SA 3.0",
  glaciar: "SondreB · CC BY 2.0",
  "mapa-mundo": "NASA · dominio público",
};
const credit = (...ns: string[]) => `${ns.map((n) => CR[n]).join(" · ")} · Wikimedia Commons`;
const Counter: React.FC<{ to: number; a: number; top: number; size?: number; color?: string; suffix?: string; dur?: number }> = ({ to, a, top, size = 200, color = ZEN.lime, suffix = "", dur = 26 }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [a, a + dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <Center top={top} style={{ ...big(size, color), opacity: f >= a ? 1 : 0 }}>{v.toLocaleString("es-CO")}{suffix}</Center>;
};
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

// ---------- Hook ----------
const M0 = ["es"];
const Profundo: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(0, "1300") - 8;
  const d = interpolate(f, [a, a + 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const n = Math.round(1308 * d);
  return (
    <AbsoluteFill>
      <FotoBg src={ph("geiranger-vertical")} s0={1.0} s1={1.2} y0={-3} y1={3} />
      {/* depth gauge going down into the water */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,32,91,${0.75 * d}) 100%)` }} />
      <div style={{ position: "absolute", right: 90, top: 760, width: 16, height: 900 * d, background: NOR.ice, borderRadius: 8 }} />
      <div style={{ position: "absolute", right: 60, top: 760 + 900 * d, fontSize: 70, translate: "0 -50%" }}>⬇️</div>
      <Text3D text="¿Sabías que…" y={250} size={120} color="#FFFFFF" side={NOR.blue} at={0} enter="drop" />
      <Center top={420} style={{ ...big(180, NOR.ice), opacity: f >= a ? 1 : 0 }}>{n.toLocaleString("es-CO")} m</Center>
      <Center top={620} style={{ ...big(64), opacity: f >= a ? 1 : 0 }}>de profundidad 🌊</Center>
      <Credit text={credit("geiranger-vertical")} />
    </AbsoluteFill>
  );
};
const Torres: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #7FB8E8 0%, ${NOR.blue} 70%, #00102E 100%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, height: 6, background: "#FFFFFF", opacity: 0.8 }} />
      <div style={{ position: "absolute", left: 40, top: 520, ...label(34, "#FFFFFF") }}>superficie del agua</div>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} style={{ position: "absolute", left: 540, top: 570 + k * 300, translate: "-50% 0", width: 190, height: 290, scale: String(pop(f, 4 + k * 6, 10)), rotate: "180deg" }}>
          <Img src={staticFile(ph("paris"))} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%", borderRadius: 12, border: "4px solid #FFFFFF" }} />
        </div>
      ))}
      <Center top={260} style={big(84)}>casi 4 torres Eiffel</Center>
      <Center top={370} style={big(60, NOR.ice)}>una encima de otra 🗼</Center>
      <Credit text="Benh LIEU SONG · dominio público · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- What is a fjord ----------
const M1 = ["qué", "glaciares"];
const MilFiordos: React.FC = () => {
  const f = useCurrentFrame();
  // world map zoomed onto Norway's coast
  const W = 7200;
  const H = 3600;
  const x = ((8 + 180) / 360) * W;
  const y = ((90 - 63) / 180) * H;
  return (
    <AbsoluteFill style={{ background: NOR.blue, overflow: "hidden" }}>
      <Img src={staticFile(ph("mapa-mundo"))} style={{ position: "absolute", left: 540 - x, top: 1000 - y, width: W, height: H }} />
      {Array.from({ length: 16 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 540 - 120 + ((k * 37) % 200), top: 700 + k * 40, width: 14, height: 14, borderRadius: 7, background: ZEN.lime, scale: String(pop(f, k * 2, 6)) }} />
      ))}
      <Counter to={1000} a={0} top={240} size={180} color={ZEN.lime} dur={30} />
      <Center top={430} style={{ ...big(70), opacity: pop(f, 18, 8) }}>¡más de mil fiordos!</Center>
      <Credit text={credit("mapa-mundo")} />
    </AbsoluteFill>
  );
};
const QueEs: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("sogne")} s0={1.3} s1={1.45} />
    <Center top={330} style={big(96)}>¿qué es un fiordo? 🤔</Center>
    <Credit text={credit("sogne")} />
  </AbsoluteFill>
);
// 2D animation: a glacier carves a U-shaped valley, then the ice melts and the sea floods it.
const ComoSeForma: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(1, M1)[2];
  const carve = interpolate(f, [0, 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const melt = interpolate(f, [at(1, "después", t0) - 10, at(1, "después", t0) + 4], [1, 0], clamp);
  const sea = interpolate(f, [at(1, "mar", t0) - 6, at(1, "mar", t0) + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const depth = 120 + carve * 380;
  const valley = `M 0 700 L 240 700 C 300 ${700 + depth * 0.2} 330 ${700 + depth} 540 ${700 + depth} C 750 ${700 + depth} 780 ${700 + depth * 0.2} 840 700 L 1080 700 L 1080 1500 L 0 1500 Z`;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #CFE6F7 0%, #F2F8FC 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* mountains */}
        <path d="M 0 700 L 120 520 L 240 700 Z M 840 700 L 960 500 L 1080 700 Z" fill="#7C8A80" />
        {/* sea filling the valley */}
        <rect x={0} y={700 + depth - sea * (depth - 40)} width={1080} height={depth} fill="#2F6FB3" opacity={0.9} />
        {/* rock with the valley cut */}
        <path d={valley} fill="#6B5D4F" stroke="#3F362D" strokeWidth={6} />
        {/* glacier */}
        <path d={`M 240 ${700 - 60 * melt} C 300 ${700 + depth * 0.2} 330 ${700 + depth - 10} 540 ${700 + depth - 10} C 750 ${700 + depth - 10} 780 ${700 + depth * 0.2} 840 ${700 - 60 * melt} Z`} fill="#E9F7FF" stroke="#9CCBEA" strokeWidth={6} opacity={melt} />
      </svg>
      <div style={{ position: "absolute", left: 540, top: 600 - 80, translate: "-50% 0", ...label(40, "#24506E"), opacity: melt }}>🧊 glaciar</div>
      <div style={{ position: "absolute", left: 540, top: 700 + depth - 70, translate: "-50% 0", ...label(42, "#FFFFFF"), opacity: sea }}>🌊 el mar</div>
      <Center top={250} style={big(70, NOR.blue)}>{sea > 0.2 ? "…y el mar lo inundó" : "un glaciar excava el valle"}</Center>
      <Center top={1560} style={{ fontFamily: hand, fontWeight: 700, fontSize: 64, color: "#24506E" }}>eras de hielo ❄️</Center>
    </AbsoluteFill>
  );
};

// ---------- Sognefjord ----------
const M2 = ["unos", "imagínate"];
const T2 = startsAt(2, M2);
const Sogne: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("sogne")} s0={1.15} s1={1.3} x0={-3} x1={3} />
    <Title text="Sognefjord" sub="el más largo y profundo" />
    <Credit text={credit("sogne")} />
  </AbsoluteFill>
);
const Largo: React.FC = () => {
  const a = at(2, "205", T2[1]) - 6;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sogne")} s0={1.5} s1={1.7} />
      <Counter to={205} a={a} top={330} size={210} suffix=" km" color={NOR.ice} />
      <Center top={560} style={big(64)}>de largo 📏</Center>
      <Credit text={credit("sogne")} />
    </AbsoluteFill>
  );
};
const MedManizales: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sogne")} s0={1.2} s1={1.3} blur={6} dim={0.35} />
      <div style={{ position: "absolute", left: 120, right: 120, top: 980, height: 14, background: "rgba(255,255,255,0.35)", borderRadius: 7 }}>
        <div style={{ width: `${p * 100}%`, height: "100%", background: ZEN.lime, borderRadius: 7 }} />
      </div>
      <div style={{ position: "absolute", left: 120 + (1080 - 240) * p, top: 900, translate: "-50% 0", fontSize: 90 }}>⛴️</div>
      <div style={{ position: "absolute", left: 90, top: 1030, ...label(40) }}>Medellín</div>
      <div style={{ position: "absolute", right: 90, top: 1030, ...label(40), opacity: pop(f, 60, 8) }}>Manizales</div>
      <Center top={330} style={big(76)}>casi como de</Center>
      <Center top={430} style={big(76, ZEN.lime)}>Medellín a Manizales</Center>
      <Center top={1180} style={{ fontFamily: hand, fontWeight: 700, fontSize: 70, color: NOR.ice }}>…pero entre montañas</Center>
      <Credit text={credit("sogne")} />
    </AbsoluteFill>
  );
};

// ---------- Nærøyfjord ----------
const M3 = ["mide", "desde"];
const T3 = startsAt(3, M3);
const Naeroy: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("naeroy")} s0={1.2} s1={1.35} />
    <Title text="Nærøyfjord" sub="un brazo del Sognefjord" />
    <Credit text={credit("naeroy")} />
  </AbsoluteFill>
);
const Estrecho: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(3, "250", T3[1]) - 6;
  const w = interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("naeroy-ferry")} s0={1.05} s1={1.15} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={540 - 260 * w} y1={1080} x2={540 + 260 * w} y2={1080} stroke={ZEN.lime} strokeWidth={10} />
        <path d={`M ${540 - 260 * w} 1050 L ${540 - 260 * w} 1110 M ${540 + 260 * w} 1050 L ${540 + 260 * w} 1110`} stroke={ZEN.lime} strokeWidth={10} />
      </svg>
      <Counter to={250} a={a} top={330} size={190} suffix=" m" />
      <Center top={540} style={{ ...big(60), opacity: f >= a ? 1 : 0 }}>en su parte más estrecha</Center>
      <Credit text={credit("naeroy-ferry")} />
    </AbsoluteFill>
  );
};
const Encima: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("naeroy-ferry")} s0={1.6} s1={1.9} pos="50% 25%" />
    <Center top={330} style={big(76)}>las montañas,</Center>
    <Center top={430} style={big(80, ZEN.lime)}>casi encima ⛰️</Center>
    <Credit text={credit("naeroy-ferry")} />
  </AbsoluteFill>
);

// ---------- UNESCO ----------
const Unesco: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(4, "patrimonio") - 4;
  const sc = interpolate(f, [a, a + 6], [2.4, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("geiranger-dron")} s0={1.3} s1={1.15} dur={120} />
      <Polaroid src={ph("naeroy")} x={300} y={760} w={380} h={290} rot={-6} at={0} caption="Nærøyfjord" seed="u1" />
      <Polaroid src={ph("geiranger-vertical")} x={770} y={830} w={330} h={420} rot={6} at={8} caption="Geirangerfjord" seed="u2" />
      <div style={{ position: "absolute", left: 540, top: 1260, translate: "-50% -50%", rotate: "-6deg", scale: String(sc), opacity: f >= a ? 1 : 0, border: `10px solid ${ZEN.lime}`, borderRadius: 24, padding: "12px 30px", background: "rgba(0,32,91,0.85)", textAlign: "center" }}>
        <div style={label(48, ZEN.lime)}>PATRIMONIO DE LA HUMANIDAD</div>
        <div style={label(40)}>UNESCO · 2005</div>
      </div>
      <Credit text={credit("geiranger-dron", "naeroy", "geiranger-vertical")} />
    </AbsoluteFill>
  );
};

// ---------- Close ----------
const M5 = ["en", "y", "síguenos"];
const T5 = startsAt(5, M5);
const Navegar: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("geiranger-crucero")} s0={1.0} s1={1.15} />
    <Center top={330} style={big(80)}>¿navegar entre</Center>
    <Center top={430} style={big(86, ZEN.lime)}>fiordos? ⛴️</Center>
    <Credit text={credit("geiranger-crucero")} />
  </AbsoluteFill>
);
const Plan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("geiranger-dron")} s0={1.2} s1={1.3} blur={8} dim={0.35} />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={320} />
        </div>
      </div>
      <Center top={300} style={big(70)}>te ayudamos a planear</Center>
      <Center top={400} style={big(76, ZEN.lime)}>tu viaje a Noruega 🇳🇴</Center>
      <Credit text={credit("geiranger-dron")} />
    </AbsoluteFill>
  );
};
// Teaser for chapter 2: the sun circles above the horizon and never sets.
const Proximo: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / 14;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #F7B267 0%, #F4845F 45%, ${NOR.blue} 100%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, height: 4, background: "#FFFFFF", opacity: 0.8 }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <ellipse cx={540} cy={960} rx={330} ry={140} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={4} strokeDasharray="12 12" />
      </svg>
      <div style={{ position: "absolute", left: 540 + Math.cos(a) * 330, top: 960 + Math.sin(a) * 140, translate: "-50% -50%", width: 110, height: 110, borderRadius: 55, background: "#FFE27A", boxShadow: "0 0 60px #FFD23F" }} />
      <Center top={260} style={{ ...label(46), letterSpacing: 4 }}>PRÓXIMO CAPÍTULO</Center>
      <Center top={340} style={big(84)}>un lugar donde</Center>
      <Center top={450} style={big(90, "#FFE27A")}>el sol no se oculta ☀️</Center>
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
      <Center top={1320} style={{ ...label(44, "#CFE8D8"), opacity: pop(f, 14, 10) }}>serie Noruega 🇳🇴 · capítulo 2 muy pronto</Center>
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
    <div style={{ background: NOR.red, borderRadius: 999, padding: "4px 14px", ...label(22) }}>🇳🇴 NORUEGA · CAP. 1</div>
  </div>
);

const CLOSE_S = (Math.ceil(((voice.seconds[5] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-noruega-1",
  rate: RATE,
  listOf: 1,
  giftStep: 5,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(0,32,91,0.82)", base: "#0B0B10" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Profundo, Torres], M0) },
    { name: "Qué es un fiordo", shots: shotsOf(1, [MilFiordos, QueEs, ComoSeForma], M1) },
    { name: "Sognefjord", shots: shotsOf(2, [Sogne, Largo, MedManizales], M2) },
    { name: "Nærøyfjord", shots: shotsOf(3, [Naeroy, Estrecho, Encima], M3) },
    { name: "UNESCO", shots: [{ C: Unesco }] },
    {
      name: "Cierre",
      shots: [
        { C: Navegar, w: T5[1] / RATE },
        { C: Plan, w: (T5[2] - T5[1]) / RATE },
        { C: Proximo, w: (T5[3] - T5[2]) / RATE },
        { C: Siguenos, w: CLOSE_S - T5[3] / RATE },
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
  { at: wordFrame(0, "1300") - 8, file: "zen/agua", vol: 0.4, dur: 50 },
  { at: wordFrame(0, "torres"), file: "eday/golpe", vol: 0.4 },
  { at: Base.starts[1] + 2, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(1, "glaciares"), file: "top10/hielo", vol: 0.4, dur: 60 },
  { at: wordFrame(1, "mar"), file: "zen/agua", vol: 0.45, dur: 60 },
  { at: Base.starts[2] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(2, "205") - 4, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(2, "imagínate"), file: "top10/rio", vol: 0.3, dur: 90 },
  { at: Base.starts[3] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(3, "250") - 4, file: "eday/tap", vol: 0.5 },
  { at: wordFrame(3, "desde"), file: "top10/viento-nieve", vol: 0.25, dur: 80 },
  { at: wordFrame(4, "patrimonio"), file: "eday/sello", vol: 0.55 },
  { at: wordFrame(5, "y"), file: "eday/riser", vol: 0.3 },
  { at: wordFrame(5, "síguenos"), file: "eday/burbuja", vol: 0.55 },
];

export const ZenNoruega1 = {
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

export const MiniZenNoruega1: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(ph("geiranger-vertical"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,32,91,0.75) 0%, rgba(0,0,0,0) 45%, rgba(0,32,91,0.6) 100%)" }} />
    <Center top={180} style={{ ...label(50), letterSpacing: 4 }}>🇳🇴 NORUEGA · CAPÍTULO 1</Center>
    <Center top={270} style={big(150)}>LOS FIORDOS</Center>
    <Center top={450} style={big(84, NOR.ice)}>1.308 m de profundidad</Center>
    <div style={{ position: "absolute", left: 540, top: 1580, translate: "-50% -50%" }}>
      <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}>
        <Logo size={200} />
      </div>
    </div>
  </AbsoluteFill>
);
