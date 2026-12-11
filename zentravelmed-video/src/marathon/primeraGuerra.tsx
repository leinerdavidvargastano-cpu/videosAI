// Zen Travel Medellín · «La guerra que cambió el mundo para siempre» (Primera Guerra Mundial), 2026-12-11.
// User's master prompt (prompts/README.md). STYLE D: real archive photos (Wikimedia Commons, credits on
// screen) + animated maps drawn from real historical borders (historical-basemaps, 1914 and 1920), with a
// documentary look: grain, sepia, letterbox and typewriter labels. Nothing graphic: maps, portraits, trains,
// calm trenches, documents and soldiers coming home. Zen logo as a watermark the whole video.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import voice from "../voiceover-zen-primera-guerra.json";
import mapas from "./primera-guerra-mapas.json";
import { sans, serif } from "../fonts";
import { Logo } from "../components/Logo";
import { FotoBg, Polaroid, Marker } from "../estilos/fotos";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const RATE = 1.2;
const s = (sec: number) => Math.round(sec * 30);
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const back = Easing.bezier(0.3, 1.5, 0.5, 1);
const INK = "#16120C";
const PAPER = "#D9CBA8";
const SEA = "#1D2B33";
const BLUE = "#3E6FA8"; // Aliados
const OCHRE = "#B8742A"; // Potencias Centrales
const RED = "#C0392B";
const DIR = "zen-primera-guerra";
const img = (k: string) => `${DIR}/${k}.jpg`;
const typewriter = "'Courier New', Courier, monospace";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });

// ---------- Credits (Wikimedia Commons, required by the licences) ----------
const CREDITS: Record<string, string> = {
  sarajevo: "Autor desconocido (IWM) · Dominio público · Wikimedia Commons",
  archiduque: "Atelier Adèle, 1913 · Dominio público · Wikimedia Commons",
  kaiser: "Autor desconocido, 1914 · Dominio público · Wikimedia Commons",
  "francisco-jose": "Tadeusz Ajdukiewicz · Dominio público · Wikimedia Commons",
  "zar-rey": "Ernst Sandau, 1913 · Dominio público · Wikimedia Commons",
  "tren-1914": "Oscar Tellgmann, 1914 · Dominio público · Wikimedia Commons",
  "trinchera-b": "John Warwick Brooke (IWM) · Dominio público · Wikimedia Commons",
  aviones: "Servicio Aéreo del Ejército de EE. UU. · Dominio público · Wikimedia Commons",
  eeuu: "Archivos Nacionales de EE. UU. · Dominio público · Wikimedia Commons",
  petrogrado: "Autor desconocido, 1917 · Dominio público · Wikimedia Commons",
  vagon: "Fotógrafo anónimo, 1918 · CC0 · Wikimedia Commons",
  "celebra-londres": "Fotógrafo oficial de EE. UU. · Dominio público · Wikimedia Commons",
  "celebra-tropas": "Ejército de EE. UU., 1918 · Dominio público · Wikimedia Commons",
  regreso: "The New York Times, 1919 · Dominio público · Wikimedia Commons",
  orpen: "William Orpen, 1919 · Dominio público · Wikimedia Commons",
  "galeria-hoy": "Myrabella · CC BY-SA 3.0 · Wikimedia Commons",
  "claro-hoy": "TCY · CC BY-SA 3.0 · Wikimedia Commons",
  "puente-latino": "Fred Romero · CC BY 2.0 · Wikimedia Commons",
  "paris-1900": "Autor desconocido · Dominio público · Wikimedia Commons",
  "viena-1900": "Colección Photochrom · Dominio público · Wikimedia Commons",
  "berlin-1900": "Autor desconocido · Dominio público · Wikimedia Commons",
  "usuario-auto": "Foto de archivo aportada por Zen Travel Medellín",
  "usuario-trinchera": "Foto de archivo aportada por Zen Travel Medellín",
  "usuario-versalles": "Ilustración de la época aportada por Zen Travel Medellín",
  mapa: "Fronteras: historical-basemaps (A. Ourednik) · GPL-3.0",
};
const Credit: React.FC<{ k: string }> = ({ k }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>📷 {CREDITS[k]}</div>
);

// ---------- Documentary look ----------
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.11, mixBlendMode: "overlay" }}>
        <filter id="pg-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#pg-grain)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(12,8,2,0.55) 100%)" }} />
      {/* a scratch that crosses the frame now and then, like old film */}
      {f % 47 < 3 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: 120 + random(`sc${Math.floor(f / 47)}`) * 840, width: 2, background: "rgba(255,255,255,0.25)" }} /> : null}
    </AbsoluteFill>
  );
};
const Bars: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 70, background: "#000" }} />
  </>
);
const Sepia: React.FC<{ amount?: number }> = ({ amount = 1 }) => (
  <AbsoluteFill style={{ background: `rgba(140,100,50,${0.2 * amount})`, mixBlendMode: "multiply", pointerEvents: "none" }} />
);
// Archive shot: a photo with a slow drone-like move, sepia, grain and its credit.
const Archivo: React.FC<{ k: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; pos?: string; sepia?: number; children?: React.ReactNode }> = ({ k, s0 = 1.05, s1 = 1.2, x0 = 0, x1 = 0, y0 = 0, y1 = 0, pos, sepia = 1, children }) => (
  <AbsoluteFill>
    <FotoBg src={img(k)} s0={s0} s1={s1} x0={x0} x1={x1} y0={y0} y1={y1} pos={pos} dur={110} dim={0.1} />
    <Sepia amount={sepia} />
    {children}
    <Credit k={k} />
  </AbsoluteFill>
);
// Blurred copy of a wide photo behind it, so a landscape archive photo fills the vertical frame.
const Ancha: React.FC<{ k: string; top?: number; children?: React.ReactNode; zoom?: [number, number] }> = ({ k, top = 520, children, zoom = [1, 1.08] }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 110], zoom, { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#0E0B07" }}>
      <Img src={staticFile(img(k))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.45) sepia(0.6)", scale: "1.2" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top, height: 760, overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <Img src={staticFile(img(k))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(z), filter: "sepia(0.35) contrast(1.05)" }} />
      </div>
      {children}
      <Credit k={k} />
    </AbsoluteFill>
  );
};

