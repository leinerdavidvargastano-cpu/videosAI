// Zen Travel Medellín · «La Segunda Guerra Mundial, resumida» (2026-12-14).
// Pedido del usuario: nueva forma de hacer los videos = gancho → bucle que anuncia lo que se llevan al final
// (3 lugares que hoy se pueden visitar) → historia. Mapa con los bandos y las peleas por territorio, y un
// resumen de quién era Hitler. STYLE D documental: fotos de archivo (Wikimedia Commons, crédito en pantalla)
// + mapas con fronteras reales de 1938 y 1945 (historical-basemaps) donde los países se pintan con la voz,
// flechas de avance y marcas de batalla. Nada gráfico y sin símbolos nazis en pantalla.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath, GeoProjection } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import voice from "../voiceover-zen-segunda-guerra.json";
import mapas from "./segunda-guerra-mapas.json";
import { sans, serif } from "../fonts";
import { Logo } from "../components/Logo";
import { FotoBg } from "../estilos/fotos";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const RATE = 1.2;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const back = Easing.bezier(0.3, 1.5, 0.5, 1);
const INK = "#15120E";
const LAND = "#CFC7B2";
const SEA = "#17212C";
const AXIS = "#B5402F"; // el Eje
const OCC = "#8C3A2E"; // ocupado por el Eje
const ALLY = "#3E6FA8"; // los Aliados
const GOLD = "#F2C14E";
const DIR = "zen-segunda-guerra";
const img = (k: string) => `${DIR}/${k}.jpg`;
const typewriter = "'Courier New', Courier, monospace";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });

// ---------- Créditos ----------
const CREDITS: Record<string, string> = {
  "hitler-ww1": "Autor desconocido, 1914-1918 (Bundesarchiv) · CC BY-SA 3.0 de · Wikimedia Commons",
  "polonia-1939": "Hans Sönnke, 1-IX-1939 (Bundesarchiv) · CC BY-SA 3.0 de · Wikimedia Commons",
  blitz: "Herbert Mason, 29-XII-1940 · Dominio público · Wikimedia Commons",
  pearl: "Archivos Nacionales de EE. UU., 7-XII-1941 · Dominio público · Wikimedia Commons",
  "hitler-cara": "Heinrich Hoffmann, 1938 (Bundesarchiv, recortada) · CC BY-SA 3.0 de · Wikimedia Commons",
  bombas: "George R. Caron / Charles Levy, 1945 · Dominio público · Wikimedia Commons",
  jaws: "Robert F. Sargent, 6-VI-1944 (Guardia Costera de EE. UU.) · Dominio público · Wikimedia Commons",
  "ruinas-1945": "Otto Donath, 1945 (Bundesarchiv) · CC BY-SA 3.0 de · Wikimedia Commons",
  vday: "Mayor W. G. Horton (War Office), 8-V-1945 · Dominio público · Wikimedia Commons",
  missouri: "Cuerpo de Señales del Ejército de EE. UU., 2-IX-1945 · Dominio público · Wikimedia Commons",
  "normandia-hoy": "Myrabella · CC BY-SA 3.0 · Wikimedia Commons",
  "arizona-hoy": "Jayme Pastoric (Marina de EE. UU.) · Dominio público · Wikimedia Commons",
  "memorial-berlin": "Dietmar Rabich · CC BY-SA 4.0 · Wikimedia Commons",
  mapa: "Fronteras: historical-basemaps (A. Ourednik) · GPL-3.0 · flechas simplificadas",
};
const CreditText: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>📷 {text}</div>
);
const Credit: React.FC<{ k: string }> = ({ k }) => <CreditText text={CREDITS[k] ?? "Wikimedia Commons"} />;

// ---------- Look documental ----------
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.1, mixBlendMode: "overlay" }}>
        <filter id="sg-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#sg-grain)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(8,6,3,0.55) 100%)" }} />
      {f % 41 < 3 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: 120 + random(`sgs${Math.floor(f / 41)}`) * 840, width: 2, background: "rgba(255,255,255,0.22)" }} /> : null}
    </AbsoluteFill>
  );
};
const Bars: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 70, background: "#000" }} />
  </>
);
const Tinte: React.FC<{ amount?: number }> = ({ amount = 1 }) => (
  <AbsoluteFill style={{ background: `rgba(120,100,70,${0.2 * amount})`, mixBlendMode: "multiply", pointerEvents: "none" }} />
);
const Archivo: React.FC<{ k: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; pos?: string; tinte?: number; children?: React.ReactNode }> = ({ k, s0 = 1.05, s1 = 1.2, x0 = 0, x1 = 0, y0 = 0, y1 = 0, pos, tinte = 1, children }) => (
  <AbsoluteFill>
    <FotoBg src={img(k)} s0={s0} s1={s1} x0={x0} x1={x1} y0={y0} y1={y1} pos={pos} dur={110} dim={0.1} />
    <Tinte amount={tinte} />
    {children}
    <Credit k={k} />
  </AbsoluteFill>
);
const Ancha: React.FC<{ k: string; top?: number; h?: number; children?: React.ReactNode; zoom?: [number, number]; pos?: string }> = ({ k, top = 520, h = 760, children, zoom = [1, 1.08], pos = "50% 50%" }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 110], zoom, { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#0E0C09" }}>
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
const Sello: React.FC<{ text: string; x: number; y: number; at?: number; color?: string; rot?: number; size?: number }> = ({ text, x, y, at = 0, color = AXIS, rot = -10, size = 64 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(2.2 - 1.2 * p), opacity: p * 0.92, border: `7px solid ${color}`, borderRadius: 14, padding: "8px 26px", fontFamily: typewriter, fontWeight: 800, fontSize: size, color, letterSpacing: 4, whiteSpace: "nowrap", background: "rgba(0,0,0,0.25)" }}>
      {text}
    </div>
  );
};
const Calendario: React.FC<{ mes: string; dia: string; anio: string; at?: number; rot?: number; sub?: string }> = ({ mes, dia, anio, at = 0, rot = -2, sub }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "#14110D" }}>
      <div style={{ position: "absolute", left: 190, top: 480, width: 700, height: 740, background: "#EDE6D6", rotate: `${rot}deg`, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", opacity: p, translate: `0 ${(1 - p) * 200}px` }}>
        <div style={{ height: 150, background: AXIS, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 70, color: "#FFF", letterSpacing: 6 }}>{mes}</div>
        <div style={{ textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 360, color: INK, lineHeight: 1.25 }}>{dia}</div>
        <div style={{ textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 74, color: "#5A4E3E" }}>{anio}</div>
      </div>
      {sub ? <Maquina lines={[sub]} top={1300} size={54} align="center" at={at + 8} /> : null}
      <Grain />
    </AbsoluteFill>
  );
};

