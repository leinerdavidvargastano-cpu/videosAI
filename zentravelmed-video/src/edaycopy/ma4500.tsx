// EdayCopy Digital · Kyocera ECOSYS MA4500 (2026-12-16). El usuario pidió entrar directo:
// "te presento la Kyocera MA4500 y sus características". Fotos oficiales de Kyocera (página y ficha técnica)
// en public/maquinas/ma4500, fuera del repo. Cada función se MUESTRA: hojas que salen a ritmo real,
// hoja que se voltea (doble cara), fajo que entra al alimentador, botón de copia de cédula en el panel real,
// toques en la pantalla, bandejas que se suman. Paleta grafito + rojo (distinta del video de Ricoh).
// Sin mascota que hable: el colibrí del logo vuela y se posa en su sitio al final.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-ma4500.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { INK, outline } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const GRAF = "#1C1F26";
const RED = "#E3262B";
const YEL = "#FFB020";
const TEAL = "#13B5EA";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pic = (f: string) => staticFile(`maquinas/ma4500/${f}`);
const pop = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: back });
const fade = (f: number, at: number, d = 8) => interpolate(f, [at, at + d], [0, 1], clamp);
const INSTAGRAM = "@edaycopy";
const DARK = `radial-gradient(circle at 50% 40%, #3A3F4B 0%, ${GRAF} 60%, #0B0C10 100%)`;
const LIGHT = "radial-gradient(circle at 50% 55%, #FFFFFF 0%, #ECEDEF 70%, #D5D8DD 100%)";

// ---------- Shot lengths from the voice ----------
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
const shotsOf = (i: number, cs: React.FC[], marks: string[], cutIn: number[] = []): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k], ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const wordIn = (i: number, word: string, from?: string, nth = 0) => {
  const ws = WORDS[i];
  const t0 = from ? ws.find((x) => bare(x.w) === from.toLowerCase())?.start ?? 0 : 0;
  const hits = ws.filter((x) => x.start >= t0 && bare(x.w) === word.toLowerCase());
  const w = hits[Math.min(nth, hits.length - 1)];
  return Math.max(0, Math.round((((w?.start ?? 0) - t0) / RATE) * 30));
};

