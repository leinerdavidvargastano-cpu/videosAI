// Zentravelmed · Curiosidades de Italia (2026-12-04), the LAST episode of the country-curiosities series. Checked facts
// (sources in voz-zen-italia.json): Vatican City is the smallest country in the world, inside Rome (~0.44-0.49 km²); the
// Tower of Pisa began to lean during construction on soft ground, reached ~5.5° and is ~4° after the 1993-2001 works;
// Vesuvius buried Pompeii under ash in 79 AD; Trevi Fountain coins (>€1M a year) go to charity (Caritas); Italy has the
// most UNESCO World Heritage Sites in the world (61, 2025).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-italia.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg, Polaroid } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const RATE = 1.2;
const IT = { green: "#009246", red: "#CE2B37", cream: "#F7F0E1", gold: "#F2B134", blue: "#16324F", stone: "#E8DFCC", sky: "#7FB8E6" };
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-italia/${n}.jpg`;

// ---------- Timing ----------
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
  return cs.map((Comp, k) => ({ C: Comp, w: Math.max(0.4, t[k + 1] - t[k]), ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

const CR: Record<string, string> = {
  plaza: "Lars Curfs · CC BY-SA 3.0",
  vaticano: "Ondřej Žváček · CC BY 2.5",
  pisa: "Saffron Blaze · CC BY-SA 3.0",
  pisa2: "MHoser · CC BY-SA 4.0",
  pompeya: "Gary Todd · CC0",
  trevi: "Wilfredor · CC0",
  "trevi-v": "Tomascastelazo · CC BY-SA 4.0",
  "trevi-noche": "RoyFokker · dominio público",
  coliseo: "Wilfredor · CC0",
};
const credit = (...ns: string[]) => `${ns.map((n) => CR[n]).join(" · ")} · Wikimedia Commons`;
const Title: React.FC<{ text: string; sub?: string; a?: number }> = ({ text, sub, a = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, scale: String(p) }}>
      {sub ? <div style={{ background: IT.red, borderRadius: 999, padding: "8px 26px", ...label(40) }}>{sub}</div> : null}
      <div style={{ ...big(108), textAlign: "center" }}>{text}</div>
    </div>
  );
};
const Chip: React.FC<{ text: string; x: number; y: number; a: number; color?: string; fg?: string; size?: number }> = ({ text, x, y, a, color = "#FFFFFF", fg = IT.blue, size = 50 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, a, 10)), background: color, borderRadius: 999, padding: "12px 32px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};
const deg = (n: number) => `${n.toFixed(1).replace(".", ",")}°`;

// ---------- Hook ----------
const M0 = ["y"];
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("plaza")} s0={1.15} s1={1.35} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 45%)" }} />
      <Text3D text="¿Sabías que…" y={250} size={116} color="#FFFFFF" side={IT.green} at={0} enter="drop" />
      <Chip text="dentro de una ciudad de Italia 🇮🇹" x={540} y={520} a={at(0, "dentro") - 4} size={44} />
      <Center top={620} style={{ ...big(108, IT.gold), scale: String(pop(f, at(0, "otro") - 4, 12)) }}>¡hay OTRO país!</Center>
      <Credit text={credit("plaza")} />
    </AbsoluteFill>
  );
};
const Italia: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("coliseo")} s0={1.5} s1={1.65} pos="40% 50%" />
    <Title text="ITALIA 🇮🇹" sub="curiosidades reales" />
    <Chip text="🏁 último capítulo de la serie" x={540} y={1120} a={8} color={IT.gold} size={44} />
    <Credit text={credit("coliseo")} />
  </AbsoluteFill>
);

// ---------- Vatican ----------
const M1 = ["país", "mide"];
const VaticanoFoto: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("vaticano")} s0={1.7} s1={1.95} pos="52% 45%" />
    <Title text="El Vaticano 🇻🇦" sub="dentro de Roma" a={at(1, "dentro") - 6} />
    <Credit text={credit("vaticano")} />
  </AbsoluteFill>
);
// 2D animation: the city of Rome (municipality ~1,287 km²) and the Vatican (~0.44 km²) at the same scale.
const Escala: React.FC = () => {
  const f = useCurrentFrame();
  const R = 380;
  const r = Math.max(2.5, R * Math.sqrt(0.44 / 1287));
  const p = interpolate(f, [0, 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ring = (f % 30) / 30;
  const vx = 470;
  const vy = 1040;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${IT.cream} 0%, #EBDDBF 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={1060} r={R * p} fill="#E7C9A0" stroke="#B88A58" strokeWidth={6} />
        <path d={`M 560 ${1060 - R} C 420 900, 640 1000, 520 1120 S 600 1300, 560 ${1060 + R}`} fill="none" stroke="#5FA8D3" strokeWidth={14} opacity={p} />
        <circle cx={vx} cy={vy} r={10 + 70 * ring} fill="none" stroke={IT.red} strokeWidth={6 * (1 - ring) + 1} opacity={(1 - ring) * pop(f, 14, 6)} />
        <circle cx={vx} cy={vy} r={r} fill={IT.gold} stroke={IT.red} strokeWidth={2} opacity={pop(f, 14, 6)} />
        <line x1={vx - 10} y1={vy - 10} x2={250} y2={830} stroke={IT.blue} strokeWidth={4} opacity={pop(f, 18, 6)} />
      </svg>
      <div style={{ position: "absolute", left: 640, top: 1300, ...label(56, "#8A5A2B"), opacity: p }}>ROMA</div>
      <div style={{ position: "absolute", left: 250, top: 790, translate: "-50% -100%", scale: String(pop(f, 18, 8)), background: "#FFFFFF", borderRadius: 999, padding: "10px 26px", boxShadow: "0 6px 18px rgba(0,0,0,0.25)", ...label(42, IT.blue) }}>🇻🇦 Vaticano</div>
      <Center top={290} style={big(80, IT.blue)}>el país más pequeño</Center>
      <Center top={390} style={big(86, IT.red)}>del mundo 🌍</Center>
      <Chip text="dibujo a escala aproximada" x={540} y={1560} a={22} color={IT.blue} fg="#FFFFFF" size={34} />
    </AbsoluteFill>
  );
};
const Medida: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(1, "menos", startsAt(1, M1)[2]) - 4;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("plaza")} s0={1.3} s1={1.4} y0={0} y1={3} dim={0.3} />
      <Center top={300} style={{ ...big(64), opacity: pop(f, a, 8) }}>mide menos de</Center>
      <Center top={400} style={{ ...big(180, IT.gold), scale: String(pop(f, a + 4, 12)) }}>½ km²</Center>
      <Credit text={credit("plaza")} />
    </AbsoluteFill>
  );
};

// ---------- Pisa ----------
const M2 = ["mientras", "llegó"];
const T2 = startsAt(2, M2);
// A simple Tower of Pisa drawing that rotates around the centre of its base.
const Torre: React.FC<{ cx: number; by: number; ang: number; floors?: number; h?: number; w?: number; grow?: number }> = ({ cx, by, ang, floors = 8, h = 760, w = 180, grow = 1 }) => {
  const fh = h / floors;
  return (
    <g transform={`rotate(${ang} ${cx} ${by})`}>
      {Array.from({ length: floors }, (_, k) => {
        const p = interpolate(grow * floors, [k, k + 1], [0, 1], clamp);
        if (p <= 0) return null;
        const top = k === floors - 1;
        const ww = top ? w * 0.72 : w;
        const y = by - (k + 1) * fh;
        return (
          <g key={k} opacity={p}>
            <rect x={cx - ww / 2} y={y + fh * (1 - p)} width={ww} height={fh * p} fill="#F5EFE2" stroke="#B9AE98" strokeWidth={3} />
            {Array.from({ length: 5 }, (_, a) => (
              <rect key={a} x={cx - ww / 2 + 12 + a * ((ww - 24) / 5)} y={y + fh * 0.3 + fh * (1 - p)} width={(ww - 24) / 5 - 10} height={fh * 0.55 * p} rx={10} fill="#CFC4AE" />
            ))}
            <rect x={cx - ww / 2 - 6} y={y + fh * (1 - p)} width={ww + 12} height={7} fill="#DCD2BD" />
          </g>
        );
      })}
    </g>
  );
};
const PisaFoto: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("pisa")} s0={1.1} s1={1.22} y0={-2} y1={2} />
    <Title text="Torre de Pisa" sub="empezó a inclinarse…" a={at(2, "empezó") - 8} />
    <Credit text={credit("pisa")} />
  </AbsoluteFill>
);
// 2D animation: the tower goes up floor by floor while the soft ground gives way and it starts to lean.
const Suelo: React.FC = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [0, 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const ang = 3.5 * grow * grow;
  const by = 1420;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${IT.sky} 0%, #D6ECF8 70%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={0} y={by} width={1080} height={520} fill="#8B6B4A" />
        <path d={`M 0 ${by} L 1080 ${by} L 1080 ${by + 40} Q 700 ${by + 60 + 30 * grow} 300 ${by + 40} L 0 ${by + 40} Z`} fill="#6B4F35" />
        {Array.from({ length: 14 }, (_, k) => (
          <ellipse key={k} cx={60 + k * 75} cy={by + 120 + (k % 3) * 70} rx={24} ry={9} fill="#5A4129" opacity={0.6} />
        ))}
        <Torre cx={540} by={by + 10 * grow} ang={ang} grow={grow} h={820} />
      </svg>
      <Center top={290} style={big(72, IT.blue)}>mientras la construían…</Center>
      <Chip text="🟫 suelo blando" x={830} y={1370} a={at(2, "suelo", T2[1]) - 4} color="#FFFFFF" fg="#6B4F35" />
    </AbsoluteFill>
  );
};
// 2D animation: lean grows to ~5.5° and comes back to ~4° after the rescue works.
const Grados: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[2];
  const a5 = at(2, "5", t0);
  const a4 = at(2, "4", t0);
  const aObras = at(2, "obras", t0);
  const up = interpolate(f, [a5 - 10, a5 + 14], [3.5, 5.5], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ang = interpolate(f, [aObras, a4 + 6], [up, 4], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const by = 1450;
  const cx = 470;
  const today = f >= a4 - 4;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${IT.cream} 0%, #EADBC0 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={0} y={by} width={1080} height={480} fill="#9C8466" />
        <line x1={cx} y1={by} x2={cx} y2={by - 900} stroke={IT.blue} strokeWidth={4} strokeDasharray="16 12" />
        <Torre cx={cx} by={by} ang={ang} h={820} />
        <path d={`M ${cx} ${by - 300} A 300 300 0 0 1 ${cx + 300 * Math.sin((ang * Math.PI) / 180)} ${by - 300 * Math.cos((ang * Math.PI) / 180)}`} fill="none" stroke={IT.red} strokeWidth={8} />
      </svg>
      <Center top={260} style={{ ...big(66), color: today ? IT.green : IT.red }}>{today ? "hoy" : "llegó a"}</Center>
      <Center top={350} style={big(170, today ? IT.green : IT.red)}>~{deg(ang)}</Center>
      <Chip text="🛠️ obras de rescate 1993–2001" x={540} y={585} a={aObras - 4} color={IT.blue} fg="#FFFFFF" size={40} />
    </AbsoluteFill>
  );
};

// ---------- Pompeii ----------
const M3 = ["vesubio", "por"];
const T3 = startsAt(3, M3);
const Ano79: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("pompeya")} s0={1.9} s1={2.1} pos="52% 40%" />
    <Title text="Pompeya" sub="año 79 d. C." />
    <Credit text={credit("pompeya")} />
  </AbsoluteFill>
);
// 2D animation: Vesuvius erupts, ash falls and covers the little Roman town.
const Erupcion: React.FC = () => {
  const f = useCurrentFrame();
  const plume = interpolate(f, [0, 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const ash = interpolate(f, [at(3, "ceniza", T3[1]) - 30, at(3, "ceniza", T3[1]) + 16], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const dark = interpolate(f, [0, 60], [0, 1], clamp);
  const ground = 1450;
  const houses = [130, 250, 360, 480, 600, 720, 840, 950];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgb(${Math.round(127 - 70 * dark)},${Math.round(184 - 120 * dark)},${Math.round(230 - 150 * dark)}) 0%, #C9A27A 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 9 }, (_, k) => (
          <circle key={k} cx={560 + Math.sin(k * 1.7) * 140 * plume} cy={860 - k * 60 * plume} r={(60 + k * 22) * plume} fill={k % 2 ? "#4A4440" : "#5C5550"} opacity={0.9} />
        ))}
        <polygon points={`160,${ground - 40} 470,880 640,880 980,${ground - 40}`} fill="#5E4B3C" />
        <polygon points={`470,880 640,880 600,930 510,930`} fill="#E25822" opacity={plume} />
        {Array.from({ length: 60 }, (_, k) => {
          const x = 40 + ((k * 97) % 1000);
          const y = ((k * 53 + f * (6 + (k % 4))) % 900) + 700;
          return <circle key={k} cx={x} cy={y} r={4 + (k % 3)} fill="#8C857F" opacity={0.8 * dark} />;
        })}
        <rect x={0} y={ground - 40} width={1080} height={520} fill="#B88B5A" />
        {houses.map((x, k) => (
          <g key={k}>
            <rect x={x - 45} y={ground - 130} width={90} height={90} fill="#E8C9A0" stroke="#8A5A2B" strokeWidth={3} />
            <polygon points={`${x - 55},${ground - 130} ${x},${ground - 175} ${x + 55},${ground - 130}`} fill="#B5482E" />
          </g>
        ))}
        <rect x={0} y={ground - 40 - 200 * ash} width={1080} height={200 * ash + 520} fill="#9A938C" />
      </svg>
      <Center top={290} style={big(78)}>el Vesubio la sepultó</Center>
      <Center top={390} style={big(84, "#D9D3CC")}>bajo la ceniza 🌋</Center>
    </AbsoluteFill>
  );
};
const Calles: React.FC = () => {
  const a = at(3, "casi", T3[2]) - 4;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("pompeya")} s0={1.25} s1={1.4} x0={-2} x1={2} dim={0.15} />
      <Center top={300} style={big(76)}>hoy caminas por</Center>
      <Center top={400} style={big(80, IT.gold)}>una ciudad romana 🏛️</Center>
      <Chip text="de hace casi 2.000 años" x={540} y={1150} a={a} color={IT.red} fg="#FFFFFF" />
      <Credit text={credit("pompeya")} />
    </AbsoluteFill>
  );
};

// ---------- Trevi ----------
const M4 = ["lanza", "cada"];
const T4 = startsAt(4, M4);
const TreviFoto: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("trevi")} s0={1.75} s1={1.95} pos="50% 50%" />
    <Title text="Fontana di Trevi" sub="Roma" />
    <Credit text={credit("trevi")} />
  </AbsoluteFill>
);
const Coin: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({ x, y, s = 1, r = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>
    <ellipse cx={0} cy={0} rx={34} ry={34} fill="#E3B341" stroke="#9C6F12" strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={22} ry={22} fill="none" stroke="#F7D77A" strokeWidth={4} />
    <text x={0} y={12} textAnchor="middle" fontSize={34} fontWeight={800} fill="#9C6F12" fontFamily="sans-serif">€</text>
  </g>
);
// 2D animation: coins fly over the shoulder in arcs and splash into the fountain.
const Monedas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("trevi-noche")} s0={1.3} s1={1.42} dim={0.2} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 9, 18, 27, 36].map((d, k) => {
          const p = interpolate(f, [d, d + 26], [0, 1], clamp);
          if (p <= 0) return null;
          const x0 = 160 + k * 40;
          const x1 = 600 + ((k * 130) % 380);
          const x = x0 + (x1 - x0) * p;
          const y = 1500 - 900 * p + 1150 * p * p;
          const splash = interpolate(f, [d + 26, d + 40], [0, 1], clamp);
          return (
            <g key={k}>
              {p < 1 ? <Coin x={x} y={y} s={0.9} r={f * 18} /> : null}
              {splash > 0 && splash < 1 ? <ellipse cx={x1} cy={1750} rx={20 + 70 * splash} ry={8 + 20 * splash} fill="none" stroke="#BFE6FF" strokeWidth={6} opacity={1 - splash} /> : null}
            </g>
          );
        })}
      </svg>
      <Center top={290} style={big(78)}>lanzas una moneda…</Center>
      <Center top={390} style={{ ...big(84, IT.gold), opacity: pop(f, at(4, "volver", T4[1]) - 4, 8) }}>¡para volver a Roma!</Center>
      <Credit text={credit("trevi-noche")} />
    </AbsoluteFill>
  );
};
const Millon: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[2];
  const a = at(4, "millón", t0) - 10;
  const n = Math.round(1000000 * interpolate(f, [a, a + 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("trevi-v")} s0={1.08} s1={1.2} y0={-2} y1={2} dim={0.35} />
      <Center top={290} style={big(70)}>cada año, más de</Center>
      <Center top={390} style={{ ...big(130, IT.gold), opacity: f >= a ? 1 : 0 }}>{n.toLocaleString("es-CO")} €</Center>
      <Chip text="❤️ y todo va a la caridad" x={540} y={1150} a={at(4, "caridad", t0) - 6} color={IT.red} fg="#FFFFFF" size={52} />
      <Credit text={credit("trevi-v")} />
    </AbsoluteFill>
  );
};

// ---------- UNESCO ----------
const M5 = ["italia"];
const T5 = startsAt(5, M5);
const Patrimonio: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("coliseo")} s0={1.3} s1={1.45} pos="35% 50%" />
    <Center top={290} style={big(72)}>ningún país tiene más</Center>
    <Center top={380} style={big(76, IT.gold)}>sitios Patrimonio</Center>
    <Center top={470} style={big(76, IT.gold)}>de la Humanidad 🏛️</Center>
    <Credit text={credit("coliseo")} />
  </AbsoluteFill>
);
const Numero: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(5, "61", T5[1]) - 12;
  const n = Math.round(61 * interpolate(f, [a, a + 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("pisa2")} s0={1.4} s1={1.5} pos="70% 50%" dim={0.35} />
      <Center top={280} style={big(80)}>Italia 🇮🇹</Center>
      <Center top={380} style={{ ...big(300, IT.gold), opacity: f >= a ? 1 : 0 }}>{n}</Center>
      <Chip text="🏆 #1 del mundo" x={540} y={760} a={a + 22} color={IT.green} fg="#FFFFFF" size={58} />
      <Center top={840} style={{ ...label(32, "#FFFFFF"), opacity: pop(f, a + 26, 8), textShadow: "0 2px 8px #000" }}>sitios en la lista de la UNESCO (2025)</Center>
      <Credit text={credit("pisa2")} />
    </AbsoluteFill>
  );
};

// ---------- Close (end of the series) ----------
const SERIE = [
  { n: "Colombia", flag: "🇨🇴", src: "zen-colombia/guatape-piedra.jpg" },
  { n: "Noruega", flag: "🇳🇴", src: "zen-noruega/aurora-verde.jpg" },
  { n: "Turquía", flag: "🇹🇷", src: "zen-turquia/globos.jpg" },
  { n: "Egipto", flag: "🇪🇬", src: "zen-egipto/piramides.jpg" },
  { n: "México", flag: "🇲🇽", src: "zen-mexico/castillo.jpg" },
  { n: "Italia", flag: "🇮🇹", src: ph("pisa") },
];
const SERIE_CR = "Sebastian Reategui · Adithya Ananth · MusikAnimal · Ludovic Delot · Fcb981 · Saffron Blaze · Wikimedia Commons";
const M6 = ["qué", "zentravelmed", "síguenos"];
const T6 = startsAt(6, M6);
const FinSerie: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, #1F6B3E 0%, ${ZEN.greenDark} 85%)` }}>
      <Center top={280} style={big(70)}>cerramos la serie</Center>
      <Center top={370} style={big(80, ZEN.lime)}>Curiosidades de viajes</Center>
      {SERIE.map((c, k) => (
        <div key={c.n} style={{ position: "absolute", left: 540, top: 540 + k * 112, translate: "-50% 0", scale: String(pop(f, 4 + k * 5, 8)), display: "flex", alignItems: "center", gap: 20, background: "rgba(255,255,255,0.95)", borderRadius: 999, padding: "10px 40px", width: 560, boxShadow: "0 6px 18px rgba(0,0,0,0.35)" }}>
          <div style={{ fontSize: 60 }}>{c.flag}</div>
          <div style={{ ...label(52, ZEN.greenDark), flex: 1 }}>{c.n}</div>
          <div style={{ ...label(52, IT.green) }}>✓</div>
        </div>
      ))}
      <Center top={1240} style={{ ...big(64, IT.gold), opacity: pop(f, 40, 10) }}>🏁 FIN</Center>
    </AbsoluteFill>
  );
};
const Pregunta: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${IT.cream} 0%, #F2C38B 100%)` }}>
    {SERIE.map((c, k) => (
      <Polaroid key={c.n} src={c.src} x={200 + (k % 3) * 340} y={690 + Math.floor(k / 3) * 360} w={280} h={260} rot={[-6, 4, -3, 5, -5, 6][k]} at={k * 3} caption={`${c.n} ${c.flag}`} seed={`s${k}`} />
    ))}
    <Center top={280} style={big(84, IT.blue)}>¿qué país te gustó</Center>
    <Center top={380} style={big(90, IT.red)}>más? 👇</Center>
    <Center top={1340} style={{ ...label(44, IT.blue), opacity: pop(useCurrentFrame(), at(6, "cuéntanos", T6[1]) - 4, 8) }}>💬 cuéntanos en los comentarios</Center>
    <Credit text={SERIE_CR} />
  </AbsoluteFill>
);
const Plan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("trevi")} s0={1.4} s1={1.5} blur={8} dim={0.35} />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={320} />
        </div>
      </div>
      <Center top={300} style={big(70)}>te ayudamos a planear</Center>
      <Center top={400} style={big(76, ZEN.lime)}>tu próximo viaje ✈️</Center>
      <Credit text={credit("trevi")} />
    </AbsoluteFill>
  );
};
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1F6B3E 0%, ${ZEN.greenDark} 85%)` }}>
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF" }}>
          <Logo size={380} />
        </div>
      </div>
      <Center top={1030} style={big(90)}>Zentravelmed</Center>
      <div style={{ position: "absolute", left: 540, top: 1170, translate: "-50% 0", scale: String(pop(f, 6, 10) * (1 + Math.max(0, Math.sin(f / 4)) * 0.05)), background: ZEN.lime, borderRadius: 40, padding: "16px 50px", ...label(66, ZEN.greenDark) }}>+ SÍGUENOS</div>
      <Center top={1320} style={{ ...label(44, "#CFE8D8"), opacity: pop(f, 14, 10) }}>¡gracias por viajar con nosotros! ✈️</Center>
    </AbsoluteFill>
  );
};

const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, opacity: 0.78, pointerEvents: "none" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ ...label(26), textShadow: "0 2px 8px rgba(0,0,0,0.6)", letterSpacing: 1 }}>ZENTRAVELMED</div>
      <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
        <Logo size={60} />
      </div>
    </div>
    <div style={{ background: IT.red, borderRadius: 999, padding: "4px 14px", ...label(22) }}>🇮🇹 CURIOSIDADES · ITALIA</div>
  </div>
);

const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-italia",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom", "whip"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(14,42,30,0.85)", base: "#0B0B10" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Gancho, Italia], M0) },
    { name: "Vaticano", shots: shotsOf(1, [VaticanoFoto, Escala, Medida], M1) },
    { name: "Pisa", shots: shotsOf(2, [PisaFoto, Suelo, Grados], M2) },
    { name: "Pompeya", shots: shotsOf(3, [Ano79, Erupcion, Calles], M3) },
    { name: "Trevi", shots: shotsOf(4, [TreviFoto, Monedas, Millon], M4) },
    { name: "UNESCO", shots: shotsOf(5, [Patrimonio, Numero], M5) },
    {
      name: "Cierre",
      shots: [
        { C: FinSerie, w: T6[1] / RATE },
        { C: Pregunta, w: (T6[2] - T6[1]) / RATE },
        { C: Plan, w: (T6[3] - T6[2]) / RATE },
        { C: Siguenos, w: CLOSE_S - T6[3] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "top10/whoosh", vol: 0.45 },
  { at: wordFrame(0, "otro") - 4, file: "eday/zoom", vol: 0.35 },
  { at: wordFrame(0, "y"), file: "eday/riser", vol: 0.3 },
  { at: Base.starts[1] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(1, "país") + 14, file: "eday/burbuja", vol: 0.4 },
  { at: wordFrame(1, "menos"), file: "eday/golpe", vol: 0.4 },
  { at: Base.starts[2] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(2, "mientras"), file: "eday/teclas", vol: 0.2, dur: 50 },
  { at: wordFrame(2, "5") - 10, file: "eday/riser", vol: 0.3 },
  { at: wordFrame(2, "obras"), file: "eday/llave", vol: 0.35 },
  { at: Base.starts[3] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(3, "vesubio"), file: "zen/volcan", vol: 0.45, dur: 90 },
  { at: Base.starts[4] + 2, file: "zen/agua", vol: 0.35, dur: 70 },
  { at: wordFrame(4, "lanza"), file: "eday/monedas", vol: 0.4 },
  { at: wordFrame(4, "millón") - 10, file: "eday/monedas", vol: 0.45 },
  { at: Base.starts[5] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(5, "61") - 12, file: "eday/sello", vol: 0.45 },
  { at: Base.starts[6] + 2, file: "eday/papel", vol: 0.4 },
  { at: wordFrame(6, "qué"), file: "eday/camara", vol: 0.35 },
  { at: wordFrame(6, "viaje"), file: "top10/avion", vol: 0.3, dur: 60 },
  { at: wordFrame(6, "síguenos"), file: "eday/burbuja", vol: 0.55 },
];

export const ZenItalia = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Watermark />
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

export const MiniZenItalia: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(ph("pisa"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(14,42,30,0.85) 0%, rgba(0,0,0,0) 45%, rgba(14,42,30,0.55) 100%)" }} />
    <Center top={180} style={{ ...label(50), letterSpacing: 4 }}>CURIOSIDADES DE VIAJES</Center>
    <Center top={270} style={big(160)}>ITALIA 🇮🇹</Center>
    <Center top={450} style={big(72, IT.gold)}>un país dentro de otro</Center>
    <div style={{ position: "absolute", left: 540, top: 1420, translate: "-50% -50%", background: IT.red, borderRadius: 999, padding: "14px 40px", whiteSpace: "nowrap", ...label(48) }}>🏁 FINAL DE LA SERIE</div>
    <div style={{ position: "absolute", left: 540, top: 1640, translate: "-50% -50%" }}>
      <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}>
        <Logo size={200} />
      </div>
    </div>
  </AbsoluteFill>
);
