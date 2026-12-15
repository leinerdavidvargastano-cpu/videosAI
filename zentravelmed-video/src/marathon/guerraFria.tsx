// Zen Travel Medellín · «La Guerra Fría, resumida» (2026-12-15). Pedido del usuario.
// Gancho → bucle (al final, toda la Guerra Fría en una línea de tiempo para captura) → historia.
// STYLE D documental, en clave fría: fotos de archivo (Wikimedia Commons, crédito en pantalla) con tinte
// azul acero + mapa real de 1960 (historical-basemaps) donde los bloques se pintan con la voz
// (azul = EE. UU. y la OTAN, rojo = la URSS y el Pacto de Varsovia). Cifras verificadas en voz-zen-guerra-fria.json.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath, GeoProjection } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import voice from "../voiceover-zen-guerra-fria.json";
import mapa1960 from "./guerra-fria-mapas.json";
import { sans, serif } from "../fonts";
import { Logo } from "../components/Logo";
import { FotoBg } from "../estilos/fotos";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const RATE = 1.2;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const back = Easing.bezier(0.3, 1.5, 0.5, 1);
const INK = "#0C1218";
const LAND = "#9AA6B0";
const SEA = "#0E1823";
const USA = "#2F6DB5"; // EE. UU. y la OTAN
const URSS = "#C23A2B"; // la URSS y el Pacto de Varsovia
const ICE = "#BFE6F7";
const GOLD = "#F2C14E";
const DIR = "zen-guerra-fria";
const img = (k: string) => `${DIR}/${k}.jpg`;
const typewriter = "'Courier New', Courier, monospace";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });

// ---------- Créditos ----------
const CREDITS: Record<string, string> = {
  tanques: "Ejército de EE. UU., Checkpoint Charlie, Berlín, X-1961 · Dominio público · Wikimedia Commons",
  elbe: "Encuentro en el río Elba, 25-IV-1945 (Aagnverglaser) · CC BY 4.0 · Wikimedia Commons",
  churchill: "Gobierno británico · Dominio público · Wikimedia Commons",
  bomba: "Departamento de Energía de EE. UU., prueba Castle Bravo, 1954 · Dominio público · Wikimedia Commons",
  sputnik: "NASA (NSSDC), réplica del Sputnik 1 · Dominio público · Wikimedia Commons",
  gagarin: "Arto Jousi, 1961 · Dominio público · Wikimedia Commons",
  luna: "Neil Armstrong (NASA), 20-VII-1969 · Dominio público · Wikimedia Commons",
  batallon: "Batallón Colombia en Corea · CC0 · Wikimedia Commons",
  batallon2: "Gilberto Díaz Velasco, Batallón Colombia en Corea · Dominio público · Wikimedia Commons",
  cuba: "Avión espía U-2, San Cristóbal (Cuba), 14-X-1962 · Dominio público · Wikimedia Commons",
  kennedy: "Departamento de Estado de EE. UU., Kennedy y Jruschov, Viena 1961 · Dominio público · Wikimedia Commons",
  b59: "Marina de EE. UU., submarino B-59, X-1962 · Dominio público · Wikimedia Commons",
  muro61: "Archivos Nacionales de EE. UU., muro de Berlín, 20-XI-1961 · Dominio público · Wikimedia Commons",
  muro89: "Raphaël Thiémard, Berlín, 1989 · CC BY-SA 2.0 · Wikimedia Commons",
  eastside: "Assassin3577, East Side Gallery, 2012 · CC BY-SA 3.0 · Wikimedia Commons",
  mapa: "Fronteras de 1960: historical-basemaps (A. Ourednik) · GPL-3.0 · trazos simplificados",
};
const CreditText: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>📷 {text}</div>
);
const Credit: React.FC<{ k: string }> = ({ k }) => <CreditText text={CREDITS[k] ?? "Wikimedia Commons"} />;

