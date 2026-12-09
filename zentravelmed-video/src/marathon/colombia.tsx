// Zen Travel (ZENTRAVELMED) · «Colombia, un país que parece contener varios mundos» (2026-12-09).
// From the user's prompt: biodiversity, fruits, the history of the food, an animated map region by region
// (8 stops), and a challenge for the comments. Real photos only: the user's own (Amazon from the air, Cocora,
// several plates) and Wikimedia Commons ones (credited on screen). The user's street photos of Cartagena look
// AI-made, so the city is shown with real Commons photos. Brand watermark ZENTRAVELMED top-right for the whole
// video, city names in an elegant italic serif (Cormorant Garamond), captions and Zen's contact outro.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-50m.json";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-colombia.json";
import credits from "./colombia-creditos.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN, ZenContact } from "./brand";
import { Credit, Polaroid } from "../estilos/fotos";

const elegant = loadCormorant("italic", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const elegantUp = loadCormorant("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] }).fontFamily;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const RATE = 1.2;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const src = (k: string) => `zen-colombia/${k}.jpg`;
const CR = credits as Record<string, string>;
// Credit line for the Commons photos on screen (the user's own photos need none).
const Cred: React.FC<{ k: string[] }> = ({ k }) => {
  const t = k.map((x) => CR[x]).filter(Boolean);
  return t.length ? <Credit text={t.join("  |  ")} /> : null;
};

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
// Frame (inside the shot that starts at mark t0) when a word is said.
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

// ---------- Building blocks ----------
// Full-bleed real photo with a camera move (zoom + pan, in % of the frame).
const Photo: React.FC<{ k: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; dur?: number; dim?: number; pos?: string; blur?: number }> = ({ k, s0 = 1.08, s1 = 1.22, x0 = 0, x1 = 0, y0 = 0, y1 = 0, dur = 75, dim = 0.15, pos = "50% 50%", blur = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={staticFile(src(k))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(s0 + (s1 - s0) * p), translate: `${x0 + (x1 - x0) * p}% ${y0 + (y1 - y0) * p}%`, filter: blur ? `blur(${blur}px) brightness(0.75)` : undefined }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dim + 0.3}) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 62%, rgba(0,0,0,${dim + 0.25}) 100%)` }} />
    </AbsoluteFill>
  );
};
// Food close-up: starts very close and pulls back a little (the plate "breathes").
const Plato: React.FC<{ k: string; pos?: string; s0?: number; s1?: number }> = ({ k, pos = "50% 50%", s0 = 1.6, s1 = 1.15 }) => <Photo k={k} s0={s0} s1={s1} dur={55} pos={pos} dim={0.1} />;
// Elegant caption: a name in italic serif with a thin rule and a small label.
const Elegant: React.FC<{ name: string; sub?: string; top?: number; a?: number; size?: number; color?: string }> = ({ name, sub, top = 250, a = 0, size = 150, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const line = interpolate(f, [a + 4, a + 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", opacity: p, translate: `0px ${(1 - p) * 30}px` }}>
      <div style={{ fontFamily: elegant, fontWeight: 700, fontSize: size, color, lineHeight: 1, letterSpacing: 1, textShadow: "0 6px 30px rgba(0,0,0,0.75), 0 2px 6px rgba(0,0,0,0.6)" }}>{name}</div>
      <div style={{ margin: "18px auto 0", width: 420 * line, height: 3, background: ZEN.lime, boxShadow: "0 2px 8px rgba(0,0,0,0.5)" }} />
      {sub ? <div style={{ marginTop: 16, fontFamily: elegantUp, fontWeight: 700, fontSize: 40, letterSpacing: 10, color: "#F4F1E8", textShadow: "0 3px 12px rgba(0,0,0,0.8)" }}>{sub}</div> : null}
    </div>
  );
};
// Small label on a food photo (name of the dish, and where it is from when it is from one place).
const Tag: React.FC<{ text: string; x?: number; y: number; a?: number; color?: string; ink?: string; rot?: number }> = ({ text, x = 540, y, a = 0, color = "#FFFFFF", ink = "#14141C", rot = -3 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 10)), background: color, color: ink, borderRadius: 14, padding: "12px 30px", boxShadow: "0 12px 26px rgba(0,0,0,0.4)", fontFamily: elegant, fontWeight: 700, fontSize: 64, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};

// ---------- Map of Colombia ----------
const topo = world as unknown as Topology;
const countries = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
const NEAR = ["Colombia", "Venezuela", "Ecuador", "Peru", "Brazil", "Panama", "Costa Rica", "Nicaragua"];
const NEARBY = countries.features.filter((c) => NEAR.includes(c.properties.name));
const proj = geoMercator().center([-74.6, 4.4]).scale(4300).translate([540, 1000]);
const gpath = geoPath(proj);
const xy = (lon: number, lat: number) => proj([lon, lat]) as [number, number];

type Stop = { name: string; sub: string; lon: number; lat: number };
const STOPS: Stop[] = [
  { name: "Medellín", sub: "ANTIOQUIA", lon: -75.57, lat: 6.24 },
  { name: "Bogotá", sub: "LA CAPITAL", lon: -74.07, lat: 4.71 },
  { name: "Eje Cafetero", sub: "SALENTO · QUINDÍO", lon: -75.57, lat: 4.64 },
  { name: "Cartagena", sub: "CARIBE", lon: -75.51, lat: 10.39 },
  { name: "Barranquilla", sub: "CARIBE", lon: -74.8, lat: 10.96 },
  { name: "Amazonas", sub: "LETICIA", lon: -69.94, lat: -4.21 },
  { name: "Pacífico", sub: "NUQUÍ · CHOCÓ", lon: -77.27, lat: 5.71 },
  { name: "San Andrés", sub: "Y PROVIDENCIA", lon: -81.7, lat: 12.55 },
];
const ISLANDS: [number, number, number][] = [
  [-81.7, 12.55, 7],
  [-81.37, 13.35, 5],
];

// The camera flies over a map of Colombia: from `prev` (or the whole country) to stop `i`.
const ColombiaMap: React.FC<{ i: number | null; prev?: number | null; dur?: number; zoom?: number; showAll?: number; title?: boolean }> = ({ i, prev = null, dur = 34, zoom = 2.1, showAll = 0, title = true }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: ease });
  const whole = { c: [540, 1000] as [number, number], z: 0.95 };
  const A = prev === null ? whole : { c: xy(STOPS[prev].lon, STOPS[prev].lat), z: zoom };
  const B = i === null ? whole : { c: xy(STOPS[i].lon, STOPS[i].lat), z: zoom };
  // Pull out a little in the middle of the flight, so the viewer sees where we are going.
  const dip = prev !== null && i !== null ? Math.sin(t * Math.PI) * 0.55 : 0;
  const z = A.z + (B.z - A.z) * t - dip;
  const cx = A.c[0] + (B.c[0] - A.c[0]) * t;
  const cy = A.c[1] + (B.c[1] - A.c[1]) * t;
  const camY = 1060; // the stop sits a bit below the middle (the city name goes on top)
  const visible = (k: number) => (showAll ? f >= showAll + k * 3 : k === i || k === prev);
  const trail = prev !== null && i !== null ? { a: xy(STOPS[prev].lon, STOPS[prev].lat), b: xy(STOPS[i].lon, STOPS[i].lat) } : null;
  const fly = interpolate(f, [2, dur - 2], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #13506E 0%, #07263A 80%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${540 - cx * z}px, ${camY - cy * z}px) scale(${z})` }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {Array.from({ length: 24 }, (_, k) => (
            <line key={k} x1={-2000} x2={3000} y1={-600 + k * 140} y2={-600 + k * 140} stroke="rgba(255,255,255,0.04)" strokeWidth={2 / z} />
          ))}
          {NEARBY.map((c) => (
            <path key={c.properties.name} d={gpath(c) ?? undefined} fill={c.properties.name === "Colombia" ? "url(#col)" : "#1E4A3A"} stroke={c.properties.name === "Colombia" ? "#F4F1E8" : "#0F2E25"} strokeWidth={(c.properties.name === "Colombia" ? 3 : 1.5) / z} />
          ))}
          <defs>
            <linearGradient id="col" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3FA66A" />
              <stop offset="100%" stopColor="#1E7A4C" />
            </linearGradient>
          </defs>
          {ISLANDS.map(([lon, lat, r]) => {
            const [x, y] = xy(lon, lat);
            return <circle key={lon} cx={x} cy={y} r={r} fill="#3FA66A" stroke="#F4F1E8" strokeWidth={2 / z} />;
          })}
          {trail ? (
            <line x1={trail.a[0]} y1={trail.a[1]} x2={trail.a[0] + (trail.b[0] - trail.a[0]) * fly} y2={trail.a[1] + (trail.b[1] - trail.a[1]) * fly} stroke="#FFFFFF" strokeWidth={6 / z} strokeDasharray={`${2 / z} ${14 / z}`} strokeLinecap="round" />
          ) : null}
        </svg>
        {STOPS.map((s, k) => {
          if (!visible(k)) return null;
          const [x, y] = xy(s.lon, s.lat);
          const isNow = k === i;
          const a = showAll ? showAll + k * 3 : isNow ? dur - 8 : 0;
          const p = pop(f, a, 10);
          return (
            <div key={s.name} style={{ position: "absolute", left: x, top: y, scale: String((1 / z) * p) }}>
              {isNow ? <div style={{ position: "absolute", left: -60, top: -60, width: 120, height: 120, borderRadius: 60, border: `6px solid ${ZEN.lime}`, scale: String(0.5 + ((f % 26) / 26) * 0.9), opacity: 1 - (f % 26) / 26 }} /> : null}
              <div style={{ position: "absolute", left: -16, top: -16, width: 32, height: 32, borderRadius: 16, background: isNow ? ZEN.lime : "#FFFFFF", border: "6px solid #0B2E1A" }} />
              {showAll ? (
                <div style={{ position: "absolute", left: x > 700 ? undefined : 28, right: x > 700 ? 28 : undefined, top: -30, whiteSpace: "nowrap", fontFamily: elegant, fontWeight: 700, fontSize: 46, color: "#FFFFFF", textShadow: "0 3px 10px rgba(0,0,0,0.8)" }}>{s.name}</div>
              ) : null}
            </div>
          );
        })}
      </div>
      {title && i !== null ? <Elegant name={STOPS[i].name} sub={STOPS[i].sub} top={230} a={dur - 10} size={i === 2 ? 130 : 150} /> : null}
    </AbsoluteFill>
  );
};

