// «Las piezas no encajan», drawn in the Transit Map style of Lemo-Opuscar (styles/transit-map/STYLE.md,
// adapted for our own film, as its licence allows): a metro schematic printed on a sheet of paper lying on a
// dark table, lines only at 0°/45°/90°, white stops, a pen tip with a soft halo that draws each line, and a
// perspective camera that rides the tip, tilts low and pulls back. Our trip is the network: the flight
// line reaches the airport at night, the hotel line runs far away, and the walking path never reaches it.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { sans } from "../../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const PAPER = "#F2EEE5";
const INK = "#1B1C1E";
const GREY = "#4A4740";
const RED = "#E3002B"; // the story's accent: the flight
const NAVY = "#24346E"; // the hotel line
const WATER = "#BCD6EA";
const WATER_EDGE = "#8FB5D6";
const G = 80; // grid step in sheet pixels
const SW = 1600;
const SH = 2400;

type P = [number, number];
const FLIGHT: P[] = [[400, 520], [400, 900], [800, 1300], [800, 1500]];
const HOTEL: P[] = [[1300, 620], [1300, 1100], [1220, 1180], [1220, 1900]];
const WALK: P[] = [[800, 1500], [800, 1660], [960, 1820], [1040, 1820]];
const len = (pts: P[]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
const pointAt = (pts: P[], d: number): P => {
  let rest = d;
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (rest <= seg) {
      const t = rest / seg;
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
    }
    rest -= seg;
  }
  return pts[pts.length - 1];
};
// Polyline with rounded corners (fillet radius 0.34 G), as the style asks.
const path = (pts: P[]) => {
  const r = 0.34 * G;
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
    const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const l2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    const p1: P = [b[0] - ((b[0] - a[0]) / l1) * r, b[1] - ((b[1] - a[1]) / l1) * r];
    const p2: P = [b[0] + ((c[0] - b[0]) / l2) * r, b[1] + ((c[1] - b[1]) / l2) * r];
    d += ` L ${p1[0]} ${p1[1]} Q ${b[0]} ${b[1]} ${p2[0]} ${p2[1]}`;
  }
  const z = pts[pts.length - 1];
  return `${d} L ${z[0]} ${z[1]}`;
};

const Line: React.FC<{ pts: P[]; color: string; p: number; width?: number }> = ({ pts, color, p, width = 0.15 * G }) => {
  const L = len(pts) * 1.02;
  return <path d={path(pts)} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${L * p} ${L}`} />;
};
const Tip: React.FC<{ pts: P[]; color: string; p: number }> = ({ pts, color, p }) => {
  if (p <= 0 || p >= 1) return null;
  const [x, y] = pointAt(pts, len(pts) * p);
  return (
    <g>
      <circle cx={x} cy={y} r={0.8 * G} fill={`url(#halo-${color.slice(1)})`} />
      <circle cx={x} cy={y} r={0.11 * G + 0.05 * G} fill={color} />
      <circle cx={x} cy={y} r={0.11 * G} fill="#FFFFFF" />
    </g>
  );
};
const Stop: React.FC<{ x: number; y: number; color: string; on: number; name: string; side?: "left" | "right"; big?: boolean }> = ({ x, y, color, on, name, side = "right", big }) => (
  <g opacity={on}>
    {big ? <circle cx={x} cy={y} r={0.15 * G} fill="#FFFFFF" stroke={INK} strokeWidth={0.06 * G} /> : <circle cx={x} cy={y} r={0.085 * G} fill="#FFFFFF" stroke={color} strokeWidth={0.046 * G} />}
    <text x={side === "right" ? x + 0.35 * G : x - 0.35 * G} y={y + 0.13 * G} textAnchor={side === "right" ? "start" : "end"} fontFamily={sans} fontWeight={800} fontSize={0.62 * G} fill={INK}>
      {name}
    </text>
  </g>
);
const Bullet: React.FC<{ x: number; y: number; color: string; text: string }> = ({ x, y, color, text }) => (
  <g>
    <circle cx={x} cy={y} r={0.25 * G * 1.6} fill={color} />
    <text x={x} y={y + 0.15 * G} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={0.38 * G} fill="#FFFFFF">
      {text}
    </text>
  </g>
);

