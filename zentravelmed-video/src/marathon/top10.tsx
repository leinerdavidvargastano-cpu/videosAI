// Zentravelmed (Zen Travel Medellín) · Top 10 países con experiencias que parecen inventadas (2026-12-03).
// From the user's master prompt (approved): real Wikimedia photos animated on top (style D), male narrator
// (Brian C.), 1080x1920, voice at 1.3x so the full narration fits ~2 minutes without cutting a word.
// Every place: a world-map flight to its pin with the rank and the flag, then 2–3 real photos with an animation
// that shows the fact (tide arrows, counters, rainy vs dry season, colour bands, glass mirror, air bubbles…).
// Brand watermark (logo) top-right for the whole video, above the transitions. Photos credited on screen.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-top10.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg, Marker, Polaroid } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.3;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-top10/${n}.jpg`;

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
  return cs.map((C, k) => ({ C, w: Math.max(0.4, t[k + 1] - t[k]), ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

// ---------- Places ----------
type Place = { n: number; flag: string; country: string; lon: number; lat: number };
const MEDELLIN = { lon: -75.6, lat: 6.2 };
const PLACES: Place[] = [
  { n: 10, flag: "🇦🇺", country: "Australia", lon: 123.6, lat: -16.4 },
  { n: 9, flag: "🇨🇳", country: "China", lon: 110.4, lat: 29.1 },
  { n: 8, flag: "🇵🇭", country: "Filipinas", lon: 124.2, lat: 9.8 },
  { n: 7, flag: "🇯🇵", country: "Japón", lon: 140.4, lat: 38.1 },
  { n: 6, flag: "🇳🇦", country: "Namibia", lon: 15.3, lat: -24.7 },
  { n: 5, flag: "🇵🇪", country: "Perú", lon: -71.3, lat: -13.9 },
  { n: 4, flag: "🇹🇿", country: "Tanzania", lon: 36.0, lat: -2.4 },
  { n: 3, flag: "🇨🇴", country: "Colombia", lon: -73.8, lat: 2.3 },
  { n: 2, flag: "🇮🇸", country: "Islandia", lon: -16.6, lat: 64.0 },
  { n: 1, flag: "🇧🇴", country: "Bolivia", lon: -67.5, lat: -20.1 },
];

// ---------- World-map flight ----------
const MAP_H = 1920;
const MAP_W = MAP_H * 2;
const mx = (lon: number) => ((lon + 180) / 360) * MAP_W;
const my = (lat: number) => ((90 - lat) / 180) * MAP_H;
const Vuelo: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame();
  const to = PLACES[k];
  const from = k === 0 ? MEDELLIN : PLACES[k - 1];
  const p = interpolate(f, [0, 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const x0 = mx(from.lon);
  const y0 = my(from.lat);
  const x1 = mx(to.lon);
  const y1 = my(to.lat);
  // shortest way around the world
  const dx = x1 - x0 > MAP_W / 2 ? x1 - x0 - MAP_W : x1 - x0 < -MAP_W / 2 ? x1 - x0 + MAP_W : x1 - x0;
  const px = x0 + dx * p;
  const py = y0 + (y1 - y0) * p - Math.sin(p * Math.PI) * 160;
  const camX = 540 - (x0 + dx * p);
  const camY = 960 - (y0 + (y1 - y0) * p);
  const zoom = 1.1 + Math.sin(p * Math.PI) * -0.25 + p * 0.25;
  const pin = pop(f, 26, 10);
  const ang = (Math.atan2(y1 - y0 - Math.cos(p * Math.PI) * 160 * Math.PI, dx) * 180) / Math.PI;
  const copies = [-MAP_W, 0, MAP_W];
  return (
    <AbsoluteFill style={{ background: "#0B2A4A", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, scale: String(zoom), transformOrigin: "540px 960px" }}>
        {copies.map((c) => (
          <Img key={c} src={staticFile(ph("mapa-mundo"))} style={{ position: "absolute", left: camX + c, top: camY, width: MAP_W, height: MAP_H, filter: "saturate(1.15) brightness(0.9)" }} />
        ))}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={`M ${x0 + camX} ${y0 + camY} Q ${x0 + dx / 2 + camX} ${(y0 + y1) / 2 - 320 + camY} ${px + camX} ${py + camY}`} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="16 14" opacity={0.9} />
        </svg>
        <div style={{ position: "absolute", left: px + camX, top: py + camY, translate: "-50% -50%", fontSize: 90, rotate: `${ang + 45}deg`, filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.5))" }}>✈️</div>
        <div style={{ position: "absolute", left: x1 + camX + (dx - (x1 - x0)), top: y1 + camY, translate: "-50% -100%", scale: String(pin), fontSize: 80 }}>📍</div>
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)" }} />
      <Rank k={k} big />
    </AbsoluteFill>
  );
};
// Rank + flag + country. Big on the map, small badge on the photos.
const Rank: React.FC<{ k: number; big?: boolean }> = ({ k, big: isBig }) => {
  const f = useCurrentFrame();
  const pl = PLACES[k];
  if (isBig) {
    const s = interpolate(f, [4, 12], [2.2, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
    return (
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity: f >= 4 ? 1 : 0, scale: String(s) }}>
        <div style={{ ...big(pl.n === 1 ? 300 : 260, ZEN.lime) }}>#{pl.n}</div>
        <div style={{ ...big(110), display: "flex", alignItems: "center", gap: 20 }}>
          <span style={{ fontSize: 110 }}>{pl.flag}</span>
          {pl.country}
        </div>
      </div>
    );
  }
  return (
    <div style={{ position: "absolute", left: 30, top: 200, display: "flex", alignItems: "center", gap: 14, scale: String(pop(f, 0, 8)), transformOrigin: "0 50%" }}>
      <div style={{ width: 110, height: 110, borderRadius: 55, background: ZEN.lime, border: `6px solid ${ZEN.greenDark}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(62, ZEN.greenDark) }}>{pl.n}</div>
      <div style={{ background: "rgba(15,61,34,0.85)", borderRadius: 24, padding: "8px 22px", ...label(46), display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 46 }}>{pl.flag}</span>
        {pl.country}
      </div>
    </div>
  );
};
const Fact: React.FC<{ text: string; a?: number; top?: number; color?: string; size?: number }> = ({ text, a = 0, top = 1240, color = "#FFFFFF", size = 64 }) => {
  const f = useCurrentFrame();
  return <Center top={top} style={{ ...big(size, color), opacity: pop(f, a, 10), scale: String(0.9 + 0.1 * pop(f, a, 10)), padding: "0 40px" }}>{text}</Center>;
};

// ---------- Intro ----------
const M0 = ["contemplar", "y", "hoy"];

const IntroEspejo: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("uyuni-espejo")} s0={1.5} s1={1.25} dur={190} />
    <Text3D text="¿Sabías que…" y={260} size={130} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="drop" />
    <Fact text="un espejo infinito 🪞" a={at(0, "espejo") - 4} top={420} color={ZEN.lime} size={80} />
    <Credit text="Christopher Crouzet · CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const IntroFlotar: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("china-agujas")} s0={1.0} s1={1.18} y0={4} y1={-2} />
    <Fact text="montañas que parecen flotar ☁️" top={300} color={ZEN.lime} size={76} />
    <Credit text="Lianguanlun · CC BY 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const IntroAzul: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("hielo-techo")} s0={1.6} s1={1.9} dur={90} />
    <Fact text="cuevas completamente azules 🧊" top={300} color="#9FE7FF" size={76} />
    <Credit text="Eric Kilby · CC BY-SA 2.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const INTRO_STRIP = ["uyuni-hdr", "zao-monstruos", "vinicunca", "cano-rio", "deadvlei-arbol", "china-amanecer", "hielo-explorador", "bohol-colinas", "australia-falls2", "natron-flamencos"];
const IntroDiez: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: ZEN.greenDark }}>
      {INTRO_STRIP.map((n, k) => {
        const p = pop(f, k * 2, 10);
        const col = k % 2;
        const row = Math.floor(k / 2);
        return (
          <div key={n} style={{ position: "absolute", left: col ? 560 : 40, top: 520 + row * 270, width: 480, height: 250, overflow: "hidden", borderRadius: 14, border: "6px solid #FFFFFF", scale: String(p), rotate: `${(random(n) - 0.5) * 8}deg` }}>
            <Img src={staticFile(ph(n))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
      <Center top={200} style={big(150, ZEN.lime)}>10 países</Center>
      <Center top={360} style={big(70)}>que parecen inventados</Center>
    </AbsoluteFill>
  );
};

// ---------- 10 · Australia ----------
const M1 = ["no", "las"];
const T1 = startsAt(1, M1);
const AusAerea: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("australia-falls")} s0={1.0} s1={1.2} x0={-4} x1={4} />
    <Rank k={0} />
    <Fact text="«cataratas horizontales»" top={1240} size={72} />
    <Credit text="Reefpix · CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const AusMarea: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("australia-falls2")} s0={1.15} s1={1.35} pos="55% 60%" />
      <Rank k={0} />
      {[0, 1, 2, 3, 4].map((k) => {
        const t = ((f * 3 + k * 40) % 200) / 200;
        return <div key={k} style={{ position: "absolute", left: 540 - 160 + (k % 2) * 140, top: 1500 - t * 600, fontSize: 90, opacity: t < 0.1 ? t * 10 : 1 - Math.max(0, t - 0.7) * 3, color: "#7FE3FF", textShadow: "0 0 12px #0A6FA8" }}>⬆</div>;
      })}
      <Fact text="mareas de más de 10 m 🌊" a={at(1, "mareas", T1[2]) - 6} top={330} color={ZEN.lime} size={72} />
      <Fact text="¡cascadas acostadas!" a={at(1, "acostadas", T1[2]) - 6} top={1250} size={80} />
      <Credit text="Natalie Siegel-Brown · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 9 · China ----------
const M2 = ["encontrarás", "algunas"];
const T2 = startsAt(2, M2);
const ChinaColumnas: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [6, 40], [0, 3000], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("china-tianzi")} s0={1.3} s1={1.15} dur={120} />
      <Rank k={1} />
      <Center top={340} style={big(170, ZEN.lime)}>+{n.toLocaleString("es-CO")}</Center>
      <Center top={520} style={big(72)}>columnas de piedra</Center>
      <Credit text="ICOLEF / visualtravelguide.com · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const MIST = Array.from({ length: 6 }, (_, k) => k);
const ChinaFlotan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("china-amanecer")} s0={1.4} s1={1.6} y0={2} y1={-3} pos="45% 50%" />
      {MIST.map((k) => (
        <div key={k} style={{ position: "absolute", left: -400 + ((f * (1.5 + k * 0.3) + k * 300) % 1900), top: 600 + k * 170, width: 900, height: 220, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 70%)", filter: "blur(8px)" }} />
      ))}
      <Rank k={1} />
      <Fact text="montañas suspendidas en el aire" a={at(2, "suspendidas", T2[2]) - 8} top={330} color={ZEN.lime} size={68} />
      <Credit text="Dcpeets · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 8 · Filipinas ----------
const M3 = ["más", "durante"];
const T3 = startsAt(3, M3);
const BoholColinas: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [4, 34], [0, 1260], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("bohol-vertical")} s0={1.0} s1={1.15} />
      <Rank k={2} />
      <Center top={340} style={big(190, ZEN.lime)}>{n.toLocaleString("es-CO")}</Center>
      <Center top={540} style={big(72)}>colinas casi idénticas</Center>
      <Credit text="Philip Nalangan · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
// Two real photos: greener hills (rainy months) wiped to browner hills (dry season).
const BoholSeca: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[2];
  const wipe = interpolate(f, [at(3, "marrón", t0) - 12, at(3, "marrón", t0) + 10], [0, 100], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("bohol-vista")} s0={1.3} s1={1.4} />
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - wipe}% 0 0)` }}>
        <FotoBg src={ph("bohol-colinas")} s0={1.3} s1={1.4} />
      </div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: `${wipe}%`, width: 10, background: "#FFFFFF", opacity: wipe > 0 && wipe < 100 ? 1 : 0 }} />
      <Rank k={2} />
      <div style={{ position: "absolute", left: 60, top: 1140, ...label(46), background: "rgba(30,120,60,0.85)", borderRadius: 20, padding: "6px 20px", opacity: wipe < 60 ? 1 : 0 }}>🌧️ verdes</div>
      <div style={{ position: "absolute", right: 60, top: 1140, ...label(46), background: "rgba(120,80,30,0.9)", borderRadius: 20, padding: "6px 20px", opacity: wipe > 40 ? 1 : 0 }}>☀️ temporada seca</div>
      <Fact text="¡montañas de chocolate! 🍫" a={at(3, "chocolate", t0) - 8} top={330} color="#F2C38B" size={80} />
      <Credit text="P199 CC BY-SA 3.0 · Vyacheslav Argenberg CC BY 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 7 · Japón ----------
const M4 = ["aparecen", "árboles"];
const T4 = startsAt(4, M4);
const SNOW = Array.from({ length: 40 }, (_, k) => k);
const Snow: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {SNOW.map((k) => {
        const x = (random(`sx${k}`) * 1200 + f * (2 + random(`sv${k}`) * 3)) % 1200 - 60;
        const y = (random(`sy${k}`) * 1920 + f * (4 + random(`sw${k}`) * 5)) % 1920;
        const s = 6 + random(`ss${k}`) * 12;
        return <div key={k} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: s, background: "rgba(255,255,255,0.9)" }} />;
      })}
    </>
  );
};
const ZaoMonstruos: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("zao-monstruos")} s0={1.2} s1={1.45} x0={-3} x1={3} />
    <Snow />
    <Rank k={3} />
    <Fact text="«monstruos de nieve» 👹❄️" a={at(4, "monstruos", T4[1]) - 6} top={330} color="#CFEFFF" size={76} />
    <Credit text="Raita Futo · CC BY 2.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const ZaoHielo: React.FC = () => {
  return (
    <AbsoluteFill>
      <FotoBg src={ph("zao-vertical")} s0={1.0} s1={1.2} y0={-2} y1={2} />
      <Snow />
      <Rank k={3} />
      <Marker kind="circle" x={300} y={760} w={480} h={420} at={at(4, "hielo", T4[2]) - 4} color="#7FE3FF" label="árbol cubierto de hielo" />
      <Credit text="Ymblanter · CC BY-SA 3.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 6 · Namibia ----------
const M5 = ["caminar", "el"];
const T5 = startsAt(5, M5);
const DeadvleiArbol: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(5, "900", T5[1]) - 10;
  const n = Math.round(interpolate(f, [a, a + 26], [0, 900], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("deadvlei-arbol")} s0={1.15} s1={1.3} pos="48% 50%" />
      <Rank k={4} />
      <Center top={340} style={{ ...big(200, "#FFD9A0"), opacity: f >= a ? 1 : 0 }}>{n}</Center>
      <Center top={560} style={{ ...big(76), opacity: f >= a ? 1 : 0 }}>años aprox. 🌳</Center>
      <Credit text="Giles Laurent · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const DeadvleiSeco: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("deadvlei-dunas")} s0={1.35} s1={1.2} dur={130} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 80% 15%, rgba(255,200,80,0.35) 0%, rgba(0,0,0,0) 45%)" }} />
    <Rank k={4} />
    <Fact text="☀️ tan seco que los troncos no se pudren" top={330} color="#FFE2B0" size={60} />
    <Credit text="Diego Delso · CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);

