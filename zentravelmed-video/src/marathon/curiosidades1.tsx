// Zen Travel Medellín · Serie "Curiosidades de viajes" #1: Venecia, Japón y Santorini (2026-12-02).
// From the user's video prompt (prompts/README.md) and their script, approved with one change: curiosity 3 is
// Santorini instead of a second Venice fact. Real photos: the user's (aerial Venice, gondola, Fuji, Oia) and
// Wikimedia Commons ones (credited on screen); the user's AI-looking Venice sunset is not used. Brand watermark
// "ZEN TRAVEL MEDELLÍN" top-right at ~70% for the whole video, drawn above the transitions.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-curiosidades-1.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg, Marker, Polaroid } from "../estilos/fotos";
import { hand } from "../estilos/papel";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const pic = (n: string) => staticFile(`zen-curiosidades/${n}.jpg`);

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
  return cs.map((C, k) => ({ C, w: Math.max(0.4, t[k + 1] - t[k]), ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};
const M0 = ["hoy", "y"];
const M1 = ["esta", "unas", "eso"];
const M2 = ["nadar", "si"];
const M3 = ["allá", "y", "mientras"];
const M4 = ["esas", "hace", "ese"];
const M5 = ["elegirías"];
const T1 = startsAt(1, M1);
const T3 = startsAt(3, M3);
const T4 = startsAt(4, M4);

// ---------- Building blocks ----------
// A real photo with a drone-like move (slow zoom + pan). Pan is in % of the overflow.
const Photo: React.FC<{ n: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; dur?: number; dim?: number; pos?: string }> = ({ n, s0 = 1.08, s1 = 1.22, x0 = 0, x1 = 0, y0 = 0, y1 = 0, dur = 120, dim = 0.15, pos = "50% 50%" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={pic(n)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(s0 + (s1 - s0) * p), translate: `${x0 + (x1 - x0) * p}% ${y0 + (y1 - y0) * p}%` }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dim + 0.25}) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 65%, rgba(0,0,0,${dim + 0.2}) 100%)` }} />
    </AbsoluteFill>
  );
};
const Card: React.FC<{ n: number; flag: string; place: string; a?: number }> = ({ n, flag, place, a = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 12);
  return (
    <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", scale: String(p), display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ background: ZEN.lime, color: ZEN.greenDark, borderRadius: 999, padding: "10px 30px", ...label(46, ZEN.greenDark) }}>CURIOSIDAD {n}/3</div>
      <div style={{ ...big(130), display: "flex", alignItems: "center", gap: 20 }}>
        <span style={{ fontSize: 110 }}>{flag}</span>
        {place}
      </div>
    </div>
  );
};

// ---------- 0. Hook ----------
const OtroPlaneta: React.FC = () => {
  const f = useCurrentFrame();
  const shots = ["venecia-aerea", "japon-fuji", "santorini-oia"];
  const k = Math.min(2, Math.floor(f / 26));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, scale: String(1 + ((f % 26) / 26) * 0.12) }}>
        <Photo n={shots[k]} s0={1.15} s1={1.15} dur={1} />
      </div>
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(f % 26, [0, 4], [0.6, 0], clamp) * (f > 4 ? 1 : 0) }} />
      <Text3D text="¿Sabías que…" y={260} size={130} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="drop" />
      <Center top={430} style={{ ...big(84, ZEN.lime), opacity: pop(f, at(0, "parecen") - 4, 10) }}>parecen de otro planeta 🪐</Center>
    </AbsoluteFill>
  );
};
const Tres: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src="zen-curiosidades/venecia-aerea.jpg" blur={14} dim={0.35} s0={1.2} s1={1.3} />
      <Center top={230} style={big(110)}>3 curiosidades</Center>
      <Center top={360} style={big(80, ZEN.lime)}>que seguro no conocías</Center>
      <Polaroid src="zen-curiosidades/venecia-gondola.jpg" x={300} y={850} w={360} h={300} rot={-8} at={4} caption="1 · Italia" seed="t1" />
      <Polaroid src="zen-curiosidades/japon-fuji.jpg" x={760} y={1000} w={360} h={300} rot={6} at={10} caption="2 · Japón" seed="t2" />
      <div style={{ position: "absolute", left: 540, top: 1330, translate: "-50% -50%", scale: String(pop(f, 16, 12)), rotate: "-3deg", width: 400, height: 330, background: "#FFFDF7", boxShadow: "0 24px 40px rgba(0,0,0,0.45)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 150 }}>❓</div>
        <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 52, color: "#22252B" }}>3 · ¿?</div>
      </div>
    </AbsoluteFill>
  );
};

const Teaser: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.5 + Math.sin(f / 3) * 0.2;
  const a = at(0, "volcán", startsAt(0, M0)[2]) - 4;
  return (
    <AbsoluteFill>
      <FotoBg src="zen-curiosidades/santorini-volcan.jpg" s0={1.05} s1={1.2} y0={-6} y1={-10} dur={60} pos="45% 50%" />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, rgba(255,90,0,${glow * 0.5}) 0%, rgba(0,0,0,0) 60%)` }} />
      <Text3D text="…y la tercera" y={280} size={110} color="#FFFFFF" at={0} enter="swing" />
      <Text3D text="es un VOLCÁN 🌋" y={420} size={120} color="#FF8A3D" side="#4A1A00" at={a} enter="drop" />
      <Polaroid src="zen-curiosidades/nea-kameni-crater.jpg" x={540} y={1180} w={560} h={420} rot={4} at={a + 4} caption="un cráter de verdad" seed="tz" />
      <Credit text="Klearchos Kapoutsis CC BY 2.0 · Zde CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 1. Venice ----------
