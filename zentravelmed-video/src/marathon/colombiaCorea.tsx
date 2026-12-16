// Zen Travel Medellín · «Colombia y Corea del Sur» (2026-12-16). Pedido del usuario. Primer video con el
// prompt maestro de alta retención: gancho de desafío (¿qué país de Latinoamérica tiene un parque en Corea?)
// → respuesta + bucle (al final, cómo viajar a Corea) → la guerra y el Batallón Colombia → recompensa a mitad
// (lo que pasó en 2023) → gratitud, relaciones y comercio → los 69 desaparecidos → recompensa cumplida →
// preguntas de viaje (para captura) → pregunta de comentarios + seguir + contacto.
// STYLE B · papel recortado: fotos reales impresas con cinta, mapa del mundo de papel, sellos de pasaporte,
// sobres, notas y garabatos con marcador. Datos verificados en voz-zen-colombia-corea.json.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-50m.json";
import { Logo } from "../components/Logo";
import { sans } from "../fonts";
import voice from "../voiceover-zen-colombia-corea.json";
import { arrowPath, circlePath, checkPath, Desk, Doodle, Emoji, hand, Hand, jit, marker, Note, NoteBadge, P, Paper, Stamp, Sticker, stopIn, Strip, Tape, useStop } from "../estilos/papel";
import type { DeskName } from "../estilos/papel";
import { makeSerieVideo } from "../tanosoft/serie/SerieTemplate";
import type { SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const RATE = 1.2;
const DIR = "zen-colombia-corea";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const KR_RED = "#CD2E3A";
const KR_BLUE = "#0047A0";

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
// Frame, inside the shot that starts at word `from` (n-th match; "" = start of the scene), where `w` is said.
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

// ---------- Credits ----------
const CRED: Record<string, string> = {
  batallon: "Benavides777 · CC0 · Wikimedia Commons",
  batallon2: "Gilberto Diaz Velasco · Dominio público · Wikimedia Commons",
  palacio: "Basile Morin · CC BY-SA 4.0 · Wikimedia Commons",
  seul: "Arturbraun · CC BY-SA 4.0 · Wikimedia Commons",
  b4: "Gilberto Diaz Velasco · Dominio público · Wikimedia Commons",
  b5: "Gilberto Diaz Velasco · Dominio público · Wikimedia Commons",
  b6: "Gilberto Diaz Velasco · Dominio público · Wikimedia Commons",
  b8: "Gilberto Diaz Velasco · Dominio público · Wikimedia Commons",
  b7: "Gilberto Diaz Velasco · Dominio público · Wikimedia Commons",
  b13: "Gilberto Diaz Velasco · Dominio público · Wikimedia Commons",
  baldy: "United States Air Force · Dominio público · Wikimedia Commons",
  onu: "Bubbahotepblues · CC BY-SA 4.0 · Wikimedia Commons",
  banderas: "Bubbahotepblues · CC BY-SA 4.0 · Wikimedia Commons",
  muro: "Bubbahotepblues · CC BY-SA 4.0 · Wikimedia Commons",
  cementerio: "Leon Petrosyan · CC BY-SA 3.0 · Wikimedia Commons",
  puerto: "Geni · CC BY-SA 4.0 · Wikimedia Commons",
  incheon: "Arne Müseler · CC BY-SA 3.0 de · Wikimedia Commons",
  gamcheon: "RonanHoogmoed · CC BY-SA 4.0 · Wikimedia Commons",
};
const CreditText: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.9)", textShadow: "0 2px 6px #000" }}>📷 {text}</div>
);
const Credit: React.FC<{ k: string | string[] }> = ({ k }) => <CreditText text={(Array.isArray(k) ? k : [k]).map((x) => CRED[x] ?? "Wikimedia Commons").filter((v, i, a) => a.indexOf(v) === i).join("  ·  ")} />;

// ---------- Photo print taped on the desk ----------
const Foto: React.FC<{ k: string; x: number; y: number; w: number; h: number; rot?: number; at?: number; pos?: string; caption?: string }> = ({ k, x, y, w, h, rot = 0, at = 0, pos = "50% 50%", caption }) => (
  <Paper x={x} y={y} w={w} rot={rot} at={at} seed={`f${k}${x}`} pad={22}>
    <Img src={staticFile(`${DIR}/${k}.jpg`)} style={{ width: w - 44, height: h, objectFit: "cover", objectPosition: pos, display: "block" }} />
    {caption ? <div style={{ fontFamily: hand, fontSize: 50, color: P.ink, textAlign: "center", marginTop: 8, lineHeight: 1 }}>{caption}</div> : null}
  </Paper>
);
// ---------- Paper map of the world ----------
const topo = world as unknown as Topology;
const FEATS = (feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>).features.filter((f) => f.properties.name !== "Antarctica");
type View = { lon: number; lat: number; scale: number };
type LL = [number, number];
const MUNDO: View = { lon: -25, lat: 22, scale: 190 };
const PACIFICO: View = { lon: -150, lat: 22, scale: 200 };
const LATAM: View = { lon: -75, lat: -12, scale: 640 };
const COREA: View = { lon: 127.8, lat: 36.4, scale: 4200 };
const PENINSULA: View = { lon: 127.5, lat: 38.3, scale: 2700 };
const PL: Record<string, LL> = { bogota: [-74.07, 4.71], seul: [126.98, 37.57], incheon: [126.68, 37.47], busan: [129.04, 35.18], monte: [127.0, 38.1] };
const LATAM_NAMES = ["Mexico", "Guatemala", "Belize", "Honduras", "El Salvador", "Nicaragua", "Costa Rica", "Panama", "Cuba", "Haiti", "Dominican Rep.", "Colombia", "Venezuela", "Ecuador", "Peru", "Brazil", "Bolivia", "Paraguay", "Chile", "Argentina", "Uruguay", "Guyana", "Suriname"];