// ---------- 5 · Perú ----------
const M6 = ["parece", "vinicunca", "creadas"];
const T6 = startsAt(6, M6);
const PeruPintada: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("vinicunca")} s0={2.2} s1={2.0} pos="55% 50%" />
    <Rank k={5} />
    <Fact text="¿pintada a mano? 🎨" a={at(6, "pintada", T6[1]) - 6} top={330} color={ZEN.lime} size={84} />
    <Credit text="Steve FUNG · CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const BANDS = [
  { c: "#C0392B", t: "rojo" },
  { c: "#E6B33A", t: "amarillo" },
  { c: "#7FA36B", t: "verde" },
  { c: "#8E5A9B", t: "lila" },
];
const PeruFranjas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("vinicunca")} s0={1.6} s1={1.75} x0={2} x1={-2} pos="52% 50%" />
      <Rank k={5} />
      <div style={{ position: "absolute", left: 40, right: 40, top: 1180, display: "flex", gap: 14 }}>
        {BANDS.map((b, k) => (
          <div key={b.t} style={{ flex: 1, height: 70, borderRadius: 16, background: b.c, border: "4px solid #FFFFFF", scale: String(pop(f, 8 + k * 6, 8)), ...label(30), display: "flex", alignItems: "center", justifyContent: "center" }}>{b.t}</div>
        ))}
      </div>
      <Fact text="franjas naturales de colores" top={330} size={70} />
      <Credit text="Steve FUNG · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const PeruMinerales: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("vinicunca")} s0={2.6} s1={2.9} pos="60% 45%" />
    <Rank k={5} />
    <Fact text="capas de minerales y sedimentos ⛰️" top={330} color={ZEN.lime} size={64} />
    <Credit text="Steve FUNG · CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);

