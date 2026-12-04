// EdayCopy Digital · ¿Tinta o tóner? (2026-12-04). User request: "hazme otro con la diferencia entre tinta y toner".
// Ink is liquid (inkjet: a print head fires tiny drops); toner is a very fine powder (laser/copiers: it sticks to a
// drum, moves to the paper and the fuser melts it with heat). Ink suits photos and low volume but can dry in the head;
// toner does not dry and suits volume, speed and sharp text ("suele" cheaper per page in volume, no figures).
// They are not interchangeable. Real photos (Wikimedia Commons) + 2D animations + the 3D toy kit.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-tinta-toner.json";
import { orbit, Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, INK, outline, TECH, Text3D } from "./insumos";
import { Credit, FotoBg, Polaroid } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.15;
const RED = "#FF3B30";
const GREEN = "#22C55E";
const INKC = "#1E6FD9"; // ink side colour
const TONC = "#3A3F4E"; // toner side colour
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `eday-tinta/${n}.jpg`;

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

const CR: Record<string, string> = {
  cabezal: "André Karwath · CC BY-SA 2.5",
  "cartuchos-tinta": "DragonLord · CC BY-SA 3.0",
  botellas: "Fawaz.tairou · CC BY-SA 4.0",
  "impresora-tinta": "Smartway777 · CC BY-SA 3.0",
  "toner-polvo": "Adamantios · CC BY-SA 3.0",
  "toner-cartuchos": "Raimond Spekking · CC BY-SA 4.0",
  toshiba: "Gogerr · CC BY-SA 4.0",
  "laser-abierta": "Connor.delaney6 · CC BY-SA 3.0",
};
const credit = (...ns: string[]) => `${ns.map((n) => CR[n]).join(" · ")} · Wikimedia Commons`;

const Chip: React.FC<{ text: string; x: number; y: number; a: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ text, x, y, a, bg = "#FFFFFF", fg = INK, size = 48, rot = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: bg, borderRadius: 999, padding: "12px 30px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};
const Panel: React.FC<{ x: number; w: number; src: string; pos?: string; s0?: number; s1?: number }> = ({ x, w, src, pos, s0 = 1.15, s1 = 1.3 }) => (
  <div style={{ position: "absolute", left: x, top: 0, width: w, height: 1920, overflow: "hidden" }}>
    <FotoBg src={src} s0={s0} s1={s1} pos={pos} dim={0.25} />
  </div>
);
const Dust: React.FC<{ cx: number; cy: number; n?: number; spread?: number; color?: string; seed: string; a?: number }> = ({ cx, cy, n = 120, spread = 220, color = "#2A2E36", seed, a = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 20], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: n }, (_, k) => {
        const ang = random(`${seed}a${k}`) * Math.PI * 2;
        const r = Math.sqrt(random(`${seed}r${k}`)) * spread * p;
        const drift = Math.sin(f / 10 + k) * 6;
        return <circle key={k} cx={cx + Math.cos(ang) * r + drift} cy={cy + Math.sin(ang) * r * 0.8 + drift} r={2 + random(`${seed}s${k}`) * 4} fill={color} opacity={0.85 * p} />;
      })}
    </svg>
  );
};
const Drop: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = INKC }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -60 C 20 -30, 40 -5, 40 20 C 40 45, 22 62, 0 62 C -22 62, -40 45, -40 20 C -40 -5, -20 -30, 0 -60 Z" fill={color} />
);

