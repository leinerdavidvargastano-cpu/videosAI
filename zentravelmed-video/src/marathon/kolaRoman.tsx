// Zen Travel Medellín · «La historia de Kola Román» (2026-12-11), from the user's master prompt, with the dates
// corrected after checking sources (GUION-ZEN-KOLA-ROMAN.md). Style D (real photos, animated) with a documentary
// look: film grain, vignette, sepia for the past, big years in Cormorant Garamond. There is no free photo of the
// bottle, so it is drawn (marked «Ilustración»), and so are the 19th-century scenes. Photos from Wikimedia Commons
// and Flickr (CC), credited on screen; the old pharmacy photo is a reference (Heidelberg museum), and says so.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-50m.json";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { sans } from "../fonts";
import voice from "../voiceover-zen-kola-roman.json";
import credits from "./kola-creditos.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { Logo } from "../components/Logo";
import { ZEN, ZenContact } from "./brand";
import { Credit } from "../estilos/fotos";
import { hand, marker } from "../estilos/papel";

const elegant = loadCormorant("italic", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const elegantUp = loadCormorant("normal", { weights: ["600", "700"], subsets: ["latin", "latin-ext"] }).fontFamily;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const RATE = 1.2;
const RUBY = "#B0122B";
const RUBY_LIGHT = "#E0344C";
const GOLD = "#E8C36A";
const PAPER = "#EADFC8";
const INK = "#2A1E14";
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const fade = (f: number, a: number, d = 12) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const src = (k: string) => `zen-kola/${k}.jpg`;
const CR = credits as Record<string, string>;
const Cred: React.FC<{ k: string[] }> = ({ k }) => {
  const t = k.map((x) => CR[x]).filter(Boolean);
  return t.length ? <Credit text={t.join("  |  ")} /> : null;
};
const shade = "0 6px 30px rgba(0,0,0,0.75), 0 2px 6px rgba(0,0,0,0.6)";

// ---------- Timing from the voice ----------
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
  return cs.map((C, k) => ({ C, w: Math.max(0.4, t[k + 1] - t[k]), ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
// Frame (inside the shot that starts at second t0 of scene i) when a word is said.
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

// ---------- Documentary look ----------
// Film grain (moves every 2 frames) and a soft vignette.
const Grain: React.FC<{ amount?: number }> = ({ amount = 0.16 }) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2) % 50;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: amount, mixBlendMode: "overlay" }}>
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter={`url(#g${seed})`} />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};
// Full-bleed photo with a camera move; `old` turns it sepia (the past).
const Photo: React.FC<{ k: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; dur?: number; dim?: number; pos?: string; blur?: number; old?: boolean }> = ({ k, s0 = 1.08, s1 = 1.22, x0 = 0, x1 = 0, y0 = 0, y1 = 0, dur = 75, dim = 0.15, pos = "50% 50%", blur = 0, old = false }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const filters = [old ? "sepia(0.85) contrast(1.05) brightness(0.9)" : "", blur ? `blur(${blur}px) brightness(0.75)` : ""].filter(Boolean).join(" ");
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={staticFile(src(k))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(s0 + (s1 - s0) * p), translate: `${x0 + (x1 - x0) * p}% ${y0 + (y1 - y0) * p}%`, filter: filters || undefined }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dim + 0.3}) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 62%, rgba(0,0,0,${dim + 0.25}) 100%)` }} />
    </AbsoluteFill>
  );
};
// Name in italic serif with a thin gold rule and a small label underneath.
const Elegant: React.FC<{ name: string; sub?: string; top?: number; a?: number; size?: number; color?: string }> = ({ name, sub, top = 250, a = 0, size = 140, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  const p = fade(f, a, 14);
  const line = interpolate(f, [a + 4, a + 22], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", opacity: p, translate: `0px ${(1 - p) * 30}px` }}>
      <div style={{ fontFamily: elegant, fontWeight: 700, fontSize: size, color, lineHeight: 1, letterSpacing: 1, textShadow: shade }}>{name}</div>
      <div style={{ margin: "18px auto 0", width: 420 * line, height: 3, background: GOLD, boxShadow: "0 2px 8px rgba(0,0,0,0.5)" }} />
      {sub ? <div style={{ marginTop: 16, fontFamily: elegantUp, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: "#F4F1E8", textShadow: "0 3px 12px rgba(0,0,0,0.8)" }}>{sub}</div> : null}
    </div>
  );
};
// Big year in serif that writes itself in, digit by digit.
const Year: React.FC<{ y: string; top?: number; a?: number; size?: number; color?: string }> = ({ y, top = 700, a = 0, size = 330, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      {y.split("").map((d, i) => {
        const p = interpolate(f, [a + i * 3, a + i * 3 + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
        return (
          <span key={i} style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: size, color, lineHeight: 1, opacity: p, translate: `0px ${(1 - p) * 80}px`, textShadow: "0 10px 40px rgba(0,0,0,0.7)" }}>
            {d}
          </span>
        );
      })}
    </div>
  );
};
const Line: React.FC<{ text: string; top: number; a?: number; size?: number; color?: string; font?: "serif" | "sans" }> = ({ text, top, a = 0, size = 76, color = "#FFFFFF", font = "serif" }) => {
  const f = useCurrentFrame();
  const p = fade(f, a, 12);
  return (
    <div style={{ position: "absolute", top, left: 60, right: 60, textAlign: "center", opacity: p, translate: `0px ${(1 - p) * 24}px`, fontFamily: font === "serif" ? elegantUp : sans, fontWeight: font === "serif" ? 700 : 800, fontSize: size, color, lineHeight: 1.08, letterSpacing: font === "serif" ? 2 : 0, textShadow: shade }}>
      {text}
    </div>
  );
};
// Label for drawn scenes and reference photos (the prompt asks to mark recreations as illustrations).
const Tagline: React.FC<{ text?: string }> = ({ text = "ILUSTRACIÓN" }) => (
  <div style={{ position: "absolute", left: 34, bottom: 84, fontFamily: sans, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: "rgba(255,255,255,0.85)", border: "2px solid rgba(255,255,255,0.6)", padding: "6px 14px", borderRadius: 6 }}>{text}</div>
);
// Parchment background for the drawn 19th-century scenes.
const Parchment: React.FC<{ children?: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <AbsoluteFill style={{ background: dark ? "radial-gradient(circle at 50% 45%, #4A3424 0%, #1C120B 85%)" : `radial-gradient(circle at 50% 45%, #F3EAD6 0%, ${PAPER} 55%, #BFA77F 100%)` }}>{children}</AbsoluteFill>
);