type Pin = { ll: LL; at: number; label: string; color?: string; dy?: number; size?: number };
type Line = { a: LL; b: LL; at: number; color?: string; bend?: number; dur?: number; via?: LL };
const Mapa: React.FC<{ from: View; to?: View; dur?: number; paint?: Record<string, [string, number]>; pins?: Pin[]; lines?: Line[]; desk?: DeskName; children?: React.ReactNode }> = ({
  from,
  to,
  dur = 24,
  paint = {},
  pins = [],
  lines = [],
  desk = "azul",
  children,
}) => {
  const f = useCurrentFrame();
  const st = useStop();
  const t = to ? interpolate(st, [0, dur], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }) : 0;
  const v = to ? { lon: from.lon + (to.lon - from.lon) * t, lat: from.lat + (to.lat - from.lat) * t, scale: Math.exp(Math.log(from.scale) + (Math.log(to.scale) - Math.log(from.scale)) * t) } : from;
  const proj = geoMercator().rotate([-v.lon, 0]).center([0, v.lat]).scale(v.scale).translate([540, 860]);
  const path = geoPath(proj);
  return (
    <Desk name={desk}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="cc-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="5" dy="8" stdDeviation="4" floodColor="#000" floodOpacity="0.28" />
          </filter>
        </defs>
        <g filter="url(#cc-shadow)">
          {FEATS.map((ft, i) => {
            const p = paint[ft.properties.name];
            const on = p ? stopIn(f, p[1], 5) : 0;
            return <path key={i} d={path(ft) ?? ""} fill={on > 0 ? p![0] : "#F6EEDC"} stroke="#FFFFFF" strokeWidth={v.scale > 1500 ? 5 : 2.5} strokeLinejoin="round" />;
          })}
        </g>
      </svg>
      {lines.map((l, i) => {
        const A = proj(l.a);
        const B = proj(l.b);
        if (!A || !B) return null;
        if (l.via) {
          const V = proj(l.via)!;
          return (
            <React.Fragment key={i}>
              <Doodle d={`M ${A[0]} ${A[1]} Q ${(A[0] + V[0]) / 2} ${Math.min(A[1], V[1]) - 160} ${V[0]} ${V[1]}`} at={l.at} color={l.color ?? P.red} width={10} dur={l.dur ?? 12} />
              <Doodle d={arrowPath(V[0], V[1], B[0], B[1], l.bend ?? 50)} at={l.at + 14} color={l.color ?? P.red} width={10} dur={l.dur ?? 12} />
            </React.Fragment>
          );
        }
        return <Doodle key={i} d={arrowPath(A[0], A[1], B[0], B[1], l.bend ?? 80)} at={l.at} color={l.color ?? P.red} width={11} dur={l.dur ?? 14} />;
      })}
      {pins.map((pin, i) => {
        const xy = proj(pin.ll);
        if (!xy) return null;
        const p = stopIn(f, pin.at, 5);
        if (p === 0) return null;
        return (
          <div key={i} style={{ position: "absolute", left: xy[0], top: xy[1] + (pin.dy ?? 0), translate: "-50% -100%", scale: String(1 + (1 - p) * 0.5), rotate: `${jit(`pin${i}`, st, 2)}deg`, textAlign: "center" }}>
            <div style={{ display: "inline-block", background: pin.color ?? P.yellow, border: "5px solid #fff", borderRadius: 20, padding: "2px 16px 4px", fontFamily: marker, fontSize: pin.size ?? 44, color: P.ink, lineHeight: 1.05, whiteSpace: "nowrap", filter: "drop-shadow(4px 7px 4px rgba(0,0,0,0.35))" }}>{pin.label}</div>
            <div style={{ width: 0, height: 0, margin: "0 auto", borderLeft: "11px solid transparent", borderRight: "11px solid transparent", borderTop: `18px solid ${P.red}` }} />
          </div>
        );
      })}
      {children}
      <CreditText text="Mapa: Natural Earth" />
    </Desk>
  );
};

