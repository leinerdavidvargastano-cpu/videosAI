// Zen Travel Medellín · "Top 10 de los países más fiesteros de Latinoamérica" — STYLE B (papel
// recortado), 2026-12-15. Pedido del usuario: medirlo por feriados, gancho «el primero no te lo vas
// a creer», y un mapa que vaya señalando a todos los países. Cuenta del 10 al 1; el 1 (Colombia) se
// revela al final. Bucle: al final se llevan los 13 puentes festivos de 2027 (lista para captura).
// Cifras = feriados nacionales del calendario 2026 de cada país (verificación en voz-zen-fiesteros.json).
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-50m.json";
import { Logo } from "../components/Logo";
import { sans } from "../fonts";
import voice from "../voiceover-zen-fiesteros.json";
import { arrowPath, circlePath, Desk, Doodle, Emoji, hand, Hand, jit, marker, Note, NoteBadge, P, Paper, Stamp, Sticker, stopIn, Strip, Tape, useStop } from "../estilos/papel";
import type { DeskName } from "../estilos/papel";
import { makeSerieVideo } from "../tanosoft/serie/SerieTemplate";
import type { SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const RATE = 1.2;
const DIR = "zen-fiesteros";
const s = (sec: number) => Math.round(sec * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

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
// Shots cut at the spoken marks; `extra` seconds (a step's hold) go to the last shot.
const shotsOf = (i: number, cs: React.FC[], marks: string[], extra = 0): SerieShot[] => {
  const w = cutsAt(i, marks);
  w[w.length - 1] += extra;
  return cs.map((C, k) => ({ C, w: w[k] }));
};
// Frame (inside the shot that starts at word `from`) where word `w` is said.
const wordAt = (i: number, from: string, w: string) => {
  const ws = WORDS[i];
  const a = ws.findIndex((x) => bare(x.w) === from.toLowerCase());
  const b = ws.findIndex((x, k) => k > a && bare(x.w) === w.toLowerCase());
  if (b < 0) return 0;
  return Math.round(((ws[b].start - (a >= 0 ? ws[a].start : 0)) / RATE) * 30);
};

// ---------- Credits ----------
const CREDITS: Record<string, string> = {
  llamadas: "Jimmy Baikovicius · CC BY-SA 2.0 · Wikimedia Commons",
  barranquilla: "Michele Mariani · CC BY-SA 2.0 · Wikimedia Commons",
  silleteros: "Mariaalejandragallego · CC0 · Wikimedia Commons",
  granada: "ruben i · CC BY 2.0 · Wikimedia Commons",
  angel: "Diego Delso · CC BY 3.0 · Wikimedia Commons",
  mexico: "Elgabilove · CC BY-SA 4.0 · Wikimedia Commons",
  fonda: "Gobierno de Chile · CC BY 2.0 · Wikimedia Commons",
  lima: "Ministerio de Defensa del Perú · CC BY 2.0 · Wikimedia Commons",
};
const Credit: React.FC<{ k: string }> = ({ k }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.9)", textShadow: "0 2px 6px #000" }}>📷 {CREDITS[k]}</div>
);
const MapCredit: React.FC = () => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.85)", textShadow: "0 2px 6px #000" }}>
    Mapa: Natural Earth · feriados nacionales 2026 de cada país
  </div>
);

// ---------- Photo print taped on the desk ----------
const Foto: React.FC<{ k: string; x: number; y: number; w: number; h: number; rot?: number; at?: number; pos?: string; caption?: string }> = ({ k, x, y, w, h, rot = 0, at = 0, pos = "50% 50%", caption }) => (
  <Paper x={x} y={y} w={w} rot={rot} at={at} seed={`f${k}`} pad={22}>
    <Img src={staticFile(`${DIR}/${k}.jpg`)} style={{ width: w - 44, height: h, objectFit: "cover", objectPosition: pos, display: "block" }} />
    {caption ? <div style={{ fontFamily: hand, fontSize: 50, color: P.ink, textAlign: "center", marginTop: 8, lineHeight: 1 }}>{caption}</div> : null}
  </Paper>
);

// ---------- Paper map of Latin America ----------
const topo = world as unknown as Topology;
const ALL = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
const KEEP = new Set([
  "Mexico", "Guatemala", "Belize", "Honduras", "El Salvador", "Nicaragua", "Costa Rica", "Panama", "Cuba", "Haiti", "Dominican Rep.", "Jamaica", "Puerto Rico",
  "Colombia", "Venezuela", "Guyana", "Suriname", "Ecuador", "Peru", "Brazil", "Bolivia", "Paraguay", "Chile", "Argentina", "Uruguay", "United States of America",
]);
const FEATS = ALL.features.filter((f) => KEEP.has(f.properties.name) || f.id === "254"); // 254 = French Guiana (inside France)

type View = { lon: number; lat: number; scale: number };
const LATAM: View = { lon: -78, lat: -12, scale: 700 };
const CENTRO: View = { lon: -82, lat: 14, scale: 1900 };
const SUR: View = { lon: -66, lat: -30, scale: 1150 };

