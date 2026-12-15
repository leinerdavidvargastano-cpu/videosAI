// EdayCopy Digital · Ricoh MP 5054 product presentation (2026-12-15). User brief: a professional, informative
// commercial (not a hard sell), the machine as the star, real photos, 2D/3D graphics, blue EdayCopy palette, logo
// watermark the whole video, the hummingbird from the logo as a recurring mascot, tech corporate music, a question at
// the end. Data from Ricoh USA's official MP 5054 page (2026-12-15): 50 ppm B/W, first page 2.9 s, print up to
// 1200 x 1200 dpi, standard paper 1,200 sheets (2 x 550 + 100 bypass), max 4,700 with optional LCTs, SPDF scanning
// colour and B/W at 180 ipm, fax OPTIONAL, finishers and punch OPTIONAL. The user's script said fax is built in; the
// voice says it can be added. Photos: Ricoh's official product photos in public/maquinas/mp5054 (kept out of the repo);
// the front photo was upscaled and its invented text repainted as "MP 5054" / "RICOH". No prices.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { sans } from "../fonts";
import voice from "../voiceover-eday-mp5054.json";
import { Text3D } from "./insumos";
import { Center, Chip, clamp, Cue, EdayLogo, Escribenos, GREEN, INK, label, makeLista, pop, Pregunta, Sello, timing, VoiceJson, wordTime } from "./lista";

const RATE = 1.12;
const V = voice as unknown as VoiceJson;
const { W, startsAt, shotsOf, at } = timing(V, RATE);
export const BLUE = "#1E63D6";
export const CYAN = "#5CC8FF";
export const DEEP = "#06122E";
const dir = "maquinas/mp5054/";

export const tx = (size: number, color = "#FFFFFF", glow = true): React.CSSProperties => ({
  fontFamily: sans,
  fontWeight: 800,
  fontSize: size,
  color,
  lineHeight: 1.05,
  letterSpacing: size > 90 ? -1 : 0,
  textShadow: glow ? "0 4px 24px rgba(0,0,0,0.55)" : undefined,
});