// ---------- Building blocks ----------
// Close-up photo (transparent PNG, 1928×1476): point (px, py) of the photo sits at (cx, cy), scale s0 → s1.
const CERCA = { w: 1928, h: 1476 };
const Zoom: React.FC<{ px: number; py: number; s: [number, number]; cx?: number; cy?: number; dur?: number }> = ({ px, py, s, cx = 540, cy = 1000, dur = 90 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur], s, { ...clamp, easing: Easing.out(Easing.cubic) });
  return <Img src={pic("cerca.png")} style={{ position: "absolute", left: cx - px * k, top: cy - py * k, width: CERCA.w * k, height: CERCA.h * k, filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.5))" }} />;
};
// Studio photo on light gray (#F2F2F2) blended onto a light scene.
const Product: React.FC<{ src: string; x?: number; y?: number; w?: number; h?: number; enter?: number; push?: [number, number] }> = ({ src, x = 540, y = 1050, w = 800, h = 1000, enter = 0, push = [1, 1.06] }) => {
  const f = useCurrentFrame();
  const e = pop(f, enter, 12);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, scale: String(interpolate(f, [0, 150], push, clamp) * (0.6 + 0.4 * e)), opacity: e }}>
      <Img src={pic(src)} style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "multiply", filter: "brightness(1.06) contrast(1.05)" }} />
    </div>
  );
};
const Callout: React.FC<{ text: string; x: number; y: number; tx: number; ty: number; at: number; color?: string; dark?: boolean }> = ({ text, x, y, tx, ty, at, color = YEL, dark }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 9);
  const line = interpolate(f, [at, at + 8], [0, 1], clamp);
  const r = 30 + Math.sin(f / 5) * 6;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={tx} cy={ty} r={r * p} fill="none" stroke={color} strokeWidth={8} />
        <circle cx={tx} cy={ty} r={10 * p} fill={color} />
        <line x1={tx} y1={ty} x2={tx + (x - tx) * line} y2={ty + (y - ty) * line} stroke={color} strokeWidth={8} />
      </svg>
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p), background: color, ...label(56, dark ? "#FFFFFF" : INK), padding: "12px 28px", borderRadius: 18, border: `5px solid ${INK}`, whiteSpace: "nowrap", boxShadow: `0 10px 0 ${INK}` }}>{text}</div>
    </>
  );
};
const TextPage: React.FC<{ w?: number; n?: string; style?: React.CSSProperties }> = ({ w = 300, n, style }) => (
  <div style={{ position: "relative", width: w, height: w * 1.3, background: "#FFFFFF", border: `4px solid ${INK}`, borderRadius: 6, padding: w * 0.09, boxShadow: "0 10px 20px rgba(0,0,0,0.25)", ...style }}>
    <div style={{ width: "55%", height: w * 0.06, background: GRAF, borderRadius: 3 }} />
    {[0.95, 0.85, 0.9, 0.7, 0.92, 0.8, 0.6].map((x, k) => (
      <div key={k} style={{ width: `${x * 100}%`, height: w * 0.035, background: "#AEB4BE", borderRadius: 3, marginTop: w * 0.06 }} />
    ))}
    {n ? <div style={{ position: "absolute", right: w * 0.08, bottom: w * 0.06, ...label(w * 0.28, RED) }}>{n}</div> : null}
  </div>
);
const Icon: React.FC<{ e: string; t: string; c: string; size?: number }> = ({ e, t, c, size = 1 }) => (
  <div style={{ background: c, border: `6px solid ${INK}`, borderRadius: 30 * size, padding: `${18 * size}px ${30 * size}px`, boxShadow: `0 ${10 * size}px 0 ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 * size, minWidth: 250 * size }}>
    <span style={{ fontSize: 96 * size }}>{e}</span>
    <span style={label(46 * size)}>{t}</span>
  </div>
);
const Counter: React.FC<{ from?: number; to: number; at: number; dur?: number; size?: number; color?: string; fmt?: (n: number) => string }> = ({ from = 0, to, at, dur = 22, size = 230, color = "#FFFFFF", fmt = (n) => String(n) }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + dur], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const kick = interpolate(f, [at + dur, at + dur + 4, at + dur + 10], [1, 1.12, 1], clamp);
  return <div style={{ ...big(size, color), scale: String(kick), textAlign: "center" }}>{fmt(v)}</div>;
};
const miles = (n: number) => n.toLocaleString("es-CO");

// ---------- 0. Presentation (straight in) ----------
const TePresento: React.FC = () => {
  const f = useCurrentFrame();
  const car = wordIn(0, "características");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Zoom px={964} py={700} s={[0.6, 0.5]} cy={1110} dur={150} />
      <div style={{ position: "absolute", left: 540, top: 250, translate: "-50% -50%", ...label(52, "#FFFFFF"), letterSpacing: 10, whiteSpace: "nowrap", opacity: fade(f, 0, 6) }}>TE PRESENTO LA</div>
      <Center top={320} style={{ ...big(120), scale: String(pop(f, wordIn(0, "kyocera") - 2, 10)) }}>Kyocera</Center>
      <div style={{ position: "absolute", left: 540, top: 530, translate: "-50% -50%", scale: String(pop(f, wordIn(0, "ma4500") - 2, 10)), background: RED, border: `6px solid ${INK}`, borderRadius: 22, padding: "10px 36px", boxShadow: `0 10px 0 ${INK}`, whiteSpace: "nowrap", ...label(84) }}>ECOSYS MA4500</div>
      <div style={{ position: "absolute", left: 540, top: 690, translate: "-50% -50%", whiteSpace: "nowrap", scale: String(pop(f, car - 2, 10)), background: "#FFFFFF", borderRadius: 20, padding: "12px 34px", ...label(58, GRAF) }}>y sus características</div>
    </AbsoluteFill>
  );
};
const TRES = [
  { e: "🖨️", t: "imprime", c: RED, w: "imprime" },
  { e: "📑", t: "copia", c: "#3A4256", w: "copia" },
  { e: "📂", t: "escanea", c: TEAL, w: "escanea" },
];
const QueEs: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Product src="angulo.png" x={540} y={860} w={520} h={600} />
      <Center top={170} style={big(86, GRAF)}>multifuncional láser</Center>
      <div style={{ position: "absolute", left: 540, top: 340, translate: "-50% -50%", display: "flex", gap: 0, scale: String(pop(f, wordIn(0, "blanco", "es") - 2, 10)), border: `6px solid ${INK}`, borderRadius: 18, overflow: "hidden" }}>
        <div style={{ background: "#FFFFFF", ...label(54, INK), padding: "10px 26px" }}>blanco</div>
        <div style={{ background: INK, ...label(54), padding: "10px 26px" }}>y negro</div>
      </div>
      {TRES.map((x, k) => (
        <div key={x.t} style={{ position: "absolute", left: 190 + k * 350, top: 1300, translate: "-50% -50%", scale: String(pop(f, wordIn(0, x.w, "es") - 2, 9)) }}>
          <Icon e={x.e} t={x.t} c={x.c} size={0.78} />
        </div>
      ))}
    </AbsoluteFill>
  );
};
// Promise of the mid-video reward: the button for ID cards.
const Promesa: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f / 2) * 6 * fade(f, 10);
  const ced = wordIn(0, "cédulas", "mitad");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={220} style={big(86)}>en la mitad</Center>
      <Center top={320} style={big(86, YEL)}>te muestro un botón</Center>
      <div style={{ position: "absolute", left: 540, top: 800, translate: "-50% -50%", width: 420, height: 420, borderRadius: "50%", background: `radial-gradient(circle at 40% 35%, #FF6A6A 0%, ${RED} 55%, #8E0F12 100%)`, border: `14px solid ${INK}`, boxShadow: `0 30px 0 ${INK}`, scale: String(pop(f, 0, 12)), rotate: `${shake}deg`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ ...big(200), opacity: 1 - fade(f, ced - 4) }}>?</span>
      </div>
      <div style={{ position: "absolute", left: 540, top: 1170, translate: "-50% -50%", scale: String(pop(f, ced - 2, 10)), background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 22, padding: "14px 40px", ...label(62, GRAF), boxShadow: `0 10px 0 ${INK}` }}>🪪 para las cédulas</div>
      <Center top={1270} style={{ ...label(48, "#C9CED8"), opacity: fade(f, wordIn(0, "ahorrar", "mitad") - 2) }}>⏱ y te ahorra tiempo</Center>
    </AbsoluteFill>
  );
};

// ---------- 1. Tour of the parts (all on the official close-up) ----------
const PorPartes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Zoom px={964} py={700} s={[0.5, 0.55]} cy={1050} />
      <div style={{ position: "absolute", left: 0, right: 0, top: interpolate(f, [0, 22], [600, 1500], clamp), height: 10, background: RED, boxShadow: `0 0 40px 14px ${RED}`, opacity: 0.8 }} />
      <Center top={200} style={big(110)}>por partes</Center>
    </AbsoluteFill>
  );
};
const Parte: React.FC<{ px: number; py: number; s: number; title: string; text: string; ty?: number }> = ({ px, py, s, title, text, ty = 1000 }) => (
  <AbsoluteFill style={{ background: DARK }}>
    <Zoom px={px} py={py} s={[s * 0.85, s]} cy={1000} dur={40} />
    <Center top={180} style={big(100)}>{title}</Center>
    <Callout text={text} x={540} y={1320} tx={540} ty={ty} at={4} />
  </AbsoluteFill>
);
const Alimentador: React.FC = () => <Parte px={1100} py={250} s={0.95} title="arriba" text="alimentador automático" />;
const Pantalla: React.FC = () => <Parte px={985} py={640} s={1.05} title="al frente" text="pantalla táctil" />;
const PuertoUSB: React.FC = () => <Parte px={1495} py={880} s={1.6} title="al lado" text="puerto USB" />;
const Bandeja: React.FC = () => (
  <AbsoluteFill style={{ background: LIGHT }}>
    <Product src="frente.png" x={540} y={820} w={700} h={860} push={[1.05, 1.12]} />
    <Center top={160} style={big(100, GRAF)}>abajo</Center>
    <Callout text="bandeja de papel" x={540} y={1330} tx={540} ty={1150} at={4} dark color={RED} />
  </AbsoluteFill>
);

