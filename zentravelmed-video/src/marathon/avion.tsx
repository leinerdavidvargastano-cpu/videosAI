// Zen Travel Medellín · «¿Qué le pasa a tu cuerpo cuando vuelas?» (2026-12-14, pedido del usuario).
// The user asked for animation that explains by itself ("que no se necesite casi la voz"): a realistic cross-section
// of the ear (canal, eardrum, air chamber, ossicles, cochlea and the Eustachian tube down to the throat) where air
// molecules pile up outside as the plane comes down, the eardrum caves in and hurts, and a swallow opens the tube and
// fixes it. Then the belly (gas bubbles + a bag of chips that puffs up), taste meters, a hygrometer, a leg vein whose
// blood cells speed up when the ankle pumps, and a mountain profile (Medellín, cabin, Bogotá). Real CC photos of
// planes and Bogotá, credited on screen. List of 5, surprise in the 3rd; gift: checklist for the landing.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { sans } from "../fonts";
import voice from "../voiceover-zen-avion.json";
import credits from "./avion-creditos.json";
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
const SKY = "#0E2A47";
const AIR = "#7FD3FF";
const PAIN = "#FF3B3B";
const OK = "#3BE37A";
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const fade = (f: number, a: number, d = 12) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ease });
const src = (k: string) => `zen-avion/${k}.jpg`;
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
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

// ---------- Basics ----------
const Photo: React.FC<{ k: string; s0?: number; s1?: number; dur?: number; dim?: number; pos?: string; blur?: number; origin?: string }> = ({ k, s0 = 1.08, s1 = 1.22, dur = 75, dim = 0.15, pos = "50% 50%", blur = 0, origin = "50% 50%" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={staticFile(src(k))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(s0 + (s1 - s0) * p), transformOrigin: origin, filter: blur ? `blur(${blur}px) brightness(0.7)` : undefined }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dim + 0.3}) 0%, rgba(0,0,0,0) 32%, rgba(0,0,0,0) 62%, rgba(0,0,0,${dim + 0.25}) 100%)` }} />
    </AbsoluteFill>
  );
};
const Line: React.FC<{ text: string; top: number; a?: number; size?: number; color?: string; font?: "serif" | "sans" | "hand" }> = ({ text, top, a = 0, size = 76, color = "#FFFFFF", font = "sans" }) => {
  const f = useCurrentFrame();
  const p = fade(f, a, 12);
  const fam = font === "serif" ? elegant : font === "hand" ? hand : sans;
  return (
    <div style={{ position: "absolute", top, left: 50, right: 50, textAlign: "center", opacity: p, translate: `0px ${(1 - p) * 24}px`, fontFamily: fam, fontWeight: 800, fontSize: size, color, lineHeight: 1.05, textShadow: shade }}>
      {text}
    </div>
  );
};
// Big list number in the Zen look (round lime badge) — the template parks it in the corner.
const ZenNum: React.FC<{ n: number; of: number }> = ({ n }) => {
  const f = useCurrentFrame();
  const park = interpolate(f, [14, 24], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.3, 1) });
  const hit = interpolate(f, [0, 6], [2.6, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const x = interpolate(park, [0, 1], [540, 90]);
  const y = interpolate(park, [0, 1], [860, 175]);
  const size = interpolate(park, [0, 1], [380, 100]);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(hit), width: size, height: size, borderRadius: size / 2, background: ZEN.lime, border: `${size / 22}px solid #FFFFFF`, boxShadow: "0 16px 40px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: size * 0.62, color: ZEN.greenDark, pointerEvents: "none" }}>
      {n}
    </div>
  );
};