// ---------- Look documental frío ----------
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.1, mixBlendMode: "overlay" }}>
        <filter id="gf-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#gf-grain)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(3,8,14,0.6) 100%)" }} />
      {f % 43 < 3 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: 120 + random(`gfs${Math.floor(f / 43)}`) * 840, width: 2, background: "rgba(255,255,255,0.22)" }} /> : null}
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
  <AbsoluteFill style={{ background: `rgba(70,105,140,${0.22 * amount})`, mixBlendMode: "multiply", pointerEvents: "none" }} />
);
const Archivo: React.FC<{ k: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; pos?: string; tinte?: number; dark?: number; children?: React.ReactNode }> = ({ k, s0 = 1.05, s1 = 1.2, x0 = 0, x1 = 0, y0 = 0, y1 = 0, pos, tinte = 1, dark = 0, children }) => (
  <AbsoluteFill>
    <FotoBg src={img(k)} s0={s0} s1={s1} x0={x0} x1={x1} y0={y0} y1={y1} pos={pos} dur={110} dim={0.1} />
    <Tinte amount={tinte} />
    {dark ? <AbsoluteFill style={{ background: `rgba(0,0,0,${dark})` }} /> : null}
    {children}
    <Credit k={k} />
  </AbsoluteFill>
);
// Horizontal photo in a band, over a blurred copy of itself.
const Ancha: React.FC<{ k: string; top?: number; h?: number; children?: React.ReactNode; zoom?: [number, number]; pos?: string }> = ({ k, top = 520, h = 760, children, zoom = [1, 1.08], pos = "50% 50%" }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 110], zoom, { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: SEA }}>
      <Img src={staticFile(img(k))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.4)", scale: "1.2" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top, height: h, overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <Img src={staticFile(img(k))} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(z), filter: "contrast(1.05)" }} />
      </div>
      <Tinte amount={0.6} />
      {children}
      <Credit k={k} />
    </AbsoluteFill>
  );
};
const Maquina: React.FC<{ lines: string[]; at?: number; top?: number; size?: number; color?: string; align?: "left" | "center"; x?: number }> = ({ lines, at = 0, top = 260, size = 64, color = "#FFFFFF", align = "left", x = 70 }) => {
  const f = useCurrentFrame();
  let used = 0;
  return (
    <div style={{ position: "absolute", left: x, right: x, top, fontFamily: typewriter, fontWeight: 700, color, textAlign: align, textShadow: "0 3px 12px rgba(0,0,0,0.9)" }}>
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
const Sello: React.FC<{ text: string; x: number; y: number; at?: number; color?: string; rot?: number; size?: number }> = ({ text, x, y, at = 0, color = URSS, rot = -10, size = 64 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(2.2 - 1.2 * p), opacity: p * 0.95, border: `7px solid ${color}`, borderRadius: 14, padding: "8px 26px", fontFamily: typewriter, fontWeight: 800, fontSize: size, color, letterSpacing: 4, whiteSpace: "nowrap", background: "rgba(0,0,0,0.35)" }}>
      {text}
    </div>
  );
};
const Calendario: React.FC<{ mes: string; dia?: string; anio: string; at?: number; rot?: number; sub?: string; color?: string }> = ({ mes, dia, anio, at = 0, rot = -2, sub, color = URSS }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B131C 0%, #16232F 100%)" }}>
      <div style={{ position: "absolute", left: 190, top: 460, width: 700, height: dia ? 760 : 560, background: "#E6ECEF", rotate: `${rot}deg`, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", opacity: p, translate: `0 ${(1 - p) * 200}px` }}>
        <div style={{ height: 150, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 70, color: "#FFF", letterSpacing: 6 }}>{mes}</div>
        {dia ? <div style={{ textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 360, color: INK, lineHeight: 1.25 }}>{dia}</div> : null}
        <div style={{ textAlign: "center", fontFamily: dia ? typewriter : serif, fontWeight: 800, fontSize: dia ? 74 : 250, color: dia ? "#4A5866" : INK, lineHeight: dia ? 1 : 1.5 }}>{anio}</div>
      </div>
      {sub ? <Maquina lines={[sub]} top={dia ? 1300 : 1120} size={54} align="center" at={at + 8} /> : null}
      <Grain />
    </AbsoluteFill>
  );
};
// Big number that rolls (from → to).
const Contador: React.FC<{ from?: number; to: number; at?: number; dur?: number; top: number; size: number; color?: string }> = ({ from = 0, to, at = 0, dur = 24, top, size, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const v = Math.round(from + (to - from) * t).toLocaleString("es-CO").replace(/,/g, ".");
  const o = interpolate(f, [at - 4, at], [0, 1], clamp);
  return <div style={{ position: "absolute", left: 0, right: 0, top, opacity: o, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 18)) }}>{v}</div>;
};

// ---------- Mapa real de 1960 ----------
type Props = { n: string };
const M = mapa1960 as unknown as FeatureCollection<Geometry, Props>;
type View = { lon: number; lat: number; scale: number };
type LL = [number, number];
const MUNDO: View = { lon: 10, lat: 32, scale: 175 };
const EUROPA: View = { lon: 15, lat: 50, scale: 1000 };
const ATLANTICO: View = { lon: -35, lat: 52, scale: 330 };
type Paint = Record<string, { color: string; at: number }>;
type Flecha = { from: LL; to: LL; at: number; dur?: number; color?: string; bend?: number; stop?: number };
type Punto = { ll: LL; at: number; color?: string; size?: number };
const PLACE: Record<string, LL> = {
  washington: [-77.04, 38.9], moscu: [37.62, 55.75], berlin: [13.4, 52.52], bogota: [-74.07, 4.71], seul: [126.98, 37.57], habana: [-82.36, 23.13], keywest: [-81.78, 24.55], fulton: [-91.95, 38.85],
};
const NATO_1949 = ["United States", "Canada", "United Kingdom", "France", "Belgium", "Netherlands", "Luxembourg", "Norway", "Denmark", "Iceland", "Italy", "Portugal", "Greenland"];
const NATO_LATER = ["Greece", "Turkey", "West Germany"];
const VARSOVIA = ["USSR", "Poland", "East Germany", "Czechoslovakia", "Hungary", "Romania", "Bulgaria", "Albania"];
const ROJOS = ["China", "Mongolia", "Korea, Democratic People's Republic of", "Cuba"];
const paintAll = (names: string[], color: string, at: number, step = 0): Paint => Object.fromEntries(names.map((n, i) => [n, { color, at: at + i * step }]));
const BLOQUES = (at = -20): Paint => ({ ...paintAll([...NATO_1949, ...NATO_LATER], USA, at), ...paintAll([...VARSOVIA, ...ROJOS], URSS, at) });
// Iron curtain, roughly along the inner-German and Czech/Austrian borders (simplified).
const TELON: LL[] = [[10.9, 54.2], [10.8, 53.5], [11.3, 53.1], [10.6, 52.0], [10.2, 51.0], [11.9, 50.3], [12.6, 49.9], [13.8, 48.8], [15.0, 49.0], [16.9, 48.6], [16.5, 47.5], [16.0, 46.8], [13.7, 45.7]];