// ---------- Mapas: fronteras reales de 1938 y 1945 ----------
type Props = { n: string };
const M = mapas as unknown as Record<"1938" | "1945", FeatureCollection<Geometry, Props>>;
type View = { lon: number; lat: number; scale: number };
type LL = [number, number];
const EUROPA: View = { lon: 15, lat: 50, scale: 1100 };
const MUNDO: View = { lon: 25, lat: 28, scale: 178 };
const ASIA: View = { lon: 150, lat: 18, scale: 430 };
const CARIBE: View = { lon: -72, lat: 12, scale: 1500 };
type Paint = Record<string, { color: string; at: number }>;
type Flecha = { from: LL; to: LL; at: number; dur?: number; color?: string; bend?: number };
type Punto = { ll: LL; at: number; t?: string; kind?: "pin" | "batalla"; size?: number; dx?: number; dy?: number };
const PLACE: Record<string, LL> = {
  berlin: [13.4, 52.52], varsovia: [21.0, 52.23], paris: [2.35, 48.86], londres: [-0.13, 51.5], moscu: [37.62, 55.75], leningrado: [30.3, 59.94], stalingrado: [44.5, 48.7], roma: [12.5, 41.9], tokio: [139.7, 35.7], braunau: [13.04, 48.26], viena: [16.37, 48.2], praga: [14.42, 50.08], copenhague: [12.57, 55.68], oslo: [10.75, 59.91], amsterdam: [4.9, 52.37], bruselas: [4.35, 50.85], pearl: [-157.95, 21.36], midway: [-177.37, 28.21], alamein: [28.95, 30.83], normandia: [-0.6, 49.35], hiroshima: [132.45, 34.39], nagasaki: [129.87, 32.75], bogota: [4.6, 0] as unknown as LL,
};
PLACE.bogota = [-74.07, 4.71];

// Curva con punta de flecha, que se dibuja de A a B.
const Flechas: React.FC<{ proj: GeoProjection; items: Flecha[]; f: number }> = ({ proj, items, f }) => (
  <>
    {items.map((a, i) => {
      const A = proj(a.from);
      const B = proj(a.to);
      if (!A || !B) return null;
      const p = interpolate(f, [a.at, a.at + (a.dur ?? 20)], [0, 1], { ...clamp, easing: ease });
      if (p <= 0) return null;
      const mx = (A[0] + B[0]) / 2;
      const my = (A[1] + B[1]) / 2;
      const dx = B[0] - A[0];
      const dy = B[1] - A[1];
      const bend = a.bend ?? 0.18;
      const C = [mx - dy * bend, my + dx * bend];
      const q = (t: number) => [(1 - t) ** 2 * A[0] + 2 * (1 - t) * t * C[0] + t * t * B[0], (1 - t) ** 2 * A[1] + 2 * (1 - t) * t * C[1] + t * t * B[1]];
      const pts = Array.from({ length: 31 }, (_, k) => q((k / 30) * p));
      const end = pts[pts.length - 1];
      const prev = q(Math.max(0, p - 0.03));
      const ang = Math.atan2(end[1] - prev[1], end[0] - prev[0]);
      const col = a.color ?? "#F08A24";
      return (
        <g key={i}>
          <polyline points={pts.map((v) => v.join(",")).join(" ")} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={24} strokeLinecap="round" />
          <polyline points={pts.map((v) => v.join(",")).join(" ")} fill="none" stroke={col} strokeWidth={16} strokeLinecap="round" />
          <polygon points="0,-24 34,0 0,24" fill={col} stroke="#000" strokeWidth={3} transform={`translate(${end[0]},${end[1]}) rotate(${(ang * 180) / Math.PI})`} />
        </g>
      );
    })}
  </>
);
const Puntos: React.FC<{ proj: GeoProjection; items: Punto[]; f: number }> = ({ proj, items, f }) => (
  <>
    {items.map((p, i) => {
      const xy = proj(p.ll);
      const q = interpolate(f, [p.at, p.at + 8], [0, 1], { ...clamp, easing: back });
      if (!xy || q <= 0) return null;
      const pulse = 1 + 0.25 * Math.sin((f - p.at) / 4);
      if (p.kind === "batalla") {
        // estallido de 8 puntas (marca de batalla, sin nada gráfico)
        const r1 = 46 * q;
        const r2 = 22 * q;
        const star = Array.from({ length: 16 }, (_, k) => {
          const r = k % 2 ? r2 : r1;
          const a = (k * Math.PI) / 8 + f / 30;
          return `${Math.cos(a) * r},${Math.sin(a) * r}`;
        }).join(" ");
        return (
          <g key={i} transform={`translate(${xy[0]},${xy[1]})`}>
            <circle r={60 * q * pulse} fill="rgba(242,193,78,0.22)" />
            <polygon points={star} fill={GOLD} stroke="#000" strokeWidth={4} />
          </g>
        );
      }
      return (
        <g key={i} transform={`translate(${xy[0]},${xy[1]})`}>
          <circle r={(p.size ?? 30) * q * pulse} fill="rgba(242,193,78,0.25)" />
          <circle r={12 * q} fill={GOLD} stroke="#000" strokeWidth={4} />
        </g>
      );
    })}
  </>
);
const Mapa: React.FC<{
  year?: "1938" | "1945";
  from?: View;
  to?: View;
  dur?: number;
  paint?: Paint;
  draw?: [number, number];
  labels?: { t: string; ll: LL; at: number; size?: number; color?: string }[];
  flechas?: Flecha[];
  puntos?: Punto[];
  morph?: [number, number];
  dark?: number;
  noCredit?: boolean;
  children?: React.ReactNode;
}> = ({ year = "1938", from = EUROPA, to, dur = 100, paint = {}, draw, labels = [], flechas = [], puntos = [], morph, dark = 0, noCredit, children }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: ease });
  const v = to ?? from;
  const scale = Math.exp(Math.log(from.scale) + (Math.log(v.scale) - Math.log(from.scale)) * t);
  const proj = geoMercator()
    .rotate([-(from.lon + (v.lon - from.lon) * t), 0])
    .center([0, from.lat + (v.lat - from.lat) * t])
    .scale(scale)
    .translate([540, 900]);
  const gp = geoPath(proj);
  const drawP = draw ? interpolate(f, draw, [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }) : 1;
  const fillOf = (n: string) => {
    const pt = paint[n];
    if (!pt) return null;
    return { c: pt.color, o: interpolate(f, [pt.at, pt.at + 10], [0, 1], clamp) };
  };
  const layer = (yr: "1938" | "1945", op: number) => (
    <g opacity={op}>
      {M[yr].features.map((ft: Feature<Geometry, Props>, i) => {
        const d = gp(ft) ?? "";
        const fl = fillOf(ft.properties.n);
        return (
          <g key={`${yr}${i}`}>
            <path d={d} fill={LAND} opacity={drawP} />
            {fl ? <path d={d} fill={fl.c} opacity={fl.o * drawP} /> : null}
            <path d={d} fill="none" stroke="#3D3528" strokeWidth={1.4} />
          </g>
        );
      })}
    </g>
  );
  const mp = morph ? interpolate(f, morph, [0, 1], { ...clamp, easing: ease }) : year === "1945" ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: SEA }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} x2={1080} y1={160 * i} y2={160 * i} stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
        ))}
        {mp < 1 ? layer("1938", 1 - mp) : null}
        {mp > 0 ? layer("1945", mp) : null}
        {dark > 0 ? <rect width={1080} height={1920} fill="#000" opacity={dark} /> : null}
        <Flechas proj={proj} items={flechas} f={f} />
        <Puntos proj={proj} items={puntos} f={f} />
      </svg>
      {labels.map((l, i) => {
        const xy = proj(l.ll);
        const q = interpolate(f, [l.at, l.at + 8], [0, 1], clamp);
        if (!xy || q <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: xy[0], top: xy[1], translate: "-50% -50%", opacity: q, fontFamily: typewriter, fontWeight: 800, fontSize: l.size ?? 40, color: l.color ?? "#FFFFFF", whiteSpace: "pre", textAlign: "center", lineHeight: 1.05, letterSpacing: 2, ...outline(6) }}>
            {l.t}
          </div>
        );
      })}
      <Tinte amount={0.5} />
      {children}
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
// Cuadro (dentro del plano que empieza en la palabra `from`) en que se dice `w`.
const wordAt = (i: number, from: string, w: string) => {
  const ws = WORDS[i];
  const a = ws.findIndex((x) => bare(x.w) === from.toLowerCase());
  const b = ws.findIndex((x, k) => k > a && bare(x.w) === w.toLowerCase());
  if (b < 0) return 0;
  return Math.round(((ws[b].start - (a >= 0 ? ws[a].start : 0)) / RATE) * 30);
};

