// Zen Travel Medellín · «¿Cómo perdió Colombia el Canal de Panamá?» (2026-12-17). Pedido del usuario: tema histórico.
// Gancho de pregunta → bucle (al final, mini guía para ver los barcos, para captura) → historia → promesa a mitad
// (36 centavos) → esclusas explicadas con un corte animado → se cumple (Halliburton) → final y regalo.
// STYLE D documental, en clave tropical: fotos de archivo (Wikimedia Commons, crédito en pantalla) con tinte sepia +
// mapa real de 1920 (historical-basemaps) donde Colombia y Panamá se pintan con la voz. Cifras en voz-zen-canal-panama.json.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath, GeoProjection } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import voice from "../voiceover-zen-canal-panama.json";
import mapa1920 from "./canal-panama-mapas.json";
import creditos from "../../public/zen-canal-panama/creditos.json";
import { sans, serif } from "../fonts";
import { Logo } from "../components/Logo";
import { FotoBg } from "../estilos/fotos";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const RATE = 1.2;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
const back = Easing.bezier(0.3, 1.5, 0.5, 1);
const INK = "#15110B";
const LAND = "#B3A88C";
const SEA = "#0C1F24";
const COL = "#F2C14E"; // Colombia
const PAN = "#D8483B"; // Panamá
const USA = "#3A74B8"; // Estados Unidos
const AGUA = "#3FA7C9";
const CREMA = "#F4E6C8";
const SELVA = "#2F7D4F";
const DIR = "zen-canal-panama";
const img = (k: string) => `${DIR}/${k}.jpg`;
const typewriter = "'Courier New', Courier, monospace";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });

// ---------- Créditos (los saca dl.py de Wikimedia Commons) ----------
const CREDITS: Record<string, string> = {
  ...(creditos as Record<string, string>),
  mapa: "Fronteras de 1920: historical-basemaps (A. Ourednik) · GPL-3.0 · rutas y canal trazados a mano",
};
const CreditText: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>📷 {text}</div>
);
const Credit: React.FC<{ k: string }> = ({ k }) => <CreditText text={CREDITS[k] ?? "Wikimedia Commons"} />;

// ---------- Look documental cálido ----------
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.1, mixBlendMode: "overlay" }}>
        <filter id="cp-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={f % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#cp-grain)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(14,8,2,0.6) 100%)" }} />
      {f % 41 < 3 ? <div style={{ position: "absolute", top: 0, bottom: 0, left: 120 + random(`cps${Math.floor(f / 41)}`) * 840, width: 2, background: "rgba(255,240,210,0.22)" }} /> : null}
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
  <AbsoluteFill style={{ background: `rgba(150,110,60,${0.22 * amount})`, mixBlendMode: "multiply", pointerEvents: "none" }} />
);
const Archivo: React.FC<{ k: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; pos?: string; sepia?: number; dark?: number; children?: React.ReactNode }> = ({ k, s0 = 1.05, s1 = 1.2, x0 = 0, x1 = 0, y0 = 0, y1 = 0, pos, sepia = 1, dark = 0, children }) => (
  <AbsoluteFill>
    <FotoBg src={img(k)} s0={s0} s1={s1} x0={x0} x1={x1} y0={y0} y1={y1} pos={pos} dur={110} dim={0.1} />
    <Sepia amount={sepia} />
    {dark ? <AbsoluteFill style={{ background: `rgba(0,0,0,${dark})` }} /> : null}
    {children}
    <Credit k={k} />
  </AbsoluteFill>
);
// Horizontal photo in a band, over a blurred copy of itself.
const Ancha: React.FC<{ k: string; top?: number; h?: number; children?: React.ReactNode; zoom?: [number, number]; pos?: string; sepia?: number }> = ({ k, top = 520, h = 760, children, zoom = [1, 1.08], pos = "50% 50%", sepia = 0.6 }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 110], zoom, { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: SEA }}>
      <Img src={staticFile(img(k))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(28px) brightness(0.4)", scale: "1.2" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top, height: h, overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
        <Img src={staticFile(img(k))} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(z), filter: "contrast(1.05)" }} />
      </div>
      <Sepia amount={sepia} />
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
const Sello: React.FC<{ text: string; x: number; y: number; at?: number; color?: string; rot?: number; size?: number }> = ({ text, x, y, at = 0, color = PAN, rot = -10, size = 64 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(2.2 - 1.2 * p), opacity: p * 0.95, border: `7px solid ${color}`, borderRadius: 14, padding: "8px 26px", fontFamily: typewriter, fontWeight: 800, fontSize: size, color, letterSpacing: 4, whiteSpace: "nowrap", background: "rgba(0,0,0,0.35)" }}>
      {text}
    </div>
  );
};
const Calendario: React.FC<{ mes: string; dia?: string; anio: string; at?: number; rot?: number; sub?: string; color?: string }> = ({ mes, dia, anio, at = 0, rot = -2, sub, color = PAN }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 12], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1A120A 0%, #2E2214 100%)" }}>
      <div style={{ position: "absolute", left: 190, top: 430, width: 700, height: dia ? 760 : 560, background: CREMA, rotate: `${rot}deg`, boxShadow: "0 30px 60px rgba(0,0,0,0.6)", opacity: p, translate: `0 ${(1 - p) * 200}px` }}>
        <div style={{ height: 150, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 70, color: "#FFF", letterSpacing: 6 }}>{mes}</div>
        {dia ? <div style={{ textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 360, color: INK, lineHeight: 1.25 }}>{dia}</div> : null}
        <div style={{ textAlign: "center", fontFamily: dia ? typewriter : serif, fontWeight: 800, fontSize: dia ? 74 : 250, color: dia ? "#6B5A40" : INK, lineHeight: dia ? 1 : 1.5 }}>{anio}</div>
      </div>
      {sub ? <Maquina lines={[sub]} top={dia ? 1250 : 1070} size={52} align="center" at={at + 8} /> : null}
      <Grain />
    </AbsoluteFill>
  );
};
const Contador: React.FC<{ from?: number; to: number; at?: number; dur?: number; top: number; size: number; color?: string; pre?: string; post?: string }> = ({ from = 0, to, at = 0, dur = 24, top, size, color = "#FFFFFF", pre = "", post = "" }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [at, at + dur], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const v = Math.round(from + (to - from) * t).toLocaleString("es-CO").replace(/,/g, ".");
  const o = interpolate(f, [at - 4, at], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, opacity: o, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", ...outline(Math.round(size / 18)) }}>
      {pre}
      {v}
      {post}
    </div>
  );
};