const Flechas: React.FC<{ proj: GeoProjection; items: Flecha[]; f: number }> = ({ proj, items, f }) => (
  <>
    {items.map((a, i) => {
      const A = proj(a.from);
      const B = proj(a.to);
      if (!A || !B) return null;
      const p = interpolate(f, [a.at, a.at + (a.dur ?? 20)], [0, a.stop ?? 1], { ...clamp, easing: ease });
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
      const col = a.color ?? GOLD;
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
const Mapa: React.FC<{
  from?: View;
  to?: View;
  dur?: number;
  paint?: Paint;
  labels?: { t: string; ll: LL; at: number; size?: number; color?: string }[];
  flechas?: Flecha[];
  puntos?: Punto[];
  telon?: [number, number];
  line?: { a: LL; b: LL; at: number };
  dark?: number;
  fade?: Record<string, number>; // country → frame where it goes grey again
  children?: React.ReactNode;
}> = ({ from = EUROPA, to, dur = 100, paint = {}, labels = [], flechas = [], puntos = [], telon, line, dark = 0, fade = {}, children }) => {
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
  const telonP = telon ? interpolate(f, telon, [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }) : 0;
  const tpts = TELON.map((ll) => proj(ll)).filter(Boolean) as [number, number][];
  const nT = Math.max(2, Math.ceil(tpts.length * telonP));
  return (
    <AbsoluteFill style={{ background: SEA }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} x2={1080} y1={160 * i} y2={160 * i} stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
        ))}
        {M.features.map((ft: Feature<Geometry, Props>, i) => {
          const d = gp(ft) ?? "";
          const pt = paint[ft.properties.n];
          let o = pt ? interpolate(f, [pt.at, pt.at + 10], [0, 1], clamp) : 0;
          const fd = fade[ft.properties.n];
          if (fd !== undefined) o *= interpolate(f, [fd, fd + 20], [1, 0], clamp);
          return (
            <g key={i}>
              <path d={d} fill={LAND} />
              {pt && o > 0 ? <path d={d} fill={pt.color} opacity={o} /> : null}
              <path d={d} fill="none" stroke="#2A3540" strokeWidth={1.4} />
            </g>
          );
        })}
        {dark > 0 ? <rect width={1080} height={1920} fill="#000" opacity={dark} /> : null}
        {telon && telonP > 0 ? (
          <>
            <polyline points={tpts.slice(0, nT).map((p) => p.join(",")).join(" ")} fill="none" stroke="#000" strokeOpacity={0.6} strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" />
            <polyline points={tpts.slice(0, nT).map((p) => p.join(",")).join(" ")} fill="none" stroke={ICE} strokeWidth={12} strokeDasharray="26 14" strokeLinejoin="round" strokeLinecap="round" />
          </>
        ) : null}
        {line && f >= line.at
          ? (() => {
              const A = proj(line.a);
              const B = proj(line.b);
              if (!A || !B) return null;
              const p = interpolate(f, [line.at, line.at + 12], [0, 1], clamp);
              return <line x1={A[0]} y1={A[1]} x2={A[0] + (B[0] - A[0]) * p} y2={A[1] + (B[1] - A[1]) * p} stroke={GOLD} strokeWidth={10} strokeDasharray="20 10" />;
            })()
          : null}
        <Flechas proj={proj} items={flechas} f={f} />
        {puntos.map((p, i) => {
          const xy = proj(p.ll);
          const q = interpolate(f, [p.at, p.at + 8], [0, 1], { ...clamp, easing: back });
          if (!xy || q <= 0) return null;
          const pulse = 1 + 0.25 * Math.sin((f - p.at) / 4);
          return (
            <g key={i} transform={`translate(${xy[0]},${xy[1]})`}>
              <circle r={(p.size ?? 30) * q * pulse} fill="rgba(242,193,78,0.25)" />
              <circle r={12 * q} fill={p.color ?? GOLD} stroke="#000" strokeWidth={4} />
            </g>
          );
        })}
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
      <Tinte amount={0.4} />
      {children}
      <Credit k="mapa" />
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
const shotsOf = (i: number, cs: React.FC[], marks: string[], extra = 0): SerieShot[] => {
  const w = cutsAt(i, marks);
  w[w.length - 1] += extra;
  return cs.map((C, k) => ({ C, w: w[k] }));
};
// Frame (inside the shot that starts at word `from`, the n-th match) where word `w` is said.
const wordAt = (i: number, from: string, w: string, nth = 1) => {
  const ws = WORDS[i];
  let a = -1;
  if (from) {
    let c = 0;
    a = ws.findIndex((x) => bare(x.w) === from.toLowerCase() && ++c === nth);
  }
  const b = ws.findIndex((x, k) => k > a && bare(x.w) === w.toLowerCase());
  if (b < 0) return 0;
  return Math.round(((ws[b].start - (a >= 0 ? ws[a].start : 0)) / RATE) * 30);
};

// =====================================================================
// 1 · Gancho
// =====================================================================
const HookTanques: React.FC = () => (
  <Archivo k="tanques" s0={1.15} s1={1.3} pos="50% 60%" dark={0.3}>
    <Titulo text="FRENTE A FRENTE…" top={250} size={92} at={0} />
    <Titulo text="Y NUNCA SE DISPARARON" top={480} size={70} at={wordAt(0, "", "nunca") - 6} color={ICE} />
    <Sello text="BERLÍN, 1961" x={540} y={1260} at={10} color={ICE} rot={-6} size={56} />
  </Archivo>
);
const PortadaKennedy: React.FC = () => (
  <Archivo k="kennedy" s0={1.1} s1={1.22} pos="50% 40%" dark={0.4}>
    <Titulo text="LA GUERRA" top={540} size={120} at={0} />
    <Titulo text="FRÍA" top={680} size={190} at={4} color={ICE} />
    <Maquina lines={["1947 – 1991, resumida"]} top={900} size={58} align="center" at={8} />
  </Archivo>
);

// 2 · Bucle: the timeline they take away (still hidden).
const Promesa: React.FC = () => {
  const f = useCurrentFrame();
  const years = ["1945", "?", "?", "?", "?", "?", "?", "1991"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B131C 0%, #1B2B38 100%)" }}>
      <Titulo text="AL FINAL" top={260} size={120} at={0} color={GOLD} />
      <Maquina lines={["toda la Guerra Fría", "en una línea de tiempo"]} top={410} size={58} align="center" at={4} />
      <div style={{ position: "absolute", left: 540, top: 650, width: 10, height: interpolate(f, [8, 40], [0, 820], { ...clamp, easing: ease }), translate: "-50% 0", background: ICE }} />
      {years.map((y, i) => {
        const at = 10 + i * 4;
        const q = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: back });
        const left = i % 2 === 0;
        return (
          <div key={i} style={{ position: "absolute", top: 650 + i * 110, left: left ? 140 : 580, width: 360, textAlign: left ? "right" : "left", opacity: q, scale: String(0.6 + 0.4 * q), fontFamily: serif, fontWeight: 800, fontSize: 64, color: y === "?" ? GOLD : "#FFFFFF", ...outline(4) }}>
            {y}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1560, textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 44, color: ICE, opacity: interpolate(f, [40, 50], [0, 1], clamp) }}>📸 para tomarle captura</div>
    </AbsoluteFill>
  );
};

// 3 · Dos ganadores
const Cal1945: React.FC = () => <Calendario mes="1945" anio="FIN" sub="termina la Segunda Guerra" color="#4A5866" />;
const Elba: React.FC = () => (
  <Ancha k="elbe" top={430} h={900} pos="50% 40%">
    <Titulo text="2 GANADORES" top={250} size={100} at={4} color={GOLD} />
    <Maquina lines={["que no se soportaban"]} top={1380} size={54} align="center" at={wordAt(2, "la", "no")} />
  </Ancha>
);
const LadoUSA: React.FC = () => (
  <Mapa from={MUNDO} to={{ lon: -60, lat: 35, scale: 260 }} dur={40} paint={{ "United States": { color: USA, at: 4 } }} puntos={[{ ll: PLACE.washington, at: 10 }]}>
    <Titulo text="ESTADOS UNIDOS" top={260} size={92} at={0} color="#8FB8F0" />
    <Titulo text="CAPITALISMO" top={1250} size={100} at={wordAt(2, "estados", "capitalismo") - 4} />
    <Maquina lines={["empresas privadas, libre mercado"]} top={1380} size={44} align="center" at={wordAt(2, "estados", "capitalismo") + 6} />
  </Mapa>
);
const LadoURSS: React.FC = () => (
  <Mapa from={{ lon: -60, lat: 35, scale: 260 }} to={{ lon: 80, lat: 50, scale: 260 }} dur={30} paint={{ "United States": { color: USA, at: -20 }, USSR: { color: URSS, at: 10 } }} puntos={[{ ll: PLACE.moscu, at: 16 }]}>
    <Titulo text="UNIÓN SOVIÉTICA" top={260} size={92} at={0} color="#F09A8F" />
    <Titulo text="COMUNISMO" top={1250} size={110} at={wordAt(2, "y", "comunismo") - 4} />
    <Maquina lines={["el Estado manda en todo"]} top={1380} size={44} align="center" at={wordAt(2, "y", "comunismo") + 6} />
  </Mapa>
);

// 4 · Telón de acero
const Fulton: React.FC = () => <Calendario mes="MARZO" dia="5" anio="1946" sub="Fulton, Misuri (EE. UU.)" color={USA} />;
const Churchill: React.FC = () => (
  <Archivo k="churchill" s0={1.05} s1={1.18} pos="50% 25%" dark={0.35}>
    <Maquina lines={["«…un telón de acero", "ha caído sobre", "el continente»"]} top={1080} size={66} align="center" at={wordAt(3, "winston", "telón") - 4} color="#FFFFFF" />
    <Maquina lines={["Winston Churchill"]} top={1350} size={44} align="center" at={wordAt(3, "winston", "europa")} color={ICE} />
  </Archivo>
);
const Telon: React.FC = () => {
  const este = wordAt(3, "el", "este");
  return (
    <Mapa
      from={EUROPA}
      paint={{ ...paintAll(["United Kingdom", "France", "Belgium", "Netherlands", "Luxembourg", "West Germany", "Italy", "Denmark", "Norway", "Portugal", "Greece", "Turkey", "Iceland"], USA, 4, 2), ...paintAll(VARSOVIA, URSS, este, 2) }}
      telon={[0, 24]}
      labels={[
        { t: "OESTE", ll: [2, 47], at: 8, size: 70, color: "#CFE0FA" },
        { t: "ESTE", ll: [26, 52], at: este, size: 70, color: "#FAD5CF" },
        { t: "TELÓN\nDE ACERO", ll: [8.4, 50.6], at: 18, size: 34, color: ICE },
      ]}
    />
  );
};

// 5 · Bloques
const Otan: React.FC = () => (
  <Mapa from={ATLANTICO} paint={paintAll(NATO_1949, USA, 4, 2)}>
    <Titulo text="1949: NACE LA OTAN" top={260} size={74} at={0} color="#8FB8F0" />
    <Maquina lines={["12 países se unen con EE. UU."]} top={1320} size={46} align="center" at={10} />
  </Mapa>
);
const Varsovia: React.FC = () => (
  <Mapa from={ATLANTICO} to={{ lon: 30, lat: 52, scale: 520 }} dur={26} paint={{ ...paintAll([...NATO_1949, ...NATO_LATER], USA, -20), ...paintAll(VARSOVIA, URSS, 16, 2) }}>
    <Titulo text="1955" top={240} size={110} at={0} color="#F09A8F" />
    <Titulo text="PACTO DE VARSOVIA" top={360} size={78} at={10} />
  </Mapa>
);
const Partido: React.FC = () => (
  <Mapa from={{ lon: 30, lat: 52, scale: 520 }} to={MUNDO} dur={20} paint={{ ...BLOQUES(), ...paintAll(ROJOS, URSS, 10, 3) }}>
    <Titulo text="EL MUNDO" top={250} size={100} at={6} />
    <Titulo text="PARTIDO EN 2" top={370} size={100} at={10} color={GOLD} />
  </Mapa>
);

// 6 · Por qué «fría»
const PorQueFria: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B131C 0%, #24384A 100%)" }}>
      {Array.from({ length: 40 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`sx${i}`) * 1080, top: ((random(`sy${i}`) * 1920 + f * (2 + random(`sv${i}`) * 3)) % 1920), width: 8, height: 8, borderRadius: 4, background: "rgba(220,240,255,0.7)" }} />
      ))}
      <Titulo text="¿Y POR QUÉ" top={700} size={110} at={0} />
      <Titulo text="«FRÍA»?" top={840} size={170} at={4} color={ICE} />
    </AbsoluteFill>
  );
};
const DeFrente: React.FC = () => (
  <Mapa
    from={{ lon: -150, lat: 50, scale: 230 }}
    paint={{ "United States": { color: USA, at: -20 }, USSR: { color: URSS, at: -20 } }}
    flechas={[
      { from: [-100, 45], to: [100, 60], at: 4, dur: 18, stop: 0.42, color: "#8FB8F0", bend: -0.12 },
      { from: [100, 60], to: [-100, 45], at: 8, dur: 18, stop: 0.42, color: "#F09A8F", bend: -0.12 },
    ]}
  >
    <Sello text="NUNCA DE FRENTE" x={540} y={1320} at={24} color={ICE} rot={-5} size={64} />
  </Mapa>
);
const LaBomba: React.FC = () => (
  <Archivo k="bomba" s0={1.05} s1={1.25} pos="50% 45%" tinte={0.5}>
    <Titulo text="1949" top={270} size={140} at={0} color={GOLD} />
    <Maquina lines={["los dos ya tienen", "la bomba atómica"]} top={430} size={62} align="center" at={6} />
  </Archivo>
);
const Desaparece: React.FC = () => (
  <Archivo k="bomba" s0={1.25} s1={1.45} pos="50% 40%" tinte={0.5} dark={0.45}>
    <Titulo text="EL QUE DISPARA" top={560} size={96} at={0} />
    <Titulo text="PRIMERO…" top={680} size={96} at={4} />
    <Titulo text="TAMBIÉN DESAPARECE" top={860} size={74} at={wordAt(5, "y", "también", 2) - 2} color={GOLD} />
  </Archivo>
);