// Pintura acumulada de la guerra en Europa (lo que ya pasó, desde el cuadro -20).
const EJE_BASE: Paint = {
  Germany: { color: AXIS, at: -20 },
  Italy: { color: AXIS, at: -20 },
  Czechoslovakia: { color: OCC, at: -20 },
  "United Kingdom": { color: ALLY, at: -20 },
};
const OCUPADA_1940: Paint = {
  ...EJE_BASE,
  Poland: { color: OCC, at: -20 },
  Denmark: { color: OCC, at: -20 },
  Norway: { color: OCC, at: -20 },
  Netherlands: { color: OCC, at: -20 },
  Belgium: { color: OCC, at: -20 },
  Luxembourg: { color: OCC, at: -20 },
  France: { color: OCC, at: -20 },
};

// ---------- 1 · Gancho ----------
// La guerra se enciende en el mapa del mundo: focos que aparecen en tres continentes.
const Hook: React.FC = () => {
  const focos: Punto[] = [PLACE.varsovia, PLACE.paris, PLACE.londres, PLACE.moscu, PLACE.alamein, PLACE.pearl, PLACE.tokio, PLACE.midway, PLACE.normandia, PLACE.stalingrado].map((ll, i) => ({ ll, at: 4 + i * 4, kind: "batalla" as const }));
  return (
    <Mapa from={{ lon: 15, lat: 48, scale: 700 }} to={MUNDO} dur={70} puntos={focos} paint={{ Germany: { color: AXIS, at: 0 } }} noCredit>
      <Titulo text="¿UN SOLO HOMBRE" top={230} size={80} at={0} />
      <Titulo text="Y TODO EL MUNDO?" top={330} size={80} at={5} color={GOLD} />
      <Credit k="mapa" />
    </Mapa>
  );
};
const Portada: React.FC = () => (
  <Archivo k="jaws" s0={1.25} s1={1.4} pos="50% 55%" tinte={0.6}>
    <AbsoluteFill style={{ background: "rgba(0,0,0,0.45)" }} />
    <Titulo text="LA SEGUNDA" top={600} size={110} at={0} />
    <Titulo text="GUERRA MUNDIAL" top={730} size={86} at={5} color={GOLD} />
    <Maquina lines={["1939 – 1945, resumida"]} top={880} size={58} align="center" at={8} />
  </Archivo>
);