// ---------- 4 · Tanzania ----------
const M7 = ["refugios", "millones"];
const T7 = startsAt(7, M7);
const NatronFlamencos: React.FC = () => {
  const t0 = T7[1];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("natron-flamencos")} s0={1.4} s1={1.6} />
      <Rank k={6} />
      <Fact text="refugio de los flamencos enanos 🦩" a={at(7, "flamencos", t0) - 8} top={330} color="#FFB3C7" size={66} />
      <Polaroid src={ph("natron-flamencos2")} x={540} y={1180} w={560} h={340} rot={-4} at={at(7, "reproducción", t0)} caption="flamencos enanos" seed="fl" />
      <Credit text="Bajcetic · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const NatronMillones: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("natron-flamencos2")} s0={1.6} s1={1.9} />
      <Rank k={6} />
      {Array.from({ length: 30 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: (k * 97) % 1000, top: 700 + ((k * 211) % 700), fontSize: 60, scale: String(pop(f, k, 8)) }}>🦩</div>
      ))}
      <Fact text="¡millones de aves!" top={330} color="#FFB3C7" size={96} />
      <Fact text="un paisaje casi extraterrestre 👽" a={at(7, "paisaje", T7[2]) - 6} top={470} size={60} />
      <Credit text="Bajcetic · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 3 · Colombia ----------