// Passport stamp (round, ink colour) that slams in.
const Sello: React.FC<{ x: number; y: number; at: number; top: string; mid: string; bot?: string; color?: string; rot?: number; size?: number }> = ({ x, y, at, top, mid, bot, color = KR_BLUE, rot = -12, size = 300 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 5], [0, 1], clamp);
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(2 - p), opacity: 0.85 * p, border: `8px solid ${color}`, borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color, fontFamily: marker, textAlign: "center", lineHeight: 1, boxShadow: `inset 0 0 0 10px transparent, inset 0 0 0 14px ${color}` }}>
      <div style={{ fontSize: size * 0.11 }}>{top}</div>
      <div style={{ fontSize: size * 0.22, margin: "8px 0" }}>{mid}</div>
      {bot ? <div style={{ fontSize: size * 0.1 }}>{bot}</div> : null}
    </div>
  );
};
// Big number written with marker (rolls up).
const Cifra: React.FC<{ to: number; at: number; x?: number; y: number; size: number; color?: string; dur?: number; suffix?: string }> = ({ to, at, x = 540, y, size, color = P.ink, dur = 20, suffix = "" }) => {
  const f = useCurrentFrame();
  const st = Math.floor((f * 12) / 30) * 2.5;
  if (f < at) return null;
  const v = Math.round(to * interpolate(st, [at, at + dur], [0, 1], { ...clamp, easing: (x2) => 1 - (1 - x2) ** 2 }));
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", fontFamily: marker, fontSize: size, color, lineHeight: 1, whiteSpace: "nowrap", rotate: "-3deg" }}>{v.toLocaleString("es-CO").replace(/,/g, ".")}{suffix}</div>;
};
// Small flag cut-outs.
const BanderaCO: React.FC<{ w?: number }> = ({ w = 150 }) => (
  <div style={{ width: w, height: w * 0.66, display: "flex", flexDirection: "column" }}>
    <div style={{ flex: 2, background: "#FCD116" }} />
    <div style={{ flex: 1, background: "#003893" }} />
    <div style={{ flex: 1, background: "#CE1126" }} />
  </div>
);
const BanderaKR: React.FC<{ w?: number }> = ({ w = 150 }) => (
  <div style={{ position: "relative", width: w, height: w * 0.66, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: w * 0.3, height: w * 0.3, borderRadius: "50%", background: `linear-gradient(180deg, ${KR_RED} 50%, ${KR_BLUE} 50%)`, rotate: "34deg" }} />
    {[
      [0.2, 0.22, -56],
      [0.8, 0.22, 56],
      [0.2, 0.78, 56],
      [0.8, 0.78, -56],
    ].map(([x, y, r], i) => (
      <div key={i} style={{ position: "absolute", left: w * x, top: w * 0.66 * y, translate: "-50% -50%", rotate: `${r}deg`, display: "flex", flexDirection: "column", gap: w * 0.016 }}>
        {[0, 1, 2].map((k) => (
          <div key={k} style={{ width: w * 0.16, height: w * 0.028, background: "#000" }} />
        ))}
      </div>
    ))}
  </div>
);

// =====================================================================
// 0 · Gancho (desafío)
// =====================================================================
const HookFoto: React.FC = () => (
  <Desk name="noche">
    <Foto k="palacio" x={540} y={190} w={940} h={660} rot={-2} at={-20} pos="50% 55%" />
    <Hand x={540} y={1010} size={92} rot={-3} at={-20} color="#FFFFFF">¿A ver si sabes?</Hand>
    <Strip x={540} y={1140} rot={2} at={-20} size={50}>un parque en Corea del Sur…</Strip>
    <Strip x={540} y={1250} rot={-2} at={wordAt(0, "", "en") - 2} size={50} bg={P.yellow}>¿para qué país latino?</Strip>
    <Sticker x={880} y={880} at={-20} rot={10} seed="krf">
      <BanderaKR w={170} />
    </Sticker>
    <Credit k="palacio" />
  </Desk>
);
const HookMapa: React.FC = () => {
  const pins: Pin[] = [
    { ll: [-102, 23], at: 0, label: "?" },
    { ll: [-64, -34], at: 3, label: "?" },
    { ll: [-74, 4.5], at: 6, label: "?" },
    { ll: [-52, -10], at: 9, label: "?" },
    { ll: [-75.5, -10], at: 12, label: "?" },
    { ll: [-71, -30], at: 15, label: "?" },
  ];
  return (
    <Mapa from={LATAM} desk="noche" pins={pins}>
      <Hand x={540} y={300} size={86} rot={-4} at={2} color="#FFFFFF">¿Cuál crees?</Hand>
    </Mapa>
  );
};

// 1 · Respuesta + bucle
const EsColombia: React.FC = () => (
  <Mapa from={LATAM} desk="noche" paint={{ Colombia: [P.yellow, 2] }} pins={[{ ll: [-74, 4.5], at: 4, label: "¡COLOMBIA!", size: 60 }]}>
    <Doodle d={circlePath(540 + 0, 700, 170, 150)} at={6} color={P.red} width={12} />
  </Mapa>
);
const Maleta: React.FC = () => (
  <Desk name="kraft">
    <Paper x={540} y={330} w={560} rot={-4} at={0} seed="pas" bg="#7A1F2B" pad={40}>
      <div style={{ height: 520, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, color: "#E9C46A", fontFamily: sans, fontWeight: 800, textAlign: "center" }}>
        <div style={{ fontSize: 40, letterSpacing: 4 }}>REPÚBLICA DE COLOMBIA</div>
        <div style={{ fontSize: 120 }}>🛂</div>
        <div style={{ fontSize: 52, letterSpacing: 6 }}>PASAPORTE</div>
      </div>
    </Paper>
    <Note x={540} y={1010} at={wordAt(1, "y", "final")} rot={3} w={720} size={66}>al final: lo que necesitas para viajar a Corea ✈️</Note>
    <Emoji e="🎁" x={890} y={300} at={wordAt(1, "y", "final")} size={130} rot={12} seed="gift" />
  </Desk>
);