// ---------- 2 · Bucle: lo que se llevan al final ----------
const Carta: React.FC<{ x: number; y: number; n: number; at: number; rot: number; reveal?: number; k?: string; caption?: string }> = ({ x, y, n, at, rot, reveal, k, caption }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: back });
  const flip = reveal !== undefined ? interpolate(f, [reveal, reveal + 10], [0, 180], { ...clamp, easing: ease }) : 0;
  const wob = Math.sin((f + n * 13) / 9) * 2;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300, height: 400, translate: "-50% -50%", rotate: `${rot + wob}deg`, opacity: p, scale: String(0.6 + 0.4 * p), perspective: 1400 }}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${flip}deg)` }}>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", background: "#2A3A2E", border: "10px solid #EDE6D6", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", boxShadow: "0 20px 40px rgba(0,0,0,0.6)" }}>
          <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 200, color: GOLD, lineHeight: 1 }}>?</div>
          <div style={{ fontFamily: typewriter, fontWeight: 800, fontSize: 48, color: "#EDE6D6" }}>{n}</div>
        </div>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)", background: "#EDE6D6", padding: 12, paddingBottom: 70, boxSizing: "border-box", borderRadius: 6, boxShadow: "0 20px 40px rgba(0,0,0,0.6)" }}>
          {k ? <Img src={staticFile(img(k))} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 30, color: INK }}>{caption}</div>
        </div>
      </div>
    </div>
  );
};
const Promesa: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #14110D 0%, #23302A 100%)" }}>
    <Titulo text="AL FINAL" top={250} size={120} at={0} color={GOLD} />
    <Maquina lines={["3 lugares de esta guerra", "que hoy puedes visitar"]} top={400} size={58} align="center" at={4} />
    <Carta x={260} y={1000} n={1} at={4} rot={-7} />
    <Carta x={540} y={960} n={2} at={9} rot={2} />
    <Carta x={820} y={1000} n={3} at={14} rot={7} />
  </AbsoluteFill>
);

// ---------- 3 · Hitler ----------
const QuienEra: React.FC = () => (
  <AbsoluteFill style={{ background: "#12100C" }}>
    <div style={{ position: "absolute", left: 150, top: 560, width: 780, height: 640, background: "#C8B48A", rotate: "-3deg", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
      <div style={{ position: "absolute", left: -2, top: -60, width: 300, height: 70, background: "#C8B48A", borderRadius: "14px 14px 0 0" }} />
      <div style={{ margin: "70px 60px 0", fontFamily: typewriter, fontWeight: 800, fontSize: 60, color: INK }}>EXPEDIENTE</div>
      <div style={{ margin: "20px 60px 0", fontFamily: typewriter, fontWeight: 700, fontSize: 46, color: "#3E3424" }}>Adolf Hitler</div>
      <div style={{ margin: "10px 60px 0", fontFamily: typewriter, fontWeight: 700, fontSize: 36, color: "#3E3424" }}>1889 – 1945</div>
      <div style={{ position: "absolute", left: 360, top: 250, width: 360, height: 340, background: "#FFF", padding: 10, rotate: "4deg", boxShadow: "0 10px 20px rgba(0,0,0,0.4)" }}>
        <Img src={staticFile(img("hitler-cara"))} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", filter: "grayscale(1)" }} />
      </div>
    </div>
    <CreditText text={CREDITS["hitler-cara"]} />
    <Titulo text="¿QUIÉN ERA?" top={300} size={120} at={0} color={GOLD} />
    <Grain />
  </AbsoluteFill>
);
const Nacio: React.FC = () => (
  <Mapa from={EUROPA} to={{ lon: 13, lat: 48.6, scale: 2400 }} dur={40} puntos={[{ ll: PLACE.braunau, at: 18 }]} labels={[{ t: "Braunau am Inn\nAustria, 1889", ll: [13.04, 47.75], at: 22, size: 50 }]}>
    <Titulo text="NACIÓ EN AUSTRIA" top={230} size={92} at={0} />
  </Mapa>
);
const Soldado: React.FC = () => (
  <Ancha k="hitler-ww1" top={520}>
    <Maquina lines={["Soldado en la Primera Guerra", "con su unidad, 1914-1918"]} top={290} size={56} />
  </Ancha>
);
const Poder: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#14110D" }}>
      <Calendario mes="ENERO" dia="30" anio="1933" at={0} rot={2} sub="llega al poder en Alemania" />
      <Sello text="DICTADURA" x={540} y={400} at={28} rot={-9} size={80} />
    </AbsoluteFill>
  );
};
const Persiguio: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ["judíos", "opositores", "periodistas libres"];
  return (
    <AbsoluteFill style={{ background: "#0F0D0A" }}>
      <Maquina lines={["persiguió a"]} top={420} size={70} align="center" />
      {rows.map((r, i) => {
        const p = interpolate(f, [8 + i * 8, 18 + i * 8], [0, 1], { ...clamp, easing: ease });
        return (
          <div key={r} style={{ position: "absolute", left: 140, right: 140, top: 640 + i * 170, padding: "26px 0", background: "#EDE6D6", textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 70, color: INK, opacity: p, translate: `${(1 - p) * -200}px 0` }}>
            {r}
          </div>
        );
      })}
      <Grain />
    </AbsoluteFill>
  );
};
const Expansion: React.FC = () => (
  <Mapa
    from={{ lon: 15, lat: 50, scale: 2000 }}
    paint={{ Germany: { color: AXIS, at: 0 }, Czechoslovakia: { color: OCC, at: 24 } }}
    flechas={[{ from: PLACE.berlin, to: PLACE.praga, at: 14, dur: 16 }]}
    labels={[
      { t: "AUSTRIA\n1938", ll: [14.5, 47.4], at: 6, size: 40, color: "#FFE2B0" },
      { t: "CHECOSLOVAQUIA\n1939", ll: [18.2, 49.2], at: 28, size: 38, color: "#FFE2B0" },
    ]}
  >
    <Titulo text="TERRITORIO A LA FUERZA" top={230} size={66} at={0} />
  </Mapa>
);

// ---------- 4 · Los bandos ----------
const Eje: React.FC = () => {
  const al = wordAt(3, "El", "Alemania");
  const it = wordAt(3, "El", "Italia");
  const ja = wordAt(3, "El", "Japón");
  return (
    <Mapa from={EUROPA} to={MUNDO} dur={Math.max(30, ja)} paint={{ Germany: { color: AXIS, at: al }, Italy: { color: AXIS, at: it }, "Empire of Japan": { color: AXIS, at: ja } }}>
      <Titulo text="EL EJE" top={230} size={130} at={0} color="#F4A493" />
    </Mapa>
  );
};
const Aliados: React.FC = () => {
  const ru = wordAt(3, "Aliados", "Reino");
  const fr = wordAt(3, "Aliados", "Francia");
  const us = wordAt(3, "Aliados", "Unión");
  const ee = wordAt(3, "Aliados", "Estados");
  return (
    <Mapa from={MUNDO} paint={{ Germany: { color: AXIS, at: -20 }, Italy: { color: AXIS, at: -20 }, "Empire of Japan": { color: AXIS, at: -20 }, "United Kingdom": { color: ALLY, at: ru }, France: { color: ALLY, at: fr }, USSR: { color: ALLY, at: us }, "United States": { color: ALLY, at: ee } }}
      labels={[
        { t: "EJE", ll: [20, 46], at: 0, size: 44, color: "#FFD3C9" },
        { t: "ALIADOS", ll: [-100, 40], at: ee, size: 44, color: "#CFE2FA" },
      ]}
    >
      <Titulo text="LOS ALIADOS" top={230} size={110} at={0} color="#9CC3F0" />
    </Mapa>
  );
};

// ---------- 5 · Polonia y Francia ----------
const Sep1939: React.FC = () => <Calendario mes="SEPTIEMBRE" dia="1" anio="1939" sub="empieza la guerra" />;
const Polonia: React.FC = () => (
  <Ancha k="polonia-1939" top={520}>
    <Maquina lines={["Frontera con Polonia", "1 de septiembre de 1939"]} top={290} size={58} />
  </Ancha>
);
const Declaran: React.FC = () => (
  <Mapa
    from={EUROPA}
    paint={{ ...EJE_BASE, Poland: { color: OCC, at: 6 }, France: { color: ALLY, at: 16 } }}
    flechas={[{ from: PLACE.berlin, to: PLACE.varsovia, at: 0, dur: 16 }]}
    puntos={[{ ll: PLACE.varsovia, at: 14, kind: "batalla" }]}
  >
    <Sello text="DECLARAN LA GUERRA" x={540} y={330} at={22} rot={-6} size={58} color="#9CC3F0" />
  </Mapa>
);
const Caen: React.FC = () => {
  const di = wordAt(4, "En", "Dinamarca");
  const no = wordAt(4, "En", "Noruega");
  const ho = wordAt(4, "En", "Holanda");
  const be = wordAt(4, "En", "Bélgica");
  return (
    <Mapa
      from={EUROPA}
      to={{ lon: 9, lat: 54, scale: 1150 }}
      dur={90}
      paint={{ ...EJE_BASE, Poland: { color: OCC, at: -20 }, France: { color: ALLY, at: -20 }, Denmark: { color: OCC, at: di }, Norway: { color: OCC, at: no }, Netherlands: { color: OCC, at: ho }, Belgium: { color: OCC, at: be }, Luxembourg: { color: OCC, at: be } }}
      flechas={[
        { from: PLACE.berlin, to: PLACE.copenhague, at: di - 6, dur: 12 },
        { from: PLACE.copenhague, to: PLACE.oslo, at: no - 6, dur: 12 },
        { from: [7.5, 51.5], to: PLACE.amsterdam, at: ho - 6, dur: 12 },
        { from: [7.5, 50.6], to: PLACE.bruselas, at: be - 6, dur: 12 },
      ]}
    >
      <Titulo text="CAEN UNO A UNO" top={230} size={100} at={0} />
    </Mapa>
  );
};
const CaeFrancia: React.FC = () => (
  <Mapa
    from={{ lon: 4, lat: 48, scale: 2300 }}
    paint={{ ...OCUPADA_1940, France: { color: OCC, at: 14 } }}
    flechas={[
      { from: [6.5, 50.3], to: PLACE.paris, at: 0, dur: 18 },
      { from: [7.5, 49.2], to: [4.8, 46.2], at: 4, dur: 18 },
    ]}
    puntos={[{ ll: PLACE.paris, at: 16, kind: "batalla" }]}
  >
    <Sello text="JUNIO 1940" x={540} y={330} at={20} rot={-6} size={70} color="#FFE2B0" />
  </Mapa>
);

// ---------- 6 · Inglaterra y la URSS ----------
const CasiSolo: React.FC = () => (
  <Mapa from={{ lon: 5, lat: 52, scale: 1300 }} paint={OCUPADA_1940} labels={[{ t: "REINO UNIDO", ll: [-3, 54.5], at: 6, size: 42, color: "#CFE2FA" }]}>
    <Titulo text="CASI SOLO" top={230} size={130} at={4} color="#9CC3F0" />
  </Mapa>
);
const Blitz: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Archivo k="blitz" s0={1.15} s1={1.3} pos="50% 50%">
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2].map((i) => {
          const x = interpolate(f, [i * 8, i * 8 + 60], [-200, 1300], clamp);
          return (
            <g key={i} transform={`translate(${x},${330 + i * 90}) scale(1.3)`} opacity={0.85}>
              <path d="M -40 0 L 40 0 L 50 -6 L 40 4 L -40 4 Z M -6 -2 L 10 -40 L 18 -40 L 12 -2 Z M -6 2 L 10 40 L 18 40 L 12 2 Z" fill="#0B0B0B" />
            </g>
          );
        })}
      </svg>
      <Maquina lines={["Londres bajo las bombas", "la catedral de San Pablo, 1940"]} top={1180} size={56} />
    </Archivo>
  );
};
const Pacto: React.FC = () => {
  const f = useCurrentFrame();
  const tear = interpolate(f, [16, 30], [0, 1], { ...clamp, easing: ease });
  const half = (side: -1 | 1) => (
    <div style={{ position: "absolute", left: side < 0 ? 140 : 540, top: 520, width: 400, height: 760, overflow: "hidden", translate: `${side * tear * 90}px ${tear * 40}px`, rotate: `${side * tear * 8}deg` }}>
      <div style={{ position: "absolute", left: side < 0 ? 0 : -400, top: 0, width: 800, height: 760, background: "#EDE6D6", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ margin: "70px 50px 0", fontFamily: typewriter, fontWeight: 800, fontSize: 52, color: INK, textAlign: "center" }}>PACTO DE NO AGRESIÓN</div>
        <div style={{ margin: "30px 50px 0", fontFamily: typewriter, fontWeight: 700, fontSize: 40, color: "#4E4434", textAlign: "center" }}>Alemania · Unión Soviética · 1939</div>
        {Array.from({ length: 7 }, (_, k) => (
          <div key={k} style={{ margin: "36px 60px 0", height: 14, background: "#B9B2A2", width: `${55 + random(`pp${k}`) * 35}%` }} />
        ))}
        <div style={{ position: "absolute", left: 80, bottom: 70, fontFamily: serif, fontStyle: "italic", fontSize: 44, color: "#2B3D66" }}>Hitler</div>
        <div style={{ position: "absolute", right: 80, bottom: 70, fontFamily: serif, fontStyle: "italic", fontSize: 44, color: "#2B3D66" }}>Stalin</div>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "#14110D" }}>
      {half(-1)}
      {half(1)}
      <Titulo text="ROMPE EL PACTO" top={260} size={100} at={18} color={GOLD} />
    </AbsoluteFill>
  );
};
const Barbarroja: React.FC = () => (
  <Mapa
    from={{ lon: 30, lat: 53, scale: 850 }}
    paint={{ ...OCUPADA_1940, USSR: { color: ALLY, at: -20 } }}
    flechas={[
      { from: [22, 54.5], to: PLACE.leningrado, at: 4, dur: 26, bend: 0.1 },
      { from: [24, 52.5], to: PLACE.moscu, at: 10, dur: 26, bend: 0.08 },
      { from: [24, 50], to: PLACE.stalingrado, at: 16, dur: 30, bend: -0.1 },
    ]}
    labels={[{ t: "UNIÓN SOVIÉTICA", ll: [40, 58.5], at: 0, size: 44, color: "#CFE2FA" }]}
  >
    <Maquina lines={["Junio de 1941", "Alemania ataca al este"]} top={230} size={64} align="center" />
  </Mapa>
);

// ---------- 7 · Pacífico ----------
const AvanzaJapon: React.FC = () => (
  <Mapa
    from={ASIA}
    paint={{ "Empire of Japan": { color: AXIS, at: -20 }, "United States": { color: ALLY, at: -20 } }}
    flechas={[
      { from: [126, 38], to: [116, 34], at: 4, dur: 18 },
      { from: [121, 25], to: [106, 15], at: 10, dur: 18 },
      { from: [125, 26], to: [122, 13], at: 16, dur: 18 },
      { from: [118, 18], to: [110, 2], at: 22, dur: 18 },
    ]}
    labels={[{ t: "JAPÓN", ll: [138, 39.5], at: 0, size: 44, color: "#FFD3C9" }, { t: "ASIA", ll: [104, 32], at: 6, size: 48 }]}
  >
    <Titulo text="JAPÓN AVANZA" top={230} size={110} at={0} color="#F4A493" />
  </Mapa>
);
const Dic1941: React.FC = () => <Calendario mes="DICIEMBRE" dia="7" anio="1941" rot={2} sub="Hawái, de mañana" />;
const PearlHarbor: React.FC = () => (
  <Archivo k="pearl" s0={1.1} s1={1.25} pos="50% 50%">
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 32%)" }} />
    <Maquina lines={["Pearl Harbor, Hawái", "7 de diciembre de 1941"]} top={230} size={60} />
  </Archivo>
);
const EntraEEUU: React.FC = () => (
  <Mapa
    from={{ lon: -150, lat: 30, scale: 330 }}
    to={{ lon: -110, lat: 35, scale: 380 }}
    dur={60}
    paint={{ "United States": { color: ALLY, at: 4 }, "Empire of Japan": { color: AXIS, at: -20 } }}
    flechas={[{ from: [140, 33], to: PLACE.pearl, at: -10, dur: 8, bend: -0.1 }]}
    puntos={[{ ll: PLACE.pearl, at: 0, kind: "batalla" }]}
  >
    <Titulo text="ESTADOS UNIDOS" top={230} size={100} at={6} color="#9CC3F0" />
    <Titulo text="ENTRA A LA GUERRA" top={340} size={84} at={10} />
  </Mapa>
);

// ---------- 8 · El giro ----------
const Giro: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [8, 26], [0, 180], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#14110D" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(540,900) rotate(${r})`}>
          <circle r={250} fill="none" stroke="#EDE6D6" strokeWidth={14} />
          <polygon points="0,-220 30,0 -30,0" fill={AXIS} />
          <polygon points="0,220 30,0 -30,0" fill={ALLY} />
          <circle r={24} fill={GOLD} />
        </g>
      </svg>
      <Titulo text="1942" top={290} size={170} at={0} color={GOLD} />
      <Maquina lines={["la guerra cambia de rumbo"]} top={1240} size={56} align="center" at={6} />
      <Grain />
    </AbsoluteFill>
  );
};
const Batalla: React.FC<{ view: View; ll: LL; name: string; paint: Paint; flecha?: Flecha }> = ({ view, ll, name, paint, flecha }) => (
  <Mapa from={{ ...view, scale: view.scale * 0.7 }} to={view} dur={30} paint={paint} puntos={[{ ll, at: 10, kind: "batalla" }]} flechas={flecha ? [flecha] : []}>
    <Titulo text={name} top={230} size={110} at={4} />
    <Sello text="EL EJE PIERDE" x={540} y={1260} at={18} rot={-7} size={58} color="#9CC3F0" />
  </Mapa>
);
const Midway: React.FC = () => <Batalla view={{ lon: 170, lat: 28, scale: 700 }} ll={PLACE.midway} name="MIDWAY" paint={{ "Empire of Japan": { color: AXIS, at: -20 } }} flecha={{ from: [150, 30], to: [-178.5, 28.5], at: 0, dur: 14, bend: 0.05 }} />;
const Alamein: React.FC = () => <Batalla view={{ lon: 24, lat: 33, scale: 1600 }} ll={PLACE.alamein} name="EL ALAMEIN" paint={{ Egypt: { color: ALLY, at: -20 }, Libya: { color: AXIS, at: -20 } }} flecha={{ from: [20, 31.5], to: [28.4, 30.9], at: 0, dur: 14, bend: 0.05 }} />;
const Stalingrado: React.FC = () => (
  <Mapa from={{ lon: 42, lat: 50, scale: 1400 }} paint={{ USSR: { color: ALLY, at: -20 } }} puntos={[{ ll: PLACE.stalingrado, at: 6, kind: "batalla" }]}
    flechas={[{ from: [36, 49], to: [43.6, 48.8], at: 0, dur: 14 }, { from: [46, 51.5], to: [44.6, 49.1], at: 16, dur: 12, color: ALLY }, { from: [46.5, 46.5], to: [44.6, 48.4], at: 18, dur: 12, color: ALLY }]}
  >
    <Titulo text="STALINGRADO" top={230} size={104} at={0} />
    <Sello text="ALEMANIA SE RINDE" x={540} y={1260} at={26} rot={-7} size={56} color="#9CC3F0" />
  </Mapa>
);