// ---------- Scene 1 · Hook ----------
const M0 = ["pero"];
const Versus: React.FC = () => {
  const f = useCurrentFrame();
  const sl = interpolate(f, [0, 10], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: INK }}>
      <div style={{ translate: `${-sl * 540}px 0`, position: "absolute", inset: 0 }}>
        <Panel x={0} w={538} src={ph("botellas")} pos="50% 50%" />
      </div>
      <div style={{ translate: `${sl * 540}px 0`, position: "absolute", inset: 0 }}>
        <Panel x={542} w={538} src={ph("toner-cartuchos")} pos="50% 50%" s0={1.6} s1={1.8} />
      </div>
      <div style={{ position: "absolute", left: 0, width: 540, top: 1180, textAlign: "center", ...big(96, "#8FD3FF") }}>TINTA</div>
      <div style={{ position: "absolute", left: 540, width: 540, top: 1180, textAlign: "center", ...big(96) }}>TÓNER</div>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 170, height: 170, borderRadius: 85, background: CMYK.y, border: "10px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...big(80, INK), scale: String(pop(f, 8, 10)) }}>VS</div>
      <Text3D text="¿TINTA O TÓNER?" y={300} size={104} color="#FFFFFF" side={CMYK.m} at={2} enter="drop" />
      <Credit text={credit("botellas", "toner-cartuchos")} />
    </AbsoluteFill>
  );
};
const LiquidoPolvo: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(0, M0)[1];
  const aL = at(0, "líquida", t0) - 4;
  const aP = at(0, "polvo", t0) - 6;
  const fall = interpolate(f, [aL - 6, aL + 10], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const splash = interpolate(f, [aL + 10, aL + 26], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, height: 1920, background: "linear-gradient(180deg, #DDF0FF 0%, #A9D6FF 100%)" }} />
      <div style={{ position: "absolute", left: 540, top: 0, width: 540, height: 1920, background: "linear-gradient(180deg, #EFEFEF 0%, #C9CBD0 100%)" }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {splash < 1 ? <Drop x={270} y={500 + 520 * fall} s={1.4} /> : null}
        {splash > 0 ? (
          <g>
            <ellipse cx={270} cy={1090} rx={60 + 150 * splash} ry={18 + 34 * splash} fill={INKC} opacity={0.9} />
            {[-1, 1, -0.5, 0.5].map((d, k) => (
              <circle key={k} cx={270 + d * 140 * splash} cy={1080 - 160 * splash * (1 - splash) * 4 * (k < 2 ? 1 : 0.7)} r={14} fill={INKC} opacity={1 - splash * 0.6} />
            ))}
          </g>
        ) : null}
      </svg>
      <Dust cx={810} cy={960} spread={220} seed="hook" a={aP - 10} />
      <div style={{ position: "absolute", left: 0, width: 540, top: 1250, textAlign: "center", ...big(84, INKC), scale: String(pop(f, aL, 10)) }}>LÍQUIDA 💧</div>
      <div style={{ position: "absolute", left: 540, width: 540, top: 1250, textAlign: "center", ...big(84, TONC), scale: String(pop(f, aP, 10)) }}>POLVO</div>
      <Center top={290} style={big(70, INK)}>parecen lo mismo…</Center>
      <Center top={380} style={big(76, CMYK.m)}>¡pero no!</Center>
    </AbsoluteFill>
  );
};