// Colombia's outline used as a window: photos play inside the shape of the country.
const colombiaFeature = countries.features.find((c) => c.properties.name === "Colombia")!;
const ColombiaWindow: React.FC<{ photos: string[]; every?: number; scale?: number; y?: number }> = ({ photos, every = 9, scale = 0.95, y = 0 }) => {
  const f = useCurrentFrame();
  const k = Math.floor(f / every) % photos.length;
  const d = gpath(colombiaFeature) ?? "";
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: 1920, transformOrigin: "540px 1000px", scale: String(scale) }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="colclip">
            <path d={d} />
          </clipPath>
        </defs>
        <g clipPath="url(#colclip)">
          <image href={staticFile(src(photos[k]))} x={60} y={380} width={960} height={1240} preserveAspectRatio="xMidYMid slice" />
        </g>
        <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={6} />
      </svg>
    </div>
  );
};

// ---------- 0. Hook: beaches, mountains, jungles… a whole world ----------
const Playas: React.FC = () => (
  <AbsoluteFill>
    <Photo k="johnny-cay" s0={1.35} s1={1.15} dur={50} pos="50% 50%" />
    <Elegant name="playas" top={300} size={170} />
    <Cred k={["johnny-cay"]} />
  </AbsoluteFill>
);
const Montanas: React.FC = () => (
  <AbsoluteFill>
    <Photo k="cocora" s0={1.05} s1={1.25} y0={4} y1={-2} dur={50} />
    <Elegant name="montañas" top={300} size={170} />
  </AbsoluteFill>
);
const Selvas: React.FC = () => (
  <AbsoluteFill>
    <Photo k="amazonas-aerea" s0={1.6} s1={1.2} dur={45} />
    <Elegant name="selvas" top={300} size={170} />
  </AbsoluteFill>
);
const MUNDO = ["ballena-col", "cartagena-aerea", "lulo", "cafe-cerezas", "bandeja", "jaguar", "carnaval", "cocora-valle"];
const UnMundo: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(MUNDO.length - 1, Math.floor(f / 7));
  const flash = interpolate(f % 7, [0, 3], [0.45, 0], clamp);
  const a = at(0, "mundo", startsAt(0, ["montañas", "selvas", "pero"])[3]) - 4;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, scale: String(1.12 + (f % 7) * 0.012) }}>
        <Photo k={MUNDO[k]} s0={1.1} s1={1.1} dur={1} />
      </div>
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: f > 2 ? flash : 0 }} />
      <Text3D text="un mundo entero" y={280} size={120} color="#FFFFFF" side={ZEN.greenDark} at={a} enter="drop" />
      <Center top={430} style={{ ...big(74, ZEN.lime), opacity: pop(f, a + 8, 10) }}>dentro de un solo país</Center>
    </AbsoluteFill>
  );
};

