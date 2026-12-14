// Zen Travel Medellín · «El muro que se abrió por un error» (caída del Muro de Berlín), 2026-12-14.
// Pedido del usuario: otro video de historia como el de la Primera Guerra Mundial. STYLE D documental:
// fotos reales de archivo (Wikimedia Commons, crédito en pantalla) + mapas animados con fronteras reales
// (historical-basemaps 1960 y 1994) + demostraciones dibujadas (la calle que se parte, la talanquera que
// se levanta, el antes y después de la Puerta de Brandeburgo). Look frío de Guerra Fría: grano, barras,
// tinte azul gris para el pasado. Nada gráfico. Logo de Zen como marca de agua todo el video.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath, GeoProjection } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import voice from "../voiceover-zen-muro-berlin.json";
import mapas from "./muro-berlin-mapas.json";
import { sans, serif } from "../fonts";
import { Logo } from "../components/Logo";
import { FotoBg, Polaroid } from "../estilos/fotos";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const RATE = 1.2;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const back = Easing.bezier(0.3, 1.5, 0.5, 1);
const INK = "#111418";
const LAND = "#C9CCC6";
const SEA = "#1B2430";
const WEST = "#3E6FA8"; // República Federal / Berlín Occidental
const EAST = "#B8323A"; // RDA / Berlín Oriental
const ONE = "#C9A24A"; // Alemania reunida
const GOLD = "#F2C14E";
const CONCRETE = "#9A9C9E";
const DIR = "zen-muro-berlin";
const img = (k: string) => `${DIR}/${k}.jpg`;
const typewriter = "'Courier New', Courier, monospace";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });

// ---------- Créditos (Wikimedia Commons, exigidos por las licencias) ----------
const CREDITS: Record<string, string> = {
  gancho: "Sue Ream, 1989 · CC BY 3.0 · Wikimedia Commons",
  "ruinas-1945": "Otto Donath, 1945 (Bundesarchiv) · CC BY-SA 3.0 de · Wikimedia Commons",
  mauerbau: "Helmut J. Wolf, 1961 (Bundesarchiv) · CC BY-SA 3.0 de · Wikimedia Commons",
  "puerta-1961": "Peter Heinz Junge, 13-VIII-1961 (Bundesarchiv) · CC BY-SA 3.0 de · Wikimedia Commons",
  "muro-1961": "Archivos Nacionales de EE. UU., 1961 · Dominio público · Wikimedia Commons",
  "franja-1977": "George Garrigues, 1977 · CC BY-SA 3.0 · Wikimedia Commons",
  "franja-1984": "George Garrigues, 1984 · CC BY-SA 3.0 · Wikimedia Commons",
  "muro-1986": "Noir, 1986 · CC BY-SA 3.0 · Wikimedia Commons",
  schabowski: "Thomas Lehmann, 9-XI-1989 (Bundesarchiv) · CC BY-SA 3.0 de · Wikimedia Commons",
  caida: "Raphaël Thiémard, 1989 · CC BY-SA 2.0 · Wikimedia Commons",
  mauerspechte: "Falk2, diciembre de 1989 · CC BY-SA 4.0 · Wikimedia Commons",
  "puerta-1989": "Sgto. F. Lee Cockran, 14-XI-1989 (DoD EE. UU.) · Dominio público · Wikimedia Commons",
  esg: "Andrzej Otrębski · CC BY-SA 4.0 · Wikimedia Commons",
  beso: "Gzen92 · CC BY-SA 4.0 · Wikimedia Commons (mural de Dmitri Vrubel)",
  "puerta-hoy": "Dietmar Rabich, 2019 · CC BY-SA 4.0 · Wikimedia Commons",
  memorial: "Ansgar Koreng, 2017 · CC BY-SA 4.0 · Wikimedia Commons",
  mapa: "Fronteras: historical-basemaps (A. Ourednik) · GPL-3.0 · Berlín Occidental: trazo aproximado",
};
const CreditText: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>📷 {text}</div>
);
const Credit: React.FC<{ k: string }> = ({ k }) => <CreditText text={CREDITS[k]} />;