// ---------- Mapa real de 1920 ----------
type Props = { n: string };
const M = mapa1920 as unknown as FeatureCollection<Geometry, Props>;
type View = { lon: number; lat: number; scale: number };
type LL = [number, number];
const AMERICAS: View = { lon: -82, lat: -2, scale: 620 };
const REGION: View = { lon: -76.5, lat: 6.5, scale: 3300 };
const ISTMO: View = { lon: -79.9, lat: 8.7, scale: 9500 };
const CANAL_V: View = { lon: -79.72, lat: 9.15, scale: 62000 };
type Paint = Record<string, { color: string; at: number }>;
type Punto = { ll: LL; at: number; color?: string; size?: number };
const PLACE: Record<string, LL> = {
  ny: [-74.0, 40.6], sf: [-122.4, 37.8], colon: [-79.9, 9.36], balboa: [-79.56, 8.95], bogota: [-74.07, 4.71], panama: [-79.52, 9.0], hornos: [-67.3, -56.0],
};
// Shipping routes (hand-drawn, approximate).
const RUTA_HORNOS: LL[] = [PLACE.ny, [-70, 32], [-62, 18], [-48, 4], [-34, -7], [-38, -22], [-50, -35], [-62, -46], [-66, -55], [-68.5, -57.3], [-75, -53], [-76, -40], [-74, -22], [-80, -6], [-88, 4], [-100, 14], [-112, 24], [-120, 33], PLACE.sf];
const RUTA_CANAL: LL[] = [PLACE.ny, [-74, 30], [-73.6, 20.5], [-77, 15], [-79.9, 9.6], PLACE.colon, PLACE.balboa, [-80, 7.2], [-88, 10], [-100, 15], [-112, 24], [-120, 33], PLACE.sf];
// The canal itself: Colón → Gatún → lago → Gamboa → Culebra → Miraflores → Balboa (approximate).
const CANAL: LL[] = [[-79.915, 9.38], [-79.92, 9.27], [-79.87, 9.2], [-79.8, 9.16], [-79.7, 9.12], [-79.66, 9.07], [-79.62, 9.03], [-79.6, 9.0], [-79.58, 8.96], [-79.555, 8.9]];

const along = (pts: [number, number][], p: number): [number, number][] => {
  if (pts.length < 2) return pts;
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const tot = seg.reduce((a, b) => a + b, 0);
  let left = tot * Math.max(0, Math.min(1, p));
  const out: [number, number][] = [pts[0]];
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) {
      out.push(pts[i + 1]);
      left -= seg[i];
    } else {
      const t = seg[i] ? left / seg[i] : 0;
      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]);
      break;
    }
  }
  return out;
};
type Ruta = { pts: LL[]; at: number; dur: number; color?: string; ship?: boolean; dash?: boolean; width?: number };
const Mapa: React.FC<{
  from?: View;
  to?: View;
  dur?: number;
  paint?: Paint;
  labels?: { t: string; ll: LL; at: number; size?: number; color?: string }[];
  rutas?: Ruta[];
  puntos?: Punto[];
  dark?: number;
  ty?: number;
  children?: React.ReactNode;
}> = ({ from = REGION, to, dur = 100, paint = {}, labels = [], rutas = [], puntos = [], dark = 0, ty = 900, children }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: ease });
  const v = to ?? from;
  const scale = Math.exp(Math.log(from.scale) + (Math.log(v.scale) - Math.log(from.scale)) * t);
  const proj: GeoProjection = geoMercator()
    .rotate([-(from.lon + (v.lon - from.lon) * t), 0])
    .center([0, from.lat + (v.lat - from.lat) * t])
    .scale(scale)
    .translate([540, ty]);
  const gp = geoPath(proj);
  return (
    <AbsoluteFill style={{ background: SEA }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={0} x2={1080} y1={160 * i} y2={160 * i} stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
        ))}
        {M.features.map((ft: Feature<Geometry, Props>, i) => {
          const d = gp(ft) ?? "";
          const pt = paint[ft.properties.n];
          const o = pt ? interpolate(f, [pt.at, pt.at + 10], [0, 1], clamp) : 0;
          return (
            <g key={i}>
              <path d={d} fill={LAND} />
              {pt && o > 0 ? <path d={d} fill={pt.color} opacity={o} /> : null}
              <path d={d} fill="none" stroke="#4A3F2C" strokeWidth={1.4} />
            </g>
          );
        })}
        {dark > 0 ? <rect width={1080} height={1920} fill="#000" opacity={dark} /> : null}
        {rutas.map((r, i) => {
          const p = interpolate(f, [r.at, r.at + r.dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
          if (p <= 0) return null;
          const xy = r.pts.map((ll) => proj(ll)).filter(Boolean) as [number, number][];
          const part = along(xy, p);
          const end = part[part.length - 1];
          const prev = part.length > 1 ? part[part.length - 2] : end;
          const ang = Math.atan2(end[1] - prev[1], end[0] - prev[0]);
          const s = part.map((q) => q.join(",")).join(" ");
          const w = r.width ?? 10;
          return (
            <g key={i}>
              <polyline points={s} fill="none" stroke="#000" strokeOpacity={0.45} strokeWidth={w + 8} strokeLinejoin="round" strokeLinecap="round" />
              <polyline points={s} fill="none" stroke={r.color ?? COL} strokeWidth={w} strokeDasharray={r.dash ? "22 12" : undefined} strokeLinejoin="round" strokeLinecap="round" />
              {r.ship ? (
                <g transform={`translate(${end[0]},${end[1]}) rotate(${(ang * 180) / Math.PI})`}>
                  <polygon points="-26,-14 18,-14 32,0 18,14 -26,14" fill="#FFFFFF" stroke="#000" strokeWidth={4} />
                  <rect x={-14} y={-8} width={16} height={16} fill={r.color ?? COL} />
                </g>
              ) : null}
            </g>
          );
        })}
        {puntos.map((p, i) => {
          const xy = proj(p.ll);
          const q = interpolate(f, [p.at, p.at + 8], [0, 1], { ...clamp, easing: back });
          if (!xy || q <= 0) return null;
          const pulse = 1 + 0.25 * Math.sin((f - p.at) / 4);
          return (
            <g key={i} transform={`translate(${xy[0]},${xy[1]})`}>
              <circle r={(p.size ?? 30) * q * pulse} fill="rgba(242,193,78,0.25)" />
              <circle r={12 * q} fill={p.color ?? COL} stroke="#000" strokeWidth={4} />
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
      <Sepia amount={0.35} />
      {children}
      <Credit k="mapa" />
    </AbsoluteFill>
  );
};
const Bicho: React.FC<{ x: number; y: number; s?: number; f: number; i: number }> = ({ x, y, s = 1, f, i }) => (
  <svg width={90 * s} height={60 * s} viewBox="0 0 90 60" style={{ position: "absolute", left: x, top: y, rotate: `${Math.sin(f / 3 + i) * 15}deg` }}>
    <ellipse cx={30} cy={18} rx={20} ry={9} fill="rgba(220,235,245,0.75)" transform={`rotate(${-25 + Math.sin(f * 1.7 + i) * 20} 40 30)`} />
    <ellipse cx={50} cy={18} rx={20} ry={9} fill="rgba(220,235,245,0.6)" transform={`rotate(${25 - Math.sin(f * 1.7 + i) * 20} 40 30)`} />
    <ellipse cx={42} cy={32} rx={20} ry={6} fill="#2B2118" />
    <circle cx={64} cy={30} r={6} fill="#2B2118" />
    <line x1={69} y1={31} x2={88} y2={36} stroke="#2B2118" strokeWidth={2.5} />
    {[28, 38, 48].map((lx, k) => (
      <g key={k}>
        <line x1={lx} y1={36} x2={lx - 10} y2={56} stroke="#2B2118" strokeWidth={2} />
        <line x1={lx} y1={36} x2={lx + 8} y2={56} stroke="#2B2118" strokeWidth={2} />
      </g>
    ))}
  </svg>
);
const UNIDOS = (at = -20): Paint => ({ Colombia: { color: COL, at }, Panama: { color: COL, at } });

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
const HookBarco: React.FC = () => (
  <Archivo k="barco" s0={1.15} s1={1.32} pos="50% 50%" sepia={0.3} dark={0.25}>
    <Titulo text="¿CÓMO PERDIÓ" top={300} size={100} at={0} />
    <Titulo text="COLOMBIA" top={420} size={150} at={4} color={COL} />
    <Titulo text="EL CANAL DE PANAMÁ?" top={590} size={78} at={wordAt(0, "", "canal") - 4} />
  </Archivo>
);
const EraColombia: React.FC = () => (
  <Mapa from={REGION} to={{ ...REGION, scale: 3000 }} dur={60} paint={UNIDOS(4)} labels={[{ t: "COLOMBIA", ll: [-73.5, 4.2], at: 10, size: 64, color: COL }, { t: "PANAMÁ", ll: [-80.3, 8.4], at: wordAt(0, "porque", "panamá") - 2, size: 46 }]}>
    <Titulo text="1903" top={260} size={130} at={0} color={CREMA} />
    <Maquina lines={["Panamá era Colombia"]} top={410} size={58} align="center" at={wordAt(0, "porque", "panamá")} color={COL} />
  </Mapa>
);

// 2 · Bucle: la mini guía (todavía oculta)
const Ficha: React.FC<{ reveal: boolean; at?: number }> = ({ reveal, at = 0 }) => {
  const f = useCurrentFrame();
  const rows: [string, string, string][] = [
    ["📍", "Dónde", "Centro de Visitantes de Miraflores"],
    ["🕗", "Horario", "todos los días · 8:00 a. m. a 6:00 p. m."],
    ["🎟️", "Entrada", "extranjeros adultos: B/. 17,22 (≈ US$ 17) con película"],
    ["🚢", "Barcos", "mira el horario del día en visitcanaldepanama.com"],
    ["⏱️", "Visita", "más o menos hora y media"],
  ];
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 470, background: CREMA, borderRadius: 10, padding: "26px 34px", boxShadow: "0 30px 60px rgba(0,0,0,0.55)", rotate: "-1.5deg" }}>
      {rows.map(([ic, k, v], i) => {
        const q = interpolate(f, [at + i * 4, at + i * 4 + 10], [0, 1], { ...clamp, easing: ease });
        return (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 0", borderBottom: i < rows.length - 1 ? "3px dashed #C9B48C" : "none", opacity: 0.3 + 0.7 * q }}>
            <div style={{ fontSize: 56, width: 70, textAlign: "center" }}>{ic}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: typewriter, fontWeight: 800, fontSize: 30, color: "#8A6A3A", letterSpacing: 2 }}>{k.toUpperCase()}</div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: INK, lineHeight: 1.12, filter: reveal ? undefined : "blur(11px)" }}>{v}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
const Promesa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1A120A 0%, #34261A 100%)" }}>
      <Titulo text="AL FINAL" top={210} size={120} at={0} color={COL} />
      <Maquina lines={["mini guía para ver los barcos"]} top={350} size={48} align="center" at={4} />
      <Ficha reveal={false} at={10} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 44, color: CREMA, opacity: interpolate(f, [wordAt(1, "", "captura") - 6, wordAt(1, "", "captura")], [0, 1], clamp) }}>📸 para tomarle captura</div>
      <Grain />
    </AbsoluteFill>
  );
};