// ---------- 1. Unknown even to Colombians ----------
const Desconocido: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#07263A" }}>
      <ColombiaWindow photos={["cocora-valle", "amazonas-curva", "cartagena-aerea", "johnny-cay", "cano-cristales"]} every={10} scale={interpolate(f, [0, 90], [0.8, 0.95], clamp)} />
      <Center top={240} style={{ ...big(96), opacity: pop(f, 4, 10) }}>lo más impresionante…</Center>
    </AbsoluteFill>
  );
};
const RAROS = [
  { k: "rana", c: "¿esta rana?", x: 300, y: 760, r: -8 },
  { k: "borojo", c: "¿esta fruta?", x: 770, y: 1000, r: 6 },
  { k: "cano-cristales", c: "¿este río?", x: 360, y: 1270, r: -4 },
];
const Raros: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="amazonas-curva" blur={14} dim={0.35} s0={1.2} s1={1.3} />
      <Center top={230} style={big(84)}>desconocidas</Center>
      <Center top={330} style={big(64, ZEN.lime)}>incluso para los colombianos</Center>
      {RAROS.map((r, k) => (
        <Polaroid key={r.k} src={src(r.k)} x={r.x} y={r.y} w={430} h={330} rot={r.r} at={2 + k * 6} caption={r.c} seed={r.k} from={k % 2 ? "right" : "left"} />
      ))}
      {f > 8 ? <Cred k={RAROS.map((r) => r.k)} /> : null}
    </AbsoluteFill>
  );
};

// ---------- 2. Biodiversity ----------
const M2 = ["biodiversos", "según", "aquí", "una", "desde", "amazonas", "montañas"];
const T2 = startsAt(2, M2);
const Animal: React.FC<{ k: string; name: string; pos?: string; s0?: number; s1?: number; x0?: number; x1?: number }> = ({ k, name, pos, s0 = 1.35, s1 = 1.1, x0 = 0, x1 = 0 }) => (
  <AbsoluteFill>
    <Photo k={k} s0={s0} s1={s1} x0={x0} x1={x1} dur={50} pos={pos} />
    <Elegant name={name} top={1280} size={110} a={4} />
    <Cred k={[k]} />
  </AbsoluteFill>
);
const Jaguar: React.FC = () => <Animal k="jaguar" name="jaguar" pos="50% 40%" />;
const Colibri: React.FC = () => <Animal k="colibri" name="colibrí" s0={1.5} s1={1.2} />;
const Condor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="condor" s0={1.25} s1={1.45} x0={-3} x1={3} dur={70} />
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", rotate: "-6deg", scale: String(interpolate(f, [at(2, "2026", T2[2]) - 2, at(2, "2026", T2[2]) + 5], [2.4, 1], { ...clamp, easing: Easing.in(Easing.cubic) })), opacity: f >= at(2, "2026", T2[2]) - 2 ? 1 : 0, border: `10px solid ${ZEN.lime}`, borderRadius: 18, padding: "8px 30px", background: "rgba(11,30,20,0.85)", ...label(64, ZEN.lime) }}>
        CIFRAS OFICIALES 2026
      </div>
      <Elegant name="cóndor andino" top={1280} size={100} a={4} />
      <Cred k={["condor"]} />
    </AbsoluteFill>
  );
};
const GRID = ["oso", "rana", "delfin", "orquidea", "colibri", "jaguar"];
const Contador: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "83700", T2[3]);
  const n = Math.round(interpolate(f, [a - 4, a + 40], [0, 83725], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: "#08140E" }}>
      {GRID.map((k, i) => (
        <div key={k} style={{ position: "absolute", left: (i % 2) * 540, top: Math.floor(i / 2) * 640, width: 540, height: 640, overflow: "hidden", opacity: pop(f, i * 2, 8) }}>
          <Img src={staticFile(src(k))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.1 + f * 0.002), filter: "brightness(0.55)" }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 60, right: 60, top: 700, padding: "36px 0", background: "rgba(6,20,13,0.82)", borderTop: `4px solid ${ZEN.lime}`, borderBottom: `4px solid ${ZEN.lime}`, textAlign: "center" }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 190, color: "#FFFFFF", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{n.toLocaleString("es-CO")}</div>
        <div style={{ ...label(58, ZEN.lime), marginTop: 14, letterSpacing: 4 }}>ESPECIES REGISTRADAS</div>
        <div style={{ ...label(30, "rgba(255,255,255,0.75)"), marginTop: 14, fontWeight: 600 }}>Ministerio de Ambiente · 2026</div>
      </div>
      <Cred k={GRID} />
    </AbsoluteFill>
  );
};
const Delfin: React.FC = () => <Animal k="delfin" name="delfín rosado" s0={1.3} s1={1.12} />;
const RanaOrquidea: React.FC = () => {
  const f = useCurrentFrame();
  const half = 22;
  return (
    <AbsoluteFill>
      <Photo k={f < half ? "rana" : "orquidea"} s0={1.4} s1={1.2} dur={40} />
      <Elegant name={f < half ? "rana venenosa" : "orquídea"} top={1280} size={100} a={f < half ? 2 : half + 2} />
      <Cred k={[f < half ? "rana" : "orquidea"]} />
    </AbsoluteFill>
  );
};
const AmazonasBio: React.FC = () => (
  <AbsoluteFill>
    <Photo k="amazonas-curva" s0={1.5} s1={1.15} dur={40} />
    <Elegant name="Amazonas" top={300} size={150} a={2} />
  </AbsoluteFill>
);
const Andes: React.FC = () => (
  <AbsoluteFill>
    <Photo k="cocora-valle" s0={1.1} s1={1.3} x0={-3} x1={2} dur={60} />
    <Polaroid src={src("oso")} x={560} y={1100} w={520} h={400} rot={-4} at={6} caption="oso de anteojos" seed="oso" />
    <Elegant name="los Andes" top={300} size={150} a={2} />
    <Cred k={["oso"]} />
  </AbsoluteFill>
);