// ---------- Shared pieces ----------
export const Tech: React.FC<{ children?: React.ReactNode; tint?: string }> = ({ children, tint = "#12347A" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, ${tint} 0%, ${DEEP} 75%)`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: -600, right: -600, top: 1180, height: 1400, transform: "perspective(900px) rotateX(68deg)", transformOrigin: "50% 0%", backgroundImage: "linear-gradient(rgba(92,200,255,0.22) 2px, transparent 2px), linear-gradient(90deg, rgba(92,200,255,0.22) 2px, transparent 2px)", backgroundSize: "90px 90px", backgroundPosition: `0 ${(f * 2) % 90}px`, opacity: 0.8, WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,0) 0%, #000 30%, #000 100%)" }} />
      {children}
    </AbsoluteFill>
  );
};
export const Credito: React.FC<{ t?: string }> = ({ t = "Foto: Ricoh" }) => (
  <div style={{ position: "absolute", right: 30, top: 112, ...label(24, "rgba(255,255,255,0.85)"), background: "rgba(0,0,0,0.35)", padding: "4px 12px", borderRadius: 8 }}>{t}</div>
);
// The real machine (Ricoh's official photo, cut out), with a floor shadow, a reflection and a light sweep.
const Maquina: React.FC<{ x?: number; y?: number; h?: number; sweepAt?: number; a?: number }> = ({ x = 540, y = 960, h = 1100, sweepAt, a = 0 }) => {
  const f = useCurrentFrame();
  const w = (h * 1182) / 2400;
  const src = staticFile(`${dir}recorte.png`);
  const sw = sweepAt === undefined ? -1 : interpolate(f, [sweepAt, sweepAt + 30], [-0.4, 1.4], clamp);
  const p = interpolate(f, [a, a + 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 + (1 - p) * 60, width: w, height: h, opacity: p }}>
      <div style={{ position: "absolute", left: "-30%", right: "-30%", bottom: -h * 0.035, height: h * 0.07, borderRadius: "50%", background: "radial-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0) 70%)" }} />
      <Img src={src} style={{ position: "absolute", left: 0, top: h, width: "100%", height: "100%", transform: "scaleY(-1)", opacity: 0.12, WebkitMaskImage: "linear-gradient(0deg, rgba(0,0,0,0) 70%, #000 100%)" }} />
      <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {sw > -0.4 ? <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${src})`, WebkitMaskSize: "100% 100%", background: `linear-gradient(105deg, rgba(255,255,255,0) ${(sw - 0.15) * 100}%, rgba(255,255,255,0.75) ${sw * 100}%, rgba(255,255,255,0) ${(sw + 0.15) * 100}%)` }} /> : null}
    </div>
  );
};
// A real photo with a slow cinematic push.
const Foto: React.FC<{ src: string; pos?: string; z?: [number, number]; dur?: number; style?: React.CSSProperties; fit?: "cover" | "contain" }> = ({ src, pos = "50% 50%", z = [1.04, 1.14], dur = 150, style, fit = "cover" }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", ...style }}>
      <Img src={staticFile(dir + src)} style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: pos, scale: String(interpolate(f, [0, dur], z, clamp)), transformOrigin: pos }} />
    </div>
  );
};
// The hummingbird from the EdayCopy logo: hovers, flutters and flies between points.
export const Colibri: React.FC<{ x: number; y: number; size?: number; a?: number; from?: [number, number]; flip?: boolean; fly?: number }> = ({ x, y, size = 200, a = 0, from, flip, fly = 20 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + fly], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const [fx, fy] = from ?? [x + (flip ? -700 : 700), y - 300];
  const cx = fx + (x - fx) * p;
  const cy = fy + (y - fy) * p - Math.sin(p * Math.PI) * 120 + Math.sin(f * 0.16) * 12;
  if (f < a) return null;
  return (
    <div style={{ position: "absolute", left: cx, top: cy, width: size, height: (size * 617) / 405, translate: "-50% -50%", transform: `scaleX(${flip ? -1 : 1}) rotate(${Math.sin(f * 0.16) * 4 - (1 - p) * 10}deg)`, filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.45))" }}>
      <Img src={staticFile("colibri.png")} style={{ width: "100%", height: "100%", transform: `scaleY(${1 + Math.sin(f * 2.3) * 0.035}) skewX(${Math.sin(f * 2.3) * 3}deg)`, transformOrigin: "60% 40%" }} />
    </div>
  );
};
export const Counter: React.FC<{ to: number; a: number; dur?: number; top: number; size?: number; color?: string; suffix?: string; dec?: number }> = ({ to, a, dur = 24, top, size = 260, color = "#FFFFFF", suffix = "", dec = 0 }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [a, a + dur], [0, to], { ...clamp, easing: Easing.out(Easing.cubic) });
  const kick = interpolate(f, [a + dur, a + dur + 4, a + dur + 10], [1, 1.1, 1], clamp);
  const txt = dec ? v.toFixed(dec).replace(".", ",") : Math.round(v).toLocaleString("es-CO");
  return <Center top={top} style={{ ...tx(size, color), scale: String(kick), opacity: f < a ? 0 : 1 }}>{txt}{suffix}</Center>;
};
export const Tag: React.FC<{ t: string; x: number; y: number; a: number; c?: string; size?: number }> = ({ t, x, y, a, c = "#FFB020", size = 30 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, a, 8)), background: c, color: INK, borderRadius: 10, padding: "6px 14px", ...label(size, INK), letterSpacing: 2 }}>{t}</div>;
};
export const Card: React.FC<{ x: number; y: number; w: number; a: number; e: string; t: string; sub?: string; tag?: string }> = ({ x, y, w, a, e, t, sub, tag }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 10);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, translate: "-50% -50%", scale: String(p), opacity: p > 0.02 ? 1 : 0, background: "rgba(255,255,255,0.09)", border: "2px solid rgba(92,200,255,0.55)", borderRadius: 28, padding: "22px 26px", backdropFilter: "blur(6px)", boxShadow: "0 18px 40px rgba(0,0,0,0.35)", display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ fontSize: 70 }}>{e}</div>
      <div>
        <div style={tx(46)}>{t}</div>
        {sub ? <div style={{ ...label(30, "#BFE3FF"), marginTop: 4 }}>{sub}</div> : null}
      </div>
      {tag ? <div style={{ marginLeft: "auto", background: "#FFB020", borderRadius: 10, padding: "6px 12px", ...label(24, INK), letterSpacing: 1 }}>{tag}</div> : null}
    </div>
  );
};

