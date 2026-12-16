// EdayCopy Digital · Ricoh IM C4500 y MP C4000 remanufacturadas (2026-12-16), desde el prompt del usuario.
// Fotos oficiales de Ricoh (página y folletos) en public/maquinas/c4500 y public/maquinas/mpc4000, fuera del repo.
// Regla de enseñanza: cada función se MUESTRA (archivo → hoja, gris vs color, hojas que entran al alimentador y
// salen como PDF al correo/carpeta, contadores de velocidad lado a lado, bandejas de fábrica vs opcionales).
// Sin mascota que hable (sin créditos de Higgsfield): el colibrí del logo vuela y se posa en su sitio al final.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-c4500.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { INK, outline } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const NAVY = "#0A1E4A";
const BLUE = "#1F6BFF";
const SKY = "#5CC8FF";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pic = (f: string) => staticFile(`maquinas/${f}`);
const pop = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: back });
const fade = (f: number, at: number, d = 8) => interpolate(f, [at, at + d], [0, 1], clamp);
const INSTAGRAM = "@edaycopy";
const IM = "IM C4500";
const MP = "MP C4000";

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
// Frame (inside the shot) of the nth time `word` is said after `from` (the shot's first word).
const wordIn = (i: number, word: string, from?: string, nth = 0) => {
  const ws = WORDS[i];
  const t0 = from ? ws.find((x) => bare(x.w) === from.toLowerCase())?.start ?? 0 : 0;
  const hits = ws.filter((x) => x.start >= t0 && bare(x.w) === word.toLowerCase());
  const w = hits[Math.min(nth, hits.length - 1)];
  return Math.max(0, Math.round((((w?.start ?? 0) - t0) / RATE) * 30));
};