// ---------- The ear, in cross-section ----------
// bulge: 0 flat eardrum, 1 pushed inward. press: outside air pressure (0 high up, 1 on the ground).
// open: Eustachian tube open. flow: air going up the tube. pain: red pulse on the eardrum. hi: which label to light.
type EarState = { bulge: number; press: number; open: number; flow: number; pain: number; hi?: "drum" | "cavity" | "tube" | "canal" | null; labels?: boolean };
const DRUM_X = 470;
const Molecules: React.FC<{ n: number; box: [number, number, number, number]; seed: string; color?: string; speed?: number }> = ({ n, box, seed, color = AIR, speed = 1 }) => {
  const f = useCurrentFrame();
  const [x0, y0, w, h] = box;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const bx = x0 + random(`${seed}x${i}`) * w;
        const by = y0 + random(`${seed}y${i}`) * h;
        const dx = Math.sin(f / (5 + random(`${seed}a${i}`) * 4) * speed + i) * 9;
        const dy = Math.cos(f / (6 + random(`${seed}b${i}`) * 4) * speed + i * 2) * 9;
        return <circle key={i} cx={bx + dx} cy={by + dy} r={9} fill={color} stroke="#FFFFFF" strokeWidth={2} opacity={0.92} />;
      })}
    </>
  );
};
const Ear: React.FC<EarState> = ({ bulge, press, open, flow, pain, hi = null, labels = true }) => {
  const f = useCurrentFrame();
  const cx = DRUM_X + bulge * 95;
  const drum = `M ${DRUM_X} 770 Q ${cx} 880 ${DRUM_X} 990`;
  const outN = Math.round(10 + press * 34);
  const inN = Math.round(10 + open * flow * 22);
  const tubeW = 6 + open * 40;
  const tube = "M 640 1030 C 660 1160, 760 1280, 900 1420 S 980 1560, 990 1640";
  const glow = pain * (0.6 + 0.4 * Math.sin(f / 3));
  const hiOp = (k: string) => (hi === k ? 1 : hi ? 0.35 : 0.9);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="flesh" cx="45%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#B4554A" />
          <stop offset="60%" stopColor="#7C2E2C" />
          <stop offset="100%" stopColor="#3B1212" />
        </radialGradient>
        <linearGradient id="bone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3E6CC" />
          <stop offset="100%" stopColor="#C9B48E" />
        </linearGradient>
        <linearGradient id="canal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2B9A0" />
          <stop offset="50%" stopColor="#FFE3D3" />
          <stop offset="100%" stopColor="#E09A82" />
        </linearGradient>
        <radialGradient id="cavity" cx="40%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#2A4A6A" />
          <stop offset="100%" stopColor="#0D1E30" />
        </radialGradient>
        <linearGradient id="drum" x1="0" x2="1">
          <stop offset="0%" stopColor="#E9E4F2" />
          <stop offset="100%" stopColor="#B8AFC9" />
        </linearGradient>
        <radialGradient id="cochlea" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFD6C8" />
          <stop offset="100%" stopColor="#D58B78" />
        </radialGradient>
        <filter id="soft">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <rect width={1080} height={1920} fill="url(#flesh)" />
      {/* tissue texture */}
      {Array.from({ length: 70 }, (_, i) => (
        <ellipse key={i} cx={random(`tx${i}`) * 1080} cy={random(`ty${i}`) * 1920} rx={20 + random(`tr${i}`) * 50} ry={8 + random(`tq${i}`) * 20} fill="#FFFFFF" opacity={0.03} transform={`rotate(${random(`to${i}`) * 180} ${random(`tx${i}`) * 1080} ${random(`ty${i}`) * 1920})`} />
      ))}
      {/* temporal bone */}
      <path d="M 380 560 C 600 470, 1000 520, 1080 600 L 1080 1240 C 900 1300, 700 1260, 560 1150 C 470 1080, 400 980, 380 900 Z" fill="url(#bone)" />
      {/* outer ear canal (air) */}
      <path d={`M -20 800 C 150 780, 330 770, ${DRUM_X} 770 L ${DRUM_X} 990 C 330 990, 150 990, -20 965 Z`} fill="url(#canal)" opacity={hiOp("canal")} />
      <path d={`M -20 800 C 150 780, 330 770, ${DRUM_X} 770`} fill="none" stroke="#8E3A33" strokeWidth={10} opacity={0.6} />
      <path d={`M -20 965 C 150 990, 330 990, ${DRUM_X} 990`} fill="none" stroke="#8E3A33" strokeWidth={10} opacity={0.6} />
      {/* middle ear: air chamber */}
      <path d="M 480 760 C 560 690, 720 700, 760 790 C 800 880, 780 980, 700 1030 C 630 1070, 540 1040, 490 990 Z" fill="url(#cavity)" opacity={hiOp("cavity")} />
      {hi === "cavity" ? <path d="M 480 760 C 560 690, 720 700, 760 790 C 800 880, 780 980, 700 1030 C 630 1070, 540 1040, 490 990 Z" fill="none" stroke={ZEN.lime} strokeWidth={8} strokeDasharray="18 12" /> : null}
      {/* Eustachian tube down to the throat */}
      <path d={tube} fill="none" stroke="#5E1E1E" strokeWidth={60} strokeLinecap="round" />
      <path d={tube} fill="none" stroke={open > 0.05 ? "#16324E" : "#3A0E0E"} strokeWidth={tubeW} strokeLinecap="round" opacity={hiOp("tube")} />
      {hi === "tube" ? <path d={tube} fill="none" stroke={ZEN.lime} strokeWidth={6} strokeDasharray="20 14" strokeDashoffset={-f * 3} transform="translate(46 0)" /> : null}
      {/* air going up the tube */}
      {open > 0.2 && flow > 0
        ? Array.from({ length: 8 }, (_, i) => {
            const u = 1 - ((f / 40 + i / 8) % 1);
            const pt = (t: number) => {
              const a = [640, 1030], b = [660, 1160], c = [760, 1280], d = [900, 1420];
              if (t < 0.5) {
                const s = t * 2;
                const m = (p: number, q: number, r: number, w: number) => (1 - s) ** 3 * p + 3 * (1 - s) ** 2 * s * q + 3 * (1 - s) * s * s * r + s ** 3 * w;
                return [m(a[0], b[0], c[0], d[0]), m(a[1], b[1], c[1], d[1])];
              }
              const s = (t - 0.5) * 2;
              return [900 + 90 * s, 1420 + 220 * s];
            };
            const [x, y] = pt(u);
            return <circle key={i} cx={x} cy={y} r={9} fill={AIR} stroke="#FFFFFF" strokeWidth={2} opacity={flow} />;
          })
        : null}
      {/* throat */}
      <ellipse cx={1000} cy={1700} rx={150} ry={90} fill="#2A0808" />
      {/* inner ear: semicircular canals + cochlea */}
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={860 + i * 26} cy={700 + i * 10} rx={70 - i * 10} ry={44 - i * 6} fill="none" stroke="#E7A592" strokeWidth={18} opacity={0.85} transform={`rotate(${-20 + i * 30} ${860 + i * 26} ${700 + i * 10})`} />
      ))}
      <path d="M 900 930 m -95 0 a 95 95 0 1 1 190 0 a 75 75 0 1 1 -150 0 a 55 55 0 1 1 110 0 a 35 35 0 1 1 -70 0 a 18 18 0 1 1 36 0" fill="url(#cochlea)" stroke="#B5644F" strokeWidth={10} />
      {/* ossicles: hammer, anvil, stirrup */}
      <path d={`M ${DRUM_X + bulge * 60} 880 L 590 800`} stroke="#F6EAD4" strokeWidth={22} strokeLinecap="round" />
      <circle cx={600} cy={790} r={26} fill="#F6EAD4" />
      <path d="M 612 786 L 680 800 L 690 870" stroke="#F6EAD4" strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M 690 870 L 760 880 M 700 860 L 760 860" stroke="#F6EAD4" strokeWidth={12} strokeLinecap="round" />
      {/* eardrum */}
      {glow > 0 ? <path d={drum} fill="none" stroke={PAIN} strokeWidth={70} opacity={glow * 0.6} filter="url(#soft)" /> : null}
      <path d={drum} fill="none" stroke="url(#drum)" strokeWidth={16} strokeLinecap="round" />
      {hi === "drum" ? <path d={drum} fill="none" stroke={ZEN.lime} strokeWidth={5} strokeDasharray="14 10" transform="translate(-22 0)" /> : null}
      {/* air molecules: outside (canal) and inside (chamber) */}
      <Molecules n={outN} box={[30, 815, DRUM_X - 70, 140]} seed="out" />
      <Molecules n={inN} box={[540, 790, 190, 200]} seed="in" />
      {/* push arrows on the eardrum */}
      {press > 0.35 && bulge > 0.1
        ? [830, 880, 930].map((y, i) => (
            <g key={y} opacity={Math.min(1, bulge * 1.4)}>
              <line x1={DRUM_X - 170 + Math.sin(f / 4 + i) * 8} y1={y} x2={DRUM_X - 50} y2={y} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
              <path d={`M ${DRUM_X - 70} ${y - 22} L ${DRUM_X - 30} ${y} L ${DRUM_X - 70} ${y + 22}`} fill="none" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))
        : null}
      {labels ? (
        <g style={{ fontFamily: sans, fontWeight: 800 }} fontSize={40} fill="#FFFFFF">
          <text x={40} y={760} opacity={hiOp("canal")}>oído</text>
          <text x={DRUM_X - 120} y={1060} opacity={hiOp("drum")}>tímpano</text>
          <text x={520} y={680} opacity={hiOp("cavity")}>cámara de aire</text>
          <text x={560} y={1330} opacity={hiOp("tube")}>trompa de Eustaquio</text>
          <text x={760} y={1800} opacity={hiOp("tube")}>garganta</text>
        </g>
      ) : null}
    </svg>
  );
};
// A camera over the ear: scale around a point (in frame pixels).
const EarCam: React.FC<{ s0?: number; s1?: number; fx?: number; fy?: number; dur?: number; children: React.ReactNode }> = ({ s0 = 1, s1 = 1.08, fx = 540, fy = 900, dur = 60, children }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [s0, s1], { ...clamp, easing: ease });
  return <AbsoluteFill style={{ overflow: "hidden", background: "#3B1212" }}><AbsoluteFill style={{ scale: String(s), transformOrigin: `${fx}px ${fy}px` }}>{children}</AbsoluteFill></AbsoluteFill>;
};
// Pressure meter on top of the ear shots.
const PressMeter: React.FC<{ v: number; label?: string }> = ({ v, label = "presión afuera" }) => (
  <div style={{ position: "absolute", left: 120, right: 120, top: 1480, fontFamily: sans, fontWeight: 800 }}>
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 38, color: "#FFFFFF", textShadow: shade }}>
      <span>{label}</span>
      <span>{v > 0.6 ? "SUBE ⬆" : "baja"}</span>
    </div>
    <div style={{ marginTop: 12, height: 30, borderRadius: 15, background: "rgba(255,255,255,0.25)", overflow: "hidden" }}>
      <div style={{ width: `${10 + v * 90}%`, height: "100%", background: `linear-gradient(90deg, ${AIR}, #FFFFFF)` }} />
    </div>
  </div>
);
const Tag: React.FC<{ text: string; x?: number; y: number; a?: number; bg?: string; color?: string; rot?: number; size?: number }> = ({ text, x = 540, y, a = 0, bg = "#FFFFFF", color = "#14141C", rot = -3, size = 60 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 10)), background: bg, color, borderRadius: 16, padding: "12px 32px", boxShadow: "0 12px 26px rgba(0,0,0,0.4)", fontFamily: sans, fontWeight: 800, fontSize: size, whiteSpace: "nowrap" }}>
      {text}
    </div>
  );
};