// 2 · Distancia
const Distancia: React.FC = () => (
  <Mapa from={PACIFICO} desk="azul" paint={{ Colombia: [P.yellow, -20], "South Korea": [KR_RED, -20] }} lines={[{ a: PL.bogota, b: PL.seul, at: 4, bend: 120, dur: 16 }]} pins={[{ ll: PL.bogota, at: 0, label: "Bogotá" }, { ll: PL.seul, at: 2, label: "Seúl" }]}>
    <Paper x={540} y={1160} w={640} rot={-2} at={wordAt(2, "", "15000") - 4} seed="km" pad={20}>
      <Cifra to={14834} at={wordAt(2, "", "15000") - 4} y={70} size={120} x={300} suffix=" km" />
      <div style={{ height: 140 }} />
    </Paper>
  </Mapa>
);
const Guerra1950: React.FC = () => (
  <Desk name="rojo">
    <Foto k="batallon2" x={540} y={260} w={900} h={620} rot={2} at={0} pos="50% 50%" />
    <Hand x={540} y={1110} size={84} rot={-3} at={wordAt(2, "aun", "empezó")} color="#FFFFFF">empezó con una guerra</Hand>
    <Credit k="batallon2" />
  </Desk>
);

// 3 · La guerra
const Invasion: React.FC = () => (
  <Mapa
    from={PENINSULA}
    desk="cuadricula"
    paint={{ "North Korea": ["#8C8C8C", 0], "South Korea": [KR_RED, 0] }}
    lines={[{ a: [127.0, 40.3], b: [127.4, 36.4], at: wordAt(3, "", "invadió") - 4, color: P.ink, bend: -40 }]}
    pins={[{ ll: [126.9, 40.6], at: 4, label: "NORTE", color: "#D9D9D9" }, { ll: [128.2, 35.9], at: 8, label: "SUR" }]}
  >
    <Stamp x={540} y={330} at={0} text="25 · JUNIO · 1950" color={P.ink} rot={-4} size={66} />
  </Mapa>
);
const ONU: React.FC = () => (
  <Desk name="azul">
    <Sticker x={540} y={560} at={0} rot={-4} seed="un">
      <div style={{ width: 380, height: 380, borderRadius: "50%", background: "#5B92E5", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: marker, fontSize: 130, color: "#fff" }}>ONU</div>
    </Sticker>
    <Strip x={540} y={900} rot={-3} at={6} size={80} bg={P.yellow}>¡PIDE AYUDA!</Strip>
    <Emoji e="📢" x={840} y={380} at={4} size={140} rot={14} seed="meg" />
  </Desk>
);
const SoloUno: React.FC = () => {
  const col = wordAt(3, "de", "colombia");
  const grey = Object.fromEntries(LATAM_NAMES.map((n, i) => [n, ["#BDB3A3", 2 + (i % 6)] as [string, number]]));
  return (
    <Mapa from={LATAM} desk="noche" paint={{ ...grey, Colombia: [P.yellow, col] }}>
      <Hand x={540} y={300} size={76} rot={-3} at={0} color="#FFFFFF">solo 1 país mandó soldados</Hand>
      <Doodle d={checkPath(640, 700, 1.6)} at={col + 2} color={P.green} width={18} />
    </Mapa>
  );
};

// 4 · Batallón
const Batallon: React.FC = () => (
  <Desk name="verde">
    <Foto k="b6" x={540} y={200} w={940} h={700} rot={-2} at={0} pos="40% 50%" />
    <Paper x={540} y={1060} w={620} rot={3} at={wordAt(4, "", "5000") - 3} seed="cinco" pad={16} bg={P.yellow} tape={false}>
      <div style={{ fontFamily: marker, fontSize: 92, color: P.ink, textAlign: "center", lineHeight: 1.05 }}>≈ 5.000</div>
      <div style={{ fontFamily: hand, fontSize: 52, color: P.ink, textAlign: "center" }}>colombianos</div>
    </Paper>
    <Credit k="b6" />
  </Desk>
);
const Fragata: React.FC = () => (
  <Desk name="azul">
    <Emoji e="🚢" x={540} y={560} at={0} size={420} rot={-4} seed="ship" bob={10} />
    <Paper x={540} y={760} w={1000} h={120} rot={1} at={0} seed="ola" bg="#2F6FD6" tape={false} torn pad={0} />
    <Strip x={540} y={1060} rot={-2} at={wordAt(4, "y", "almirante") - 2} size={64}>fragata «Almirante Padilla»</Strip>
    <Hand x={540} y={330} size={70} rot={-3} at={2} color="#FFFFFF">la Armada también fue</Hand>
    <Emoji e="⚓" x={540} y={1240} at={4} size={110} rot={-10} seed="anc" />
  </Desk>
);
const Llegaron: React.FC = () => (
  <Mapa from={PACIFICO} to={{ lon: -175, lat: 25, scale: 230 }} dur={16} desk="cuadricula" paint={{ Colombia: [P.yellow, -20], "South Korea": [KR_RED, -20] }} lines={[{ a: PL.bogota, b: PL.busan, at: 2, bend: 110 }]}>
    <Sello x={540} y={360} at={wordAt(4, "llegaron", "1951")} top="BUSAN" mid="1951" bot="JUNIO" color={KR_BLUE} />
  </Mapa>
);