// 7 · Bombas
const Setenta: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #170B0B 0%, #3A1410 100%)" }}>
    <Maquina lines={["en 1986, el mundo tenía"]} top={480} size={56} align="center" at={0} color="#F6D2C8" />
    <Contador to={70000} at={wordAt(6, "", "70000") - 6} top={680} size={200} color={GOLD} />
    <Maquina lines={["bombas nucleares"]} top={920} size={64} align="center" at={wordAt(6, "", "bombas")} />
    <Maquina lines={["(el récord de la historia)"]} top={1040} size={40} align="center" at={wordAt(6, "", "nucleares") + 6} color="#F6D2C8" />
  </AbsoluteFill>
);
const Doce: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B131C 0%, #16232F 100%)" }}>
    <Maquina lines={["hoy quedan unas"]} top={560} size={56} align="center" at={0} color={ICE} />
    <Contador from={70000} to={12000} at={2} dur={22} top={720} size={200} />
    <Maquina lines={["Fuente: FAS"]} top={1000} size={38} align="center" at={20} color="#7F93A3" />
  </AbsoluteFill>
);
// The figures above are spoken in words; WORDS keeps them as "70.000" → bare() → "70000".

// 8 · Espacio
const Marcador: React.FC<{ u: number; e: number; at?: number; top?: number }> = ({ u, e, at = 6, top = 1250 }) => {
  const f = useCurrentFrame();
  const q = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: back });
  return (
    <div style={{ position: "absolute", left: 540, top, translate: "-50% -50%", scale: String(q), display: "flex", whiteSpace: "nowrap", fontFamily: typewriter, fontWeight: 800, fontSize: 52, boxShadow: "0 16px 30px rgba(0,0,0,0.6)" }}>
      <div style={{ background: URSS, color: "#fff", padding: "10px 26px" }}>URSS {u}</div>
      <div style={{ background: USA, color: "#fff", padding: "10px 26px" }}>{e} EE. UU.</div>
    </div>
  );
};
const Cancha: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #1B2A44 0%, #04070D 70%)" }}>
      {Array.from({ length: 90 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: random(`ex${i}`) * 1080, top: random(`ey${i}`) * 1920, width: 4, height: 4, borderRadius: 2, background: "#fff", opacity: 0.3 + 0.7 * Math.abs(Math.sin(f / 9 + i)) }} />
      ))}
      <Titulo text="OTRA CANCHA:" top={700} size={100} at={0} />
      <Titulo text="EL ESPACIO" top={830} size={150} at={wordAt(7, "", "espacio") - 4} color={ICE} />
    </AbsoluteFill>
  );
};
const Sputnik: React.FC = () => (
  <Ancha k="sputnik" top={420} h={880} zoom={[1, 1.12]}>
    <Titulo text="SPUTNIK" top={250} size={110} at={wordAt(7, "los", "sputnik") - 6} color="#F09A8F" />
    <Maquina lines={["4 de octubre de 1957", "el primer satélite"]} top={1320} size={52} align="center" at={wordAt(7, "los", "en")} />
    <Marcador u={1} e={0} at={wordAt(7, "los", "1957")} />
  </Ancha>
);
const Gagarin: React.FC = () => (
  <Archivo k="gagarin" s0={1.05} s1={1.15} pos="50% 30%" dark={0.25}>
    <Titulo text="YURI GAGARIN" top={980} size={100} at={wordAt(7, "y", "yuri") - 4} color="#F09A8F" />
    <Maquina lines={["12 de abril de 1961", "el primer hombre en el espacio"]} top={1110} size={50} align="center" at={wordAt(7, "y", "gagarin")} />
    <Marcador u={2} e={0} at={wordAt(7, "y", "gagarin")} top={860} />
  </Archivo>
);
const Luna: React.FC = () => (
  <Archivo k="luna" s0={1.05} s1={1.2} pos="50% 40%" dark={0.2}>
    <Titulo text="LA LUNA" top={260} size={140} at={wordAt(7, "pero", "luna") - 4} color="#8FB8F0" />
    <Maquina lines={["20 de julio de 1969"]} top={420} size={54} align="center" at={wordAt(7, "pero", "1969")} />
    <Marcador u={2} e={1} at={wordAt(7, "pero", "luna")} />
  </Archivo>
);