// ---------- 0. Hook ----------
const Aterriza: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="aterrizaje" s0={1.05} s1={1.45} dur={70} origin="45% 40%" />
      <Line text="¿por qué te duelen" top={230} a={0} size={84} />
      <Line text="los oídos al aterrizar?" top={330} a={4} size={84} color={ZEN.lime} />
      <div style={{ position: "absolute", left: 540, top: 1350, translate: "-50% -50%", scale: String(pop(f, 14, 10)), fontSize: 180, rotate: `${Math.sin(f / 2) * 8}deg` }}>😣</div>
      <Cred k={["aterrizaje"]} />
    </AbsoluteFill>
  );
};
// Zoom from a passenger's head into the ear.
const ZoomOido: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 32], [1, 9], { ...clamp, easing: Easing.in(Easing.cubic) });
  const ear = ramp(f, 22, 40);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: String(z), transformOrigin: "47% 86%", opacity: 1 - ear }}>
        <Img src={staticFile(src("cabina"))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: ear, scale: String(interpolate(ear, [0, 1], [0.4, 1])), filter: `blur(${(1 - ear) * 12}px)` }}>
        <Ear bulge={0} press={0.3} open={0} flow={0} pain={0} labels={false} />
      </AbsoluteFill>
      <Line text="mira lo que pasa adentro" top={240} a={0} size={72} />
      <Cred k={["cabina"]} />
    </AbsoluteFill>
  );
};