// ---------- 0 · Hook ----------
const T0 = startsAt(0, ["hoy", "la"]);
const Cine: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Foto src="oficina.jpg" pos="56% 45%" z={[1.25, 1.05]} dur={110} style={{ filter: `brightness(${interpolate(f, [0, 30], [0.25, 0.85], clamp)})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,18,46,0.85) 0%, rgba(6,18,46,0) 35%, rgba(6,18,46,0) 60%, rgba(6,18,46,0.9) 100%)" }} />
      <Center top={260} style={{ ...tx(70), opacity: pop(f, 4, 10) }}>¿Buscas una fotocopiadora</Center>
      <Center top={350} style={{ ...tx(70, CYAN), opacity: pop(f, at(0, "seguirle") - 4, 10) }}>que le siga el ritmo</Center>
      <Center top={440} style={{ ...tx(70), opacity: pop(f, at(0, "negocio") - 4, 10) }}>a tu negocio?</Center>
      <Credito />
    </AbsoluteFill>
  );
};
const Presenta: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T0[1];
  return (
    <Tech>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <div style={{ background: "#FFFFFF", borderRadius: 40, padding: "24px 40px", boxShadow: "0 0 80px rgba(92,200,255,0.35)" }}>
          <EdayLogo width={380} />
        </div>
      </div>
      <Center top={250} style={{ ...label(40, "#BFE3FF"), letterSpacing: 8, opacity: pop(f, 2, 8) }}>HOY TE PRESENTA</Center>
      <Colibri x={880} y={430} size={190} a={4} from={[1300, 1300]} />
      <Center top={820} style={{ ...tx(62), opacity: pop(f, at(0, "máquina", t0) - 4, 8) }}>una máquina pensada para</Center>
      <Center top={905} style={{ ...tx(78, CYAN), scale: String(pop(f, at(0, "grandes", t0) - 2, 10)) }}>grandes volúmenes</Center>
      <Center top={1000} style={{ ...tx(62), opacity: pop(f, at(0, "documentos", t0) - 4, 8) }}>de documentos 📄📄📄</Center>
    </Tech>
  );
};
const Nombre: React.FC = () => (
  <Tech>
    <Maquina y={1010} h={1060} sweepAt={14} a={0} />
    <Center top={160} style={{ ...label(54, "#E5412D"), letterSpacing: 14 }}>RICOH</Center>
    <Text3D text="MP 5054" y={300} size={170} color="#FFFFFF" side="#0A2A66" at={2} enter="flip" />
    <Credito />
  </Tech>
);

// ---------- 1 · What it is ----------
const FUNCS = [
  { e: "🖨️", t: "Imprime", w: "imprime" },
  { e: "📄", t: "Copia", w: "copia" },
  { e: "🔍", t: "Escanea a color", w: "escanea" },
];
const Presentacion: React.FC = () => {
  const f = useCurrentFrame();
  const aFax = at(1, "agregar") - 6;
  return (
    <Tech tint="#0F2D6B">
      <Maquina x={300} y={930} h={1000} sweepAt={20} />
      <div style={{ position: "absolute", left: 560, top: 300, width: 480, ...tx(50), opacity: pop(f, 0, 10) }}>Multifuncional láser</div>
      <div style={{ position: "absolute", left: 560, top: 430, scale: String(pop(f, at(1, "blanco") - 2, 8)), transformOrigin: "0 50%", background: "#FFFFFF", color: INK, borderRadius: 12, padding: "8px 18px", ...label(36, INK) }}>⬛ BLANCO Y NEGRO</div>
      {FUNCS.map((x, k) => {
        const a = at(1, x.w) - 4;
        const p = pop(f, a, 10);
        return (
          <div key={k} style={{ position: "absolute", left: 560, top: 520 + k * 150, width: 470, height: 120, borderRadius: 26, background: "rgba(255,255,255,0.1)", border: `2px solid ${CYAN}`, display: "flex", alignItems: "center", gap: 18, padding: "0 22px", scale: String(p), transformOrigin: "0 50%" }}>
            <div style={{ fontSize: 60 }}>{x.e}</div>
            <div style={tx(42)}>{x.t}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 560, top: 970, width: 470, height: 120, borderRadius: 26, border: "3px dashed #FFB020", display: "flex", alignItems: "center", gap: 18, padding: "0 22px", scale: String(pop(f, aFax, 10)), transformOrigin: "0 50%" }}>
        <div style={{ fontSize: 60 }}>📠</div>
        <div style={tx(42)}>Fax</div>
        <div style={{ marginLeft: "auto", background: "#FFB020", borderRadius: 10, padding: "6px 12px", ...label(24, INK) }}>OPCIONAL</div>
      </div>
      <Credito />
    </Tech>
  );
};

// ---------- 2 · Speed ----------
const T21 = startsAt(2, ["primera"])[1];
const Velocidad: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "50 páginas");
  return (
    <Tech tint="#0E3A8C">
      <Counter to={50} a={6} dur={Math.max(24, a + 12)} top={190} size={300} color={CYAN} />
      <Center top={500} style={{ ...tx(64), opacity: pop(f, at(2, "50 páginas") - 2, 8) }}>páginas por minuto</Center>
      <Center top={585} style={{ ...label(40, "#BFE3FF"), opacity: pop(f, at(2, "50 páginas") + 4, 8) }}>en blanco y negro</Center>
      <Maquina x={250} y={1050} h={620} />
      {Array.from({ length: 16 }, (_, k) => {
        const t0 = a - 4 + k * 3;
        const p = interpolate(f, [t0, t0 + 16], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
        if (p <= 0) return null;
        return <div key={k} style={{ position: "absolute", left: 360 + p * 520, top: 1000 - Math.sin(p * Math.PI) * 120 + (p > 0.98 ? -k * 6 : 0), width: 150, height: 200, translate: "-50% -50%", background: "#FFFFFF", borderRadius: 6, boxShadow: "0 6px 14px rgba(0,0,0,0.35)", rotate: `${(1 - p) * -30 + (random(`s${k}`) - 0.5) * 6}deg`, backgroundImage: "repeating-linear-gradient(180deg, transparent 0 22px, #C9CED8 22px 28px)", backgroundSize: "70% 100%", backgroundRepeat: "no-repeat", backgroundPosition: "50% 30px" }} />;
      })}
      <Credito />
    </Tech>
  );
};
const Primera: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "sale", T21) - 6;
  const t = interpolate(f, [a, a + 26], [0, 2.9], clamp);
  return (
    <Tech tint="#0E3A8C">
      <Center top={200} style={{ ...tx(64), opacity: pop(f, 0, 8) }}>la primera página sale en</Center>
      <div style={{ position: "absolute", left: 540, top: 680, translate: "-50% -50%", width: 400, height: 400, borderRadius: "50%", border: `14px solid ${CYAN}`, boxShadow: `0 0 60px ${CYAN}55`, background: "rgba(255,255,255,0.05)" }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 10, height: 160, background: "#FFFFFF", transformOrigin: "50% 0%", translate: "-50% 0", rotate: `${180 + (t / 5) * 360}deg`, borderRadius: 5 }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 34, height: 34, translate: "-50% -50%", borderRadius: 17, background: "#FFFFFF" }} />
      </div>
      <Center top={920} style={{ ...tx(110, CYAN), opacity: pop(f, at(2, "menos", T21) - 2, 8) }}>menos de 3 s</Center>
      <Center top={1050} style={{ ...label(30, "#BFE3FF"), opacity: pop(f, at(2, "menos", T21) + 6, 8) }}>(ficha oficial Ricoh: 2,9 s)</Center>
      <Chip text="🏢 oficinas" x={540} y={1170} a={at(2, "oficinas", T21) - 2} bg="#FFFFFF" fg={INK} size={44} />
      <Chip text="🖨️ centros de copiado" x={540} y={1270} a={at(2, "centros", T21) - 2} bg={CYAN} fg={INK} size={44} />
    </Tech>
  );
};

// ---------- 3 · Quality ----------
const Pagina: React.FC = () => (
  <div style={{ width: 600, height: 780, background: "#FFFFFF", padding: 44, boxSizing: "border-box" }}>
    <div style={{ ...label(46, "#111"), marginBottom: 14 }}>Informe mensual</div>
    {[1, 0.9, 0.95, 0.7].map((w, k) => <div key={k} style={{ height: 14, width: `${w * 100}%`, background: "#333", borderRadius: 3, marginBottom: 14 }} />)}
    <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 210, margin: "26px 0", borderBottom: "4px solid #111" }}>
      {[0.5, 0.75, 0.6, 0.95, 0.8].map((h, k) => <div key={k} style={{ flex: 1, height: `${h * 100}%`, background: `rgb(${40 + k * 30},${40 + k * 30},${40 + k * 30})` }} />)}
    </div>
    <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 22, color: "#222", lineHeight: 1.45 }}>Textos nítidos y detalles bien definidos, línea por línea, hasta la letra más pequeña.</div>
  </div>
);
const Calidad: React.FC = () => {
  const f = useCurrentFrame();
  const lx = interpolate(f, [10, 200], [-120, 140], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const ly = interpolate(f, [10, 200], [-150, 220], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <Tech tint="#163C7E">
      <Center top={170} style={{ ...tx(120, CYAN), scale: String(pop(f, at(3, "1200 × 1200") - 6, 12)) }}>1200 × 1200</Center>
      <Center top={320} style={{ ...tx(56), opacity: pop(f, at(3, "puntos") - 2, 8) }}>puntos por pulgada</Center>
      <div style={{ position: "absolute", left: 540, top: 860, translate: "-50% -50%", rotate: "-3deg", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", scale: String(pop(f, 0, 14) * 0.85) }}>
        <Pagina />
        <div style={{ position: "absolute", left: 300 + lx - 150, top: 390 + ly - 150, width: 300, height: 300, borderRadius: "50%", overflow: "hidden", border: "10px solid #1B1F2A", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", opacity: pop(f, 8, 10) }}>
          <div style={{ position: "absolute", left: 150 - (300 + lx) * 2.6, top: 150 - (390 + ly) * 2.6, transform: "scale(2.6)", transformOrigin: "0 0" }}>
            <Pagina />
          </div>
        </div>
      </div>
      <Chip text="textos y detalles bien definidos" x={540} y={1300} a={at(3, "textos") - 2} bg="#FFFFFF" fg={INK} size={40} />
    </Tech>
  );
};

// ---------- 4 · Paper ----------
const T41 = startsAt(4, ["con"])[1];
const BANDEJAS = [
  { t: "Bandeja 1", n: "550", w: "dos" },
  { t: "Bandeja 2", n: "550", w: "550" },
  { t: "Bandeja manual", n: "100", w: "manual" },
];
const Bandejas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#123A80">
      <Center top={190} style={{ ...label(40, "#BFE3FF"), letterSpacing: 8, opacity: pop(f, 0, 8) }}>DE FÁBRICA</Center>
      {BANDEJAS.map((b, k) => {
        const p = pop(f, at(4, b.w) - 4, 10);
        return (
          <div key={k} style={{ position: "absolute", left: 120, right: 120, top: 300 + k * 190, height: 150, borderRadius: 26, background: "linear-gradient(180deg, #F4F6FA, #D9DEE7)", border: "4px solid #9AA4B5", boxShadow: "0 12px 0 #6B7486", display: "flex", alignItems: "center", padding: "0 40px", translate: `${(1 - p) * -900}px 0`, opacity: p > 0.05 ? 1 : 0 }}>
            <div style={{ width: 150, height: 26, borderRadius: 13, background: "#8E97A8", marginRight: 30 }} />
            <div style={label(46, INK)}>{b.t}</div>
            <div style={{ marginLeft: "auto", ...tx(70, BLUE, false) }}>{b.n}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 120, right: 120, top: 880, height: 6, background: CYAN, scale: `${interpolate(f, [at(4, "1.200 hojas") - 8, at(4, "1.200 hojas") + 4], [0, 1], clamp)} 1` }} />
      <Counter to={1200} a={at(4, "1.200 hojas") - 6} dur={18} top={920} size={160} color={CYAN} />
      <Center top={1100} style={{ ...tx(54), opacity: pop(f, at(4, "1.200 hojas") + 8, 8) }}>hojas de fábrica</Center>
    </Tech>
  );
};
const Maximo: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(4, "4.700", T41);
  return (
    <AbsoluteFill style={{ background: DEEP }}>
      <Foto src="oficina.jpg" pos="62% 60%" z={[1.0, 1.12]} dur={200} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(6,18,46,0.92) 0%, rgba(6,18,46,0.35) 40%, rgba(6,18,46,0.2) 65%, rgba(6,18,46,0.85) 100%)" }} />
      <Center top={200} style={{ ...tx(58), opacity: pop(f, 0, 8) }}>con bandejas opcionales</Center>
      <Center top={275} style={{ ...tx(58, CYAN), opacity: pop(f, at(4, "gran", T41) - 2, 8) }}>de gran capacidad</Center>
      <Counter to={4700} a={a - 8} dur={24} top={380} size={210} color="#FFFFFF" />
      <Center top={600} style={{ ...tx(52), opacity: pop(f, a + 10, 8) }}>hojas como máximo</Center>
      <Tag t="CON ACCESORIOS OPCIONALES" x={540} y={700} a={a + 14} />
      <Colibri x={920} y={920} size={170} a={a - 2} flip from={[1300, 120]} />
      <Credito />
    </AbsoluteFill>
  );
};

// ---------- 5 · Scanning and finishing ----------
const T51 = startsAt(5, ["y"])[1];
const Escaner: React.FC = () => {
  const f = useCurrentFrame();
  const cyc = (f % 34) / 34;
  return (
    <Tech tint="#0F3A7A">
      <Center top={200} style={{ ...tx(66), opacity: pop(f, 0, 8) }}>escanea las 2 caras</Center>
      <Center top={290} style={{ ...tx(66, CYAN), opacity: pop(f, at(5, "sola") - 4, 8) }}>de una sola pasada</Center>
      <div style={{ position: "absolute", left: 140, right: 140, top: 560, height: 220, borderRadius: 30, background: "linear-gradient(180deg, #E9EDF3, #C9D0DB)", border: "4px solid #8E97A8" }} />
      <div style={{ position: "absolute", left: 460, width: 160, top: 610, height: 10, background: "#7CFFB2", boxShadow: "0 0 30px #7CFFB2", opacity: 0.6 + 0.4 * Math.sin(f * 0.8) }} />
      <div style={{ position: "absolute", left: 460, width: 160, top: 730, height: 10, background: "#7CFFB2", boxShadow: "0 0 30px #7CFFB2", opacity: 0.6 + 0.4 * Math.cos(f * 0.8) }} />
      <div style={{ position: "absolute", left: 180 + cyc * 720, top: 670, width: 180, height: 120, translate: "-50% -50%", background: "#FFFFFF", border: `3px solid ${INK}`, borderRadius: 6, backgroundImage: cyc > 0.5 ? `linear-gradient(90deg, ${BLUE} 0 30%, #EC008C 30% 60%, #FFD400 60%)` : "none", backgroundSize: "70% 26px", backgroundRepeat: "no-repeat", backgroundPosition: "50% 20px" }} />
      <Tag t="CARA A" x={330} y={850} a={10} c="#FFFFFF" />
      <Tag t="CARA B" x={750} y={850} a={14} c="#FFFFFF" />
      <Counter to={180} a={at(5, "180") - 6} dur={20} top={930} size={200} color={CYAN} />
      <Center top={1130} style={{ ...tx(52), opacity: pop(f, at(5, "imágenes") - 2, 8) }}>imágenes por minuto</Center>
      <Center top={1205} style={{ ...label(36, "#BFE3FF"), opacity: pop(f, at(5, "imágenes") + 6, 8) }}>a color o en blanco y negro</Center>
    </Tech>
  );
};
const Acabados: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T51;
  const aHub = at(5, "centralizas", t0) - 4;
  const hub = interpolate(f, [aHub, aHub + 14], [0, 1], clamp);
  const ICONS = ["💻", "📱", "🗂️", "🏢"];
  return (
    <Tech tint="#123A80">
      <Center top={150} style={{ ...label(38, "#BFE3FF"), letterSpacing: 8, opacity: pop(f, 0, 8) }}>ACABADOS OPCIONALES</Center>
      <div style={{ opacity: 1 - hub }}><Maquina x={540} y={880} h={600} a={0} /></div>
      <Card x={540} y={320} w={860} a={at(5, "grapado", t0) - 4} e="📎" t="Grapado" tag="OPCIONAL" />
      <Card x={540} y={500} w={860} a={at(5, "perforado", t0) - 4} e="🕳️" t="Perforado" tag="OPCIONAL" />
      <div style={{ opacity: hub }}>
        <Maquina x={540} y={960} h={420} />
        {ICONS.map((e, k) => {
          const ang = -Math.PI / 2 + (k - 1.5) * 0.75;
          const x = 540 + Math.cos(ang + Math.PI) * 0 + (k - 1.5) * 260;
          const y = 760 + Math.abs(k - 1.5) * 60 - 40;
          const p = interpolate((f - aHub - k * 3) % 30, [0, 30], [0, 1], clamp);
          return (
            <React.Fragment key={k}>
              <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
                <line x1={x} y1={y + 70} x2={540} y2={900} stroke={CYAN} strokeWidth={4} strokeDasharray="12 10" opacity={0.7} />
                <circle cx={x + (540 - x) * p} cy={y + 70 + (900 - y - 70) * p} r={10} fill="#FFFFFF" />
              </svg>
              <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", fontSize: 90, scale: String(pop(f, aHub + k * 3, 8)) }}>{e}</div>
            </React.Fragment>
          );
        })}
        <Center top={1220} style={{ ...tx(50), opacity: pop(f, at(5, "trabajo", t0) - 4, 8) }}>todo el trabajo documental</Center>
        <Center top={1290} style={{ ...tx(50, CYAN), opacity: pop(f, at(5, "empresa", t0) - 4, 8) }}>en un solo equipo</Center>
      </div>
    </Tech>
  );
};