// Typewriter label (film subtitle).
const Maquina: React.FC<{ lines: string[]; at?: number; top?: number; size?: number; color?: string; align?: "left" | "center"; x?: number; shadow?: boolean }> = ({ lines, at = 0, top = 260, size = 64, color = "#FFFFFF", align = "left", x = 70, shadow = true }) => {
  const f = useCurrentFrame();
  let used = 0;
  return (
    <div style={{ position: "absolute", left: x, right: x, top, fontFamily: typewriter, fontWeight: 700, color, textAlign: align, textShadow: shadow ? "0 3px 12px rgba(0,0,0,0.9)" : "none" }}>
      {lines.map((l, k) => {
        const n = Math.max(0, Math.min(l.length, Math.floor((f - at) * 1.5) - used));
        used += l.length + 4;
        return (
          <div key={k} style={{ fontSize: k === 0 ? size : size * 0.66, lineHeight: 1.3, minHeight: size * 0.66 }}>
            {l.slice(0, n)}
          </div>
        );
      })}
    </div>
  );
};
// Big serif title that settles in (no glow, no pill).
const Titulo: React.FC<{ text: string; top: number; size: number; at?: number; color?: string }> = ({ text, top, size, at = 0, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: back });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: size, lineHeight: 1, color, opacity: p, scale: String(1.25 - 0.25 * p), letterSpacing: 2, ...outline(Math.round(size / 16)) }}>
      {text}
    </div>
  );
};
// Rubber stamp that slams onto a document.
const Sello: React.FC<{ text: string; x: number; y: number; at?: number; color?: string; rot?: number; size?: number }> = ({ text, x, y, at = 0, color = RED, rot = -10, size = 64 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(2.2 - 1.2 * p), opacity: p * 0.9, border: `7px solid ${color}`, borderRadius: 14, padding: "8px 26px", fontFamily: typewriter, fontWeight: 800, fontSize: size, color, letterSpacing: 4, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};

// ---------- Maps: real borders of 1914 and 1920 ----------
type Props = { n: string; p: string };
const M = mapas as unknown as Record<"1914" | "1920", FeatureCollection<Geometry, Props>>;
type View = { lon: number; lat: number; scale: number };
const EUROPA: View = { lon: 16, lat: 51, scale: 1250 };
const SARAJEVO_V: View = { lon: 18.4, lat: 43.9, scale: 5200 };
const OESTE: View = { lon: 4.5, lat: 49.3, scale: 3600 };

// Spanish names for the countries the story names (1914 file).
const ALIADOS_1914 = ["France", "United Kingdom of Great Britain and Ireland", "Russian Empire", "Grand Duchy of Finland", "Serbia", "Belgium", "Montenegro"];
type Paint = Record<string, { color: string; at: number }>;

const MapaEuropa: React.FC<{
  year?: "1914" | "1920";
  from?: View;
  to?: View;
  dur?: number;
  paint?: Paint;
  draw?: [number, number]; // frames over which the borders draw themselves
  fadeGrey?: { names: string[]; at: number };
  labels?: { t: string; lon: number; lat: number; at: number; size?: number; color?: string; strike?: number }[];
  pins?: { lon: number; lat: number; at: number; label?: string }[];
  dark?: [number, number];
  morph?: [number, number]; // crossfade 1914 → 1920
  noCredit?: boolean;
}> = ({ year = "1914", from = EUROPA, to, dur = 100, paint = {}, draw, fadeGrey, labels = [], pins = [], dark, morph, noCredit }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: ease });
  const v = to ?? from;
  const scale = Math.exp(Math.log(from.scale) + (Math.log(v.scale) - Math.log(from.scale)) * t);
  const proj = geoMercator()
    .center([from.lon + (v.lon - from.lon) * t, from.lat + (v.lat - from.lat) * t])
    .scale(scale)
    .translate([540, 900]);
  const gp = geoPath(proj);
  const drawP = draw ? interpolate(f, draw, [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }) : 1;
  const greyP = fadeGrey ? interpolate(f, [fadeGrey.at, fadeGrey.at + 14], [0, 1], clamp) : 0;
  const fillOf = (n: string) => {
    const pt = paint[n];
    if (fadeGrey && fadeGrey.names.includes(n) && greyP > 0) return { c: "#7E7A72", o: 0.35 + 0.65 * greyP };
    if (!pt) return { c: PAPER, o: 1 };
    const o = interpolate(f, [pt.at, pt.at + 10], [0, 1], clamp);
    return { c: pt.color, o };
  };
  const layer = (yr: "1914" | "1920", op: number) => (
    <g opacity={op}>
      {M[yr].features.map((ft: Feature<Geometry, Props>, i) => {
        const d = gp(ft) ?? "";
        const { c, o } = fillOf(ft.properties.n);
        return (
          <g key={`${yr}${i}`}>
            <path d={d} fill={PAPER} opacity={drawP} />
            {c !== PAPER ? <path d={d} fill={c} opacity={o * drawP} /> : null}
            <path d={d} fill="none" stroke="#4A3B26" strokeWidth={1.6} pathLength={1} style={{ strokeDasharray: `${drawP} 1` }} />
          </g>
        );
      })}
    </g>
  );
  const mp = morph ? interpolate(f, morph, [0, 1], { ...clamp, easing: ease }) : year === "1920" ? 1 : 0;
  const darkP = dark ? interpolate(f, dark, [0, 0.45], clamp) : 0;
  return (
    <AbsoluteFill style={{ background: SEA }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* faint meridians, like an old atlas */}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} x2={1080} y1={160 * i} y2={160 * i} stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
        ))}
        {mp < 1 ? layer("1914", 1 - mp) : null}
        {mp > 0 ? layer("1920", mp) : null}
        {pins.map((p, i) => {
          const xy = proj([p.lon, p.lat]);
          const q = interpolate(f, [p.at, p.at + 8], [0, 1], { ...clamp, easing: back });
          if (!xy || q <= 0) return null;
          const pulse = 1 + 0.25 * Math.sin((f - p.at) / 4);
          return (
            <g key={i} transform={`translate(${xy[0]},${xy[1]})`}>
              <circle r={34 * q * pulse} fill="rgba(192,57,43,0.25)" />
              <circle r={13 * q} fill={RED} stroke="#FFF" strokeWidth={4} />
            </g>
          );
        })}
      </svg>
      <AbsoluteFill style={{ background: "#000", opacity: darkP }} />
      {labels.map((l, i) => {
        const xy = proj([l.lon, l.lat]);
        const q = interpolate(f, [l.at, l.at + 8], [0, 1], clamp);
        if (!xy || q <= 0) return null;
        const st = l.strike !== undefined ? interpolate(f, [l.strike, l.strike + 8], [0, 1], clamp) : 0;
        return (
          <div key={i} style={{ position: "absolute", left: xy[0], top: xy[1], translate: "-50% -50%", opacity: q, fontFamily: typewriter, fontWeight: 800, fontSize: l.size ?? 40, color: l.color ?? "#FFFFFF", whiteSpace: "nowrap", textShadow: "0 2px 8px rgba(0,0,0,0.85)", letterSpacing: 2, ...outline(6) }}>
            {l.t}
            {st > 0 ? <div style={{ position: "absolute", left: -8, top: "52%", height: 7, width: `calc(${st * 100}% + 16px)`, background: RED, rotate: "-4deg" }} /> : null}
          </div>
        );
      })}
      <Sepia amount={0.6} />
      {noCredit ? null : <Credit k="mapa" />}
    </AbsoluteFill>
  );
};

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
const shotsOf = (i: number, cs: React.FC[], marks: string[]): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k] }));
};
// Frame (inside a shot that starts at word `from`) where word `w` is said.
const wordAt = (i: number, from: string, w: string) => {
  const ws = WORDS[i];
  const a = ws.findIndex((x) => bare(x.w) === from.toLowerCase());
  const b = ws.findIndex((x, k) => k > a && bare(x.w) === w.toLowerCase());
  return s((ws[b].start - (a >= 0 ? ws[a].start : 0)) / RATE);
};