// ---------- Scene 2 · Ink ----------
const M1 = ["la", "un", "y"];
const T1 = startsAt(1, M1);
const TintaFoto: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("botellas")} s0={1.3} s1={1.45} />
    <Text3D text="TINTA" y={280} size={170} color="#8FD3FF" side={INKC} at={0} enter="spin" />
    <Chip text="💧 es líquida" x={540} y={560} a={at(1, "líquida") - 4} bg={INKC} fg="#FFFFFF" size={54} />
    <Credit text={credit("botellas")} />
  </AbsoluteFill>
);
const Inyeccion: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("impresora-tinta")} s0={1.4} s1={1.55} />
    <Center top={290} style={big(74)}>impresoras de</Center>
    <Center top={380} style={big(96, "#8FD3FF")}>inyección</Center>
    <Credit text={credit("impresora-tinta")} />
  </AbsoluteFill>
);
// 2D: the print head sweeps across the sheet firing tiny drops that leave a line of text behind.
const Cabezal2D: React.FC = () => {
  const f = useCurrentFrame();
  const sweep = (f % 50) / 50;
  const row = Math.floor(f / 50);
  const hx = 200 + 680 * sweep;
  const rowY = (r: number) => 1060 + r * 70;
  return (
    <AbsoluteFill style={{ background: "#13233A" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 700, overflow: "hidden" }}>
        <FotoBg src={ph("cabezal")} s0={1.2} s1={1.35} />
      </div>
      <Chip text="el cabezal" x={540} y={640} a={0} bg={CMYK.y} size={46} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={150} y={980} width={780} height={420} rx={10} fill="#FFFFFF" />
        {Array.from({ length: row + 1 }, (_, r) => (
          <rect key={r} x={200} y={rowY(r) - 8} width={(r < row ? 1 : sweep) * 680 * (r % 2 ? 0.8 : 1)} height={16} rx={8} fill={INKC} opacity={r < 4 ? 1 : 0} />
        ))}
        <rect x={0} y={800} width={1080} height={20} fill="#8A94A6" />
        <g transform={`translate(${hx} 810)`}>
          <rect x={-70} y={-60} width={140} height={120} rx={14} fill="#2B3445" stroke="#8FD3FF" strokeWidth={5} />
          {[-40, -15, 10, 35].map((dx, k) => (
            <circle key={k} cx={dx} cy={90 + ((f * 9 + k * 13) % (rowY(Math.min(row, 3)) - 900))} r={6} fill={INKC} />
          ))}
        </g>
      </svg>
      <Center top={880} style={{ ...label(46), opacity: pop(f, at(1, "gotas", T1[2]) - 4, 8) }}>💧 gotas diminutas sobre el papel</Center>
      <Credit text={credit("cabezal")} />
    </AbsoluteFill>
  );
};
const SeSeca: React.FC = () => {
  const f = useCurrentFrame();
  const dry = interpolate(f, [8, 50], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #DDF0FF 0%, #A9D6FF 100%)" }}>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", width: 620, height: 800, background: "#FFFFFF", borderRadius: 14, boxShadow: "0 24px 60px rgba(0,0,0,0.3)", padding: 50 }}>
        {Array.from({ length: 9 }, (_, k) => (
          <div key={k} style={{ height: 26, width: `${90 - (k % 3) * 18}%`, marginBottom: 46, borderRadius: 13, background: INKC, filter: `blur(${(1 - dry) * 3}px)`, opacity: 0.6 + 0.4 * dry }} />
        ))}
      </div>
      <Center top={290} style={big(74, INK)}>y la tinta</Center>
      <Center top={380} style={big(84, INKC)}>se seca en la hoja ✅</Center>
    </AbsoluteFill>
  );
};