// ---------- 3. Fruits ----------
type Fruta = { k: string; n: string; c: string };
const FRUTAS: Fruta[] = [
  { k: "lulo", n: "lulo", c: "#F2A007" },
  { k: "maracuya", n: "maracuyá", c: "#F7C600" },
  { k: "guanabana", n: "guanábana", c: "#7DB24A" },
  { k: "granadilla", n: "granadilla", c: "#F08A1C" },
  { k: "uchuva", n: "uchuva", c: "#FFB300" },
  { k: "curuba", n: "curuba", c: "#F4D35E" },
  { k: "feijoa", n: "feijoa", c: "#5E8C31" },
  { k: "mangostino", n: "mangostino", c: "#7B2D5C" },
  { k: "borojo", n: "borojó", c: "#6B3E26" },
  { k: "gulupa", n: "gulupa", c: "#5B2A6E" },
  { k: "chontaduro", n: "chontaduro", c: "#E0561C" },
];
const fruit = (k: string) => FRUTAS.find((x) => x.k === k)!;
const M3 = ["despensa", "algunas", "has", "borojó", "gulupa", "chontaduro"];
const FrutasIntro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0E1A12" }}>
      {FRUTAS.slice(0, 9).map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: (i % 3) * 360, top: 300 + Math.floor(i / 3) * 440, width: 360, height: 440, overflow: "hidden", scale: String(pop(f, i * 2, 10)) }}>
          <Img src={staticFile(src(x.k))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      ))}
      <Center top={140} style={big(96)}>¿y nuestras frutas?</Center>
    </AbsoluteFill>
  );
};
// Fruit parade: each fruit fills the screen on its own colour, with its name.
const Desfile: React.FC<{ list: string[]; each: number }> = ({ list, each }) => {
  const f = useCurrentFrame();
  const i = Math.min(list.length - 1, Math.floor(f / each));
  const x = fruit(list[i]);
  const l = f - i * each;
  const p = interpolate(l, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: x.c }}>
      <div style={{ position: "absolute", left: 90, right: 90, top: 520, height: 900, borderRadius: 30, overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.35)", translate: `${(1 - p) * 900}px 0`, rotate: `${(1 - p) * 8}deg` }}>
        <Img src={staticFile(src(x.k))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.15 - l * 0.006) }} />
      </div>
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 170, color: "#FFFFFF", textShadow: "0 6px 24px rgba(0,0,0,0.35)", opacity: p }}>{x.n}</div>
      <Cred k={[x.k]} />
    </AbsoluteFill>
  );
};
const Desfile1: React.FC = () => <Desfile list={["lulo", "maracuya", "guanabana", "granadilla"]} each={15} />;
const Desfile2: React.FC = () => <Desfile list={["uchuva", "curuba", "feijoa", "mangostino"]} each={28} />;
const HasProbado: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0E1A12" }}>
      {["borojo", "gulupa", "chontaduro"].map((k, i) => (
        <div key={k} style={{ position: "absolute", left: 0, right: 0, top: 560 + i * 420, height: 400, overflow: "hidden", translate: `${(1 - pop(f, 4 + i * 4, 12)) * (i % 2 ? 1100 : -1100)}px 0` }}>
          <Img src={staticFile(src(k))} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(18px) brightness(0.7)" }} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", ...big(150) }}>?</div>
        </div>
      ))}
      <Center top={240} style={big(110)}>¿has probado…?</Center>
    </AbsoluteFill>
  );
};
const Revela: React.FC<{ k: string }> = ({ k }) => {
  const x = fruit(k);
  const f = useCurrentFrame();
  const blur = interpolate(f, [0, 10], [24, 0], clamp);
  return (
    <AbsoluteFill style={{ background: x.c }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img src={staticFile(src(k))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.4 - f * 0.004), filter: `blur(${blur}px)` }} />
      </div>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 40%)" }} />
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 190, color: "#FFFFFF", textShadow: "0 6px 30px rgba(0,0,0,0.7)", scale: String(pop(f, 4, 12)) }}>{x.n}</div>
      <Cred k={[k]} />
    </AbsoluteFill>
  );
};
const Borojo: React.FC = () => <Revela k="borojo" />;
const Gulupa: React.FC = () => <Revela k="gulupa" />;
// Chontaduro, then a short visual pause: "¿lo has probado?" — the question stays in the air.
const Chontaduro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Revela k="chontaduro" />
      <div style={{ position: "absolute", left: 540, top: 1250, translate: "-50% -50%", scale: String(pop(f, 26, 12)), rotate: "-4deg", background: "#FFFFFF", borderRadius: 20, padding: "14px 40px", ...label(66, "#14141C") }}>¿cuál has probado? 👇</div>
    </AbsoluteFill>
  );
};

// ---------- 4. Where the food comes from ----------
const M4 = ["no", "mezcla", "maíz", "papa", "mientras", "ganado", "llegaron"];
const T4 = startsAt(4, M4);
const Historia: React.FC = () => (
  <AbsoluteFill>
    <Photo k="balsa-muisca" s0={1.5} s1={1.2} dur={60} dim={0.25} />
    <Elegant name="una historia" top={260} size={150} a={2} />
    <Elegant name="fascinante" top={420} size={130} a={10} color={ZEN.lime} />
    <Center top={1330} style={{ ...label(40), textShadow: "0 3px 10px #000" }}>Balsa muisca · Museo del Oro, Bogotá</Center>
    <Cred k={["balsa-muisca"]} />
  </AbsoluteFill>
);
const TRES = [
  { k: "maiz", t: "indígena" },
  { k: "trigo", t: "española" },
  { k: "palenque", t: "africana" },
];
const UnaSola: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0B10" }}>
      {TRES.map((x, i) => (
        <div key={x.k} style={{ position: "absolute", left: i * 360, top: 0, width: 360, height: 1920, overflow: "hidden", translate: `0 ${(1 - pop(f, i * 4, 14)) * (i % 2 ? 1920 : -1920)}px` }}>
          <Img src={staticFile(src(x.k))} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.7)" }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 1150, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 70, color: "#FFFFFF", textShadow: "0 4px 14px rgba(0,0,0,0.9)" }}>{x.t}</div>
        </div>
      ))}
      <Center top={250} style={big(84)}>no nació de</Center>
      <Center top={350} style={big(100, ZEN.lime)}>una sola cultura</Center>
      <Cred k={TRES.map((x) => x.k)} />
    </AbsoluteFill>
  );
};
// Three roots on a map: arrows from the Americas, Spain and Africa reach Colombia.
const Raices: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[2];
  const roots = [
    { n: "raíces indígenas", from: [540, 1100], a: at(4, "indígenas", t0) - 6, c: "#F2B33D" },
    { n: "influencias españolas", from: [990, 560], a: at(4, "españolas", t0) - 6, c: "#E5412D" },
    { n: "aportes africanos", from: [1000, 1360], a: at(4, "africanos", t0) - 6, c: "#4FB477" },
  ];
  const col = [300, 980];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 40% 50%, #13506E 0%, #07263A 80%)" }}>
      <Center top={240} style={big(100)}>una mezcla</Center>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={col[0]} cy={col[1]} r={90} fill="#3FA66A" stroke="#FFFFFF" strokeWidth={6} />
        {roots.map((r) => {
          const p = interpolate(f, [r.a, r.a + 16], [0, 1], { ...clamp, easing: ease });
          const x = r.from[0] + (col[0] - r.from[0]) * p;
          const y = r.from[1] + (col[1] - r.from[1]) * p;
          return p > 0 ? <line key={r.n} x1={r.from[0]} y1={r.from[1]} x2={x} y2={y} stroke={r.c} strokeWidth={14} strokeLinecap="round" strokeDasharray="4 22" /> : null;
        })}
      </svg>
      <div style={{ position: "absolute", left: col[0], top: col[1], translate: "-50% -50%", fontFamily: elegant, fontWeight: 700, fontSize: 52, color: "#FFFFFF" }}>Colombia</div>
      {roots.map((r) => (
        <div key={r.n} style={{ position: "absolute", left: Math.min(r.from[0], 760), top: r.from[1] + 40, translate: "-50% 0", scale: String(pop(f, r.a, 10)), background: r.c, borderRadius: 16, padding: "10px 24px", fontFamily: elegant, fontWeight: 700, fontSize: 54, color: "#FFFFFF", whiteSpace: "nowrap", boxShadow: "0 10px 24px rgba(0,0,0,0.4)" }}>
          {r.n}
        </div>
      ))}
    </AbsoluteFill>
  );
};
const Ingrediente: React.FC<{ k: string; name: string; tag: string; tagColor: string; pos?: string }> = ({ k, name, tag, tagColor, pos }) => (
  <AbsoluteFill>
    <Plato k={k} pos={pos} />
    <Elegant name={name} top={280} size={160} a={2} />
    <Tag text={tag} y={1320} a={6} color={tagColor} ink="#FFFFFF" />
    <Cred k={[k]} />
  </AbsoluteFill>
);
const Maiz: React.FC = () => <Ingrediente k="maiz" name="maíz" tag="raíz americana" tagColor="#C98A12" />;
const Papa: React.FC = () => <Ingrediente k="papa" name="papa" tag="raíz americana" tagColor="#C98A12" />;
const Trigo: React.FC = () => <Ingrediente k="trigo" name="trigo" tag="llegó de España" tagColor="#B8322A" />;
const GanadoCerdo: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[5];
  const b = at(4, "cerdo", t0) - 4;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 960, overflow: "hidden" }}>
        <Img src={staticFile(src("ganado"))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.2 - f * 0.003) }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 60, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 120, color: "#FFFFFF", textShadow: "0 4px 20px #000" }}>el ganado</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, height: 960, overflow: "hidden", translate: `${(1 - pop(f, b, 12)) * 1100}px 0` }}>
        <Img src={staticFile(src("cerdo"))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 60, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 120, color: "#FFFFFF", textShadow: "0 4px 20px #000" }}>y el cerdo</div>
      </div>
      <Tag text="llegaron con los españoles" y={960} a={6} color="#B8322A" ink="#FFFFFF" rot={-2} />
      <Cred k={["ganado", "cerdo"]} />
    </AbsoluteFill>
  );
};
// From the old ingredients to today's plates: the photo of corn wipes into an arepa, the pig into chicharrón…
const HoyPlatos: React.FC = () => {
  const f = useCurrentFrame();
  const pairs = [
    { a: "maiz", b: "arepa-chocolo", n: "maíz → arepa" },
    { a: "cerdo", b: "frijoles", n: "cerdo → chicharrón" },
  ];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {pairs.map((p, i) => {
        const w = interpolate(f, [6 + i * 6, 22 + i * 6], [0, 100], { ...clamp, easing: ease });
        return (
          <div key={p.n} style={{ position: "absolute", left: 0, right: 0, top: i * 960, height: 960, overflow: "hidden" }}>
            <Img src={staticFile(src(p.a))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(0.6) brightness(0.8)" }} />
            <Img src={staticFile(src(p.b))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", clipPath: `inset(0 ${100 - w}% 0 0)` }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: i ? 70 : 760, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 96, color: "#FFFFFF", textShadow: "0 4px 18px #000" }}>{p.n}</div>
          </div>
        );
      })}
      <Cred k={["arepa-chocolo", "frijoles"]} />
    </AbsoluteFill>
  );
};

// ---------- 5. Bridge to the map ----------
const MapaTodos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <ColombiaMap i={null} showAll={6} title={false} />
      <Center top={240} style={{ ...big(96), opacity: pop(f, 0, 10) }}>región por región</Center>
    </AbsoluteFill>
  );
};
const Provoca: React.FC = () => (
  <AbsoluteFill>
    <Photo k="bandeja" blur={10} dim={0.3} s0={1.2} s1={1.3} />
    <Polaroid src={src("ajiaco")} x={300} y={820} w={400} h={320} rot={-7} at={0} seed="pa" />
    <Polaroid src={src("pescado-coco")} x={770} y={980} w={400} h={320} rot={6} at={4} seed="pb" from="right" />
    <Polaroid src={src("encocado")} x={380} y={1260} w={400} h={320} rot={-3} at={8} seed="pc" from="left" />
    <Center top={250} style={big(96)}>¿cuál te</Center>
    <Center top={360} style={big(120, ZEN.lime)}>provoca más?</Center>
    <Cred k={["ajiaco"]} />
  </AbsoluteFill>
);