// ---------- 2. Speed and two-sided ----------
// Sheets come out at the real rate: 47 per minute = one every ~38 frames.
const Velocidad: React.FC = () => {
  const f = useCurrentFrame();
  const n47 = wordIn(2, "47");
  const casi = wordIn(2, "casi");
  const every = 1800 / 47;
  const out = Math.max(0, f - casi);
  const sheets = Math.floor(out / every) + (f >= casi ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={160} style={big(80)}>hasta</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 260 }}><Counter to={47} at={n47} dur={20} size={300} color={YEL} /></div>
      <Center top={590} style={{ ...label(54, "#FFFFFF"), opacity: fade(f, wordIn(2, "páginas") - 2) }}>páginas por minuto · tamaño carta</Center>
      {/* stopwatch */}
      <div style={{ position: "absolute", left: 540, top: 920, translate: "-50% -50%", width: 260, height: 260, borderRadius: "50%", background: "#FFFFFF", border: `10px solid ${INK}`, opacity: fade(f, casi - 4) }}>
        <div style={{ position: "absolute", left: 125, top: 20, width: 10, height: 110, background: RED, transformOrigin: "50% 100%", rotate: `${(out / 30) * 6}deg`, borderRadius: 5 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 160, textAlign: "center", ...label(42, INK) }}>{(out / 30).toFixed(1)} s</div>
      </div>
      {Array.from({ length: Math.min(sheets, 8) }, (_, j) => {
        const t = interpolate(f - casi - j * every, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div key={j} style={{ position: "absolute", left: 540 + (j % 2 ? 1 : -1) * (40 + j * 6), top: 1080 + t * 220 - j * 14, translate: "-50% -50%", rotate: `${(j % 2 ? 4 : -4) * t}deg`, scale: String(0.4 + 0.2 * t) }}>
            <TextPage w={300} />
          </div>
        );
      })}
      <Center top={680} style={{ ...big(66, YEL), opacity: fade(f, casi) }}>≈ 1 hoja por segundo</Center>
    </AbsoluteFill>
  );
};
const DobleCara: React.FC = () => {
  const f = useCurrentFrame();
  const flip = interpolate(f, [wordIn(2, "dos", "y") - 6, wordIn(2, "dos", "y") + 16], [0, 180], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Center top={180} style={big(96, GRAF)}>doble cara</Center>
      <Center top={290} style={{ ...big(76, RED), opacity: fade(f, wordIn(2, "sola", "y") - 2) }}>automática</Center>
      <div style={{ position: "absolute", left: 540, top: 940, translate: "-50% -50%" }}>
        <div style={{ transform: `scaleX(${Math.abs(Math.cos((flip * Math.PI) / 180))})` }}><TextPage w={440} n={flip > 90 ? "2" : "1"} /></div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 1370, translate: "-50% -50%", scale: String(pop(f, wordIn(2, "voltear", "y") - 2, 10)), background: GRAF, borderRadius: 18, padding: "12px 34px", whiteSpace: "nowrap", ...label(54) }}>🚫✋ sin voltear el papel</div>
    </AbsoluteFill>
  );
};