// 9 · Corea y Colombia
const Corea: React.FC = () => (
  <Mapa
    from={MUNDO}
    to={{ lon: 127.5, lat: 37, scale: 1800 }}
    dur={30}
    paint={{ "Korea, Democratic People's Republic of": { color: URSS, at: 16 }, "Korea, Republic of": { color: USA, at: 20 }, China: { color: URSS, at: -20 } }}
    labels={[
      { t: "COREA\nDEL NORTE", ll: [126.8, 40.4], at: 24, size: 40 },
      { t: "COREA\nDEL SUR", ll: [127.9, 36.3], at: 28, size: 40 },
    ]}
  >
    <Titulo text="COREA, 1950–1953" top={260} size={76} at={4} color={GOLD} />
  </Mapa>
);
const ColombiaVa: React.FC = () => (
  <Mapa
    from={{ lon: -155, lat: 18, scale: 230 }}
    paint={{ Colombia: { color: GOLD, at: 0 }, "Korea, Republic of": { color: USA, at: -20 }, "Korea, Democratic People's Republic of": { color: URSS, at: -20 } }}
    flechas={[{ from: PLACE.bogota, to: PLACE.seul, at: 8, dur: 26, bend: 0.12, color: GOLD }]}
    puntos={[{ ll: PLACE.bogota, at: 2 }]}
  >
    <Titulo text="COLOMBIA" top={260} size={110} at={0} color={GOLD} />
    <Maquina lines={["el único país de", "Latinoamérica que mandó soldados"]} top={1260} size={56} align="center" at={wordAt(8, "ahí", "único") - 2} />
  </Mapa>
);
const Batallon: React.FC = () => (
  <Archivo k="batallon" s0={1.05} s1={1.15} pos="50% 35%" dark={0.2}>
    <Titulo text="BATALLÓN COLOMBIA" top={250} size={84} at={0} color={GOLD} />
    <Contador to={4314} at={wordAt(8, "más", "4000") - 6} top={1120} size={150} />
    <Maquina lines={["soldados de infantería (+786 de la Armada)"]} top={1290} size={40} align="center" at={wordAt(8, "más", "colombianos")} />
  </Archivo>
);
const NoVolvieron: React.FC = () => (
  <Archivo k="batallon2" s0={1.1} s1={1.2} pos="50% 50%" tinte={1.2} dark={0.45}>
    <Contador to={196} at={wordAt(8, "y", "200", 2) - 4} top={640} size={230} color={GOLD} />
    <Maquina lines={["muertos y desaparecidos"]} top={900} size={56} align="center" at={wordAt(8, "y", "no", 2)} />
  </Archivo>
);