// ---------- 9 · Colombia ----------
const Dato: React.FC = () => (
  <AbsoluteFill style={{ background: "#14110D" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 700, height: 300, display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 2, background: "#F3C623" }} />
      <div style={{ flex: 1, background: "#1F4BA5" }} />
      <div style={{ flex: 1, background: "#C8202F" }} />
    </div>
    <Titulo text="¿Y COLOMBIA?" top={360} size={120} at={0} color={GOLD} />
    <Maquina lines={["un dato antes de los 3 lugares"]} top={1100} size={48} align="center" at={6} />
    <div style={{ position: "absolute", right: 60, top: 1280, display: "flex", gap: 14, opacity: 0.85 }}>
      {[1, 2, 3].map((n) => (
        <div key={n} style={{ width: 90, height: 120, background: "#2A3A2E", border: "5px solid #EDE6D6", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: serif, fontWeight: 800, fontSize: 60, color: GOLD }}>?</div>
      ))}
    </div>
  </AbsoluteFill>
);
// Goletas en el Caribe que se hunden (íconos, nada gráfico).
const Goletas: React.FC = () => (
  <Mapa from={CARIBE} paint={{ Colombia: { color: "#E7B923", at: 0 } }} labels={[{ t: "COLOMBIA", ll: [-73.5, 5.5], at: 2, size: 50 }, { t: "MAR CARIBE", ll: [-76, 14.5], at: 2, size: 40, color: "#CFE2FA" }]}>
    <GoletasSvg />
    <Maquina lines={["1942 – 1943", "hunden goletas colombianas"]} top={230} size={56} align="center" />
  </Mapa>
);
const GoletasSvg: React.FC = () => {
  const f = useCurrentFrame();
  const proj = geoMercator().rotate([-CARIBE.lon, 0]).center([0, CARIBE.lat]).scale(CARIBE.scale).translate([540, 900]);
  const boats: LL[] = [[-79, 13.2], [-74.5, 14.2], [-77.5, 11.8]];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {boats.map((b, i) => {
        const xy = proj(b)!;
        const at = 10 + i * 10;
        const sink = interpolate(f, [at, at + 20], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
        return (
          <g key={i} transform={`translate(${xy[0]},${xy[1] + sink * 30}) rotate(${sink * 25})`} opacity={1 - sink * 0.85}>
            <path d="M -50 0 L 50 0 L 36 22 L -36 22 Z" fill="#6B4A2E" stroke="#000" strokeWidth={3} />
            <line x1={0} y1={0} x2={0} y2={-70} stroke="#3B2A1A" strokeWidth={5} />
            <path d="M 4 -66 L 40 -8 L 4 -8 Z" fill="#EDE6D6" stroke="#000" strokeWidth={2} />
          </g>
        );
      })}
    </svg>
  );
};
const Beligerancia: React.FC = () => (
  <AbsoluteFill style={{ background: "#14110D" }}>
    <div style={{ position: "absolute", left: 120, top: 470, width: 840, height: 760, background: "#EDE6D6", rotate: "1.5deg", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", padding: 50, boxSizing: "border-box" }}>
      <div style={{ fontFamily: typewriter, fontWeight: 800, fontSize: 42, color: "#4E4434", borderBottom: "4px solid #4E4434", paddingBottom: 14 }}>REPÚBLICA DE COLOMBIA, 1943</div>
    </div>
    <Maquina lines={["Estado de beligerancia", "contra Alemania"]} top={660} size={66} color={INK} at={4} x={180} shadow={false} />
    <Sello text="COLOMBIA ENTRA" x={540} y={1110} at={30} rot={-8} size={62} />
  </AbsoluteFill>
);

// ---------- 10 · Normandía ----------
const Jun1944: React.FC = () => <Calendario mes="JUNIO" dia="6" anio="1944" sub="el Día D" />;
const Desembarco: React.FC = () => (
  <Archivo k="jaws" s0={1.0} s1={1.12} pos="50% 50%" tinte={0.5}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 30%)" }} />
    <Maquina lines={["Playa de Omaha, Normandía", "6 de junio de 1944"]} top={230} size={58} />
  </Archivo>
);
const DosFrentes: React.FC = () => (
  <Mapa
    from={{ lon: 18, lat: 51, scale: 900 }}
    paint={{ ...OCUPADA_1940, USSR: { color: ALLY, at: -20 } }}
    flechas={[
      { from: [-1.5, 50.5], to: [8, 50.5], at: 2, dur: 26, color: ALLY },
      { from: [32, 51], to: [17, 52], at: 8, dur: 26, color: ALLY, bend: -0.1 },
    ]}
    puntos={[{ ll: PLACE.normandia, at: 0, kind: "batalla" }]}
    labels={[{ t: "ALEMANIA", ll: [11, 51], at: 20, size: 44 }]}
  >
    <Titulo text="ENTRE 2 FRENTES" top={230} size={100} at={6} color={GOLD} />
  </Mapa>
);

// ---------- 11 · El final ----------
const Berlin45: React.FC = () => (
  <Mapa
    from={{ lon: 15, lat: 52, scale: 2400 }}
    paint={{ Germany: { color: AXIS, at: -20 }, Poland: { color: OCC, at: -20 } }}
    flechas={[
      { from: [21, 52.6], to: [13.9, 52.55], at: 0, dur: 18, color: ALLY },
      { from: [19.5, 50.8], to: [13.7, 52.2], at: 6, dur: 18, color: ALLY },
    ]}
    puntos={[{ ll: PLACE.berlin, at: 16, kind: "batalla" }]}
    labels={[{ t: "BERLÍN", ll: [13.4, 53.05], at: 14, size: 52 }]}
  >
    <Maquina lines={["Abril de 1945", "los soviéticos llegan a Berlín"]} top={230} size={60} align="center" />
  </Mapa>
);
const FinHitler: React.FC = () => (
  <Ancha k="ruinas-1945" top={540}>
    <Maquina lines={["30 de abril de 1945", "Hitler se quita la vida en su búnker"]} top={290} size={58} />
  </Ancha>
);
const Rinde: React.FC = () => (
  <Archivo k="vday" s0={1.1} s1={1.22}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 32%)" }} />
    <Maquina lines={["8 de mayo de 1945", "Alemania se rinde"]} top={230} size={64} />
    <Sello text="FIN EN EUROPA" x={540} y={1200} at={12} rot={-7} size={66} color={GOLD} />
  </Archivo>
);
const Bombas: React.FC = () => (
  <Ancha k="bombas" top={520} h={760} pos="50% 40%">
    <Maquina lines={["Hiroshima y Nagasaki", "agosto de 1945"]} top={280} size={60} />
  </Ancha>
);
const Firma: React.FC = () => (
  <Ancha k="missouri" top={520}>
    <Maquina lines={["2 de septiembre de 1945", "Japón firma la rendición"]} top={290} size={60} />
    <Sello text="FIN DE LA GUERRA" x={540} y={1400} at={10} rot={-6} size={64} color={GOLD} />
  </Ancha>
);