// 3 · El atajo
const Hornos: React.FC = () => {
  const go = wordAt(2, "", "para");
  const vuelta = wordAt(2, "", "hornos");
  return (
    <Mapa
      from={AMERICAS}
      ty={940}
      paint={{ "United States": { color: USA, at: 2 } }}
      puntos={[{ ll: PLACE.ny, at: 6 }, { ll: PLACE.sf, at: 10 }]}
      rutas={[{ pts: RUTA_HORNOS, at: go, dur: Math.max(40, vuelta + 30 - go), color: "#FFFFFF", ship: true, dash: true }]}
      labels={[
        { t: "NUEVA YORK", ll: [-66, 43.5], at: 6, size: 34 },
        { t: "SAN\nFRANCISCO", ll: [-118, 42], at: 10, size: 34 },
        { t: "CABO DE\nHORNOS", ll: [-55, -55.5], at: vuelta - 6, size: 34, color: COL },
      ]}
    >
      <Titulo text="ANTES DEL CANAL" top={210} size={80} at={0} color={CREMA} />
    </Mapa>
  );
};
const Atajo: React.FC = () => (
  <Mapa
    from={AMERICAS}
    ty={940}
    paint={{ "United States": { color: USA, at: -20 }, Panama: { color: PAN, at: 2 } }}
    rutas={[
      { pts: RUTA_HORNOS, at: -60, dur: 1, color: "rgba(255,255,255,0.35)", dash: true, width: 6 },
      { pts: RUTA_CANAL, at: 4, dur: 34, color: COL, ship: true },
    ]}
    labels={[{ t: "PANAMÁ", ll: [-90, 5], at: 6, size: 40, color: "#FFD2C8" }]}
  >
    <Titulo text="CON UN CANAL" top={210} size={80} at={0} color={CREMA} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1080, textAlign: "center" }}>
      <Contador to={14000} at={wordAt(2, "un", "14000") - 4} top={0} size={130} color={COL} pre="−" post=" km" />
    </div>
    <Maquina lines={["Nueva York → San Francisco"]} top={1230} size={42} align="center" at={wordAt(2, "un", "kilómetros")} color={CREMA} />
  </Mapa>
);

// 4 · Los franceses
const Lesseps: React.FC = () => (
  <Archivo k="lesseps2" s0={1.05} s1={1.15} pos="50% 30%" dark={0.3}>
    <Sello text="1881" x={540} y={330} at={0} color={CREMA} rot={-4} size={80} />
    <Titulo text="FERDINAND" top={1000} size={92} at={wordAt(3, "con", "ferdinand") - 4} color={COL} />
    <Titulo text="DE LESSEPS" top={1100} size={92} at={wordAt(3, "con", "ferdinand")} color={COL} />
    <Maquina lines={["el mismo del Canal de Suez"]} top={1220} size={46} align="center" at={wordAt(3, "con", "suez") - 4} />
  </Archivo>
);
const LosFranceses: React.FC = () => (
  <Archivo k="obreros" s0={1.1} s1={1.25} pos="50% 50%" dark={0.2}>
    <Titulo text="LOS FRANCESES" top={250} size={100} at={0} color={CREMA} />
    <Maquina lines={["excavación francesa, 1886"]} top={380} size={44} align="center" at={6} />
  </Archivo>
);
const Fiebre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1C0D08 0%, #3D1A10 100%)" }}>
      {Array.from({ length: 26 }, (_, i) => {
        const x = random(`mx${i}`) * 1080 + Math.sin(f / 6 + i) * 30;
        const y = 200 + random(`my${i}`) * 1300 + Math.cos(f / 5 + i * 2) * 24;
        return (
          <div key={i} style={{ position: "absolute", left: 0, top: 0, opacity: 0.6 }}>
            <Bicho x={x} y={y} s={0.9} f={f} i={i} />
          </div>
        );
      })}
      <Maquina lines={["fiebre amarilla y malaria"]} top={480} size={56} align="center" at={0} color="#F6D2C8" />
      <Contador to={22000} at={wordAt(3, "pero", "22000") - 6} top={680} size={210} color={COL} />
      <Maquina lines={["muertos (cálculo aproximado)"]} top={930} size={50} align="center" at={wordAt(3, "pero", "personas")} />
      <Grain />
    </AbsoluteFill>
  );
};
const Quiebra: React.FC = () => (
  <Ancha k="accion" top={430} h={900} zoom={[1, 1.1]} sepia={0.5}>
    <Titulo text="1889" top={250} size={130} at={0} color={CREMA} />
    <Sello text="QUEBRÓ" x={540} y={880} at={wordAt(3, "en", "quebró", 3) - 2} color={PAN} rot={-12} size={110} />
    <Maquina lines={["acción de la compañía del canal"]} top={1360} size={40} align="center" at={6} color={CREMA} />
  </Ancha>
);