// Label points (lon, lat) for the countries of the ranking.
const PT: Record<string, [number, number]> = {
  Colombia: [-73.5, 4],
  Argentina: [-65, -35],
  Chile: [-71, -28],
  Peru: [-75, -9.5],
  Uruguay: [-56, -32.8],
  Venezuela: [-66, 7.5],
  Nicaragua: [-85, 12.8],
  Paraguay: [-58, -23.3],
  "Costa Rica": [-84, 9.9],
  Panama: [-80.2, 8.5],
  "Dominican Rep.": [-70.5, 18.9],
  Mexico: [-102, 23.5],
};
const NAME: Record<string, string> = {
  Colombia: "Colombia", Argentina: "Argentina", Chile: "Chile", Peru: "Perú", Uruguay: "Uruguay", Venezuela: "Venezuela", Nicaragua: "Nicaragua",
  Paraguay: "Paraguay", "Costa Rica": "Costa Rica", Panama: "Panamá", "Dominican Rep.": "Rep. Dominicana", Mexico: "México",
};

type Pin = { c: string; at: number; label?: string; color?: string; dx?: number; dy?: number };
// `paint`: country → [color, frame]. `pins`: a paper tag on the country (number or "?").
const Mapa: React.FC<{
  from: View;
  to?: View;
  dur?: number;
  paint?: Record<string, [string, number]>;
  pins?: Pin[];
  dim?: boolean;
  desk?: DeskName;
  children?: React.ReactNode;
}> = ({ from, to, dur = 30, paint = {}, pins = [], dim, desk = "azul", children }) => {
  const f = useCurrentFrame();
  const st = useStop();
  const t = to ? interpolate(st, [0, dur], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }) : 0;
  const v = to
    ? { lon: from.lon + (to.lon - from.lon) * t, lat: from.lat + (to.lat - from.lat) * t, scale: Math.exp(Math.log(from.scale) + (Math.log(to.scale) - Math.log(from.scale)) * t) }
    : from;
  const proj = geoMercator().rotate([-v.lon, 0]).center([0, v.lat]).scale(v.scale).translate([540, 800]);
  const path = geoPath(proj);
  return (
    <Desk name={desk}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="fp-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="6" dy="10" stdDeviation="5" floodColor="#000" floodOpacity="0.3" />
          </filter>
        </defs>
        <g filter="url(#fp-shadow)">
          {FEATS.map((ft, i) => {
            const n = ft.properties.name;
            const p = paint[n];
            const on = p ? stopIn(f, p[1], 5) : 0;
            const base = n === "United States of America" ? "#D9CFB8" : dim ? "#E2D8C3" : "#F6EEDC";
            return <path key={i} d={path(ft) ?? ""} fill={on > 0 ? p![0] : base} stroke="#FFFFFF" strokeWidth={3.5} strokeLinejoin="round" opacity={dim && !on ? 0.75 : 1} />;
          })}
        </g>
      </svg>
      {pins.map((pin) => {
        const xy = proj(PT[pin.c]);
        if (!xy) return null;
        const p = stopIn(f, pin.at, 5);
        if (p === 0) return null;
        return (
          <div key={pin.c} style={{ position: "absolute", left: xy[0] + (pin.dx ?? 0), top: xy[1] + (pin.dy ?? 0), translate: "-50% -100%", scale: String(1 + (1 - p) * 0.5), rotate: `${jit(pin.c, st, 2)}deg`, textAlign: "center" }}>
            <div style={{ display: "inline-block", background: pin.color ?? P.yellow, border: `5px solid #fff`, borderRadius: 22, padding: "2px 18px 4px", fontFamily: marker, fontSize: 52, color: P.ink, lineHeight: 1.05, filter: "drop-shadow(4px 7px 4px rgba(0,0,0,0.35))" }}>
              {pin.label ?? "?"}
            </div>
            <div style={{ fontFamily: hand, fontSize: 38, color: "#fff", textShadow: "0 2px 4px rgba(0,0,0,0.6)", lineHeight: 1 }}>{NAME[pin.c]}</div>
            <div style={{ width: 0, height: 0, margin: "0 auto", borderLeft: "12px solid transparent", borderRight: "12px solid transparent", borderTop: `20px solid ${P.red}` }} />
          </div>
        );
      })}
      {children}
      <MapCredit />
    </Desk>
  );
};

// Country spotlight on the map for one place of the ranking.
const Puesto: React.FC<{ c: string; n: string; view: View; color?: string; desk?: DeskName; done?: Record<string, [string, number]>; extra?: React.ReactNode }> = ({ c, n, view, color = P.red, desk = "azul", done = {}, extra }) => (
  <Mapa from={LATAM} to={view} dur={18} desk={desk} paint={{ ...done, [c]: [color, 10] }} pins={[{ c, at: 14, label: n }]}>
    {extra}
  </Mapa>
);