// ---------- Look documental frío ----------
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.1, mixBlendMode: "overlay" }}>
        <filter id="mb-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#mb-grain)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(4,8,14,0.55) 100%)" }} />
      {f % 53 < 3 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: 120 + random(`mbs${Math.floor(f / 53)}`) * 840, width: 2, background: "rgba(255,255,255,0.22)" }} /> : null}
    </AbsoluteFill>
  );
};
const Bars: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 70, background: "#000" }} />
  </>
);
// Tinte frío para las fotos viejas (en vez del sepia de 1914).
const Frio: React.FC<{ amount?: number }> = ({ amount = 1 }) => (
  <AbsoluteFill style={{ background: `rgba(70,95,125,${0.22 * amount})`, mixBlendMode: "multiply", pointerEvents: "none" }} />
);
const Archivo: React.FC<{ k: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; pos?: string; frio?: number; children?: React.ReactNode }> = ({ k, s0 = 1.05, s1 = 1.2, x0 = 0, x1 = 0, y0 = 0, y1 = 0, pos, frio = 1, children }) => (
  <AbsoluteFill>
    <FotoBg src={img(k)} s0={s0} s1={s1} x0={x0} x1={x1} y0={y0} y1={y1} pos={pos} dur={110} dim={0.1} />
    <Frio amount={frio} />
    {children}
    <Credit k={k} />
  </AbsoluteFill>
);
// Foto ancha o pequeña: franja nítida sobre una copia desenfocada.
const Ancha: React.FC<{ k: string; top?: number; h?: number; children?: React.ReactNode; zoom?: [number, number]; pos?: string }> = ({ k, top = 520, h = 760, children, zoom = [1, 1.08], pos = "50% 50%" }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 110], zoom, { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#0B0E12" }}>
      <Img src={staticFile(img(k))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.42)", scale: "1.2" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top, height: h, overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <Img src={staticFile(img(k))} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(z), filter: "contrast(1.05)" }} />
      </div>
      {children}
      <Credit k={k} />
    </AbsoluteFill>
  );
};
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
const Titulo: React.FC<{ text: string; top: number; size: number; at?: number; color?: string }> = ({ text, top, size, at = 0, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: back });
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: size, lineHeight: 1, color, opacity: p, scale: String(1.25 - 0.25 * p), letterSpacing: 2, ...outline(Math.round(size / 16)) }}>
      {text}
    </div>
  );
};
const Sello: React.FC<{ text: string; x: number; y: number; at?: number; color?: string; rot?: number; size?: number }> = ({ text, x, y, at = 0, color = EAST, rot = -10, size = 64 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(2.2 - 1.2 * p), opacity: p * 0.92, border: `7px solid ${color}`, borderRadius: 14, padding: "8px 26px", fontFamily: typewriter, fontWeight: 800, fontSize: size, color, letterSpacing: 4, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};
// Hoja de calendario (día grande).
const Calendario: React.FC<{ mes: string; dia: string; anio: string; at?: number; x?: number; y?: number; rot?: number; noche?: boolean }> = ({ mes, dia, anio, at = 0, x = 190, y = 520, rot = -2, noche }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: back });
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 700, height: 740, background: noche ? "#D6DCE6" : "#EDEBE4", rotate: `${rot}deg`, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", opacity: p, translate: `0 ${(1 - p) * 200}px` }}>
      <div style={{ height: 150, background: EAST, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 74, color: "#FFF", letterSpacing: 6 }}>{mes}</div>
      <div style={{ textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 360, color: INK, lineHeight: 1.25 }}>{dia}</div>
      <div style={{ textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 74, color: "#46505C" }}>{anio}</div>
    </div>
  );
};

// ---------- Mapas: fronteras reales de 1960 y 1994 + Berlín ----------
type Props = { n: string };
const M = mapas as unknown as Record<"1960" | "1994", FeatureCollection<Geometry, Props>>;
type View = { lon: number; lat: number; scale: number };
const ALEMANIA: View = { lon: 10.8, lat: 51.3, scale: 5200 };
const BERLIN: View = { lon: 13.4, lat: 52.505, scale: 70000 };
type Paint = Record<string, { color: string; at: number }>;
// Contorno aproximado de Berlín Occidental (el anillo del muro) y de todo Berlín, en lon/lat.
const BERLIN_OESTE: [number, number][] = [
  [13.31, 52.64], [13.21, 52.62], [13.16, 52.59], [13.12, 52.55], [13.12, 52.53], [13.11, 52.47], [13.09, 52.41], [13.13, 52.39], [13.22, 52.4], [13.3, 52.41], [13.4, 52.38], [13.5, 52.4], [13.46, 52.465], [13.445, 52.505], [13.39, 52.507], [13.377, 52.516], [13.376, 52.519], [13.39, 52.537], [13.398, 52.555], [13.36, 52.58],
];
const BERLIN_TODO: [number, number][] = [
  [13.3, 52.66], [13.4, 52.68], [13.5, 52.67], [13.62, 52.58], [13.68, 52.5], [13.75, 52.42], [13.65, 52.35], [13.5, 52.38], [13.4, 52.37], [13.3, 52.4], [13.13, 52.38], [13.09, 52.41], [13.11, 52.47], [13.12, 52.55], [13.21, 52.62],
];
const ringPath = (proj: GeoProjection, ring: [number, number][]) => "M " + ring.map((p) => proj(p)!.join(" ")).join(" L ") + " Z";