// ---------- Building blocks ----------
// Official studio photo (white background) blended onto a light scene, with an optional light sweep.
const Product: React.FC<{ src: string; x?: number; y?: number; w?: number; h?: number; sweepAt?: number; push?: [number, number]; enter?: number }> = ({ src, x = 540, y = 1050, w = 900, h = 900, sweepAt, push = [1, 1.05], enter }) => {
  const f = useCurrentFrame();
  const sw = sweepAt === undefined ? -1 : interpolate(f, [sweepAt, sweepAt + 22], [-0.4, 1.4], clamp);
  const e = enter === undefined ? 1 : pop(f, enter, 12);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, scale: String(interpolate(f, [0, 150], push, clamp) * (0.6 + 0.4 * e)), opacity: e }}>
      <Img src={pic(src)} style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "multiply", filter: "brightness(1.05) contrast(1.05)" }} />
      {sw > -0.4 ? (
        <div style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", background: `linear-gradient(105deg, rgba(255,255,255,0) ${(sw - 0.15) * 100}%, rgba(255,255,255,0.95) ${sw * 100}%, rgba(255,255,255,0) ${(sw + 0.15) * 100}%)` }} />
      ) : null}
    </div>
  );
};
const LIGHT = "radial-gradient(circle at 50% 55%, #FFFFFF 0%, #E6EDF7 70%, #CCD8EA 100%)";
const DARK = `linear-gradient(180deg, #12306B 0%, ${NAVY} 60%, #050C22 100%)`;
// A real photo as a framed card over a blurred copy of itself (slow push-in). focus = objectPosition.
const PhotoCard: React.FC<{ src: string; y?: number; w?: number; h?: number; focus?: string; zoom?: [number, number] }> = ({ src, y = 1050, w = 960, h = 960, focus = "50% 50%", zoom = [1, 1.12] }) => {
  const f = useCurrentFrame();
  const p = pop(f, 0, 12);
  return (
    <AbsoluteFill style={{ background: "#0A1020" }}>
      <Img src={pic(src)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.45)", scale: "1.2" }} />
      <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", width: w, height: h, borderRadius: 36, overflow: "hidden", border: "10px solid #FFFFFF", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", scale: String(0.7 + 0.3 * p), background: "#FFFFFF" }}>
        <Img src={pic(src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: focus, scale: String(interpolate(f, [0, 150], zoom, clamp)), transformOrigin: focus }} />
      </div>
    </AbsoluteFill>
  );
};
// Label with a line that points at something on screen.
const Callout: React.FC<{ text: string; x: number; y: number; tx: number; ty: number; at: number; color?: string; dark?: boolean }> = ({ text, x, y, tx, ty, at, color = SKY, dark }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 9);
  const line = interpolate(f, [at, at + 8], [0, 1], clamp);
  const r = 26 + Math.sin(f / 5) * 6;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={tx} cy={ty} r={r * p} fill="none" stroke={color} strokeWidth={7} />
        <circle cx={tx} cy={ty} r={10 * p} fill={color} />
        <line x1={tx} y1={ty} x2={tx + (x - tx) * line} y2={ty + (y - ty) * line} stroke={color} strokeWidth={7} />
      </svg>
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p), background: color, ...label(56, dark ? "#FFFFFF" : INK), padding: "12px 28px", borderRadius: 18, border: `5px solid ${INK}`, whiteSpace: "nowrap", boxShadow: `0 10px 0 ${INK}` }}>{text}</div>
    </>
  );
};
const ModelTag: React.FC<{ name: string; x: number; y: number; at?: number; color?: string }> = ({ name, x, y, at = 0, color = BLUE }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, at, 10)), background: color, border: `6px solid ${INK}`, borderRadius: 20, padding: "10px 26px", boxShadow: `0 10px 0 ${INK}`, textAlign: "center" }}>
      <div style={{ ...label(30, "#CFE2FF"), letterSpacing: 6 }}>RICOH</div>
      <div style={label(62)}>{name}</div>
    </div>
  );
};
// A printed page: color or gray version of the same presentation.
const Sheet: React.FC<{ w?: number; gray?: boolean; style?: React.CSSProperties }> = ({ w = 420, gray, style }) => (
  <div style={{ width: w, height: w * 1.3, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 8, padding: w * 0.07, boxShadow: "0 16px 30px rgba(0,0,0,0.3)", filter: gray ? "grayscale(1)" : undefined, ...style }}>
    <div style={{ height: "34%", borderRadius: 6, background: "linear-gradient(160deg, #FF9A3C 0%, #E5412D 35%, #1B6FD1 70%, #0B2E5C 100%)" }} />
    <div style={{ display: "flex", alignItems: "flex-end", gap: w * 0.03, height: "30%", marginTop: "6%" }}>
      {[0.5, 0.8, 0.35, 0.95, 0.65].map((h, k) => (
        <div key={k} style={{ flex: 1, height: `${h * 100}%`, background: [CMYK.c, CMYK.m, CMYK.y, "#1E9E5A", "#1B6FD1"][k], borderRadius: 4 }} />
      ))}
    </div>
    {[0.9, 0.75, 0.82].map((x, k) => (
      <div key={k} style={{ width: `${x * 100}%`, height: w * 0.03, background: "#C9CED6", borderRadius: 4, marginTop: w * 0.035 }} />
    ))}
  </div>
);
// A plain text page (for scanning).
const TextPage: React.FC<{ w?: number; style?: React.CSSProperties }> = ({ w = 300, style }) => (
  <div style={{ width: w, height: w * 1.3, background: "#FFFFFF", border: `4px solid ${INK}`, borderRadius: 6, padding: w * 0.09, boxShadow: "0 10px 20px rgba(0,0,0,0.25)", ...style }}>
    <div style={{ width: "55%", height: w * 0.06, background: NAVY, borderRadius: 3 }} />
    {[0.95, 0.85, 0.9, 0.7, 0.92, 0.8, 0.6].map((x, k) => (
      <div key={k} style={{ width: `${x * 100}%`, height: w * 0.035, background: "#AEB7C6", borderRadius: 3, marginTop: w * 0.06 }} />
    ))}
  </div>
);
const Icon: React.FC<{ e: string; t: string; c: string; size?: number }> = ({ e, t, c, size = 1 }) => (
  <div style={{ background: c, border: `6px solid ${INK}`, borderRadius: 30 * size, padding: `${18 * size}px ${30 * size}px`, boxShadow: `0 ${10 * size}px 0 ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 * size, minWidth: 250 * size }}>
    <span style={{ fontSize: 96 * size }}>{e}</span>
    <span style={label(46 * size)}>{t}</span>
  </div>
);
const Counter: React.FC<{ to: number; at: number; dur?: number; size?: number; color?: string }> = ({ to, at, dur = 22, size = 230, color = "#FFFFFF" }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const kick = interpolate(f, [at + dur, at + dur + 4, at + dur + 10], [1, 1.12, 1], clamp);
  return <div style={{ ...big(size, color), scale: String(kick), textAlign: "center" }}>{v}</div>;
};

// ---------- 0. Hook ----------
const TRES = [
  { e: "🖨️", t: "imprimir", c: BLUE, w: "imprimir" },
  { e: "📑", t: "copiar", c: "#E5007E", w: "copiar" },
  { e: "📂", t: "digitalizar", c: "#0E9F6E", w: "digitalizar" },
];
const VariosEquipos: React.FC = () => {
  const f = useCurrentFrame();
  const sin = wordIn(0, "sin");
  const merge = interpolate(f, [sin, sin + 22], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#0A1020" }}>
      <Img src={pic("c4500/oficina.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% 50%", filter: `brightness(${0.75 - 0.35 * merge}) blur(${merge * 8}px)`, scale: String(interpolate(f, [0, 200], [1.15, 1.3], clamp)) }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,12,34,0.9) 0%, rgba(5,12,34,0.2) 40%, rgba(5,12,34,0.6) 100%)" }} />
      <Center top={170} style={big(100)}>¿tu empresa necesita…</Center>
      {TRES.map((x, k) => {
        const p = pop(f, wordIn(0, x.w) - 2, 10);
        const sx = (k - 1) * 340 * (1 - merge);
        const sy = 1050 + (k - 1) * 260 * (1 - merge) * 0;
        return (
          <div key={x.t} style={{ position: "absolute", left: 540 + sx, top: sy + (k - 1) * 0, translate: "-50% -50%", scale: String(p * (1 - 0.35 * merge)), opacity: 1 - merge * 0.85 }}>
            <Icon e={x.e} t={x.t} c={x.c} size={0.95} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 540, top: 1080, translate: "-50% -50%", width: 760, height: 760, opacity: merge, scale: String(0.5 + 0.5 * merge) }}>
        <Img src={pic("c4500/frente.jpg")} style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: 40, background: "#FFFFFF", border: "10px solid #FFFFFF" }} />
      </div>
      <Center top={1400} style={{ ...big(76, SKY), opacity: fade(f, sin) }}>¿sin varios equipos?</Center>
    </AbsoluteFill>
  );
};
const AlFinal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Product src="mpc4000/completa.jpg" x={300} y={980} w={560} h={700} enter={0} />
      <Product src="c4500/angulo.jpg" x={790} y={980} w={480} h={760} enter={4} />
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", fontFamily: serif, fontWeight: 900, fontSize: 420, color: BLUE, ...outline(16), rotate: `${Math.sin(f / 8) * 8}deg`, scale: String(pop(f, 8, 12)) }}>?</div>
      <Center top={230} style={big(96, NAVY)}>¿cuál de las dos</Center>
      <Center top={350} style={big(96, BLUE)}>te conviene?</Center>
      <div style={{ position: "absolute", left: 540, top: 1420, translate: "-50% -50%", scale: String(pop(f, wordIn(0, "final", "quédate") - 2, 10)), background: NAVY, color: "#FFFFFF", ...label(54), padding: "16px 40px", borderRadius: 22, border: `5px solid ${INK}` }}>⏳ te lo digo al final</div>
    </AbsoluteFill>
  );
};

// ---------- 1. Presentation ----------
const TePresenta: React.FC = () => {
  const f = useCurrentFrame();
  const sello = wordIn(1, "remanufacturados") - 2;
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <div style={{ position: "absolute", left: 540, top: 400, translate: "-50% -50%", background: "#FFFFFF", borderRadius: 40, padding: "30px 50px", scale: String(pop(f, 0, 12)) }}>
        <EdayLogo width={440} />
      </div>
      <Center top={700} style={{ ...big(80), opacity: fade(f, wordIn(1, "presenta") - 4) }}>te presenta</Center>
      <Center top={800} style={{ ...big(100, SKY), opacity: fade(f, wordIn(1, "dos") - 4) }}>dos equipos Ricoh</Center>
      <div style={{ position: "absolute", left: 540, top: 1200, translate: "-50% -50%", width: 460, height: 460, borderRadius: "50%", border: `14px solid ${SKY}`, outline: `6px solid ${INK}`, background: NAVY, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", scale: String(interpolate(f, [sello, sello + 6, sello + 12], [2.4, 0.92, 1], clamp)), opacity: fade(f, sello, 4), rotate: "-8deg" }}>
        <div style={{ ...label(40, SKY), letterSpacing: 8 }}>EQUIPOS</div>
        <div style={{ ...label(66), margin: "10px 0" }}>REMANU-</div>
        <div style={label(66)}>FACTURADOS</div>
      </div>
    </AbsoluteFill>
  );
};
const Productividad: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0A1020" }}>
      <Img src={pic("c4500/oficina.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 50%", scale: String(interpolate(f, [0, 130], [1.0, 1.18], clamp)) }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,12,34,0.85) 0%, rgba(5,12,34,0) 38%)" }} />
      <Center top={200} style={big(96)}>productividad</Center>
      <Center top={320} style={{ ...big(96, SKY), scale: String(pop(f, wordIn(1, "otro", "para") - 2, 10)) }}>a otro nivel</Center>
    </AbsoluteFill>
  );
};
const Dupla: React.FC = () => {
  const mp = wordIn(1, "mp c4000", "im c4500");
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Product src="c4500/angulo.jpg" x={290} y={920} w={460} h={720} enter={0} sweepAt={4} />
      <Product src="mpc4000/completa.jpg" x={770} y={920} w={560} h={720} enter={mp - 2} sweepAt={mp + 4} />
      <ModelTag name={IM} x={290} y={1370} at={2} />
      <ModelTag name={MP} x={770} y={1370} at={mp} color="#0E4FCB" />
      <Center top={260} style={{ ...label(64, BLUE), letterSpacing: 10 }}>RICOH</Center>
      <Center top={340} style={big(80, NAVY)}>multifuncionales a color</Center>
    </AbsoluteFill>
  );
};

// ---------- 2. Tour of the parts ----------
const PorPartes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Product src="c4500/frente.jpg" x={540} y={1060} w={900} h={1100} push={[1, 1.15]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: interpolate(f, [0, 40], [500, 1600], clamp), height: 10, background: SKY, boxShadow: `0 0 40px 14px ${SKY}`, opacity: 0.8 }} />
      <Center top={200} style={big(110, NAVY)}>por partes</Center>
    </AbsoluteFill>
  );
};
const Alimentador: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="c4500/alimentador-panel.jpg" y={1080} w={980} h={900} focus="50% 20%" />
    <Center top={170} style={big(100)}>arriba</Center>
    <Callout text="alimentador automático" x={540} y={1440} tx={640} ty={760} at={4} />
  </AbsoluteFill>
);
const Panel: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="c4500/panel.jpg" y={1060} w={980} h={760} />
    <Center top={170} style={big(100)}>al frente</Center>
    <Callout text="panel de control" x={540} y={1440} tx={540} ty={1050} at={4} />
  </AbsoluteFill>
);
const Bandejas: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="mpc4000/frente.jpg" y={1080} w={760} h={1260} focus="50% 85%" zoom={[1.15, 1.3]} />
    <Center top={150} style={big(100)}>abajo</Center>
    <Callout text="bandejas de papel" x={540} y={1460} tx={560} ty={1330} at={4} />
  </AbsoluteFill>
);
const Salida: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [10, 40], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill>
      <PhotoCard src="c4500/alimentador-panel.jpg" y={1080} w={980} h={900} focus="20% 95%" zoom={[1.2, 1.3]} />
      <div style={{ position: "absolute", left: 360 + out * 120, top: 1180 + out * 120, translate: "-50% -50%", rotate: `${-10 + out * 12}deg`, scale: String(0.4 + out * 0.3), opacity: fade(f, 8, 4) }}>
        <Sheet w={300} />
      </div>
      <Center top={170} style={big(100)}>en el centro</Center>
      <Callout text="salida de documentos" x={540} y={1460} tx={330} ty={1180} at={wordIn(2, "salida", "y") - 4} />
    </AbsoluteFill>
  );
};

// ---------- 3. Color and 3-in-1 ----------
const ArchivoAPapel: React.FC = () => {
  const f = useCurrentFrame();
  const go = wordIn(3, "sale");
  const out = interpolate(f, [go - 6, go + 18], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #E8F1FF 0%, #FFFFFF 100%)" }}>
      {/* laptop with the file on screen */}
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%", scale: String(pop(f, 0, 12)) }}>
        <div style={{ width: 700, height: 440, background: "#1A2233", borderRadius: "24px 24px 0 0", border: `8px solid ${INK}`, padding: 24, display: "flex", justifyContent: "center" }}>
          <div style={{ scale: "0.62", transformOrigin: "top center" }}><Sheet w={420} /></div>
        </div>
        <div style={{ width: 820, height: 34, marginLeft: -60, background: "#C9D2E0", border: `8px solid ${INK}`, borderRadius: "0 0 24px 24px" }} />
      </div>
      {/* the same page, printed */}
      <div style={{ position: "absolute", left: 540, top: 720 + out * 700, translate: "-50% -50%", scale: String(0.6 + out * 0.4), opacity: out, rotate: `${-6 + out * 6}deg` }}>
        <Sheet w={400} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1100, translate: "-50% -50%", ...big(120, BLUE), opacity: out, scale: String(out) }}>↓</div>
      <Center top={160} style={big(96, NAVY)}>a color</Center>
      <Center top={270} style={{ ...big(80, BLUE), opacity: fade(f, wordIn(3, "blanco") - 2) }}>y en blanco y negro</Center>
    </AbsoluteFill>
  );
};
const GrisVsColor: React.FC = () => {
  const f = useCurrentFrame();
  const c = wordIn(3, "color", "una");
  const p = interpolate(f, [c - 6, c + 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#F2F5FA" }}>
      <div style={{ position: "absolute", left: 290, top: 1050, translate: "-50% -50%", rotate: "-4deg", scale: String(pop(f, 0, 10)) }}>
        <Sheet w={420} gray />
      </div>
      <div style={{ position: "absolute", left: 790, top: 1050, translate: "-50% -50%", rotate: "4deg", scale: String(pop(f, c - 8, 10)) }}>
        <Sheet w={420} />
      </div>
      <div style={{ position: "absolute", left: 290, top: 1460, translate: "-50% -50%", ...label(64, "#6B7280") }}>en gris</div>
      <div style={{ position: "absolute", left: 790, top: 1460, translate: "-50% -50%", ...label(64, BLUE), opacity: p }}>a color</div>
      <Center top={220} style={big(90, NAVY)}>¿cuál se entiende</Center>
      <Center top={330} style={big(90, BLUE)}>mejor?</Center>
    </AbsoluteFill>
  );
};
const TresEnUno: React.FC = () => {
  const f = useCurrentFrame();
  const words = ["imprimen", "copian", "escanean"];
  const inn = wordIn(3, "desde", "además");
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Product src="c4500/frente.jpg" x={540} y={1130} w={560} h={900} />
      {TRES.map((x, k) => {
        const at = wordIn(3, words[k], "además") - 2;
        const t = interpolate(f, [inn, inn + 14], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
        const x0 = 180 + k * 360;
        return (
          <div key={k} style={{ position: "absolute", left: x0 + (540 - x0) * t, top: 520 + 600 * t, translate: "-50% -50%", scale: String(pop(f, at, 9) * (1 - 0.8 * t)), opacity: 1 - t }}>
            <Icon e={x.e} t={["imprime", "copia", "escanea"][k]} c={x.c} size={0.8} />
          </div>
        );
      })}
      <Center top={170} style={big(96, NAVY)}>3 en 1</Center>
      <Center top={290} style={{ ...big(76, BLUE), opacity: fade(f, inn + 6) }}>un solo equipo</Center>
    </AbsoluteFill>
  );
};

// ---------- 4. Speed (side by side, same clock) ----------
const Velocidad: React.FC = () => {
  const f = useCurrentFrame();
  const a = wordIn(4, "cuarenta");
  const b = wordIn(4, "cuarenta", undefined, 1);
  const col = (k: number, name: string, ppm: number, at: number, color: string) => {
    // Same clock for both stacks (from the first number), so the 45 grows faster than the 40.
    const n = Math.min(19, Math.max(0, Math.floor(((f - a) * ppm) / 520)));
    return (
      <div style={{ position: "absolute", left: k ? 560 : 40, top: 420, width: 480, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 }}>
        <div style={{ background: color, border: `6px solid ${INK}`, borderRadius: 20, padding: "8px 22px", ...label(50), boxShadow: `0 8px 0 ${INK}` }}>{name}</div>
        <div style={{ marginTop: 30 }}><Counter to={ppm} at={at} size={230} color={k ? SKY : "#FFFFFF"} /></div>
        <div style={label(40, "#BFD3F2")}>páginas por minuto</div>
        <div style={{ position: "relative", width: 300, height: 600, marginTop: 50 }}>
          {Array.from({ length: n }, (_, j) => (
            <div key={j} style={{ position: "absolute", left: 0, bottom: j * 30, width: 300, height: 24, background: "#FFFFFF", border: `3px solid ${INK}`, borderRadius: 3 }} />
          ))}
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={170} style={big(96)}>¿qué tan rápido?</Center>
      {col(0, MP, 40, a, "#0E4FCB")}
      {col(1, IM, 45, b, BLUE)}
      <div style={{ position: "absolute", left: 540, top: 1000, width: 6, height: 700, background: "rgba(255,255,255,0.25)" }} />
    </AbsoluteFill>
  );
};

// ---------- 5. Scanning ----------
const FajoEntra: React.FC = () => {
  const f = useCurrentFrame();
  const pasa = wordIn(5, "pasa");
  return (
    <AbsoluteFill style={{ background: "#0A1020" }}>
      <Img src={pic("c4500/alimentador-panel.jpg")} style={{ position: "absolute", left: -200, top: 560, width: 1480, height: 1160, objectFit: "cover", objectPosition: "50% 20%" }} />
      {Array.from({ length: 6 }, (_, k) => {
        const drop = interpolate(f, [wordIn(5, "fajo") - 6 + k * 2, wordIn(5, "alimentador") + k * 2], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const feed = interpolate(f, [pasa + k * 9, pasa + k * 9 + 10], [0, 1], clamp);
        return (
          <div key={k} style={{ position: "absolute", left: 720 - feed * 420, top: 260 + drop * 560 - k * 10, translate: "-50% -50%", rotate: `${-14 + drop * 10}deg`, opacity: 1 - feed, scale: String(0.75 - feed * 0.2) }}>
            <TextPage w={330} />
          </div>
        );
      })}
      <Center top={140} style={big(90)}>el fajo de hojas</Center>
      <Center top={250} style={{ ...big(76, SKY), opacity: fade(f, pasa) }}>una por una</Center>
    </AbsoluteFill>
  );
};
const AArchivo: React.FC = () => {
  const f = useCurrentFrame();
  const correo = wordIn(5, "correo", "y");
  const carpeta = wordIn(5, "carpeta", "y");
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #E8F1FF 0%, #FFFFFF 100%)" }}>
      {Array.from({ length: 4 }, (_, k) => {
        const t = interpolate(f, [k * 7, k * 7 + 18], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
        return (
          <div key={k} style={{ position: "absolute", left: 200 + t * 340, top: 900 - Math.sin(t * Math.PI) * 220, translate: "-50% -50%", scale: String(0.6 - t * 0.4), opacity: 1 - t * 0.9 }}>
            <TextPage w={300} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 600, top: 880, translate: "-50% -50%", width: 300, height: 380, background: "#FFFFFF", border: `8px solid ${INK}`, borderRadius: 18, display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 30, scale: String(pop(f, 6, 10)), boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
        <div style={{ background: "#E5412D", color: "#FFFFFF", ...label(70), padding: "6px 22px", borderRadius: 12 }}>PDF</div>
      </div>
      <Center top={180} style={big(90, NAVY)}>cada página…</Center>
      <Center top={290} style={{ ...big(90, BLUE), opacity: fade(f, wordIn(5, "archivo", "y") - 4) }}>un archivo</Center>
      <div style={{ position: "absolute", left: 300, top: 1260, translate: "-50% -50%", scale: String(pop(f, correo - 2, 10)) }}><Icon e="✉️" t="correo" c={BLUE} size={0.85} /></div>
      <div style={{ position: "absolute", left: 780, top: 1260, translate: "-50% -50%", scale: String(pop(f, carpeta - 2, 10)) }}><Icon e="📁" t="carpeta" c="#0E9F6E" size={0.85} /></div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M600 1090 Q 420 1120 320 ${1140}`} stroke={BLUE} strokeWidth={8} fill="none" strokeDasharray="20 16" opacity={fade(f, correo - 6)} />
        <path d={`M600 1090 Q 760 1120 780 ${1140}`} stroke="#0E9F6E" strokeWidth={8} fill="none" strokeDasharray="20 16" opacity={fade(f, carpeta - 6)} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------- 6. Panel and paper ----------
const PanelTablet: React.FC = () => {
  const f = useCurrentFrame();
  const tap = wordIn(6, "táctil");
  const pressed = Math.floor(Math.max(0, f - tap) / 14) % 3;
  return (
    <AbsoluteFill>
      <PhotoCard src="c4500/panel.jpg" y={980} w={1000} h={640} zoom={[1, 1.08]} />
      <div style={{ position: "absolute", left: [380, 540, 700][pressed], top: [880, 880, 1000][pressed], fontSize: 150, rotate: "-20deg", opacity: fade(f, tap), translate: "-20% 0" }}>👆</div>
      <Center top={160} style={big(90)}>panel a color</Center>
      <Callout text={'táctil de 10,1"'} x={540} y={1420} tx={540} ty={1100} at={wordIn(6, "10,1") - 4} dark color={BLUE} />
      <div style={{ position: "absolute", left: 540, top: 290, translate: "-50% -50%", ...label(54, "#FFFFFF"), opacity: fade(f, wordIn(6, "im c4500") - 2), background: "rgba(10,30,74,0.85)", padding: "10px 30px", borderRadius: 16 }}>en la {IM}</div>
    </AbsoluteFill>
  );
};
const DeFabrica: React.FC = () => {
  const f = useCurrentFrame();
  const m = wordIn(6, "manual", "y");
  const tray = (k: number) => {
    const at = wordIn(6, "bandejas", "y") - 2 + k * 6;
    const n = Math.round(interpolate(f, [at, at + 24], [0, 550], { ...clamp, easing: Easing.out(Easing.cubic) }));
    return (
      <div key={k} style={{ position: "absolute", left: 140, top: 520 + k * 330, width: 600, height: 280, background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 18, scale: String(pop(f, at, 10)), overflow: "hidden" }}>
        {Array.from({ length: Math.ceil(n / 55) }, (_, j) => (
          <div key={j} style={{ position: "absolute", left: 40, right: 40, bottom: 26 + j * 18, height: 13, background: "#F4F7FC", border: `2px solid #9AA7BA`, borderRadius: 2 }} />
        ))}
        <div style={{ position: "absolute", right: 24, top: 16, ...label(64, NAVY) }}>{n}</div>
        <div style={{ position: "absolute", left: 230, top: 14, width: 140, height: 14, borderRadius: 7, background: "#C7D0DD" }} />
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #E8F1FF 0%, #FFFFFF 100%)" }}>
      <Center top={180} style={big(96, NAVY)}>de fábrica</Center>
      <Center top={290} style={{ ...big(72, BLUE) }}>las dos traen</Center>
      {tray(0)}
      {tray(1)}
      <div style={{ position: "absolute", left: 790, top: 700, width: 230, height: 70, background: "#FFFFFF", border: `7px solid ${INK}`, borderRadius: 14, rotate: "-12deg", scale: String(pop(f, m - 4, 10)) }} />
      <div style={{ position: "absolute", left: 905, top: 860, translate: "-50% -50%", ...label(48, NAVY), textAlign: "center", opacity: fade(f, m - 2) }}>bandeja<br />manual</div>
      <Center top={1240} style={{ ...big(80, NAVY), opacity: fade(f, wordIn(6, "quinientas", "y")) }}>2 × 550 hojas</Center>
    </AbsoluteFill>
  );
};
const Opcionales: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="c4500/con-accesorios.jpg" y={1060} w={1000} h={900} />
    <Center top={170} style={big(96)}>¿imprimes más?</Center>
    <Callout text="bandejas opcionales" x={540} y={1460} tx={810} ty={1230} at={wordIn(6, "agregar", "si") - 2} />
  </AbsoluteFill>
);

// ---------- 7. Why ----------
const Caso: React.FC<{ e: string; t: string; c: string; children?: React.ReactNode }> = ({ e, t, c, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${c} 0%, ${NAVY} 80%)` }}>
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%", fontSize: 330, scale: String(pop(f, 0, 10)) }}>{e}</div>
      {children}
      <Center top={1060} style={{ ...big(92), scale: String(pop(f, 3, 10)), padding: "0 60px" }}>{t}</Center>
    </AbsoluteFill>
  );
};
const CasoEmpresas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Caso e="🏢" t="empresas que imprimen mucho" c="#1F4FB8">
      {Array.from({ length: 12 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 140 + (k % 2) * 700, bottom: 260 + Math.floor(k / 2) * 26, width: 140, height: 20, background: "#FFFFFF", border: `3px solid ${INK}`, opacity: fade(f, k * 2, 3) }} />
      ))}
    </Caso>
  );
};
const CasoOficinas: React.FC = () => <Caso e="📊" t="presentaciones a color" c="#B8327F" />;
const CasoColegios: React.FC = () => <Caso e="🏫" t="colegios" c="#1E8E5A" />;
const CasoNegocios: React.FC = () => <Caso e="🗂️" t="digitalizar todos los días" c="#C77A00" />;
const MarcaDiferencia: React.FC = () => {
  const f = useCurrentFrame();
  const ws = ["productividad", "calidad", "orden"];
  return (
    <AbsoluteFill style={{ background: "#0A1020" }}>
      <Img src={pic("c4500/oficina.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "45% 50%", filter: "brightness(0.55)", scale: String(interpolate(f, [0, 150], [1.2, 1.05], clamp)) }} />
      {ws.map((w, k) => (
        <div key={w} style={{ position: "absolute", left: 540, top: 520 + k * 170, translate: "-50% -50%", scale: String(pop(f, wordIn(7, w, "cuando") - 2, 10)), background: [BLUE, "#0E4FCB", SKY][k], border: `6px solid ${INK}`, borderRadius: 22, padding: "12px 40px", boxShadow: `0 10px 0 ${INK}`, ...label(70, k === 2 ? INK : "#FFFFFF") }}>
          ✓ {w}
        </div>
      ))}
      <Center top={1150} style={{ ...big(84), opacity: fade(f, wordIn(7, "adecuado", "cuando") - 4) }}>el equipo adecuado</Center>
      <Center top={1260} style={{ ...big(84, SKY), opacity: fade(f, wordIn(7, "marca", "cuando") - 2) }}>marca la diferencia</Center>
    </AbsoluteFill>
  );
};

// ---------- 8. Which one (the promised answer) ----------
const ROWS = [
  { t: "imprime", w: "imprimen" },
  { t: "copia", w: "copian" },
  { t: "escanea", w: "escanean" },
  { t: "a color", w: "color" },
  { t: "doble cara", w: "doble" },
];
const Comparacion: React.FC = () => {
  const f = useCurrentFrame();
  const vel = wordIn(8, "velocidad");
  return (
    <AbsoluteFill style={{ background: DARK }}>
      <Center top={150} style={big(88)}>¿cuál te conviene?</Center>
      <div style={{ position: "absolute", left: 60, right: 60, top: 330, display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", rowGap: 18, columnGap: 14 }}>
        <div />
        <div style={{ ...label(44), textAlign: "center", background: "#0E4FCB", borderRadius: 16, padding: "10px 0", border: `5px solid ${INK}` }}>{MP}</div>
        <div style={{ ...label(44), textAlign: "center", background: BLUE, borderRadius: 16, padding: "10px 0", border: `5px solid ${INK}` }}>{IM}</div>
        {ROWS.map((r) => {
          const at = wordIn(8, r.w, "las") - 2;
          return (
            <React.Fragment key={r.t}>
              <div style={{ ...label(54), opacity: fade(f, at), paddingTop: 10 }}>{r.t}</div>
              {[0, 1].map((k) => (
                <div key={k} style={{ textAlign: "center", fontSize: 70, scale: String(pop(f, at + k * 2, 8)) }}>✅</div>
              ))}
            </React.Fragment>
          );
        })}
        <div style={{ ...label(54, "#FFD400"), opacity: fade(f, vel - 4), paddingTop: 18 }}>velocidad</div>
        {[40, 45].map((v, k) => (
          <div key={v} style={{ textAlign: "center", ...big(96, "#FFD400"), scale: String(pop(f, vel + k * 4, 10)) }}>{v}</div>
        ))}
      </div>
      <Center top={1470} style={{ ...label(46, "#BFD3F2"), opacity: fade(f, vel + 6) }}>páginas por minuto</Center>
    </AbsoluteFill>
  );
};
const Depende: React.FC = () => {
  const f = useCurrentFrame();
  const needle = interpolate(f, [wordIn(8, "depende", "por"), wordIn(8, "depende", "por") + 40], [-60, 50], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: LIGHT }}>
      <Center top={200} style={big(92, NAVY)}>no hay una mejor</Center>
      <Center top={310} style={big(92, BLUE)}>para todos</Center>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M 190 1250 A 350 350 0 0 1 890 1250" stroke="#C9D4E6" strokeWidth={60} fill="none" />
        <path d="M 190 1250 A 350 350 0 0 1 890 1250" stroke={BLUE} strokeWidth={60} fill="none" strokeDasharray="1100" strokeDashoffset={1100 - 1100 * ((needle + 90) / 180)} />
        <g transform={`rotate(${needle} 540 1250)`}>
          <line x1={540} y1={1250} x2={540} y2={960} stroke={INK} strokeWidth={18} strokeLinecap="round" />
        </g>
        <circle cx={540} cy={1250} r={36} fill={INK} />
      </svg>
      <Center top={1300} style={{ ...big(84, NAVY), opacity: fade(f, wordIn(8, "cuánto", "por") - 4) }}>¿cuánto imprime</Center>
      <Center top={1400} style={{ ...big(84, BLUE), opacity: fade(f, wordIn(8, "empresa", "por") - 4) }}>tu empresa?</Center>
    </AbsoluteFill>
  );
};

// ---------- 9. Close ----------
const TeAyudamos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #DCE6F3 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 10)) }}>
        <EdayLogo width={400} />
      </div>
      <Center top={560} style={big(72, NAVY)}>te ayudamos a encontrar</Center>
      <Center top={660} style={big(76, BLUE)}>la solución que necesitas</Center>
      <Product src="c4500/angulo.jpg" x={300} y={1150} w={420} h={660} enter={6} />
      <Product src="mpc4000/completa.jpg" x={770} y={1150} w={540} h={660} enter={10} />
    </AbsoluteFill>
  );
};
const Comentarios: React.FC = () => (
  <AbsoluteFill style={{ background: DARK }}>
    <Center top={220} style={big(96)}>¿cuál se adapta</Center>
    <Center top={340} style={big(96, SKY)}>a tu negocio?</Center>
    <CommentBubble text="tengo una papelería, ¿cuál me sirve? 🤔" user="papeleria_envigado" y={680} at={wordIn(9, "déjanos", "cuál")} width={880} tilt={-2} />
    <CommentBubble text="en el colegio sacamos muchas guías 📚" user="coordinacion_bello" y={960} at={wordIn(9, "déjanos", "cuál") + 14} width={820} tilt={2} />
    <CommentBubble text="¡hagan un video de escaneo masivo!" user="archivo_contable" y={1240} at={wordIn(9, "próximo", "cuál") - 4} width={860} tilt={-1} />
  </AbsoluteFill>
);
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
      <Center top={1200} style={big(86, SKY)}>más equipos</Center>
      <Center top={1310} style={big(86)}>y consejos de impresión</Center>
    </AbsoluteFill>
  );
};

// Contact card over everything after the last word. The logo's hummingbird flies in and lands in its place.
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
      <Img
        src={staticFile("edaycopy-colibri/colibri-logo.png")}
        style={{ position: "absolute", left: 300 * s + (1 - t) * 520, top: (1 - t) * -360 + bob, width: 440 * s, height: 690 * s, rotate: `${(1 - t) * -18}deg`, scale: String(1 + (1 - t) * 0.4) }}
      />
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
      <Center top={720} style={big(92)}>¡Contáctanos y</Center>
      <Center top={830} style={big(92, SKY)}>solicita información!</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1040, display: "flex", flexDirection: "column", alignItems: "center", gap: 34, opacity: fade(f, 10) }}>
        <div style={{ background: "#25D366", borderRadius: 30, padding: "18px 48px", ...label(64), boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={{ background: "linear-gradient(90deg, #F58529, #DD2A7B, #8134AF)", borderRadius: 30, padding: "18px 48px", ...label(64), boxShadow: "0 12px 0 #5B1F7A" }}>Instagram {INSTAGRAM}</div>
        <div style={label(44, "#BFD0EA")}>{EDAY_CONTACT.web}</div>
      </div>
    </AbsoluteFill>
  );
};

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-c4500",
  rate: RATE,
  listOf: 1,
  giftStep: 9,
  music: "music/tech.mp3",
  Badge: () => null,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", right: 30, top: 40, opacity: 0.85, pointerEvents: "none", background: "rgba(255,255,255,0.92)", borderRadius: 16, padding: "6px 10px" }}>
        <EdayLogo width={100} />
      </div>
    ),
    highlight: SKY,
    captionBox: "rgba(10,20,50,0.85)",
    base: INK,
  },
  cycle: ["cut", "whip", "zoom", "slide", "cut", "iris", "whip", "flash"],
  steps: [
    { name: "Gancho", shots: shotsOf(0, [VariosEquipos, AlFinal], ["quédate"]) },
    { name: "Presentación", shots: shotsOf(1, [TePresenta, Productividad, Dupla], ["para", "im c4500"]) },
    { name: "Recorrido", shots: shotsOf(2, [PorPartes, Alimentador, Panel, Bandejas, Salida], ["arriba", "al", "abajo", "y"], [2, 3, 4]) },
    { name: "Color y tres en uno", shots: shotsOf(3, [ArchivoAPapel, GrisVsColor, TresEnUno], ["una", "además"]) },
    { name: "Velocidad", shots: [{ C: Velocidad }] },
    { name: "Escaneo", shots: shotsOf(5, [FajoEntra, AArchivo], ["y"]) },
    { name: "Panel y papel", shots: shotsOf(6, [PanelTablet, DeFabrica, Opcionales], ["y", "si"]) },
    { name: "Por qué", shots: shotsOf(7, [CasoEmpresas, CasoOficinas, CasoColegios, CasoNegocios, MarcaDiferencia], ["oficinas", "colegios", "negocios", "cuando"], [1, 2, 3]) },
    { name: "Cuál elegir", shots: shotsOf(8, [Comparacion, Depende], ["por"]) },
    { name: "Cierre", shots: shotsOf(9, [TeAyudamos, Comentarios, Siguenos], ["cuál", "y"]) },
  ],
});

const wordFrame = (i: number, word: string, nth = 0) => {
  const hits = WORDS[i].filter((x) => bare(x.w) === word.toLowerCase());
  const w = hits[Math.min(nth, hits.length - 1)];
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "encendido", vol: 0.35 },
  { at: wordFrame(0, "imprimir"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "copiar"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "digitalizar"), file: "tap", vol: 0.55 },
  { at: wordFrame(0, "sin"), file: "riser", vol: 0.3 },
  { at: wordFrame(0, "final"), file: "latido", vol: 0.45 },
  { at: wordFrame(1, "remanufacturados"), file: "sello", vol: 0.55 },
  { at: wordFrame(1, "im c4500"), file: "camara", vol: 0.45 },
  { at: wordFrame(1, "mp c4000"), file: "camara", vol: 0.45 },
  { at: wordFrame(2, "arriba"), file: "zoom", vol: 0.35 },
  { at: wordFrame(2, "frente"), file: "zoom", vol: 0.35 },
  { at: wordFrame(2, "abajo"), file: "zoom", vol: 0.35 },
  { at: wordFrame(2, "salida"), file: "papel", vol: 0.5 },
  { at: wordFrame(3, "sale"), file: "papel", vol: 0.55 },
  { at: wordFrame(3, "color", 1), file: "golpe", vol: 0.4 },
  { at: wordFrame(3, "desde"), file: "zoom", vol: 0.4 },
  { at: wordFrame(4, "cuarenta"), file: "papel", vol: 0.5 },
  { at: wordFrame(4, "cuarenta", 1), file: "papel", vol: 0.5 },
  { at: wordFrame(5, "fajo"), file: "papel", vol: 0.5 },
  { at: wordFrame(5, "pasa"), file: "escaner", vol: 0.3, dur: 50 },
  { at: wordFrame(5, "correo"), file: "tap", vol: 0.55 },
  { at: wordFrame(5, "carpeta"), file: "tap", vol: 0.55 },
  { at: wordFrame(6, "táctil"), file: "tap", vol: 0.6 },
  { at: wordFrame(6, "bandejas"), file: "papel", vol: 0.45 },
  { at: wordFrame(6, "agregar"), file: "golpe", vol: 0.4 },
  { at: wordFrame(7, "productividad"), file: "sello", vol: 0.35 },
  { at: wordFrame(7, "calidad"), file: "sello", vol: 0.35 },
  { at: wordFrame(7, "orden"), file: "sello", vol: 0.35 },
  { at: wordFrame(8, "velocidad"), file: "golpe", vol: 0.5 },
  { at: wordFrame(8, "depende"), file: "riser", vol: 0.3 },
  { at: wordFrame(9, "déjanos"), file: "burbuja", vol: 0.55 },
  { at: wordFrame(9, "síguenos") + 10, file: "tap", vol: 0.7 },
  { at: Base.total - CONTACT_LEN + 8, file: "whatsapp", vol: 0.6 },
];

export const EdayC4500 = {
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