// Countries already counted (they stay coloured in later maps).
const C10: Record<string, [string, number]> = { Paraguay: ["#9AD0EC", -20], "Costa Rica": ["#9AD0EC", -20], Panama: ["#9AD0EC", -20], "Dominican Rep.": ["#9AD0EC", -20] };
const C7 = { ...C10, Nicaragua: ["#7CCFB0", -20] as [string, number] };
const C6 = { ...C7, Venezuela: ["#7CCFB0", -20] as [string, number] };
const C5 = { ...C6, Uruguay: ["#F08FAE", -20] as [string, number] };
const C4 = { ...C5, Chile: ["#F5A65B", -20] as [string, number] };
const C3 = { ...C4, Peru: ["#F5A65B", -20] as [string, number] };
const C2 = { ...C3, Argentina: ["#C8A2E8", -20] as [string, number] };

// Calendar page with some days circled.
const Calendario: React.FC<{ x: number; y: number; mes: string; dias: { d: number; at: number; label?: string }[]; rot?: number; at?: number; w?: number; start?: number; len?: number }> = ({ x, y, mes, dias, rot = 0, at = 0, w = 640, start = 0, len = 31 }) => {
  const f = useCurrentFrame();
  const cell = (w - 60) / 7;
  return (
    <Paper x={x} y={y} w={w} rot={rot} at={at} seed={`cal${mes}`} pad={30}>
      <div style={{ background: P.red, color: "#fff", fontFamily: marker, fontSize: 54, textAlign: "center", padding: "4px 0", marginBottom: 12 }}>{mes}</div>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => (
          <div key={`h${i}`} style={{ width: cell, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 26, color: "#8A7F70" }}>{d}</div>
        ))}
        {Array.from({ length: start }, (_, i) => <div key={`e${i}`} style={{ width: cell, height: cell * 0.82 }} />)}
        {Array.from({ length: len }, (_, i) => {
          const hit = dias.find((d) => d.d === i + 1);
          const on = hit ? stopIn(f, hit.at, 5) : 0;
          return (
            <div key={i} style={{ width: cell, height: cell * 0.82, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 32, color: on ? P.red : P.ink }}>
              {i + 1}
              {on ? <div style={{ position: "absolute", inset: 4, border: `5px solid ${P.red}`, borderRadius: "50% 45% 52% 48%", rotate: "-8deg", scale: String(0.6 + 0.4 * on) }} /> : null}
            </div>
          );
        })}
      </div>
    </Paper>
  );
};

// Small card used to count holidays (flip shows a label).
const Carta: React.FC<{ x: number; y: number; at: number; label?: string; color?: string; mark?: number; markText?: string; w?: number }> = ({ x, y, at, label, color = "#FFFFFF", mark, markText = "✗", w = 120 }) => {
  const f = useCurrentFrame();
  const p = stopIn(f, at, 5);
  if (p === 0) return null;
  const m = mark !== undefined ? stopIn(f, mark, 4) : 0;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: w * 1.25, translate: "-50% -50%", scale: String(1 + (1 - p) * 0.4), background: m ? "#BDB3A3" : color, border: "4px solid #fff", borderRadius: 12, filter: "drop-shadow(4px 7px 4px rgba(0,0,0,0.3))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: marker, fontSize: w * 0.42, color: P.ink }}>
      {label}
      {m ? <div style={{ position: "absolute", fontSize: w * 0.62, color: P.red, rotate: "-10deg" }}>{markText}</div> : null}
    </div>
  );
};

// ---------- 0. Gancho ----------
const HookFoto: React.FC = () => (
  <Desk name="rojo">
    <Foto k="llamadas" x={540} y={250} w={900} h={640} rot={-3} at={-20} pos="60% 40%" />
    <Hand x={540} y={1060} size={150} rot={-4} at={-20} color="#FFFFFF">TOP 10</Hand>
    <Strip x={540} y={1200} rot={2} at={-20} size={58}>los más fiesteros de Latinoamérica</Strip>
    <Emoji e="🎉" x={150} y={1020} at={-20} size={130} rot={-14} seed="h1" />
    <Emoji e="🥁" x={930} y={1010} at={s(0.6)} size={120} rot={12} seed="h2" />
    <Credit k="llamadas" />
  </Desk>
);
const HookMapa: React.FC = () => {
  const st = useStop();
  const pins: Pin[] = Object.keys(PT).filter((c) => c !== "Mexico").map((c, i) => ({ c, at: i * 2, label: "?" }));
  return (
    <Mapa from={LATAM} pins={pins}>
      <Sticker x={810} y={330} at={s(0.5)} rot={8 + Math.sin(st / 3) * 6} seed="uno">
        <div style={{ background: P.yellow, borderRadius: "50%", width: 240, height: 240, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: marker, fontSize: 100, color: P.ink }}>#1?</div>
      </Sticker>
      <Hand x={540} y={1180} size={70} rot={-4} at={s(0.8)} color="#FFFFFF">¡no te lo vas a creer!</Hand>
    </Mapa>
  );
};