const Mapa: React.FC<{
  year?: "1960" | "1994";
  from?: View;
  to?: View;
  dur?: number;
  paint?: Paint;
  draw?: [number, number];
  labels?: { t: string; lon: number; lat: number; at: number; size?: number; color?: string }[];
  morph?: [number, number];
  berlin?: { at: number; west?: number; wall?: [number, number] };
  extra?: (proj: GeoProjection, f: number) => React.ReactNode;
  noCredit?: boolean;
}> = ({ year = "1960", from = ALEMANIA, to, dur = 100, paint = {}, draw, labels = [], morph, berlin, extra, noCredit }) => {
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
  const fillOf = (n: string) => {
    const pt = paint[n];
    if (!pt) return null;
    return { c: pt.color, o: interpolate(f, [pt.at, pt.at + 10], [0, 1], clamp) };
  };
  const layer = (yr: "1960" | "1994", op: number) => (
    <g opacity={op}>
      {M[yr].features.map((ft: Feature<Geometry, Props>, i) => {
        const d = gp(ft) ?? "";
        const fl = fillOf(ft.properties.n);
        return (
          <g key={`${yr}${i}`}>
            <path d={d} fill={LAND} opacity={drawP} />
            {fl ? <path d={d} fill={fl.c} opacity={fl.o * drawP} /> : null}
            <path d={d} fill="none" stroke="#3A4048" strokeWidth={1.6} pathLength={1} style={{ strokeDasharray: `${drawP} 1` }} />
          </g>
        );
      })}
    </g>
  );
  const mp = morph ? interpolate(f, morph, [0, 1], { ...clamp, easing: ease }) : year === "1994" ? 1 : 0;
  const bAt = berlin ? interpolate(f, [berlin.at, berlin.at + 10], [0, 1], clamp) : 0;
  const bWest = berlin?.west !== undefined ? interpolate(f, [berlin.west, berlin.west + 10], [0, 1], clamp) : 0;
  const bWall = berlin?.wall ? interpolate(f, berlin.wall, [0, 1], { ...clamp, easing: ease }) : 0;
  return (
    <AbsoluteFill style={{ background: SEA }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} x2={1080} y1={160 * i} y2={160 * i} stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
        ))}
        {mp < 1 ? layer("1960", 1 - mp) : null}
        {mp > 0 ? layer("1994", mp) : null}
        {berlin ? (
          <g>
            <path d={ringPath(proj, BERLIN_TODO)} fill={EAST} opacity={0.55 * bAt} stroke="#FFFFFF" strokeOpacity={0.5 * bAt} strokeWidth={3} />
            <path d={ringPath(proj, BERLIN_OESTE)} fill={WEST} opacity={0.9 * bWest} />
            {bWall > 0 ? <path d={ringPath(proj, BERLIN_OESTE)} fill="none" stroke="#EDEDED" strokeWidth={10} strokeLinejoin="round" pathLength={1} style={{ strokeDasharray: `${bWall} 1` }} /> : null}
          </g>
        ) : null}
        {extra ? extra(proj, f) : null}
      </svg>
      {labels.map((l, i) => {
        const xy = proj([l.lon, l.lat]);
        const q = interpolate(f, [l.at, l.at + 8], [0, 1], clamp);
        if (!xy || q <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: xy[0], top: xy[1], translate: "-50% -50%", opacity: q, fontFamily: typewriter, fontWeight: 800, fontSize: l.size ?? 40, color: l.color ?? "#FFFFFF", whiteSpace: "pre", textAlign: "center", lineHeight: 1.05, letterSpacing: 2, ...outline(6) }}>
            {l.t}
          </div>
        );
      })}
      {noCredit ? null : <Credit k="mapa" />}
    </AbsoluteFill>
  );
};

// ---------- Duración de los planos según la voz ----------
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
// Cuadro (dentro de un plano que empieza en la palabra `from`) en que se dice `w`.
const wordAt = (i: number, from: string, w: string) => {
  const ws = WORDS[i];
  const a = ws.findIndex((x) => bare(x.w) === from.toLowerCase());
  const b = ws.findIndex((x, k) => k > a && bare(x.w) === w.toLowerCase());
  return Math.round(((ws[b].start - (a >= 0 ? ws[a].start : 0)) / RATE) * 30);
};