// ---------- 3. Scanning ----------
const FajoEntra: React.FC = () => {
  const f = useCurrentFrame();
  const pasa = wordIn(3, "pasa");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Zoom px={1150} py={300} s={[0.9, 0.95]} cy={1150} />
      {Array.from({ length: 6 }, (_, k) => {
        const drop = interpolate(f, [wordIn(3, "fajo") - 6 + k * 2, wordIn(3, "arriba") + k * 2], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const feed = interpolate(f, [pasa + k * 9, pasa + k * 9 + 10], [0, 1], clamp);
        return (
          <div key={k} style={{ position: "absolute", left: 690 - feed * 380, top: 330 + drop * 520 - k * 10 + feed * 200, translate: "-50% -50%", rotate: `${-14 + drop * 10}deg`, opacity: 1 - feed, scale: String(0.7 - feed * 0.2) }}>
            <TextPage w={330} />
          </div>
        );
      })}
      <Center top={140} style={big(86)}>hasta 75 hojas</Center>
      <Center top={250} style={{ ...big(72, YEL), opacity: fade(f, wordIn(3, "dos") - 4) }}>¡y por las dos caras!</Center>
    </AbsoluteFill>
  );
};
const Escanea62: React.FC = () => {
  const f = useCurrentFrame();
  const col = wordIn(3, "color", "escanea");
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F4F5F7 0%, #FFFFFF 100%)" }}>
      <Center top={180} style={big(90, GRAF)}>escanea hasta</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}><Counter to={62} at={wordIn(3, "62", "escanea")} size={300} color={RED} /></div>
      <Center top={620} style={label(54, GRAF)}>páginas por minuto</Center>
      <div style={{ position: "absolute", left: 300, top: 1040, translate: "-50% -50%", rotate: "-4deg", scale: String(pop(f, wordIn(3, "blanco", "escanea") - 2, 10)), filter: "grayscale(1)" }}><TextPage w={360} /></div>
      <div style={{ position: "absolute", left: 780, top: 1040, translate: "-50% -50%", rotate: "4deg", scale: String(pop(f, col - 2, 10)) }}>
        <div style={{ width: 360, height: 468, background: "#FFFFFF", border: `4px solid ${INK}`, borderRadius: 6, padding: 28, boxShadow: "0 10px 20px rgba(0,0,0,0.25)" }}>
          <div style={{ height: 180, borderRadius: 6, background: "linear-gradient(160deg, #FF9A3C 0%, #E5412D 35%, #1B6FD1 70%, #0B2E5C 100%)" }} />
          {[0.9, 0.7, 0.85].map((x, k) => <div key={k} style={{ width: `${x * 100}%`, height: 14, background: "#AEB4BE", borderRadius: 3, marginTop: 24 }} />)}
        </div>
      </div>
      <div style={{ position: "absolute", left: 300, top: 1360, translate: "-50% -50%", ...label(54, GRAF), opacity: fade(f, wordIn(3, "blanco", "escanea")) }}>blanco y negro</div>
      <div style={{ position: "absolute", left: 780, top: 1360, translate: "-50% -50%", ...label(54, RED), opacity: fade(f, col) }}>o a color</div>
    </AbsoluteFill>
  );
};
const Destinos: React.FC = () => {
  const f = useCurrentFrame();
  const at = (w: string) => wordIn(3, w, "te") - 2;
  const D = [
    { e: "✉️", t: "correo", c: RED, w: "correo", x: 220 },
    { e: "📁", t: "carpeta", c: "#3A4256", w: "carpeta", x: 540 },
    { e: "💾", t: "USB", c: TEAL, w: "usb", x: 860 },
  ];
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <div style={{ position: "absolute", left: 540, top: 640, translate: "-50% -50%", width: 300, height: 380, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 18, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 30, scale: String(pop(f, 0, 10)) }}>
        <div style={{ background: RED, color: "#FFFFFF", ...label(70), padding: "6px 22px", borderRadius: 12 }}>PDF</div>
      </div>
      <Center top={200} style={big(86)}>te lo manda a…</Center>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {D.map((d) => (
          <path key={d.t} d={`M540 840 Q ${(540 + d.x) / 2} 980 ${d.x} 1120`} stroke={d.c === "#3A4256" ? "#9AA3B5" : d.c} strokeWidth={8} fill="none" strokeDasharray="20 16" opacity={fade(f, at(d.w) - 4)} />
        ))}
      </svg>
      {D.map((d) => (
        <div key={d.t} style={{ position: "absolute", left: d.x, top: 1260, translate: "-50% -50%", scale: String(pop(f, at(d.w), 10)) }}><Icon e={d.e} t={d.t} c={d.c} size={0.7} /></div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 4. The promised reward: ID card copy ----------
// panel.png is 1175×366; the "ID Card Copy" key sits at (316, 315).
const PANEL = { w: 1175, h: 366 };
const PanelZoom: React.FC<{ px: number; py: number; s: [number, number]; cy?: number }> = ({ px, py, s, cy = 1000 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, 40], s, { ...clamp, easing: Easing.out(Easing.cubic) });
  return <Img src={pic("panel.png")} style={{ position: "absolute", left: 540 - px * k, top: cy - py * k, width: PANEL.w * k, height: PANEL.h * k, borderRadius: 20 }} />;
};
const BotonCedula: React.FC = () => {
  const f = useCurrentFrame();
  const btn = wordIn(4, "copia");
  return (
    <AbsoluteFill style={{ background: "#E9EBEE" }}>
      <PanelZoom px={316} py={290} s={[0.9, 2.4]} cy={1020} />
      <div style={{ position: "absolute", left: 540, top: 250, translate: "-50% -50%", scale: String(pop(f, 0, 10)), background: RED, border: `6px solid ${INK}`, borderRadius: 22, padding: "10px 34px", whiteSpace: "nowrap", ...label(60), boxShadow: `0 10px 0 ${INK}` }}>🎁 lo prometido</div>
      <div style={{ position: "absolute", left: 540, top: 1070, translate: "-50% -50%", width: 300, height: 150, borderRadius: 40, border: `10px solid ${YEL}`, scale: String(pop(f, btn - 4, 10) * (1 + Math.sin(f / 4) * 0.05)) }} />
      <Center top={1225} style={{ ...big(90, GRAF), opacity: fade(f, btn - 2) }}>copia de cédula</Center>
      <Center top={1330} style={{ ...label(46, "#5B6272"), opacity: fade(f, btn + 6) }}>«ID Card Copy» en el panel</Center>
    </AbsoluteFill>
  );
};
// Generic ID card (no real data): face silhouette and lines.
const Carnet: React.FC<{ back?: boolean; w?: number }> = ({ back, w = 420 }) => (
  <div style={{ width: w, height: w * 0.63, background: back ? "#DDE6F0" : "#FFF6D6", border: `5px solid ${INK}`, borderRadius: 18, padding: w * 0.05, display: "flex", gap: w * 0.05, boxShadow: "0 12px 24px rgba(0,0,0,0.25)" }}>
    {back ? (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ height: w * 0.12, background: INK, opacity: 0.85, borderRadius: 4 }} />
        {[0.9, 0.7, 0.8].map((x, k) => <div key={k} style={{ width: `${x * 100}%`, height: w * 0.04, background: "#8E99A8", borderRadius: 3 }} />)}
      </div>
    ) : (
      <>
        <div style={{ width: w * 0.3, height: "100%", background: "#C7CFDA", borderRadius: 10, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
          <div style={{ fontSize: w * 0.26, lineHeight: 1 }}>👤</div>
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: w * 0.04, paddingTop: w * 0.03 }}>
          <div style={{ ...label(w * 0.07, RED) }}>CÉDULA</div>
          {[0.9, 0.75, 0.85, 0.6].map((x, k) => <div key={k} style={{ width: `${x * 100}%`, height: w * 0.035, background: "#9AA3B0", borderRadius: 3 }} />)}
        </div>
      </>
    )}
  </div>
);
const CedulaHoja: React.FC = () => {
  const f = useCurrentFrame();
  const fr = wordIn(4, "frente", "pones");
  const re = wordIn(4, "respaldo", "pones");
  const sale = wordIn(4, "sale", "pones");
  const id = wordIn(4, "ideal", "pones");
  const s = interpolate(f, [sale - 4, sale + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const card = (k: number, at: number) => {
    const t = interpolate(f, [at - 6, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    return { left: 540 + (1 - t) * (k ? 600 : -600), top: 560, opacity: 1 - s, scale: String(0.9) };
  };
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F4F5F7 0%, #FFFFFF 100%)" }}>
      {/* the glass */}
      <div style={{ position: "absolute", left: 140, top: 370, width: 800, height: 380, borderRadius: 20, background: "linear-gradient(135deg, #BFE9F7 0%, #8FD3EC 100%)", border: `7px solid ${INK}`, opacity: 1 - s }} />
      <div style={{ position: "absolute", translate: "-50% -50%", ...card(0, fr), ...(f >= re - 6 ? { opacity: 0 } : {}) }}><Carnet /></div>
      <div style={{ position: "absolute", translate: "-50% -50%", ...card(1, re) }}><Carnet back /></div>
      <Center top={200} style={{ ...big(76, GRAF), opacity: 1 - s }}>{f < re - 6 ? "1. el frente" : "2. el respaldo"}</Center>
      {/* one sheet with both sides */}
      <div style={{ position: "absolute", left: 540, top: 800, translate: "-50% -50%", opacity: s, scale: String((0.7 + 0.3 * s) * 0.85), width: 560, height: 728, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 8, boxShadow: "0 20px 40px rgba(0,0,0,0.25)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-evenly", filter: "grayscale(1)" }}>
        <Carnet w={360} />
        <Carnet w={360} back />
      </div>
      <Center top={180} style={{ ...big(80, RED), opacity: s }}>¡en una sola hoja!</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1270, display: "flex", justifyContent: "center", gap: 20 }}>
        {["trámites", "matrículas", "papelerías"].map((t, k) => (
          <div key={t} style={{ scale: String(pop(f, wordIn(4, t, "pones") - 2, 9)), background: [RED, GRAF, TEAL][k], border: `5px solid ${INK}`, borderRadius: 16, padding: "10px 22px", ...label(46) }}>{t}</div>
        ))}
      </div>
      <Center top={1190} style={{ ...label(48, "#5B6272"), opacity: fade(f, id) }}>ideal para</Center>
    </AbsoluteFill>
  );
};

// ---------- 5. Touch screen and phone ----------
// Panel icons (panel.png coords): Copy (479,167), Send (572,167), USB Drive (479,252); screen centre (618,177).
const PantallaTactil: React.FC = () => {
  const f = useCurrentFrame();
  const k = 1.65;
  const taps = [
    { w: "copiar", x: 479, y: 167 },
    { w: "enviar", x: 572, y: 167 },
    { w: "usb", x: 479, y: 252 },
  ];
  const cur = taps.reduce((a, t, i) => (f >= wordIn(5, t.w) - 4 ? i : a), -1);
  const toX = (x: number) => 540 + (x - 618) * k;
  const toY = (y: number) => 1000 + (y - 177) * k;
  return (
    <AbsoluteFill style={{ background: "#E9EBEE" }}>
      <PanelZoom px={618} py={177} s={[1.2, k]} />
      {cur >= 0 ? (
        <>
          <div style={{ position: "absolute", left: toX(taps[cur].x), top: toY(taps[cur].y), translate: "-50% -50%", width: 150, height: 150, borderRadius: 24, border: `8px solid ${RED}`, scale: String(pop(f, wordIn(5, taps[cur].w) - 4, 6)) }} />
          <div style={{ position: "absolute", left: toX(taps[cur].x) - 20, top: toY(taps[cur].y) + 10, fontSize: 150, rotate: "-20deg" }}>👆</div>
        </>
      ) : null}
      <Center top={200} style={big(90, GRAF)}>pantalla táctil</Center>
      <Center top={310} style={{ ...big(80, RED), opacity: fade(f, wordIn(5, "7 pulgadas") - 4) }}>a color · 7"</Center>
      <Center top={1340} style={{ ...label(58, GRAF), opacity: fade(f, wordIn(5, "celular") - 4) }}>📱 como un celular</Center>
    </AbsoluteFill>
  );
};
const Celular: React.FC = () => {
  const f = useCurrentFrame();
  const imp = wordIn(5, "imprimir", "desde");
  const go = interpolate(f, [imp, imp + 24], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Center top={180} style={big(88, GRAF)}>desde tu celular</Center>
      <div style={{ position: "absolute", left: 260, top: 880, translate: "-50% -50%", width: 300, height: 600, background: INK, borderRadius: 48, padding: 16, scale: String(pop(f, 0, 10)) }}>
        <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: 34, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <TextPage w={150} />
          <div style={{ background: f >= imp ? "#9AA3B0" : TEAL, borderRadius: 18, padding: "12px 30px", ...label(40), scale: String(interpolate(f, [imp - 4, imp, imp + 6], [1, 0.88, 1], clamp)) }}>Imprimir</div>
        </div>
      </div>
      <Product src="angulo.png" x={800} y={880} w={420} h={520} enter={2} push={[1, 1]} />
      <div style={{ position: "absolute", left: 420 + go * 300, top: 800 - Math.sin(go * Math.PI) * 120, translate: "-50% -50%", opacity: go > 0 && go < 1 ? 1 : 0, scale: "0.4" }}><TextPage w={200} /></div>
      <Center top={1240} style={{ ...label(54, GRAF), opacity: fade(f, wordIn(5, "red", "desde") - 4) }}>🌐 por la red de tu oficina</Center>
      <Center top={1320} style={{ ...label(42, "#5B6272"), opacity: fade(f, wordIn(5, "red", "desde") + 4) }}>AirPrint · Mopria · KYOCERA Mobile Print</Center>
    </AbsoluteFill>
  );
};

// ---------- 6. Paper ----------
const DeFabrica: React.FC = () => {
  const f = useCurrentFrame();
  const a = wordIn(6, "500") - 2;
  const b = wordIn(6, "multiuso") - 2;
  const n = Math.round(interpolate(f, [a, a + 24], [0, 500], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F4F5F7 0%, #FFFFFF 100%)" }}>
      <Center top={180} style={big(96, GRAF)}>de fábrica</Center>
      <div style={{ position: "absolute", left: 120, top: 760, width: 620, height: 320, background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 18, scale: String(pop(f, a, 10)), overflow: "hidden" }}>
        {Array.from({ length: Math.ceil(n / 50) }, (_, j) => (
          <div key={j} style={{ position: "absolute", left: 40, right: 40, bottom: 26 + j * 22, height: 15, background: "#F4F6F9", border: "2px solid #9AA3B0", borderRadius: 2 }} />
        ))}
        <div style={{ position: "absolute", right: 24, top: 16, ...label(70, RED) }}>{n}</div>
      </div>
      <div style={{ position: "absolute", left: 430, top: 1140, translate: "-50% 0", ...label(50, GRAF), opacity: fade(f, a + 6) }}>bandeja principal</div>
      <div style={{ position: "absolute", left: 790, top: 640, width: 240, height: 80, background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 14, rotate: "-12deg", scale: String(pop(f, b, 10)) }} />
      <div style={{ position: "absolute", left: 910, top: 520, translate: "-50% -50%", ...label(46, GRAF), textAlign: "center", opacity: fade(f, b + 2) }}>multiuso</div>
      <div style={{ position: "absolute", left: 910, top: 820, translate: "-50% -50%", ...big(80, RED), opacity: fade(f, wordIn(6, "100") - 2) }}>100</div>
      <Center top={1240} style={{ ...big(80, GRAF), opacity: fade(f, wordIn(6, "100") + 6) }}>= 600 hojas</Center>
    </AbsoluteFill>
  );
};
// Official photo with 4 optional trays: revealed from the top while the counter climbs 600 → 2.600.
const Opcionales: React.FC = () => {
  const f = useCurrentFrame();
  const ag = wordIn(6, "agregar", "imprimes");
  const r = interpolate(f, [ag - 4, ag + 50], [0.34, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <div style={{ position: "absolute", left: 300, top: 300, width: 480, height: 1060 }}>
        <Img src={pic("bandejas.png")} style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "multiply", clipPath: `inset(0 0 ${(1 - r) * 100}% 0)` }} />
      </div>
      <Center top={170} style={big(90, GRAF)}>¿imprimes más?</Center>
      <div style={{ position: "absolute", right: 40, top: 760, width: 300, textAlign: "center" }}>
        <Counter from={600} to={2600} at={ag - 4} dur={54} size={110} color={RED} fmt={miles} />
        <div style={label(42, GRAF)}>hojas</div>
      </div>
      <Callout text="bandejas opcionales" x={540} y={1310} tx={540} ty={1120} at={ag + 20} dark color={RED} />
    </AbsoluteFill>
  );
};
const Aguanta: React.FC = () => {
  const f = useCurrentFrame();
  const at = wordIn(6, "150000", "aguanta");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={200} style={big(90)}>aguanta hasta</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360 }}><Counter to={150000} at={at - 4} dur={30} size={190} color={YEL} fmt={miles} /></div>
      <Center top={600} style={label(56, "#FFFFFF")}>páginas al mes</Center>
      <div style={{ position: "absolute", left: 540, top: 1100, translate: "-50% -50%", width: 620, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 24, overflow: "hidden", scale: String(pop(f, 2, 10)) }}>
        <div style={{ background: RED, ...label(50), padding: "14px 0", textAlign: "center" }}>📅 1 mes</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10, padding: 24 }}>
          {Array.from({ length: 30 }, (_, k) => (
            <div key={k} style={{ height: 56, borderRadius: 10, background: f > at - 4 + k * 1 ? GRAF : "#E3E6EB", ...label(26, "#FFFFFF"), display: "flex", alignItems: "center", justifyContent: "center" }}>{f > at - 4 + k ? "🖨" : ""}</div>
          ))}
        </div>
      </div>
      <Center top={1380} style={{ ...label(42, "#AEB4BE") }}>ciclo de trabajo mensual máximo</Center>
    </AbsoluteFill>
  );
};