// 5 · Monte Calvo
const MonteCalvo: React.FC = () => (
  <Desk name="kraft">
    <Foto k="baldy" x={540} y={230} w={940} h={700} rot={-1} at={0} />
    <Doodle d={circlePath(540, 560, 300, 200)} at={10} color={P.red} width={12} />
    <Strip x={540} y={1110} rot={-3} at={wordAt(5, "", "monte") - 2} size={74}>MONTE CALVO · 1953</Strip>
    <Credit k="baldy" />
  </Desk>
);
const Bajas: React.FC = () => (
  <Desk name="noche">
    <Paper x={300} y={520} w={420} rot={-4} at={wordAt(5, "toda", "163") - 4} seed="m" pad={24}>
      <Cifra to={163} at={wordAt(5, "toda", "163") - 4} y={110} x={186} size={150} color={P.red} />
      <div style={{ height: 200 }} />
      <div style={{ fontFamily: hand, fontSize: 54, textAlign: "center", color: P.ink }}>murieron</div>
    </Paper>
    <Paper x={780} y={720} w={420} rot={4} at={wordAt(5, "toda", "448") - 4} seed="h" pad={24}>
      <Cifra to={448} at={wordAt(5, "toda", "448") - 4} y={110} x={186} size={150} color={P.blue} />
      <div style={{ height: 200 }} />
      <div style={{ fontFamily: hand, fontSize: 54, textAlign: "center", color: P.ink }}>heridos</div>
    </Paper>
    <Hand x={540} y={1290} size={52} rot={-2} at={4} color="#FFFFFF" font="hand">Fuente: Ministerio de Veteranos de Corea</Hand>
  </Desk>
);

// 6 · Recompensa a mitad
const SobreCerrado: React.FC<{ open?: number }> = ({ open }) => {
  const f = useCurrentFrame();
  const st = useStop();
  const o = open !== undefined ? stopIn(f, open, 8) : 0;
  return (
    <Sticker x={540} y={640} at={0} rot={-4 + Math.sin(st / 4) * 2} seed="sob">
      <div style={{ position: "relative", width: 720, height: 460, background: "#F3E6C8", overflow: "visible" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 720, height: 300, background: "#E8D6AE", clipPath: "polygon(0 0, 100% 0, 50% 100%)", transformOrigin: "50% 0", transform: `rotateX(${o * 180}deg)` }} />
        <div style={{ position: "absolute", left: 300, top: 230, width: 120, height: 120, borderRadius: "50%", background: KR_RED, opacity: 1 - o, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: marker, fontSize: 46, color: "#fff" }}>2023</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", fontFamily: hand, fontSize: 52, color: P.ink }}>{o > 0.5 ? "noviembre de 2023…" : "no abrir hasta el final"}</div>
      </div>
    </Sticker>
  );
};
const Promesa: React.FC = () => (
  <Desk name="rojo">
    <Hand x={540} y={260} size={80} rot={-3} at={0} color="#FFFFFF">la historia no terminó…</Hand>
    <SobreCerrado />
    <Strip x={540} y={1120} rot={2} at={wordAt(6, "", "emocionante") - 4} size={62} bg={P.yellow}>lo más emocionante, al final</Strip>
  </Desk>
);

// 7 · Relaciones
const Relaciones: React.FC = () => (
  <Desk name="cuadricula">
    <Paper x={540} y={240} w={800} rot={-2} at={0} seed="doc" pad={40}>
      <div style={{ fontFamily: hand, fontSize: 52, color: "#6D6253", textAlign: "center" }}>10 de marzo de</div>
      <div style={{ fontFamily: marker, fontSize: 170, color: P.ink, textAlign: "center", lineHeight: 1 }}>1962</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: P.ink, textAlign: "center", marginTop: 16 }}>RELACIONES DIPLOMÁTICAS</div>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 40 }}>
        <BanderaCO w={200} />
        <div style={{ fontSize: 110, lineHeight: 1 }}>🤝</div>
        <BanderaKR w={200} />
      </div>
    </Paper>
    <Hand x={540} y={1150} size={92} rot={-4} at={wordAt(7, "", "corea") - 2} color={P.red}>y Corea no olvidó ❤️</Hand>
  </Desk>
);