// ---------- 1 · Gancho ----------
const Hook: React.FC = () => (
  <Archivo k="caida" s0={1.15} s1={1.3} pos="50% 50%" frio={0.4}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 38%)" }} />
    <Titulo text="¿UN ERROR" top={230} size={120} at={0} />
    <Titulo text="ABRIÓ EL MURO?" top={360} size={104} at={5} color={GOLD} />
  </Archivo>
);
// La ciudad que se parte en dos: un mapa de Berlín que una línea divide.
const Partida: React.FC = () => {
  const f = useCurrentFrame();
  const y = Math.round(interpolate(f, [8, 50], [1961, 1989], { ...clamp, easing: ease }));
  return (
    <AbsoluteFill>
      <Mapa from={BERLIN} berlin={{ at: 0, west: 4, wall: [6, 40] }} noCredit />
      <Titulo text={String(y)} top={250} size={170} at={0} color="#EDEDED" />
      <Maquina lines={["28 años partida en dos"]} top={1240} size={58} align="center" at={6} />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};
const ComoPaso: React.FC = () => (
  <Ancha k="schabowski" top={560} h={700}>
    <Titulo text="UNA RESPUESTA" top={260} size={96} at={0} />
    <Titulo text="EQUIVOCADA" top={380} size={110} at={6} color={GOLD} />
  </Ancha>
);

// ---------- 2 · Dividida ----------
const Ruinas: React.FC = () => (
  <Ancha k="ruinas-1945" top={540}>
    <Maquina lines={["Berlín, 1945", "fin de la Segunda Guerra Mundial"]} top={300} size={66} />
  </Ancha>
);
const DosPaises: React.FC = () => {
  const o = wordAt(1, "Alemania", "oeste");
  const e = wordAt(1, "Alemania", "este");
  const paint: Paint = { "West Germany": { color: WEST, at: o }, "East Germany": { color: EAST, at: e } };
  return (
    <AbsoluteFill>
      <Mapa from={{ lon: 11, lat: 51, scale: 3000 }} to={ALEMANIA} dur={60} paint={paint} noCredit
        labels={[
          { t: "REPÚBLICA\nFEDERAL", lon: 8.6, lat: 50.4, at: o + 4, size: 46 },
          { t: "(oeste)", lon: 8.6, lat: 49.7, at: o + 8, size: 34, color: "#BFD6F2" },
          { t: "REPÚBLICA\nDEMOCRÁTICA", lon: 12.4, lat: 51.9, at: e + 4, size: 42 },
          { t: "(este, comunista)", lon: 12.4, lat: 51.2, at: e + 10, size: 32, color: "#F4C4C4" },
        ]}
      />
      <Titulo text="ALEMANIA EN DOS" top={220} size={96} at={0} />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};
const BerlinAdentro: React.FC = () => {
  const paint: Paint = { "West Germany": { color: WEST, at: -20 }, "East Germany": { color: EAST, at: -20 } };
  return (
    <AbsoluteFill>
      <Mapa from={ALEMANIA} to={{ lon: 13.4, lat: 52.5, scale: 60000 }} dur={70} paint={paint} berlin={{ at: 40, west: 60 }} noCredit
        labels={[
          { t: "BERLÍN", lon: 13.42, lat: 52.47, at: 6, size: 52 },
        ]}
      />
      <Maquina lines={["Berlín quedaba dentro del este", "y también se dividió"]} top={250} size={54} align="center" />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};

// ---------- 3 · La fuga ----------
// Puntos (personas) que cruzan del este al oeste mientras suben los años y el contador.
const Fuga: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 150], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const year = Math.round(1949 + 12 * p);
  const mill = (2.7 * p).toFixed(1).replace(".", ",");
  return (
    <AbsoluteFill style={{ background: "#12161C" }}>
      <div style={{ position: "absolute", left: 0, top: 640, width: 540, height: 740, background: WEST, opacity: 0.85 }} />
      <div style={{ position: "absolute", left: 540, top: 640, width: 540, height: 740, background: EAST, opacity: 0.85 }} />
      <div style={{ position: "absolute", left: 80, top: 670, fontFamily: typewriter, fontWeight: 800, fontSize: 48, color: "#FFF" }}>OESTE</div>
      <div style={{ position: "absolute", right: 80, top: 670, fontFamily: typewriter, fontWeight: 800, fontSize: 48, color: "#FFF" }}>ESTE</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 70 }, (_, i) => {
          const start = random(`fs${i}`) * 140;
          const lane = 780 + random(`fl${i}`) * 560;
          const q = interpolate(f, [start, start + 60], [0, 1], clamp);
          if (q <= 0) return null;
          const x = 1020 - q * (980 - random(`fx${i}`) * 420);
          return (
            <g key={i} transform={`translate(${x},${lane})`} opacity={0.95}>
              <circle r={9} cy={-16} fill="#FFFFFF" />
              <rect x={-8} y={-6} width={16} height={24} rx={6} fill="#FFFFFF" />
            </g>
          );
        })}
      </svg>
      <Titulo text={String(year)} top={190} size={120} at={0} color={GOLD} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 104, color: "#FFFFFF", ...outline(7) }}>{mill} millones</div>
      <Maquina lines={["se fueron del este al oeste"]} top={460} size={46} align="center" at={4} />
    </AbsoluteFill>
  );
};
// El hueco de Berlín: flechas que pasan de Berlín Oriental a Occidental.
const PorBerlin: React.FC = () => (
  <AbsoluteFill>
    <Mapa from={{ lon: 13.4, lat: 52.5, scale: 60000 }} berlin={{ at: -20, west: -20 }} noCredit
      extra={(proj, f) =>
        Array.from({ length: 5 }, (_, i) => {
          const a = proj([13.62 - i * 0.01, 52.56 - i * 0.04])!;
          const b = proj([13.3, 52.52 - i * 0.025])!;
          const q = interpolate((f - i * 5) % 40, [0, 30], [0, 1], clamp);
          const x = a[0] + (b[0] - a[0]) * q;
          const y = a[1] + (b[1] - a[1]) * q;
          return (
            <g key={i}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="rgba(255,255,255,0.35)" strokeWidth={5} strokeDasharray="14 12" />
              <circle cx={x} cy={y} r={14} fill={GOLD} stroke="#000" strokeWidth={3} />
            </g>
          );
        })
      }
      labels={[
        { t: "BERLÍN OCCIDENTAL", lon: 13.26, lat: 52.46, at: 0, size: 38 },
        { t: "BERLÍN ORIENTAL", lon: 13.57, lat: 52.47, at: 0, size: 38 },
      ]}
    />
    <Maquina lines={["La puerta de salida", "estaba en Berlín"]} top={250} size={60} align="center" />
    <Credit k="mapa" />
  </AbsoluteFill>
);