// ---------- Scene 3 · Toner ----------
const M2 = ["lo", "el", "y"];
const T2 = startsAt(2, M2);
const TonerFoto: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("toner-polvo")} s0={1.3} s1={1.45} />
    <Dust cx={540} cy={1120} spread={380} n={160} seed="tp" a={0} />
    <Text3D text="TÓNER" y={280} size={170} color="#FFFFFF" side={TONC} at={0} enter="spin" />
    <Chip text="un polvo finísimo" x={540} y={560} a={at(2, "polvo") - 4} bg={TONC} fg="#FFFFFF" size={54} />
    <Credit text={credit("toner-polvo")} />
  </AbsoluteFill>
);
const Laser: React.FC = () => {
  const t0 = T2[1];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("toshiba")} s0={1.25} s1={1.4} dim={0.15} />
      <Chip text="🖨️ fotocopiadoras" x={540} y={330} a={at(2, "fotocopiadoras", t0) - 4} bg="#FFFFFF" size={60} rot={-2} />
      <Chip text="⚡ impresoras láser" x={540} y={470} a={at(2, "impresoras", t0) - 4} bg={CMYK.y} size={60} rot={2} />
      <Credit text={credit("toshiba")} />
    </AbsoluteFill>
  );
};
// 2D: a drum turns, toner powder sticks where the letters are, and the image moves onto the sheet.
const Tambor2D: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[2];
  const aPapel = at(2, "papel", t0) - 6;
  const paperX = interpolate(f, [aPapel - 10, aPapel + 30], [-700, 540], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const letters = "ABC";
  return (
    <AbsoluteFill style={{ background: "#1B1F27" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={900} r={260} fill="#2F7D3A" stroke="#7BD88F" strokeWidth={8} />
        {Array.from({ length: 12 }, (_, k) => {
          const a = (k / 12) * Math.PI * 2 + f * 0.05;
          return <line key={k} x1={540 + Math.cos(a) * 200} y1={900 + Math.sin(a) * 200} x2={540 + Math.cos(a) * 250} y2={900 + Math.sin(a) * 250} stroke="#7BD88F" strokeWidth={3} opacity={0.5} />;
        })}
        <text x={540} y={960} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={170} fill="#1B1B1F" opacity={pop(f, 8, 12)} letterSpacing={10}>{letters}</text>
      </svg>
      <Dust cx={540} cy={900} spread={140} n={90} seed="drum" a={0} />
      <div style={{ position: "absolute", left: paperX, top: 1250, translate: "-50% 0", width: 620, height: 260, background: "#FFFFFF", borderRadius: 10, boxShadow: "0 18px 40px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 150, color: "#2A2E36", letterSpacing: 10, filter: "blur(1.2px)" }}>{letters}</div>
      <Chip text="el tambor" x={540} y={560} a={at(2, "tambor", t0) - 4} bg="#7BD88F" size={50} />
      <Center top={290} style={big(70)}>el polvo se pega</Center>
      <Center top={380} style={big(70, "#7BD88F")}>y pasa al papel</Center>
    </AbsoluteFill>
  );
};
const Fusor: React.FC = () => {
  const f = useCurrentFrame();
  const px = interpolate(f, [0, 60], [-200, 1280], clamp);
  const heat = 0.5 + 0.5 * Math.sin(f / 3);
  const fused = px > 540;
  return (
    <AbsoluteFill style={{ background: "#1B1F27" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={820} r={150} fill="#4A4F5A" stroke={`rgba(255,120,40,${0.5 + heat * 0.5})`} strokeWidth={22} />
        <circle cx={540} cy={1140} r={140} fill="#2A2E36" />
        <rect x={px - 300} y={968} width={600} height={24} fill="#FFFFFF" />
        <text x={px} y={962} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={60} fill={fused ? "#111" : "#555"} letterSpacing={8} opacity={fused ? 1 : 0.7}>ABC</text>
      </svg>
      <div style={{ position: "absolute", left: 540, top: 790, translate: "-50% 0", fontSize: 80 }}>🔥</div>
      <Center top={290} style={big(76)}>el fusor lo derrite</Center>
      <Center top={380} style={big(76, "#FF9A3C")}>con calor 🔥</Center>
      <Chip text="✅ y queda fijo" x={540} y={1400} a={at(2, "fijo", T2[3]) - 6} bg={GREEN} fg="#FFFFFF" size={54} />
    </AbsoluteFill>
  );
};

// ---------- Scene 4 · What ink is for ----------
const M3 = ["pero"];
const ParaFotos: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #DDF0FF 0%, #A9D6FF 100%)" }}>
    <Polaroid src={ph("botellas")} x={330} y={920} w={420} h={340} rot={-6} at={2} caption="fotos 📸" seed="f1" />
    <Polaroid src={ph("impresora-tinta")} x={760} y={1000} w={400} h={320} rot={5} at={8} caption="imprimir poco" seed="f2" />
    <Center top={290} style={big(76, INK)}>la tinta va bien</Center>
    <Center top={380} style={big(74, INKC)}>para fotos y poco volumen</Center>
    <Credit text={credit("botellas", "impresora-tinta")} />
  </AbsoluteFill>
);
const SeSecaCabezal: React.FC = () => {
  const f = useCurrentFrame();
  const days = Math.min(30, Math.floor(f / 2));
  const clog = interpolate(f, [10, 60], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <FotoBg src={ph("cabezal")} s0={1.5} s1={1.7} dim={0.3} />
      <AbsoluteFill style={{ background: `rgba(120,60,0,${0.25 * clog})` }} />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 300, height: 300, borderRadius: 30, background: "#FFFFFF", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", overflow: "hidden", textAlign: "center" }}>
        <div style={{ background: RED, padding: 14, ...label(40) }}>sin usar</div>
        <div style={{ ...big(130, INK), marginTop: 20 }}>{days}</div>
        <div style={label(34, INK)}>días</div>
      </div>
      <Center top={290} style={big(70)}>si no la usas seguido…</Center>
      <Chip text="😬 se puede secar en el cabezal" x={540} y={1150} a={at(3, "secar", startsAt(3, M3)[1]) - 4} bg={RED} fg="#FFFFFF" size={46} />
      <Credit text={credit("cabezal")} />
    </AbsoluteFill>
  );
};

// ---------- Scene 5 · What toner is for ----------
const M4 = ["es", "por"];
const T4 = startsAt(4, M4);
const NoSeca: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("toner-cartuchos")} s0={1.6} s1={1.75} />
    <Center top={290} style={big(80)}>el tóner</Center>
    <Center top={390} style={big(100, GREEN)}>no se seca ✅</Center>
    <Credit text={credit("toner-cartuchos")} />
  </AbsoluteFill>
);
const Rapido: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[1];
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.5 + f * 0.012, 4.6, 2.0, [0, 0.8, 0])} look={[0, 0.8, 0]}>
        <Copier3D position={[0, 0, 0]} paper={(f % 12) / 12} />
      </World>
      <Chip text="📄📄📄 mucho" x={300} y={330} a={at(4, "mucho", t0) - 4} bg="#FFFFFF" size={54} rot={-3} />
      <Chip text="⚡ rápido" x={780} y={330} a={at(4, "rápido", t0) - 4} bg={CMYK.y} size={54} rot={3} />
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% 0", scale: String(pop(f, at(4, "textos", t0) - 4, 10)), background: "#FFFFFF", borderRadius: 18, padding: "18px 34px", boxShadow: "0 12px 30px rgba(0,0,0,0.3)", textAlign: "center" }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: "#111" }}>Textos nítidos</div>
        <div style={label(30, "#5B6475")}>🔍 bordes limpios</div>
      </div>
    </AbsoluteFill>
  );
};
const Economico: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[2];
  const n = Math.min(14, Math.floor(f / 4));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F3F4F6 0%, #D1D5DB 100%)" }}>
      {Array.from({ length: n }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 540 + Math.sin(k * 1.7) * 18, top: 1300 - k * 30, translate: "-50% 0", width: 440, height: 40, background: "#FFFFFF", border: "2px solid #CBD5E1", borderRadius: 6, rotate: `${Math.sin(k * 2.3) * 3}deg`, boxShadow: "0 4px 8px rgba(0,0,0,0.12)" }} />
      ))}
      <Center top={290} style={big(72, INK)}>cuando imprimes</Center>
      <Center top={380} style={big(80, CMYK.m)}>en volumen…</Center>
      <Chip text="💰 suele salir más económico por hoja" x={540} y={1450} a={at(4, "suele", t0) - 4} bg={GREEN} fg="#FFFFFF" size={42} />
    </AbsoluteFill>
  );
};