// ---------- 1. The open question ----------
const CiudadQ: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="cabina" blur={10} dim={0.35} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M 0 1500 L 260 ${1500 - 380 * ramp(f, 0, 20)} L 420 ${1500 - 220 * ramp(f, 0, 20)} L 640 ${1500 - 560 * ramp(f, 4, 26)} L 820 ${1500 - 300 * ramp(f, 4, 26)} L 1080 1500 Z`} fill="#1F4E3A" stroke="#FFFFFF" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: 640, top: 840, translate: "-50% -50%", scale: String(pop(f, 18, 10)), fontFamily: sans, fontWeight: 900, fontSize: 200, color: ZEN.lime, textShadow: shade }}>?</div>
      <Line text="¿a qué ciudad de Colombia" top={220} a={0} size={66} />
      <Line text="se parece la cabina?" top={380} a={4} size={66} color={ZEN.lime} />
      <Cred k={["cabina"]} />
    </AbsoluteFill>
  );
};

// ---------- 2. Ears ----------
const T2 = startsAt(2, ["detrás", "cuando", "empuja", "y"]);
const OidosTitulo: React.FC = () => (
  <EarCam s0={1.15} s1={1}>
    <Ear bulge={0} press={0.3} open={0} flow={0} pain={0} hi="canal" />
    <Line text="tus oídos" top={240} a={20} size={100} />
  </EarCam>
);
const Camara: React.FC = () => (
  <EarCam s0={1.3} s1={1.5} fx={630} fy={880}>
    <Ear bulge={0} press={0.3} open={0} flow={0} pain={0} hi="cavity" />
  </EarCam>
);
const Baja: React.FC = () => {
  const f = useCurrentFrame();
  const p = ramp(f, 0, 60);
  return (
    <AbsoluteFill>
      <EarCam s0={1} s1={1.05}>
        <Ear bulge={p * 0.15} press={p} open={0} flow={0} pain={0} labels={false} />
      </EarCam>
      {/* plane coming down */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 160, height: 300, background: "linear-gradient(180deg, #5BA7E0, #BFE4FF)", borderBottom: "6px solid #FFFFFF" }}>
        <svg width={1080} height={300}>
          <path d="M 80 60 Q 600 60 1000 260" fill="none" stroke="#FFFFFF" strokeWidth={5} strokeDasharray="14 12" />
        </svg>
        <div style={{ position: "absolute", left: 80 + 900 * p, top: 60 + 190 * p * p, translate: "-50% -50%", fontSize: 90, rotate: `${20 + p * 10}deg` }}>✈️</div>
        <div style={{ position: "absolute", left: 30, top: 230, fontFamily: sans, fontWeight: 800, fontSize: 40, color: SKY }}>el avión baja</div>
      </div>
      <PressMeter v={p} />
    </AbsoluteFill>
  );
};
const Empuja: React.FC = () => {
  const f = useCurrentFrame();
  const b = ramp(f, 0, 30);
  return (
    <AbsoluteFill>
      <EarCam s0={1.35} s1={1.55} fx={DRUM_X} fy={880}>
        <Ear bulge={0.15 + b * 0.85} press={1} open={0} flow={0} pain={b * 0.3} hi="drum" />
      </EarCam>
      <Tag text="el tímpano se hunde" y={330} a={10} />
    </AbsoluteFill>
  );
};
const Duele: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 2.3) * 10;
  return (
    <AbsoluteFill style={{ translate: `${shake}px 0` }}>
      <EarCam s0={1.55} s1={1.6} fx={DRUM_X} fy={880}>
        <Ear bulge={1} press={1} open={0} flow={0} pain={1} labels={false} />
      </EarCam>
      <div style={{ position: "absolute", left: 540, top: 360, translate: "-50% -50%", scale: String(pop(f, 0, 8)), fontFamily: sans, fontWeight: 900, fontSize: 160, color: PAIN, textShadow: shade }}>¡AUCH!</div>
    </AbsoluteFill>
  );
};

// ---------- 3. The fix: the Eustachian tube ----------
const T3 = startsAt(3, ["trompa", "se", "por", "bebés"]);
const Tubito: React.FC = () => (
  <EarCam s0={1} s1={0.92} fx={800} fy={1300}>
    <Ear bulge={1} press={1} open={0} flow={0} pain={0.7} hi="tube" />
    <Line text="la salida: un tubito" top={230} a={0} size={80} />
  </EarCam>
);
const Trompa: React.FC = () => (
  <AbsoluteFill>
    <EarCam s0={1.4} s1={1.55} fx={800} fy={1300}>
      <Ear bulge={1} press={1} open={0} flow={0} pain={0.7} hi="tube" labels={false} />
    </EarCam>
    <Tag text="trompa de Eustaquio" y={360} a={2} bg={ZEN.lime} color={ZEN.greenDark} size={72} />
  </AbsoluteFill>
);
// Swallow: the tube opens, air goes up, the eardrum comes back, the pain goes away.
const Abre: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[2];
  const words: [string, string][] = [
    ["tragas", "TRAGAS"],
    ["bostezas", "BOSTEZAS"],
    ["masticas", "MASTICAS CHICLE"],
  ];
  const op = ramp(f, at(3, "tragas", t0) - 2, at(3, "tragas", t0) + 10);
  const fix = ramp(f, at(3, "tragas", t0) + 8, at(3, "masticas", t0) + 10);
  return (
    <AbsoluteFill>
      <EarCam s0={1} s1={1.04}>
        <Ear bulge={1 - fix} press={1} open={op} flow={op} pain={(1 - fix) * 0.8} labels={false} />
      </EarCam>
      {words.map(([w, t], i) => (
        <Tag key={t} text={t} y={250 + i * 110} a={at(3, w, t0)} bg={i === 2 ? ZEN.lime : "#FFFFFF"} color={ZEN.greenDark} rot={i % 2 ? 2 : -2} size={58} />
      ))}
      <div style={{ position: "absolute", left: 300, top: 1000, translate: "-50% -50%", scale: String(pop(f, at(3, "masticas", t0) + 12, 10)), width: 130, height: 130, borderRadius: 65, background: OK, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, color: "#FFFFFF", fontWeight: 900, fontFamily: sans, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>✓</div>
    </AbsoluteFill>
  );
};
// Gum at take-off and landing: two plane paths with a gum pack on each.
const Chicle: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[3];
  const Gum: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, a, 10)), rotate: "-10deg" }}>
      <div style={{ width: 210, height: 90, borderRadius: 14, background: "linear-gradient(180deg, #FF7AB6, #E0458E)", border: "5px solid #FFFFFF", boxShadow: "0 12px 24px rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 40, color: "#FFFFFF" }}>CHICLE</div>
    </div>
  );
  const up = ramp(f, 0, 30);
  const down = ramp(f, at(3, "aterrizar", t0) - 4, at(3, "aterrizar", t0) + 26);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #3E8FD6 0%, #BFE4FF 70%, #7FBF6A 70%, #4E8F3E 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M 60 1330 Q 300 1300 520 760" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="14 12" />
        <path d="M 560 760 Q 780 1300 1020 1330" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="14 12" />
      </svg>
      <div style={{ position: "absolute", left: 60 + 460 * up, top: 1330 - 570 * up * up, translate: "-50% -50%", fontSize: 90, rotate: "-40deg" }}>✈️</div>
      <div style={{ position: "absolute", left: 560 + 460 * down, top: 760 + 570 * down * (2 - down) * 0.97, translate: "-50% -50%", fontSize: 90, rotate: "30deg", opacity: down > 0 ? 1 : 0 }}>✈️</div>
      <Gum x={260} y={1050} a={at(3, "chicle", t0)} />
      <Gum x={820} y={1050} a={at(3, "aterrizar", t0)} />
      <Line text="al despegar" top={1460} a={at(3, "despegar", t0)} size={56} color={SKY} />
      <div style={{ position: "absolute", left: 640, right: 40, top: 1460, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 56, color: SKY, opacity: fade(f, at(3, "aterrizar", t0)) }}>y al aterrizar</div>
      <Line text="chicle" top={250} a={0} size={110} />
    </AbsoluteFill>
  );
};
const Bebe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="cabina" blur={10} dim={0.35} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", display: "flex", gap: 60 }}>
        {["👶", "🍼"].map((e, i) => (
          <div key={e} style={{ fontSize: 220, scale: String(pop(f, i * 8, 10)), translate: `0px ${Math.sin(f / 6 + i) * 10}px` }}>{e}</div>
        ))}
      </div>
      <Line text="bebés: tetero o chupo" top={250} a={0} size={80} />
      <Line text="cuando el avión baja ⬇" top={1250} a={12} size={64} color={ZEN.lime} />
      <Cred k={["cabina"]} />
    </AbsoluteFill>
  );
};

// ---------- 4. Belly ----------
const T4 = startsAt(4, ["allá", "igual", "por", "antes"]);
// Torso with stomach and intestines; gas bubbles grow with `g` (0 ground, 1 cruise).
const Torso: React.FC<{ g: number; swell?: number }> = ({ g, swell = 0 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="skin" cx="45%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#E8B08E" />
          <stop offset="100%" stopColor="#9A5A3E" />
        </radialGradient>
        <radialGradient id="gut" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFB0A8" />
          <stop offset="100%" stopColor="#C0505A" />
        </radialGradient>
      </defs>
      <path d={`M 300 520 C 260 800, ${230 - swell * 60} 1100, ${270 - swell * 70} 1400 L ${810 + swell * 70} 1400 C ${850 + swell * 60} 1100, 820 800, 780 520 Z`} fill="url(#skin)" />
      <path d="M 470 700 C 420 640, 600 600, 640 690 C 690 800, 560 860, 500 820 Z" fill="url(#gut)" stroke="#8E2E38" strokeWidth={6} />
      <path d={`M 360 940 C 360 880, 720 880, 720 940 C 720 1000, 380 1000, 380 1060 C 380 1120, 700 1120, 700 1180 C 700 1240, 380 1240, 400 1300`} fill="none" stroke="#C0505A" strokeWidth={70} strokeLinecap="round" />
      <path d={`M 360 940 C 360 880, 720 880, 720 940 C 720 1000, 380 1000, 380 1060 C 380 1120, 700 1120, 700 1180 C 700 1240, 380 1240, 400 1300`} fill="none" stroke="#FFB0A8" strokeWidth={40} strokeLinecap="round" opacity={0.6} />
      {[
        [560, 740, 22],
        [450, 935, 18],
        [640, 1060, 20],
        [430, 1180, 16],
        [620, 1240, 18],
        [530, 990, 14],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x + Math.sin(f / 7 + i) * 4} cy={y} r={r * (1 + g * 0.35) * (1 + 0.04 * Math.sin(f / 4 + i))} fill="rgba(255,255,255,0.75)" stroke={AIR} strokeWidth={4} />
      ))}
    </svg>
  );
};
const Barriga: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2D4A6A 0%, #0B1626 85%)" }}>
    <Torso g={0} />
    <Line text="tu barriga" top={240} a={16} size={100} />
  </AbsoluteFill>
);
const GasesInflan: React.FC = () => {
  const f = useCurrentFrame();
  const g = ramp(f, at(4, "inflan", T4[1]) - 4, at(4, "inflan", T4[1]) + 20);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${SKY} 0%, #3E8FD6 100%)` }}>
      <AbsoluteFill style={{ scale: "1.2", transformOrigin: "540px 1000px" }}>
        <Torso g={g} />
      </AbsoluteFill>
      <Tag text="los gases se inflan" y={300} a={at(4, "gases", T4[1]) - 2} />
      <Tag text="+ un tercio" y={1420} a={at(4, "tercio", T4[1])} bg={ZEN.lime} color={ZEN.greenDark} rot={3} size={80} />
    </AbsoluteFill>
  );
};
// Bag of chips: on the ground vs up there (puffs up).
const ChipsBag: React.FC<{ x: number; puff: number; label: string }> = ({ x, puff, label }) => (
  <div style={{ position: "absolute", left: x, top: 1000, translate: "-50% -50%" }}>
    <svg width={360} height={520} viewBox="-180 -260 360 520" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`bag${x}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#C9A400" />
          <stop offset="40%" stopColor="#FFE14D" />
          <stop offset="100%" stopColor="#B88F00" />
        </linearGradient>
      </defs>
      <path d={`M -130 -210 L 130 -210 C ${140 + puff * 50} -80, ${140 + puff * 50} 80, 130 210 L -130 210 C ${-140 - puff * 50} 80, ${-140 - puff * 50} -80, -130 -210 Z`} fill={`url(#bag${x})`} stroke="#7A5E00" strokeWidth={6} />
      <path d="M -130 -210 L 130 -210 L 130 -180 L -130 -180 Z M -130 210 L 130 210 L 130 180 L -130 180 Z" fill="#E0B800" stroke="#7A5E00" strokeWidth={4} />
      <ellipse cx={0} cy={0} rx={90 + puff * 20} ry={60} fill="#D9361B" />
      <text x={0} y={14} textAnchor="middle" fontFamily={sans} fontWeight={900} fontSize={44} fill="#FFFFFF">PAPAS</text>
    </svg>
    <div style={{ marginTop: 10, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 48, color: "#FFFFFF", textShadow: shade }}>{label}</div>
  </div>
);
const Papas: React.FC = () => {
  const f = useCurrentFrame();
  const p = ramp(f, 8, 40);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #3E8FD6 0%, #9ED2FF 100%)" }}>
      <ChipsBag x={290} puff={0} label="en el suelo" />
      <ChipsBag x={790} puff={p} label="en el avión" />
      <Line text="como este paquete de papas" top={250} a={0} size={66} />
    </AbsoluteFill>
  );
};
const Hinchado: React.FC = () => {
  const f = useCurrentFrame();
  const s = ramp(f, 0, 25);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2D4A6A 0%, #0B1626 85%)" }}>
      <Torso g={1} swell={s} />
      <div style={{ position: "absolute", left: 880, top: 900, scale: String(pop(f, 10, 10)), fontFamily: hand, fontWeight: 700, fontSize: 110, color: "#FFFFFF", rotate: "8deg" }}>uff…</div>
      <Line text="por eso te sientes hinchado" top={250} a={0} size={66} />
    </AbsoluteFill>
  );
};
const Cross: React.FC<{ a: number }> = ({ a }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 8], [0, 1], clamp);
  return (
    <svg width={300} height={300} style={{ position: "absolute", inset: 0 }}>
      <line x1={20} y1={20} x2={20 + 260 * p} y2={20 + 260 * p} stroke={PAIN} strokeWidth={22} strokeLinecap="round" />
      <line x1={280} y1={20} x2={280 - 260 * Math.max(0, p * 2 - 1)} y2={20 + 260 * Math.max(0, p * 2 - 1)} stroke={PAIN} strokeWidth={22} strokeLinecap="round" />
    </svg>
  );
};
const SinGaseosa: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[4];
  return (
    <AbsoluteFill style={{ background: "#F4F1E8" }}>
      {[
        ["🥤", "gaseosa", 300, at(4, "gaseosa", t0)],
        ["🍔", "comida pesada", 780, at(4, "comida", t0)],
      ].map(([e, t, x, a]) => (
        <div key={t as string} style={{ position: "absolute", left: x as number, top: 960, translate: "-50% -50%", width: 300, height: 300, scale: String(pop(f, (a as number) - 6, 10)) }}>
          <div style={{ fontSize: 220, textAlign: "center", lineHeight: "300px" }}>{e}</div>
          <Cross a={a as number} />
          <div style={{ textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 48, color: "#14141C", marginTop: 10 }}>{t}</div>
        </div>
      ))}
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 80, color: ZEN.greenDark }}>antes de volar</div>
    </AbsoluteFill>
  );
};