// 10 · Cuba
const Oct1962: React.FC = () => <Calendario mes="OCTUBRE" anio="1962" sub="el momento más peligroso" color={URSS} />;
const FotoEspia: React.FC = () => (
  <Ancha k="cuba" top={430} h={900} zoom={[1.05, 1.25]}>
    <Titulo text="MISILES EN CUBA" top={250} size={92} at={0} color="#F09A8F" />
    <Sello text="FOTO ESPÍA · 14-X-1962" x={540} y={1420} at={8} color={ICE} rot={-4} size={44} />
  </Ancha>
);
const CubaMapa: React.FC = () => (
  <Mapa
    from={{ lon: -80, lat: 25, scale: 1100 }}
    to={{ lon: -81.5, lat: 24.2, scale: 2600 }}
    dur={40}
    paint={{ Cuba: { color: URSS, at: 0 }, "United States": { color: USA, at: 0 } }}
    line={{ a: PLACE.keywest, b: [-81.6, 23.18], at: 10 }}
    labels={[
      { t: "FLORIDA", ll: [-81.0, 25.8], at: 4, size: 46 },
      { t: "CUBA", ll: [-79.5, 22.4], at: 6, size: 52 },
      { t: "< 150 km", ll: [-82.6, 23.9], at: 16, size: 46, color: GOLD },
    ]}
  />
);
const Dias13: React.FC = () => {
  const f = useCurrentFrame();
  const d = Math.min(13, 1 + Math.floor(Math.max(0, f - 4) / 4));
  return (
    <Archivo k="kennedy" s0={1.2} s1={1.3} pos="70% 40%" dark={0.5}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 300, color: GOLD, ...outline(14) }}>{d}</div>
      <Titulo text="DÍAS" top={850} size={120} at={0} />
      <Maquina lines={["al borde de la guerra nuclear"]} top={1010} size={42} align="center" at={wordAt(9, "durante", "borde") - 4} />
    </Archivo>
  );
};