// ---------- Scene 6 · Not interchangeable ----------
const M5 = ["una", "compra"];
const T5 = startsAt(5, M5);
const Ojo: React.FC = () => (
  <AbsoluteFill style={{ background: RED }}>
    <Text3D text="¡OJO!" y={600} size={260} color="#FFFFFF" side="#8A0F0A" at={0} enter="drop" />
    <Center top={1000} style={big(84)}>no se pueden</Center>
    <Center top={1100} style={big(84, CMYK.y)}>cambiar 🚫</Center>
  </AbsoluteFill>
);
const NoMezcla: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T5[1];
  const a2 = at(5, "ni", t0) - 4;
  const try1 = interpolate(f, [0, 16, 22, 30], [0, 1, 0.85, 0.6], clamp);
  const try2 = interpolate(f, [a2, a2 + 16, a2 + 22, a2 + 30], [0, 1, 0.85, 0.6], clamp);
  return (
    <AbsoluteFill style={{ background: "#1B1F27" }}>
      <div style={{ position: "absolute", left: 0, top: 560, width: 1080, height: 440 }}>
        <Img src={staticFile(ph("impresora-tinta"))} style={{ position: "absolute", left: 600, top: 40, width: 420, height: 320, objectFit: "cover", borderRadius: 20 }} />
        <Img src={staticFile(ph("toner-cartuchos"))} style={{ position: "absolute", left: 60 + 380 * try1, top: 80, width: 240, height: 240, objectFit: "cover", borderRadius: 20, border: "6px solid #FFFFFF" }} />
        <div style={{ position: "absolute", left: 790, top: 200, translate: "-50% -50%", fontSize: 160, opacity: f > 16 ? 1 : 0 }}>🚫</div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 1040, width: 1080, height: 440, opacity: f >= a2 ? 1 : 0.25 }}>
        <Img src={staticFile(ph("toshiba"))} style={{ position: "absolute", left: 600, top: 20, width: 420, height: 360, objectFit: "cover", borderRadius: 20 }} />
        <Img src={staticFile(ph("cartuchos-tinta"))} style={{ position: "absolute", left: 60 + 380 * try2, top: 80, width: 240, height: 240, objectFit: "cover", borderRadius: 20, border: "6px solid #FFFFFF" }} />
        <div style={{ position: "absolute", left: 790, top: 200, translate: "-50% -50%", fontSize: 160, opacity: f > a2 + 16 ? 1 : 0 }}>🚫</div>
      </div>
      <Center top={290} style={big(66)}>la de tinta no usa tóner…</Center>
      <Center top={380} style={{ ...big(70, CMYK.y), opacity: f >= a2 ? 1 : 0 }}>¡ni al revés!</Center>
      <Credit text={credit("impresora-tinta", "toner-cartuchos", "toshiba", "cartuchos-tinta")} />
    </AbsoluteFill>
  );
};
const Codigo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("cartuchos-tinta")} s0={1.4} s1={1.55} dim={0.35} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", scale: String(pop(f, 4, 10)), background: "#FFFFFF", borderRadius: 24, padding: "30px 50px", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", textAlign: "center" }}>
        <div style={label(40, "#5B6475")}>CÓDIGO DE TU MODELO</div>
        <div style={{ fontFamily: "monospace", fontWeight: 800, fontSize: 90, color: INK, marginTop: 8 }}>✓ exacto</div>
      </div>
      <div style={{ position: "absolute", left: 760, top: 1020, fontSize: 150, rotate: "-20deg", scale: String(pop(f, 12, 10)) }}>🔍</div>
      <Center top={290} style={big(74)}>compra siempre</Center>
      <Center top={380} style={big(80, CMYK.y)}>el de tu modelo</Center>
      <Credit text={credit("cartuchos-tinta")} />
    </AbsoluteFill>
  );
};