const M8 = ["un", "sus"];
const T8 = startsAt(8, M8);
const CanoColores: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T8[1];
  const chips = [
    { t: "rojo", w: "rojo", c: "#D7263D" },
    { t: "verde", w: "verde", c: "#2E9E4F" },
    { t: "amarillo", w: "amarillo", c: "#F2C200" },
  ];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("cano-vertical")} s0={1.05} s1={1.2} />
      <Rank k={7} />
      <Fact text="¿un río pintado? 🌈" top={330} size={84} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, display: "flex", justifyContent: "center", gap: 20 }}>
        {chips.map((c) => (
          <div key={c.t} style={{ background: c.c, border: "5px solid #FFFFFF", borderRadius: 20, padding: "10px 24px", ...label(48, c.t === "amarillo" ? "#2A2200" : "#FFFFFF"), scale: String(pop(f, at(8, c.w, t0) - 4, 8)) }}>{c.t}</div>
        ))}
      </div>
      <Credit text="Astromario · CC BY-SA 3.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const CanoPlanta: React.FC = () => {
  const t0 = T8[2];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("cano-rio")} s0={1.5} s1={1.7} pos="50% 70%" blur={4} dim={0.3} />
      <Rank k={7} />
      <Polaroid src={ph(PLANTA)} x={540} y={900} w={620} h={460} rot={-3} at={at(8, "planta", t0) - 8} caption="Macarenia clavigera 🌿" seed="mc" />
      <Fact text="una planta acuática" a={at(8, "planta", t0) - 8} top={330} color={ZEN.lime} size={80} />
      <Credit text="Mario Carvajal · CC BY 3.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 2 · Islandia ----------