// 11 · Arkhipov
const B59: React.FC = () => (
  <Ancha k="b59" top={430} h={860} zoom={[1, 1.15]}>
    <Titulo text="SUBMARINO B-59" top={250} size={90} at={0} color="#F09A8F" />
    <Maquina lines={["27 de octubre de 1962", "con un torpedo nuclear"]} top={1330} size={50} align="center" at={wordAt(10, "", "torpedo") - 6} />
  </Ancha>
);
const Llave: React.FC<{ x: number; at: number; voto?: "si" | "no"; vAt?: number; name: string }> = ({ x, at, voto, vAt = 0, name }) => {
  const f = useCurrentFrame();
  const q = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: back });
  const shown = voto && f >= vAt;
  const vq = interpolate(f, [vAt, vAt + 6], [0, 1], { ...clamp, easing: back });
  const col = !shown ? "#4A5866" : voto === "si" ? "#2E9E5B" : URSS;
  return (
    <div style={{ position: "absolute", left: x, top: 820, width: 280, translate: "-50% 0", opacity: q, scale: String(0.6 + 0.4 * q) }}>
      <div style={{ height: 300, background: "#16232F", border: `8px solid ${col}`, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: serif, fontWeight: 800, fontSize: shown ? 120 : 160, color: shown ? col : "#7F93A3", boxShadow: "0 20px 40px rgba(0,0,0,0.6)" }}>
        <span style={{ scale: String(shown ? vq : 1) }}>{shown ? (voto === "si" ? "SÍ" : "NO") : "?"}</span>
      </div>
      <div style={{ marginTop: 18, textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 32, color: "#DCE6EE" }}>{name}</div>
    </div>
  );
};
const Tres: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B131C 0%, #16232F 100%)" }}>
    <Titulo text="PARA DISPARAR:" top={330} size={90} at={0} />
    <Maquina lines={["3 oficiales tenían que decir que sí"]} top={480} size={48} align="center" at={wordAt(10, "para", "3")} color={ICE} />
    <Llave x={220} at={wordAt(10, "para", "3")} name="capitán" />
    <Llave x={540} at={wordAt(10, "para", "3") + 4} name="oficial político" />
    <Llave x={860} at={wordAt(10, "para", "3") + 8} name="segundo al mando" />
    <Grain />
  </AbsoluteFill>
);
const Votos: React.FC = () => {
  const no = wordAt(10, "dos", "uno");
  const nm = wordAt(10, "dos", "vasili");
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B131C 0%, #16232F 100%)" }}>
      <Titulo text="PARA DISPARAR:" top={330} size={90} at={-20} />
      <Llave x={220} at={-20} voto="si" vAt={2} name="capitán" />
      <Llave x={540} at={-20} voto="si" vAt={8} name="oficial político" />
      <Llave x={860} at={-20} voto="no" vAt={no} name="segundo al mando" />
      <Titulo text="VASILI ARKHIPOV" top={1330} size={86} at={nm - 2} color={GOLD} />
      <Maquina lines={["el hombre que dijo que no"]} top={1450} size={44} align="center" at={nm + 8} color={ICE} />
      <Grain />
    </AbsoluteFill>
  );
};

// 12 · El final
const Muro61: React.FC = () => (
  <Ancha k="muro61" top={430} h={860} zoom={[1, 1.1]}>
    <Titulo text="EL MURO DE BERLÍN" top={250} size={84} at={0} />
    <Maquina lines={["1961 – 1989: 28 años"]} top={1330} size={56} align="center" at={wordAt(11, "", "28") - 4} color={ICE} />
  </Ancha>
);
const Muro89: React.FC = () => (
  <Archivo k="muro89" s0={1.05} s1={1.2} pos="55% 50%" dark={0.2}>
    <Calendito text="9 · NOV · 1989" />
    <Titulo text="CAE EL MURO" top={1100} size={110} at={4} color={GOLD} />
  </Archivo>
);
const Calendito: React.FC<{ text: string }> = ({ text }) => <Sello text={text} x={540} y={330} at={0} color="#FFFFFF" rot={-3} size={58} />;
const Navidad91: React.FC = () => <Calendario mes="DICIEMBRE" dia="25" anio="1991" sub="Gorbachov renuncia: la URSS se disuelve" color={URSS} />;
const FinMapa: React.FC = () => (
  <Mapa from={MUNDO} to={{ lon: 60, lat: 50, scale: 260 }} dur={40} paint={BLOQUES()} fade={{ ...Object.fromEntries([...VARSOVIA, ...ROJOS].map((n) => [n, 20])) }}>
    <Titulo text="SE ACABÓ" top={260} size={120} at={4} />
    <Titulo text="LA GUERRA FRÍA" top={400} size={96} at={8} color={ICE} />
  </Mapa>
);