// ---------- Scene 7 · Close ----------
const M6 = ["te", "escríbenos"];
const T6 = startsAt(6, M6);
const Tenemos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Panel x={0} w={538} src={ph("botellas")} />
      <Panel x={542} w={538} src={ph("toner-cartuchos")} s0={1.6} s1={1.75} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <EdayLogo width={420} />
      </div>
      <Chip text="💧 tintas" x={270} y={1100} a={at(6, "tintas") - 4} bg={INKC} fg="#FFFFFF" size={60} />
      <Chip text="🖨️ tóner" x={810} y={1100} a={at(6, "tóner") - 4} bg="#FFFFFF" size={60} />
      <Credit text={credit("botellas", "toner-cartuchos")} />
    </AbsoluteFill>
  );
};
const Escoger: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.4 + f * 0.012, 5.0, 2.2, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0.5, 0, 0]} />
        <Toy position={[-1.1, 0, 0.5]} rotY={0.6} {...TECH} anim="point" />
      </World>
      <Center top={280} style={big(72, INK)}>te ayudamos a escoger</Center>
      <Center top={370} style={big(74, CMYK.m)}>el equipo que necesitas</Center>
    </AbsoluteFill>
  );
};
const Whats: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 320, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <EdayLogo width={500} />
      </div>
      <Center top={850} style={big(70)}>¿tinta o tóner?</Center>
      <Center top={940} style={big(66, CMYK.y)}>te asesoramos 💪</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1070, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, scale: String(pop(f, 8, 10)) }}>
        <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 54, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={label(40)}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
      </div>
    </AbsoluteFill>
  );
};