// ---------- 1. Bucle ----------
const Puentes13: React.FC = () => (
  <Desk name="cuadricula">
    <Hand x={540} y={330} size={84} at={0} rot={-3} color={P.blue}>al final te llevas:</Hand>
    <Paper x={540} y={430} w={820} rot={1} at={s(0.3)} seed="p13" pad={30}>
      <div style={{ fontFamily: marker, fontSize: 78, color: P.red, textAlign: "center", lineHeight: 1 }}>13 PUENTES</div>
      <div style={{ fontFamily: hand, fontSize: 60, color: P.ink, textAlign: "center", marginBottom: 18 }}>festivos de 2027</div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
        {Array.from({ length: 13 }, (_, i) => (
          <div key={i} style={{ position: "relative", width: 130, height: 120 }}>
            <Carta x={65} y={60} at={s(0.5) + i * 2} label="?" color={P.note} w={96} />
          </div>
        ))}
      </div>
    </Paper>
  </Desk>
);
const Maleta: React.FC = () => (
  <Desk name="menta">
    <Emoji e="🧳" x={380} y={700} at={0} size={330} rot={-6} seed="mal" />
    <Emoji e="✈️" x={760} y={520} at={s(0.3)} size={200} rot={10} seed="av" bob={10} />
    <Doodle d={arrowPath(520, 820, 760, 640, -60)} at={s(0.4)} color={P.ink} width={9} />
    <Strip x={540} y={1080} at={s(0.5)} size={70} rot={-2}>arma tu viaje con tiempo</Strip>
  </Desk>
);

// ---------- 2. Regla ----------
const ComoSeMide: React.FC = () => (
  <Desk name="kraft">
    <Note x={540} y={300} at={0} rot={-3} size={70} w={680}>¿cómo se mide lo fiestero?</Note>
    <Emoji e="💃" x={240} y={820} at={s(0.3)} size={230} rot={-8} seed="c1" />
    <Emoji e="🎊" x={540} y={760} at={s(0.5)} size={200} seed="c2" bob={8} />
    <Emoji e="🕺" x={840} y={820} at={s(0.7)} size={230} rot={8} seed="c3" />
  </Desk>
);
const Regla: React.FC = () => (
  <Desk name="cuadricula">
    <Calendario x={540} y={300} mes="2026" at={0} rot={-2} start={3} len={31} dias={[1, 6, 12, 19, 25, 29].map((d, i) => ({ d, at: s(0.4) + i * 5 }))} />
    <Strip x={540} y={1080} at={s(0.5)} size={64} rot={2}>= feriados nacionales del año</Strip>
    <Hand x={540} y={1190} at={s(1.4)} size={60} color={P.red}>más feriados, más fiesta</Hand>
  </Desk>
);

// ---------- 3. Del 10 al 8: empate a 12 ----------
const EmpateMapa: React.FC = () => {
  const i = 3;
  const k = (w: string) => wordAt(i, "del", w);
  return (
    <Mapa from={LATAM} desk="azul" paint={{ Paraguay: ["#9AD0EC", k("paraguay")], "Costa Rica": ["#9AD0EC", k("costa")], Panama: ["#9AD0EC", k("panamá")], "Dominican Rep.": ["#9AD0EC", k("república")] }}
      pins={[
        { c: "Paraguay", at: k("paraguay"), label: "12" },
        { c: "Costa Rica", at: k("costa"), label: "12", dx: -60 },
        { c: "Panama", at: k("panamá"), label: "12", dx: 50, dy: 10 },
        { c: "Dominican Rep.", at: k("república"), label: "12" },
      ]}
    >
      <Stamp x={790} y={560} at={k("empate")} text="EMPATE" size={80} />
    </Mapa>
  );
};
const Empate12: React.FC = () => (
  <Desk name="menta">
    <Hand x={540} y={380} size={330} at={0} rot={-4}>12</Hand>
    <Hand x={540} y={600} size={70} at={0}>feriados cada uno</Hand>
    {["Paraguay", "Costa Rica", "Panamá", "Rep. Dominicana"].map((n, i) => (
      <Strip key={n} x={i % 2 ? 760 : 320} y={800 + Math.floor(i / 2) * 150} at={s(0.2) + i * 3} rot={i % 2 ? 3 : -3} size={54} seed={`e${i}`}>
        {n}
      </Strip>
    ))}
    <Doodle d="M 160 1150 H 920" at={s(0.6)} color={P.red} width={10} />
  </Desk>
);