// 8 · Gratitud
const Incheon: React.FC = () => (
  <Mapa from={PENINSULA} to={COREA} dur={14} desk="menta" paint={{ "South Korea": ["#FFFFFF", -20] }} pins={[{ ll: PL.incheon, at: 6, label: "Incheon" }]}>
    <Note x={540} y={1080} at={wordAt(8, "", "monumento") - 2} rot={-3} w={760} size={58}>parque con monumento al Batallón Colombia</Note>
  </Mapa>
);
const Busan: React.FC = () => (
  <Desk name="azul">
    <Foto k="onu" x={540} y={200} w={940} h={640} rot={2} at={0} />
    <Strip x={540} y={1020} rot={-2} at={4} size={56}>Cementerio de la ONU · Busan</Strip>
    <Note x={540} y={1130} at={wordAt(8, "en", "estatua", 2) - 2} rot={3} w={700} size={54}>ahí está la estatua del soldado colombiano (2021)</Note>
    <Credit k="onu" />
  </Desk>
);
const Pagoda: React.FC = () => (
  <Desk name="kraft">
    <Paper x={540} y={250} w={760} rot={-3} at={0} seed="pg" pad={30} bg="#FFF8EC">
      <div style={{ height: 520, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <svg width={420} height={420} viewBox="0 0 200 200">
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <path d={`M ${30 + k * 18} ${150 - k * 45} Q 100 ${128 - k * 45} ${170 - k * 18} ${150 - k * 45} L ${150 - k * 18} ${140 - k * 45} L ${50 + k * 18} ${140 - k * 45} Z`} fill={KR_RED} stroke={P.ink} strokeWidth={3} />
              <rect x={60 + k * 14} y={150 - k * 45} width={80 - k * 28} height={32} fill="#F3E6C8" stroke={P.ink} strokeWidth={3} />
            </g>
          ))}
          <line x1={100} y1={40} x2={100} y2={20} stroke={P.ink} strokeWidth={4} />
        </svg>
        <div style={{ fontFamily: hand, fontSize: 56, color: P.ink }}>La Pagoda · Bogotá</div>
      </div>
    </Paper>
    <Strip x={540} y={1060} rot={2} at={wordAt(8, "y", "regaló") - 2} size={60} bg={P.yellow}>regalo de Corea 🎁</Strip>
    <Hand x={540} y={1180} size={46} rot={-2} at={8} color={P.ink} font="hand">Escuela Superior de Guerra</Hand>
  </Desk>
);

// 9 · Hoy
const Puerto: React.FC = () => (
  <Desk name="azul">
    <Foto k="puerto" x={540} y={220} w={940} h={600} rot={-2} at={0} />
    <Stamp x={540} y={1040} at={wordAt(9, "", "tratado") - 2} text="TLC · 2016" color={P.yellow} rot={-6} size={84} />
    <Credit k="puerto" />
  </Desk>
);
const Barras: React.FC = () => {
  const f = useCurrentFrame();
  const a = stopIn(f, 4, 8);
  const b = stopIn(f, wordAt(9, "lo", "duplicado") - 6, 10);
  return (
    <Desk name="cuadricula">
      <Hand x={540} y={260} size={50} rot={-2} at={0} color={P.ink}>lo que Colombia le vende a Corea</Hand>
      {[
        { x: 330, h: 300 * a, v: "US$ 489 M", y: "2016", c: "#BDB3A3" },
        { x: 750, h: 725 * b, v: "US$ 1.180 M", y: "2024", c: P.green },
      ].map((r) => (
        <React.Fragment key={r.y}>
          <div style={{ position: "absolute", left: r.x - 130, top: 1240 - r.h, width: 260, height: r.h, background: r.c, border: "5px solid #fff", filter: "drop-shadow(5px 8px 5px rgba(0,0,0,0.3))" }} />
          <div style={{ position: "absolute", left: r.x, top: 1200 - r.h, translate: "-50% -100%", fontFamily: marker, fontSize: 52, color: P.ink, whiteSpace: "nowrap", opacity: r.h > 10 ? 1 : 0 }}>{r.v}</div>
          <div style={{ position: "absolute", left: r.x, top: 1270, translate: "-50% 0", fontFamily: marker, fontSize: 60, color: P.ink }}>{r.y}</div>
        </React.Fragment>
      ))}
      <Sticker x={860} y={420} at={wordAt(9, "lo", "duplicado")} rot={10} seed="x2">
        <div style={{ background: P.yellow, borderRadius: "50%", width: 190, height: 190, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: marker, fontSize: 80, color: P.ink }}>×2,4</div>
      </Sticker>
      <Emoji e="☕" x={160} y={540} at={10} size={110} rot={-10} seed="caf" />
      <Emoji e="💐" x={330} y={700} at={14} size={100} rot={8} seed="flo" />
    </Desk>
  );
};
const Secreto: React.FC = () => (
  <Desk name="noche">
    <Emoji e="🤫" x={540} y={560} at={0} size={300} rot={-6} seed="shh" />
    <Hand x={540} y={950} size={84} rot={-3} at={4} color="#FFFFFF">algo que casi nadie sabe…</Hand>
  </Desk>
);

// 10 · Desaparecidos
const Sesenta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk name="noche">
      <Cifra to={69} at={wordAt(10, "", "69") - 4} y={420} size={320} color={P.yellow} dur={14} />
      <Hand x={540} y={650} size={70} rot={-2} at={wordAt(10, "", "desaparecidos") - 2} color="#FFFFFF">colombianos desaparecidos</Hand>
      <div style={{ position: "absolute", left: 90, right: 90, top: 760, display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
        {Array.from({ length: 69 }, (_, i) => (
          <div key={i} style={{ width: 52, height: 60, opacity: stopIn(f, 8 + i * 0.6, 3), position: "relative" }}>
            <div style={{ position: "absolute", left: 14, top: 0, width: 24, height: 24, borderRadius: "50%", background: "#F6EEDC" }} />
            <div style={{ position: "absolute", left: 4, top: 28, width: 44, height: 30, borderRadius: "22px 22px 6px 6px", background: "#F6EEDC" }} />
          </div>
        ))}
      </div>
    </Desk>
  );
};
const ADN: React.FC = () => (
  <Mapa from={PACIFICO} desk="menta" paint={{ Colombia: [P.yellow, -20], "South Korea": [KR_RED, -20] }} lines={[{ a: PL.bogota, b: PL.seul, at: wordAt(10, "y", "enviarlo") - 4, bend: 120, color: P.blue }]}>
    <Sticker x={540} y={330} at={wordAt(10, "y", "adn") - 4} rot={-6} seed="adn">
      <div style={{ background: "#fff", padding: "14px 30px", fontFamily: marker, fontSize: 92, color: P.blue, display: "flex", alignItems: "center", gap: 16 }}>🧬 ADN</div>
    </Sticker>
    <Stamp x={540} y={1180} at={6} text="2025" color={P.red} rot={-8} size={80} />
  </Mapa>
);