// 5 · El no del Senado
const Papel: React.FC<{ children?: React.ReactNode; at?: number }> = ({ children, at = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: back });
  return (
    <div style={{ position: "absolute", left: 150, top: 470, width: 780, height: 900, background: CREMA, rotate: "2deg", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", opacity: p, translate: `0 ${(1 - p) * 180}px`, padding: "60px 64px", boxSizing: "border-box" }}>
      {children}
    </div>
  );
};
const Renglones: React.FC<{ n: number; from?: number }> = ({ n, from = 0 }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <div key={i} style={{ height: 14, marginTop: 30, background: "#CDBB98", width: `${70 + random(`r${from + i}`) * 30}%` }} />
    ))}
  </>
);
const Oferta: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #101A26 0%, #22324A 100%)" }}>
    <Titulo text="LA OFERTA DE EE. UU." top={230} size={80} at={0} color="#9CC0EE" />
    <Papel at={4}>
      <div style={{ fontFamily: typewriter, fontWeight: 800, fontSize: 52, color: INK, textAlign: "center" }}>TRATADO</div>
      <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 86, color: USA, textAlign: "center", lineHeight: 1.1 }}>Herrán-Hay</div>
      <div style={{ fontFamily: typewriter, fontWeight: 700, fontSize: 32, color: "#6B5A40", textAlign: "center", marginTop: 8 }}>Washington, 22 de enero de 1903</div>
      <Renglones n={10} />
    </Papel>
    <Grain />
  </AbsoluteFill>
);
const SenadoNo: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #101A26 0%, #22324A 100%)" }}>
    <Titulo text="AGOSTO DE 1903" top={230} size={84} at={0} color={COL} />
    <Papel at={-20}>
      <div style={{ fontFamily: typewriter, fontWeight: 800, fontSize: 52, color: INK, textAlign: "center" }}>TRATADO</div>
      <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 86, color: USA, textAlign: "center", lineHeight: 1.1 }}>Herrán-Hay</div>
      <Renglones n={10} from={20} />
    </Papel>
    <Sello text="NO" x={540} y={930} at={wordAt(4, "pero", "dijo") - 2} color={PAN} rot={-14} size={260} />
    <Maquina lines={["Senado de Colombia"]} top={1400} size={50} align="center" at={wordAt(4, "pero", "senado")} color={CREMA} />
    <Grain />
  </AbsoluteFill>
);

// 6 · La separación
const Cal1903: React.FC = () => <Calendario mes="NOVIEMBRE" dia="3" anio="1903" sub="menos de 3 meses después" color={PAN} />;
const Separa: React.FC = () => {
  const f = useCurrentFrame();
  const at = 8;
  const shake = f > at && f < at + 14 ? Math.sin(f * 3) * 6 : 0;
  return (
    <Mapa from={REGION} paint={{ Colombia: { color: COL, at: -20 }, Panama: { color: PAN, at } }} labels={[{ t: "COLOMBIA", ll: [-73.5, 4.2], at: -20, size: 60, color: COL }, { t: "PANAMÁ", ll: [-80.3, 8.0], at: at + 4, size: 52, color: "#FFFFFF" }]}>
      <div style={{ position: "absolute", inset: 0, translate: `${shake}px 0` }} />
      <Titulo text="PANAMÁ SE SEPARA" top={260} size={86} at={at} color="#FFD2C8" />
      <Maquina lines={["se declara independiente"]} top={380} size={50} align="center" at={at + 8} />
    </Mapa>
  );
};
const Nashville: React.FC = () => (
  <Ancha k="nashville" top={430} h={860} zoom={[1, 1.12]}>
    <Titulo text="USS NASHVILLE" top={250} size={100} at={wordAt(5, "y", "nashville") - 6} color="#9CC0EE" />
    <Maquina lines={["buque de guerra de EE. UU.", "en Colón"]} top={1330} size={52} align="center" at={wordAt(5, "y", "nashville")} />
  </Ancha>
);
const Bloqueo: React.FC = () => (
  <Mapa
    from={ISTMO}
    to={{ ...ISTMO, lon: -79.2, scale: 8000 }}
    dur={60}
    paint={{ Colombia: { color: COL, at: -20 }, Panama: { color: PAN, at: -20 } }}
    puntos={[{ ll: PLACE.colon, at: 2, color: USA, size: 44 }]}
    rutas={[{ pts: [[-77.3, 7.6], [-78.2, 8.4], [-78.9, 8.9]], at: 8, dur: 26, color: COL, width: 14 }]}
    labels={[
      { t: "COLÓN", ll: [-79.9, 9.75], at: 4, size: 40 },
      { t: "TROPAS\nCOLOMBIANAS", ll: [-76.9, 7.0], at: 6, size: 34, color: COL },
    ]}
  >
    <Sello text="NO PUDIERON PASAR" x={540} y={1300} at={30} color={PAN} rot={-5} size={56} />
  </Mapa>
);

// 7 · El francés que firmó
const Cal18: React.FC = () => <Calendario mes="NOVIEMBRE" dia="18" anio="1903" sub="se firma el tratado del canal" color={USA} />;
const Quien: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #1A120A 0%, #2E2214 100%)" }}>
    <Titulo text="¿QUIÉN FIRMÓ" top={680} size={110} at={0} />
    <Titulo text="POR PANAMÁ?" top={810} size={110} at={4} color="#FFD2C8" />
    <Grain />
  </AbsoluteFill>
);
const Bunau: React.FC = () => (
  <Archivo k="bunau" s0={1.05} s1={1.15} pos="50% 25%" dark={0.3}>
    <Titulo text="UN FRANCÉS" top={250} size={110} at={0} color={COL} />
    <Maquina lines={["Philippe Bunau-Varilla"]} top={390} size={54} align="center" at={wordAt(6, "un", "philippe") - 2} />
    <Contador to={17} at={wordAt(6, "un", "17") - 4} top={1040} size={180} color={COL} post=" años" />
    <Maquina lines={["sin vivir en Panamá"]} top={1240} size={50} align="center" at={wordAt(6, "un", "sin")} />
  </Archivo>
);