// ---------- 6 · Who it is for ----------
const PARA = [
  { e: "📈", t: "Negocios", s: "que imprimen todos los días", w: "negocios" },
  { e: "👥", t: "Oficinas", s: "con varios usuarios", w: "oficinas" },
  { e: "🎓", t: "Colegios", s: "y universidades", w: "colegios" },
  { e: "🖨️", t: "Centros", s: "de copiado", w: "centros" },
];
const ParaQuien: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: DEEP }}>
      <Foto src="equipo.jpg" pos="50% 40%" z={[1.1, 1.2]} dur={300} style={{ filter: "blur(6px) brightness(0.45)" }} />
      <Center top={200} style={{ ...tx(68), scale: String(pop(f, 0, 12)) }}>¿Para quién es ideal?</Center>
      {PARA.map((x, k) => (
        <Card key={k} x={540} y={420 + k * 200} w={880} a={at(6, x.w) - 4} e={x.e} t={x.t} sub={x.s} />
      ))}
      <Colibri x={930} y={1250} size={150} a={6} flip />
      <Credito />
    </AbsoluteFill>
  );
};

// ---------- 7 · Close ----------
const T71 = startsAt(7, ["edaycopy"])[1];
const BADGES = [
  { t: "⚡ 50 ppm", w: "velocidad", x: 250, y: 470 },
  { t: "🎯 1200 dpi", w: "calidad", x: 830, y: 620 },
  { t: "📦 hasta 4.700 hojas*", w: "capacidad", x: 280, y: 780 },
];
const Resumen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#164497">
      <Maquina y={950} h={960} sweepAt={30} />
      <Center top={180} style={{ ...label(46, "#E5412D"), letterSpacing: 12, opacity: pop(f, 0, 8) }}>RICOH</Center>
      <Center top={240} style={{ ...tx(96), opacity: pop(f, 2, 10) }}>MP 5054</Center>
      {BADGES.map((b, k) => (
        <div key={k} style={{ position: "absolute", left: b.x, top: b.y, translate: "-50% -50%", scale: String(pop(f, at(7, b.w) - 3, 9)), background: "rgba(6,18,46,0.85)", border: `3px solid ${CYAN}`, borderRadius: 20, padding: "14px 24px", ...tx(42), whiteSpace: "nowrap" }}>{b.t}</div>
      ))}
      <Center top={1280} style={{ ...label(26, "#BFE3FF"), opacity: pop(f, at(7, "capacidad") + 6, 8) }}>*con bandejas opcionales</Center>
      <Credito />
    </Tech>
  );
};
const Eday: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#1E4FB0">
      <Maquina x={330} y={760} h={700} />
      <div style={{ position: "absolute", left: 590, top: 380, scale: String(pop(f, 0, 14)), transformOrigin: "0 0" }}>
        <div style={{ background: "#FFFFFF", borderRadius: 34, padding: "20px 28px", boxShadow: "0 0 70px rgba(92,200,255,0.35)" }}>
          <EdayLogo width={360} />
        </div>
      </div>
      <Colibri x={800} y={820} size={180} a={4} flip from={[1300, 1500]} />
      <Center top={1170} style={{ ...tx(50), opacity: pop(f, at(7, "ayudamos", T71) - 4, 8) }}>te ayudamos a encontrar</Center>
      <Center top={1240} style={{ ...tx(50, CYAN), opacity: pop(f, at(7, "solución", T71) - 4, 8) }}>la solución para tu negocio</Center>
      <Credito />
    </Tech>
  );
};