// ---------- 4 · La noche ----------
const Madrugada: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #05070D 0%, #121B2E 100%)" }}>
    {Array.from({ length: 40 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: random(`st${i}`) * 1080, top: 90 + random(`sy${i}`) * 400, width: 4, height: 4, borderRadius: 2, background: "#FFF", opacity: 0.3 + 0.6 * random(`so${i}`) }} />
    ))}
    <Calendario mes="AGOSTO" dia="13" anio="1961" at={0} noche />
    <Maquina lines={["Domingo, de madrugada"]} top={1330} size={58} align="center" at={8} />
  </AbsoluteFill>
);
// Alambre de púas que se tiende sobre la foto real del 13 de agosto.
const Alambre: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, 34], [0, 1], { ...clamp, easing: ease });
  const wire = (y: number, k: number) => {
    const pts = Array.from({ length: 28 }, (_, i) => `${i * 40},${y + Math.sin(i * 1.3 + k) * 8}`).join(" ");
    return (
      <g key={k}>
        <polyline points={pts} fill="none" stroke="#D8D8D8" strokeWidth={5} pathLength={1} style={{ strokeDasharray: `${p} 1` }} />
        {Array.from({ length: 27 }, (_, i) =>
          i / 27 < p ? (
            <g key={i} transform={`translate(${i * 40 + 20},${y + Math.sin(i * 1.3 + k + 0.6) * 8})`}>
              <line x1={-10} y1={-10} x2={10} y2={10} stroke="#D8D8D8" strokeWidth={4} />
              <line x1={-10} y1={10} x2={10} y2={-10} stroke="#D8D8D8" strokeWidth={4} />
            </g>
          ) : null,
        )}
      </g>
    );
  };
  return (
    <Archivo k="puerta-1961" s0={1.08} s1={1.2} pos="50% 40%">
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 32%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.8))" }}>
        {wire(1320, 0)}
        {wire(1380, 2)}
        {wire(1440, 4)}
      </svg>
      <Maquina lines={["Puerta de Brandeburgo", "13 de agosto de 1961"]} top={230} size={58} />
    </Archivo>
  );
};
// Demostración: una calle con dos casas; el alambre cae en medio y separa a la familia.
const Familias: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [8, 22], [-900, 0], { ...clamp, easing: Easing.bounce });
  const wave = Math.sin(f / 4) * 14;
  const persona = (x: number, c: string, h: number, arm: number) => (
    <g transform={`translate(${x},${1290 - h})`}>
      <circle r={h * 0.13} cy={0} fill={c} />
      <rect x={-h * 0.12} y={h * 0.15} width={h * 0.24} height={h * 0.5} rx={h * 0.08} fill={c} />
      <rect x={-h * 0.1} y={h * 0.62} width={h * 0.08} height={h * 0.38} fill={c} />
      <rect x={h * 0.02} y={h * 0.62} width={h * 0.08} height={h * 0.38} fill={c} />
      <line x1={0} y1={h * 0.22} x2={arm * 0.9} y2={-h * 0.1 + wave * (arm > 0 ? 1 : -1)} stroke={c} strokeWidth={h * 0.07} strokeLinecap="round" />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2B3442 0%, #1A2029 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* dos edificios */}
        <rect x={20} y={560} width={360} height={740} fill="#6C6F73" />
        <rect x={700} y={600} width={360} height={700} fill="#77736C" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`a${i}`} x={60 + (i % 3) * 110} y={620 + Math.floor(i / 3) * 160} width={70} height={100} fill="#E8D9A8" opacity={0.85} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`b${i}`} x={740 + (i % 3) * 110} y={660 + Math.floor(i / 3) * 150} width={70} height={95} fill="#E8D9A8" opacity={0.85} />
        ))}
        {/* la calle */}
        <rect x={0} y={1300} width={1080} height={300} fill="#3B3F44" />
        <line x1={0} y1={1450} x2={1080} y2={1450} stroke="#E8E8E8" strokeWidth={8} strokeDasharray="60 40" />
        {persona(300, "#BFD6F2", 190, -70)}
        {persona(410, "#BFD6F2", 130, -50)}
        {persona(760, "#F4C4C4", 200, 70)}
        {persona(860, "#F4C4C4", 120, 50)}
        {/* la cerca que cae en medio de la calle */}
        <g transform={`translate(0,${drop})`}>
          <rect x={530} y={940} width={20} height={660} fill="#5A5A5A" />
          {Array.from({ length: 8 }, (_, i) => (
            <line key={`w${i}`} x1={470} y1={980 + i * 80} x2={610} y2={1000 + i * 80} stroke="#D8D8D8" strokeWidth={5} />
          ))}
        </g>
      </svg>
      <Maquina lines={["Familias separadas", "por una calle"]} top={250} size={70} align="center" at={14} />
    </AbsoluteFill>
  );
};

// ---------- 5 · El muro ----------
const Concreto: React.FC = () => (
  <Archivo k="mauerbau" s0={1.25} s1={1.38} x0={2} x1={-2} pos="60% 50%">
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 32%)" }} />
    <Maquina lines={["Del alambre", "a los bloques de concreto"]} top={230} size={70} />
  </Archivo>
);
const Kilometros: React.FC = () => {
  const f = useCurrentFrame();
  const km = Math.round(interpolate(f, [4, 46], [0, 155], { ...clamp, easing: ease }));
  return (
    <AbsoluteFill>
      <Mapa from={{ lon: 13.38, lat: 52.51, scale: 52000 }} berlin={{ at: -20, west: -20, wall: [4, 46] }} noCredit />
      <Titulo text={`${km} km`} top={240} size={170} at={0} color="#EDEDED" />
      <Maquina lines={["de muro alrededor", "de Berlín Occidental"]} top={1230} size={56} align="center" at={6} />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};
const Torres: React.FC = () => (
  <Ancha k="franja-1977" top={520}>
    <Maquina lines={["Torres de vigilancia", "y la franja de la muerte"]} top={290} size={60} />
  </Ancha>
);
const Memoria: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [6, 40], [0, 140], { ...clamp, easing: ease }));
  return (
    <Archivo k="memorial" s0={1.1} s1={1.2} pos="50% 50%" frio={0.3}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.5)" }} />
      <Titulo text={`al menos ${n}`} top={700} size={130} at={0} color="#EDEDED" />
      <Maquina lines={["personas murieron en el muro"]} top={880} size={52} align="center" at={6} />
    </Archivo>
  );
};