// 11 · Lo prometido (2023)
const Abre: React.FC = () => (
  <Desk name="rojo">
    <Hand x={540} y={260} size={86} rot={-3} at={0} color="#FFFFFF">lo prometido…</Hand>
    <SobreCerrado open={wordAt(11, "", "noviembre") - 4} />
  </Desk>
);
const Viajaron: React.FC = () => (
  <Desk name="azul">
    <Foto k="banderas" x={540} y={220} w={940} h={620} rot={-2} at={0} />
    <Paper x={540} y={1010} w={720} rot={2} at={wordAt(11, "en", "4") - 6} seed="4v" pad={20} bg={P.yellow} tape={false}>
      <div style={{ fontFamily: marker, fontSize: 74, color: P.ink, textAlign: "center", lineHeight: 1.05 }}>4 veteranos</div>
      <div style={{ fontFamily: hand, fontSize: 50, color: P.ink, textAlign: "center" }}>70 años después, volvieron a Corea</div>
    </Paper>
    <Credit k="banderas" />
  </Desk>
);
const Honores: React.FC = () => (
  <Desk name="noche">
    <Foto k="cementerio" x={540} y={220} w={940} h={660} rot={1} at={0} />
    <Stamp x={540} y={680} at={wordAt(11, "fueron", "honores") - 2} text="CON HONORES" color={P.yellow} rot={-8} size={86} />
    <Strip x={540} y={1050} rot={-2} at={wordAt(11, "fueron", "busan") - 2} size={58}>Cementerio de la ONU · Busan</Strip>
    <Credit k="cementerio" />
  </Desk>
);
const Primeros: React.FC = () => (
  <Desk name="kraft">
    <Foto k="muro" x={540} y={200} w={940} h={560} rot={-2} at={0} />
    <Note x={540} y={900} at={2} rot={-3} w={820} size={60}>los primeros colombianos sepultados ahí después de morir en su tierra</Note>
    <Sticker x={170} y={860} at={8} rot={-12} seed="co">
      <BanderaCO w={160} />
    </Sticker>
    <Credit k="muro" />
  </Desk>
);

// 12 · Viajar a Corea (preguntas frecuentes, para captura)
const SinVisa: React.FC = () => (
  <Desk name="cuadricula">
    <Hand x={540} y={250} size={84} rot={-3} at={0} color={P.ink}>¿y cómo vas tú?</Hand>
    <Paper x={540} y={360} w={760} rot={2} at={2} seed="pp" pad={30} bg="#FFF8EC">
      <div style={{ height: 560, fontFamily: sans, fontWeight: 800, fontSize: 34, color: "#B8A98F", letterSpacing: 4 }}>PASAPORTE · VISAS</div>
    </Paper>
    <Sello x={420} y={640} at={wordAt(12, "", "visa") - 2} top="SIN VISA" mid="TURISTA" bot="COREA DEL SUR" color={KR_BLUE} rot={-12} />
    <Sello x={700} y={760} at={wordAt(12, "", "90") - 2} top="HASTA" mid="90 DÍAS" color={KR_RED} rot={10} size={260} />
  </Desk>
);
const Escala: React.FC = () => (
  <Mapa from={MUNDO} to={{ lon: -60, lat: 30, scale: 175 }} dur={10} desk="azul" paint={{ Colombia: [P.yellow, -20], "South Korea": [KR_RED, -20] }} lines={[{ a: PL.bogota, b: PL.seul, via: [-118.4, 33.9], at: 2, color: P.red, bend: 60 }]} pins={[{ ll: [-118.4, 33.9], at: 10, label: "escala", color: "#FFFFFF" }]}>
    <Strip x={540} y={330} rot={-2} at={0} size={70}>no hay vuelo directo</Strip>
  </Mapa>
);
const Checklist: React.FC = () => {
  const f = useCurrentFrame();
  const items = ["Pasaporte vigente", "Sin visa: hasta 90 días como turista", "Vuelo con escala (no hay directo)", "Revisa antes si te piden el K-ETA", "En Incheon: el parque que honra a Colombia"];
  return (
    <Desk name="kraft">
      <Foto k="incheon" x={540} y={170} w={900} h={360} rot={-2} at={-10} />
      <Paper x={540} y={690} w={920} rot={1} at={0} seed="chk" pad={30}>
        <div style={{ fontFamily: marker, fontSize: 56, color: KR_BLUE, lineHeight: 1, marginBottom: 12 }}>Viajar a Corea desde Colombia</div>
        {items.map((t, i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, padding: "8px 0", borderTop: i ? "3px dashed #E2D8C3" : undefined, opacity: stopIn(f, 2 + i * 4, 4) }}>
            <div style={{ fontSize: 40 }}>✅</div>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 38, color: P.ink, lineHeight: 1.1 }}>{t}</div>
          </div>
        ))}
      </Paper>
      <Hand x={780} y={1390} size={54} rot={-5} at={wordAt(12, "y", "parque", 2)} color={P.ink}>¡tómale captura! 📸</Hand>
      <Credit k="incheon" />
    </Desk>
  );
};