// ---------- 5. Follow ----------
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="nubes" s0={1.3} s1={1.15} dim={0.3} />
      <div style={{ position: "absolute", left: 540, top: 840, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={300} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1050, left: 0, right: 0, textAlign: "center", fontFamily: elegantUp, fontWeight: 700, fontSize: 80, letterSpacing: 6, color: "#FFFFFF", textShadow: shade }}>ZEN TRAVEL MEDELLÍN</div>
      <div style={{ position: "absolute", left: 540, top: 1190, translate: "-50% 0", scale: String(pop(f, at(5, "sigue") - 2, 10) * (1 + Math.max(0, Math.sin(f / 4)) * 0.05)), background: ZEN.lime, borderRadius: 40, padding: "16px 50px", fontFamily: sans, fontWeight: 800, fontSize: 70, color: ZEN.greenDark }}>+ SÍGUENOS</div>
      <Cred k={["nubes"]} />
    </AbsoluteFill>
  );
};

// ---------- 6. Taste (the surprise) ----------
const T6 = startsAt(6, ["en", "el", "por", "y"]);
const CasiNadie: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#14141C" }}>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", rotate: "-8deg", scale: String(interpolate(f, [4, 10], [3, 1], { ...clamp, easing: Easing.in(Easing.quad) })), opacity: fade(f, 4, 3), border: `12px solid ${ZEN.lime}`, borderRadius: 20, padding: "20px 50px", fontFamily: sans, fontWeight: 900, fontSize: 96, color: ZEN.lime, whiteSpace: "nowrap" }}>CASI NADIE LA SABE</div>
    </AbsoluteFill>
  );
};
// Tongue with two meters (salty and sweet) that go down.
const Tongue: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="tongue" cx="45%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#FF9AA6" />
        <stop offset="100%" stopColor="#C8485E" />
      </radialGradient>
    </defs>
    <path d="M 300 700 C 260 1000, 330 1340, 540 1400 C 750 1340, 820 1000, 780 700 C 700 640, 380 640, 300 700 Z" fill="url(#tongue)" />
    <path d="M 540 720 L 540 1300" stroke="#A83A50" strokeWidth={8} opacity={0.5} />
    {Array.from({ length: 90 }, (_, i) => {
      const x = 340 + random(`px${i}`) * 400;
      const y = 720 + random(`py${i}`) * 600;
      return <circle key={i} cx={x} cy={y} r={4 + random(`pr${i}`) * 4} fill="#FFC2CB" opacity={0.6} />;
    })}
  </svg>
);
const Meter: React.FC<{ label: string; v: number; x: number; color: string }> = ({ label, v, x, color }) => (
  <div style={{ position: "absolute", left: x, top: 560, width: 110, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ width: 70, height: 700, borderRadius: 35, background: "rgba(255,255,255,0.2)", border: "5px solid #FFFFFF", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${v * 100}%`, background: color }} />
    </div>
    <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF", textShadow: shade }}>{label}</div>
  </div>
);
const Lengua: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T6[1];
  const s = 1 - 0.55 * ramp(f, at(6, "salado", t0) - 4, at(6, "salado", t0) + 14);
  const d = 1 - 0.55 * ramp(f, at(6, "dulce", t0) - 4, at(6, "dulce", t0) + 14);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3A2030 0%, #120A10 85%)" }}>
      <Tongue />
      <Meter label="salado" v={s} x={70} color="#E8E8F0" />
      <Meter label="dulce" v={d} x={900} color="#FFB347" />
      <Line text="sientes menos" top={240} a={0} size={90} />
    </AbsoluteFill>
  );
};
const Volumen: React.FC = () => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [at(6, "volumen", T6[2]) - 6, at(6, "volumen", T6[2]) + 14], [120, -120], { ...clamp, easing: ease });
  const bars = Math.round(interpolate(rot, [-120, 120], [1, 8]));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3A2030 0%, #120A10 85%)" }}>
      <AbsoluteFill style={{ opacity: 0.35 }}>
        <Tongue />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 380, height: 380, borderRadius: 190, background: "radial-gradient(circle at 40% 35%, #5A5A66, #22222A)", border: "10px solid #9A9AA8", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", rotate: `${rot}deg` }}>
        <div style={{ position: "absolute", left: 180, top: 24, width: 20, height: 90, borderRadius: 10, background: ZEN.lime }} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1240, translate: "-50% 0", display: "flex", gap: 14, alignItems: "flex-end" }}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} style={{ width: 40, height: 30 + i * 14, borderRadius: 6, background: i < bars ? ZEN.lime : "rgba(255,255,255,0.2)" }} />
        ))}
      </div>
      <Line text="aire seco + presión" top={240} a={0} size={80} />
      <Line text="= menos volumen a tu lengua" top={340} a={8} size={60} color={ZEN.lime} />
    </AbsoluteFill>
  );
};
const ComidaPoco: React.FC = () => {
  const f = useCurrentFrame();
  const gray = ramp(f, 6, 30);
  return (
    <AbsoluteFill style={{ background: "#2A2A30" }}>
      <div style={{ position: "absolute", left: 540, top: 950, translate: "-50% -50%", width: 860, height: 600, borderRadius: 30, background: "#D9D4C8", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", filter: `grayscale(${gray}) brightness(${1 - gray * 0.25})` }}>
        <div style={{ position: "absolute", left: 40, top: 40, width: 480, height: 520, borderRadius: 24, background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 230 }}>🍗</div>
        <div style={{ position: "absolute", left: 560, top: 40, width: 260, height: 240, borderRadius: 24, background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 130 }}>🥗</div>
        <div style={{ position: "absolute", left: 560, top: 320, width: 260, height: 240, borderRadius: 24, background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 130 }}>🍰</div>
      </div>
      <Line text="la comida sabe a poco" top={250} a={0} size={84} />
      <div style={{ position: "absolute", left: 790, top: 1330, scale: String(pop(f, 16, 10)), fontFamily: hand, fontWeight: 700, fontSize: 90, color: "#FFFFFF", rotate: "-6deg" }}>meh…</div>
    </AbsoluteFill>
  );
};
const Tomate: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = ramp(f, 4, 34);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #FFE9D6 0%, #F2B48C 100%)" }}>
      <div style={{ position: "absolute", left: 540, top: 980, translate: "-50% -50%", width: 300, height: 560, borderRadius: "0 0 60px 60px", border: "10px solid rgba(255,255,255,0.95)", borderTop: "none", overflow: "hidden", boxShadow: "0 30px 60px rgba(120,40,20,0.35)", background: "rgba(255,255,255,0.35)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${lvl * 85}%`, background: "linear-gradient(90deg, #B2161A, #E2382C, #B2161A)" }} />
      </div>
      <div style={{ position: "absolute", left: 750, top: 640, fontSize: 150, scale: String(pop(f, 0, 10)) }}>🍅</div>
      <Line text="el jugo de tomate" top={250} a={0} size={84} color="#5A1A10" />
      <Tag text="¡sabe mejor!" y={1400} a={at(6, "mejor", T6[4])} bg="#B2161A" color="#FFFFFF" size={80} />
    </AbsoluteFill>
  );
};