// ---------- 1 · Gancho ----------
const Hook: React.FC = () => (
  <AbsoluteFill>
    <MapaEuropa draw={[0, 40]} from={{ lon: 16, lat: 49, scale: 900 }} to={EUROPA} dur={80} noCredit />
    <Titulo text="¿UNA SOLA REGIÓN?" top={250} size={92} at={2} />
    <Credit k="mapa" />
  </AbsoluteFill>
);
const Ciudades: React.FC = () => (
  <AbsoluteFill style={{ background: "#2A2118" }}>
    <Polaroid src={img("paris-1900")} x={500} y={470} w={760} h={480} rot={-5} at={0} caption="París" seed="c1" />
    <Polaroid src={img("viena-1900")} x={560} y={900} w={760} h={480} rot={4} at={8} caption="Viena" seed="c2" from="left" />
    <Polaroid src={img("berlin-1900")} x={510} y={1320} w={760} h={480} rot={-3} at={16} caption="Berlín" seed="c3" from="right" />
    <Maquina lines={["Europa, hacia 1900"]} top={150} size={56} />
    <Sepia amount={0.7} />
    <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>📷 Fotos de archivo · Dominio público · Wikimedia Commons</div>
  </AbsoluteFill>
);
const GranGuerra: React.FC = () => (
  <Archivo k="tren-1914" s0={1.25} s1={1.45} pos="35% 50%">
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.45)" }} />
    <Titulo text="1914 – 1918" top={560} size={150} at={0} color="#F1E3C0" />
    <Titulo text="LA GRAN GUERRA" top={760} size={104} at={8} />
  </Archivo>
);
const Fecha: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#1A140D" }}>
      <div style={{ position: "absolute", left: 190, top: 480, width: 700, height: 760, background: "#EDE3CC", rotate: "-2deg", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <div style={{ height: 160, background: "#8E2A22", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 80, color: "#FFF", letterSpacing: 6 }}>JUNIO</div>
        <div style={{ textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 380, color: INK, lineHeight: 1.3 }}>28</div>
        <div style={{ textAlign: "center", fontFamily: typewriter, fontWeight: 700, fontSize: 56, color: "#5A4A33" }}>¿te suena?</div>
      </div>
      <Marker kind="circle" x={330} y={700} w={420} h={400} at={10} color={RED} />
      <Maquina lines={["Una fecha para recordar"]} top={240} size={58} at={2} align="center" />
    </AbsoluteFill>
  );
};