// 8 · Promesa a mitad: los 36 centavos
const Recibo: React.FC<{ name?: string; at?: number; nameAt?: number }> = ({ name, at = 0, nameAt = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: back });
  const showName = name && f >= nameAt;
  return (
    <div style={{ position: "absolute", left: 210, top: 430, width: 660, background: "#FBF4E2", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", rotate: "-2deg", opacity: p, translate: `0 ${(1 - p) * 160}px`, padding: "40px 46px", boxSizing: "border-box", fontFamily: typewriter, color: INK }}>
      <div style={{ textAlign: "center", fontWeight: 800, fontSize: 40, letterSpacing: 3 }}>CANAL DE PANAMÁ</div>
      <div style={{ textAlign: "center", fontWeight: 700, fontSize: 30, color: "#6B5A40" }}>recibo de peaje</div>
      <div style={{ borderTop: "3px dashed #B49A6C", margin: "26px 0" }} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34, fontWeight: 700 }}>
        <span>Nave:</span>
        <span style={{ fontWeight: 800, color: showName ? PAN : "#8A6A3A" }}>{showName ? name : "¿? ¿? ¿?"}</span>
      </div>
      <div style={{ borderTop: "3px dashed #B49A6C", margin: "26px 0" }} />
      <div style={{ textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 190, lineHeight: 1 }}>$0,36</div>
      <div style={{ textAlign: "center", fontWeight: 700, fontSize: 30, color: "#6B5A40", marginTop: 10 }}>36 centavos de dólar</div>
    </div>
  );
};
const Guarda: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #1A120A 0%, #34261A 100%)" }}>
    <Titulo text="GUARDA ESTA CIFRA" top={220} size={84} at={0} color={COL} />
    <Recibo at={wordAt(7, "", "36") - 6} />
    <Maquina lines={["¿quién cruzó pagando solo eso?", "te lo cuento más adelante"]} top={1270} size={46} align="center" at={wordAt(7, "", "más")} color={CREMA} />
    <Grain />
  </AbsoluteFill>
);

// 9 · Mosquitos
const Pala1904: React.FC = () => (
  <Archivo k="pala" s0={1.08} s1={1.22} pos="50% 50%" dark={0.25}>
    <Titulo text="1904" top={260} size={140} at={0} color="#9CC0EE" />
    <Maquina lines={["Estados Unidos empieza a construir"]} top={430} size={48} align="center" at={4} />
  </Archivo>
);
const Mosquito: React.FC = () => (
  <Ancha k="mosquito" top={560} h={760} zoom={[1, 1.25]} sepia={0.3}>
    <Titulo text="EL ENEMIGO:" top={250} size={90} at={0} />
    <Titulo text="EL MOSQUITO" top={370} size={120} at={wordAt(8, "pero", "mosquito") - 4} color={COL} />
  </Ancha>
);
const Gorgas: React.FC = () => (
  <Archivo k="gorgas" s0={1.05} s1={1.15} pos="50% 25%" dark={0.3}>
    <Titulo text="WILLIAM GORGAS" top={1000} size={96} at={0} color={COL} />
    <Maquina lines={["médico, jefe de sanidad del canal"]} top={1120} size={44} align="center" at={6} />
  </Archivo>
);
// Demo: fumigar y secar charcos → menos mosquitos → la fiebre desaparece.
const Charcos: React.FC = () => {
  const f = useCurrentFrame();
  const dry = interpolate(f, [4, 50], [1, 0], { ...clamp, easing: ease });
  const smoke = interpolate(f, [0, 30], [0, 1], clamp);
  const n = Math.round(30 * dry);
  const fin = wordAt(8, "para", "desaparecido");
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #CFE3C6 0%, ${SELVA} 60%, #1D4D30 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[[260, 1180, 200], [700, 1280, 240], [480, 1430, 170]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r * dry + 4} ry={(r / 3) * dry + 2} fill={AGUA} stroke="#1B5E7A" strokeWidth={6} opacity={0.35 + 0.65 * dry} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={120 + i * 120 + Math.sin(f / 8 + i) * 20} cy={900 - ((f * 3 + i * 60) % 300)} r={40 + i * 4} fill="rgba(255,255,255,0.35)" opacity={smoke * 0.8} />
        ))}
      </svg>
      {Array.from({ length: n }, (_, i) => (
        <Bicho key={i} x={random(`cx${i}`) * 980 + Math.sin(f / 5 + i) * 26} y={600 + random(`cy${i}`) * 700 + Math.cos(f / 4 + i) * 20} f={f} i={i} />
      ))}
      <Titulo text="FUMIGAR Y SECAR CHARCOS" top={250} size={54} at={0} color="#FFFFFF" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 350, display: "flex", justifyContent: "center" }}>
        <div style={{ background: INK, color: CREMA, fontFamily: typewriter, fontWeight: 800, fontSize: 44, padding: "8px 24px" }}>mosquitos: {n}</div>
      </div>
      <Sello text="1906: SIN FIEBRE AMARILLA" x={540} y={560} at={fin - 2} color={PAN} rot={-4} size={46} />
      <Grain />
    </AbsoluteFill>
  );
};