// ---------- 6 · El error ----------
const Nov89: React.FC = () => (
  <AbsoluteFill style={{ background: "#111419" }}>
    <Calendario mes="NOVIEMBRE" dia="9" anio="1989" at={0} rot={2} />
    <Maquina lines={["Jueves, Berlín Oriental"]} top={1330} size={56} align="center" at={6} />
    <Grain />
  </AbsoluteFill>
);
const Vocero: React.FC = () => (
  <Ancha k="schabowski" top={520} zoom={[1.05, 1.25]} pos="60% 50%">
    <Maquina lines={["Günter Schabowski", "rueda de prensa, 9-XI-1989"]} top={290} size={62} />
  </Ancha>
);
// La pregunta del periodista: micrófonos y globo de texto.
const Pregunta: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [2, 14], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "#1A1F27" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[200, 420, 640, 860].map((x, i) => (
          <g key={i} transform={`translate(${x},${1360 - i * 20}) rotate(${(i - 1.5) * 10})`}>
            <rect x={-12} y={0} width={24} height={460} fill="#2E3440" />
            <rect x={-46} y={-130} width={92} height={150} rx={40} fill="#4A5260" stroke="#7B8494" strokeWidth={6} />
          </g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: 120, right: 120, top: 520, padding: "50px 30px", background: "#FFFFFF", borderRadius: 40, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 100, color: INK, scale: String(p), opacity: p }}>
        ¿Desde cuándo?
        <div style={{ position: "absolute", left: 140, bottom: -60, width: 0, height: 0, borderLeft: "40px solid transparent", borderRight: "40px solid transparent", borderTop: "70px solid #FFFFFF" }} />
      </div>
      <Maquina lines={["pregunta un periodista"]} top={360} size={52} align="center" />
    </AbsoluteFill>
  );
};
// Revisa sus papeles… y la respuesta sale en máquina de escribir.
const Papeles: React.FC = () => {
  const f = useCurrentFrame();
  const di = wordAt(5, "Él", "de");
  return (
    <AbsoluteFill style={{ background: "#14181F" }}>
      {[0, 1, 2].map((i) => {
        const sh = interpolate(f, [i * 6, i * 6 + 14], [0, 1], { ...clamp, easing: ease });
        return (
          <div key={i} style={{ position: "absolute", left: 170 + i * 18, top: 470 + i * 14, width: 740, height: 680, background: "#EFEDE6", rotate: `${(i - 1) * 5 + sh * (i - 1) * -9}deg`, translate: `${sh * (i - 1) * 140}px 0`, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
            {Array.from({ length: 10 }, (_, k) => (
              <div key={k} style={{ margin: "34px 50px 0", height: 14, background: "#B9BBC0", width: `${60 + random(`pl${i}${k}`) * 35}%` }} />
            ))}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 90, right: 90, top: 1230, padding: "26px 20px", background: "rgba(0,0,0,0.75)", textAlign: "center" }}>
        <Maquina lines={["«De inmediato, sin demora»"]} top={0} size={58} align="center" at={di} x={0} />
        <div style={{ height: 90 }} />
      </div>
    </AbsoluteFill>
  );
};
// El papel decía otra cosa: la noticia tenía embargo hasta el día siguiente.
const Embargo: React.FC = () => (
  <AbsoluteFill style={{ background: "#111419" }}>
    <div style={{ position: "absolute", left: 130, top: 470, width: 820, height: 760, background: "#EFEDE6", rotate: "-2deg", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", padding: 50, boxSizing: "border-box" }}>
      <div style={{ fontFamily: typewriter, fontWeight: 800, fontSize: 44, color: "#46505C", borderBottom: "4px solid #46505C", paddingBottom: 14 }}>NUEVA REGLA DE VIAJES</div>
    </div>
    <Maquina lines={["Publicar desde:", "10 de noviembre", "4:00 de la mañana"]} top={640} size={68} color={INK} at={2} x={190} shadow={false} />
    <Sello text="¡YA SALIÓ!" x={540} y={1130} at={30} rot={-8} size={78} />
    <Maquina lines={["La noticia salió esa misma noche"]} top={1330} size={46} align="center" at={36} />
  </AbsoluteFill>
);

// ---------- 7 · Esa noche ----------
// Puntitos de gente que corren hacia la línea del muro en el mapa.
const Miles: React.FC = () => (
  <AbsoluteFill>
    <Mapa from={{ lon: 13.4, lat: 52.52, scale: 90000 }} berlin={{ at: -20, west: -20, wall: [-20, -10] }} noCredit
      extra={(proj, f) =>
        Array.from({ length: 90 }, (_, i) => {
          const tx = proj(BERLIN_OESTE[12 + (i % 8)])!;
          const sx = tx[0] + 200 + random(`mx${i}`) * 400;
          const sy = tx[1] - 300 + random(`my${i}`) * 600;
          const q = interpolate(f, [random(`md${i}`) * 30, random(`md${i}`) * 30 + 40], [0, 0.92], { ...clamp, easing: ease });
          return <circle key={i} cx={sx + (tx[0] - sx) * q} cy={sy + (tx[1] - sy) * q} r={9} fill={GOLD} stroke="#000" strokeWidth={2} />;
        })
      }
    />
    <Titulo text="MILES" top={250} size={150} at={0} />
    <Maquina lines={["corren a la frontera"]} top={420} size={58} align="center" at={4} />
    <Credit k="mapa" />
  </AbsoluteFill>
);
// La talanquera del paso fronterizo que se levanta.
const Bornholmer: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [26, 42], [0, -78], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #070A12 0%, #18202E 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* faroles */}
        {[160, 920].map((x) => (
          <g key={x}>
            <rect x={x - 6} y={620} width={12} height={700} fill="#3A3F48" />
            <circle cx={x} cy={620} r={22} fill="#FFE7A8" />
            <circle cx={x} cy={620} r={120} fill="rgba(255,231,168,0.12)" />
          </g>
        ))}
        <rect x={0} y={1320} width={1080} height={300} fill="#2A2E35" />
        {/* caseta */}
        <rect x={700} y={1040} width={230} height={280} fill="#5D6066" />
        <rect x={730} y={1080} width={170} height={90} fill="#FFE7A8" opacity={0.7} />
        {/* talanquera */}
        <rect x={150} y={1160} width={40} height={160} fill="#4A4E55" />
        <g transform={`translate(170,1180) rotate(${up})`}>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={i * 60} y={-14} width={60} height={28} fill={i % 2 ? "#FFFFFF" : EAST} />
          ))}
        </g>
      </svg>
      <Maquina lines={["Paso de la calle Bornholmer", "noche del 9 de noviembre"]} top={250} size={56} align="center" />
      <Titulo text="¡ABRIERON!" top={820} size={120} at={34} color={GOLD} />
    </AbsoluteFill>
  );
};
const Subida: React.FC = () => (
  <Archivo k="gancho" s0={1.0} s1={1.12} y0={3} y1={-3} pos="50% 30%" frio={0.2}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,0.7) 85%)" }} />
    <Maquina lines={["Arriba del muro", "Puerta de Brandeburgo"]} top={1300} size={60} />
  </Archivo>
);
// Martillazos: la foto tiembla y saltan trocitos en cada golpe.
const Martillo: React.FC = () => {
  const f = useCurrentFrame();
  const hits = [10, 22, 34, 46, 58];
  const last = hits.filter((h) => h <= f).pop();
  const shake = last !== undefined && f - last < 5 ? Math.sin((f - last) * 3) * 10 : 0;
  return (
    <AbsoluteFill style={{ translate: `${shake}px ${-shake / 2}px` }}>
      <Archivo k="mauerspechte" s0={1.3} s1={1.42} pos="70% 50%" frio={0.2}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {hits.map((h, i) =>
            f >= h && f < h + 14
              ? Array.from({ length: 8 }, (_, k) => {
                  const a = random(`ch${i}${k}`) * Math.PI * 2;
                  const d = (f - h) * (8 + random(`cd${i}${k}`) * 8);
                  return <rect key={`${i}${k}`} x={640 + Math.cos(a) * d} y={900 + Math.sin(a) * d + (f - h) ** 2 * 0.8} width={12} height={10} fill={CONCRETE} />;
                })
              : null,
          )}
        </svg>
        <Titulo text="A MARTILLAZOS" top={260} size={104} at={0} color={GOLD} />
      </Archivo>
    </AbsoluteFill>
  );
};