// ---------- 4. Nicaragua ----------
const NicMapa: React.FC = () => <Puesto c="Nicaragua" n="14" view={CENTRO} color="#2E9B57" done={C10} />;
const NicFoto: React.FC = () => (
  <Desk name="verde">
    <Foto k="granada" x={540} y={260} w={860} h={560} rot={2} at={0} caption="Granada, Nicaragua" />
    <Hand x={540} y={1080} at={s(0.3)} size={110} color={P.yellow}>14 feriados</Hand>
    <Credit k="granada" />
  </Desk>
);
const NicNuevos: React.FC = () => (
  <Desk name="kraft">
    <Note x={540} y={290} at={0} rot={-2} size={64} w={640}>¡nuevos en 2026!</Note>
    {["18 ene", "2 feb", "21 feb", "8 nov"].map((d, i) => (
      <Paper key={d} x={i % 2 ? 760 : 320} y={520 + Math.floor(i / 2) * 300} w={360} rot={i % 2 ? 4 : -4} at={s(0.3) + i * 4} seed={`n${i}`} pad={20}>
        <div style={{ fontFamily: marker, fontSize: 64, color: P.red, textAlign: "center" }}>{d}</div>
      </Paper>
    ))}
    <Stamp x={540} y={1120} at={s(1.6)} text="+4 DE UN GOLPE" size={64} color={P.green} />
  </Desk>
);

// ---------- 5. Venezuela ----------
const VenMapa: React.FC = () => <Puesto c="Venezuela" n="14" view={{ lon: -68, lat: 6, scale: 1700 }} color="#2E9B57" done={C7} />;
const VenFoto: React.FC = () => (
  <Desk name="noche">
    <Foto k="angel" x={540} y={230} w={640} h={720} rot={-2} at={0} pos="50% 40%" caption="Salto Ángel" />
    <Hand x={540} y={1150} at={s(0.3)} size={100} color={P.yellow}>también 14</Hand>
    <Credit k="angel" />
  </Desk>
);
const VenCarnaval: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🎭" x={540} y={400} at={0} size={240} rot={-6} seed="ven" bob={8} />
    <Strip x={540} y={640} at={s(0.2)} size={70} rot={-2}>carnaval</Strip>
    <Paper x={320} y={760} w={380} rot={-5} at={s(0.5)} seed="lun" pad={24}>
      <div style={{ fontFamily: marker, fontSize: 70, textAlign: "center", color: P.ink }}>LUNES</div>
      <div style={{ fontFamily: hand, fontSize: 48, textAlign: "center", color: P.green }}>libre ✓</div>
    </Paper>
    <Paper x={760} y={790} w={380} rot={4} at={s(0.8)} seed="mar" pad={24}>
      <div style={{ fontFamily: marker, fontSize: 70, textAlign: "center", color: P.ink }}>MARTES</div>
      <div style={{ fontFamily: hand, fontSize: 48, textAlign: "center", color: P.green }}>libre ✓</div>
    </Paper>
  </Desk>
);

// ---------- 6. Uruguay ----------
const UruMapa: React.FC = () => <Puesto c="Uruguay" n="15" view={SUR} color="#E0407B" done={C6} />;
const UruFoto: React.FC = () => (
  <Desk name="rojo">
    <Foto k="llamadas" x={540} y={240} w={880} h={600} rot={3} at={0} pos="30% 50%" caption="Las Llamadas, Montevideo" />
    <Hand x={540} y={1100} at={s(0.3)} size={110} color="#FFFFFF">15 feriados</Hand>
    <Credit k="llamadas" />
  </Desk>
);
const UruTrampa: React.FC = () => (
  <Desk name="cuadricula">
    <Note x={540} y={280} at={0} rot={-3} size={64} w={600}>pero hay trampa…</Note>
    {Array.from({ length: 15 }, (_, i) => (
      <Carta key={i} x={190 + (i % 5) * 175} y={560 + Math.floor(i / 5) * 200} at={s(0.1) + i} label="🎉" mark={i < 10 ? s(0.8) + i * 2 : undefined} markText="👷" w={130} />
    ))}
    <Strip x={540} y={1180} at={s(1.6)} size={62} rot={2}>en 10 se trabaja normal</Strip>
  </Desk>
);

// ---------- 7. Recordatorio + México ----------
const Podio: React.FC = () => (
  <Desk name="kraft">
    {[
      { n: "2", x: 250, h: 300 },
      { n: "1", x: 540, h: 420 },
      { n: "3", x: 830, h: 220 },
    ].map((p, i) => (
      <Paper key={p.n} x={p.x} y={1150 - p.h} w={250} h={p.h} rot={0} at={i * 3} seed={`pod${i}`} tape={false} pad={10} bg="#FFFFFF">
        <div style={{ fontFamily: marker, fontSize: 110, textAlign: "center", color: P.ink }}>{p.n}</div>
        <div style={{ fontFamily: marker, fontSize: 90, textAlign: "center", color: P.red }}>?</div>
      </Paper>
    ))}
    <Note x={540} y={260} at={s(0.6)} rot={-3} size={56} w={620}>🎁 y los 13 puentes de 2027, ya casi</Note>
  </Desk>
);
const Mexico: React.FC = () => {
  const ni = wordAt(7, "méxico", "ni");
  return (
    <Mapa from={LATAM} to={{ lon: -100, lat: 20, scale: 1250 }} dur={15} desk="noche" paint={{ ...C5, Mexico: ["#BDB3A3", 8] }} pins={[{ c: "Mexico", at: 12, label: "7", color: "#FFFFFF" }]}>
      <Foto k="mexico" x={720} y={980} w={420} h={300} rot={5} at={s(0.8)} caption="Oaxaca" />
      <Stamp x={540} y={560} at={ni} text="¡NI ENTRÓ!" size={100} />
    </Mapa>
  );
};