// 13 · Regalo: la línea de tiempo
const HITOS: [string, string, string][] = [
  ["1945", "Termina la Segunda Guerra: EE. UU. vs. URSS", "#DCE6EE"],
  ["1946", "Churchill: «un telón de acero»", "#DCE6EE"],
  ["1949", "Nace la OTAN · bomba atómica soviética", USA],
  ["1950–53", "Guerra de Corea · va el Batallón Colombia", GOLD],
  ["1955", "Pacto de Varsovia", URSS],
  ["1957", "Sputnik, el primer satélite", URSS],
  ["1961", "Gagarin en el espacio · se levanta el muro", URSS],
  ["1962", "13 días: misiles en Cuba · Arkhipov dice no", GOLD],
  ["1969", "EE. UU. pisa la Luna", USA],
  ["1986", "Récord: unas 70.000 bombas nucleares", "#DCE6EE"],
  ["1989", "Cae el muro de Berlín", "#DCE6EE"],
  ["1991", "25 de diciembre: fin de la URSS", GOLD],
];
const Linea: React.FC = () => {
  const f = useCurrentFrame();
  const shot = wordAt(12, "", "tómale");
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B131C 0%, #1B2B38 100%)" }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 140, fontFamily: serif, fontWeight: 800, fontSize: 70, color: "#FFFFFF", lineHeight: 1 }}>La Guerra Fría</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 220, fontFamily: typewriter, fontWeight: 800, fontSize: 36, color: ICE }}>en una línea de tiempo</div>
      <div style={{ position: "absolute", left: 266, top: 305, width: 6, height: 1040, background: "rgba(191,230,247,0.5)" }} />
      {HITOS.map(([y, t, c], i) => {
        const q = interpolate(f, [2 + i * 2, 10 + i * 2], [0, 1], { ...clamp, easing: ease });
        return (
          <div key={y} style={{ position: "absolute", left: 40, right: 40, top: 305 + i * 87, height: 84, display: "flex", alignItems: "center", opacity: q, translate: `${(1 - q) * 40}px 0` }}>
            <div style={{ width: 205, textAlign: "right", fontFamily: serif, fontWeight: 800, fontSize: y.length > 4 ? 40 : 52, color: c }}>{y}</div>
            <div style={{ width: 22, height: 22, borderRadius: 11, background: c, margin: "0 22px 0 25px", flex: "none", border: "4px solid #0B131C" }} />
            <div style={{ flex: 1, fontFamily: sans, fontWeight: 700, fontSize: 33, color: "#FFFFFF", lineHeight: 1.1 }}>{t}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 820, top: 240, translate: "-50% -50%", rotate: "-4deg", whiteSpace: "nowrap", opacity: interpolate(f, [shot, shot + 6], [0, 1], clamp), background: GOLD, color: INK, fontFamily: typewriter, fontWeight: 800, fontSize: 38, padding: "6px 22px" }}>
        📸 ¡tómale captura!
      </div>
    </AbsoluteFill>
  );
};

// 14 · Cierre
const Capitulo: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B131C 0%, #1B2B38 100%)" }}>
    <Titulo text="¿QUÉ CAPÍTULO" top={600} size={100} at={0} />
    <Titulo text="SIGUE?" top={720} size={150} at={4} color={GOLD} />
    <Maquina lines={["Déjalo en los comentarios"]} top={930} size={52} align="center" at={wordAt(13, "", "déjalo")} />
  </AbsoluteFill>
);
const EastSide: React.FC = () => (
  <Archivo k="eastside" s0={1.1} s1={1.25} pos="50% 50%" tinte={0.3} dark={0.25}>
    <Titulo text="BERLÍN, HOY" top={300} size={100} at={0} />
    <Maquina lines={["el muro que queda, pintado:", "la East Side Gallery"]} top={440} size={50} align="center" at={4} />
  </Archivo>
);
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
    <div style={{ position: "absolute", left: 60, right: 60, top: 1230, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 54, color: "#FFFFFF", lineHeight: 1.15 }}>Pisa la historia, con un viaje a tu medida</div>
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

export const ZenGuerraFria = makeSerieVideo({
  voice,
  voiceFolder: DIR,
  rate: RATE,
  listOf: 1,
  giftStep: 12,
  music: "music/mystery.mp3",
  Badge: () => null,
  cycle: ["cut", "zoom", "slide", "flash", "whip", "iris", "wipe", "page", "cut", "zoom", "push"],
  brand: { Bug, highlight: ICE, captionBox: "rgba(8,14,20,0.82)", base: "#0B131C" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [HookTanques, PortadaKennedy], ["esta"]) },
    { name: "Bucle", shots: shotsOf(1, [Promesa], []) },
    { name: "Dos ganadores", shots: shotsOf(2, [Cal1945, Elba, LadoUSA, LadoURSS], ["la", "estados", "y"]) },
    { name: "Telón de acero", shots: shotsOf(3, [Fulton, Churchill, Telon], ["winston", "el"]) },
    { name: "Bloques", shots: shotsOf(4, [Otan, Varsovia, Partido], ["seis", "el"]) },
    { name: "Por qué fría", shots: shotsOf(5, [PorQueFria, DeFrente, LaBomba, Desaparece], ["porque", "desde", "y"]) },
    { name: "Bombas", shots: shotsOf(6, [Setenta, Doce], ["hoy"]) },
    { name: "Espacio", shots: shotsOf(7, [Cancha, Sputnik, Gagarin, Luna], ["los", "y", "pero"]) },
    { name: "Corea y Colombia", shots: shotsOf(8, [Corea, ColombiaVa, Batallon, NoVolvieron], ["ahí", "más", "y"]) },
    { name: "Cuba", shots: shotsOf(9, [Oct1962, FotoEspia, CubaMapa, Dias13], ["los", "a", "durante"]) },
    { name: "Arkhipov", shots: shotsOf(10, [B59, Tres, Votos], ["para", "dos"]) },
    { name: "El final", shots: shotsOf(11, [Muro61, Muro89, Navidad91, FinMapa], ["hasta", "y", "se"]) },
    { name: "Regalo", hold: 90, shots: shotsOf(12, [Linea], [], 3) },
    { name: "Cierre", shots: shotsOf(13, [Capitulo, EastSide, Contacto], ["y", "en"], 3) },
  ],
});

// ---------- Portada (cuadro 0): foto real llamativa + título ----------
export const MiniZenGuerraFria: React.FC = () => (
  <AbsoluteFill style={{ background: "#0B131C" }}>
    <Img src={staticFile(img("tanques"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%", filter: "contrast(1.1)" }} />
    <AbsoluteFill style={{ background: "rgba(70,105,140,0.25)", mixBlendMode: "multiply" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,12,0.88) 0%, rgba(4,8,12,0.15) 42%, rgba(4,8,12,0.15) 70%, rgba(4,8,12,0.88) 100%)" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 200, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 150, lineHeight: 1, color: "#FFFFFF", ...outline(8) }}>
      La Guerra
      <br />
      <span style={{ color: ICE, fontSize: 210 }}>Fría</span>
    </div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 560, textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 62, color: GOLD, textShadow: "0 3px 12px #000" }}>en guerra… sin dispararse</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1520, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: "6px solid #FFFFFF" }}>
        <Logo size={120} />
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