// 10 · Las esclusas: corte animado (todo el proceso, sin cortes)
const SEA_Y = 1250; // sea level (world y)
const STEP = 120; // one lock step (≈ 8,7 m)
const LAKE_Y = SEA_Y - 3 * STEP; // 26 m
const CH = 250; // chamber width
const XL = 380; // first chamber on the Atlantic side
const XLAKE0 = XL + 3 * CH;
const XLAKE1 = XLAKE0 + 760;
const XEND = XLAKE1 + 3 * CH;
const levelY = (lvl: number) => SEA_Y - lvl * STEP;
const Escalera: React.FC = () => {
  const f = useCurrentFrame();
  const W = (w: string, nth = 1) => wordAt(9, "usa", w, nth);
  const entra = W("entra");
  const compuerta = W("compuerta");
  const sube = W("sube");
  const ella = W("ella");
  const lago = W("lago");
  const cruza = W("cruza");
  const baja = W("baja");
  // Ship keyframes: [frame, x, level]
  const K: [number, number, number][] = [
    [0, 200, 0],
    [entra, 200, 0],
    [entra + 24, XL + CH / 2, 0],
    [sube, XL + CH / 2, 0],
    [sube + 26, XL + CH / 2, 1],
    [ella, XL + CH / 2 + 0.01, 1],
    [ella + 12, XL + 1.5 * CH, 1],
    [ella + 26, XL + 1.5 * CH, 2],
    [ella + 38, XL + 2.5 * CH, 2],
    [ella + 52, XL + 2.5 * CH, 3],
    [Math.max(lago, ella + 60), XLAKE0 + 160, 3],
    [cruza, XLAKE0 + 220, 3],
    [Math.min(cruza + 40, baja - 10), XLAKE1 - 60, 3],
    [baja - 8, XLAKE1 - 40, 3],
    [baja, XLAKE1 + CH / 2, 3],
    [baja + 7, XLAKE1 + CH / 2, 2],
    [baja + 13, XLAKE1 + 1.5 * CH, 2],
    [baja + 20, XLAKE1 + 1.5 * CH, 1],
    [baja + 26, XLAKE1 + 2.5 * CH, 1],
    [baja + 33, XLAKE1 + 2.5 * CH, 0],
    [baja + 60, XEND + 220, 0],
  ];
  const frames = K.map((k) => k[0]);
  for (let i = 1; i < frames.length; i++) if (frames[i] <= frames[i - 1]) frames[i] = frames[i - 1] + 1;
  const sx = interpolate(f, frames, K.map((k) => k[1]), clamp);
  const lv = interpolate(f, frames, K.map((k) => k[2]), clamp);
  const shipY = levelY(lv);
  const cam = Math.max(0, Math.min(XEND + 400 - 1080, sx - 540));
  // Water level in each chamber (Atlantic side 0..2, Pacific side 3..5).
  const inCh = (x0: number) => sx > x0 && sx < x0 + CH;
  const chLevel = (i: number) => {
    const x0 = i < 3 ? XL + i * CH : XLAKE1 + (i - 3) * CH;
    if (inCh(x0)) return lv;
    if (i < 3) return sx > x0 + CH ? i + 1 : i; // waits low until the ship comes, then stays high
    const j = i - 3; // Pacific side: high before, low after
    return sx > x0 + CH ? 2 - j : 3 - j;
  };
  const gateX = [XL, XL + CH, XL + 2 * CH, XL + 3 * CH, XLAKE1, XLAKE1 + CH, XLAKE1 + 2 * CH, XLAKE1 + 3 * CH];
  const gateClosed = (gx: number) => Math.abs(sx - gx) > 70;
  const closedAt = interpolate(f, [compuerta - 2, compuerta + 8], [0, 1], clamp);
  const ground = (x: number) => {
    if (x < XL) return 0;
    if (x < XLAKE0) return Math.floor((x - XL) / CH) + 0;
    if (x < XLAKE1) return 3;
    if (x < XEND) return 2 - Math.floor((x - XLAKE1) / CH);
    return 0;
  };
  const tag = (txt: string, x: number, y: number, at: number, color = "#FFFFFF", size = 40) => {
    const q = interpolate(f, [at, at + 8], [0, 1], clamp);
    return (
      <div style={{ position: "absolute", left: x - cam, top: y, translate: "-50% -50%", opacity: q, fontFamily: typewriter, fontWeight: 800, fontSize: size, color, whiteSpace: "pre", textAlign: "center", ...outline(6) }}>
        {txt}
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #8FC6DA 0%, #CFE6EC 55%, #E9E2CC 100%)", overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${-cam},0)`}>
          {/* hills in the back */}
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse key={i} cx={i * 420 + 100} cy={LAKE_Y - 40} rx={360} ry={180 + (i % 3) * 50} fill={i % 2 ? "#3F8A57" : SELVA} />
          ))}
          {/* sea left and right */}
          <rect x={-400} y={SEA_Y} width={XL + 400} height={900} fill={AGUA} />
          <rect x={XEND} y={SEA_Y} width={1200} height={900} fill={AGUA} />
          {/* lake */}
          <rect x={XLAKE0} y={LAKE_Y} width={XLAKE1 - XLAKE0} height={900} fill={AGUA} />
          {/* chambers water */}
          {Array.from({ length: 6 }, (_, i) => {
            const x0 = i < 3 ? XL + i * CH : XLAKE1 + (i - 3) * CH;
            const y = levelY(chLevel(i));
            return <rect key={i} x={x0} y={y} width={CH} height={1900 - y} fill={AGUA} />;
          })}
          {/* concrete steps (the floor of each chamber) */}
          {Array.from({ length: 6 }, (_, i) => {
            const x0 = i < 3 ? XL + i * CH : XLAKE1 + (i - 3) * CH;
            const floor = (i < 3 ? i : 5 - i) === 0 ? SEA_Y + 140 : levelY(i < 3 ? i : 5 - i) + 140;
            return <rect key={`f${i}`} x={x0} y={floor} width={CH} height={1900 - floor} fill="#8C8577" />;
          })}
          <rect x={XLAKE0} y={LAKE_Y + 160} width={XLAKE1 - XLAKE0} height={900} fill="#7A6E58" />
          <rect x={-400} y={SEA_Y + 160} width={XL + 400} height={900} fill="#7A6E58" />
          <rect x={XEND} y={SEA_Y + 160} width={1200} height={900} fill="#7A6E58" />
          {/* walls between chambers (top = higher of the two sides) */}
          {gateX.map((gx, i) => {
            const top = levelY(Math.max(ground(gx - 1), ground(gx + 1))) - 40;
            const closed = gateClosed(gx) && !(i === 0 && f < compuerta) ? (i === 0 ? closedAt : 1) : 0;
            return (
              <g key={i}>
                <rect x={gx - 12} y={top} width={24} height={1900 - top} fill="#5B5346" opacity={0.18 + 0.82 * closed} />
                {closed ? <rect x={gx - 18} y={top} width={36} height={22} fill={COL} /> : null}
              </g>
            );
          })}
          {/* ship */}
          <g transform={`translate(${sx},${shipY})`}>
            <path d="M -150 -10 L 150 -10 L 120 50 L -130 50 Z" fill="#C8392F" stroke={INK} strokeWidth={6} />
            <rect x={-120} y={-80} width={180} height={70} fill="#F4F1EA" stroke={INK} strokeWidth={6} />
            <rect x={70} y={-120} width={40} height={110} fill="#2E3A44" stroke={INK} strokeWidth={6} />
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={-104 + k * 40} y={-64} width={22} height={22} fill="#7FB7D6" />
            ))}
          </g>
        </g>
      </svg>
      {/* height ruler at the lake */}
      {(() => {
        const q = interpolate(f, [lago - 6, lago + 10], [0, 1], { ...clamp, easing: ease });
        const x = XLAKE0 + 60 - cam;
        return q > 0 ? (
          <div style={{ position: "absolute", left: x, top: LAKE_Y, height: 3 * STEP * q, width: 0, borderLeft: `8px solid ${INK}` }}>
            <div style={{ position: "absolute", left: 18, top: 3 * STEP * 0.5 - 40, fontFamily: serif, fontWeight: 800, fontSize: 80, color: PAN, whiteSpace: "nowrap", ...outline(6) }}>26 m</div>
          </div>
        ) : null;
      })()}
      {tag("ATLÁNTICO", 190, SEA_Y + 80, 0)}
      {tag("ESCLUSA\n1", XL + CH / 2, 470, entra, COL, 38)}
      {tag("ESCLUSA\n2", XL + 1.5 * CH, 470, ella, COL, 38)}
      {tag("ESCLUSA\n3", XL + 2.5 * CH, 470, ella + 26, COL, 38)}
      {tag("LAGO GATÚN", (XLAKE0 + XLAKE1) / 2 + 80, LAKE_Y + 90, lago, "#FFFFFF", 46)}
      {tag("PACÍFICO", XEND + 220, SEA_Y + 80, baja + 20)}
      {f < baja - 8 ? tag("¡SUBE!", sx, shipY - 230, sube, PAN, 64) : tag("¡BAJA!", sx, shipY - 230, baja - 8, PAN, 64)}
      <Titulo text="UNA ESCALERA DE AGUA" top={240} size={62} at={0} color="#FFFFFF" />
      <Grain />
    </AbsoluteFill>
  );
};
const Genialidad: React.FC = () => (
  <Archivo k="gatun" s0={1.05} s1={1.2} pos="50% 50%" sepia={0.3} dark={0.2}>
    <Titulo text="LA GENIALIDAD" top={260} size={110} at={0} color={COL} />
    <Maquina lines={["el canal no va a nivel del mar"]} top={400} size={48} align="center" at={wordAt(9, "", "canal") - 2} />
  </Archivo>
);