// ---------- 12 · El costo (sobrio) ----------
const Cifra: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.round(interpolate(f, [0, 30], [0, 70], { ...clamp, easing: ease }));
  const b = Math.round(interpolate(f, [8, 38], [0, 85], { ...clamp, easing: ease }));
  return (
    <AbsoluteFill style={{ background: "#0C0A08" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 300 }, (_, i) => {
          const on = i / 300 < interpolate(f, [0, 38], [0, 1], clamp);
          return <circle key={i} cx={110 + (i % 20) * 45} cy={1060 + Math.floor(i / 20) * 30} r={9} fill={on ? "#BFB6A3" : "#2A2620"} />;
        })}
      </svg>
      <Titulo text={`${a} a ${b}`} top={560} size={170} at={0} color="#EDE6D6" />
      <Maquina lines={["millones de muertos"]} top={760} size={64} align="center" at={4} />
    </AbsoluteFill>
  );
};
const Holocausto: React.FC = () => {
  const f = useCurrentFrame();
  const flick = 1 + Math.sin(f / 2.3) * 0.05 + Math.sin(f / 5.1) * 0.04;
  return (
    <AbsoluteFill style={{ background: "#0A0908" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={1040} r={220 * flick} fill="rgba(255,190,90,0.08)" />
        <rect x={500} y={1060} width={80} height={260} rx={10} fill="#EDE6D6" />
        <ellipse cx={540} cy={1020 - 10 * flick} rx={22} ry={48 * flick} fill="#FFC864" />
        <ellipse cx={540} cy={1032} rx={10} ry={24} fill="#FFF3C8" />
      </svg>
      <Titulo text="6 millones" top={480} size={140} at={0} color="#EDE6D6" />
      <Maquina lines={["de judíos asesinados", "en el Holocausto"]} top={650} size={58} align="center" at={4} />
    </AbsoluteFill>
  );
};

// ---------- 13 · Los 3 lugares (lo prometido) ----------
const Lugares: React.FC = () => {
  const l2 = wordAt(12, "Y", "memorial");
  const l3 = wordAt(12, "Y", "Berlín");
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #14110D 0%, #23302A 100%)" }}>
      <Titulo text="LOS 3 LUGARES" top={220} size={110} at={0} color={GOLD} />
      <Carta x={540} y={640} n={1} at={-20} rot={-3} reveal={wordAt(12, "Y", "playas") - 4} k="normandia-hoy" caption="Normandía, Francia" />
      <Carta x={300} y={1150} n={2} at={-20} rot={-5} reveal={l2 - 4} k="arizona-hoy" caption="Pearl Harbor, Hawái" />
      <Carta x={780} y={1150} n={3} at={-20} rot={5} reveal={l3 - 4} k="memorial-berlin" caption="Memorial, Berlín" />
      <CreditText text="Myrabella (CC BY-SA 3.0) · Marina de EE. UU. (dominio público) · Dietmar Rabich (CC BY-SA 4.0) · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const Lista: React.FC = () => (
  <AbsoluteFill style={{ background: "#EDE6D6" }}>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, fontFamily: serif, fontWeight: 800, fontSize: 84, color: INK, lineHeight: 1.05 }}>3 lugares de la Segunda Guerra para visitar</div>
    {[
      ["1", "Playas del desembarco", "Normandía, Francia"],
      ["2", "Memorial del USS Arizona", "Pearl Harbor, Hawái"],
      ["3", "Memorial a los Judíos Asesinados de Europa", "Berlín, Alemania"],
    ].map(([n, a, b], i) => (
      <div key={n} style={{ position: "absolute", left: 80, right: 80, top: 640 + i * 230, display: "flex", gap: 30, alignItems: "flex-start" }}>
        <div style={{ width: 110, height: 110, flex: "none", borderRadius: 55, background: ZEN.greenDark, color: ZEN.lime, fontFamily: serif, fontWeight: 800, fontSize: 70, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
        <div>
          <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 50, color: INK, lineHeight: 1.1 }}>{a}</div>
          <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 40, color: "#5A4E3E" }}>{b}</div>
        </div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 80, right: 80, top: 1330, fontFamily: typewriter, fontWeight: 700, fontSize: 40, color: "#5A4E3E" }}>Toma captura 📸</div>
  </AbsoluteFill>
);

