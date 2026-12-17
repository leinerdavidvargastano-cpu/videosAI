// EdayCopy Digital · Ricoh M 320F (2026-12-17). Same opening the user asked for with the Kyocera:
// "te presento la Ricoh M 320F y sus características". Official Ricoh photos in public/maquinas/m320,
// kept out of the repo. Every feature is SHOWN: sheets out at the real rate, page that flips (two-sided),
// pages into the feeder, fax line, the locked-print code typed on the real keypad (mid-video reward),
// phone tapped on the real NFC mark, trays that add up. Navy + sky-blue palette (the client's poster),
// different from the Kyocera's graphite + red. No talking mascot: the logo's hummingbird flies in at the end.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-m320.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { INK, outline } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const NAVY = "#0B1E3F";
const BLUE = "#2FA8F5";
const YEL = "#FFB020";
const RED = "#E3262B";
const GREEN = "#1FB57A";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pic = (f: string) => staticFile(`maquinas/m320/${f}`);
const pop = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: back });
const fade = (f: number, at: number, d = 8) => interpolate(f, [at, at + d], [0, 1], clamp);
const INSTAGRAM = "@edaycopy";
const DARK = `radial-gradient(circle at 50% 40%, #1C3D73 0%, ${NAVY} 60%, #050D1D 100%)`;
const LIGHT = "radial-gradient(circle at 50% 55%, #FFFFFF 0%, #EAF2FA 70%, #D3E1EF 100%)";
const Pill: React.FC<{ x?: number; y: number; at: number; bg: string; color?: string; size?: number; children: React.ReactNode; f: number }> = ({ x = 540, y, at, bg, color = "#FFFFFF", size = 58, children, f }) => (
  <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, at, 10)), background: bg, border: `6px solid ${INK}`, borderRadius: 22, padding: "12px 34px", boxShadow: `0 10px 0 ${INK}`, whiteSpace: "nowrap", ...label(size, color) }}>{children}</div>
);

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
// Official top view of the panel (panel.jpg, 1008×546, white background → multiply on light scenes).
// Known points: feeder (470, 95), screen centre (482, 295), keypad centre (627, 297), NFC mark (261, 302),
// keys: columns x 597 / 627 / 657, rows y 269 / 287 / 307 / 326 ("0" = 627, 326), start key (707, 324).
const PANEL = { w: 1008, h: 546 };
const PanelZoom: React.FC<{ px: number; py: number; s: [number, number]; cy?: number; dur?: number }> = ({ px, py, s, cy = 1000, dur = 40 }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur], s, { ...clamp, easing: Easing.out(Easing.cubic) });
  return <Img src={pic("panel.jpg")} style={{ position: "absolute", left: 540 - px * k, top: cy - py * k, width: PANEL.w * k, height: PANEL.h * k, mixBlendMode: "multiply" }} />;
};
// Title on a white plate, for the zoomed panel shots (the panel is black behind it).
const PlateTitle: React.FC<{ top: number; size?: number; children: React.ReactNode }> = ({ top, size = 96, children }) => (
  <div style={{ position: "absolute", left: 540, top, translate: "-50% 0", background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 26, padding: "14px 40px 20px", whiteSpace: "nowrap", boxShadow: `0 10px 0 ${INK}`, ...big(size, NAVY) }}>{children}</div>
);
const panelPt = (x: number, y: number, px: number, py: number, k: number, cy = 1000) => ({ x: 540 + (x - px) * k, y: cy + (y - py) * k });
// Transparent studio photos (508×524).
const Product: React.FC<{ src: string; x?: number; y?: number; w?: number; enter?: number; push?: [number, number] }> = ({ src, x = 540, y = 1000, w = 760, enter = 0, push = [1, 1.06] }) => {
  const f = useCurrentFrame();
  const e = pop(f, enter, 12);
  const h = (w * 524) / 508;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, scale: String(interpolate(f, [0, 150], push, clamp) * (0.6 + 0.4 * e)), opacity: e }}>
      <Img src={pic(src)} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.35))" }} />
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
    <div style={{ width: "55%", height: w * 0.06, background: NAVY, borderRadius: 3 }} />
    {[0.95, 0.85, 0.9, 0.7, 0.92, 0.8, 0.6].map((x, k) => (
      <div key={k} style={{ width: `${x * 100}%`, height: w * 0.035, background: "#AEB4BE", borderRadius: 3, marginTop: w * 0.06 }} />
    ))}
    {n ? <div style={{ position: "absolute", right: w * 0.08, bottom: w * 0.06, ...label(w * 0.28, BLUE) }}>{n}</div> : null}
  </div>
);
const Icon: React.FC<{ e: string; t: string; c: string; size?: number }> = ({ e, t, c, size = 1 }) => (
  <div style={{ background: c, border: `6px solid ${INK}`, borderRadius: 30 * size, padding: `${18 * size}px ${24 * size}px`, boxShadow: `0 ${10 * size}px 0 ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 * size, minWidth: 230 * size }}>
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
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <div style={{ position: "absolute", left: -200, right: -200, top: 1180, height: 260, background: `linear-gradient(90deg, transparent, ${BLUE}55, transparent)`, rotate: "-14deg" }} />
      <Product src="frente.png" x={540} y={1060} w={720} push={[1.08, 0.98]} />
      <div style={{ position: "absolute", left: 540, top: 230, translate: "-50% -50%", ...label(52), letterSpacing: 10, whiteSpace: "nowrap", opacity: fade(f, 0, 6) }}>TE PRESENTO LA</div>
      <Center top={300} style={{ ...big(130), scale: String(pop(f, wordIn(0, "ricoh") - 2, 10)) }}>Ricoh</Center>
      <Pill y={520} at={wordIn(0, "m 320f") - 2} bg={BLUE} size={90} f={f}>M 320F</Pill>
      <div style={{ position: "absolute", left: 540, top: 670, translate: "-50% -50%", whiteSpace: "nowrap", scale: String(pop(f, wordIn(0, "características") - 2, 10)), background: "#FFFFFF", borderRadius: 20, padding: "12px 34px", ...label(58, NAVY) }}>y sus características</div>
    </AbsoluteFill>
  );
};
const CUATRO = [
  { e: "🖨️", t: "imprime", c: BLUE, w: "imprime" },
  { e: "📑", t: "copia", c: "#3A4E78", w: "copia" },
  { e: "📂", t: "escanea", c: GREEN, w: "escanea" },
  { e: "📠", t: "fax", c: YEL, w: "fax" },
];
const QueEs: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Product src="frente.png" x={540} y={780} w={520} />
      <Center top={160} style={big(84, NAVY)}>multifuncional láser</Center>
      <div style={{ position: "absolute", left: 540, top: 320, translate: "-50% -50%", display: "flex", scale: String(pop(f, wordIn(0, "blanco", "es") - 2, 10)), border: `6px solid ${INK}`, borderRadius: 18, overflow: "hidden" }}>
        <div style={{ background: "#FFFFFF", ...label(54, INK), padding: "10px 26px" }}>blanco</div>
        <div style={{ background: INK, ...label(54), padding: "10px 26px" }}>y negro</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 1090, translate: "-50% -50%", scale: String(pop(f, wordIn(0, "4 en 1", "es") - 2, 10)), ...big(110, BLUE) }}>4 en 1</div>
      {CUATRO.map((x, k) => (
        <div key={x.t} style={{ position: "absolute", left: 150 + k * 260, top: 1300, translate: "-50% -50%", scale: String(pop(f, wordIn(0, x.w, "es") - 2, 9)) }}>
          <Icon e={x.e} t={x.t} c={x.c} size={0.66} />
        </div>
      ))}
    </AbsoluteFill>
  );
};
// Promise of the mid-video reward: a trick so nobody sees what you print.
const Promesa: React.FC = () => {
  const f = useCurrentFrame();
  const nadie = wordIn(0, "nadie", "mitad");
  const shut = interpolate(f, [nadie - 2, nadie + 8], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={200} style={big(84)}>en la mitad</Center>
      <Center top={300} style={big(84, YEL)}>te enseño un truco</Center>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", scale: String(pop(f, 4, 12)) }}>
        <TextPage w={360} />
        <div style={{ position: "absolute", inset: -20, background: `${NAVY}EE`, borderRadius: 16, clipPath: `inset(0 0 ${(1 - shut) * 100}% 0)` }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", fontSize: 200, scale: String(shut) }}>🔒</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 1270, translate: "-50% -50%", whiteSpace: "nowrap", scale: String(pop(f, nadie - 2, 10)), background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 22, padding: "14px 36px", ...label(56, NAVY), boxShadow: `0 10px 0 ${INK}` }}>👀 que nadie vea lo que imprimes</div>
    </AbsoluteFill>
  );
};

// ---------- 1. Close look (all on the official panel photo) ----------
const DeCerca: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <PanelZoom px={480} py={260} s={[0.95, 1.1]} cy={1000} dur={60} />
      <div style={{ position: "absolute", left: 0, right: 0, top: interpolate(f, [0, 24], [700, 1300], clamp), height: 10, background: BLUE, boxShadow: `0 0 40px 14px ${BLUE}`, opacity: 0.8 }} />
      <Center top={220} style={big(110, NAVY)}>de cerca</Center>
    </AbsoluteFill>
  );
};
const Parte: React.FC<{ px: number; py: number; s: number; title: string; text: string; ty?: number }> = ({ px, py, s, title, text, ty = 1000 }) => (
  <AbsoluteFill style={{ background: LIGHT }}>
    <PanelZoom px={px} py={py} s={[s * 0.85, s]} cy={1000} />
    <PlateTitle top={170}>{title}</PlateTitle>
    <Callout text={text} x={540} y={1330} tx={540} ty={ty} at={4} dark color={BLUE} />
  </AbsoluteFill>
);
const Alimentador: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Parte px={470} py={110} s={1.7} title="arriba" text="alimentador automático" />
      <Pill y={420} at={wordIn(1, "35") - 2} bg={YEL} color={INK} f={f}>hasta 35 hojas</Pill>
    </>
  );
};
const Pantalla: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Parte px={482} py={295} s={3.4} title="al frente" text="pantalla táctil a color" />
      <Pill y={420} at={wordIn(1, "43") - 2} bg={YEL} color={INK} f={f}>4,3 pulgadas</Pill>
    </>
  );
};
const Teclado: React.FC = () => <Parte px={627} py={297} s={4} title="al lado" text="teclado de números" />;
const Bandeja: React.FC = () => (
  <AbsoluteFill style={{ background: LIGHT }}>
    <Product src="frente.png" x={540} y={820} w={760} push={[1.05, 1.12]} />
    <Center top={160} style={big(100, NAVY)}>abajo</Center>
    <Callout text="bandeja de papel" x={540} y={1340} tx={540} ty={1150} at={4} dark color={BLUE} />
  </AbsoluteFill>
);

// ---------- 2. Speed and two-sided ----------
// Sheets come out at the real rate: 34 per minute = one every ~53 frames.
const Velocidad: React.FC = () => {
  const f = useCurrentFrame();
  const n34 = wordIn(2, "34");
  const prim = wordIn(2, "primera");
  const siete = wordIn(2, "7 segundos");
  const every = 1800 / 34;
  const out = Math.max(0, f - n34);
  const sheets = Math.floor(out / every) + (f >= n34 ? 1 : 0);
  const watch = interpolate(f, [prim, siete + 6], [0, 7], clamp);
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={150} style={big(80)}>hasta</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250 }}><Counter to={34} at={n34} dur={20} size={300} color={BLUE} /></div>
      <Center top={580} style={{ ...label(54), opacity: fade(f, wordIn(2, "páginas") - 2) }}>páginas por minuto · tamaño carta</Center>
      {Array.from({ length: Math.min(sheets, 6) }, (_, j) => {
        const t = interpolate(f - n34 - j * every, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div key={j} style={{ position: "absolute", left: 330 + (j % 2 ? 1 : -1) * (20 + j * 5), top: 880 + t * 200 - j * 14, translate: "-50% -50%", rotate: `${(j % 2 ? 4 : -4) * t}deg`, scale: String(0.4 + 0.2 * t) }}>
            <TextPage w={300} />
          </div>
        );
      })}
      {/* first page stopwatch */}
      <div style={{ position: "absolute", left: 790, top: 1000, translate: "-50% -50%", width: 300, height: 300, borderRadius: "50%", background: "#FFFFFF", border: `10px solid ${INK}`, scale: String(pop(f, prim - 2, 10)) }}>
        <div style={{ position: "absolute", left: 145, top: 26, width: 10, height: 124, background: BLUE, transformOrigin: "50% 100%", rotate: `${watch * (360 / 60) * 6}deg`, borderRadius: 5 }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 185, textAlign: "center", ...label(48, INK) }}>{watch.toFixed(1)} s</div>
      </div>
      <Center top={1260} style={{ ...label(54, YEL), opacity: fade(f, prim) }}>la primera hoja en unos 7 segundos</Center>
    </AbsoluteFill>
  );
};
const DobleCara: React.FC = () => {
  const f = useCurrentFrame();
  const dos = wordIn(2, "dos", "también");
  const flip = interpolate(f, [dos - 6, dos + 16], [0, 180], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Center top={180} style={big(96, NAVY)}>por las dos caras</Center>
      <div style={{ position: "absolute", left: 540, top: 860, translate: "-50% -50%" }}>
        <div style={{ transform: `scaleX(${Math.abs(Math.cos((flip * Math.PI) / 180))})` }}><TextPage w={440} n={flip > 90 ? "2" : "1"} /></div>
      </div>
      <Pill y={1320} at={wordIn(2, "voltear", "también") - 2} bg={NAVY} f={f} size={54}>🚫✋ sin voltear el papel</Pill>
    </AbsoluteFill>
  );
};

// ---------- 3. Scanning and fax ----------
const Escanear: React.FC = () => {
  const f = useCurrentFrame();
  const ali = wordIn(3, "alimentador");
  const esc = wordIn(3, "escaneas");
  const col = wordIn(3, "color");
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Product src="frente.png" x={540} y={1050} w={640} push={[1, 1]} />
      {Array.from({ length: 5 }, (_, k) => {
        const drop = interpolate(f, [k * 2, ali + k * 2], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const feed = interpolate(f, [esc + k * 7, esc + k * 7 + 10], [0, 1], clamp);
        return (
          <div key={k} style={{ position: "absolute", left: 600 - feed * 140, top: 300 + drop * 400 - k * 8 + feed * 60, translate: "-50% -50%", rotate: `${-10 + drop * 6}deg`, opacity: 1 - feed, scale: String(0.6 - feed * 0.2) }}>
            <TextPage w={330} />
          </div>
        );
      })}
      <Center top={170} style={big(90, NAVY)}>escaneas</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1360, display: "flex", justifyContent: "center", gap: 24 }}>
        <div style={{ scale: String(pop(f, wordIn(3, "blanco") - 2, 9)), background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 16, padding: "10px 26px", ...label(50, INK) }}>blanco y negro</div>
        <div style={{ scale: String(pop(f, col - 2, 9)), background: "linear-gradient(90deg, #FF9A3C, #E5412D, #1B6FD1)", border: `5px solid ${INK}`, borderRadius: 16, padding: "10px 26px", ...label(50) }}>a color</div>
      </div>
    </AbsoluteFill>
  );
};
const Destinos: React.FC = () => {
  const f = useCurrentFrame();
  const at = (w: string) => wordIn(3, w, "te") - 2;
  const D = [
    { e: "✉️", t: "correo", c: BLUE, w: "correo", x: 220 },
    { e: "📁", t: "carpeta", c: "#3A4E78", w: "carpeta", x: 540 },
    { e: "💾", t: "USB", c: GREEN, w: "usb", x: 860 },
  ];
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <div style={{ position: "absolute", left: 540, top: 640, translate: "-50% -50%", width: 300, height: 380, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 18, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 30, scale: String(pop(f, 0, 10)) }}>
        <div style={{ background: BLUE, color: "#FFFFFF", ...label(70), padding: "6px 22px", borderRadius: 12 }}>PDF</div>
      </div>
      <Center top={200} style={big(86)}>te lo manda a…</Center>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {D.map((d) => (
          <path key={d.t} d={`M540 840 Q ${(540 + d.x) / 2} 980 ${d.x} 1120`} stroke={d.c === "#3A4E78" ? "#9AB0D3" : d.c} strokeWidth={8} fill="none" strokeDasharray="20 16" opacity={fade(f, at(d.w) - 4)} />
        ))}
      </svg>
      {D.map((d) => (
        <div key={d.t} style={{ position: "absolute", left: d.x, top: 1260, translate: "-50% -50%", scale: String(pop(f, at(d.w), 10)) }}><Icon e={d.e} t={d.t} c={d.c} size={0.7} /></div>
      ))}
    </AbsoluteFill>
  );
};
// Fax: one page goes out over the line, another one comes back; then the computer sends one too.
const Fax: React.FC = () => {
  const f = useCurrentFrame();
  const env = wordIn(3, "envía", "además");
  const rec = wordIn(3, "recibe", "además");
  const pc = wordIn(3, "computador", "además");
  const go = interpolate(f, [env, env + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const ret = interpolate(f, [rec, rec + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const lan = interpolate(f, [pc, pc + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFF6E0 0%, #FFFFFF 100%)" }}>
      <Center top={170} style={big(100, NAVY)}>trae fax</Center>
      <Product src="frente.png" x={260} y={800} w={380} push={[1, 1]} />
      <div style={{ position: "absolute", left: 830, top: 780, translate: "-50% -50%", fontSize: 220, scale: String(pop(f, 2, 10)) }}>☎️</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M430 760 Q 600 600 760 740" stroke={YEL} strokeWidth={10} fill="none" strokeDasharray="22 16" strokeDashoffset={-f * 3} />
      </svg>
      <div style={{ position: "absolute", left: 430 + go * 330, top: 740 - Math.sin(go * Math.PI) * 170, translate: "-50% -50%", opacity: go > 0 && go < 1 ? 1 : 0, scale: "0.35" }}><TextPage w={220} /></div>
      <div style={{ position: "absolute", left: 760 - ret * 330, top: 740 - Math.sin(ret * Math.PI) * 170, translate: "-50% -50%", opacity: ret > 0 && ret < 1 ? 1 : 0, scale: "0.35" }}><TextPage w={220} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1000, display: "flex", justifyContent: "center", gap: 24 }}>
        <div style={{ scale: String(pop(f, env - 2, 9)), background: BLUE, border: `5px solid ${INK}`, borderRadius: 16, padding: "10px 26px", ...label(52) }}>📤 envía</div>
        <div style={{ scale: String(pop(f, rec - 2, 9)), background: GREEN, border: `5px solid ${INK}`, borderRadius: 16, padding: "10px 26px", ...label(52) }}>📥 recibe</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 1260, translate: "-50% -50%", fontSize: 150, scale: String(pop(f, pc - 4, 10)) }}>💻</div>
      <div style={{ position: "absolute", left: 540, top: 1260 - lan * 150, translate: "-50% -50%", opacity: lan > 0 && lan < 1 ? 1 : 0, scale: "0.3" }}><TextPage w={220} /></div>
      <Center top={1370} style={{ ...label(50, NAVY), opacity: fade(f, pc) }}>incluso desde el computador</Center>
    </AbsoluteFill>
  );
};

// ---------- 4. The promised reward: locked print ----------
const TrucoTitulo: React.FC = () => {
  const f = useCurrentFrame();
  const imp = wordIn(4, "impresión");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Pill y={250} at={0} bg={YEL} color={INK} f={f} size={60}>🎁 lo prometido</Pill>
      <div style={{ position: "absolute", left: 540, top: 780, translate: "-50% -50%", fontSize: 360, scale: String(pop(f, imp - 4, 12)), rotate: `${Math.sin(f / 3) * 4 * fade(f, imp + 8)}deg` }}>🔒</div>
      <Center top={1120} style={{ ...big(100), opacity: fade(f, imp - 2) }}>impresión</Center>
      <Center top={1240} style={{ ...big(110, YEL), scale: String(pop(f, wordIn(4, "bloqueada") - 2, 10)) }}>bloqueada</Center>
    </AbsoluteFill>
  );
};
// Computer → machine with a code; the machine holds the page.
const ConClave: React.FC = () => {
  const f = useCurrentFrame();
  const clave = wordIn(4, "clave", "mandas");
  const maq = wordIn(4, "máquina", "mandas");
  const go = interpolate(f, [clave + 6, clave + 28], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const dots = Math.max(0, Math.min(4, Math.floor((f - clave) / 4)));
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Center top={170} style={big(84, NAVY)}>desde el computador</Center>
      {/* laptop */}
      <div style={{ position: "absolute", left: 270, top: 700, translate: "-50% -50%", scale: String(pop(f, 0, 10)) }}>
        <div style={{ width: 400, height: 260, background: INK, borderRadius: 18, padding: 14 }}>
          <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <div style={label(30, NAVY)}>Impresión bloqueada</div>
            <div style={{ width: 280, height: 64, border: `4px solid ${BLUE}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", ...label(48, NAVY), letterSpacing: 10 }}>{"•".repeat(dots)}</div>
          </div>
        </div>
        <div style={{ width: 460, height: 26, marginLeft: -30, background: "#5A6478", borderRadius: "0 0 20px 20px" }} />
      </div>
      <Product src="frente.png" x={800} y={760} w={420} push={[1, 1]} />
      <div style={{ position: "absolute", left: 470 + go * 300, top: 640 - Math.sin(go * Math.PI) * 140, translate: "-50% -50%", opacity: go > 0 && go < 1 ? 1 : 0, scale: "0.4" }}><TextPage w={220} /></div>
      <div style={{ position: "absolute", left: 800, top: 760, translate: "-50% -50%", fontSize: 170, scale: String(pop(f, maq - 2, 10)) }}>🔒</div>
      <Center top={1120} style={{ ...big(76, BLUE), opacity: fade(f, clave - 2) }}>con una clave</Center>
      <Center top={1240} style={{ ...label(54, NAVY), opacity: fade(f, maq) }}>y la máquina la guarda</Center>
    </AbsoluteFill>
  );
};
// The code is typed on the real keypad: 2, 5, 8, 0, then the start key. The lock opens.
const KEYS = [
  { x: 627, y: 269 },
  { x: 627, y: 287 },
  { x: 627, y: 307 },
  { x: 627, y: 326 },
  { x: 707, y: 324 },
];
const Teclea: React.FC = () => {
  const f = useCurrentFrame();
  const esc = wordIn(4, "escribes", "hasta");
  const k = 3.4;
  const PX = 660;
  const PY = 298;
  const step = 7;
  const cur = Math.min(KEYS.length - 1, Math.floor((f - esc) / step));
  const open = f >= esc + KEYS.length * step;
  const p = cur >= 0 ? panelPt(KEYS[cur].x, KEYS[cur].y, PX, PY, k) : { x: 0, y: 0 };
  return (
    <AbsoluteFill style={{ background: "#E9EEF4" }}>
      <PanelZoom px={PX} py={PY} s={[2.4, k]} dur={24} />
      {cur >= 0 && !open ? (
        <>
          <div style={{ position: "absolute", left: p.x, top: p.y, translate: "-50% -50%", width: 110, height: 80, borderRadius: 16, border: `7px solid ${YEL}` }} />
          <div style={{ position: "absolute", left: p.x - 20, top: p.y + 10, fontSize: 140, rotate: "-20deg" }}>👆</div>
        </>
      ) : null}
      <PlateTitle top={170} size={80}>tú escribes la clave</PlateTitle>
      <div style={{ position: "absolute", left: 540, top: 420, translate: "-50% -50%", background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 18, padding: "8px 40px", ...label(64, NAVY), letterSpacing: 14, minWidth: 300, textAlign: "center" }}>{"•".repeat(Math.max(0, Math.min(4, cur + 1)))}&nbsp;</div>
      <div style={{ position: "absolute", left: 540, top: 1330, translate: "-50% -50%", fontSize: 170, scale: String(open ? pop(f, esc + KEYS.length * step, 10) : 1) }}>{open ? "🔓" : "🔒"}</div>
    </AbsoluteFill>
  );
};
const NadieVe: React.FC = () => {
  const f = useCurrentFrame();
  const ban = wordIn(4, "bandeja", "así");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={180} style={big(84)}>nadie se queda</Center>
      <Center top={280} style={big(84, YEL)}>con tus papeles</Center>
      <Product src="frente.png" x={540} y={900} w={560} push={[1, 1.04]} />
      {[{ x: 200, r: -12 }, { x: 880, r: 12 }].map((e, k) => (
        <div key={k} style={{ position: "absolute", left: e.x, top: 760, translate: "-50% -50%", fontSize: 150, rotate: `${e.r}deg`, scale: String(pop(f, 4 + k * 4, 10)) }}>
          👀
          <div style={{ position: "absolute", left: "50%", top: "50%", translate: "-50% -50%", width: 190, height: 16, background: RED, rotate: "-35deg", borderRadius: 8, scale: `${fade(f, ban - 4)} 1` }} />
        </div>
      ))}
      <Pill y={1330} at={ban - 2} bg={GREEN} f={f} size={54}>✓ sale solo cuando tú llegas</Pill>
    </AbsoluteFill>
  );
};