// 11 · Apertura
const Ancon: React.FC = () => (
  <Ancha k="ancon" top={430} h={860} zoom={[1, 1.12]}>
    <Sello text="15 · AGO · 1914" x={540} y={320} at={0} color={CREMA} rot={-3} size={60} />
    <Titulo text="VAPOR ANCÓN" top={1330} size={92} at={wordAt(10, "", "ancón") - 4} color={COL} />
    <Maquina lines={["primer cruce oficial"]} top={1440} size={46} align="center" at={wordAt(10, "", "cruce") - 2} />
  </Ancha>
);
const Hoy: React.FC = () => {
  const f = useCurrentFrame();
  const h = interpolate(f, [6, 60], [0, 10], { ...clamp, easing: ease });
  return (
    <Archivo k="miraflores" s0={1.1} s1={1.25} pos="50% 50%" sepia={0.2} dark={0.3}>
      <Titulo text="HOY" top={250} size={130} at={0} color={COL} />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 360, height: 360, borderRadius: "50%", background: CREMA, border: `14px solid ${INK}`, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 12, height: 140, background: PAN, transformOrigin: "50% 0%", translate: "-50% 0", rotate: `${180 + h * 30}deg` }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 30, height: 30, borderRadius: 15, background: INK, translate: "-50% -50%" }} />
      </div>
      <Titulo text="8 A 10 HORAS" top={1050} size={110} at={wordAt(10, "hoy", "8") - 4} />
      <Maquina lines={["de un océano al otro · unos 80 km"]} top={1180} size={44} align="center" at={wordAt(10, "hoy", "horas")} color={CREMA} />
    </Archivo>
  );
};

// 12 · Lo prometido: Halliburton
const Abre36: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #1A120A 0%, #34261A 100%)" }}>
    <Titulo text="¿Y LOS 36 CENTAVOS?" top={220} size={86} at={0} color={COL} />
    <Recibo at={-20} />
    <Grain />
  </AbsoluteFill>
);
const Halliburton: React.FC = () => (
  <Archivo k="halliburton" s0={1.05} s1={1.15} pos="50% 25%" dark={0.3}>
    <Sello text="1928" x={540} y={320} at={0} color={CREMA} rot={-4} size={80} />
    <Titulo text="RICHARD HALLIBURTON" top={1000} size={64} at={wordAt(11, "en", "richard") - 4} color={COL} />
    <Titulo text="…¡NADANDO!" top={1110} size={110} at={wordAt(11, "en", "nadando") - 4} />
  </Archivo>
);
const Peaje: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [4, 26], [0, -10], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1A120A 0%, #34261A 100%)" }}>
      <Titulo text="LE COBRARON POR PESO" top={230} size={60} at={0} color={CREMA} />
      {/* balance: a swimmer vs a ship */}
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% 0", width: 760, height: 10, background: CREMA, rotate: `${tilt}deg` }}>
        <div style={{ position: "absolute", left: -20, top: -120, fontSize: 110 }}>🏊</div>
        <div style={{ position: "absolute", right: -30, top: -140, fontSize: 130, opacity: 0.45 }}>🚢</div>
      </div>
      <div style={{ position: "absolute", left: 528, top: 530, width: 24, height: 160, background: CREMA }} />
      <div style={{ scale: "0.82", position: "absolute", inset: 0, translate: "0 300px" }}>
        <Recibo at={wordAt(11, "le", "pagó") - 30} name="R. Halliburton (nadador)" nameAt={wordAt(11, "le", "pagó") - 20} />
      </div>
      <Sello text="EL MÁS BARATO DE LA HISTORIA" x={540} y={1370} at={wordAt(11, "le", "peaje") - 2} color={PAN} rot={-4} size={40} />
      <Grain />
    </AbsoluteFill>
  );
};

// 13 · Colombia
const Cheque: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [2, 16], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #101A26 0%, #22324A 100%)" }}>
      <Titulo text="1921" top={250} size={130} at={0} color={COL} />
      <div style={{ position: "absolute", left: 80, right: 80, top: 560, height: 420, background: "#E9F0E4", border: "6px solid #6C8A68", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", rotate: "-3deg", opacity: p, translate: `${(1 - p) * -300}px 0`, padding: "30px 40px", boxSizing: "border-box", fontFamily: typewriter, color: INK }}>
        <div style={{ fontSize: 32, fontWeight: 800 }}>PÁGUESE A: República de Colombia</div>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 112, marginTop: 30, color: "#2F5E2B" }}>US$ 25.000.000</div>
        <div style={{ fontSize: 28, fontWeight: 700, marginTop: 30 }}>Tratado Urrutia-Thomson</div>
      </div>
      <Grain />
    </AbsoluteFill>
  );
};
const Reconoce: React.FC = () => (
  <Mapa from={REGION} paint={{ Colombia: { color: COL, at: -20 }, Panama: { color: PAN, at: -20 } }} labels={[{ t: "COLOMBIA", ll: [-73.5, 4.2], at: -20, size: 60, color: COL }, { t: "PANAMÁ", ll: [-80.3, 8.0], at: -20, size: 52 }]}>
    <Sello text="RECONOCIDA" x={600} y={1180} at={4} color="#7BD38F" rot={-6} size={70} />
    <Maquina lines={["Colombia reconoce a Panamá"]} top={300} size={52} align="center" at={0} color={CREMA} />
  </Mapa>
);

// 14 · El canal pasa a Panamá
const Cal1999: React.FC = () => <Calendario mes="DICIEMBRE" dia="31" anio="1999 · 12:00 m." sub="el canal pasa a manos de Panamá" color={PAN} />;
const Entrega: React.FC = () => (
  <Mapa
    from={CANAL_V}
    to={{ ...CANAL_V, scale: 56000 }}
    dur={60}
    paint={{ Panama: { color: PAN, at: 0 } }}
    rutas={[{ pts: CANAL, at: 2, dur: 30, color: AGUA, width: 26 }]}
    labels={[
      { t: "ATLÁNTICO", ll: [-79.95, 9.42], at: 6, size: 34 },
      { t: "PACÍFICO", ll: [-79.5, 8.86], at: 10, size: 34 },
    ]}
  >
    <Titulo text="DE PANAMÁ" top={250} size={120} at={wordAt(13, "pasó", "panamá") - 4} color="#FFD2C8" />
  </Mapa>
);