// ---------- 6–13. Regions ----------
const Mapa: React.FC<{ i: number }> = ({ i }) => <ColombiaMap i={i} prev={i === 0 ? null : i - 1} />;
// A landmark (full photo) with up to two polaroids of other places of the region.
const Lugar: React.FC<{ k: string; name?: string; pols?: { k: string; c: string }[]; pos?: string; extra?: React.ReactNode; s0?: number; s1?: number }> = ({ k, name, pols = [], pos, extra, s0 = 1.25, s1 = 1.08 }) => (
  <AbsoluteFill>
    <Photo k={k} s0={s0} s1={s1} x0={-2} x1={2} dur={60} pos={pos} />
    {name ? <Elegant name={name} top={250} size={110} a={2} /> : null}
    {pols.map((p, j) => (
      <Polaroid key={p.k} src={src(p.k)} x={j ? 760 : 320} y={j ? 1260 : 980} w={380} h={290} rot={j ? 6 : -6} at={8 + j * 8} caption={p.c} seed={p.k} from={j ? "right" : "left"} />
    ))}
    {extra}
    <Cred k={[k, ...pols.map((p) => p.k)]} />
  </AbsoluteFill>
);
const Comida: React.FC<{ k: string; name: string; from?: string; pos?: string; pol?: { k: string; c: string; a: number }; s0?: number; s1?: number }> = ({ k, name, from, pos, pol, s0, s1 }) => (
  <AbsoluteFill>
    <Plato k={k} pos={pos} s0={s0} s1={s1} />
    <Tag text={name} y={330} a={2} />
    {from ? <Center top={410} style={{ ...label(40), textShadow: "0 3px 10px #000" }}>{from}</Center> : null}
    {pol ? <Polaroid src={src(pol.k)} x={700} y={1150} w={420} h={320} rot={5} at={pol.a} caption={pol.c} seed={pol.k} from="right" /> : null}
    <Cred k={[k, ...(pol ? [pol.k] : [])]} />
  </AbsoluteFill>
);