// ---------- 8 · Un solo país ----------
const Oct90: React.FC = () => (
  <AbsoluteFill style={{ background: "#111419" }}>
    <Calendario mes="OCTUBRE" dia="3" anio="1990" at={0} />
    <Maquina lines={["menos de un año después"]} top={1330} size={56} align="center" at={6} />
    <Grain />
  </AbsoluteFill>
);
const UnPais: React.FC = () => {
  const paint: Paint = { "West Germany": { color: WEST, at: -20 }, "East Germany": { color: EAST, at: -20 }, Germany: { color: ONE, at: -20 } };
  return (
    <AbsoluteFill>
      <Mapa from={ALEMANIA} paint={paint} morph={[6, 34]} noCredit labels={[{ t: "ALEMANIA", lon: 10.4, lat: 51.2, at: 24, size: 72 }]} />
      <Titulo text="UN SOLO PAÍS" top={230} size={110} at={22} color={GOLD} />
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};

// ---------- 9 · Hoy ----------
const Memorial: React.FC = () => (
  <Archivo k="memorial" s0={1.0} s1={1.12} x0={-2} x1={2} frio={0}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 32%)" }} />
    <Maquina lines={["Hoy: Memorial del Muro", "calle Bernauer, Berlín"]} top={230} size={58} />
  </Archivo>
);
const Galeria: React.FC = () => (
  <AbsoluteFill style={{ background: "#1C232C" }}>
    <Polaroid src={img("esg")} x={530} y={620} w={820} h={480} rot={-3} at={0} caption="East Side Gallery" seed="g1" />
    <Polaroid src={img("beso")} x={560} y={1170} w={720} h={500} rot={4} at={8} caption="El beso, de Dmitri Vrubel" seed="g2" from="right" />
    <Titulo text="21 PAÍSES" top={190} size={110} at={4} color={GOLD} />
    <Maquina lines={["pintaron el tramo más largo que queda"]} top={310} size={40} align="center" at={8} />
    <CreditText text={`${CREDITS.esg} / ${CREDITS.beso}`} />
  </AbsoluteFill>
);
// Antes y después de la Puerta de Brandeburgo, con una cortina que se corre.
const AntesDespues: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [10, 40], [1080, 0], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Img src={staticFile(img("puerta-hoy"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 50%" }} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: x, overflow: "hidden" }}>
        <Img src={staticFile(img("puerta-1989"))} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, objectFit: "cover", objectPosition: "50% 50%", filter: "saturate(0.6)" }} />
        <div style={{ position: "absolute", left: 60, top: 260, fontFamily: typewriter, fontWeight: 800, fontSize: 64, color: "#FFF", ...outline(6) }}>1989: cerrada</div>
      </div>
      {x > 2 && x < 1078 ? <div style={{ position: "absolute", left: x - 5, top: 0, bottom: 0, width: 10, background: "#FFFFFF" }} /> : null}
      <div style={{ position: "absolute", right: 60, top: 1250, fontFamily: typewriter, fontWeight: 800, fontSize: 64, color: GOLD, opacity: interpolate(f, [30, 40], [0, 1], clamp), ...outline(6) }}>Hoy: se cruza a pie</div>
      <CreditText text={f < 25 ? CREDITS["puerta-1989"] : CREDITS["puerta-hoy"]} />
    </AbsoluteFill>
  );
};

