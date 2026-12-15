// Zen Travel Medellín · "¿Cuál es el país que más trabaja en el mundo?" — STYLE C (tipografía en
// movimiento), 2026-12-15. Pedido del usuario. Top 5 por horas semanales reales (OIT, estimaciones
// modeladas 2025), con el mito de Japón a mitad del conteo, el 1 (Bután, el país que mide la
// felicidad) y el puesto de Colombia. Bucle: al final se llevan la tabla de horas de 10 países.
// Cifras verificadas en voz-zen-trabajo.json.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-50m.json";
import { Logo } from "../components/Logo";
import { sans } from "../fonts";
import voice from "../voiceover-zen-trabajo.json";
import { FlatBadge, heavy, Icon, K, Label, Slam, Stretch } from "../estilos/tipo";
import { makeSerieVideo } from "../tanosoft/serie/SerieTemplate";
import type { SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const RATE = 1.2;
const DIR = "zen-trabajo";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);

// ---------- Voice timing ----------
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
// Frame (inside the shot that starts at word `from`) where word `w` is said.
const wordAt = (i: number, from: string, w: string) => {
  const ws = WORDS[i];
  const a = from ? ws.findIndex((x) => bare(x.w) === from.toLowerCase()) : 0;
  const b = ws.findIndex((x, k) => k > a && bare(x.w) === w.toLowerCase());
  if (b < 0) return 0;
  return Math.round(((ws[b].start - (a >= 0 ? ws[a].start : 0)) / RATE) * 30);
};

// ---------- Credits ----------
const CREDITS: Record<string, string> = {
  shibuya: "Kakidai · CC BY-SA 4.0 · Wikimedia Commons",
  shibuya2: "Kakidai · CC BY-SA 4.0 · Wikimedia Commons",
  taktsang: "Bernard Gagnon · CC BY-SA 3.0 · Wikimedia Commons",
  thimphu: "juandazeng · CC BY 2.0 · Wikimedia Commons",
  lesoto: "Martina Buchmann Schärli · CC BY-SA · Wikimedia Commons",
  santotome: "«Sao tome fort» · CC BY-SA · Wikimedia Commons",
  petra: "Mustang Joe · CC0 · Wikimedia Commons",
  brazzaville: "«Brazzaville bird eye view» · CC BY · Wikimedia Commons",
  medellin: "jduquetr · CC BY 2.0 · Wikimedia Commons",
};
const Credit: React.FC<{ k?: string; text?: string }> = ({ k, text }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.9)", textShadow: "0 2px 6px #000" }}>
    {k ? `📷 ${CREDITS[k]}` : text}
  </div>
);
const OIT = "Fuente: OIT · horas reales por semana, 2025";