// Medellín
const MapMed: React.FC = () => <Mapa i={0} />;
const Comuna13: React.FC = () => <Lugar k="comuna13" name="Comuna 13" pols={[{ k: "pueblito-paisa", c: "Pueblito Paisa" }, { k: "silleteros", c: "silletas" }]} />;
const Frijoles: React.FC = () => <Comida k="frijoles" name="fríjoles con chicharrón" pos="50% 50%" />;
const Bandeja: React.FC = () => <Comida k="bandeja" name="bandeja paisa" pol={{ k: "mondongo", c: "mondongo", a: 10 }} />;
// Bogotá
const MapBog: React.FC = () => <Mapa i={1} />;
const Monserrate: React.FC = () => <Lugar k="monserrate" name="Monserrate" pols={[{ k: "candelaria", c: "La Candelaria" }, { k: "museo-oro", c: "Museo del Oro" }]} />;
const Ajiaco: React.FC = () => {
  const a = at(7, "changua", startsAt(7, ["frío", "ajiaco"])[2]) - 4;
  return (
    <AbsoluteFill>
      <Plato k="ajiaco" />
      <Tag text="ajiaco santafereño" y={330} a={2} />
      <Polaroid src={src("changua")} x={330} y={1120} w={380} h={290} rot={-6} at={a} caption="changua" seed="ch" from="left" />
      <Polaroid src={src("chocolate")} x={770} y={1240} w={360} h={280} rot={5} at={a + 6} caption="chocolate con queso" seed="cq" from="right" />
      <Cred k={["ajiaco", "changua", "chocolate"]} />
    </AbsoluteFill>
  );
};
// Eje Cafetero
const MapEje: React.FC = () => <Mapa i={2} />;
const Cafe: React.FC = () => <Lugar k="cafe-cerezas" name="café" pols={[{ k: "cafetal", c: "cafetal" }]} s0={1.5} s1={1.2} />;
const Salento: React.FC = () => <Lugar k="cocora-valle" name="Valle de Cocora" pols={[{ k: "salento", c: "Salento" }]} />;
const Chocolo: React.FC = () => <Comida k="arepa-chocolo" name="arepa de chócolo" pol={{ k: "trucha", c: "trucha frita", a: 8 }} />;
// Cartagena
const MapCtg: React.FC = () => <Mapa i={3} />;
const Murallas: React.FC = () => <Lugar k="cartagena-aerea" name="Ciudad Amurallada" pols={[{ k: "san-felipe", c: "San Felipe" }, { k: "getsemani", c: "Getsemaní" }]} />;
const PescadoCoco: React.FC = () => <Comida k="pescado-coco" name="pescado y arroz con coco" pol={{ k: "posta", c: "posta cartagenera", a: 12 }} />;
const Frituras: React.FC = () => <Comida k="fritos" name="arepa de huevo y carimañola" from="Caribe colombiano" pol={{ k: "mote", c: "mote de queso", a: 10 }} />;
// Barranquilla
const MapBaq: React.FC = () => <Mapa i={4} />;
const ArrozLisa: React.FC = () => <Comida k="arroz-lisa" name="arroz de lisa" pol={{ k: "butifarra", c: "butifarra", a: 10 }} />;
const Carnaval: React.FC = () => <Lugar k="carnaval" name="Carnaval" s0={1.3} s1={1.1} />;
const Malecon: React.FC = () => <Lugar k="barranquilla-malecon" name="Gran Malecón" />;
// Amazonas
const MapAma: React.FC = () => <Mapa i={5} />;
const PescadoCasabe: React.FC = () => <Comida k="pescado-casabe" name="pescado de río y casabe" />;
const Selva: React.FC = () => <Lugar k="amazonas-curva" name="río Amazonas" s0={1.5} s1={1.15} />;
const Leticia: React.FC = () => <Lugar k="leticia" name="Leticia" />;
// Pacífico
const MapPac: React.FC = () => <Mapa i={6} />;
const Encocado: React.FC = () => <Comida k="encocado" name="encocado de mariscos" />;
const Nuqui: React.FC = () => <Lugar k="nuqui" name="Nuquí" />;
const Ballena: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Lugar
      k="ballena-col"
      name="ballenas jorobadas"
      s0={1.15}
      s1={1.35}
      extra={<div style={{ position: "absolute", left: 540, top: 1300, translate: "-50% -50%", scale: String(pop(f, 10, 10)), background: "rgba(7,38,58,0.88)", borderRadius: 16, padding: "12px 30px", ...label(50) }}>temporada: julio a octubre</div>}
    />
  );
};
// Islands
const MapIsl: React.FC = () => <Mapa i={7} />;
const Raizal: React.FC = () => <Lugar k="san-luis" name="San Andrés" pols={[{ k: "providencia", c: "Providencia" }]} />;
const Rondon: React.FC = () => <Comida k="rondon" name="rondón" from="plato raizal" s0={1.25} s1={1.05} />;
const SieteColores: React.FC = () => <Lugar k="siete-colores" name="el mar de siete colores" s0={1.4} s1={1.1} />;

// ---------- 14. Close ----------
const Destino: React.FC = () => (
  <AbsoluteFill>
    <Photo k="cartagena-aerea" s0={1.3} s1={1.1} dur={60} />
    <Elegant name="no es solo" top={260} size={130} a={0} />
    <Elegant name="un destino" top={400} size={150} a={6} color={ZEN.lime} />
    <Cred k={["cartagena-aerea"]} />
  </AbsoluteFill>
);
const MEZCLA = [
  { k: "carnaval", w: "culturas" },
  { k: "bandeja", w: "sabores" },
  { k: "cocora", w: "naturaleza" },
  { k: "silleteros", w: "personas" },
];
const Mezcla: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(14, ["es", "naturaleza"])[1];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {MEZCLA.map((m, i) => {
        const a = at(14, m.w.replace("culturas", "culturas"), t0) - 4;
        return (
          <div key={m.k} style={{ position: "absolute", left: (i % 2) * 540, top: 160 + Math.floor(i / 2) * 800, width: 540, height: 800, overflow: "hidden", opacity: f >= a ? 1 : 0.15, scale: String(f >= a ? 1 : 0.96) }}>
            <Img src={staticFile(src(m.k))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.15 - Math.max(0, f - a) * 0.003) }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 84, color: "#FFFFFF", textShadow: "0 4px 18px #000" }}>{m.w}</div>
          </div>
        );
      })}
      <Cred k={["carnaval", "silleteros"]} />
    </AbsoluteFill>
  );
};
const CadaRegion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #13506E 0%, #07263A 80%)" }}>
      <ColombiaWindow photos={["cocora", "pescado-coco", "carnaval", "amazonas-aerea", "johnny-cay", "comuna13", "ajiaco", "ballena-col"]} every={7} scale={interpolate(f, [0, 80], [0.85, 1], clamp)} />
      <Elegant name="cada región," top={230} size={120} a={0} />
      <Elegant name="un mundo diferente" top={360} size={110} a={at(14, "mundo", startsAt(14, ["es", "naturaleza"])[2]) - 4} color={ZEN.lime} />
    </AbsoluteFill>
  );
};

// ---------- 15. The challenge ----------
const M15 = ["si", "plato", "ciudad", "cuáles"];