// ---------- 10 · Cierre ----------
// Demostración: tu ventana, y un muro que sube frente a ella.
const TuCasa: React.FC = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [8, 40], [0, 520], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#7FB2D9" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* montañas y casas al fondo, como una mañana cualquiera */}
        <path d="M 0 1100 L 220 820 L 420 1000 L 640 760 L 860 980 L 1080 820 L 1080 1920 L 0 1920 Z" fill="#3F7A4A" />
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={40 + i * 115} y={1080 - (i % 3) * 30} width={90} height={120} fill={["#E07A3F", "#F2D27A", "#E9E3D6"][i % 3]} />
        ))}
        {/* el muro que sube */}
        <rect x={0} y={1320 - h} width={1080} height={h + 600} fill={CONCRETE} />
        {Array.from({ length: 6 }, (_, i) => (
          <line key={i} x1={180 * i + 90} y1={1320 - h} x2={180 * i + 90} y2={1920} stroke="#7E8082" strokeWidth={6} />
        ))}
        <rect x={0} y={1320 - h - 30} width={1080} height={36} rx={18} fill="#B7B9BB" opacity={h > 10 ? 1 : 0} />
      </svg>
      {/* marco de la ventana */}
      <div style={{ position: "absolute", inset: 0, border: "70px solid #5B3B26", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", left: 532, top: 0, bottom: 0, width: 16, background: "#5B3B26" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, height: 16, background: "#5B3B26" }} />
      <Titulo text="¿Y SI DESPIERTAS" top={240} size={92} at={0} />
      <Titulo text="CON UN MURO AQUÍ?" top={350} size={92} at={6} color={GOLD} />
    </AbsoluteFill>
  );
};
const Comenta: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.greenDark} 0%, #0B1F14 100%)` }}>
    <Titulo text="CUÉNTANOS" top={660} size={130} at={0} color={ZEN.lime} />
    <Maquina lines={["en los comentarios"]} top={830} size={60} align="center" at={4} />
  </AbsoluteFill>
);
const ConoceBerlin: React.FC = () => (
  <Archivo k="puerta-hoy" s0={1.1} s1={1.25} pos="45% 50%" frio={0}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 35%)" }} />
    <Titulo text="CONOCE BERLÍN" top={250} size={110} at={0} />
  </Archivo>
);
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
    <div style={{ position: "absolute", left: 60, right: 60, top: 1230, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 54, color: "#FFFFFF", lineHeight: 1.15 }}>Viajar también es conocer la historia</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1380, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 40, color: ZEN.lime }}>¡Síguenos para el próximo viaje por la historia!</div>
  </AbsoluteFill>
);

// Marca de agua: logo oficial de Zen (sin alterar), arriba a la derecha, ~70 % de opacidad.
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

const CW = cutsAt(9, ["Cuéntanos", "Y", "en"]);
const LAST_S = (Math.ceil(((voice.seconds[9] as number) / RATE) * 30) + 6 + 90) / 30;

export const ZenMuroBerlin = makeSerieVideo({
  voice,
  voiceFolder: DIR,
  rate: RATE,
  listOf: 1,
  giftStep: 9,
  music: "music/mystery.mp3",
  Badge: () => null,
  cycle: ["cut", "zoom", "slide", "flash", "whip", "iris", "wipe", "page", "cut", "zoom", "push"],
  brand: { Bug, highlight: GOLD, captionBox: "rgba(8,12,18,0.82)", base: "#0B0E12" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Hook, Partida, ComoPaso], ["se", "Cómo"]) },
    { name: "Dividida", shots: shotsOf(1, [Ruinas, DosPaises, BerlinAdentro], ["Alemania", "Y"]) },
    { name: "La fuga", shots: shotsOf(2, [Fuga, PorBerlin], ["muchas"]) },
    { name: "La noche", shots: shotsOf(3, [Madrugada, Alambre, Familias], ["soldados", "Al"]) },
    { name: "El muro", shots: shotsOf(4, [Concreto, Kilometros, Torres, Memoria], ["unos", "con", "Al"]) },
    { name: "El error", shots: shotsOf(5, [Nov89, Vocero, Pregunta, Papeles, Embargo], ["vocero", "Un", "Él", "Pero"]) },
    { name: "Esa noche", shots: shotsOf(6, [Miles, Bornholmer, Subida, Martillo], ["En", "Esa", "y"]) },
    { name: "Un solo país", shots: shotsOf(7, [Oct90, UnPais], ["Alemania"]) },
    { name: "Hoy", shots: shotsOf(8, [Memorial, Galeria, AntesDespues], ["tramo", "y"]) },
    {
      name: "Cierre",
      shots: [
        { C: TuCasa, w: CW[0] / RATE },
        { C: Comenta, w: CW[1] / RATE },
        { C: ConoceBerlin, w: CW[2] / RATE },
        { C: Contacto, w: LAST_S - (CW[0] + CW[1] + CW[2]) / RATE },
      ],
    },
  ],
});

// ---------- Portada (cuadro 0): foto real llamativa + título ----------
export const MiniZenMuroBerlin: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B0E12" }}>
    <Img src={staticFile(img("gancho"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%", filter: "contrast(1.08)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,6,10,0.88) 0%, rgba(4,6,10,0.15) 42%, rgba(4,6,10,0.15) 70%, rgba(4,6,10,0.88) 100%)" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 220, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 116, lineHeight: 1.02, color: "#FFFFFF", ...outline(8) }}>
      El muro que se
      <br />
      abrió por un error
    </div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 500, textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 76, color: GOLD, textShadow: "0 3px 12px #000" }}>Berlín 1961 – 1989</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1520, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: "6px solid #FFFFFF" }}>
        <Logo size={120} />
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