const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-tinta-toner",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  music: "music/warm.wav",
  Badge: () => null,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", left: 36, top: 100, pointerEvents: "none", opacity: 0.92 }}>
        <EdayLogo width={130} />
      </div>
    ),
    highlight: CMYK.y,
    captionBox: "rgba(20,20,28,0.82)",
    base: INK,
  },
  cycle: ["cut", "whip", "zoom", "flash", "slide", "push", "whip"],
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Versus, LiquidoPolvo], M0) },
    { name: "Tinta", shots: shotsOf(1, [TintaFoto, Inyeccion, Cabezal2D, SeSeca], M1) },
    { name: "Tóner", shots: shotsOf(2, [TonerFoto, Laser, Tambor2D, Fusor], M2) },
    { name: "Para qué tinta", shots: shotsOf(3, [ParaFotos, SeSecaCabezal], M3) },
    { name: "Para qué tóner", shots: shotsOf(4, [NoSeca, Rapido, Economico], M4) },
    { name: "Ojo", shots: shotsOf(5, [Ojo, NoMezcla, Codigo], M5, [0]) },
    {
      name: "Cierre",
      shots: [
        { C: Tenemos, w: T6[1] / RATE },
        { C: Escoger, w: (T6[2] - T6[1]) / RATE },
        { C: Whats, w: CLOSE_S - T6[2] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "zoom", vol: 0.5 },
  { at: 10, file: "golpe", vol: 0.55 },
  { at: wordFrame(0, "líquida"), file: "burbuja", vol: 0.5 },
  { at: wordFrame(0, "polvo"), file: "polvo", vol: 0.5 },
  { at: Base.starts[1] + 2, file: "burbuja", vol: 0.45 },
  { at: wordFrame(1, "cabezal"), file: "teclas", vol: 0.35, dur: 70 },
  { at: wordFrame(1, "seca"), file: "tap", vol: 0.5 },
  { at: Base.starts[2] + 2, file: "polvo", vol: 0.5 },
  { at: wordFrame(2, "fotocopiadoras"), file: "tap", vol: 0.5 },
  { at: wordFrame(2, "tambor"), file: "escaner", vol: 0.35, dur: 60 },
  { at: wordFrame(2, "fusor"), file: "chisporroteo", vol: 0.35, dur: 50 },
  { at: wordFrame(2, "fijo"), file: "sello", vol: 0.5 },
  { at: Base.starts[3] + 2, file: "camara", vol: 0.45 },
  { at: wordFrame(3, "secar"), file: "alerta", vol: 0.45 },
  { at: Base.starts[4] + 2, file: "golpe", vol: 0.45 },
  { at: wordFrame(4, "rápido"), file: "zoom", vol: 0.4 },
  { at: wordFrame(4, "suele"), file: "monedas", vol: 0.45 },
  { at: Base.starts[5] + 2, file: "alerta", vol: 0.55 },
  { at: wordFrame(5, "una") + 16, file: "golpe", vol: 0.45 },
  { at: wordFrame(5, "ni") + 12, file: "golpe", vol: 0.45 },
  { at: wordFrame(5, "exacto"), file: "sello", vol: 0.5 },
  { at: Base.starts[6] + 2, file: "burbuja", vol: 0.5 },
  { at: wordFrame(6, "escríbenos") + 2, file: "teclas", vol: 0.4 },
  { at: wordFrame(6, "whatsapp") + 4, file: "whatsapp", vol: 0.6 },
];

export const EdayTintaToner = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

export const MiniEdayTintaToner: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 538, height: 1920, overflow: "hidden" }}>
      <Img src={staticFile(ph("botellas"))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", left: 542, top: 0, width: 538, height: 1920, overflow: "hidden" }}>
      <Img src={staticFile(ph("toner-cartuchos"))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: "1.6" }} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.85) 0%, rgba(20,20,28,0.1) 45%, rgba(20,20,28,0.75) 100%)" }} />
    <Center top={230} style={{ ...big(150), whiteSpace: "nowrap" }}>¿TINTA</Center>
    <Center top={400} style={{ ...big(150, CMYK.y), whiteSpace: "nowrap" }}>O TÓNER?</Center>
    <div style={{ position: "absolute", left: 0, width: 540, top: 1080, textAlign: "center", ...big(76, "#8FD3FF") }}>💧 líquida</div>
    <div style={{ position: "absolute", left: 540, width: 540, top: 1080, textAlign: "center", ...big(76) }}>polvo</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={320} />
    </div>
  </AbsoluteFill>
);