// ---------- 5. Phone, NFC and connections ----------
const Celular: React.FC = () => {
  const f = useCurrentFrame();
  const imp = wordIn(5, "imprimir");
  const go = interpolate(f, [imp, imp + 24], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const L = [
    { t: "AirPrint", w: "airprint", c: "#3A4E78" },
    { t: "Mopria", w: "mopria", c: GREEN },
    { t: "app de Ricoh", w: "app", c: BLUE },
  ];
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Center top={170} style={big(88, NAVY)}>desde tu celular</Center>
      <div style={{ position: "absolute", left: 260, top: 760, translate: "-50% -50%", width: 280, height: 560, background: INK, borderRadius: 46, padding: 16, scale: String(pop(f, 0, 10)) }}>
        <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: 32, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <TextPage w={140} />
          <div style={{ background: f >= imp ? "#9AA3B0" : BLUE, borderRadius: 18, padding: "12px 26px", ...label(38), scale: String(interpolate(f, [imp - 4, imp, imp + 6], [1, 0.88, 1], clamp)) }}>Imprimir</div>
        </div>
      </div>
      <Product src="frente.png" x={790} y={760} w={420} enter={2} push={[1, 1]} />
      <div style={{ position: "absolute", left: 400 + go * 380, top: 680 - Math.sin(go * Math.PI) * 120, translate: "-50% -50%", opacity: go > 0 && go < 1 ? 1 : 0, scale: "0.4" }}><TextPage w={200} /></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1170, display: "flex", justifyContent: "center", gap: 18 }}>
        {L.map((x) => (
          <div key={x.t} style={{ scale: String(pop(f, wordIn(5, x.w) - 2, 9)), background: x.c, border: `5px solid ${INK}`, borderRadius: 16, padding: "10px 22px", whiteSpace: "nowrap", ...label(44) }}>{x.t}</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
// Phone tapped on the real NFC mark of the panel.
const NFC: React.FC = () => {
  const f = useCurrentFrame();
  const ace = wordIn(5, "acercas", "en");
  const con = wordIn(5, "conecta", "en");
  const k = 3.2;
  const PX = 300;
  const PY = 300;
  const n = panelPt(261, 302, PX, PY, k);
  const near = interpolate(f, [ace - 2, ace + 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const linked = f >= con - 2;
  return (
    <AbsoluteFill style={{ background: "#E9EEF4" }}>
      <PanelZoom px={PX} py={PY} s={[2.4, k]} dur={24} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 1, 2].map((r) => {
          const t = ((f + r * 10) % 30) / 30;
          return <circle key={r} cx={n.x} cy={n.y} r={60 + t * 140} fill="none" stroke={BLUE} strokeWidth={8} opacity={(1 - t) * fade(f, 6)} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: n.x + 140 + (1 - near) * 300, top: n.y - 60 + (1 - near) * 400, translate: "-50% -50%", width: 200, height: 400, background: INK, borderRadius: 34, padding: 10, rotate: `${-18 + near * 8}deg`, opacity: fade(f, ace - 4) }}>
        <div style={{ width: "100%", height: "100%", background: linked ? GREEN : "#FFFFFF", borderRadius: 26, display: "flex", alignItems: "center", justifyContent: "center", ...label(90), color: linked ? "#FFFFFF" : NAVY }}>{linked ? "✓" : "…"}</div>
      </div>
      <PlateTitle top={170}>punto NFC</PlateTitle>
      <Pill y={1340} at={ace} bg={BLUE} f={f} size={54}>acercas el celular y se conecta</Pill>
    </AbsoluteFill>
  );
};
const Conexion: React.FC = () => {
  const f = useCurrentFrame();
  const at = (w: string) => wordIn(5, w, "fábrica") - 2;
  const wifi = at("wifi");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={180} style={big(90)}>de fábrica</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", gap: 40 }}>
        <div style={{ scale: String(pop(f, at("cable"), 10)) }}><Icon e="🔌" t="cable de red" c={BLUE} size={0.85} /></div>
        <div style={{ scale: String(pop(f, at("usb"), 10)) }}><Icon e="💾" t="USB" c={GREEN} size={0.85} /></div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 1080, translate: "-50% -50%", scale: String(pop(f, wifi, 10)), opacity: 0.85 }}>
        <div style={{ border: `6px dashed #9AB0D3`, borderRadius: 30, padding: "20px 40px", display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ fontSize: 110 }}>📶</span>
          <span style={label(64, "#FFFFFF")}>wifi</span>
        </div>
      </div>
      <Pill y={1290} at={wordIn(5, "opcional", "fábrica") - 2} bg={YEL} color={INK} f={f} size={56}>opcional</Pill>
    </AbsoluteFill>
  );
};

// ---------- 6. Paper and toner ----------
const Bandejas: React.FC = () => {
  const f = useCurrentFrame();
  const a = wordIn(6, "250") - 2;
  const b = wordIn(6, "manual") - 2;
  const n = Math.round(interpolate(f, [a, a + 24], [0, 250], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #EEF4FA 0%, #FFFFFF 100%)" }}>
      <Center top={180} style={big(96, NAVY)}>trae</Center>
      <div style={{ position: "absolute", left: 120, top: 760, width: 620, height: 320, background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 18, scale: String(pop(f, a, 10)), overflow: "hidden" }}>
        {Array.from({ length: Math.ceil(n / 25) }, (_, j) => (
          <div key={j} style={{ position: "absolute", left: 40, right: 40, bottom: 26 + j * 22, height: 15, background: "#F4F6F9", border: "2px solid #9AA3B0", borderRadius: 2 }} />
        ))}
        <div style={{ position: "absolute", right: 24, top: 16, ...label(70, BLUE) }}>{n}</div>
      </div>
      <div style={{ position: "absolute", left: 430, top: 1140, translate: "-50% 0", ...label(50, NAVY), opacity: fade(f, a + 6) }}>bandeja</div>
      <div style={{ position: "absolute", left: 790, top: 640, width: 240, height: 80, background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 14, rotate: "-12deg", scale: String(pop(f, b, 10)) }} />
      <div style={{ position: "absolute", left: 910, top: 520, translate: "-50% -50%", ...label(46, NAVY), textAlign: "center", opacity: fade(f, b + 2) }}>entrada manual</div>
      <div style={{ position: "absolute", left: 910, top: 820, translate: "-50% -50%", ...big(80, BLUE), opacity: fade(f, wordIn(6, "50") - 2) }}>50</div>
      <Center top={1260} style={{ ...big(80, NAVY), opacity: fade(f, wordIn(6, "50") + 8) }}>= 300 hojas</Center>
    </AbsoluteFill>
  );
};
const Opcional: React.FC = () => {
  const f = useCurrentFrame();
  const ag = wordIn(6, "agregas", "imprimes");
  const r = interpolate(f, [ag - 4, ag + 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Center top={170} style={big(90, NAVY)}>¿imprimes más?</Center>
      <div style={{ position: "absolute", left: 120, top: 380, width: 520, height: 536 }}>
        <Img src={pic(r > 0.5 ? "opcional.png" : "frente.png")} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.35))", translate: `0 ${r > 0.5 ? 0 : -(r * 40)}px` }} />
      </div>
      <div style={{ position: "absolute", right: 40, top: 560, width: 380, textAlign: "center" }}>
        <Counter from={300} to={550} at={ag} dur={30} size={150} color={BLUE} />
        <div style={label(46, NAVY)}>hojas</div>
      </div>
      <Callout text="+ bandeja opcional" x={540} y={1250} tx={380} ty={850} at={ag + 16} dark color={BLUE} />
    </AbsoluteFill>
  );
};
// All-in-one starter cartridge included: counter up to 7.000 pages.
const Toner: React.FC = () => {
  const f = useCurrentFrame();
  const inc = wordIn(6, "incluido", "el");
  const at = wordIn(6, "7000", "el");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={180} style={big(90)}>tóner de inicio</Center>
      <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", width: 620, height: 190, background: "linear-gradient(180deg, #2B2F38 0%, #0F1116 100%)", border: `7px solid #9AB0D3`, borderRadius: 30, scale: String(pop(f, 2, 12)), display: "flex", alignItems: "center", justifyContent: "center", ...label(54, "#E6EEF8") }}>RICOH · AIO</div>
      <Pill y={760} at={inc - 2} bg={GREEN} f={f} size={58}>✓ ya viene incluido</Pill>
      <Center top={900} style={{ ...label(52), opacity: fade(f, at - 8) }}>rinde hasta</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 980 }}><Counter to={7000} at={at - 2} dur={28} size={200} color={YEL} fmt={miles} /></div>
      <Center top={1220} style={{ ...label(56), opacity: fade(f, at + 10) }}>páginas</Center>
    </AbsoluteFill>
  );
};