const VeneciaTitulo: React.FC = () => (
  <AbsoluteFill>
    <Photo n="venecia-salute" s0={1.0} s1={1.12} y0={2} y1={-2} />
    <Card n={1} flag="🇮🇹" place="Venecia" />
    <Credit text="Julian Herzog · CC BY 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const TierraFirme: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {/* pull-back: from the rooftops to the whole lagoon */}
      <Photo n="venecia-aerea" s0={3.2} s1={1.0} dur={70} pos="45% 50%" />
      <Center top={260} style={{ ...big(96), opacity: pop(f, 0, 10) }}>no está sobre</Center>
      <Center top={380} style={{ ...big(120, "#FF6B5A"), opacity: pop(f, at(1, "tierra", T1[1]) - 4, 10) }}>tierra firme ❌</Center>
    </AbsoluteFill>
  );
};
const DOTS = Array.from({ length: 40 }, (_, k) => k);
const Islas: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [4, 40], [0, 118], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const br = at(1, "puentes", T1[2]) - 6;
  return (
    <AbsoluteFill>
      <FotoBg src="zen-curiosidades/venecia-aerea.jpg" s0={1.25} s1={1.35} x0={-3} x1={3} pos="45% 50%" />
      {DOTS.map((k) => {
        const p = pop(f, 4 + k, 6);
        const x = 140 + ((k * 211) % 800);
        const y = 700 + ((k * 137) % 560);
        return <div key={k} style={{ position: "absolute", left: x, top: y, width: 26, height: 26, borderRadius: 13, background: ZEN.lime, border: "4px solid #0F3D22", scale: String(p * (f > br ? 0.6 : 1)) }} />;
      })}
      <Center top={230} style={big(230, ZEN.lime)}>{n}</Center>
      <Center top={470} style={big(84)}>islitas 🏝️</Center>
      <Polaroid src="zen-curiosidades/venecia-rialto.jpg" x={560} y={1180} w={600} h={450} rot={-5} at={br} caption="Puente de Rialto 🌉" seed="ri" />
      {f >= br ? <Credit text="Iain Cameron · CC BY 2.0 · Wikimedia Commons" /> : null}
    </AbsoluteFill>
  );
};