const M9 = ["cuevas", "sus", "porque"];

const HieloEntrar: React.FC = () => (
  <AbsoluteFill>
    {/* push into the cave */}
    <FotoBg src={ph("hielo-explorador")} s0={1.3} s1={2.1} dur={70} pos="40% 60%" />
    <Rank k={8} />
    <Fact text="cuevas de hielo glaciar 🧊" top={330} color="#9FE7FF" size={76} />
    <Credit text="Eric Kilby · CC BY-SA 2.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const HieloAzul: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("hielo-techo")} s0={1.8} s1={2.1} pos="50% 30%" />
    <Rank k={8} />
    <Fact text="paredes azules 💙" top={330} color="#9FE7FF" size={96} />
    <Credit text="Eric Kilby · CC BY-SA 2.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const BUBBLES = Array.from({ length: 18 }, (_, k) => k);
const HieloAire: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("hielo-explorador")} s0={2.2} s1={2.4} pos="60% 30%" />
      <Rank k={8} />
      {BUBBLES.map((k) => {
        const t = Math.min(1, Math.max(0, (f - k * 3) / 40));
        return <div key={k} style={{ position: "absolute", left: 200 + ((k * 137) % 700), top: 1400 - t * 1100, width: 40 + (k % 3) * 16, height: 40 + (k % 3) * 16, borderRadius: "50%", border: "4px solid rgba(255,255,255,0.85)", opacity: t >= 1 ? 0 : 0.9 }} />;
      })}
      <Fact text="el hielo compactado perdió su aire" top={330} size={62} />
      <Fact text="→ por eso se ve azul" a={20} top={440} color="#9FE7FF" size={62} />
      <Credit text="Eric Kilby · CC BY-SA 2.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 1 · Bolivia ----------