// ---------- 7. Who is it for ----------
const Caso: React.FC<{ e: string; t: string; c: string; sub?: string }> = ({ e, t, c, sub }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${c} 0%, ${NAVY} 80%)` }}>
      <Center top={230} style={big(80)}>¿para quién es?</Center>
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%", fontSize: 330, scale: String(pop(f, 0, 10)) }}>{e}</div>
      <Center top={1010} style={{ ...big(96), scale: String(pop(f, 3, 10)), padding: "0 60px" }}>{t}</Center>
      {sub ? <Center top={1140} style={{ ...label(54, "#E6E8EC"), opacity: fade(f, 6) }}>{sub}</Center> : null}
    </AbsoluteFill>
  );
};
const CasoOficinas: React.FC = () => <Caso e="🏢" t="oficinas" sub="pequeñas" c="#1E5AA8" />;
const CasoConsultorios: React.FC = () => <Caso e="🩺" t="consultorios" c="#0F7F8F" />;
const CasoEmprendimientos: React.FC = () => <Caso e="🛍️" t="emprendimientos" c="#8A5A00" />;
const CasoCasa: React.FC = () => <Caso e="🏠" t="desde casa" sub="trabajo remoto" c="#2F6B3A" />;
// Desk with the machine and a 40 cm ruler.
const Compacta: React.FC = () => {
  const f = useCurrentFrame();
  const cm = wordIn(7, "40 centímetros", "hace");
  const rule = interpolate(f, [cm - 4, cm + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Pill y={250} at={2} bg={BLUE} f={f} size={60}>hace de todo</Pill>
      <Product src="frente.png" x={540} y={760} w={560} push={[1, 1.03]} />
      <div style={{ position: "absolute", left: 120, right: 120, top: 1050, height: 40, background: "#B07A45", borderRadius: 10, boxShadow: "0 16px 0 #7A5230" }} />
      <div style={{ position: "absolute", left: 540 - 250 * rule, top: 1150, width: 500 * rule, height: 8, background: YEL }} />
      <div style={{ position: "absolute", left: 290, top: 1130, width: 8, height: 48, background: YEL, opacity: rule }} />
      <div style={{ position: "absolute", left: 782, top: 1130, width: 8, height: 48, background: YEL, opacity: rule }} />
      <Center top={1200} style={{ ...big(76, NAVY), opacity: fade(f, cm) }}>≈ 40 cm por lado</Center>
      <Center top={1310} style={{ ...label(54, BLUE), opacity: fade(f, wordIn(7, "escritorio", "hace") - 4) }}>cabe en tu escritorio</Center>
    </AbsoluteFill>
  );
};

// ---------- 8. Close ----------
const TeAyudamos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #DCE7F3 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 10)) }}>
        <EdayLogo width={400} />
      </div>
      <Center top={560} style={big(76, NAVY)}>te ayudamos</Center>
      <Center top={670} style={{ ...big(70, BLUE), opacity: fade(f, wordIn(8, "escoger") - 2) }}>a escoger el equipo</Center>
      <Product src="frente.png" x={540} y={1080} w={460} enter={6} />
    </AbsoluteFill>
  );
};
const Comentarios: React.FC = () => {
  const at = wordIn(8, "la", "cuéntanos");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={220} style={big(76)}>¿la pondrías en</Center>
      <Center top={320} style={big(76, YEL)}>tu oficina o en tu casa?</Center>
      <CommentBubble text="en la oficina, para las facturas 🧾" user="contadora_envigado" y={700} at={at} width={880} tilt={-2} />
      <CommentBubble text="en la casa, trabajo remoto 🏠" user="disenador_belen" y={980} at={at + 14} width={820} tilt={2} />
      <CommentBubble text="¿el fax sirve para la EPS? 😅" user="consultorio_rionegro" y={1260} at={at + 28} width={860} tilt={-1} />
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
        <div style={{ background: pressed ? "#E3E6EB" : BLUE, ...label(64, pressed ? INK : "#FFFFFF"), padding: "20px 80px", borderRadius: 24, scale: String(interpolate(f, [tap, tap + 3, tap + 8], [1, 0.9, 1], clamp)) }}>
          {pressed ? "Siguiendo ✓" : "Seguir"}
        </div>
      </div>
      <div style={{ position: "absolute", left: 600, top: interpolate(f, [0, tap], [1500, 900], { ...clamp, easing: Easing.out(Easing.cubic) }), fontSize: 130, rotate: "-20deg" }}>👆</div>
      <Center top={1200} style={big(86, YEL)}>vienen más máquinas</Center>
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
      <Center top={830} style={big(92, BLUE)}>la M 320F!</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1040, display: "flex", flexDirection: "column", alignItems: "center", gap: 34, opacity: fade(f, 10) }}>
        <div style={{ background: "#25D366", borderRadius: 30, padding: "18px 48px", ...label(64), boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={{ background: "linear-gradient(90deg, #F58529, #DD2A7B, #8134AF)", borderRadius: 30, padding: "18px 48px", ...label(64), boxShadow: "0 12px 0 #5B1F7A" }}>Instagram {INSTAGRAM}</div>
        <div style={label(44, "#C9D6E8")}>{EDAY_CONTACT.web}</div>
      </div>
    </AbsoluteFill>
  );
};

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-m320",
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
    captionBox: "rgba(8,20,44,0.85)",
    base: INK,
  },
  cycle: ["slide", "cut", "iris", "zoom", "whip", "cut", "flash", "slide"],
  steps: [
    { name: "Presentación", shots: shotsOf(0, [TePresento, QueEs, Promesa], ["es", "mitad"]) },
    { name: "Recorrido", shots: shotsOf(1, [DeCerca, Alimentador, Pantalla, Teclado, Bandeja], ["arriba", "al", "al", "y"], [2, 3]) },
    { name: "Velocidad", shots: shotsOf(2, [Velocidad, DobleCara], ["también"]) },
    { name: "Escaneo y fax", shots: shotsOf(3, [Escanear, Destinos, Fax], ["te", "además"]) },
    { name: "Truco", shots: shotsOf(4, [TrucoTitulo, ConClave, Teclea, NadieVe], ["mandas", "hasta", "así"]) },
    { name: "Celular", shots: shotsOf(5, [Celular, NFC, Conexion], ["en", "de"]) },
    { name: "Papel y tóner", shots: shotsOf(6, [Bandejas, Opcional, Toner], ["imprimes", "el"]) },
    { name: "Para quién", shots: shotsOf(7, [CasoOficinas, CasoConsultorios, CasoEmprendimientos, CasoCasa, Compacta], ["consultorios", "emprendimientos", "trabajar", "hace"], [1, 2, 3]) },
    { name: "Cierre", shots: shotsOf(8, [TeAyudamos, Comentarios, Siguenos], ["cuéntanos", "y"]) },
  ],
});

const wordFrame = (i: number, word: string, nth = 0) => {
  const hits = WORDS[i].filter((x) => bare(x.w) === word.toLowerCase());
  const w = hits[Math.min(nth, hits.length - 1)];
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "encendido", vol: 0.35 },
  { at: wordFrame(0, "m 320f"), file: "golpe", vol: 0.45 },
  { at: wordFrame(0, "imprime"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "copia"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "escanea"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "fax"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "nadie"), file: "llave", vol: 0.45 },
  { at: wordFrame(1, "arriba"), file: "zoom", vol: 0.35 },
  { at: wordFrame(1, "frente"), file: "zoom", vol: 0.35 },
  { at: wordFrame(1, "lado"), file: "zoom", vol: 0.35 },
  { at: wordFrame(1, "abajo"), file: "zoom", vol: 0.35 },
  { at: wordFrame(2, "34"), file: "papel", vol: 0.5 },
  { at: wordFrame(2, "dos"), file: "papel", vol: 0.5 },
  { at: wordFrame(3, "alimentador"), file: "papel", vol: 0.5 },
  { at: wordFrame(3, "escaneas"), file: "escaner", vol: 0.3, dur: 50 },
  { at: wordFrame(3, "correo"), file: "tap", vol: 0.55 },
  { at: wordFrame(3, "carpeta"), file: "tap", vol: 0.55 },
  { at: wordFrame(3, "usb"), file: "tap", vol: 0.55 },
  { at: wordFrame(3, "fax"), file: "telefono", vol: 0.3, dur: 45 },
  { at: wordFrame(4, "bloqueada"), file: "sello", vol: 0.55 },
  { at: wordFrame(4, "clave"), file: "teclas", vol: 0.4, dur: 30 },
  { at: wordFrame(4, "escribes"), file: "teclas", vol: 0.5, dur: 40 },
  { at: wordFrame(4, "escribes") + 40, file: "llave", vol: 0.55 },
  { at: wordFrame(5, "imprimir"), file: "whatsapp", vol: 0.35 },
  { at: wordFrame(5, "conecta"), file: "tap", vol: 0.6 },
  { at: wordFrame(5, "opcional"), file: "tap", vol: 0.5 },
  { at: wordFrame(6, "250"), file: "papel", vol: 0.45 },
  { at: wordFrame(6, "agregas"), file: "riser", vol: 0.3 },
  { at: wordFrame(6, "7000"), file: "monedas", vol: 0.3 },
  { at: wordFrame(7, "oficinas"), file: "golpe", vol: 0.35 },
  { at: wordFrame(7, "40 centímetros"), file: "lapiz", vol: 0.4 },
  { at: wordFrame(8, "cuéntanos"), file: "burbuja", vol: 0.55 },
  { at: wordFrame(8, "síguenos") + 10, file: "tap", vol: 0.7 },
  { at: Base.total - CONTACT_LEN + 8, file: "whatsapp", vol: 0.6 },
];

export const EdayM320 = {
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