// ---------- 2 · Tensiones ----------
const SigloXX: React.FC = () => (
  <Archivo k="paris-1900" s0={1.35} s1={1.5} x0={2} x1={-3} pos="50% 60%" sepia={1.4}>
    <Maquina lines={["Europa", "comienzos del siglo XX"]} top={260} size={84} />
  </Archivo>
);
const Potencias: React.FC = () => (
  <AbsoluteFill style={{ background: "#1F1810" }}>
    <Polaroid src={img("kaiser")} x={300} y={640} w={440} h={600} rot={-6} at={0} caption="Guillermo II" seed="p1" pos="50% 20%" />
    <Polaroid src={img("francisco-jose")} x={760} y={1000} w={440} h={600} rot={5} at={7} caption="Francisco José" seed="p2" from="right" pos="50% 30%" />
    <Maquina lines={["Alemania y Austria-Hungría"]} top={160} size={52} align="center" />
    <Sepia amount={0.6} />
    <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>📷 {CREDITS.kaiser} / {CREDITS["francisco-jose"]}</div>
  </AbsoluteFill>
);
const Primos: React.FC = () => (
  <Archivo k="zar-rey" s0={1.0} s1={1.12} y0={2} y1={-2} pos="50% 30%">
    <Maquina lines={["Nicolás II de Rusia", "y Jorge V del Reino Unido, 1913"]} top={1180} size={54} />
  </Archivo>
);
// Alliance threads between capitals (Entente vs Germany + Austria-Hungary).
const CAP = { paris: [2.35, 48.86], londres: [-0.13, 51.5], sanPetersburgo: [30.3, 59.93], berlin: [13.4, 52.52], viena: [16.37, 48.2] } as const;
const Alianzas: React.FC = () => {
  const f = useCurrentFrame();
  const proj = geoMercator().center([EUROPA.lon, EUROPA.lat]).scale(EUROPA.scale).translate([540, 900]);
  const line = (a: readonly [number, number], b: readonly [number, number], at: number, color: string) => {
    const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: ease });
    const A = proj([a[0], a[1]])!;
    const B = proj([b[0], b[1]])!;
    const tense = Math.sin(f / 3) * 2 * p;
    return <path d={`M ${A[0]} ${A[1]} Q ${(A[0] + B[0]) / 2} ${(A[1] + B[1]) / 2 - 30 + tense} ${B[0]} ${B[1]}`} stroke={color} strokeWidth={9} fill="none" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${p} 1` }} />;
  };
  return (
    <AbsoluteFill>
      <MapaEuropa noCredit />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {line(CAP.paris, CAP.londres, 0, BLUE)}
        {line(CAP.paris, CAP.sanPetersburgo, 6, BLUE)}
        {line(CAP.londres, CAP.sanPetersburgo, 12, BLUE)}
        {line(CAP.berlin, CAP.viena, 8, OCHRE)}
      </svg>
      <Titulo text="ALIANZAS" top={250} size={110} at={4} />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};

// ---------- 3 · La chispa ----------
const Junio1914: React.FC = () => (
  <Ancha k="usuario-auto" top={520}>
    <Maquina lines={["28 de junio de 1914"]} top={300} size={74} />
  </Ancha>
);
const MapaSarajevo: React.FC = () => (
  <MapaEuropa from={EUROPA} to={SARAJEVO_V} dur={28} pins={[{ lon: 18.41, lat: 43.86, at: 12, label: "Sarajevo" }]} labels={[{ t: "SARAJEVO", lon: 18.41, lat: 43.55, at: 14, size: 64 }]} />
);
const Ayuntamiento: React.FC = () => (
  <Ancha k="sarajevo" top={500}>
    <Maquina lines={["Sarajevo, minutos antes"]} top={300} size={58} />
  </Ancha>
);
const Archiduque: React.FC = () => {
  const f = useCurrentFrame();
  const flare = interpolate(f, [20, 26, 40], [0, 1, 0.6], clamp);
  return (
    <Archivo k="archiduque" s0={1.0} s1={1.1} pos="50% 15%">
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 85%)" }} />
      <Maquina lines={["Francisco Fernando", "heredero de Austria-Hungría"]} top={1080} size={62} />
      {/* the spark: a match that lights up, nothing violent */}
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", width: 90 + 60 * flare, height: 90 + 60 * flare, borderRadius: "50%", background: `radial-gradient(circle, rgba(255,214,120,${flare}) 0%, rgba(255,120,40,${0.6 * flare}) 45%, rgba(0,0,0,0) 70%)` }} />
      <Titulo text="LA CHISPA" top={420} size={96} at={22} color="#F5C26B" />
    </Archivo>
  );
};

// ---------- 4 · Los bloques ----------
const Telegrama: React.FC = () => (
  <AbsoluteFill style={{ background: "#231B12" }}>
    <div style={{ position: "absolute", left: 110, top: 470, width: 860, height: 820, background: "#E8DDC2", rotate: "1.5deg", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", padding: 50, boxSizing: "border-box" }}>
      <div style={{ fontFamily: typewriter, fontWeight: 800, fontSize: 46, color: "#5A4A33", borderBottom: "4px solid #5A4A33", paddingBottom: 14 }}>TELEGRAMA, 28-VII-1914</div>
    </div>
    <Maquina lines={["Austria-Hungría", "declara la guerra", "a Serbia"]} top={640} size={70} color={INK} at={4} x={170} shadow={false} />
    <Sello text="GUERRA" x={540} y={1150} at={40} />
  </AbsoluteFill>
);
const Movilizacion: React.FC = () => (
  <Ancha k="tren-1914" top={540} zoom={[1.05, 1.2]}>
    <Maquina lines={["Agosto de 1914", "los trenes se llenan de soldados"]} top={300} size={58} />
  </Ancha>
);
const PintaAliados: React.FC = () => {
  const fr = wordAt(3, "De", "Francia");
  const re = wordAt(3, "De", "Reino");
  const ru = wordAt(3, "De", "Rusia");
  const otros = wordAt(3, "De", "entre");
  const paint: Paint = {
    France: { color: BLUE, at: fr },
    "United Kingdom of Great Britain and Ireland": { color: BLUE, at: re },
    "Russian Empire": { color: BLUE, at: ru },
    "Grand Duchy of Finland": { color: BLUE, at: ru },
    Serbia: { color: BLUE, at: otros },
    Belgium: { color: BLUE, at: otros },
    Montenegro: { color: BLUE, at: otros },
  };
  return (
    <AbsoluteFill>
      <MapaEuropa paint={paint} noCredit />
      <Titulo text="ALIADOS" top={220} size={120} at={0} color="#9CC3F0" />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};
const PintaCentrales: React.FC = () => {
  const al = wordAt(3, "Del", "Alemania");
  const au = wordAt(3, "Del", "austria-hungría");
  const ot = wordAt(3, "Del", "otomano");
  const bu = wordAt(3, "Del", "Bulgaria");
  const paint: Paint = {
    ...Object.fromEntries(ALIADOS_1914.map((n) => [n, { color: BLUE, at: -20 }])),
    "German Empire": { color: OCHRE, at: al },
    "Austro-Hungarian Empire": { color: OCHRE, at: au },
    "Ottoman Empire": { color: OCHRE, at: ot },
    Bulgaria: { color: OCHRE, at: bu },
  };
  return (
    <AbsoluteFill>
      <MapaEuropa paint={paint} from={EUROPA} to={{ lon: 22, lat: 47, scale: 1050 }} dur={160} noCredit
        labels={[
          { t: "1914", lon: 33, lat: 38.8, at: ot + 4, size: 44, color: "#FFE2B0" },
          { t: "1915", lon: 25.3, lat: 42.7, at: bu + 4, size: 44, color: "#FFE2B0" },
        ]}
      />
      <Titulo text="POTENCIAS CENTRALES" top={220} size={84} at={0} color="#F2C28A" />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};
const MundoEntero: React.FC = () => {
  const paint: Paint = {
    ...Object.fromEntries(ALIADOS_1914.map((n) => [n, { color: BLUE, at: -20 }])),
    ...Object.fromEntries(["German Empire", "Austro-Hungarian Empire", "Ottoman Empire", "Bulgaria"].map((n) => [n, { color: OCHRE, at: -20 }])),
  };
  return (
    <AbsoluteFill>
      <MapaEuropa paint={paint} from={{ lon: 22, lat: 47, scale: 1050 }} to={{ lon: 20, lat: 38, scale: 520 }} dur={90} noCredit />
      <Titulo text="UNA GUERRA" top={240} size={110} at={10} />
      <Titulo text="INTERNACIONAL" top={370} size={100} at={18} color="#F5C26B" />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};

// ---------- 5 · Trincheras ----------
const CuatroAnios: React.FC = () => {
  const f = useCurrentFrame();
  const y = Math.round(interpolate(f, [4, 40], [1914, 1918], { ...clamp, easing: ease }));
  return (
    <Archivo k="aviones" s0={1.4} s1={1.55} x0={-3} x1={3} pos="40% 50%">
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.4)" }} />
      <Titulo text={String(y)} top={640} size={230} at={0} color="#F1E3C0" />
      <Maquina lines={["cuatro años de guerra"]} top={940} size={60} align="center" />
    </Archivo>
  );
};
const Frente: React.FC = () => {
  const f = useCurrentFrame();
  const proj = geoMercator().center([OESTE.lon, OESTE.lat]).scale(OESTE.scale).translate([540, 900]);
  // Approximate Western Front line (1915–1917): Nieuport (North Sea) → Ypres → Arras → Somme → Soissons → Reims → Verdun → St-Mihiel → Vosges → Swiss border.
  const pts: [number, number][] = [[2.75, 51.13], [2.88, 50.85], [2.83, 50.6], [2.78, 50.29], [2.83, 50.0], [2.95, 49.7], [3.32, 49.38], [4.03, 49.26], [4.9, 49.2], [5.38, 49.16], [5.55, 48.9], [6.4, 48.6], [7.0, 48.1], [7.1, 47.6]];
  const xy = pts.map((p) => proj(p)!);
  const p = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: ease });
  const wob = Math.sin(f / 6) * 3;
  return (
    <AbsoluteFill>
      <MapaEuropa from={OESTE} noCredit labels={[{ t: "FRANCIA", lon: 2.4, lat: 48.3, at: 0, size: 46 }, { t: "BÉLGICA", lon: 4.6, lat: 50.6, at: 0, size: 40 }, { t: "ALEMANIA", lon: 8.2, lat: 50.2, at: 0, size: 46 }]} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polyline points={xy.map(([x, y]) => `${x + wob},${y}`).join(" ")} fill="none" stroke={RED} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${p} 1` }} />
      </svg>
      <Titulo text="FRENTE OCCIDENTAL" top={230} size={80} at={2} />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};