// ---------- 14 · Cierre ----------
const CualPrimero: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.greenDark} 0%, #0B1F14 100%)` }}>
    <Titulo text="¿CUÁL VISITARÍAS" top={560} size={96} at={0} />
    <Titulo text="PRIMERO?" top={680} size={130} at={5} color={ZEN.lime} />
    <Maquina lines={["Te leo en los comentarios"]} top={880} size={52} align="center" at={10} />
  </AbsoluteFill>
);
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
    <div style={{ position: "absolute", left: 60, right: 60, top: 1230, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 54, color: "#FFFFFF", lineHeight: 1.15 }}>Tu viaje por la historia, a tu medida</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1380, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 40, color: ZEN.lime }}>¡Síguenos para la próxima historia!</div>
  </AbsoluteFill>
);

// Marca de agua: logo oficial de Zen (sin alterar), arriba a la derecha.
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

const L12 = cutsAt(12, []); // un solo plano para la voz de los lugares
const LISTA_S = 3; // segundos extra para la captura de la lista
const CW = cutsAt(13, ["Y"]);
const LAST_S = (Math.ceil(((voice.seconds[13] as number) / RATE) * 30) + 6 + 90) / 30;

export const ZenSegundaGuerra = makeSerieVideo({
  voice,
  voiceFolder: DIR,
  rate: RATE,
  listOf: 1,
  giftStep: 12,
  music: "music/mystery.mp3",
  Badge: () => null,
  cycle: ["cut", "zoom", "slide", "flash", "whip", "iris", "wipe", "page", "cut", "zoom", "push"],
  brand: { Bug, highlight: GOLD, captionBox: "rgba(14,11,8,0.82)", base: "#0E0C09" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Hook, Portada], ["Esta"]) },
    { name: "Bucle", shots: shotsOf(1, [Promesa], []) },
    { name: "Hitler", shots: shotsOf(2, [QuienEra, Nacio, Soldado, Poder, Persiguio, Expansion], ["Nació", "fue", "1933", "persiguió", "quiso"]) },
    { name: "Bandos", shots: shotsOf(3, [Eje, Aliados], ["Aliados"]) },
    { name: "Polonia y Francia", shots: shotsOf(4, [Sep1939, Polonia, Declaran, Caen, CaeFrancia], ["Alemania", "y", "En", "y"]) },
    { name: "Inglaterra y la URSS", shots: shotsOf(5, [CasiSolo, Blitz, Pacto, Barbarroja], ["aguantó", "Entonces", "atacó"]) },
    { name: "Pacífico", shots: shotsOf(6, [AvanzaJapon, Dic1941, PearlHarbor, EntraEEUU], ["el", "atacó", "Ese"]) },
    { name: "El giro", shots: shotsOf(7, [Giro, Midway, Alamein, Stalingrado], ["Japón", "Alemania", "y"]) },
    { name: "Colombia", shots: shotsOf(8, [Dato, Goletas, Beligerancia], ["En", "país"]) },
    { name: "Normandía", shots: shotsOf(9, [Jun1944, Desembarco, DosFrentes], ["desembarcaron", "Alemania"]) },
    { name: "El final", shots: shotsOf(10, [Berlin45, FinHitler, Rinde, Bombas, Firma], ["Hitler", "Alemania", "Japón", "firmó"]) },
    { name: "El costo", shots: shotsOf(11, [Cifra, Holocausto], ["ellas"]) },
    {
      name: "Los tres lugares",
      shots: [
        { C: Lugares, w: L12[0] / RATE },
        { C: Lista, w: LISTA_S },
      ],
    },
    {
      name: "Cierre",
      shots: [
        { C: CualPrimero, w: CW[0] / RATE },
        { C: Contacto, w: LAST_S - CW[0] / RATE },
      ],
    },
  ],
});

// ---------- Portada (cuadro 0): foto real llamativa + título ----------
export const MiniZenSegundaGuerra: React.FC = () => (
  <AbsoluteFill style={{ background: "#0E0C09" }}>
    <Img src={staticFile(img("jaws"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%", filter: "contrast(1.1)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,5,3,0.88) 0%, rgba(6,5,3,0.15) 42%, rgba(6,5,3,0.15) 70%, rgba(6,5,3,0.88) 100%)" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 220, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 118, lineHeight: 1.02, color: "#FFFFFF", ...outline(8) }}>
      La Segunda
      <br />
      Guerra Mundial
    </div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 500, textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 70, color: GOLD, textShadow: "0 3px 12px #000" }}>resumida, con mapas</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1520, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: "6px solid #FFFFFF" }}>
        <Logo size={120} />
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