// 13 · Cierre
const Abuelo: React.FC = () => (
  <Desk name="verde">
    <Foto k="b13" x={540} y={200} w={900} h={640} rot={-2} at={0} />
    <Note x={540} y={990} at={4} rot={3} w={780} size={62}>¿tu abuelo o un vecino estuvo en Corea? cuéntanos 👇</Note>
    <Credit k="b13" />
  </Desk>
);
const Siguenos: React.FC = () => (
  <Desk name="rosa">
    <Foto k="gamcheon" x={540} y={200} w={900} h={640} rot={2} at={0} />
    <Strip x={540} y={1020} rot={-3} at={2} size={70} bg={P.yellow}>¡síguenos!</Strip>
    <Hand x={540} y={1140} size={50} rot={-2} at={6} color={P.ink} font="hand">historias que casi nadie cuenta</Hand>
    <Credit k="gamcheon" />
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
  <div style={{ position: "absolute", right: 36, top: 96, display: "flex", alignItems: "center", gap: 12, pointerEvents: "none", opacity: 0.85 }}>
    <div style={{ background: "#FFFFFF", padding: "4px 16px 6px", rotate: "2deg", filter: "drop-shadow(4px 6px 4px rgba(0,0,0,0.3))", fontFamily: hand, fontSize: 38, color: ZEN.green, lineHeight: 1 }}>Zen Travel Medellín</div>
    <div style={{ filter: "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(4px 6px 4px rgba(0,0,0,0.3))" }}>
      <Logo size={70} />
    </div>
  </div>
);

export const ZenColombiaCorea = makeSerieVideo({
  voice,
  voiceFolder: DIR,
  rate: RATE,
  listOf: 1,
  giftStep: 12,
  music: "music/funky.mp3",
  cycle: ["drop", "page", "tear", "drop", "slide", "page", "tear"],
  Badge: NoteBadge,
  brand: { Bug, highlight: P.yellow, captionBox: "rgba(30,26,22,0.85)", base: P.kraft },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [HookFoto, HookMapa], ["cuál"]) },
    { name: "Respuesta", shots: shotsOf(1, [EsColombia, Maleta], ["y"]) },
    { name: "Distancia", shots: shotsOf(2, [Distancia, Guerra1950], ["aun"]) },
    { name: "La guerra", shots: shotsOf(3, [Invasion, ONU, SoloUno], ["y", "de"]) },
    { name: "Batallón", shots: shotsOf(4, [Batallon, Fragata, Llegaron], ["y", "llegaron"]) },
    { name: "Monte Calvo", shots: shotsOf(5, [MonteCalvo, Bajas], ["toda"]) },
    { name: "Recompensa", shots: shotsOf(6, [Promesa], []) },
    { name: "Relaciones", shots: shotsOf(7, [Relaciones], []) },
    { name: "Gratitud", shots: shotsOf(8, [Incheon, Busan, Pagoda], ["en", "y"]) },
    { name: "Hoy", shots: shotsOf(9, [Puerto, Barras, Secreto], ["lo", "pero"]) },
    { name: "Desaparecidos", shots: shotsOf(10, [Sesenta, ADN], ["y"]) },
    { name: "Lo prometido", shots: shotsOf(11, [Abre, Viajaron, Honores, Primeros], ["70", "fueron", "los"]) },
    { name: "Viajar a Corea", hold: 90, shots: shotsOf(12, [SinVisa, Escala, Checklist], ["no", "y"], 3) },
    { name: "Cierre", shots: shotsOf(13, [Abuelo, Siguenos, Contacto], ["si", "y"], 3) },
  ],
});

// Frame 0 / portada: foto real llamativa + pregunta.
export const MiniZenColombiaCorea: React.FC = () => (
  <AbsoluteFill style={{ background: "#111" }}>
    <Img src={staticFile(`${DIR}/palacio.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 55%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.1) 65%, rgba(0,0,0,0.8) 100%)" }} />
    <div style={{ position: "absolute", left: 40, right: 40, top: 190, textAlign: "center", fontFamily: marker, fontSize: 120, lineHeight: 1.02, color: "#FFFFFF", textShadow: "0 6px 18px rgba(0,0,0,0.7)" }}>
      Colombia
      <br />
      <span style={{ color: P.yellow }}>y Corea</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 500, display: "flex", justifyContent: "center", gap: 40 }}>
      <div style={{ filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff)", rotate: "-6deg" }}>
        <BanderaCO w={190} />
      </div>
      <div style={{ filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff)", rotate: "6deg" }}>
        <BanderaKR w={190} />
      </div>
    </div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 1380, textAlign: "center", fontFamily: hand, fontSize: 80, color: "#FFFFFF", textShadow: "0 4px 12px #000", lineHeight: 1.05 }}>la historia que casi nadie cuenta</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1560, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <Logo size={110} />
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 48, color: "#FFFFFF", textShadow: "0 3px 10px #000" }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