// ---------- 8. Chile ----------
const ChiMapa: React.FC = () => <Puesto c="Chile" n="16" view={SUR} color="#E0402B" done={C5} />;
const ChiFonda: React.FC = () => (
  <Desk name="azul">
    <Foto k="fonda" x={540} y={250} w={860} h={560} rot={-2} at={0} caption="fonda oficial, Fiestas Patrias" />
    <Strip x={540} y={1110} at={s(0.4)} size={66} rot={2}>septiembre = fondas</Strip>
    <Emoji e="🥟" x={150} y={1060} at={s(0.6)} size={110} seed="emp" />
    <Credit k="fonda" />
  </Desk>
);

// ---------- 9. Perú ----------
const PerMapa: React.FC = () => <Puesto c="Peru" n="16" view={{ lon: -73, lat: -14, scale: 1300 }} color="#E0402B" done={C4} extra={<Hand x={300} y={360} at={s(0.8)} size={66} color="#FFFFFF" rot={-4}>empata con Chile</Hand>} />;
const PerJulio: React.FC = () => {
  const k = (w: string) => wordAt(9, "su", w);
  return (
    <Desk name="kraft">
      <Foto k="lima" x={300} y={200} w={500} h={330} rot={-4} at={0} caption="Lima, 29 de julio" />
      <Calendario x={640} y={420} w={560} mes="JULIO" at={s(0.2)} rot={3} start={2} dias={[{ d: 28, at: k("28") }, { d: 29, at: k("29") }]} />
      <Credit k="lima" />
    </Desk>
  );
};

// ---------- 10. Argentina ----------
const ArgMapa: React.FC = () => <Puesto c="Argentina" n="19" view={SUR} color="#8E5BD0" done={C3} />;
const Arg19: React.FC = () => (
  <Desk name="cuadricula">
    <Hand x={540} y={280} size={90} at={0} color={P.blue}>19… pero ojo</Hand>
    {Array.from({ length: 19 }, (_, i) => (
      <Carta key={i} x={160 + (i % 5) * 190} y={520 + Math.floor(i / 5) * 190} at={i} label={i >= 16 ? "?" : "🎉"} color={i >= 16 ? P.note : "#FFFFFF"} w={120} />
    ))}
    <Doodle d={circlePath(540, 1090, 300, 115)} at={s(1.0)} color={P.red} width={10} />
    <Strip x={540} y={1260} at={s(1.2)} size={52} rot={-2}>3 días «no laborables»</Strip>
  </Desk>
);
const ArgJefe: React.FC = () => (
  <Desk name="kraft">
    <Paper x={540} y={300} w={760} rot={-2} at={0} seed="memo" pad={40}>
      <div style={{ fontFamily: marker, fontSize: 60, color: P.ink }}>DÍA NO LABORABLE</div>
      <div style={{ fontFamily: hand, fontSize: 56, color: P.ink, marginTop: 20 }}>¿mañana trabajas?</div>
      <div style={{ fontFamily: hand, fontSize: 56, color: P.ink, marginTop: 10 }}>☐ sí   ☐ no</div>
      <div style={{ fontFamily: hand, fontSize: 46, color: P.red, marginTop: 20 }}>firma: tu empresa</div>
    </Paper>
    <Emoji e="🤔" x={800} y={1050} at={s(0.5)} size={200} rot={8} seed="jefe" />
  </Desk>
);