// ---------- The bottle (drawn: there is no free photo of it) ----------
// Generic glass bottle with ruby soda, bubbles and a plain paper label with the name.
const Bottle: React.FC<{ x?: number; y?: number; h?: number; fill?: number; color?: string; capOff?: number; label?: boolean; tilt?: number }> = ({ x = 540, y = 1000, h = 1100, fill = 0.78, color = RUBY, capOff = -1, label = true, tilt = 0 }) => {
  const f = useCurrentFrame();
  const w = h * 0.36;
  const cap = capOff >= 0 ? interpolate(f, [capOff, capOff + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) }) : 0;
  const body = `M ${w * 0.38} 0 L ${w * 0.62} 0 L ${w * 0.62} ${h * 0.18} C ${w * 0.62} ${h * 0.3} ${w} ${h * 0.33} ${w} ${h * 0.45} L ${w} ${h * 0.95} Q ${w} ${h} ${w * 0.9} ${h} L ${w * 0.1} ${h} Q 0 ${h} 0 ${h * 0.95} L 0 ${h * 0.45} C 0 ${h * 0.33} ${w * 0.38} ${h * 0.3} ${w * 0.38} ${h * 0.18} Z`;
  const level = h * (1 - fill);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, rotate: `${tilt}deg` }}>
      <svg width={w} height={h + 40} viewBox={`0 -40 ${w} ${h + 40}`} style={{ overflow: "visible" }}>
        <defs>
          <clipPath id={`b${h}`}>
            <path d={body} />
          </clipPath>
          <linearGradient id={`liq${h}`} x1="0" x2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.95} />
            <stop offset="45%" stopColor={RUBY_LIGHT} stopOpacity={0.9} />
            <stop offset="100%" stopColor={color} stopOpacity={0.98} />
          </linearGradient>
        </defs>
        <path d={body} fill="rgba(220,240,235,0.18)" />
        <g clipPath={`url(#b${h})`}>
          <rect x={0} y={level} width={w} height={h} fill={`url(#liq${h})`} />
          {Array.from({ length: 26 }, (_, i) => {
            const bx = random(`bx${i}`) * w;
            const speed = 2 + random(`bs${i}`) * 4;
            const by = h - (((f * speed + random(`by${i}`) * h) % (h - level)) || 0);
            return <circle key={i} cx={bx + Math.sin((f + i * 7) / 8) * 4} cy={by} r={2 + random(`br${i}`) * 5} fill="rgba(255,255,255,0.55)" />;
          })}
          <rect x={w * 0.12} y={0} width={w * 0.08} height={h} fill="rgba(255,255,255,0.28)" />
        </g>
        <path d={body} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={4} />
        <rect x={w * 0.36} y={-14 - cap * 260} width={w * 0.28} height={22} rx={4} fill={GOLD} stroke="#8A6A2A" strokeWidth={3} transform={`rotate(${cap * 70} ${w * 0.5} ${-3 - cap * 260})`} opacity={1 - cap * 0.6} />
      </svg>
      {label ? (
        <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.56, height: h * 0.2, background: "#F3EAD6", borderTop: `4px solid ${GOLD}`, borderBottom: `4px solid ${GOLD}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 16px rgba(0,0,0,0.25)" }}>
          <div style={{ fontFamily: elegant, fontWeight: 700, fontSize: h * 0.07, color: RUBY, lineHeight: 1 }}>Kola Román</div>
          <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: h * 0.025, letterSpacing: 4, color: INK, marginTop: 6 }}>CARTAGENA</div>
        </div>
      ) : null}
    </div>
  );
};
// Bubbles rising across the whole frame (used to go from the bottle to the city).
const Bubbles: React.FC<{ n?: number; a?: number }> = ({ n = 60, a = 0 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const t = f - a - random(`d${i}`) * 20;
        if (t < 0) return null;
        const y = 1980 - t * (14 + random(`v${i}`) * 22);
        const r = 6 + random(`r${i}`) * 26;
        return <div key={i} style={{ position: "absolute", left: random(`x${i}`) * 1080 + Math.sin(t / 6 + i) * 12, top: y, width: r * 2, height: r * 2, borderRadius: r, border: "3px solid rgba(255,255,255,0.7)", background: "rgba(255,255,255,0.12)" }} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- 0. Hook ----------
const BottleHook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="atardecer" blur={14} dim={0.25} s0={1.2} s1={1.3} />
      <div style={{ position: "absolute", inset: 0, scale: String(interpolate(f, [0, 60], [1.15, 1], { ...clamp, easing: ease })) }}>
        <Bottle y={1080} h={1150} capOff={4} />
      </div>
      <Bubbles a={6} n={30} />
      <Line text="EN CARTAGENA…" top={230} a={6} size={92} />
      <Tagline />
    </AbsoluteFill>
  );
};
const Versus: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [8, 30], [0, 21], clamp));
  const col = (side: number, name: string, year: string, bg: string) => (
    <div style={{ position: "absolute", top: 0, bottom: 0, left: side ? 540 : 0, width: 540, background: bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", translate: `${(1 - pop(f, side * 4, 12)) * (side ? 600 : -600)}px 0` }}>
      <div style={{ fontFamily: elegant, fontWeight: 700, fontSize: 84, color: "#FFFFFF", textShadow: shade }}>{name}</div>
      <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 170, color: side ? "#FFFFFF" : GOLD, lineHeight: 1 }}>{year}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "#120A08" }}>
      {col(0, "Kola Román", "1865", RUBY)}
      {col(1, "Coca-Cola", "1886", "#2B2B30")}
      <div style={{ position: "absolute", left: 540, top: 1380, translate: "-50% -50%", scale: String(pop(f, 8, 12)), background: "#FFFFFF", color: INK, borderRadius: 24, padding: "18px 44px", fontFamily: elegantUp, fontWeight: 700, fontSize: 96, boxShadow: "0 20px 50px rgba(0,0,0,0.5)", whiteSpace: "nowrap" }}>
        {n} años antes
      </div>
      <Line text="MÁS VIEJA QUE LA COCA‑COLA" top={250} a={0} size={56} font="sans" />
    </AbsoluteFill>
  );
};
const NameReveal: React.FC = () => (
  <AbsoluteFill>
    <Photo k="torre" s0={1.3} s1={1.1} dur={60} pos="50% 40%" />
    <Elegant name="Kola Román" sub="CARTAGENA DE INDIAS" top={300} size={170} a={2} />
    <Cred k={["torre"]} />
  </AbsoluteFill>
);
const Year1865: React.FC = () => (
  <AbsoluteFill>
    <Photo k="puerta" old s0={1.25} s1={1.1} dur={70} dim={0.3} />
    <Year y="1865" top={680} a={at(0, "1865", startsAt(0, ["coca-cola", "se", "y"])[3]) - 4} />
    <Line text="una historia con más de 150 años" top={1060} a={16} size={66} />
    <Cred k={["puerta"]} />
  </AbsoluteFill>
);

// ---------- 1. The open question ----------
const Staff: React.FC<{ a?: number }> = ({ a = 0 }) => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [a, a + 30], [0, 1], clamp);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {[0, 1, 2].map((s) =>
        [0, 1, 2, 3, 4].map((l) => <line key={`${s}${l}`} x1={110} x2={110 + 860 * draw} y1={620 + s * 300 + l * 28} y2={620 + s * 300 + l * 28} stroke={INK} strokeWidth={3} opacity={0.7} />),
      )}
      {Array.from({ length: 18 }, (_, i) => {
        const s = Math.floor(i / 6);
        const x = 190 + (i % 6) * 135;
        const y = 620 + s * 300 + Math.round(random(`n${i}`) * 4) * 14 + 14;
        const p = interpolate(f, [a + 4 + i * 1.5, a + 10 + i * 1.5], [0, 1], clamp);
        return (
          <g key={i} opacity={p}>
            <ellipse cx={x} cy={y} rx={17} ry={12} fill={INK} transform={`rotate(-20 ${x} ${y})`} />
            <line x1={x + 15} x2={x + 15} y1={y} y2={y - 80} stroke={INK} strokeWidth={4} />
          </g>
        );
      })}
    </svg>
  );
};
const ApellidoQ: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Parchment dark>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", display: "flex", gap: 22 }}>
        {"??????".split("").map((c, i) => (
          <div key={i} style={{ width: 120, height: 170, borderBottom: `8px solid ${GOLD}`, fontFamily: elegantUp, fontWeight: 700, fontSize: 150, color: GOLD, textAlign: "center", opacity: pop(f, i * 2, 8), translate: `0px ${Math.sin((f + i * 5) / 6) * 6}px` }}>
            {c}
          </div>
        ))}
      </div>
      <Line text="¿qué apellido?" top={1180} a={10} size={100} color="#FFFFFF" />
      <Grain amount={0.25} />
    </Parchment>
  );
};
const Himno: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Parchment>
      <Staff />
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 110, color: INK, opacity: fade(f, 2) }}>el himno nacional</div>
      <div style={{ position: "absolute", top: 1560, left: 0, right: 0, textAlign: "center", fontFamily: hand, fontWeight: 700, fontSize: 90, color: RUBY, opacity: fade(f, 20), rotate: "-3deg" }}>ya vas a ver…</div>
      <Grain amount={0.22} />
    </Parchment>
  );
};

// ---------- 2. Origins ----------
const M2 = ["un", "allí", "entre"];
const T2 = startsAt(2, M2);
const Manuel: React.FC = () => (
  <AbsoluteFill>
    <Photo k="calle" old s0={1.2} s1={1.05} dur={70} dim={0.25} />
    <Elegant name="Manuel Román y Picón" top={300} size={112} a={4} />
  </AbsoluteFill>
);
const Farmaceutico: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="balcones" s0={1.05} s1={1.2} dur={90} />
      <Line text="farmacéutico español" top={260} a={0} size={86} />
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", scale: String(pop(f, at(2, "cartagena", T2[1]) - 2, 12)), background: "rgba(255,255,255,0.95)", borderRadius: 999, padding: "16px 40px", fontFamily: sans, fontWeight: 800, fontSize: 56, color: INK, boxShadow: "0 14px 30px rgba(0,0,0,0.4)", whiteSpace: "nowrap" }}>
        📍 se quedó en Cartagena
      </div>
      <Cred k={["balcones"]} />
    </AbsoluteFill>
  );
};
const Botica: React.FC = () => (
  <AbsoluteFill>
    <Photo k="botica" old s0={1.3} s1={1.1} dur={60} dim={0.2} />
    <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", background: "#1C120B", border: `5px solid ${GOLD}`, padding: "18px 50px", fontFamily: elegantUp, fontWeight: 700, fontSize: 96, letterSpacing: 6, color: GOLD, whiteSpace: "nowrap" }}>BOTICA ROMÁN</div>
    <Tagline text="BOTICA DE LA ÉPOCA, FOTO DE REFERENCIA" />
    <Cred k={["botica"]} />
  </AbsoluteFill>
);
const Frascos: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[3];
  const items: [string, string, number][] = [
    ["frascos", "vidrio", 520],
    ["balanzas", "balanzas", 820],
    ["jarabes", "jarabes", 1120],
  ];
  return (
    <AbsoluteFill>
      <Photo k="frascos" old s0={1.4} s1={1.15} dur={70} />
      {items.map(([w, t, y], i) => (
        <div key={t} style={{ position: "absolute", left: i % 2 ? 600 : 140, top: y, scale: String(pop(f, at(2, w, t0) - 2, 10)), rotate: `${i % 2 ? 3 : -4}deg`, background: PAPER, padding: "10px 34px", fontFamily: hand, fontWeight: 700, fontSize: 80, color: INK, boxShadow: "0 12px 24px rgba(0,0,0,0.45)" }}>
          {t}
        </div>
      ))}
      <Cred k={["frascos"]} />
    </AbsoluteFill>
  );
};

// ---------- 3. The machine from England ----------
const topo = world as unknown as Topology;
const countries = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;
const proj = geoMercator().center([-40, 31]).scale(600).translate([540, 980]);
const gpath = geoPath(proj);
const ENG = proj([-1.5, 52.5]) as [number, number];
const CTG = proj([-75.51, 10.39]) as [number, number];
const MapaViaje: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [6, 50], [0, 1], { ...clamp, easing: ease });
  const mid: [number, number] = [(ENG[0] + CTG[0]) / 2, (ENG[1] + CTG[1]) / 2 + 120];
  const pt = (u: number): [number, number] => [(1 - u) ** 2 * ENG[0] + 2 * (1 - u) * u * mid[0] + u * u * CTG[0], (1 - u) ** 2 * ENG[1] + 2 * (1 - u) * u * mid[1] + u * u * CTG[1]];
  const ship = pt(t);
  const z = interpolate(f, [0, 60], [1, 1.08], clamp);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #2E5A6B 0%, #10242C 85%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, scale: String(z) }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: "sepia(0.55)" }}>
          {countries.features.map((c, i) => (
            <path key={i} d={gpath(c) ?? undefined} fill={c.properties.name === "Colombia" || c.properties.name === "United Kingdom" ? "#C99A55" : "#6E7F5C"} stroke="#2B2418" strokeWidth={1.2} />
          ))}
          <path d={`M ${ENG[0]} ${ENG[1]} Q ${mid[0]} ${mid[1]} ${CTG[0]} ${CTG[1]}`} fill="none" stroke="#F4F1E8" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${t} 1` }} />
          {[ENG, CTG].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={14} fill={i ? RUBY : "#FFFFFF"} stroke="#FFFFFF" strokeWidth={4} />
          ))}
        </svg>
        <div style={{ position: "absolute", left: ship[0], top: ship[1], translate: "-50% -50%", fontSize: 80 }}>⚓</div>
        <div style={{ position: "absolute", left: ENG[0] - 200, top: ENG[1] - 100, fontFamily: elegant, fontWeight: 700, fontSize: 64, color: "#FFFFFF", textShadow: shade }}>Inglaterra</div>
        <div style={{ position: "absolute", left: CTG[0] - 120, top: CTG[1] + 30, fontFamily: elegant, fontWeight: 700, fontSize: 64, color: "#FFFFFF", textShadow: shade, opacity: fade(f, 44) }}>Cartagena</div>
      </div>
      <Line text="trajeron de Inglaterra…" top={230} a={0} size={84} />
      <Grain amount={0.2} />
    </AbsoluteFill>
  );
};
const Hijos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Parchment>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 230 + i * 310, top: 1000, translate: "-50% -50%", scale: String(pop(f, i * 4, 12)) }}>
          <svg width={220} height={420} viewBox="0 0 220 420">
            <circle cx={110} cy={70} r={52} fill={INK} />
            <rect x={70} y={4} width={80} height={30} rx={6} fill={INK} />
            <rect x={40} y={18} width={140} height={14} rx={6} fill={INK} />
            <path d="M 30 420 L 40 170 Q 110 120 180 170 L 190 420 Z" fill={INK} />
          </svg>
        </div>
      ))}
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 116, color: INK, opacity: fade(f, 0) }}>sus hijos…</div>
      <div style={{ position: "absolute", top: 1330, left: 0, right: 0, textAlign: "center", fontFamily: hand, fontWeight: 700, fontSize: 86, color: RUBY, opacity: fade(f, 10), rotate: "-2deg" }}>fueron más lejos</div>
      <Tagline />
      <Grain amount={0.22} />
    </Parchment>
  );
};
const Maquina: React.FC = () => (
  <AbsoluteFill>
    <Photo k="sifon" old s0={1.35} s1={1.1} dur={70} pos="50% 55%" />
    <Line text="una de las primeras máquinas" top={240} a={0} size={74} />
    <Line text="para hacer gaseosa en Colombia" top={1420} a={10} size={70} color={GOLD} />
    <Tagline text="SIFÓN DE SODA, MUSEO TÉCNICO DE PRAGA" />
    <Cred k={["sifon"]} />
  </AbsoluteFill>
);
const Nacio: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="calle-noche" old s0={1.15} s1={1.3} dur={80} blur={3} dim={0.3} />
      <Bottle y={1080} h={900} fill={interpolate(f, [0, 40], [0.05, 0.78], clamp)} />
      <Elegant name="así nació" top={240} size={120} a={0} />
      <Line text="en una casa del centro histórico" top={1610} a={at(3, "casa", startsAt(3, ["trajeron", "así"])[2])} size={58} />
      <Tagline />
    </AbsoluteFill>
  );
};
const Carlos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Parchment>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", rotate: "-2deg", scale: String(pop(f, 4, 12)), width: 860, padding: "60px 40px", background: "#F7F0DF", border: `6px double ${INK}`, textAlign: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}>
        <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: INK }}>AL FRENTE DEL NEGOCIO</div>
        <div style={{ fontFamily: elegant, fontWeight: 700, fontSize: 104, color: RUBY, marginTop: 20, lineHeight: 1 }}>Carlos Román Polanco</div>
      </div>
      <div style={{ position: "absolute", left: 760, top: 1200, rotate: "-14deg", scale: String(pop(f, 18, 10)), border: `8px solid ${RUBY}`, borderRadius: 16, padding: "8px 28px", fontFamily: elegantUp, fontWeight: 700, fontSize: 70, color: RUBY, opacity: 0.85 }}>1865</div>
      <Tagline />
      <Grain amount={0.22} />
    </Parchment>
  );
};