// ---------- 7. Dry air ----------
const T7 = startsAt(7, ["casi", "toma"]);
const Hygro: React.FC<{ v: number }> = ({ v }) => {
  const ang = -120 + v * 240;
  return (
    <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", width: 620, height: 620, borderRadius: 310, background: "radial-gradient(circle at 45% 40%, #FFFFFF, #D9E6EE)", border: "16px solid #2A3B4A", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
      <svg width={588} height={588} viewBox="-294 -294 588 588" style={{ position: "absolute", inset: 0 }}>
        <path d="M -220 127 A 254 254 0 0 1 -127 -220" fill="none" stroke="#E05A3A" strokeWidth={26} />
        <path d="M -127 -220 A 254 254 0 0 1 220 127" fill="none" stroke="#3A9AE0" strokeWidth={26} />
        {[0, 20, 40, 60, 80, 100].map((n) => {
          const a = ((-120 + (n / 100) * 240 - 90) * Math.PI) / 180;
          return (
            <text key={n} x={Math.cos(a) * 190} y={Math.sin(a) * 190 + 14} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={38} fill="#2A3B4A">{n}</text>
          );
        })}
        <line x1={0} y1={0} x2={Math.cos(((ang - 90) * Math.PI) / 180) * 220} y2={Math.sin(((ang - 90) * Math.PI) / 180) * 220} stroke="#14141C" strokeWidth={12} strokeLinecap="round" />
        <circle r={24} fill="#14141C" />
        <text y={110} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={40} fill="#2A3B4A">% humedad</text>
      </svg>
    </div>
  );
};
const MuySeco: React.FC = () => {
  const f = useCurrentFrame();
  const v = interpolate(f, [0, 40], [0.55, 0.15], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Photo k="cabina" blur={8} dim={0.4} />
      <Hygro v={v} />
      <Line text="el aire de la cabina" top={240} a={0} size={80} />
      <Tag text="muy seco" y={1420} a={at(7, "seco") - 2} bg="#E05A3A" color="#FFFFFF" size={80} />
      <Cred k={["cabina"]} />
    </AbsoluteFill>
  );
};
const Menos20: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #E9C38A 0%, #C98E4E 100%)" }}>
      {/* drops leaving the skin */}
      {Array.from({ length: 12 }, (_, i) => {
        const t = (f - i * 3) / 30;
        if (t < 0) return null;
        return <div key={i} style={{ position: "absolute", left: 140 + (i % 6) * 160, top: 1300 - t * 600, width: 40, height: 56, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: AIR, opacity: Math.max(0, 1 - t), border: "3px solid #FFFFFF" }} />;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 300, color: "#FFFFFF", textShadow: "0 12px 40px rgba(120,60,20,0.6)", scale: String(pop(f, 0, 12)) }}>&lt;20 %</div>
      <Line text="de humedad" top={990} a={6} size={90} color="#5A2E0A" />
    </AbsoluteFill>
  );
};
const Agua: React.FC = () => {
  const f = useCurrentFrame();
  const lvl = 1 - 0.7 * ramp(f, 10, 50);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #BFE4FF 0%, #5BA7E0 100%)" }}>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", width: 320, height: 520, borderRadius: "0 0 40px 40px", border: "10px solid rgba(255,255,255,0.95)", borderTop: "none", overflow: "hidden", background: "rgba(255,255,255,0.25)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${lvl * 85}%`, background: "linear-gradient(180deg, rgba(160,220,255,0.9), rgba(60,150,230,0.9))" }} />
      </div>
      <Line text="toma agua" top={250} a={0} size={110} color={SKY} />
      <Line text="aunque no tengas sed" top={1370} a={at(7, "aunque", T7[2])} size={70} color={SKY} />
    </AbsoluteFill>
  );
};

// ---------- 8. Legs ----------
const T8 = startsAt(8, ["en", "mueve", "camina"]);
// Lower leg cut-away with a vein: blood cells move at `speed`; the foot flexes with `flex`.
const Leg: React.FC<{ speed: number; flex: number }> = ({ speed, flex }) => {
  const f = useCurrentFrame();
  const squeeze = Math.max(0, flex);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="legskin" x1="0" x2="1">
          <stop offset="0%" stopColor="#9A5A3E" />
          <stop offset="50%" stopColor="#E8B08E" />
          <stop offset="100%" stopColor="#9A5A3E" />
        </linearGradient>
      </defs>
      <path d={`M 400 300 C 380 600, ${330 - squeeze * 20} 850, 400 1150 L 470 1450 L 650 1450 L 690 1150 C ${760 + squeeze * 20} 850, 700 600, 680 300 Z`} fill="url(#legskin)" />
      {/* calf muscle */}
      <ellipse cx={600} cy={820} rx={90 + squeeze * 20} ry={230 - squeeze * 30} fill="#C46A5A" opacity={0.75} />
      {/* vein */}
      <path d="M 540 1420 C 530 1100, 560 800, 530 320" fill="none" stroke="#3A3A9A" strokeWidth={46 - squeeze * 14} strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, i) => {
        const u = ((f * 0.004 * speed + i / 12) % 1 + 1) % 1;
        const y = 1420 - u * 1100;
        const x = 540 + Math.sin(u * 6) * 14;
        return <ellipse key={i} cx={x} cy={y} rx={14} ry={9} fill="#E0303A" />;
      })}
      {/* foot rotating at the ankle */}
      <g transform={`rotate(${-flex * 25} 560 1450)`}>
        <path d="M 470 1440 L 650 1440 L 840 1520 Q 880 1580 820 1600 L 480 1600 Q 440 1560 470 1440 Z" fill="url(#legskin)" />
      </g>
    </svg>
  );
};
const PiernasTitulo: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2D4A6A 0%, #0B1626 85%)" }}>
    <Leg speed={2} flex={0} />
    <Line text="tus piernas" top={160} a={14} size={100} />
  </AbsoluteFill>
);
const Lento: React.FC = () => {
  const f = useCurrentFrame();
  const h = Math.min(4, Math.floor(interpolate(f, [0, 40], [0, 4.99], clamp)));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2D4A6A 0%, #0B1626 85%)" }}>
      <Leg speed={0.6} flex={0} />
      <div style={{ position: "absolute", left: 830, top: 420, translate: "-50% -50%", width: 260, height: 260, borderRadius: 130, background: "#FFFFFF", border: `10px solid ${SKY}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 90, color: SKY }}>+{h} h</div>
      <Tag text="la sangre va más lento" y={300} a={at(8, "sangre", T8[1]) - 2} bg="#3A3A9A" color="#FFFFFF" size={56} />
    </AbsoluteFill>
  );
};
const Tobillos: React.FC = () => {
  const f = useCurrentFrame();
  const flex = Math.sin(f / 6);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #2D4A6A 0%, #0B1626 85%)" }}>
      <Leg speed={3.5} flex={flex} />
      <Line text="tobillos arriba y abajo" top={180} a={0} size={74} />
      <Tag text="el músculo bombea" y={300} a={20} bg={OK} color="#0B2E1A" size={56} />
    </AbsoluteFill>
  );
};
const Camina: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="cabina" s0={1.1} s1={1.3} dim={0.3} origin="50% 60%" />
      <div style={{ position: "absolute", left: interpolate(f, [0, 60], [200, 760], clamp), top: 1300, translate: "-50% -50%", fontSize: 220, scale: "-1 1" }}>🚶</div>
      <Line text="camina un poco" top={240} a={0} size={90} />
      <Cred k={["cabina"]} />
    </AbsoluteFill>
  );
};

// ---------- 9. Gift: checklist for the landing ----------
const Lista: React.FC = () => {
  const f = useCurrentFrame();
  const rows: [string, string][] = [
    ["despierto", "Despierto al bajar"],
    ["chicle", "Chicle en la boca"],
    ["agua", "Agua a la mano"],
    ["tragar", "Tragar seguido"],
  ];
  return (
    <AbsoluteFill>
      <Photo k="ventana" blur={12} dim={0.35} />
      <div style={{ position: "absolute", left: 90, right: 90, top: 380, padding: "50px 56px 60px", background: "#FFFFFF", borderRadius: 26, boxShadow: "0 30px 60px rgba(0,0,0,0.5)", scale: String(pop(f, 0, 14)) }}>
        <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 40, letterSpacing: 4, color: ZEN.green }}>ANTES DE ATERRIZAR</div>
        <div style={{ height: 6, background: ZEN.lime, margin: "20px 0 26px", borderRadius: 3 }} />
        {rows.map(([w, t]) => {
          const a = at(9, w);
          return (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 30, fontFamily: sans, fontWeight: 800, fontSize: 62, color: "#14141C" }}>
              <div style={{ width: 70, height: 70, borderRadius: 14, border: `6px solid ${ZEN.green}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, color: ZEN.green, flexShrink: 0 }}>
                <span style={{ scale: String(pop(f, a, 8)) }}>✓</span>
              </div>
              {t}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: hand, fontWeight: 700, fontSize: 84, color: "#FFFFFF", textShadow: shade, opacity: fade(f, 4) }}>tómale captura 📸</div>
      <Cred k={["ventana"]} />
    </AbsoluteFill>
  );
};