// ---------- Photos ----------
// Full-bleed photo with a slow push-in and a dark gradient so the words read.
const PhotoBg: React.FC<{ k: string; pos?: string; dark?: number; children?: React.ReactNode }> = ({ k, pos = "50% 50%", dark = 0.45, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: K.black, overflow: "hidden" }}>
      <Img src={staticFile(`${DIR}/${k}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(1.04 + f * 0.0012) }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dark}) 0%, rgba(0,0,0,${dark * 0.4}) 45%, rgba(0,0,0,${dark + 0.2}) 100%)` }} />
      {children}
      <Credit k={k} />
    </AbsoluteFill>
  );
};
// Photo in a flat panel (top part of the screen) that wipes in.
const PhotoPanel: React.FC<{ k: string; y: number; h: number; pos?: string; at?: number }> = ({ k, y, h, pos = "50% 50%", at = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 7], [0, 100], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, height: h, overflow: "hidden", clipPath: `inset(0 ${100 - p}% 0 0)` }}>
      <Img src={staticFile(`${DIR}/${k}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(1.08 - f * 0.0008) }} />
    </div>
  );
};

// ---------- Counter (number that rolls up) ----------
const Count: React.FC<{ to: number; dec?: number; x?: number; y: number; size: number; color?: string; at?: number; suffix?: string; prefix?: string; outline?: string }> = ({ to, dec = 0, x = 540, y, size, color = K.white, at = 0, suffix = "", prefix = "", outline }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = interpolate(f, [at, at + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const v = (to * t).toFixed(dec).replace(".", ",");
  const pop = interpolate(f, [at, at + 5], [0.6, 1], { ...clamp, easing: back });
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop), fontFamily: heavy, fontSize: size, lineHeight: 0.9, color, whiteSpace: "nowrap", WebkitTextStroke: outline ? `${Math.round(size / 20)}px ${outline}` : undefined, paintOrder: "stroke fill" }}>
      {prefix ? <span style={{ fontSize: size * 0.42, marginRight: size * 0.06 }}>{prefix}</span> : null}
      {v}
      <span style={{ fontSize: size * 0.42, marginLeft: size * 0.06 }}>{suffix}</span>
    </div>
  );
};

// Six columns (Mon–Sat) that fill up to `hours` each: the work week made visible.
const Week: React.FC<{ hours: number; y: number; at?: number; color?: string; ink?: string; label?: string }> = ({ hours, y, at = 0, color = K.yellow, ink = K.white, label }) => {
  const f = useCurrentFrame();
  const days = ["L", "M", "M", "J", "V", "S"];
  const H = 420;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: y, height: H + 90 }}>
      {days.map((d, i) => {
        const p = interpolate(f, [at + i * 3, at + i * 3 + 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const h = (hours / 12) * H * p;
        return (
          <div key={i} style={{ position: "absolute", left: i * 155, width: 125, top: 0, height: H }}>
            <div style={{ position: "absolute", inset: 0, border: `5px solid ${ink}`, opacity: 0.35 }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h, background: color }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: H + 14, textAlign: "center", fontFamily: heavy, fontSize: 58, color: ink }}>{d}</div>
          </div>
        );
      })}
      {label ? (
        <div style={{ position: "absolute", left: 0, right: 0, top: -96, textAlign: "center", fontFamily: heavy, fontSize: 80, color: ink, opacity: interpolate(f, [at + 14, at + 20], [0, 1], clamp) }}>{label}</div>
      ) : null}
    </div>
  );
};

// Horizontal bars: country, value, highlighted row.
type Row = { name: string; v: number; hi?: string };
const Bars: React.FC<{ rows: Row[]; y: number; max?: number; at?: number; gap?: number; ink?: string; base?: string; size?: number }> = ({ rows, y, max = 56, at = 0, gap = 92, ink = K.white, base = "rgba(255,255,255,0.28)", size = 50 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {rows.map((r, i) => {
        const p = interpolate(f, [at + i * 3, at + i * 3 + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const w = (r.v / max) * 600 * p;
        return (
          <div key={r.name} style={{ position: "absolute", left: 60, right: 40, top: y + i * gap, height: gap - 18, display: "flex", alignItems: "center", opacity: p > 0 ? 1 : 0 }}>
            <div style={{ width: 300, fontFamily: heavy, fontSize: size, color: r.hi ?? ink, textTransform: "uppercase", whiteSpace: "nowrap" }}>{r.name}</div>
            <div style={{ height: gap - 34, width: w, background: r.hi ?? base }} />
            <div style={{ marginLeft: 14, fontFamily: heavy, fontSize: size, color: r.hi ?? ink }}>{(r.v * p).toFixed(1).replace(".", ",")}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------- World map ----------
const topo = world as unknown as Topology;
const ALL = (feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>).features.filter((x) => x.id !== "010"); // no Antarctica
type View = { lon: number; lat: number; scale: number };
const WORLD: View = { lon: 15, lat: 22, scale: 165 };
const ID = {
  jordan: "400", congo: "178", stp: "678", lesotho: "426", southAfrica: "710", bhutan: "064", japan: "392", colombia: "170",
  venezuela: "862", brazil: "076", peru: "604", ecuador: "218", panama: "591", india: "356", china: "156",
};
type Pin = { lon: number; lat: number; at: number; text: string; color?: string; dx?: number; dy?: number; size?: number; ring?: number };
const Mapa: React.FC<{
  from: View;
  to?: View;
  dur?: number;
  delay?: number;
  hi?: Record<string, [string, number]>;
  bg: string;
  land: string;
  stroke?: string;
  pins?: Pin[];
  pop?: boolean; // countries light up one by one (the "187")
  children?: React.ReactNode;
}> = ({ from, to, dur = 26, delay = 0, hi = {}, bg, land, stroke, pins = [], pop, children }) => {
  const f = useCurrentFrame();
  const t = to ? interpolate(f, [delay, delay + dur], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.25, 1) }) : 0;
  const v = to
    ? { lon: from.lon + (to.lon - from.lon) * t, lat: from.lat + (to.lat - from.lat) * t, scale: Math.exp(Math.log(from.scale) + (Math.log(to.scale) - Math.log(from.scale)) * t) }
    : from;
  const proj = geoMercator().rotate([-v.lon, 0]).center([0, v.lat]).scale(v.scale).translate([540, 760]);
  const path = geoPath(proj);
  const fill = (ft: Feature<Geometry, { name: string }>, i: number) => {
    const h = hi[String(ft.id)];
    if (h && f >= h[1]) return h[0];
    if (pop) return f >= 4 + ((i * 37) % 40) ? K.yellow : land;
    return land;
  };
  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {ALL.map((ft, i) => (
          <path key={i} d={path(ft) ?? ""} fill={fill(ft, i)} stroke={stroke ?? bg} strokeWidth={1.4} strokeLinejoin="round" />
        ))}
        {pins.map((p, i) => {
          const xy = proj([p.lon, p.lat]);
          if (!xy || f < p.at || !p.ring) return null;
          const r = interpolate(f, [p.at, p.at + 8], [p.ring * 3, p.ring], { ...clamp, easing: Easing.out(Easing.cubic) });
          return <circle key={`r${i}`} cx={xy[0]} cy={xy[1]} r={r} fill="none" stroke={p.color ?? K.white} strokeWidth={10} />;
        })}
      </svg>
      {pins.map((p, i) => {
        const xy = proj([p.lon, p.lat]);
        if (!xy || f < p.at) return null;
        const s = interpolate(f, [p.at, p.at + 6], [0, 1], { ...clamp, easing: back });
        return (
          <div key={i} style={{ position: "absolute", left: xy[0] + (p.dx ?? 0), top: xy[1] + (p.dy ?? -90), translate: "-50% -50%", scale: String(s), fontFamily: heavy, fontSize: p.size ?? 76, color: p.color ?? K.white, whiteSpace: "nowrap", textTransform: "uppercase", WebkitTextStroke: `8px ${K.black}`, paintOrder: "stroke fill" }}>
            {p.text}
          </div>
        );
      })}
      {children}
    </AbsoluteFill>
  );
};

// =====================================================================
// Shots
// =====================================================================
// 0 · Gancho — frame 0 is the cover: a real photo (Shibuya, Tokio) and the question already readable.
const HookFoto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PhotoBg k="shibuya" dark={0.55}>
      <div style={{ position: "absolute", left: 50, right: 50, top: 470, fontFamily: heavy, textTransform: "uppercase", lineHeight: 0.92, textAlign: "center", color: K.white, fontSize: 150, scale: String(1 + f * 0.001) }}>
        ¿El país que
        <br />
        <span style={{ color: K.yellow, fontSize: 196 }}>más trabaja</span>
        <br />
        del mundo?
      </div>
      <Slam y={1330} size={120} at={14} color={K.black} from="left" rot={-3}>
        <span style={{ background: K.yellow, padding: "0 30px" }}>top 5</span>
      </Slam>
    </PhotoBg>
  );
};
const NoJapon: React.FC = () => {
  const f = useCurrentFrame();
  const x = wordAt(0, "seguro", "no");
  const crossP = interpolate(f, [x, x + 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: K.red }}>
      <Slam y={520} size={300} from="stretch">japón</Slam>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M150 330 L930 710" stroke={K.black} strokeWidth={46} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - crossP)} />
      </svg>
      <Label y={880} size={64} at={x}>no está ni en los primeros</Label>
      <Count to={150} y={1150} size={330} at={x + 4} color={K.yellow} />
    </AbsoluteFill>
  );
};

// 1 · Bucle — the table of 10 countries, still hidden.
const TablaOculta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <Slam y={330} size={130} color={K.yellow} from="down">la tabla</Slam>
      <Label y={450} size={54}>de 10 países · al final</Label>
      {Array.from({ length: 10 }).map((_, i) => {
        const p = interpolate(f, [6 + i * 2, 16 + i * 2], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const w = [560, 470, 430, 420, 400, 390, 340, 290, 280, 250][i] * p;
        return (
          <div key={i} style={{ position: "absolute", left: 120, top: 560 + i * 82, display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 60, fontFamily: heavy, fontSize: 52, color: K.yellow }}>?</div>
            <div style={{ width: w, height: 52, background: i % 2 ? K.sky : K.white }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
const YTu: React.FC = () => (
  <AbsoluteFill style={{ background: K.yellow }}>
    <Icon name="hand" y={560} size={380} color={K.black} />
    <Slam y={950} size={240} color={K.black}>¿y tú?</Slam>
    <Label y={1110} size={58} color={K.black} at={6}>compara tus horas</Label>
  </AbsoluteFill>
);

// 2 · Regla — OIT, real hours a week, 187 countries.
const ComoSeMide: React.FC = () => (
  <AbsoluteFill style={{ background: K.blue }}>
    <Slam y={560} size={380} from="scale">OIT</Slam>
    <Label y={820} size={50} at={8}>Organización Internacional</Label>
    <Label y={885} size={50} at={10}>del Trabajo</Label>
  </AbsoluteFill>
);
const HorasReales: React.FC = () => (
  <AbsoluteFill style={{ background: K.purple }}>
    <Slam y={380} size={150} from="left">horas</Slam>
    <Slam y={540} size={150} color={K.yellow} from="right" at={4}>de verdad</Slam>
    <Week hours={8} y={760} at={8} label="por semana" />
  </AbsoluteFill>
);
const Mundo187: React.FC = () => (
  <Mapa from={WORLD} bg={K.black} land="#3A3A3A" pop>
    <Count to={187} y={340} size={260} color={K.yellow} at={2} />
    <Label y={490} size={58} at={8}>países y territorios</Label>
    <Credit text={OIT} />
  </Mapa>
);

// 3 · Jordania (#5)
const JorMapa: React.FC = () => (
  <Mapa from={WORLD} to={{ lon: 37, lat: 30, scale: 1700 }} hi={{ [ID.jordan]: [K.yellow, 6] }} bg={K.sky} land={K.white} pins={[{ lon: 36.5, lat: 31, at: 22, text: "jordania", color: K.yellow, dy: -170 }]}>
    <Count to={48.5} dec={1} y={1230} size={220} color={K.black} at={wordAt(3, "número", "con")} suffix="h" />
    <Credit text={OIT} />
  </Mapa>
);
const JorSemana: React.FC = () => (
  <AbsoluteFill style={{ background: K.black }}>
    <PhotoPanel k="petra" y={0} h={560} pos="50% 30%" />
    <Week hours={8} y={760} at={2} label="8 h × 6 días" />
    <Credit k="petra" />
  </AbsoluteFill>
);

// 4 · República del Congo (#4)
const CongoMapa: React.FC = () => (
  <Mapa
    from={WORLD}
    to={{ lon: 18, lat: -2, scale: 1050 }}
    hi={{ [ID.congo]: [K.yellow, 6] }}
    bg={K.green}
    land="#86C9A0"
    pins={[{ lon: 15.5, lat: -0.6, at: 20, text: "rep. del congo", color: K.yellow, dy: -260, size: 70 }]}
  >
    <Label y={1250} size={46} at={24}>(no la República Democrática)</Label>
    <Credit text={OIT} />
  </Mapa>
);
const CongoFoto: React.FC = () => (
  <PhotoBg k="brazzaville" dark={0.5}>
    <Label y={300} size={60}>Brazzaville, la capital</Label>
    <Slam y={560} size={130} color={K.white}>casi</Slam>
    <Count to={48.9} dec={1} y={800} size={300} color={K.yellow} at={3} suffix="h" />
  </PhotoBg>
);

// 5 · Santo Tomé y Príncipe (#3): zoom until two tiny islands appear.
const StpMapa: React.FC = () => (
  <Mapa
    from={WORLD}
    to={{ lon: 7, lat: 0.9, scale: 9000 }}
    dur={36}
    hi={{ [ID.stp]: [K.yellow, 4] }}
    bg={K.blue}
    land="#7C95F0"
    pins={[
      { lon: 6.62, lat: 0.25, at: 30, text: "santo tomé", color: K.yellow, dy: 120, ring: 70 },
      { lon: 7.4, lat: 1.6, at: 36, text: "príncipe", color: K.yellow, dy: -90, ring: 40 },
    ]}
  >
    <Credit text={OIT} />
  </Mapa>
);
const StpFoto: React.FC = () => (
  <AbsoluteFill style={{ background: K.orange }}>
    <PhotoPanel k="santotome" y={0} h={640} />
    <Count to={49} y={1000} size={360} color={K.black} at={2} suffix="h" />
    <Label y={1250} size={54} color={K.black} at={8}>a la semana</Label>
    <Credit k="santotome" />
  </AbsoluteFill>
);

// 6 · El mito de Japón
const JaponFoto: React.FC = () => (
  <PhotoBg k="shibuya2" dark={0.5} pos="40% 50%">
    <Slam y={520} size={260} color={K.white} from="stretch">¿japón?</Slam>
    <Label y={720} size={56} at={8}>«trabajan hasta caer»</Label>
  </PhotoBg>
);
const Japon31: React.FC = () => {
  const f = useCurrentFrame();
  const at = wordAt(6, "31", "puesto");
  return (
    <AbsoluteFill style={{ background: K.red }}>
      <Count to={31} y={480} size={420} color={K.white} at={0} suffix="h" />
      {f >= at ? (
        <>
          <Label y={790} size={70} at={at}>puesto</Label>
          <Count to={168} y={980} size={300} color={K.yellow} at={at + 2} />
          <Label y={1180} size={50} at={at + 10}>de 187</Label>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
const JaponBarras: React.FC = () => (
  <AbsoluteFill style={{ background: K.black }}>
    <Slam y={480} size={110} color={K.yellow} from="left">trabaja menos</Slam>
    <Bars
      y={640}
      gap={150}
      size={62}
      at={4}
      rows={[
        { name: "Colombia", v: 42.34, hi: K.yellow },
        { name: "México", v: 41.07 },
        { name: "EE. UU.", v: 36.27 },
        { name: "Japón", v: 31.1, hi: K.red },
      ]}
    />
    <Credit text={OIT} />
  </AbsoluteFill>
);

// 7 · Lesoto (#2): a country inside another one.
const LesotoMapa: React.FC = () => {
  const x = wordAt(7, "número", "dentro");
  return (
    <Mapa
      from={WORLD}
      to={{ lon: 26, lat: -29, scale: 1700 }}
      hi={{ [ID.lesotho]: [K.yellow, 6], [ID.southAfrica]: [K.white, x] }}
      bg={K.purple}
      land="#9C7BE6"
      stroke={K.purple}
      pins={[
        { lon: 28.2, lat: -29.6, at: 20, text: "lesoto", color: K.yellow, dy: -130 },
        { lon: 23, lat: -31.5, at: x + 2, text: "sudáfrica", color: K.white, dy: 120, size: 60 },
      ]}
    >
      <Credit text={OIT} />
    </Mapa>
  );
};
const LesotoFoto: React.FC = () => (
  <PhotoBg k="lesoto" dark={0.45} pos="60% 50%">
    <Count to={50} y={520} size={380} color={K.yellow} at={2} suffix="h" />
    <Label y={760} size={60} at={8}>a la semana</Label>
  </PhotoBg>
);

// 8 · Redoble
const Redoble: React.FC = () => {
  const f = useCurrentFrame();
  const flick = Math.floor(f / 3) % 2;
  return (
    <AbsoluteFill style={{ background: flick ? K.black : "#1F1F1F" }}>
      <Slam y={700} size={200} color={K.white}>y el</Slam>
      <Slam y={960} size={420} color={K.yellow} at={6}>#1…</Slam>
    </AbsoluteFill>
  );
};
const Felicidad: React.FC = () => {
  const f = useCurrentFrame();
  const x = wordAt(8, "es", "dinero");
  const cross = interpolate(f, [x, x + 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: K.yellow }}>
      <Icon name="sun" y={460} size={360} color={K.black} />
      <Slam y={820} size={170} color={K.black} from="left">felicidad</Slam>
      <Label y={960} size={60} color={K.black} at={wordAt(8, "es", "en")}>en vez de</Label>
      <div style={{ position: "absolute", left: 540, top: 1110, translate: "-50% -50%", opacity: f >= wordAt(8, "es", "vez") ? 1 : 0 }}>
        <div style={{ fontFamily: heavy, fontSize: 170, color: K.black, textTransform: "uppercase" }}>dinero</div>
        <div style={{ position: "absolute", left: -20, top: "52%", height: 22, width: `${cross * 110}%`, background: K.red }} />
      </div>
    </AbsoluteFill>
  );
};

// 9 · Bután (#1)
const ButanFoto: React.FC = () => (
  <PhotoBg k="taktsang" dark={0.4} pos="50% 40%">
    <Stretch y={500} size={200} color={K.yellow}>bután</Stretch>
    <Label y={650} size={52} at={8}>Monasterio Nido del Tigre</Label>
    <Label y={900} size={70} at={wordAt(9, "", "casi")}>casi</Label>
    <Count to={54.7} dec={1} y={1100} size={280} color={K.yellow} at={wordAt(9, "", "55")} suffix="h" outline={K.black} />
  </PhotoBg>
);
const Butan55: React.FC = () => {
  const x = 2;
  return (
    <AbsoluteFill style={{ background: K.orange }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", fontFamily: heavy, fontSize: 200, color: K.black }}>54,7 h</div>
      <Week hours={9.1} y={800} at={x} color={K.black} ink={K.black} label="+9 h × 6 días" />
      <Credit text={OIT} />
    </AbsoluteFill>
  );
};
const ButanMapa: React.FC = () => (
  <Mapa
    from={WORLD}
    to={{ lon: 90.4, lat: 27.5, scale: 2600 }}
    dur={22}
    hi={{ [ID.bhutan]: [K.yellow, 4] }}
    bg={K.black}
    land="#3A3A3A"
    pins={[
      { lon: 90.4, lat: 27.4, at: 18, text: "bután", color: K.yellow, dy: 110 },
      { lon: 90, lat: 31, at: 24, text: "china", color: "#9A9A9A", dy: -40, size: 54 },
      { lon: 87, lat: 24.5, at: 24, text: "india", color: "#9A9A9A", dy: 0, size: 54 },
    ]}
  >
    <Slam y={1240} size={200} color={K.white} at={wordAt(9, "y", "1972")}>1972</Slam>
  </Mapa>
);
const Rey: React.FC = () => (
  <AbsoluteFill style={{ background: K.green }}>
    <Label y={330} size={56}>el rey de Bután dijo:</Label>
    <Slam y={520} size={128} color={K.yellow} from="left">felicidad</Slam>
    <Slam y={660} size={128} color={K.yellow} from="right" at={3}>nacional bruta</Slam>
    <Slam y={850} size={180} at={8}>&gt;</Slam>
    <Slam y={1040} size={170} at={12}>la plata</Slam>
    <Label y={1200} size={40} at={14}>hoy está en su Constitución (2008)</Label>
  </AbsoluteFill>
);
const Tasa100: React.FC = () => (
  <AbsoluteFill style={{ background: K.black }}>
    <PhotoPanel k="thimphu" y={0} h={720} pos="50% 60%" />
    <Label y={820} size={56}>para entrar como turista</Label>
    <Count to={100} y={1030} size={260} color={K.yellow} at={4} prefix="US$" />
    <Label y={1220} size={64} at={10}>por noche</Label>
    <Credit k="thimphu" />
  </AbsoluteFill>
);

// 10 · Colombia
const ColMapa: React.FC = () => (
  <Mapa
    from={WORLD}
    to={{ lon: -72, lat: 2, scale: 900 }}
    hi={{ [ID.colombia]: [K.yellow, 6] }}
    bg={K.blue}
    land="#7C95F0"
    pins={[{ lon: -73.5, lat: 4, at: 18, text: "colombia", color: K.yellow, dy: -170 }]}
  >
    <div style={{ position: "absolute", left: 0, right: 0, top: 1040, display: "flex", justifyContent: "center", gap: 70 }}>
      <div style={{ position: "relative", width: 380, height: 260 }}>
        <Label y={20} x={190} size={50} at={wordAt(10, "", "puesto")}>puesto</Label>
        <Count to={48} x={190} y={150} size={200} color={K.white} at={wordAt(10, "", "puesto") + 2} />
      </div>
      <div style={{ position: "relative", width: 380, height: 260 }}>
        <Label y={20} x={190} size={50} at={wordAt(10, "", "42")}>por semana</Label>
        <Count to={42.3} dec={1} x={190} y={150} size={180} color={K.yellow} at={wordAt(10, "", "42") + 2} suffix="h" />
      </div>
    </div>
    <Credit text={OIT} />
  </Mapa>
);
const Vecinos: React.FC = () => (
  <AbsoluteFill style={{ background: K.black }}>
    <Slam y={480} size={96} color={K.yellow} from="left">más que sus vecinos</Slam>
    <Bars
      y={610}
      gap={130}
      size={56}
      at={3}
      rows={[
        { name: "Colombia", v: 42.34, hi: K.yellow },
        { name: "Venezuela", v: 38.23 },
        { name: "Brasil", v: 38.04 },
        { name: "Perú", v: 37.9 },
        { name: "Ecuador", v: 37.13 },
        { name: "Panamá", v: 36.0 },
      ]}
    />
    <Credit text={OIT} />
  </AbsoluteFill>
);
const Ley42: React.FC = () => {
  const x = wordAt(10, "pero", "sin");
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <PhotoPanel k="medellin" y={0} h={560} />
      <Label y={650} size={52} color={K.yellow}>desde el 15 de julio de 2026</Label>
      <Slam y={800} size={110} from="left">jornada máxima</Slam>
      <Count to={42} y={1000} size={260} color={K.yellow} at={6} suffix="h" />
      <Slam y={1220} size={90} color={K.lime} at={x} from="down">sin bajar el sueldo</Slam>
      <Credit text="Ley 2101 de 2021 · 📷 jduquetr · CC BY 2.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// 11 · Regalo: the table, held so they can screenshot it.
const TablaIntro: React.FC = () => (
  <AbsoluteFill style={{ background: K.yellow }}>
    <Icon name="gift" y={600} size={420} color={K.black} />
    <Slam y={1000} size={170} color={K.black}>la tabla</Slam>
    <Label y={1140} size={56} color={K.black} at={6}>lo prometido</Label>
  </AbsoluteFill>
);
const Tabla: React.FC = () => {
  const f = useCurrentFrame();
  const shot = interpolate(f, [wordAt(11, "arriba", "tómale"), wordAt(11, "arriba", "tómale") + 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: K.black }}>
      <div style={{ position: "absolute", left: 60, top: 190, fontFamily: heavy, fontSize: 70, color: K.yellow, textTransform: "uppercase" }}>horas a la semana</div>
      <Bars
        y={300}
        gap={96}
        size={50}
        at={2}
        rows={[
          { name: "Bután", v: 54.7, hi: K.yellow },
          { name: "Emiratos", v: 48.29 },
          { name: "India", v: 45.71 },
          { name: "China", v: 44.56 },
          { name: "Colombia", v: 42.34, hi: K.lime },
          { name: "México", v: 41.07 },
          { name: "EE. UU.", v: 36.27 },
          { name: "Japón", v: 31.1 },
          { name: "Alemania", v: 29.66 },
          { name: "P. Bajos", v: 26.57, hi: K.sky },
        ]}
      />
      <div style={{ position: "absolute", left: 540, top: 1400, translate: "-50% -50%", rotate: "-3deg", scale: String(0.6 + 0.4 * shot), opacity: shot, background: K.yellow, color: K.black, fontFamily: heavy, fontSize: 70, padding: "6px 30px", textTransform: "uppercase" }}>
        ¡tómale captura!
      </div>
      <Credit text="Fuente: OIT (ILOSTAT), estimaciones 2025 · horas reales por semana" />
    </AbsoluteFill>
  );
};

// 12 · Cierre
const Pregunta: React.FC = () => (
  <AbsoluteFill style={{ background: K.pink }}>
    <Slam y={420} size={130} color={K.black}>¿y tú</Slam>
    <Slam y={580} size={130} color={K.black} at={3}>cuántas horas</Slam>
    <Slam y={740} size={130} color={K.black} at={6}>trabajas?</Slam>
    <Icon name="hand" y={1060} size={260} color={K.black} at={10} bob />
    <Label y={1270} size={56} color={K.black} at={14}>te leo en los comentarios</Label>
  </AbsoluteFill>
);
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: ZEN.green }}>
    <ZenContact />
  </AbsoluteFill>
);

// ---------- Template pieces ----------
const Bug: React.FC = () => (
  <div style={{ position: "absolute", left: 36, top: 100, display: "flex", alignItems: "center", gap: 0, pointerEvents: "none" }}>
    <div style={{ background: K.white, padding: 6 }}>
      <Logo size={66} />
    </div>
    <div style={{ background: K.black, color: K.white, padding: "10px 18px", fontFamily: sans, fontWeight: 800, fontSize: 34 }}>Zen Travel Medellín</div>
  </div>
);
// "#5" slams in the middle, then parks in the top-right corner.
const Puesto: React.FC<{ n: number; of: number }> = ({ n }) => {
  const f = useCurrentFrame();
  const park = interpolate(f, [14, 22], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.3, 1) });
  const x = interpolate(park, [0, 1], [540, 940]);
  const y = interpolate(park, [0, 1], [880, 200]);
  const size = interpolate(park, [0, 1], [620, 140]);
  const pop = interpolate(f, [0, 5], [2.2, 1], { ...clamp, easing: back });
  const dim = interpolate(f, [0, 2, 12, 18], [0, 0.85, 0.85, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: K.black, opacity: dim }} />
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(park > 0 ? 1 : pop), fontFamily: heavy, fontSize: size, lineHeight: 1, color: K.yellow, WebkitTextStroke: park > 0.5 ? `6px ${K.black}` : undefined, paintOrder: "stroke fill" }}>
        #{n}
      </div>
    </AbsoluteFill>
  );
};

export const ZenTrabajo = makeSerieVideo({
  voice,
  voiceFolder: DIR,
  rate: RATE,
  listOf: 5,
  giftStep: 11,
  music: "music/uplift.mp3",
  cycle: ["cut", "flash", "zoom", "cut", "whip", "flash", "cut", "zoom"],
  Num: Puesto,
  Badge: FlatBadge,
  brand: { Bug, highlight: K.yellow, captionBox: "rgba(20,20,20,0.85)", base: K.black },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [HookFoto, NoJapon], ["seguro"]) },
    { name: "Bucle", shots: shotsOf(1, [TablaOculta, YTu], ["para"]) },
    { name: "Regla", shots: shotsOf(2, [ComoSeMide, HorasReales, Mundo187], ["las", "en"]) },
    { name: "5 Jordania", n: 5, shots: shotsOf(3, [JorMapa, JorSemana], ["ocho"]) },
    { name: "4 Congo", n: 4, shots: shotsOf(4, [CongoMapa, CongoFoto], ["casi"]) },
    { name: "3 Santo Tomé", n: 3, shots: shotsOf(5, [StpMapa, StpFoto], ["49"]) },
    { name: "Mito Japón", shots: shotsOf(6, [JaponFoto, Japon31, JaponBarras], ["31", "trabaja"]) },
    { name: "2 Lesoto", n: 2, shots: shotsOf(7, [LesotoMapa, LesotoFoto], ["cincuenta"]) },
    { name: "Redoble", shots: shotsOf(8, [Redoble, Felicidad], ["es"]) },
    { name: "1 Bután", n: 1, shots: shotsOf(9, [ButanFoto, Butan55, ButanMapa, Rey, Tasa100], ["más", "y", "su", "ah"]) },
    { name: "Colombia", shots: shotsOf(10, [ColMapa, Vecinos, Ley42], ["trabajamos", "pero"]) },
    { name: "Regalo", hold: 90, shots: shotsOf(11, [TablaIntro, Tabla], ["arriba"], 3) },
    { name: "Cierre", shots: shotsOf(12, [Pregunta, Contacto], ["y"], 3) },
  ],
});

// Frame 0 / cover.
export const MiniZenTrabajo: React.FC = () => <HookFoto />;