// ---------- 4. Follow ----------
const Historias: React.FC = () => (
  <AbsoluteFill>
    <Photo k="balcones3" s0={1.1} s1={1.25} dur={60} />
    <Elegant name="historias de Colombia" top={280} size={110} a={0} />
    <Cred k={["balcones3"]} />
  </AbsoluteFill>
);
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="atardecer2" s0={1.3} s1={1.15} dim={0.4} />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={300} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1030, left: 0, right: 0, textAlign: "center", fontFamily: elegantUp, fontWeight: 700, fontSize: 80, letterSpacing: 6, color: "#FFFFFF", textShadow: shade }}>ZEN TRAVEL MEDELLÍN</div>
      <div style={{ position: "absolute", left: 540, top: 1170, translate: "-50% 0", scale: String(pop(f, 8, 10) * (1 + Math.max(0, Math.sin(f / 4)) * 0.05)), background: ZEN.lime, borderRadius: 40, padding: "16px 50px", fontFamily: sans, fontWeight: 800, fontSize: 70, color: ZEN.greenDark }}>+ SÍGUENOS</div>
      <Cred k={["atardecer2"]} />
    </AbsoluteFill>
  );
};

// ---------- 5. The taste is not from 1865 ----------
const M5 = ["no", "en", "familia", "luis"];
const T5 = startsAt(5, M5);
const Ojo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#160B09" }}>
      <Bottle y={1000} h={1000} />
      <div style={{ position: "absolute", left: 540, top: 420, translate: "-50% -50%", scale: String(interpolate(f, [0, 6], [3, 1], { ...clamp, easing: Easing.in(Easing.quad) })), fontFamily: elegantUp, fontWeight: 700, fontSize: 200, color: GOLD, textShadow: shade }}>OJO</div>
      <Tagline />
    </AbsoluteFill>
  );
};
const No1865: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [8, 18], [0, 1], clamp);
  return (
    <Parchment dark>
      <Year y="1865" top={640} a={0} color={PAPER} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={170} y1={900} x2={170 + 740 * strike} y2={900 - 200 * strike} stroke={RUBY_LIGHT} strokeWidth={22} strokeLinecap="round" />
      </svg>
      <Line text="el sabor de hoy no es de 1865" top={1120} a={10} size={72} />
      <Grain amount={0.25} />
    </Parchment>
  );
};
const Competencia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #3B2A20 0%, #120B07 85%)" }}>
      {[-1, 1].map((s) => (
        <div key={s} style={{ position: "absolute", inset: 0, translate: `${s * interpolate(f, [0, 20], [700, 260], { ...clamp, easing: ease })}px 0`, opacity: 0.55 }}>
          <Bottle y={1050} h={800} label={false} color={s < 0 ? "#7A4A1A" : "#3B5A2A"} />
        </div>
      ))}
      <Bottle y={1050} h={880} />
      <Year y="años 20" top={250} a={0} size={170} color={GOLD} />
      <Line text="llegó la competencia" top={1560} a={10} size={76} />
      <Tagline />
    </AbsoluteFill>
  );
};
const NameCard: React.FC<{ name: string; role: string; i: number }> = ({ name, role, i }) => {
  const f = useCurrentFrame();
  return (
    <Parchment>
      <div style={{ position: "absolute", left: 540, top: 950, translate: "-50% -50%", rotate: `${i ? 2 : -2}deg`, scale: String(pop(f, 2, 12)), width: 860, padding: "70px 30px", background: "#F7F0DF", border: `6px double ${INK}`, textAlign: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.3)" }}>
        <div style={{ fontFamily: elegant, fontWeight: 700, fontSize: 110, color: RUBY, lineHeight: 1 }}>{name}</div>
        <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 40, letterSpacing: 7, color: INK, marginTop: 24 }}>{role}</div>
      </div>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: hand, fontWeight: 700, fontSize: 84, color: INK, opacity: fade(f, 0) }}>{i ? "y…" : "la familia puso a trabajar a…"}</div>
      <Tagline />
      <Grain amount={0.2} />
    </Parchment>
  );
};
const Henrique: React.FC = () => <NameCard name="Henrique Pío Román" role="DE LA FAMILIA ROMÁN" i={0} />;
const Luis: React.FC = () => <NameCard name="Luis Carrillo" role="QUÍMICO" i={1} />;