const Trinchera: React.FC = () => (
  <Archivo k="usuario-trinchera" s0={1.2} s1={1.32} x0={3} x1={-3} pos="45% 50%">
    <Maquina lines={["Kilómetros de trincheras"]} top={260} size={64} />
  </Archivo>
);
const Imposible: React.FC = () => (
  <Ancha k="trinchera-b" top={520}>
    <Titulo text="AVANZAR ERA" top={250} size={80} at={0} />
    <Titulo text="CASI IMPOSIBLE" top={350} size={96} at={6} color="#F5C26B" />
  </Ancha>
);

// ---------- 6 · 1917 ----------
const Anio1917: React.FC = () => (
  <AbsoluteFill style={{ background: "#1C150D" }}>
    <Titulo text="1917" top={640} size={300} at={0} color="#F1E3C0" />
    <Maquina lines={["el año que todo cambió"]} top={1000} size={56} align="center" at={6} />
    <Grain />
  </AbsoluteFill>
);
const LlegaEEUU: React.FC = () => (
  <Ancha k="eeuu" top={500}>
    <Maquina lines={["Estados Unidos llega a Francia"]} top={300} size={56} />
  </Ancha>
);
const Revolucion: React.FC = () => (
  <Archivo k="petrogrado" s0={1.05} s1={1.2}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 35%)" }} />
    <Maquina lines={["Petrogrado, 1917", "Rusia en revolución"]} top={240} size={62} />
  </Archivo>
);
const RusiaSale: React.FC = () => {
  const paint: Paint = {
    ...Object.fromEntries(ALIADOS_1914.map((n) => [n, { color: BLUE, at: -20 }])),
    ...Object.fromEntries(["German Empire", "Austro-Hungarian Empire", "Ottoman Empire", "Bulgaria"].map((n) => [n, { color: OCHRE, at: -20 }])),
  };
  return (
    <AbsoluteFill>
      <MapaEuropa paint={paint} fadeGrey={{ names: ["Russian Empire", "Grand Duchy of Finland"], at: 6 }} from={EUROPA} to={{ lon: 26, lat: 53, scale: 1000 }} dur={70} noCredit />
      <Sello text="RUSIA SALE" x={700} y={760} at={12} color="#F1E3C0" rot={-8} size={70} />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};

// ---------- 7 · Armisticio ----------
const Reloj: React.FC = () => {
  const f = useCurrentFrame();
  const m = interpolate(f, [0, 30], [-40, 0], { ...clamp, easing: ease }); // minute hand reaches 12
  return (
    <AbsoluteFill style={{ background: "#16110A" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={860} r={300} fill="#EDE3CC" stroke="#6B5634" strokeWidth={18} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * Math.PI) / 6;
          return <line key={i} x1={540 + Math.sin(a) * 250} y1={860 - Math.cos(a) * 250} x2={540 + Math.sin(a) * 280} y2={860 - Math.cos(a) * 280} stroke={INK} strokeWidth={10} />;
        })}
        <line x1={540} y1={860} x2={540 + Math.sin((330 * Math.PI) / 180) * 160} y2={860 - Math.cos((330 * Math.PI) / 180) * 160} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <line x1={540} y1={860} x2={540 + Math.sin((m * 6 * Math.PI) / 180) * 230} y2={860 - Math.cos((m * 6 * Math.PI) / 180) * 230} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <circle cx={540} cy={860} r={18} fill={RED} />
      </svg>
      <Maquina lines={["11 de noviembre de 1918", "11:00 de la mañana"]} top={1220} size={60} align="center" />
    </AbsoluteFill>
  );
};
const Vagon: React.FC = () => (
  <Archivo k="vagon" s0={1.0} s1={1.12} pos="50% 40%">
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 30%)" }} />
    <Maquina lines={["El vagón del armisticio", "bosque de Compiègne, Francia"]} top={230} size={56} />
  </Archivo>
);
const Celebran: React.FC = () => (
  <Archivo k="celebra-londres" s0={1.3} s1={1.42} x0={-2} x1={2}>
    <Titulo text="FIN DE LOS COMBATES" top={300} size={80} at={0} />
  </Archivo>
);