const SinCarros: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T1[3];
  return (
    <AbsoluteFill>
      <FotoBg src="zen-curiosidades/venecia-gondola.jpg" s0={1.05} s1={1.2} y0={3} y1={-3} dim={0.3} />
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", scale: String(pop(f, 0, 10)) }}>
        <div style={{ position: "relative", fontSize: 150 }}>
          🚗
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 190 }}>🚫</div>
        </div>
      </div>
      <Polaroid src="zen-curiosidades/venecia-rialto.jpg" x={330} y={880} w={420} h={340} rot={-7} at={at(1, "pie", t0) - 6} caption="a pie 🚶" seed="pie" pos="20% 60%" />
      <Polaroid src="zen-curiosidades/venecia-vaporetti.jpg" x={730} y={1180} w={420} h={340} rot={6} at={at(1, "barco", t0) - 6} caption="en barco ⛵" seed="bar" from="right" />
      <Credit text="Iain Cameron CC BY 2.0 · Peter K Burian CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 2. Venice surprise ----------
const Piscina: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo n="venecia-salute" s0={1.5} s1={1.7} y0={-12} y1={-14} pos="50% 80%" />
      <div style={{ position: "absolute", left: 540, top: 1000 + Math.sin(f / 6) * 20, translate: "-50% -50%", fontSize: 200, rotate: `${Math.sin(f / 9) * 10}deg` }}>🛟</div>
      <Text3D text="¿una piscina gigante?" y={280} size={100} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="swing" />
      <Credit text="Julian Herzog · CC BY 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const Prohibido: React.FC = () => {
  const f = useCurrentFrame();
  const sc = interpolate(f, [at(2, "prohibido", startsAt(2, M2)[1]) - 2, at(2, "prohibido", startsAt(2, M2)[1]) + 4], [2.5, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Photo n="venecia-gondola" s0={1.4} s1={1.5} dim={0.35} pos="50% 70%" />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 520, height: 520, borderRadius: "50%", border: "40px solid #E5412D", background: "rgba(255,255,255,0.92)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 260, scale: String(pop(f, 0, 12)) }}>
        🏊
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 520, height: 40, background: "#E5412D", translate: "-50% -50%", rotate: "-45deg" }} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", rotate: "-6deg", scale: String(sc), opacity: sc < 2.4 ? 1 : 0, border: "12px solid #E5412D", borderRadius: 24, padding: "10px 36px", background: "#FFFFFF", ...label(100, "#E5412D") }}>PROHIBIDO</div>
    </AbsoluteFill>
  );
};
const Multa: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "multa", startsAt(2, M2)[2]) - 6;
  return (
    <AbsoluteFill>
      <FotoBg src="zen-curiosidades/venecia-salute.jpg" s0={1.3} s1={1.4} blur={6} dim={0.4} pos="50% 75%" />
      <Polaroid src="zen-curiosidades/euros.jpg" x={540} y={900} w={640} h={480} rot={-4} at={a} caption="multa: cientos de €" seed="eu" />
      <div style={{ position: "absolute", left: 540, top: 1350, translate: "-50% -50%", rotate: "-8deg", scale: String(pop(f, a + 12, 8)), border: "10px solid #E5412D", borderRadius: 20, padding: "6px 26px", background: "rgba(255,255,255,0.92)", ...label(64, "#E5412D") }}>¡y te sacan del lugar!</div>
      <Credit text="Lionel Allorge CC BY-SA 3.0 · Julian Herzog CC BY 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 3. Japan ----------
const JaponTitulo: React.FC = () => (
  <AbsoluteFill>
    <Photo n="japon-fuji" s0={1.05} s1={1.2} x0={2} x1={-2} />
    <Card n={2} flag="🇯🇵" place="Japón" />
  </AbsoluteFill>
);
const Llave: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [10, 70], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <FotoBg src="zen-curiosidades/japon-fuji.jpg" blur={12} dim={0.35} s0={1.2} s1={1.3} />
      <Polaroid src="zen-curiosidades/japon-fuente.jpg" x={540} y={820} w={640} h={480} rot={-3} at={2} caption="fuente pública en Tokio" seed="fu" pos="45% 60%" />
      <Marker kind="circle" x={480} y={760} w={170} h={200} at={14} />
      {/* animated glass filling, as a sticker */}
      <div style={{ position: "absolute", left: 800, top: 1180, width: 170, height: 230, borderRadius: "14px 14px 34px 34px", border: "8px solid #FFFFFF", background: "rgba(255,255,255,0.25)", overflow: "hidden", rotate: "6deg", scale: String(pop(f, 8, 10)), boxShadow: "0 16px 30px rgba(0,0,0,0.35)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${fill * 85}%`, background: "rgba(80,170,255,0.75)" }} />
      </div>
      <Center top={240} style={big(96)}>agua de la llave</Center>
      <div style={{ position: "absolute", left: 360, top: 1290, translate: "-50% 0", scale: String(pop(f, at(3, "potable", T3[1]) - 4, 10)), background: ZEN.green, borderRadius: 40, padding: "14px 40px", ...label(66), whiteSpace: "nowrap" }}>✓ potable</div>
      <Credit text="bjornman · CC BY-SA 3.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

const AIRPORTS = [
  { n: "NARITA", w: "narita" },
  { n: "HANEDA", w: "haneda" },
  { n: "KANSAI", w: "kansai" },
];
const Maletas: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[2];
  const go = at(3, "maletas", t0) - 6;
  return (
    <AbsoluteFill>
      <FotoBg src="zen-curiosidades/narita.jpg" s0={1.15} s1={1.3} x0={-3} x1={3} dim={0.25} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 220, borderRadius: 24, background: "rgba(11,15,20,0.88)", border: "6px solid #2B3340", padding: "18px 30px" }}>
        <div style={label(38, "#FFC83D")}>✈️ AEROPUERTOS · JAPÓN</div>
        {AIRPORTS.map((a) => (
          <div key={a.n} style={{ ...label(58, f >= at(3, a.w, t0) - 4 ? "#FFFFFF" : "#3A4250"), fontFamily: "monospace", marginTop: 10 }}>
            {a.n} {f >= at(3, a.w, t0) - 4 ? "✓" : ""}
          </div>
        ))}
      </div>
      <Polaroid src="zen-curiosidades/yamato.jpg" x={560} y={1200} w={600} h={450} rot={4} at={go} caption="🧳 directo a tu hotel" seed="ya" from="left" />
      <Credit text="Nanashinodensyaku CC BY-SA 4.0 · Comyu CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

const ManosLibres: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo n="japon-fuji" s0={1.4} s1={1.6} x0={-4} x1={-8} y0={-4} y1={-6} />
      <div style={{ position: "absolute", left: 540, top: 1120, translate: "-50% -50%", fontSize: 220, scale: String(pop(f, 6, 12)), rotate: `${Math.sin(f / 6) * 8}deg` }}>🙌</div>
      <Text3D text="manos libres" y={260} size={140} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="flip" />
    </AbsoluteFill>
  );
};