// ---------- 6. Vanilla and ruby red ----------
const T6 = startsAt(6, ["en", "vainilla", "y"]);
const Pruebas: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [4, 34], [0, 3], clamp));
  const colors = ["#7A4A1A", "#C46A2A", "#B8322A", RUBY];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #22323A 0%, #0B1216 85%)" }}>
      {colors.map((c, i) => {
        const lvl = interpolate(f, [i * 6, i * 6 + 24], [0, 0.7], clamp);
        return (
          <div key={i} style={{ position: "absolute", left: 170 + i * 220, top: 640, width: 120, height: 560, borderRadius: "0 0 60px 60px", border: "6px solid rgba(255,255,255,0.75)", borderTop: "none", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${lvl * 100}%`, background: c }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 1320, left: 0, right: 0, textAlign: "center", fontFamily: elegantUp, fontWeight: 700, fontSize: 150, color: "#FFFFFF" }}>{n} años</div>
      <Line text="de pruebas" top={1480} a={8} size={76} color={GOLD} />
      <Tagline />
      <Grain amount={0.18} />
    </AbsoluteFill>
  );
};
const Treinta: React.FC = () => (
  <AbsoluteFill>
    <Photo k="balcones" old s0={1.3} s1={1.1} dur={60} blur={6} dim={0.35} />
    <Year y="años 30" top={640} a={0} size={200} color={GOLD} />
    <Line text="nació el sabor dulce" top={950} a={at(6, "sabor", T6[1]) - 2} size={84} />
    <Cred k={["balcones"]} />
  </AbsoluteFill>
);
const Vainilla: React.FC = () => (
  <AbsoluteFill>
    <Photo k="vainilla" s0={1.5} s1={1.15} dur={45} />
    <Elegant name="vainilla" top={300} size={170} a={0} />
    <Cred k={["vainilla"]} />
  </AbsoluteFill>
);
const Rojo: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [0, 20], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `rgb(${Math.round(20 + 120 * c)}, ${Math.round(12 + 6 * c)}, ${Math.round(14 + 20 * c)})` }}>
      <Bottle y={1050} h={1150} color={c > 0.5 ? RUBY : "#8A5A3A"} />
      <Elegant name="rojo intenso" top={220} size={150} a={6} />
      <Tagline />
    </AbsoluteFill>
  );
};

// ---------- 7. It survived ----------
const TIMELINE: [string, string][] = [
  ["1865", "nace la Kola Román"],
  ["1927", "la Coca-Cola se embotella en Colombia"],
  ["1982", "licencia con la red de Coca-Cola"],
  ["hoy", "la marca sigue siendo de la familia*"],
];
const Timeline: React.FC<{ upto: number; focus: number }> = ({ upto, focus }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3A2318 0%, #120A07 85%)" }}>
      <div style={{ position: "absolute", left: 200, top: 380, width: 8, height: 1200 * interpolate(f, [0, 20], [(upto - 1) / 4, upto / 4], clamp), background: GOLD }} />
      {TIMELINE.slice(0, upto).map(([y, t], i) => {
        const p = i === focus ? pop(f, 4, 12) : 1;
        const on = i === focus;
        return (
          <div key={y} style={{ position: "absolute", left: 160, top: 360 + i * 300, display: "flex", alignItems: "center", gap: 40, opacity: on ? 1 : 0.45, scale: String(0.8 + 0.2 * p), transformOrigin: "left center" }}>
            <div style={{ width: 88, height: 88, borderRadius: 44, background: on ? RUBY : "#5A4030", border: `6px solid ${GOLD}` }} />
            <div>
              <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: on ? 140 : 100, color: on ? "#FFFFFF" : GOLD, lineHeight: 1 }}>{y}</div>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#F4F1E8", width: 680 }}>{t}</div>
            </div>
          </div>
        );
      })}
      <Grain amount={0.18} />
    </AbsoluteFill>
  );
};
const T1927: React.FC = () => <Timeline upto={2} focus={1} />;
const Desaparecer: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 1.7) * interpolate(f, [0, 20], [8, 0], clamp);
  return (
    <AbsoluteFill>
      <Photo k="puerta" old blur={4} dim={0.4} />
      <div style={{ position: "absolute", inset: 0, translate: `${shake}px 0` }}>
        <Bottle y={1050} h={900} />
      </div>
      <Line text="¿desaparecer?" top={260} a={0} size={110} />
      <div style={{ position: "absolute", left: 540, top: 1620, translate: "-50% -50%", scale: String(pop(f, at(7, "kola", startsAt(7, ["en"])[1]) - 2, 12)), fontFamily: hand, fontWeight: 700, fontSize: 100, color: GOLD, rotate: "-3deg", textShadow: shade }}>se unió</div>
      <Cred k={["puerta"]} />
    </AbsoluteFill>
  );
};
const T1982: React.FC = () => <Timeline upto={3} focus={2} />;
const Hoy: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Timeline upto={4} focus={3} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 1500, textAlign: "center", fontFamily: sans, fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,0.75)", opacity: fade(f, 10) }}>* según la familia Román (Los Informantes, Caracol)</div>
    </AbsoluteFill>
  );
};

// ---------- 8. In the kitchen ----------
const T8 = startsAt(8, ["con", "bolis", "plátano", "posta"]);
const SeCocina: React.FC = () => (
  <AbsoluteFill>
    <Photo k="arroz-coco" s0={1.5} s1={1.15} dur={55} />
    <Elegant name="se cocina" top={260} size={150} a={at(8, "cocina") - 4} />
    <Cred k={["arroz-coco"]} />
  </AbsoluteFill>
);
const Dish: React.FC<{ k: string; name: string; pos?: string; rot?: number }> = ({ k, name, pos = "50% 50%", rot = -3 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k={k} s0={1.55} s1={1.15} dur={50} pos={pos} dim={0.1} />
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, 2, 10)), background: "#FFFFFF", color: INK, borderRadius: 14, padding: "12px 34px", boxShadow: "0 12px 26px rgba(0,0,0,0.4)", fontFamily: elegant, fontWeight: 700, fontSize: 80, whiteSpace: "nowrap" }}>{name}</div>
      <Cred k={[k]} />
    </AbsoluteFill>
  );
};
const Raspao: React.FC = () => <Dish k="raspao" name="raspados" />;
const Bolis: React.FC = () => <Dish k="bolis" name="bolis" rot={3} />;
const Platano: React.FC = () => <Dish k="platano" name="plátano en tentación" pos="50% 40%" />;
const Posta: React.FC = () => <Dish k="posta" name="posta cartagenera" rot={2} />;

// ---------- 9. The gift: the recipe (still for a screenshot) ----------
const Receta: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(9, ["plátano"])[1];
  const rows: [string, string][] = [
    ["plátano", "Plátano maduro"],
    ["kola", "Kola Román"],
    ["mantequilla", "Mantequilla"],
    ["canela", "Canela"],
    ["fuego", "A fuego bajo, hasta que espese"],
  ];
  return (
    <AbsoluteFill>
      <Photo k="platano" blur={14} dim={0.4} s0={1.2} s1={1.25} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 380, padding: "50px 56px 60px", background: "#F7F0DF", borderRadius: 10, rotate: "-1.5deg", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", scale: String(pop(f, 0, 14)) }}>
        <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 40, letterSpacing: 8, color: RUBY }}>RECETA</div>
        <div style={{ fontFamily: elegant, fontWeight: 700, fontSize: 96, color: INK, lineHeight: 1, marginTop: 8 }}>Plátano en tentación</div>
        <div style={{ height: 4, background: GOLD, margin: "26px 0 30px" }} />
        {rows.map(([w, t], i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 22, opacity: fade(f, Math.max(4, at(9, w, t0) + 8 - 4)), fontFamily: sans, fontWeight: 700, fontSize: i === 4 ? 46 : 56, color: INK }}>
            <span style={{ width: 22, height: 22, borderRadius: 11, background: i === 4 ? GOLD : RUBY, flexShrink: 0 }} />
            {t}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1250, textAlign: "center", fontFamily: hand, fontWeight: 700, fontSize: 80, color: "#FFFFFF", textShadow: shade, opacity: fade(f, 30) }}>tómale captura 📸</div>
      <Cred k={["platano"]} />
    </AbsoluteFill>
  );
};

// ---------- 10. The surname of the anthem ----------
const T10 = startsAt(10, ["soledad", "rafael", "el"]);
const ApellidoBack: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Parchment>
      <Staff />
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 116, color: INK, opacity: fade(f, 0) }}>¿y el apellido?</div>
      <Grain amount={0.22} />
    </Parchment>
  );
};
const Portrait: React.FC<{ k: string; x: number; y: number; name: string; a: number; rot: number }> = ({ k, x, y, name, a, rot }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 14], [0, 1], { ...clamp, easing: Easing.bezier(0.2, 1.4, 0.4, 1) });
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: `-50% ${-50 - (1 - p) * 120}%`, rotate: `${rot}deg`, background: "#FFFDF7", padding: "18px 18px 0", boxShadow: "0 24px 40px rgba(0,0,0,0.45)" }}>
      <Img src={staticFile(src(k))} style={{ width: 400, height: 520, objectFit: "cover", objectPosition: "50% 25%", display: "block", filter: "sepia(0.4)" }} />
      <div style={{ height: 96, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: hand, fontWeight: 700, fontSize: 56, color: INK }}>{name}</div>
    </div>
  );
};
const Pareja: React.FC = () => {
  const f = useCurrentFrame();
  const aR = at(10, "rafael", T10[1]) - 2;
  return (
    <AbsoluteFill>
      <Photo k="casa-nunez" old blur={8} dim={0.4} />
      <Portrait k="soledad" x={330} y={880} name="Soledad Román" a={0} rot={-5} />
      <Portrait k="nunez" x={760} y={1000} name="Rafael Núñez" a={aR} rot={4} />
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", scale: String(pop(f, aR + 6, 12)), fontFamily: elegant, fontWeight: 700, fontSize: 110, color: "#FFFFFF", textShadow: shade, whiteSpace: "nowrap" }}>se casaron</div>
      <Cred k={["soledad", "nunez"]} />
    </AbsoluteFill>
  );
};
const Letra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="casa-nunez" s0={1.25} s1={1.1} dur={70} />
      <Elegant name="Rafael Núñez" sub="PRESIDENTE DE COLOMBIA" top={250} size={130} a={0} />
      <div style={{ position: "absolute", left: 540, top: 1350, translate: "-50% -50%", rotate: "-6deg", scale: String(pop(f, at(10, "letra", T10[3]) - 2, 10)), border: `8px solid ${GOLD}`, background: "rgba(20,10,6,0.75)", borderRadius: 16, padding: "14px 40px", fontFamily: elegantUp, fontWeight: 700, fontSize: 66, color: GOLD, whiteSpace: "nowrap" }}>
        LETRA DEL HIMNO NACIONAL
      </div>
      <Tagline text="CASA MUSEO RAFAEL NÚÑEZ, CARTAGENA" />
      <Cred k={["casa-nunez"]} />
    </AbsoluteFill>
  );
};

// ---------- 11. Closing ----------
const T11 = startsAt(11, ["no", "prueba", "ya", "qué"]);
const Vayas: React.FC = () => (
  <AbsoluteFill>
    <Photo k="atardecer" s0={1.3} s1={1.1} dur={60} />
    <Elegant name="Cartagena" top={280} size={180} a={0} />
    <Cred k={["atardecer"]} />
  </AbsoluteFill>
);
const Murallas: React.FC = () => (
  <AbsoluteFill>
    <Photo k="puerta" s0={1.1} s1={1.3} dur={60} x0={-3} x1={3} />
    <Line text="no solo sus murallas…" top={270} a={0} size={86} />
    <Cred k={["puerta"]} />
  </AbsoluteFill>
);
const Sabores: React.FC = () => {
  const f = useCurrentFrame();
  const ks = ["arroz-coco", "raspao", "posta", "patacones"];
  return (
    <AbsoluteFill style={{ background: "#120A08" }}>
      {ks.map((k, i) => (
        <div key={k} style={{ position: "absolute", left: (i % 2) * 540, top: 300 + Math.floor(i / 2) * 700, width: 540, height: 700, overflow: "hidden", opacity: pop(f, i * 3, 8) }}>
          <Img src={staticFile(src(k))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(1.2 - f * 0.002) }} />
        </div>
      ))}
      <Line text="sus sabores y sus historias" top={150} a={0} size={74} />
      <Cred k={["patacones"]} />
    </AbsoluteFill>
  );
};
const YaConocias: React.FC = () => (
  <AbsoluteFill>
    <Photo k="balcones3" blur={10} dim={0.35} />
    <div style={{ position: "absolute", left: 540, top: 700, translate: "-50% -50%", scale: "0.9" }}>
      <Bottle x={0} y={0} h={700} tilt={-8} />
    </div>
    <Line text="¿ya la conocías?" top={230} a={0} size={110} />
    <CommentBubble text="Yo la tomo desde niño 🥤" user="cartagenero_raizal" y={1180} at={8} width={720} tilt={-3} />
    <Tagline />
  </AbsoluteFill>
);
const QueOtra: React.FC = () => (
  <AbsoluteFill>
    <Photo k="calle" blur={10} dim={0.35} />
    <Line text="¿qué otra historia de Colombia?" top={240} a={0} size={86} />
    <CommentBubble text="¡La del café de Colombia! ☕" user="viajera_col" y={760} at={8} width={720} tilt={2} />
    <CommentBubble text="La de Mompox 🙌" user="caribe_lindo" y={1020} at={16} width={720} tilt={-2} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: marker, fontSize: 90, color: GOLD, textShadow: shade }}>cuéntanos 👇</div>
    <Cred k={["calle"]} />
  </AbsoluteFill>
);

// ---------- 12. Final ----------
const T12 = startsAt(12, ["te"]);
const Descubre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="atardecer2" s0={1.25} s1={1.1} dur={70} dim={0.3} />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", scale: String(pop(f, 0, 14)), rotate: `${interpolate(f, [0, 22], [-160, 0], { ...clamp, easing: Easing.out(Easing.back(1.4)) })}deg` }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={340} />
        </div>
      </div>
      <Elegant name="Descubre Colombia" sub="ZEN TRAVEL MEDELLÍN" top={1080} size={110} a={6} />
      <Cred k={["atardecer2"]} />
    </AbsoluteFill>
  );
};
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
    <div style={{ position: "absolute", top: 1225, left: 60, right: 60, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 72, color: "#FFFFFF", lineHeight: 1.1 }}>Tu próxima aventura comienza aquí</div>
  </AbsoluteFill>
);

// Watermark: ZEN TRAVEL MEDELLÍN with the logo, top-right, ~70%, above every scene and transition.
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", alignItems: "center", gap: 12, opacity: 0.72, pointerEvents: "none" }}>
    <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: "#FFFFFF", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>ZEN TRAVEL MEDELLÍN</div>
    <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
      <Logo size={62} />
    </div>
  </div>
);

const LAST = 12;
const CLOSE_S = (Math.ceil(((voice.seconds[LAST] as number) / RATE) * 30) + 6 + 90) / 30;
const FIRST_FINAL = Math.max(1.6, T12[1] / RATE + 0.3);

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-kola-roman",
  rate: RATE,
  listOf: 1,
  giftStep: 9,
  music: "music/colombia.mp3",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "iris", "whip", "zoom", "wipe", "flash"],
  brand: { Bug: () => null, highlight: GOLD, captionBox: "rgba(28,14,10,0.8)", base: "#120A08" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [BottleHook, Versus, NameReveal, Year1865], ["21", "se", "y"], [1]) },
    { name: "Curiosidad", shots: shotsOf(1, [ApellidoQ, Himno], ["himno"]) },
    { name: "Orígenes", shots: shotsOf(2, [Manuel, Farmaceutico, Botica, Frascos], M2, [3]) },
    { name: "La máquina", shots: shotsOf(3, [Hijos, MapaViaje, Maquina, Nacio, Carlos], ["trajeron", "una", "así", "después"], [2]) },
    { name: "Seguir", shots: shotsOf(4, [Historias, Siguenos], ["sigue"]) },
    { name: "El sabor", shots: shotsOf(5, [Ojo, No1865, Competencia, Henrique, Luis], M5, [1, 4]) },
    { name: "Vainilla", shots: shotsOf(6, [Pruebas, Treinta, Vainilla, Rojo], ["en", "vainilla", "y"], [2]) },
    { name: "Sobrevivió", shots: shotsOf(7, [T1927, Desaparecer, T1982, Hoy], ["en", "desde", "según"]) },
    { name: "Cocina", shots: shotsOf(8, [SeCocina, Raspao, Bolis, Platano, Posta], ["raspados", "bolis", "plátano", "posta"], [1, 2, 3, 4]) },
    { name: "Regalo", hold: 75, shots: [{ C: Receta, w: 1 }] },
    { name: "El apellido", shots: shotsOf(10, [ApellidoBack, Pareja, Letra], ["soledad", "el"]) },
    { name: "Cierre", shots: shotsOf(11, [Vayas, Murallas, Sabores, YaConocias, QueOtra], ["no", "prueba", "ya", "qué"], [2]) },
    { name: "Final", shots: [{ C: Descubre, w: FIRST_FINAL }, { C: Contacto, w: CLOSE_S - FIRST_FINAL }] },
  ],
});
void T8;
void T11;

// ---------- Sound on top of the music ----------
const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const S = Base.starts;
const D = Base.durations;
const AMB: { at: number; len: number; file: string; vol: number }[] = [
  { at: S[2], len: D[2], file: "ciudad", vol: 0.12 },
  { at: wordFrame(3, "trajeron"), len: 70, file: "olas", vol: 0.3 },
  { at: S[8], len: D[8], file: "ciudad", vol: 0.1 },
  { at: S[11], len: D[11], file: "olas", vol: 0.22 },
];
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 3, file: "eday/burbuja", vol: 0.7 },
  { at: 8, file: "eday/burbuja", vol: 0.5 },
  { at: wordFrame(0, "21"), file: "eday/golpe", vol: 0.45 },
  { at: wordFrame(0, "1865") - 2, file: "eday/sello", vol: 0.45 },
  { at: wordFrame(2, "botica") - 4, file: "eday/papel", vol: 0.5 },
  { at: S[5] + 2, file: "eday/golpe", vol: 0.45 },
  { at: S[5] + Math.round((T5[1] / RATE) * 30) + 10, file: "eday/lapiz", vol: 0.5 },
  { at: wordFrame(6, "rojo"), file: "eday/burbuja", vol: 0.5 },
  { at: wordFrame(10, "rafael") + 6, file: "eday/sello", vol: 0.45 },
  { at: wordFrame(10, "letra"), file: "eday/sello", vol: 0.45 },
  { at: wordFrame(11, "ya") + 8, file: "eday/burbuja", vol: 0.5 },
  { at: S[LAST] + 2, file: "eday/riser", vol: 0.3 },
];

export const ZenKolaRoman = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Grain amount={0.08} />
      <Watermark />
      {AMB.map((x, k) => (
        <Sequence key={`a${k}`} from={x.at} durationInFrames={Math.max(10, x.len)} layout="none" name={`Ambiente ${x.file}`}>
          <Audio src={staticFile(`sfx/colombia/${x.file}.mp3`)} volume={(f) => x.vol * interpolate(f, [0, 8, Math.max(10, x.len) - 10, Math.max(10, x.len)], [0, 1, 1, 0], clamp)} />
        </Sequence>
      ))}
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 90} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

// ---------- Frame 0: sunset in Cartagena, the bottle and the question ----------
export const MiniZenKolaRoman: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={staticFile(src("atardecer"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0.65) 100%)" }} />
    <Bottle y={1150} h={950} />
    <div style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center", fontFamily: elegantUp, fontWeight: 700, fontSize: 120, letterSpacing: 4, color: "#FFFFFF", textShadow: "0 8px 30px rgba(0,0,0,0.7)", lineHeight: 1 }}>MÁS VIEJA QUE</div>
    <div style={{ position: "absolute", top: 370, left: 0, right: 0, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 130, color: GOLD, textShadow: "0 6px 24px rgba(0,0,0,0.8)" }}>la Coca-Cola</div>
    <div style={{ position: "absolute", bottom: 200, left: 0, right: 0, textAlign: "center", fontFamily: elegantUp, fontWeight: 700, fontSize: 90, color: "#FFFFFF", textShadow: shade }}>Cartagena, 1865</div>
    <Watermark />
  </AbsoluteFill>
);