// ---------- 8 · Versalles ----------
const Regreso: React.FC = () => (
  <Ancha k="celebra-tropas" top={520}>
    <Maquina lines={["Los soldados vuelven a casa", "pero falta firmar la paz"]} top={290} size={56} />
  </Ancha>
);
const Espejos: React.FC = () => (
  <Archivo k="orpen" s0={1.05} s1={1.25} y0={-3} y1={3} pos="50% 50%">
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 30%)" }} />
    <Maquina lines={["Salón de los Espejos", "Palacio de Versalles"]} top={230} size={62} />
  </Archivo>
);
const Firma: React.FC = () => (
  <Ancha k="usuario-versalles" top={540}>
    <Maquina lines={["Tratado de Versalles"]} top={300} size={64} />
    <Sello text="DURAS CONDICIONES" x={540} y={1420} at={14} rot={-6} size={52} color="#E9B44C" />
  </Ancha>
);
const DobleFecha: React.FC = () => {
  const f = useCurrentFrame();
  const card = (year: string, x: number, at: number, hl: boolean) => {
    const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: back });
    return (
      <div style={{ position: "absolute", left: x, top: 620, width: 420, height: 520, translate: `0 ${(1 - p) * 300}px`, opacity: p, rotate: hl ? "3deg" : "-3deg", background: "#EDE3CC", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <div style={{ height: 110, background: "#8E2A22", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 58, color: "#FFF", letterSpacing: 4 }}>JUNIO</div>
        <div style={{ textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 220, color: INK, lineHeight: 1.25 }}>28</div>
        <div style={{ textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 70, color: hl ? RED : "#5A4A33" }}>{year}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: "#1A140D" }}>
      {card("1914", 80, 0, false)}
      {card("1919", 580, 10, true)}
      <Maquina lines={["La misma fecha"]} top={330} size={74} align="center" at={4} />
      <Grain />
    </AbsoluteFill>
  );
};
const CincoAnios: React.FC = () => (
  <AbsoluteFill style={{ background: "#120E08" }}>
    <Img src={staticFile(img("sarajevo"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", opacity: 0.35, filter: "sepia(0.8)" }} />
    <Titulo text="5 AÑOS" top={620} size={220} at={0} color="#F5C26B" />
    <Titulo text="EXACTOS" top={860} size={130} at={8} />
    <Maquina lines={["del atentado de Sarajevo a la paz"]} top={1060} size={46} align="center" at={14} />
  </AbsoluteFill>
);

// ---------- 9 · El nuevo mapa ----------
const Cambio: React.FC = () => (
  <AbsoluteFill>
    <MapaEuropa morph={[6, 40]} noCredit />
    <Maquina lines={["De 1914 a 1920"]} top={240} size={80} align="center" />
    <Credit k="mapa" />
  </AbsoluteFill>
);
const Imperios: React.FC = () => {
  const al = wordAt(8, "cayeron", "alemán");
  const au = wordAt(8, "cayeron", "austrohúngaro");
  const ru = wordAt(8, "cayeron", "ruso");
  const ot = wordAt(8, "cayeron", "otomano");
  return (
    <AbsoluteFill>
      <MapaEuropa year="1920" dark={[0, 20]} noCredit
        labels={[
          { t: "IMPERIO ALEMÁN", lon: 11, lat: 51.5, at: al - 4, strike: al + 6, size: 54 },
          { t: "IMPERIO AUSTROHÚNGARO", lon: 17, lat: 47.6, at: au - 4, strike: au + 8, size: 48 },
          { t: "IMPERIO RUSO", lon: 29, lat: 57, at: ru - 4, strike: ru + 6, size: 54 },
          { t: "IMPERIO OTOMANO", lon: 28.5, lat: 39.8, at: ot - 4, strike: ot + 10, size: 52 },
          { t: "1922", lon: 28.5, lat: 38.4, at: ot + 10, size: 44, color: "#F5C26B" },
          { t: "Polonia", lon: 20, lat: 52.3, at: 20, size: 30, color: "#D9E4C9" },
          { t: "Checoslovaquia", lon: 17.5, lat: 49.7, at: 26, size: 26, color: "#D9E4C9" },
          { t: "Yugoslavia", lon: 19.5, lat: 44.2, at: 32, size: 28, color: "#D9E4C9" },
        ]}
      />
      <Titulo text="CAEN 4 IMPERIOS" top={220} size={90} at={0} color="#F5C26B" />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};
const Tensiones: React.FC = () => (
  <AbsoluteFill>
    <MapaEuropa year="1920" from={EUROPA} to={{ lon: 14, lat: 51, scale: 1600 }} dur={90} dark={[10, 70]} noCredit />
    <Maquina lines={["una paz llena de tensiones"]} top={760} size={60} align="center" color="#F1E3C0" at={4} />
    <Credit k="mapa" />
  </AbsoluteFill>
);

// ---------- 10 · Cierre ----------
const Libro: React.FC = () => {
  const f = useCurrentFrame();
  const close = interpolate(f, [4, 24], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#120E08", perspective: 1800 }}>
      {/* the map becomes the page of a book that closes */}
      <div style={{ position: "absolute", left: 140, top: 520, width: 800, height: 900, background: "#5B2A1F", borderRadius: 10, boxShadow: "0 40px 80px rgba(0,0,0,0.7)" }} />
      <div style={{ position: "absolute", left: 540, top: 520, width: 400, height: 900, transformOrigin: "0% 50%", transform: `rotateY(${-170 * close}deg)`, overflow: "hidden", borderRadius: 6, backfaceVisibility: "hidden" }}>
        <div style={{ position: "absolute", left: -540, top: -520, width: 1080, height: 1920 }}>
          <MapaEuropa year="1920" noCredit />
        </div>
      </div>
      <div style={{ position: "absolute", left: 140, top: 520, width: 400, height: 900, overflow: "hidden", borderRadius: 6, opacity: 1 - close }}>
        <div style={{ position: "absolute", left: -140, top: -520, width: 1080, height: 1920 }}>
          <MapaEuropa year="1914" noCredit />
        </div>
      </div>
      <div style={{ position: "absolute", left: 140, top: 520, width: 800, height: 900, display: "flex", alignItems: "center", justifyContent: "center", opacity: close, fontFamily: serif, fontWeight: 800, fontSize: 74, color: "#E9C77A", textAlign: "center", lineHeight: 1.15, background: `rgba(91,42,31,${close})`, borderRadius: 10 }}>
        Historia<br />de Europa
      </div>
      <Maquina lines={["Viajar también es", "conocer su historia"]} top={230} size={70} align="center" />
    </AbsoluteFill>
  );
};
const LugaresHoy: React.FC = () => (
  <AbsoluteFill style={{ background: "#1B2A22" }}>
    <Polaroid src={img("galeria-hoy")} x={520} y={500} w={720} h={430} rot={-4} at={0} caption="Versalles" seed="h1" />
    <Polaroid src={img("puente-latino")} x={560} y={930} w={720} h={430} rot={3} at={6} caption="Sarajevo" seed="h2" from="left" />
    <Polaroid src={img("claro-hoy")} x={510} y={1350} w={720} h={430} rot={-2} at={12} caption="Compiègne" seed="h3" from="right" />
    <Maquina lines={["Hoy los puedes visitar"]} top={150} size={56} align="center" />
    <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 20, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>📷 Myrabella (CC BY-SA 3.0) · Fred Romero (CC BY 2.0) · TCY (CC BY-SA 3.0) · Wikimedia Commons</div>
  </AbsoluteFill>
);
const Pregunta: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.greenDark} 0%, #0B1F14 100%)` }}>
    <Titulo text="¿QUÉ HISTORIA" top={600} size={110} at={0} />
    <Titulo text="QUIERES VER?" top={740} size={110} at={6} color={ZEN.lime} />
    <Maquina lines={["Te leemos en los comentarios"]} top={940} size={52} align="center" at={10} />
  </AbsoluteFill>
);
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
    <div style={{ position: "absolute", left: 60, right: 60, top: 1230, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 54, color: "#FFFFFF", lineHeight: 1.15 }}>El mundo tiene historias por descubrir</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1380, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 40, color: ZEN.lime }}>¡Síguenos para nuestro próximo viaje por la historia!</div>
  </AbsoluteFill>
);