// ---------- 8 · Question · 9 · Contact ----------
const Preg: React.FC = () => (
  <AbsoluteFill>
    <Pregunta q1="¿qué valoras más" q2="en una fotocopiadora?" options={["⚡ velocidad", "🎯 calidad", "📦 capacidad de trabajo"]} typed="la capacidad 📦" aType={at(8, "cuéntanos")} aBottom={at(8, "comentarios")} />
    <Chip text="➕ síguenos para ver más máquinas" x={540} y={1345} a={at(8, "síguenos") - 2} bg={BLUE} fg="#FFFFFF" size={36} />
  </AbsoluteFill>
);
const Contacto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#1E4FB0">
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <div style={{ background: "#FFFFFF", borderRadius: 50, padding: "36px 54px", boxShadow: "0 0 90px rgba(92,200,255,0.45)" }}>
          <EdayLogo width={520} />
        </div>
      </div>
      <Colibri x={840} y={400} size={190} a={2} flip />
    </Tech>
  );
};

const Base = makeLista({
  voice: V,
  folder: "eday-mp5054",
  rate: RATE,
  listOf: 1,
  giftStep: 9,
  music: "music/tech.wav",
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Cine, Presenta, Nombre], ["hoy", "la"]) },
    { name: "Presentación", shots: shotsOf(1, [Presentacion]) },
    { name: "Velocidad", shots: shotsOf(2, [Velocidad, Primera], ["primera"]) },
    { name: "Calidad", shots: shotsOf(3, [Calidad]) },
    { name: "Capacidad", shots: shotsOf(4, [Bandejas, Maximo], ["con"]) },
    { name: "Funciones", shots: shotsOf(5, [Escaner, Acabados], ["y"]) },
    { name: "Para quién", shots: shotsOf(6, [ParaQuien]) },
    { name: "Cierre", shots: shotsOf(7, [Resumen, Eday], ["edaycopy"]) },
    { name: "Pregunta", shots: shotsOf(8, [Preg]) },
    { name: "Contacto", shots: shotsOf(9, [Contacto, Escribenos], ["contáctanos"]) },
  ],
});