// ---------- 11. Colombia ----------
const Redoble: React.FC = () => {
  const f = useCurrentFrame();
  const st = useStop();
  const sweep = interpolate(st, [0, 40], [0, 1], clamp);
  const lx = 300 + Math.sin(sweep * 9) * 280;
  const ly = 900 + Math.cos(sweep * 7) * 300;
  return (
    <AbsoluteFill>
      <Mapa from={LATAM} dim desk="noche" paint={C2} />
      <AbsoluteFill style={{ background: `radial-gradient(circle 230px at ${lx}px ${ly}px, rgba(0,0,0,0) 0%, rgba(0,0,0,0.72) 100%)` }} />
      <Emoji e="🥁" x={180 + (f % 6 < 3 ? 6 : -6)} y={1150} at={0} size={170} seed="red" />
      <Hand x={600} y={330} size={110} at={0} color={P.yellow} rot={-4}>el número 1…</Hand>
    </AbsoluteFill>
  );
};
const ColombiaUno: React.FC = () => (
  <Mapa from={LATAM} to={{ lon: -74, lat: 4, scale: 1500 }} dur={14} desk="rojo" paint={{ ...C2, Colombia: [P.yellow, 0] }} pins={[{ c: "Colombia", at: 6, label: "19", color: "#FFFFFF" }]}>
    <Foto k="barranquilla" x={790} y={960} w={440} h={300} rot={6} at={s(0.7)} pos="25% 50%" caption="Barranquilla" />
    <Stamp x={300} y={360} at={s(0.3)} text="¡COLOMBIA!" size={96} color="#1E1A16" />
  </Mapa>
);
const Chiquinquira: React.FC = () => (
  <Desk name="cuadricula">
    <Note x={540} y={260} at={0} rot={-3} size={58} w={720}>nuevo festivo · Ley 2578 de 2026</Note>
    <Calendario x={540} y={420} w={640} mes="JULIO 2026" at={s(0.2)} rot={2} start={2} dias={[{ d: 9, at: s(0.6) }, { d: 13, at: s(1.6) }]} />
    <Strip x={540} y={1120} at={s(0.9)} size={56} rot={-2}>Virgen de Chiquinquirá</Strip>
    <Doodle d={arrowPath(560, 640, 330, 790, 80)} at={s(1.2)} color={P.green} width={9} />
  </Desk>
);
const AlLunes: React.FC = () => (
  <Desk name="kraft">
    <Hand x={540} y={270} size={80} at={0} rot={-3}>19 festivos</Hand>
    {Array.from({ length: 19 }, (_, i) => {
      const moved = i < 11;
      return <Carta key={i} x={moved ? 160 + (i % 6) * 152 : 160 + ((i - 11) % 8) * 108} y={moved ? 560 + Math.floor(i / 6) * 180 : 1010} at={i} label={moved ? "L" : "·"} color={moved ? P.yellow : "#FFFFFF"} w={moved ? 110 : 80} />;
    })}
    <Strip x={540} y={1180} at={s(0.8)} size={56} rot={2}>11 se pasan al lunes</Strip>
  </Desk>
);
const PaisPuentes: React.FC = () => (
  <Desk name="verde">
    <Foto k="silleteros" x={540} y={230} w={820} h={600} rot={-2} at={0} pos="50% 35%" caption="silletero, Medellín" />
    <Stamp x={540} y={1120} at={s(0.3)} text="PAÍS DE LOS PUENTES" size={74} color={P.yellow} />
    <Credit k="silleteros" />
  </Desk>
);

// ---------- 12. Regalo: los 13 puentes de 2027 ----------
const Sobre: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🎁" x={540} y={620} at={0} size={360} seed="sob" bob={10} />
    <Hand x={540} y={1000} at={s(0.3)} size={90}>lo prometido</Hand>
  </Desk>
);
const PUENTES: [string, string][] = [
  ["ENE", "vie 1 · lun 11"],
  ["MAR", "lun 22 · jue 25 y vie 26"],
  ["MAY", "lun 10 · lun 31"],
  ["JUN", "lun 7"],
  ["JUL", "lun 5 · lun 12"],
  ["AGO", "lun 16"],
  ["OCT", "lun 18"],
  ["NOV", "lun 1 · lun 15"],
];
const Lista2027: React.FC = () => {
  const f = useCurrentFrame();
  return (
  <Desk name="kraft">
    <Paper x={540} y={230} w={960} rot={0} at={0} seed="l27" pad={36}>
      <div style={{ fontFamily: marker, fontSize: 64, color: P.red, lineHeight: 1 }}>13 puentes festivos 2027</div>
      <div style={{ fontFamily: hand, fontSize: 42, color: "#6D6253", marginBottom: 14 }}>Colombia · fines de semana largos</div>
      {PUENTES.map(([m, d], i) => (
        <div key={m} style={{ display: "flex", alignItems: "center", gap: 22, padding: "9px 0", borderTop: i ? "3px dashed #E2D8C3" : undefined, opacity: stopIn(f, s(0.2) + i * 3, 4) }}>
          <div style={{ width: 120, background: P.yellow, fontFamily: marker, fontSize: 40, textAlign: "center", padding: "4px 0", color: P.ink }}>{m}</div>
          <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 44, color: P.ink }}>{d}</div>
        </div>
      ))}
    </Paper>
    <Hand x={760} y={1270} at={s(1.0)} size={64} rot={-5} color={P.ink}>¡toma captura! 📸</Hand>
  </Desk>
  );
};

// ---------- 13. Cierre ----------
const CualPuente: React.FC = () => (
  <Desk name="menta">
    <Note x={540} y={330} at={0} rot={-3} size={74} w={720}>¿cuál puente usas primero?</Note>
    <Emoji e="🏖️" x={300} y={820} at={s(0.3)} size={200} rot={-8} seed="q1" />
    <Emoji e="⛰️" x={760} y={820} at={s(0.5)} size={200} rot={8} seed="q2" />
    <Hand x={540} y={1150} at={s(0.8)} size={70}>te leo en comentarios 👇</Hand>
  </Desk>
);
const Contacto: React.FC = () => (
  <Desk name="verde">
    <Tape x={540} y={300} rot={3} w={260} />
    <ZenContact />
  </Desk>
);