// ---------- 4. Santorini ----------
const SantoriniTitulo: React.FC = () => (
  <AbsoluteFill>
    <Photo n="santorini-oia" s0={1.0} s1={1.12} y0={-2} y1={2} />
    <Card n={3} flag="🇬🇷" place="Santorini" />
  </AbsoluteFill>
);
const Borde: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo n="santorini-oia" s0={1.35} s1={1.55} x0={6} x1={10} y0={6} y1={4} pos="70% 40%" />
      <Center top={260} style={{ ...big(96), opacity: pop(f, 0, 10) }}>están en el borde de</Center>
      <Center top={380} style={{ ...big(150, "#FF8A3D"), opacity: pop(f, at(4, "volcán", T4[1]) - 4, 10) }}>un volcán 🌋</Center>
    </AbsoluteFill>
  );
};
const Erupcion: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[2];
  const boom = at(4, "erupciones", t0) - 4;
  const sea = at(4, "llenó", t0) - 6;
  const flash = interpolate(f, [boom, boom + 4, boom + 30], [0, 1, 0], clamp);
  const ring = interpolate(f, [at(4, "cráter", t0) - 6, at(4, "cráter", t0) + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const n = Math.round(interpolate(f, [4, 30], [0, 3600], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      {/* the whole caldera ring from the air (contain), with the crater outline drawn on the same layer */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #1B5FB8 0%, #1F6FD1 50%, #1B5FB8 100%)" }} />
      <div style={{ position: "absolute", left: 0, top: 960 - 282, width: 1080, height: 565, scale: String(interpolate(f, [0, 200], [1.3, 1.45], clamp)) }}>
        <Img src={pic("santorini-caldera")} style={{ width: "100%", height: "100%" }} />
        <svg width={1080} height={565} style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={590} cy={265} rx={250} ry={150} fill="none" stroke={ZEN.lime} strokeWidth={8} strokeDasharray="30 18" pathLength={1} style={{ strokeDasharray: `${ring} 1` }} />
        </svg>
      </div>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(255,120,0,${flash}) 0%, rgba(255,40,0,${flash * 0.6}) 40%, rgba(0,0,0,0) 75%)` }} />
      <div style={{ position: "absolute", left: 590, top: 1300, translate: "-50% -50%", opacity: pop(f, sea, 10), background: "rgba(0,60,140,0.85)", borderRadius: 30, padding: "12px 28px", ...label(54) }}>🌊 el mar lo llenó</div>
      <Center top={220} style={big(150, "#FFD25A")}>{n.toLocaleString("es-CO")}</Center>
      <Center top={390} style={big(80)}>años atrás</Center>
      <Center top={500} style={{ ...label(46, "#FFDDC2"), opacity: pop(f, boom, 10), textShadow: "0 3px 8px #000" }}>💥 una de las erupciones más grandes de la historia humana</Center>
      <Credit text="Steve Jurvetson · CC BY 2.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const Interior: React.FC = () => {
  const a = at(4, "interior", T4[3]) - 6;
  return (
    <AbsoluteFill>
      <FotoBg src="zen-curiosidades/santorini-volcan.jpg" s0={1.25} s1={1.05} y0={-10} y1={-6} dur={160} pos="45% 50%" />
      <Text3D text="ese mar azul…" y={260} size={120} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="swing" />
      <Text3D text="¡es el volcán por dentro!" y={420} size={90} color={ZEN.lime} side={ZEN.greenDark} at={at(4, "realidad", T4[3]) - 4} enter="drop" />
      <Marker kind="arrow" x={260} y={820} to={[470, 1240]} at={at(4, "mar", T4[3]) + 4} label="el mar" />
      <Polaroid src="zen-curiosidades/nea-kameni-crater.jpg" x={700} y={1330} w={420} h={320} rot={5} at={a} caption="Nea Kameni 🌋" seed="nk" from="right" />
      <Credit text="Klearchos Kapoutsis CC BY 2.0 · Zde CC BY-SA 4.0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 5. Question ----------
const OPTIONS = [
  { n: "venecia-gondola", t: "🇮🇹 Italia" },
  { n: "japon-fuji", t: "🇯🇵 Japón" },
  { n: "santorini-oia", t: "🇬🇷 Grecia" },
];
const Pregunta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: ZEN.greenDark }}>
      {OPTIONS.map((o, k) => {
        const p = pop(f, 4 + k * 5, 12);
        return (
          <div key={o.n} style={{ position: "absolute", left: 0, right: 0, top: 560 + k * 420, height: 400, overflow: "hidden", translate: `${(1 - p) * (k % 2 ? 1100 : -1100)}px 0` }}>
            <Img src={pic(o.n)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <div style={{ position: "absolute", left: 40, bottom: 30, background: "rgba(0,0,0,0.55)", borderRadius: 20, padding: "8px 24px", ...label(64) }}>{o.t}</div>
          </div>
        );
      })}
      <Center top={230} style={big(96)}>si pudieras viajar</Center>
      <Center top={350} style={big(110, ZEN.lime)}>mañana mismo…</Center>
    </AbsoluteFill>
  );
};
const Comentarios: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src="zen-curiosidades/santorini-oia.jpg" blur={14} dim={0.35} s0={1.2} s1={1.3} />
    <Center top={230} style={big(100)}>¿cuál eliges? 👇</Center>
    <Polaroid src="zen-curiosidades/japon-fuji.jpg" x={260} y={720} w={300} h={240} rot={-8} at={0} caption="Japón" seed="c1" />
    <Polaroid src="zen-curiosidades/venecia-gondola.jpg" x={560} y={760} w={300} h={240} rot={3} at={4} caption="Italia" seed="c2" />
    <Polaroid src="zen-curiosidades/santorini-oia.jpg" x={850} y={720} w={300} h={240} rot={8} at={8} caption="Grecia" seed="c3" />
    <CommentBubble text="¡Japón! 🇯🇵🌸" user="viajera_medellin" y={1020} at={10} width={600} tilt={-3} />
    <CommentBubble text="Grecia 🇬🇷💙 sin pensarlo" user="laura_explora" y={1230} at={18} width={660} tilt={2} />
  </AbsoluteFill>
);

// ---------- 6. Close ----------
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo n="venecia-aerea" s0={1.3} s1={1.15} dim={0.45} />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={340} />
        </div>
      </div>
      <Center top={1060} style={big(84)}>Zen Travel Medellín</Center>
      <div style={{ position: "absolute", left: 540, top: 1200, translate: "-50% 0", scale: String(pop(f, 8, 10) * (1 + Math.max(0, Math.sin(f / 4)) * 0.05)), background: ZEN.lime, borderRadius: 40, padding: "16px 50px", ...label(70, ZEN.greenDark) }}>+ SÍGUENOS</div>
    </AbsoluteFill>
  );
};
const Suenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo n="santorini-oia" s0={1.15} s1={1.0} dur={160} dim={0.3} />
      <Text3D text="tu próximo destino" y={300} size={110} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="flip" />
      <Text3D text="puede ser el viaje" y={440} size={100} color="#FFFFFF" side={ZEN.greenDark} at={8} enter="flip" />
      <Text3D text="de tus sueños ✈️" y={580} size={120} color={ZEN.lime} side={ZEN.greenDark} at={at(6, "sueños", startsAt(6, ["y"])[1]) - 6} enter="drop" />
      <div style={{ position: "absolute", left: 540, top: 1150, translate: "-50% -50%", opacity: pop(f, 30, 12) }}>
        <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}>
          <Logo size={220} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Watermark: ZEN TRAVEL MEDELLÍN with the official logo, top-right, ~70% opacity, above every scene and transition.
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", alignItems: "center", gap: 12, opacity: 0.7, pointerEvents: "none" }}>
    <div style={{ ...label(28), textShadow: "0 2px 8px rgba(0,0,0,0.6)", letterSpacing: 1 }}>ZEN TRAVEL MEDELLÍN</div>
    <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
      <Logo size={62} />
    </div>
  </div>
);

const T6 = startsAt(6, ["y"]);
const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-curiosidades-1",
  rate: RATE,
  listOf: 3,
  giftStep: 6,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom", "whip"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(15,30,22,0.8)", base: "#0B0B10" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [OtroPlaneta, Tres, Teaser], M0) },
    { name: "Venecia", shots: shotsOf(1, [VeneciaTitulo, TierraFirme, Islas, SinCarros], M1) },
    { name: "Venecia: nadar", shots: shotsOf(2, [Piscina, Prohibido, Multa], M2, [1]) },
    { name: "Japón", shots: shotsOf(3, [JaponTitulo, Llave, Maletas, ManosLibres], M3) },
    { name: "Santorini", shots: shotsOf(4, [SantoriniTitulo, Borde, Erupcion, Interior], M4) },
    { name: "Pregunta", shots: shotsOf(5, [Pregunta, Comentarios], M5) },
    { name: "Cierre", shots: [{ C: Siguenos, w: T6[1] / RATE }, { C: Suenos, w: CLOSE_S - T6[1] / RATE }] },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "eday/zoom", vol: 0.45 },
  { at: 26, file: "eday/zoom", vol: 0.35 },
  { at: 52, file: "eday/zoom", vol: 0.35 },
  { at: wordFrame(0, "tres"), file: "eday/papel", vol: 0.45 },
  { at: wordFrame(0, "volcán") - 4, file: "zen/volcan", vol: 0.45, dur: 60 },
  { at: Base.starts[1] + 2, file: "eday/golpe", vol: 0.45 },
  { at: wordFrame(1, "unas"), file: "eday/riser", vol: 0.3 },
  { at: wordFrame(1, "barco"), file: "zen/agua", vol: 0.35, dur: 45 },
  { at: wordFrame(2, "nadar") - 6, file: "zen/agua", vol: 0.55, dur: 50 },
  { at: wordFrame(2, "prohibido"), file: "eday/sello", vol: 0.55 },
  { at: wordFrame(2, "multa"), file: "eday/monedas", vol: 0.45 },
  { at: Base.starts[3] + 2, file: "eday/golpe", vol: 0.45 },
  { at: wordFrame(3, "agua"), file: "zen/llave", vol: 0.45, dur: 60 },
  { at: wordFrame(3, "aeropuertos"), file: "zen/aeropuerto", vol: 0.45 },
  { at: wordFrame(3, "maletas"), file: "eday/zoom", vol: 0.4 },
  { at: Base.starts[4] + 2, file: "eday/golpe", vol: 0.45 },
  { at: wordFrame(4, "erupciones") - 4, file: "zen/volcan", vol: 0.6, dur: 90 },
  { at: wordFrame(4, "llenó") - 4, file: "zen/agua", vol: 0.45, dur: 50 },
  { at: wordFrame(5, "elegirías"), file: "eday/burbuja", vol: 0.5 },
  { at: Base.starts[5] + Math.round(((startsAt(5, M5)[1]) / RATE) * 30) + 6, file: "eday/burbuja", vol: 0.5 },
  { at: wordFrame(6, "síguenos"), file: "eday/burbuja", vol: 0.55 },
  { at: wordFrame(6, "sueños"), file: "eday/riser", vol: 0.3 },
];

export const ZenCuriosidades1 = {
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

export const MiniZenCuriosidades1: React.FC = () => (
  <AbsoluteFill>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 640, overflow: "hidden" }}>
      <Img src={pic("venecia-gondola")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 640, height: 640, overflow: "hidden" }}>
      <Img src={pic("japon-fuji")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1280, height: 640, overflow: "hidden" }}>
      <Img src={pic("santorini-oia")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%" }} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 45%)" }} />
    <Center top={200} style={big(120)}>¿Sabías que…?</Center>
    <Center top={340} style={big(80, ZEN.lime)}>3 curiosidades de viaje</Center>
    <Center top={450} style={big(64)}>🇮🇹 🇯🇵 🇬🇷</Center>
    <Watermark />
  </AbsoluteFill>
);