const Reto: React.FC = () => (
  <AbsoluteFill>
    <Photo k="cocora" blur={12} dim={0.35} />
    <Text3D text="un reto" y={760} size={200} color={ZEN.lime} side={ZEN.greenDark} at={0} enter="spin" />
  </AbsoluteFill>
);
const Extranjero: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="cartagena-calle" s0={1.2} s1={1.05} dur={60} />
      <Center top={260} style={big(84)}>recomiéndale</Center>
      <Center top={360} style={big(96, ZEN.lime)}>a un extranjero…</Center>
      <div style={{ position: "absolute", left: 540, top: 1150, translate: "-50% -50%", fontSize: 200, scale: String(pop(f, 6, 12)), rotate: `${Math.sin(f / 6) * 6}deg` }}>✈️</div>
      <Cred k={["cartagena-calle"]} />
    </AbsoluteFill>
  );
};
// Slot machine: photos spin and stop on a question mark.
const Ruleta: React.FC<{ photos: string[]; title: string; color: string }> = ({ photos, title, color }) => {
  const f = useCurrentFrame();
  const speed = interpolate(f, [0, 40], [1, 0], clamp);
  const pos = (1 - Math.pow(1 - Math.min(1, f / 40), 3)) * photos.length * 3;
  return (
    <AbsoluteFill style={{ background: color }}>
      <div style={{ position: "absolute", left: 90, right: 90, top: 560, height: 820, overflow: "hidden", borderRadius: 30, border: "10px solid #FFFFFF", boxShadow: "0 30px 60px rgba(0,0,0,0.4)" }}>
        {photos.map((k, i) => {
          const y = (((i - pos) % photos.length) + photos.length) % photos.length;
          return <Img key={k} src={staticFile(src(k))} style={{ position: "absolute", left: 0, top: (y > photos.length / 2 ? y - photos.length : y) * 820, width: "100%", height: 820, objectFit: "cover", filter: `blur(${speed * 8}px)` }} />;
        })}
      </div>
      <Center top={250} style={big(110)}>{title}</Center>
    </AbsoluteFill>
  );
};
const RuletaPlato: React.FC = () => <Ruleta photos={["bandeja", "ajiaco", "pescado-coco", "encocado", "arroz-lisa", "frijoles"]} title="UN solo plato" color="#B8322A" />;
const RuletaCiudad: React.FC = () => <Ruleta photos={["cartagena-aerea", "comuna13", "monserrate", "salento", "johnny-cay", "leticia"]} title="UNA sola ciudad" color="#14532D" />;
const Cuales: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B0B10" }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: 560 + i * 640, height: 600, display: "flex", alignItems: "center", justifyContent: "center", background: i ? "#14532D" : "#B8322A", translate: `${(1 - pop(f, i * 5, 12)) * (i ? 1100 : -1100)}px 0` }}>
          <div style={{ fontFamily: elegant, fontWeight: 700, fontSize: 120, color: "#FFFFFF" }}>{i ? "ciudad: ¿…?" : "plato: ¿…?"}</div>
        </div>
      ))}
      <Center top={250} style={big(110)}>¿cuáles elegirías?</Center>
    </AbsoluteFill>
  );
};

// ---------- 16. Comments ----------
const Comentarios: React.FC = () => (
  <AbsoluteFill>
    <Photo k="cocora-valle" blur={12} dim={0.35} />
    <Center top={230} style={big(100)}>déjalo aquí 👇</Center>
    <CommentBubble text="Bandeja paisa y Medellín 🔥" user="paisa_de_corazon" y={640} at={6} width={700} tilt={-3} />
    <CommentBubble text="Ajiaco y Cartagena, sin duda" user="viajera_col" y={880} at={14} width={700} tilt={2} />
    <CommentBubble text="Arroz de lisa y Barranquilla 🎉" user="curramba_bella" y={1120} at={22} width={700} tilt={-2} />
  </AbsoluteFill>
);
const Proximo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="carnaval" s0={1.2} s1={1.05} dur={50} dim={0.35} />
      <Center top={260} style={big(90)}>los mejores</Center>
      <Center top={370} style={big(100, ZEN.lime)}>van al próximo video</Center>
      <div style={{ position: "absolute", left: 540, top: 1100, translate: "-50% -50%", scale: String(pop(f, 6, 12)), fontSize: 220 }}>🎬</div>
      <Cred k={["carnaval"]} />
    </AbsoluteFill>
  );
};

// ---------- 17. Like and follow ----------
const Orgullo: React.FC = () => (
  <AbsoluteFill>
    <Photo k="cocora" s0={1.3} s1={1.1} dur={60} />
    <Elegant name="orgullo" top={260} size={170} a={0} />
    <Elegant name="colombiano" top={430} size={130} a={8} color={ZEN.lime} />
  </AbsoluteFill>
);
const Like: React.FC = () => {
  const f = useCurrentFrame();
  const beat = 1 + Math.max(0, Math.sin(f / 4)) * 0.08;
  return (
    <AbsoluteFill>
      <Photo k="johnny-cay" blur={10} dim={0.3} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", fontSize: 340, scale: String(pop(f, 0, 12) * beat) }}>❤️</div>
      <Center top={260} style={big(110)}>regálanos un like</Center>
      <Cred k={["johnny-cay"]} />
    </AbsoluteFill>
  );
};
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="amazonas-aerea" s0={1.3} s1={1.15} dim={0.45} />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={320} />
        </div>
      </div>
      <Center top={1040} style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 90, letterSpacing: 8, color: "#FFFFFF", textShadow: "0 4px 18px #000" }}>ZENTRAVELMED</Center>
      <div style={{ position: "absolute", left: 540, top: 1190, translate: "-50% 0", scale: String(pop(f, 8, 10) * (1 + Math.max(0, Math.sin(f / 4)) * 0.05)), background: ZEN.lime, borderRadius: 40, padding: "16px 50px", ...label(70, ZEN.greenDark) }}>+ SÍGUENOS</div>
    </AbsoluteFill>
  );
};