// 15 · Regalo: la mini guía
const Guia: React.FC = () => {
  const f = useCurrentFrame();
  const shot = wordAt(14, "", "tómale");
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1A120A 0%, #34261A 100%)" }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 150, fontFamily: serif, fontWeight: 800, fontSize: 74, color: "#FFFFFF", lineHeight: 1 }}>Ver los barcos</div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 238, fontFamily: typewriter, fontWeight: 800, fontSize: 40, color: COL }}>en el Canal de Panamá</div>
      <Ficha reveal at={4} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 1280, fontFamily: sans, fontWeight: 600, fontSize: 26, color: "rgba(244,230,200,0.8)" }}>Datos de visitcanaldepanama.com (17-XII-2026). Pueden cambiar: confírmalos antes de ir.</div>
      <div style={{ position: "absolute", left: 800, top: 380, translate: "-50% -50%", rotate: "-5deg", whiteSpace: "nowrap", opacity: interpolate(f, [shot, shot + 6], [0, 1], clamp), background: COL, color: INK, fontFamily: typewriter, fontWeight: 800, fontSize: 38, padding: "6px 22px" }}>
        📸 ¡tómale captura!
      </div>
    </AbsoluteFill>
  );
};

// 16 · Pregunta
const Pregunta: React.FC = () => (
  <Mapa from={REGION} paint={UNIDOS(-20)} labels={[{ t: "?", ll: [-80.0, 8.9], at: 6, size: 240, color: PAN }]}>
    <Titulo text="SI COLOMBIA" top={250} size={100} at={0} />
    <Titulo text="HUBIERA FIRMADO…" top={370} size={84} at={wordAt(15, "", "firmado") - 4} color={COL} />
  </Mapa>
);
const Voto: React.FC = () => {
  const f = useCurrentFrame();
  const q = (at: number) => interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1A120A 0%, #2E2214 100%)" }}>
      <Titulo text="¿EL CANAL SERÍA" top={360} size={96} at={-10} />
      <Titulo text="COLOMBIANO HOY?" top={480} size={96} at={-6} color={COL} />
      {[["SÍ", COL, 300, 6], ["NO", PAN, 780, 10]].map(([t, c, x, at]) => (
        <div key={t as string} style={{ position: "absolute", left: x as number, top: 850, translate: "-50% 0", width: 320, height: 300, scale: String(q(at as number)), border: `10px solid ${c}`, borderRadius: 24, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: serif, fontWeight: 800, fontSize: 150, color: c as string }}>
          {t}
        </div>
      ))}
      <Maquina lines={["te leo en los comentarios 👇"]} top={1240} size={50} align="center" at={wordAt(15, "te", "comentarios") - 10} color={CREMA} />
      <Grain />
    </AbsoluteFill>
  );
};

// 17 · Cierre
const Siguenos: React.FC = () => (
  <Archivo k="mula" s0={1.08} s1={1.22} pos="50% 50%" sepia={0.2} dark={0.3}>
    <Titulo text="SÍGUENOS" top={300} size={140} at={0} color={COL} />
    <Maquina lines={["para más historias como esta"]} top={470} size={50} align="center" at={6} />
  </Archivo>
);
const VerBarcos: React.FC = () => (
  <Archivo k="miraflores" s0={1.2} s1={1.35} pos="40% 50%" sepia={0.2} dark={0.25}>
    <Titulo text="VE LOS BARCOS SUBIR" top={300} size={68} at={0} />
    <Maquina lines={["con tus propios ojos"]} top={420} size={52} align="center" at={6} color={COL} />
  </Archivo>
);
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
    <div style={{ position: "absolute", left: 60, right: 60, top: 1230, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 54, color: "#FFFFFF", lineHeight: 1.15 }}>Panamá, con un viaje a tu medida</div>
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

export const ZenCanalPanama = makeSerieVideo({
  voice,
  voiceFolder: DIR,
  rate: RATE,
  listOf: 1,
  giftStep: 14,
  music: "music/mystery.mp3",
  Badge: () => null,
  cycle: ["cut", "zoom", "slide", "flash", "whip", "iris", "wipe", "page", "cut", "zoom", "push"],
  brand: { Bug, highlight: COL, captionBox: "rgba(20,14,8,0.84)", base: "#1A120A" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [HookBarco, EraColombia], ["porque"]) },
    { name: "Bucle", shots: shotsOf(1, [Promesa], []) },
    { name: "El atajo", shots: shotsOf(2, [Hornos, Atajo], ["un"]) },
    { name: "Los franceses", shots: shotsOf(3, [LosFranceses, Lesseps, Fiebre, Quiebra], ["con", "pero", "en"]) },
    { name: "El no", shots: shotsOf(4, [Oferta, SenadoNo], ["pero"]) },
    { name: "La separación", shots: shotsOf(5, [Cal1903, Separa, Nashville, Bloqueo], ["panamá", "y", "para"]) },
    { name: "El francés", shots: shotsOf(6, [Cal18, Quien, Bunau], ["y", "un"]) },
    { name: "Promesa", shots: shotsOf(7, [Guarda], []) },
    { name: "Mosquitos", shots: shotsOf(8, [Pala1904, Mosquito, Gorgas, Charcos], ["pero", "médico", "para"]) },
    { name: "Esclusas", shots: shotsOf(9, [Genialidad, Escalera], ["usa"]) },
    { name: "Apertura", shots: shotsOf(10, [Ancon, Hoy], ["hoy"]) },
    { name: "Lo prometido", shots: shotsOf(11, [Abre36, Halliburton, Peaje], ["en", "le"]) },
    { name: "Colombia", shots: shotsOf(12, [Cheque, Reconoce], ["y"]) },
    { name: "Panamá", shots: shotsOf(13, [Cal1999, Entrega], ["pasó"]) },
    { name: "Regalo", hold: 90, shots: shotsOf(14, [Guia], [], 3) },
    { name: "Pregunta", shots: shotsOf(15, [Pregunta, Voto], ["el"]) },
    { name: "Cierre", shots: shotsOf(16, [Siguenos, VerBarcos, Contacto], ["y", "en"], 3) },
  ],
});

// ---------- Portada (cuadro 0): foto real llamativa + título ----------
export const MiniZenCanalPanama: React.FC = () => (
  <AbsoluteFill style={{ background: "#1A120A" }}>
    <Img src={staticFile(img("barco"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%", filter: "contrast(1.1)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,8,2,0.88) 0%, rgba(14,8,2,0.15) 42%, rgba(14,8,2,0.15) 70%, rgba(14,8,2,0.88) 100%)" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 190, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 120, lineHeight: 1, color: "#FFFFFF", ...outline(8) }}>
      ¿Cómo perdió
      <br />
      <span style={{ color: COL, fontSize: 170 }}>Colombia</span>
      <br />
      el Canal?
    </div>
    <div style={{ position: "absolute", left: 40, right: 40, top: 640, textAlign: "center", fontFamily: typewriter, fontWeight: 800, fontSize: 58, color: CREMA, textShadow: "0 3px 12px #000" }}>Panamá era Colombia</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1520, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: "6px solid #FFFFFF" }}>
        <Logo size={120} />
      </div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: "#FFFFFF", ...outline(6) }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