export type MetroShot = "intro" | "vuelo" | "hotel" | "hueco";
// Camera per shot: the point of the sheet at the centre of the screen, the zoom and the tilt (degrees).
const CAM: Record<MetroShot, { from: [number, number, number, number]; to: [number, number, number, number] }> = {
  intro: { from: [800, 1250, 0.55, 8], to: [800, 1200, 0.62, 22] },
  vuelo: { from: [400, 560, 1.25, 38], to: [780, 1460, 1.05, 30] },
  hotel: { from: [1250, 900, 0.8, 30], to: [1000, 1350, 0.62, 18] },
  hueco: { from: [900, 1600, 1.0, 42], to: [960, 1760, 1.3, 50] },
};

export const Metro: React.FC<{ shot: MetroShot; dur: number }> = ({ shot, dur }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: ease });
  const c = CAM[shot];
  const [cx, cy, zoom, tilt] = c.from.map((v, i) => v + (c.to[i] - v) * t);
  const before = { intro: 0, vuelo: 1, hotel: 2, hueco: 3 }[shot];
  const draw = (k: number, a: number, b: number) => (before > k ? 1 : before < k ? 0 : interpolate(f, [a, b], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) }));
  const pF = draw(1, 4, dur * 0.8);
  const pH = draw(2, 2, dur * 0.75);
  const pW = draw(3, 6, dur * 0.55);
  const stamp = shot === "hueco" ? interpolate(f, [dur * 0.55, dur * 0.55 + 6], [2.4, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.5) }) : 0;
  const pulse = 1 + 0.35 * Math.abs(Math.sin(f / 6));
  const shake = shot === "hueco" && f > dur * 0.55 && f < dur * 0.55 + 10 ? Math.sin(f * 3) * 6 : 0;
  return (
    <AbsoluteFill style={{ background: "#1B1918", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, perspective: 1500, perspectiveOrigin: "50% 40%" }}>
        <div
          style={{
            position: "absolute",
            left: 540 - cx + shake,
            top: 960 - cy,
            width: SW,
            height: SH,
            transformOrigin: `${cx}px ${cy}px`,
            transform: `rotateX(${tilt}deg) scale(${zoom})`,
            boxShadow: "0 0 0 2px rgba(0,0,0,0.2), 0 30px 80px rgba(0,0,0,0.7)",
          }}
        >
          <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`} style={{ display: "block" }}>
            <defs>
              <filter id="papel" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={3} seed={4} result="nube" />
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={9} result="diente" />
                <feColorMatrix in="nube" type="matrix" values="0 0 0 0 0.95  0 0 0 0 0.93  0 0 0 0 0.89  0 0 0 0.06 0" result="n" />
                <feColorMatrix in="diente" type="matrix" values="0 0 0 0 0.3  0 0 0 0 0.28  0 0 0 0 0.25  0 0 0 0.09 0" result="d" />
                <feMerge>
                  <feMergeNode in="n" />
                  <feMergeNode in="d" />
                </feMerge>
              </filter>
              {[RED, NAVY, "#5A5650"].map((col) => (
                <radialGradient key={col} id={`halo-${col.slice(1)}`}>
                  <stop offset="0%" stopColor={col} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={col} stopOpacity={0} />
                </radialGradient>
              ))}
              <linearGradient id="luz" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.07} />
                <stop offset="100%" stopColor="#000000" stopOpacity={0.07} />
              </linearGradient>
            </defs>
            <rect width={SW} height={SH} fill={PAPER} />
            <rect width={SW} height={SH} filter="url(#papel)" />
            {/* sea, edges on the eight directions */}
            <path d="M 0 1980 L 420 1980 L 760 2320 L 760 2400 L 0 2400 Z" fill={WATER} stroke={WATER_EDGE} strokeWidth={0.05 * G} />
            <text x={150} y={2200} fontFamily={sans} fontWeight={700} fontStyle="italic" fontSize={0.5 * G} fill="#5F88AD">
              Mar
            </text>
            {/* cartouche */}
            <rect x={520} y={150} width={560} height={190} fill="none" stroke={INK} strokeWidth={0.06 * G} />
            <text x={800} y={240} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={0.9 * G} letterSpacing={6} fill={INK}>
              TU VIAJE
            </text>
            <text x={800} y={305} textAnchor="middle" fontFamily={sans} fontWeight={600} fontSize={0.36 * G} fill={GREY}>
              planeado por tu cuenta
            </text>
            {/* the flight line */}
            <Line pts={FLIGHT} color={RED} p={pF} />
            <Bullet x={250} y={520} color={RED} text="✈" />
            <Stop x={400} y={520} color={RED} on={pF > 0 ? 1 : 0.25} name="Medellín" big />
            <Stop x={400} y={900} color={RED} on={pF > 0.25 ? 1 : 0.15} name="Escala" />
            <Stop x={800} y={1500} color={RED} on={pF > 0.97 ? 1 : 0.12} name="Aeropuerto" side="left" big />
            {/* night arrival: a moon and the hour, printed */}
            <g opacity={pF > 0.97 ? 1 : 0}>
              <circle cx={460} cy={1600} r={0.32 * G} fill={INK} />
              <circle cx={478} cy={1588} r={0.3 * G} fill={PAPER} />
              <text x={500} y={1615} fontFamily={sans} fontWeight={700} fontSize={0.6 * G} fill={GREY}>
                llegas de noche
              </text>
            </g>
            {/* the hotel line, far away */}
            <Line pts={HOTEL} color={NAVY} p={pH} />
            <Bullet x={1300} y={480} color={NAVY} text="H" />
            <Stop x={1300} y={620} color={NAVY} on={pH > 0 ? 1 : 0.2} name="Centro" side="left" />
            <Stop x={1220} y={1400} color={NAVY} on={pH > 0.55 ? 1 : 0.15} name="Playa" side="left" />
            <Stop x={1220} y={1900} color={NAVY} on={pH > 0.97 ? 1 : 0.12} name="Tu hotel" big />
            {/* walking path that never arrives */}
            {WALK.slice(1).flatMap((_, i) => {
              const a = WALK[i];
              const b = WALK[i + 1];
              const n = Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / (0.25 * G));
              return Array.from({ length: n }, (_, k) => {
                const d = (len(WALK.slice(0, i + 1)) + (k / n) * Math.hypot(b[0] - a[0], b[1] - a[1])) / len(WALK);
                const x = a[0] + ((b[0] - a[0]) * k) / n;
                const y = a[1] + ((b[1] - a[1]) * k) / n;
                return d <= pW ? <circle key={`${i}-${k}`} cx={x} cy={y} r={0.06 * G} fill={INK} /> : null;
              });
            })}
            <Tip pts={FLIGHT} color={RED} p={pF} />
            <Tip pts={HOTEL} color={NAVY} p={pH} />
            <Tip pts={WALK} color="#5A5650" p={pW} />
            {/* "you are here" */}
            {before >= 1 || pF > 0.97 ? (
              <g>
                <circle cx={800} cy={1500} r={0.17 * G * pulse * 2} fill="none" stroke={RED} strokeWidth={4} opacity={0.6} />
                <circle cx={800} cy={1500} r={0.17 * G} fill={RED} stroke="#FFFFFF" strokeWidth={0.04 * G} />
              </g>
            ) : null}
            {/* where the path stops */}
            {pW > 0.98 ? (
              <text x={1080} y={1840} fontFamily={sans} fontWeight={800} fontSize={1.1 * G} fill={RED}>
                ?
              </text>
            ) : null}
            {stamp > 0 ? (
              <g transform={`translate(1000 1560) rotate(-12) scale(${stamp})`} opacity={interpolate(stamp, [1, 2.4], [0.92, 0])}>
                <rect x={-330} y={-80} width={660} height={160} rx={18} fill="none" stroke={RED} strokeWidth={14} />
                <text x={0} y={30} textAnchor="middle" fontFamily={sans} fontWeight={900} fontSize={84} letterSpacing={4} fill={RED}>
                  SIN CONEXIÓN
                </text>
              </g>
            ) : null}
            <rect width={SW} height={SH} fill="url(#luz)" />
          </svg>
        </div>
      </div>
      {/* shallow focus: the far and near edges of the frame go soft */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 380, backdropFilter: "blur(5px)", WebkitMaskImage: "linear-gradient(180deg, #000 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 300, backdropFilter: "blur(4px)", WebkitMaskImage: "linear-gradient(0deg, #000 0%, transparent 100%)" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