// ---------- 7. Who is it for ----------
const Caso: React.FC<{ e: string; t: string; c: string; sub?: string }> = ({ e, t, c, sub }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${c} 0%, ${GRAF} 80%)` }}>
      <Center top={230} style={big(80)}>¿para quién es?</Center>
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%", fontSize: 330, scale: String(pop(f, 0, 10)) }}>{e}</div>
      <Center top={1010} style={{ ...big(96), scale: String(pop(f, 3, 10)), padding: "0 60px" }}>{t}</Center>
      {sub ? <Center top={1140} style={{ ...label(54, "#E6E8EC"), opacity: fade(f, 6) }}>{sub}</Center> : null}
    </AbsoluteFill>
  );
};
const CasoOficinas: React.FC = () => <Caso e="🏢" t="oficinas" sub="pequeñas y medianas" c="#7A1C1F" />;
const CasoConsultorios: React.FC = () => <Caso e="🩺" t="consultorios" c="#0F6F8F" />;
const CasoColegios: React.FC = () => <Caso e="🏫" t="colegios" c="#2F6B3A" />;
const CasoPapelerias: React.FC = () => <Caso e="✂️" t="papelerías" c="#8A5A00" />;
const ImprimenMucho: React.FC = () => {
  const f = useCurrentFrame();
  const ws = ["mucho", "rápido", "complique"];
  const txt = ["imprimen mucho en B/N", "equipo rápido", "sin complicarse"];
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Product src="angulo.png" x={540} y={1060} w={480} h={560} />
      {ws.map((w, k) => (
        <div key={w} style={{ position: "absolute", left: 540, top: 330 + k * 150, translate: "-50% -50%", scale: String(pop(f, wordIn(7, w, "imprimen") - 2, 10)), background: [RED, GRAF, TEAL][k], border: `6px solid ${INK}`, borderRadius: 22, padding: "12px 36px", boxShadow: `0 10px 0 ${INK}`, ...label(60) }}>✓ {txt[k]}</div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 8. Close ----------
const TeAsesoramos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #E3E6EB 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 10)) }}>
        <EdayLogo width={400} />
      </div>
      <Center top={560} style={big(76, GRAF)}>te asesoramos</Center>
      <Center top={670} style={{ ...big(70, RED), opacity: fade(f, wordIn(8, "elijas") - 2) }}>para que elijas bien</Center>
      <Product src="angulo.png" x={540} y={1080} w={460} h={540} enter={6} />
    </AbsoluteFill>
  );
};
const Comentarios: React.FC = () => {
  const at = wordIn(8, "cuántas", "cuéntanos");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={220} style={big(74)}>¿cuántas hojas imprime</Center>
      <Center top={320} style={big(80, YEL)}>tu negocio al mes?</Center>
      <CommentBubble text="unas 3.000, somos papelería 📄" user="papeleria_itagui" y={700} at={at} width={860} tilt={-2} />
      <CommentBubble text="en el consultorio como 800 🩺" user="consultorio_laureles" y={980} at={at + 14} width={820} tilt={2} />
      <CommentBubble text="¿sirve para un colegio pequeño?" user="colegio_sabaneta" y={1260} at={at + 28} width={860} tilt={-1} />
    </AbsoluteFill>
  );
};
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  const tap = 14;
  const pressed = f > tap + 4;
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%", width: 760, padding: "50px 0 60px", borderRadius: 48, background: "#FFFFFF", border: `8px solid ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, scale: String(pop(f, 0, 12)) }}>
        <EdayLogo width={340} />
        <div style={{ background: pressed ? "#E3E6EB" : RED, ...label(64, pressed ? INK : "#FFFFFF"), padding: "20px 80px", borderRadius: 24, scale: String(interpolate(f, [tap, tap + 3, tap + 8], [1, 0.9, 1], clamp)) }}>
          {pressed ? "Siguiendo ✓" : "Seguir"}
        </div>
      </div>
      <div style={{ position: "absolute", left: 600, top: interpolate(f, [0, tap], [1500, 900], { ...clamp, easing: Easing.out(Easing.cubic) }), fontSize: 130, rotate: "-20deg" }}>👆</div>
      <Center top={1200} style={big(86, YEL)}>vienen más equipos</Center>
    </AbsoluteFill>
  );
};