// ---------- Template pieces ----------
const Bug: React.FC = () => (
  <div style={{ position: "absolute", left: 36, top: 100, display: "flex", alignItems: "center", gap: 12, pointerEvents: "none" }}>
    <div style={{ filter: "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(4px 6px 4px rgba(0,0,0,0.3))" }}>
      <Logo size={74} />
    </div>
    <div style={{ background: "#FFFFFF", padding: "4px 16px 6px", rotate: "-2deg", filter: "drop-shadow(4px 6px 4px rgba(0,0,0,0.3))", fontFamily: hand, fontSize: 40, color: ZEN.green, lineHeight: 1 }}>Zen Travel Medellín</div>
  </div>
);
// Place in the countdown: "#7" written with a marker, circled, then parked in the corner.
const Puesto10: React.FC<{ n: number; of: number }> = ({ n }) => {
  const f = useCurrentFrame();
  const st = Math.floor((f * 12) / 30) * 2.5;
  const park = interpolate(st, [17.5, 27.5], [0, 1], clamp);
  const x = interpolate(park, [0, 1], [540, 930]);
  const y = interpolate(park, [0, 1], [860, 540]);
  const size = interpolate(park, [0, 1], [400, 110]);
  const dim = interpolate(f, [0, 2, 15, 22], [0, 0.4, 0.4, 0], clamp);
  const text = n === 10 ? "#10-8" : `#${n}`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: P.ink, opacity: dim }} />
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: "-6deg" }}>
        <div style={{ position: "absolute", left: "50%", top: "52%", width: size * (n === 10 ? 2.6 : 1.5), height: size * 1.1, translate: "-50% -50%", background: P.yellow, borderRadius: "48% 52% 45% 55%", filter: "drop-shadow(6px 10px 6px rgba(0,0,0,0.3))" }} />
        <div style={{ position: "relative", fontFamily: marker, fontSize: size * (n === 10 ? 0.7 : 1), color: P.ink, lineHeight: 1, whiteSpace: "nowrap", clipPath: `inset(0 ${100 - stopIn(f, 0, 7.5) * 100}% 0 0)` }}>{text}</div>
      </div>
    </AbsoluteFill>
  );
};

export const ZenFiesteros = makeSerieVideo({
  voice,
  voiceFolder: DIR,
  rate: RATE,
  listOf: 10,
  giftStep: 12,
  music: "music/funky.mp3",
  cycle: ["drop", "page", "tear", "drop", "slide", "page", "tear"],
  Num: Puesto10,
  Badge: NoteBadge,
  brand: { Bug, highlight: P.yellow, captionBox: "rgba(30,26,22,0.85)", base: P.kraft },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [HookFoto, HookMapa], ["y"]) },
    { name: "Bucle", shots: shotsOf(1, [Puentes13, Maleta], ["para"]) },
    { name: "Regla", shots: shotsOf(2, [ComoSeMide, Regla], ["contando"]) },
    { name: "10 a 8", n: 10, shots: shotsOf(3, [EmpateMapa, Empate12], ["con"]) },
    { name: "7 Nicaragua", n: 7, shots: shotsOf(4, [NicMapa, NicFoto, NicNuevos], ["con", "este"]) },
    { name: "6 Venezuela", n: 6, shots: shotsOf(5, [VenMapa, VenFoto, VenCarnaval], ["también", "carnaval"]) },
    { name: "5 Uruguay", n: 5, shots: shotsOf(6, [UruMapa, UruFoto, UruTrampa], ["con", "pero"]) },
    { name: "Recordatorio", shots: shotsOf(7, [Podio, Mexico], ["méxico"]) },
    { name: "4 Chile", n: 4, shots: shotsOf(8, [ChiMapa, ChiFonda], ["en"]) },
    { name: "3 Perú", n: 3, shots: shotsOf(9, [PerMapa, PerJulio], ["su"]) },
    { name: "2 Argentina", n: 2, shots: shotsOf(10, [ArgMapa, Arg19, ArgJefe], ["pero", "y"]) },
    { name: "1 Colombia", n: 1, shots: shotsOf(11, [Redoble, ColombiaUno, Chiquinquira, AlLunes, PaisPuentes], ["colombia", "este", "como", "somos"]) },
    { name: "Regalo", hold: 90, shots: shotsOf(12, [Sobre, Lista2027], ["enero"], 3) },
    { name: "Cierre", shots: shotsOf(13, [CualPuente, Contacto], ["y"], 3) },
  ],
});

// Frame 0 / cover.
export const MiniZenFiesteros: React.FC = () => <HookFoto />;