const M10 = ["durante", "es"];
const T10 = startsAt(10, M10);
// Mirror: the real photo already reflects the sky; a slow tilt + shimmer on the lower half makes it read as water.
const UyuniEspejo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("uyuni-hdr")} s0={2.0} s1={1.75} dur={220} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, bottom: 0, background: `repeating-linear-gradient(0deg, rgba(255,255,255,0) 0 18px, rgba(255,255,255,${0.06 + Math.sin(f / 6) * 0.03}) 18px 20px)` }} />
      <Rank k={9} />
      <Fact text="una fina capa de agua 💧" a={at(10, "agua", T10[1]) - 6} top={330} color="#CDEBFF" size={70} />
      <Fact text="= un espejo gigantesco 🪞" a={at(10, "espejo", T10[1]) - 6} top={450} color={ZEN.lime} size={76} />
      <Credit text="Diego Delso · CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const UyuniNubes: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("uyuni-monje")} s0={1.5} s1={1.3} dur={120} />
    <Rank k={9} />
    <Fact text="como caminar entre las nubes ☁️" top={330} size={70} />
    <Credit text="Christopher Crouzet · CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);

// ---------- Close ----------
const BEST = ["uyuni-espejo", "vinicunca", "cano-vertical", "hielo-techo", "china-agujas", "deadvlei-arbol"];
const CierreMontaje: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(BEST.length - 1, Math.floor(f / 22));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, scale: String(1 + ((f % 22) / 22) * 0.08) }}>
        <FotoBg src={ph(BEST[k])} s0={1.15} s1={1.15} dur={1} />
      </div>
      <Fact text="el mundo todavía puede sorprenderte" top={330} size={64} />
    </AbsoluteFill>
  );
};
const CierrePregunta: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("uyuni-monje")} blur={14} dim={0.35} s0={1.2} s1={1.3} />
    <Center top={230} style={big(90)}>¿cuál vivirías primero?</Center>
    <Polaroid src={ph("uyuni-espejo")} x={290} y={660} w={340} h={260} rot={-7} at={2} caption="Bolivia" seed="p1" />
    <Polaroid src={ph("hielo-techo")} x={780} y={700} w={340} h={260} rot={6} at={6} caption="Islandia" seed="p2" />
    <CommentBubble text="¡Caño Cristales! 🇨🇴" user="viajero_paisa" y={1060} at={10} width={620} tilt={-3} />
    <CommentBubble text="Uyuni sin pensarlo ☁️" user="mariana.viaja" y={1260} at={16} width={640} tilt={2} />
  </AbsoluteFill>
);
const CierreLogo: React.FC = () => {
  const f = useCurrentFrame();
  const ring = interpolate(f, [0, 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const words = ["VIAJA.", "DESCUBRE.", "VIVE."];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, #1F6B3E 0%, ${ZEN.greenDark} 80%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={760} r={260} fill="none" stroke={ZEN.lime} strokeWidth={8} pathLength={1} style={{ strokeDasharray: `${ring} 1` }} transform="rotate(-90 540 760)" />
      </svg>
      <div style={{ position: "absolute", left: 540 + Math.cos(f / 10) * 300, top: 760 + Math.sin(f / 10) * 300, translate: "-50% -50%", fontSize: 70, rotate: `${(f / 10) * (180 / Math.PI) + 90}deg` }}>✈️</div>
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", scale: String(pop(f, 4, 16)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={420} />
        </div>
      </div>
      <Center top={1100} style={{ ...big(100), letterSpacing: 2, opacity: pop(f, 14, 12) }}>ZENTRAVELMED</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1260, display: "flex", justifyContent: "center", gap: 26 }}>
        {words.map((w, k) => (
          <div key={w} style={{ ...label(60, ZEN.lime), opacity: pop(f, 24 + k * 8, 10), translate: `0 ${(1 - pop(f, 24 + k * 8, 10)) * 30}px` }}>{w}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Watermark: official logo top-right, ~70% opacity, above every scene and transition.
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", alignItems: "center", gap: 12, opacity: 0.72, pointerEvents: "none" }}>
    <div style={{ ...label(26), textShadow: "0 2px 8px rgba(0,0,0,0.6)", letterSpacing: 1 }}>ZENTRAVELMED</div>
    <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
      <Logo size={60} />
    </div>
  </div>
);

const PLANTA = "cano-planta";
const T11 = startsAt(11, ["y", "cuál", "cuéntanos"]);
const CLOSE_S = (Math.ceil(((voice.seconds[11] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-top10",
  rate: RATE,
  listOf: 10,
  giftStep: 11,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom", "whip", "cut"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(15,30,22,0.8)", base: "#0B0B10" },
  steps: [
    { name: "Intro", shots: shotsOf(0, [IntroEspejo, IntroFlotar, IntroAzul, IntroDiez], M0) },
    { name: "10 Australia", shots: shotsOf(1, [() => <Vuelo k={0} />, AusAerea, AusMarea], M1) },
    { name: "9 China", shots: shotsOf(2, [() => <Vuelo k={1} />, ChinaColumnas, ChinaFlotan], M2) },
    { name: "8 Filipinas", shots: shotsOf(3, [() => <Vuelo k={2} />, BoholColinas, BoholSeca], M3) },
    { name: "7 Japón", shots: shotsOf(4, [() => <Vuelo k={3} />, ZaoMonstruos, ZaoHielo], M4) },
    { name: "6 Namibia", shots: shotsOf(5, [() => <Vuelo k={4} />, DeadvleiArbol, DeadvleiSeco], M5) },
    { name: "5 Perú", shots: shotsOf(6, [() => <Vuelo k={5} />, PeruPintada, PeruFranjas, PeruMinerales], M6) },
    { name: "4 Tanzania", shots: shotsOf(7, [() => <Vuelo k={6} />, NatronFlamencos, NatronMillones], M7) },
    { name: "3 Colombia", shots: shotsOf(8, [() => <Vuelo k={7} />, CanoColores, CanoPlanta], M8) },
    { name: "2 Islandia", shots: shotsOf(9, [() => <Vuelo k={8} />, HieloEntrar, HieloAzul, HieloAire], M9) },
    { name: "1 Bolivia", shots: shotsOf(10, [() => <Vuelo k={9} />, UyuniEspejo, UyuniNubes], M10) },
    {
      name: "Cierre",
      shots: [
        { C: CierreMontaje, w: T11[1] / RATE },
        { C: CierrePregunta, w: (T11[3] - T11[1]) / RATE },
        { C: CierreLogo, w: CLOSE_S - T11[3] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const AMB: Record<number, string> = { 1: "rapidos", 2: "niebla", 3: "niebla", 4: "viento-nieve", 5: "desierto", 6: "viento-nieve", 7: "flamencos", 8: "rio", 9: "hielo", 10: "rio" };
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "top10/whoosh", vol: 0.45 },
  { at: wordFrame(0, "espejo"), file: "eday/tap", vol: 0.4 },
  { at: wordFrame(0, "contemplar"), file: "top10/whoosh", vol: 0.35 },
  { at: wordFrame(0, "entrar"), file: "top10/hielo", vol: 0.3, dur: 60 },
  { at: wordFrame(0, "hoy"), file: "top10/boom", vol: 0.5 },
  ...Array.from({ length: 10 }, (_, k) => k + 1).flatMap((i) => [
    { at: Base.starts[i] + 1, file: "top10/avion", vol: 0.35, dur: 60 },
    { at: Base.starts[i] + 6, file: "top10/boom", vol: 0.45, dur: 45 },
    { at: Base.starts[i] + 40, file: `top10/${AMB[i]}`, vol: 0.3, dur: 110 },
  ]),
  { at: wordFrame(2, "miles"), file: "eday/riser", vol: 0.3 },
  { at: wordFrame(3, "más"), file: "eday/riser", vol: 0.3 },
  { at: wordFrame(5, "900"), file: "eday/riser", vol: 0.3 },
  { at: wordFrame(8, "rojo"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(8, "verde"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(8, "amarillo"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(10, "espejo"), file: "eday/riser", vol: 0.35 },
  { at: wordFrame(11, "cuál"), file: "eday/burbuja", vol: 0.5 },
  { at: wordFrame(11, "espera") - 14, file: "top10/boom", vol: 0.55, dur: 45 },
];

export const ZenTop10 = {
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

export const MiniZenTop10: React.FC = () => (
  <AbsoluteFill style={{ background: ZEN.greenDark }}>
    {["uyuni-espejo", "china-agujas", "hielo-techo", "cano-vertical"].map((n, k) => (
      <div key={n} style={{ position: "absolute", left: (k % 2) * 540, top: 640 + Math.floor(k / 2) * 640, width: 540, height: 640, overflow: "hidden" }}>
        <Img src={staticFile(ph(n))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    ))}
    <Center top={150} style={big(230, ZEN.lime)}>TOP 10</Center>
    <Center top={390} style={big(84)}>lugares que parecen</Center>
    <Center top={490} style={big(96, ZEN.lime)}>inventados 🌍</Center>
    <Watermark />
  </AbsoluteFill>
);