// Contact card after the last word. The logo's hummingbird flies in and lands in its place.
const CONTACT_LEN = 110;
const LOGO_W = 420;
const ColibriLogo: React.FC = () => {
  const f = useCurrentFrame();
  const s = LOGO_W / 1400;
  const t = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bob = Math.sin(f / 2.2) * (1 - t) * 10;
  return (
    <div style={{ position: "relative", width: LOGO_W, height: 1129 * s }}>
      <Img src={staticFile("edaycopy-colibri/logo-sin-colibri.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <Img src={staticFile("edaycopy-colibri/colibri-logo.png")} style={{ position: "absolute", left: 300 * s + (1 - t) * 520, top: (1 - t) * -360 + bob, width: 440 * s, height: 690 * s, rotate: `${(1 - t) * -18}deg`, scale: String(1 + (1 - t) * 0.4) }} />
    </div>
  );
};
const Contacto: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: DARK, opacity: c }}>
      <div style={{ position: "absolute", left: 540, top: 400, translate: "-50% -50%", background: "#FFFFFF", borderRadius: 40, padding: "36px 56px" }}>
        <ColibriLogo />
      </div>
      <Center top={720} style={big(92)}>¡Pregúntanos por</Center>
      <Center top={830} style={big(92, YEL)}>la MA4500!</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1040, display: "flex", flexDirection: "column", alignItems: "center", gap: 34, opacity: fade(f, 10) }}>
        <div style={{ background: "#25D366", borderRadius: 30, padding: "18px 48px", ...label(64), boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={{ background: "linear-gradient(90deg, #F58529, #DD2A7B, #8134AF)", borderRadius: 30, padding: "18px 48px", ...label(64), boxShadow: "0 12px 0 #5B1F7A" }}>Instagram {INSTAGRAM}</div>
        <div style={label(44, "#C9CED8")}>{EDAY_CONTACT.web}</div>
      </div>
    </AbsoluteFill>
  );
};

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-ma4500",
  rate: RATE,
  listOf: 1,
  giftStep: 4,
  music: "music/tech.mp3",
  Badge: () => null,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", right: 30, top: 40, opacity: 0.85, pointerEvents: "none", background: "rgba(255,255,255,0.92)", borderRadius: 16, padding: "6px 10px" }}>
        <EdayLogo width={100} />
      </div>
    ),
    highlight: YEL,
    captionBox: "rgba(20,22,28,0.85)",
    base: INK,
  },
  cycle: ["cut", "zoom", "whip", "slide", "cut", "flash", "iris", "whip"],
  steps: [
    { name: "Presentación", shots: shotsOf(0, [TePresento, QueEs, Promesa], ["es", "mitad"]) },
    { name: "Recorrido", shots: shotsOf(1, [PorPartes, Alimentador, Pantalla, PuertoUSB, Bandeja], ["arriba", "al", "al", "y"], [2, 3]) },
    { name: "Velocidad", shots: shotsOf(2, [Velocidad, DobleCara], ["y"]) },
    { name: "Escaneo", shots: shotsOf(3, [FajoEntra, Escanea62, Destinos], ["escanea", "te"]) },
    { name: "Cédula", shots: shotsOf(4, [BotonCedula, CedulaHoja], ["pones"]) },
    { name: "Panel", shots: shotsOf(5, [PantallaTactil, Celular], ["desde"]) },
    { name: "Papel", shots: shotsOf(6, [DeFabrica, Opcionales, Aguanta], ["imprimes", "y"]) },
    { name: "Para quién", shots: shotsOf(7, [CasoOficinas, CasoConsultorios, CasoColegios, CasoPapelerias, ImprimenMucho], ["consultorios", "colegios", "papelerías", "imprimen"], [1, 2, 3]) },
    { name: "Cierre", shots: shotsOf(8, [TeAsesoramos, Comentarios, Siguenos], ["cuéntanos", "y"]) },
  ],
});