// ---------- 10. The city: mountain profile ----------

const Y0 = 1500; // sea level line
const PX = 0.27; // px per metre
const Perfil: React.FC<{ showBog: number; showCab: number; showMed: number }> = ({ showBog, showCab, showMed }) => {
  const f = useCurrentFrame();
  const hMed = 1495 * PX;
  const hBog = 2640 * PX;
  const hCab = 2438 * PX;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2C6FB0 0%, #9ED2FF 75%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M 0 ${Y0} L 120 ${Y0 - hMed * 0.6} L 250 ${Y0 - hMed} L 380 ${Y0 - hMed * 0.7} L 520 ${Y0 - hMed * 1.2} L 720 ${Y0 - hBog} L 880 ${Y0 - hBog * 0.8} L 1080 ${Y0 - hBog * 0.5} L 1080 1920 L 0 1920 Z`} fill="#3E7A4A" stroke="#FFFFFF" strokeWidth={5} />
        <rect x={0} y={Y0} width={1080} height={420} fill="#2E5E3A" />
        {/* cabin altitude line */}
        <line x1={0} y1={Y0 - hCab} x2={1080 * showCab} y2={Y0 - hCab} stroke={ZEN.lime} strokeWidth={8} strokeDasharray="22 14" />
      </svg>
      {showMed > 0 ? (
        <div style={{ position: "absolute", left: 250, top: Y0 - hMed - 20, translate: "-50% -100%", scale: String(showMed), textAlign: "center", fontFamily: sans, fontWeight: 800, color: "#FFFFFF", textShadow: shade }}>
          <div style={{ fontSize: 46 }}>Medellín</div>
          <div style={{ fontSize: 36 }}>≈ 1.500 m</div>
        </div>
      ) : null}
      {showCab > 0 ? (
        <div style={{ position: "absolute", left: 60, top: Y0 - hCab - 150, opacity: showCab, fontFamily: sans, fontWeight: 800, color: ZEN.greenDark, background: ZEN.lime, borderRadius: 16, padding: "10px 24px", fontSize: 40 }}>✈️ cabina: hasta 2.400 m</div>
      ) : null}
      {showBog > 0 ? (
        <div style={{ position: "absolute", left: 720, top: Y0 - hBog - 20, translate: "-50% -100%", scale: String(showBog), textAlign: "center", fontFamily: sans, fontWeight: 800, color: "#FFFFFF", textShadow: shade }}>
          <div style={{ fontSize: 56 }}>Bogotá</div>
          <div style={{ fontSize: 40 }}>≈ 2.600 m</div>
        </div>
      ) : null}
      <div style={{ position: "absolute", left: 40, top: Y0 + 20, fontFamily: sans, fontWeight: 700, fontSize: 32, color: "rgba(255,255,255,0.8)" }}>nivel del mar</div>
      <div style={{ position: "absolute", right: 40, top: 200, fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#FFFFFF", opacity: fade(f, 0) }}>alturas aproximadas</div>
    </AbsoluteFill>
  );
};
const CiudadResp: React.FC = () => (
  <AbsoluteFill>
    <Photo k="mirando" s0={1.2} s1={1.05} dim={0.3} />
    <Line text="¿y la ciudad?" top={260} a={0} size={110} />
    <Cred k={["mirando"]} />
  </AbsoluteFill>
);
const PerfilCabina: React.FC = () => {
  const f = useCurrentFrame();
  return <Perfil showMed={pop(f, 0, 10)} showCab={ramp(f, 10, 36)} showBog={0} />;
};
const PerfilBogota: React.FC = () => {
  const f = useCurrentFrame();
  return <Perfil showMed={1} showCab={1} showBog={pop(f, 0, 10)} />;
};
const BogotaFoto: React.FC = () => (
  <AbsoluteFill>
    <Photo k="bogota" s0={1.25} s1={1.1} dur={70} />
    <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 120, color: "#FFFFFF", textShadow: shade, lineHeight: 1.05 }}>volar es casi<br />como estar en Bogotá</div>
    <Cred k={["bogota"]} />
  </AbsoluteFill>
);