const wt = wordTime(Base.starts, W, RATE);
export const MP5054_CUES: Cue[] = [
  ...Base.cues,
  { t: 0.1, type: "riser" },
  { t: wt(0, "negocio"), type: "pop" },
  { t: wt(0, "edaycopy"), type: "chime" },
  { t: wt(0, "grandes"), type: "pop" },
  { t: wt(0, "ricoh"), type: "hit" },
  { t: wt(1, "blanco"), type: "pop" },
  { t: wt(1, "imprime"), type: "pop" },
  { t: wt(1, "copia"), type: "pop" },
  { t: wt(1, "escanea"), type: "x_escaner", from: "escaner" },
  { t: wt(1, "agregar"), type: "pop" },
  { t: wt(2, "50 páginas"), type: "riser" },
  { t: wt(2, "minuto"), type: "paper", from: "papel" },
  { t: wt(2, "sale"), type: "x_latido", from: "latido" },
  { t: wt(2, "oficinas"), type: "pop" },
  { t: wt(2, "centros"), type: "pop" },
  { t: wt(3, "1200 × 1200"), type: "hit" },
  { t: wt(3, "textos"), type: "pop" },
  { t: wt(4, "dos"), type: "whoosh" },
  { t: wt(4, "550"), type: "whoosh" },
  { t: wt(4, "manual"), type: "whoosh" },
  { t: wt(4, "1.200 hojas"), type: "key", from: "teclas" },
  { t: wt(4, "4.700"), type: "hit" },
  { t: wt(5, "caras"), type: "x_escaner", from: "escaner" },
  { t: wt(5, "180"), type: "key", from: "teclas" },
  { t: wt(5, "grapado"), type: "pop" },
  { t: wt(5, "perforado"), type: "pop" },
  { t: wt(5, "centralizas"), type: "chime" },
  { t: wt(6, "negocios"), type: "pop" },
  { t: wt(6, "oficinas"), type: "pop" },
  { t: wt(6, "colegios"), type: "pop" },
  { t: wt(6, "centros"), type: "pop" },
  { t: wt(7, "velocidad"), type: "pop" },
  { t: wt(7, "calidad"), type: "pop" },
  { t: wt(7, "capacidad"), type: "pop" },
  { t: wt(7, "edaycopy"), type: "chime" },
  { t: wt(8, "cuéntanos"), type: "key", from: "teclas" },
  { t: wt(9, "whatsapp"), type: "chime", from: "whatsapp" },
];

export const EdayMP5054 = { total: Base.total, Component: Base.Component };

export const MiniEdayMP5054: React.FC = () => (
  <Tech tint="#164497">
    <Maquina x={560} y={1150} h={1100} a={-30} />
    <Center top={150} style={{ ...label(56, "#E5412D"), letterSpacing: 14 }}>RICOH</Center>
    <Center top={220} style={tx(190)}>MP 5054</Center>
    <Center top={440} style={tx(84, CYAN)}>50 páginas por minuto</Center>
    <div style={{ position: "absolute", left: 540, top: 590, translate: "-50% 0", background: "#FFFFFF", color: INK, borderRadius: 14, padding: "10px 26px", whiteSpace: "nowrap", ...label(44, INK) }}>⬛ láser blanco y negro</div>
    <Colibri x={900} y={820} size={220} a={-40} flip />
    <div style={{ position: "absolute", left: 40, top: 1700, background: "#FFFFFF", borderRadius: 26, padding: "12px 18px" }}>
      <EdayLogo width={210} />
    </div>
    <div style={{ position: "absolute", right: 30, top: 1860, ...label(24, "rgba(255,255,255,0.8)") }}>Foto: Ricoh</div>
  </Tech>
);
export { GREEN, Sello };