const wordFrame = (i: number, word: string, nth = 0) => {
  const hits = WORDS[i].filter((x) => bare(x.w) === word.toLowerCase());
  const w = hits[Math.min(nth, hits.length - 1)];
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "encendido", vol: 0.35 },
  { at: wordFrame(0, "ma4500"), file: "golpe", vol: 0.45 },
  { at: wordFrame(0, "imprime"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "copia"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "escanea"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "botón"), file: "latido", vol: 0.45 },
  { at: wordFrame(1, "arriba"), file: "zoom", vol: 0.35 },
  { at: wordFrame(1, "frente"), file: "zoom", vol: 0.35 },
  { at: wordFrame(1, "lado"), file: "zoom", vol: 0.35 },
  { at: wordFrame(1, "abajo"), file: "zoom", vol: 0.35 },
  { at: wordFrame(2, "casi"), file: "papel", vol: 0.5 },
  { at: wordFrame(2, "dos"), file: "papel", vol: 0.5 },
  { at: wordFrame(3, "fajo"), file: "papel", vol: 0.5 },
  { at: wordFrame(3, "pasa"), file: "escaner", vol: 0.3, dur: 50 },
  { at: wordFrame(3, "correo"), file: "tap", vol: 0.55 },
  { at: wordFrame(3, "carpeta"), file: "tap", vol: 0.55 },
  { at: wordFrame(3, "usb"), file: "tap", vol: 0.55 },
  { at: wordFrame(4, "copia"), file: "sello", vol: 0.55 },
  { at: wordFrame(4, "sale"), file: "papel", vol: 0.55 },
  { at: wordFrame(5, "copiar"), file: "tap", vol: 0.6 },
  { at: wordFrame(5, "enviar"), file: "tap", vol: 0.6 },
  { at: wordFrame(5, "usb"), file: "tap", vol: 0.6 },
  { at: wordFrame(5, "imprimir"), file: "whatsapp", vol: 0.35 },
  { at: wordFrame(6, "500"), file: "papel", vol: 0.45 },
  { at: wordFrame(6, "agregar"), file: "riser", vol: 0.3 },
  { at: wordFrame(6, "150000"), file: "monedas", vol: 0.3 },
  { at: wordFrame(7, "oficinas"), file: "golpe", vol: 0.35 },
  { at: wordFrame(7, "mucho"), file: "sello", vol: 0.35 },
  { at: wordFrame(7, "rápido"), file: "sello", vol: 0.35 },
  { at: wordFrame(7, "complique"), file: "sello", vol: 0.35 },
  { at: wordFrame(8, "cuéntanos"), file: "burbuja", vol: 0.55 },
  { at: wordFrame(8, "síguenos") + 10, file: "tap", vol: 0.7 },
  { at: Base.total - CONTACT_LEN + 8, file: "whatsapp", vol: 0.6 },
];

export const EdayMA4500 = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Sequence from={Base.total - CONTACT_LEN} durationInFrames={CONTACT_LEN} name="Contacto">
        <Contacto />
      </Sequence>
      {SFX.map((x, k) => (
        <Sequence key={k} from={Math.max(0, x.at)} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};