// ---------- 18. End: animated logo, tagline and contact ----------
const LogoFinal: React.FC = () => {
  const f = useCurrentFrame();
  const spin = interpolate(f, [0, 22], [-180, 0], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const s = interpolate(f, [0, 22], [0.2, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const ring = interpolate(f, [10, 40], [0, 1], clamp);
  const letters = "ZENTRAVELMED".split("");
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%" }}>
        <div style={{ position: "absolute", left: -230, top: -230, width: 460, height: 460, borderRadius: 230, border: `6px solid ${ZEN.lime}`, scale: String(0.8 + ring * 0.5), opacity: 1 - ring }} />
        <div style={{ rotate: `${spin}deg`, scale: String(s), borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.45)" }}>
          <Logo size={360} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1040, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        {letters.map((l, i) => (
          <span key={i} style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 104, letterSpacing: 6, color: "#FFFFFF", opacity: interpolate(f, [12 + i * 1.5, 18 + i * 1.5], [0, 1], clamp), translate: `0 ${interpolate(f, [12 + i * 1.5, 20 + i * 1.5], [40, 0], clamp)}px` }}>{l}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
    <div style={{ position: "absolute", top: 1225, left: 60, right: 60, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 70, color: "#FFFFFF", lineHeight: 1.1 }}>Colombia tiene mucho más por descubrir</div>
  </AbsoluteFill>
);

// Watermark: ZENTRAVELMED with the logo, top-right, ~70%, above every scene and transition.
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", alignItems: "center", gap: 12, opacity: 0.72, pointerEvents: "none" }}>
    <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 34, letterSpacing: 3, color: "#FFFFFF", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>ZENTRAVELMED</div>
    <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
      <Logo size={62} />
    </div>
  </div>
);

const LAST = 18;
const TF = startsAt(LAST, ["colombia"]);
const CLOSE_S = (Math.ceil(((voice.seconds[LAST] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-colombia",
  rate: RATE,
  listOf: 8,
  giftStep: LAST,
  music: "music/colombia.mp3",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "iris", "whip", "zoom", "wipe", "flash"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(10,28,20,0.78)", base: "#07130D" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Playas, Montanas, Selvas, UnMundo], ["montañas", "selvas", "pero"], [1, 2, 3]) },
    { name: "Desconocido", shots: shotsOf(1, [Desconocido, Raros], ["desconocidas"]) },
    { name: "Biodiversidad", shots: shotsOf(2, [Jaguar, Colibri, Condor, Contador, Delfin, RanaOrquidea, AmazonasBio, Andes], M2, [1, 4, 6]) },
    { name: "Frutas", hold: 24, shots: shotsOf(3, [FrutasIntro, Desfile1, Desfile2, HasProbado, Borojo, Gulupa, Chontaduro], M3, [4, 5, 6]) },
    { name: "Historia", shots: shotsOf(4, [Historia, UnaSola, Raices, Maiz, Papa, Trigo, GanadoCerdo, HoyPlatos], M4, [4, 5]) },
    { name: "Puente", shots: shotsOf(5, [MapaTodos, Provoca], ["y"]) },
    { name: "Medellín", shots: shotsOf(6, [MapMed, Comuna13, Frijoles, Bandeja], ["cocina", "fríjoles", "arepas"], [3]) },
    { name: "Bogotá", shots: shotsOf(7, [MapBog, Monserrate, Ajiaco], ["frío", "ajiaco"]) },
    { name: "Eje Cafetero", shots: shotsOf(8, [MapEje, Cafe, Salento, Chocolo], ["aroma", "montañas", "tradición"]) },
    { name: "Cartagena", shots: shotsOf(9, [MapCtg, Murallas, PescadoCoco, Frituras], ["caribe", "coco", "frituras"], [3]) },
    { name: "Barranquilla", shots: shotsOf(10, [MapBaq, ArrozLisa, Carnaval, Malecon], ["gastronomía", "música", "ciudad"], [2]) },
    { name: "Amazonas", shots: shotsOf(11, [MapAma, PescadoCasabe, Selva, Leticia], ["cocina", "selva", "conocimientos"]) },
    { name: "Pacífico", shots: shotsOf(12, [MapPac, Encocado, Nuqui, Ballena], ["cocina", "sabores", "naturaleza"], [3]) },
    { name: "Islas", shots: shotsOf(13, [MapIsl, Raizal, Rondon, SieteColores], ["cultura", "sabores", "paisajes"]) },
    { name: "Cierre", shots: shotsOf(14, [Destino, Mezcla, CadaRegion], ["es", "personas"]) },
    { name: "Reto", shots: shotsOf(15, [Reto, Extranjero, RuletaPlato, RuletaCiudad, Cuales], M15, [3]) },
    { name: "Comentarios", shots: shotsOf(16, [Comentarios, Proximo], ["vamos"]) },
    { name: "Like", shots: shotsOf(17, [Orgullo, Like, Siguenos], ["regálanos", "sigue"]) },
    { name: "Final", shots: [{ C: LogoFinal, w: Math.max(1.6, TF[1] / RATE + 0.3) }, { C: Contacto, w: CLOSE_S - Math.max(1.6, TF[1] / RATE + 0.3) }] },
  ],
});

// ---------- Sound: ambiences (jungle, birds, sea, whales, city) on top of the music ----------
const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const S = Base.starts;
const D = Base.durations;
const AMB: { at: number; len: number; file: string; vol: number }[] = [
  { at: 0, len: wordFrame(0, "montañas") - 0, file: "olas", vol: 0.35 },
  { at: wordFrame(0, "montañas"), len: 45, file: "aves", vol: 0.35 },
  { at: wordFrame(0, "selvas"), len: 40, file: "selva", vol: 0.45 },
  { at: S[2], len: D[2], file: "selva", vol: 0.22 },
  { at: S[3], len: 60, file: "aves", vol: 0.15 },
  { at: S[6], len: D[6] + D[7], file: "ciudad", vol: 0.14 },
  { at: S[8], len: D[8], file: "aves", vol: 0.2 },
  { at: S[9], len: D[9] + D[10], file: "olas", vol: 0.2 },
  { at: S[11], len: D[11], file: "selva", vol: 0.3 },
  { at: S[12], len: D[12], file: "olas", vol: 0.2 },
  { at: wordFrame(12, "naturaleza") - 6, len: 70, file: "ballena", vol: 0.5 },
  { at: S[13], len: D[13], file: "olas", vol: 0.28 },
];
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: wordFrame(2, "83700"), file: "eday/riser", vol: 0.35 },
  { at: wordFrame(2, "2026") - 2, file: "eday/sello", vol: 0.5 },
  { at: wordFrame(3, "borojó"), file: "eday/burbuja", vol: 0.45 },
  { at: wordFrame(3, "gulupa"), file: "eday/burbuja", vol: 0.45 },
  { at: wordFrame(3, "chontaduro"), file: "eday/burbuja", vol: 0.45 },
  { at: wordFrame(15, "reto"), file: "eday/golpe", vol: 0.45 },
  { at: wordFrame(16, "déjanos") + 6, file: "eday/burbuja", vol: 0.5 },
  { at: wordFrame(17, "like"), file: "eday/burbuja", vol: 0.55 },
  { at: S[LAST] + 2, file: "eday/riser", vol: 0.3 },
];

export const ZenColombia = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Watermark />
      {AMB.map((x, k) => (
        <Sequence key={`a${k}`} from={x.at} durationInFrames={Math.max(10, x.len)} layout="none" name={`Ambiente ${x.file}`}>
          <Audio src={staticFile(`sfx/colombia/${x.file}.mp3`)} volume={(f) => x.vol * interpolate(f, [0, 8, Math.max(10, x.len) - 10, Math.max(10, x.len)], [0, 1, 1, 0], clamp)} />
        </Sequence>
      ))}
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 90} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

// ---------- Thumbnail (also frame 0): a real photo, the question and three windows ----------
export const MiniZenColombia: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={staticFile(src("cocora"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.05) 60%, rgba(0,0,0,0.6) 100%)" }} />
    <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: elegantUp, fontWeight: 700, fontSize: 190, letterSpacing: 6, color: "#FFFFFF", textShadow: "0 8px 30px rgba(0,0,0,0.7)" }}>COLOMBIA</div>
    <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 104, color: ZEN.lime, textShadow: "0 6px 24px rgba(0,0,0,0.8)" }}>un país con varios mundos</div>
    {["jaguar", "bandeja", "cartagena-aerea"].map((k, i) => (
      <div key={k} style={{ position: "absolute", left: 60 + i * 330, top: 1180, width: 300, height: 380, rotate: `${(i - 1) * 5}deg`, background: "#FFFDF7", padding: 12, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
        <Img src={staticFile(src(k))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    ))}
    <Watermark />
  </AbsoluteFill>
);