// ---------- 11. Sale ----------
const ProximoVuelo: React.FC = () => (
  <AbsoluteFill>
    <Photo k="ala" s0={1.1} s1={1.3} dim={0.25} />
    <Line text="¿tu próximo vuelo?" top={260} a={0} size={100} />
    <Cred k={["ala"]} />
  </AbsoluteFill>
);
const Persona: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={300} />
        </div>
      </div>
      <Line text="una persona arma tu viaje contigo" top={960} a={at(11, "una", startsAt(11, ["en"])[1]) - 2} size={66} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", justifyContent: "center", gap: 24 }}>
        {["a tu ritmo", "a tu medida"].map((t, i) => (
          <div key={t} style={{ scale: String(pop(f, at(11, i ? "medida" : "ritmo", startsAt(11, ["en"])[1]) - 2, 10)), background: ZEN.lime, color: ZEN.greenDark, borderRadius: 999, padding: "14px 34px", fontFamily: sans, fontWeight: 800, fontSize: 52 }}>{t}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 12. Final ----------
const Redondas: React.FC = () => {
  const f = useCurrentFrame();
  const Win: React.FC<{ x: number; r: number; ok: boolean; a: number }> = ({ x, r, ok, a }) => (
    <div style={{ position: "absolute", left: x, top: 920, translate: "-50% -50%", scale: String(pop(f, a, 10)) }}>
      <div style={{ width: 300, height: 400, borderRadius: r, background: "linear-gradient(180deg, #5BA7E0, #FFFFFF)", border: "22px solid #D9DEE4", boxShadow: "inset 0 0 30px rgba(0,0,0,0.3), 0 20px 40px rgba(0,0,0,0.4)" }} />
      <div style={{ position: "absolute", right: -40, top: -40, width: 100, height: 100, borderRadius: 50, background: ok ? OK : PAIN, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 64, color: "#FFFFFF", scale: String(pop(f, a + 10, 8)) }}>{ok ? "✓" : "✕"}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "#E9EEF2" }}>
      <Win x={290} r={8} ok={false} a={4} />
      <Win x={790} r={140} ok={true} a={10} />
      <div style={{ position: "absolute", top: 220, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 44, letterSpacing: 4, color: ZEN.green }}>EN EL PRÓXIMO VIDEO</div>
      <div style={{ position: "absolute", top: 290, left: 40, right: 40, textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 80, color: "#14141C", lineHeight: 1.05 }}>¿por qué las ventanas son redondas?</div>
    </AbsoluteFill>
  );
};
const Comenta: React.FC = () => (
  <AbsoluteFill>
    <Photo k="ventana" blur={10} dim={0.35} />
    <Line text="¿a ti también te duelen?" top={240} a={0} size={86} />
    <CommentBubble text="¡A mí siempre al aterrizar! 😩" user="viajera_col" y={760} at={8} width={720} tilt={-2} />
    <CommentBubble text="Yo llevo chicle desde ya 😂" user="paisa_viajero" y={1010} at={16} width={720} tilt={2} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1320, textAlign: "center", fontFamily: marker, fontSize: 90, color: ZEN.lime, textShadow: shade }}>cuéntanos 👇</div>
    <Cred k={["ventana"]} />
  </AbsoluteFill>
);
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
    <div style={{ position: "absolute", top: 1225, left: 60, right: 60, textAlign: "center", fontFamily: elegant, fontWeight: 700, fontSize: 72, color: "#FFFFFF", lineHeight: 1.1 }}>Tu próximo vuelo empieza con una conversación</div>
  </AbsoluteFill>
);

const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", alignItems: "center", gap: 12, opacity: 0.72, pointerEvents: "none" }}>
    <div style={{ fontFamily: elegantUp, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: "#FFFFFF", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>ZEN TRAVEL MEDELLÍN</div>
    <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
      <Logo size={62} />
    </div>
  </div>
);

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-avion",
  rate: RATE,
  listOf: 5,
  giftStep: 9,
  music: "music/uplift.mp3",
  Badge: () => null,
  Num: ZenNum,
  cycle: ["zoom", "whip", "slide", "flash", "push", "iris", "whip", "zoom", "wipe", "flash"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(10,28,20,0.8)", base: "#07130D" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Aterriza, ZoomOido], ["mira"]) },
    { name: "Curiosidad", shots: [{ C: CiudadQ, w: 1 }] },
    { name: "Oídos", n: 1, shots: shotsOf(2, [OidosTitulo, Camara, Baja, Empuja, Duele], T2.length ? ["detrás", "cuando", "empuja", "y"] : [], [1, 3, 4]) },
    { name: "Solución", shots: shotsOf(3, [Tubito, Trompa, Abre, Chicle, Bebe], ["trompa", "se", "por", "bebés"], [1]) },
    { name: "Barriga", n: 2, shots: shotsOf(4, [Barriga, GasesInflan, Papas, Hinchado, SinGaseosa], ["allá", "igual", "por", "antes"], [3]) },
    { name: "Seguir", shots: [{ C: Siguenos, w: 1 }] },
    { name: "Sabor", n: 3, shots: shotsOf(6, [CasiNadie, Lengua, Volumen, ComidaPoco, Tomate], ["en", "el", "por", "y"], [1, 3]) },
    { name: "Aire seco", n: 4, shots: shotsOf(7, [MuySeco, Menos20, Agua], ["casi", "toma"], [1]) },
    { name: "Piernas", n: 5, shots: shotsOf(8, [PiernasTitulo, Lento, Tobillos, Camina], ["en", "mueve", "camina"], [1]) },
    { name: "Regalo", hold: 75, shots: [{ C: Lista, w: 1 }] },
    { name: "La ciudad", shots: shotsOf(10, [CiudadResp, PerfilCabina, PerfilBogota, BogotaFoto], ["cabina", "bogotá", "volar"], [2]) },
    { name: "Venta", shots: shotsOf(11, [ProximoVuelo, Persona], ["en"]) },
    { name: "Final", shots: [...shotsOf(12, [Redondas, Comenta], ["a"]), { C: Contacto, w: 3.4 }] },
  ],
});

// ---------- Sound on top of the music ----------
const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const S = Base.starts;
const D = Base.durations;
const SFX: { at: number; file: string; vol: number }[] = [
  { at: wordFrame(0, "mira"), file: "eday/zoom", vol: 0.5 },
  { at: wordFrame(2, "empuja"), file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(2, "duele"), file: "eday/alerta", vol: 0.35 },
  { at: wordFrame(3, "tragas"), file: "eday/burbuja", vol: 0.55 },
  { at: wordFrame(3, "masticas") + 12, file: "eday/tap", vol: 0.5 },
  { at: wordFrame(4, "papas") + 6, file: "eday/burbuja", vol: 0.5 },
  { at: S[6] + 4, file: "eday/sello", vol: 0.5 },
  { at: wordFrame(6, "volumen") - 4, file: "eday/llave", vol: 0.4 },
  { at: wordFrame(7, "agua"), file: "eday/burbuja", vol: 0.4 },
  { at: wordFrame(9, "despierto"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(9, "chicle"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(9, "agua"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(9, "tragar"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(10, "bogotá"), file: "eday/sello", vol: 0.45 },
  { at: S[12] + 2, file: "eday/riser", vol: 0.3 },
];
const CABIN = [
  { at: 0, len: D[0] + D[1], vol: 0.18 },
  { at: S[8], len: D[8], vol: 0.12 },
];

export const ZenAvion = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Watermark />
      {CABIN.map((x, k) => (
        <Sequence key={`c${k}`} from={x.at} durationInFrames={x.len} layout="none" name="Ambiente cabina">
          <Audio src={staticFile("sfx/colombia/ciudad.mp3")} volume={(f) => x.vol * interpolate(f, [0, 8, x.len - 10, x.len], [0, 1, 1, 0], clamp)} />
        </Sequence>
      ))}
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={90} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

// ---------- Frame 0: real plane photo + the ear cut-away ----------
export const MiniZenAvion: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={staticFile(src("aterrizaje"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.05) 60%, rgba(0,0,0,0.6) 100%)" }} />
    <div style={{ position: "absolute", left: 540, top: 1260, translate: "-50% -50%", width: 620, height: 620, borderRadius: 310, overflow: "hidden", border: "12px solid #FFFFFF", boxShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>
      <div style={{ position: "absolute", left: -DRUM_X * 1.3 + 310, top: -880 * 1.3 + 310, width: 1080, height: 1920, scale: "1.3", transformOrigin: "0 0" }}>
        <Ear bulge={1} press={1} open={0} flow={0} pain={1} labels={false} />
      </div>
    </div>
    <div style={{ position: "absolute", top: 230, left: 40, right: 40, textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 110, color: "#FFFFFF", textShadow: "0 8px 30px rgba(0,0,0,0.7)", lineHeight: 1 }}>¿Por qué duelen los oídos?</div>
    <div style={{ position: "absolute", top: 540, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 60, color: ZEN.lime, textShadow: shade }}>lo que le pasa a tu cuerpo al volar</div>
    <Watermark />
  </AbsoluteFill>
);