// Watermark: Zen's official logo (unaltered), top right, ~70 % opacity, over everything.
const Marca: React.FC = () => (
  <div style={{ position: "absolute", right: 34, top: 96, opacity: 0.7, display: "flex", alignItems: "center", gap: 10, pointerEvents: "none" }}>
    <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 26, color: "#FFFFFF", textAlign: "right", lineHeight: 1.05, ...outline(4) }}>
      Zen Travel<br />Medellín
    </div>
    <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
      <Logo size={78} />
    </div>
  </div>
);
const Bug: React.FC = () => (
  <>
    <Grain />
    <Bars />
    <Marca />
  </>
);

const CW = cutsAt(9, ["Qué", "Te"]);
const LAST_S = (Math.ceil(((voice.seconds[9] as number) / RATE) * 30) + 6 + 90) / 30;
const LIBRO_W = cutsAt(9, ["conocer"])[0] / RATE;

export const ZenPrimeraGuerra = makeSerieVideo({
  voice,
  voiceFolder: DIR,
  rate: RATE,
  listOf: 1,
  giftStep: 9,
  music: "music/mystery.mp3",
  Badge: () => null,
  cycle: ["cut", "zoom", "slide", "flash", "whip", "iris", "wipe", "page", "cut", "zoom", "push"],
  brand: { Bug, highlight: "#F5C26B", captionBox: "rgba(18,12,6,0.82)", base: "#0E0B07" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Hook, Ciudades, GranGuerra, Fecha], ["países", "Esta", "fíjate"]) },
    { name: "Tensiones", shots: shotsOf(1, [SigloXX, Potencias, Primos, Alianzas], ["las", "por", "y"]) },
    { name: "La chispa", shots: shotsOf(2, [Junio1914, MapaSarajevo, Ayuntamiento, Archiduque], ["en", "asesinaron", "el"]) },
    { name: "Los bloques", shots: shotsOf(3, [Telegrama, Movilizacion, PintaAliados, PintaCentrales, MundoEntero], ["por", "De", "Del", "Lo"]) },
    { name: "Trincheras", shots: shotsOf(4, [CuatroAnios, Frente, Trinchera, Imposible], ["En", "los", "donde"]) },
    { name: "1917", shots: shotsOf(5, [Anio1917, LlegaEEUU, Revolucion, RusiaSale], ["Estados", "Rusia", "terminó"]) },
    { name: "Armisticio", shots: shotsOf(6, [Reloj, Vagon, Celebran], ["armisticio", "detuvo"]) },
    { name: "Versalles", shots: shotsOf(7, [Regreso, Espejos, Firma, DobleFecha, CincoAnios], ["El", "con", "se", "cinco"]) },
    { name: "El nuevo mapa", shots: shotsOf(8, [Cambio, Imperios, Tensiones], ["cayeron", "tensiones"]) },
    {
      name: "Cierre",
      shots: [
        { C: Libro, w: LIBRO_W },
        { C: LugaresHoy, w: (CW[0] - LIBRO_W * RATE) / RATE },
        { C: Pregunta, w: CW[1] / RATE },
        { C: Contacto, w: LAST_S - (CW[0] + CW[1]) / RATE },
      ],
    },
  ],
});

// ---------- Cover (frame 0): attractive real archive photo + title ----------
export const MiniZenPrimeraGuerra: React.FC = () => (
  <AbsoluteFill style={{ background: "#0E0B07" }}>
    <Img src={staticFile(img("usuario-auto"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 50%", filter: "sepia(0.5) contrast(1.1)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,6,2,0.85) 0%, rgba(10,6,2,0.2) 45%, rgba(10,6,2,0.2) 70%, rgba(10,6,2,0.85) 100%)" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 230, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 112, lineHeight: 1.02, color: "#FFFFFF", ...outline(8) }}>
      La guerra que
      <br />
      cambió el mundo
    </div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 520, textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 76, color: "#F5C26B", textShadow: "0 3px 12px #000" }}>1914 – 1918</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1520, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: "6px solid #FFFFFF" }}>
        <Logo size={120} />
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
