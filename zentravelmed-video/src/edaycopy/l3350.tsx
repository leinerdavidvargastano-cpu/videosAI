// EdayCopy Digital · Epson EcoTank L3350 product presentation (2026-12-15), same format as the Ricoh MP 5054 video.
// Data from Epson Latin America's official spec sheet (Catsheet_EcoTank_L3350_C11CL62301_2026-05-08.pdf, epson.com.co):
// colour ink-tank all-in-one (print, copy, scan), Wi-Fi; 11 ppm black / 6 ppm colour ISO, no warm-up; 5760 x 1440 dpi;
// included ink yields up to 3,600 black / 6,500 colour pages; 20 % faster and up to 20 % more compact than the L3250;
// Epson Smart Panel app with AI photo optimisation, AirPrint, Mopria; Heat-Free permanent head designed for the life of
// the printer; rear tray 100 sheets; recommended monthly volume up to 800 pages (duty cycle 5,000). No ADF, no automatic
// duplex, no screen: never claimed. Photos: Epson's official product photos in public/maquinas/l3350 (kept out of the
// repo), enlarged with Lanczos, cut out from their white background. No prices.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import voice from "../voiceover-eday-l3350.json";
import { Text3D } from "./insumos";
import { Center, Chip, clamp, Cue, EdayLogo, Escribenos, INK, label, makeLista, pop, Pregunta, timing, VoiceJson, wordTime } from "./lista";
import { BLUE, Card, Colibri, Counter, CYAN, DEEP, Tech, tx } from "./mp5054";

const RATE = 1.12;
const V = voice as unknown as VoiceJson;
const { W, startsAt, shotsOf, at } = timing(V, RATE);
const dir = "maquinas/l3350/";
const Cred: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 112, ...label(24, "rgba(255,255,255,0.85)"), background: "rgba(0,0,0,0.35)", padding: "4px 12px", borderRadius: 8 }}>Foto: Epson</div>
);

// The real printer (Epson's official photo, cut out) with a soft cyan glow so the black body reads on navy.
const Impresora: React.FC<{ x?: number; y?: number; w?: number; sweepAt?: number; a?: number; src?: string; ar?: number }> = ({ x = 540, y = 900, w = 900, sweepAt, a = 0, src = "recorte.png", ar = 806 / 1397 }) => {
  const f = useCurrentFrame();
  const h = w * ar;
  const url = staticFile(dir + src);
  const sw = sweepAt === undefined ? -1 : interpolate(f, [sweepAt, sweepAt + 30], [-0.4, 1.4], clamp);
  const p = interpolate(f, [a, a + 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 + (1 - p) * 60, width: w, height: h, opacity: p }}>
      <div style={{ position: "absolute", left: "-10%", right: "-10%", top: "10%", bottom: "-10%", background: "radial-gradient(rgba(92,200,255,0.35), rgba(92,200,255,0) 65%)" }} />
      <div style={{ position: "absolute", left: "-20%", right: "-20%", bottom: -h * 0.06, height: h * 0.12, borderRadius: "50%", background: "radial-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0) 70%)" }} />
      <Img src={url} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: "drop-shadow(0 0 2px rgba(190,230,255,0.9))" }} />
      {sw > -0.4 ? <div style={{ position: "absolute", inset: 0, WebkitMaskImage: `url(${url})`, WebkitMaskSize: "100% 100%", background: `linear-gradient(105deg, rgba(255,255,255,0) ${(sw - 0.15) * 100}%, rgba(255,255,255,0.45) ${sw * 100}%, rgba(255,255,255,0) ${(sw + 0.15) * 100}%)` }} /> : null}
    </div>
  );
};
// An official photo on its white studio background, shown as a rounded card with a slow push.
const Panel: React.FC<{ src: string; top: number; h?: number; a?: number; pos?: string; z?: [number, number] }> = ({ src, top, h = 640, a = 0, pos = "50% 50%", z = [1.0, 1.1] }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 12);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, height: h, borderRadius: 36, overflow: "hidden", background: "#FFFFFF", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", scale: String(0.9 + 0.1 * p), opacity: p }}>
      <Img src={staticFile(dir + src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(interpolate(f, [0, 240], z, clamp)), transformOrigin: pos }} />
    </div>
  );
};
const Gota: React.FC<{ x: number; y: number; c: string; a: number; s?: number }> = ({ x, y, c, a, s = 90 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 10);
  return <div style={{ position: "absolute", left: x, top: y + Math.sin((f + x) * 0.08) * 8, width: s, height: s, translate: "-50% -50%", scale: String(p), background: c, borderRadius: "50% 50% 50% 0", rotate: "-45deg", boxShadow: `0 0 30px ${c}88` }} />;
};

// ---------- 0 · Hook ----------
const Cine: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech>
      <Panel src="hoja.jpg" top={560} h={760} pos="50% 55%" z={[1.25, 1.05]} />
      <Center top={230} style={{ ...tx(66), opacity: pop(f, 2, 10) }}>¿Buscas una impresora</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", gap: 14 }}>
        {[["🏠 casa", "casa"], ["📚 tareas", "tareas"], ["💼 emprendimiento", "emprendimiento"]].map(([t, w], k) => (
          <div key={k} style={{ background: k === 2 ? CYAN : "#FFFFFF", color: INK, borderRadius: 16, padding: "10px 18px", ...label(36, INK), scale: String(pop(f, at(0, w) - 3, 8)) }}>{t}</div>
        ))}
      </div>
      <Cred />
    </Tech>
  );
};
const Presenta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech>
      <Center top={250} style={{ ...label(40, "#BFE3FF"), letterSpacing: 8, opacity: pop(f, 2, 8) }}>HOY TE PRESENTA</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <div style={{ background: "#FFFFFF", borderRadius: 40, padding: "24px 40px", boxShadow: "0 0 80px rgba(92,200,255,0.35)" }}>
          <EdayLogo width={380} />
        </div>
      </div>
      <Colibri x={880} y={430} size={190} a={4} from={[1300, 1300]} />
    </Tech>
  );
};
const Nombre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech>
      <Center top={190} style={{ ...label(50, "#3F8CFF"), letterSpacing: 14, opacity: pop(f, 0, 8) }}>EPSON · ECOTANK</Center>
      <Text3D text="L3350" y={360} size={190} color="#FFFFFF" side="#0A2A66" at={4} enter="flip" />
      <Center top={600} style={{ ...tx(54, CYAN), opacity: pop(f, 6, 8) }}>la nueva</Center>
      <Impresora y={1000} w={940} sweepAt={14} />
      <Cred />
    </Tech>
  );
};

// ---------- 1 · What it is ----------
const Presentacion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#0F2D6B">
      <Impresora y={480} w={780} sweepAt={10} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 18 }}>
        <div style={{ background: "#FFFFFF", borderRadius: 14, padding: "8px 18px", ...label(36, INK), scale: String(pop(f, at(1, "tinta") - 3, 8)) }}>💧 TINTA</div>
        <div style={{ background: "linear-gradient(90deg,#00AEEF,#EC008C,#FFD400)", borderRadius: 14, padding: "8px 18px", ...label(36, INK), scale: String(pop(f, at(1, "color") - 3, 8)) }}>🎨 A COLOR</div>
        <div style={{ background: CYAN, borderRadius: 14, padding: "8px 18px", ...label(36, INK), scale: String(pop(f, at(1, "wi‑fi") - 3, 8)) }}>📶 WI‑FI</div>
      </div>
      {[["🖨️", "Imprime", "imprime"], ["📄", "Copia", "copia"], ["🔍", "Escanea", "escanea"]].map(([e, t, w], k) => (
        <Card key={k} x={540} y={920 + k * 150} w={620} a={at(1, w) - 4} e={e} t={t} />
      ))}
      <Cred />
    </Tech>
  );
};

// ---------- 2 · Ink tanks ----------
const T21 = startsAt(2, ["y"])[1];
const Tanques: React.FC = () => {
  const f = useCurrentFrame();
  const aNo = at(2, "cartuchos") - 4;
  return (
    <Tech tint="#123A80">
      <Center top={180} style={{ ...tx(60), opacity: pop(f, 0, 8) }}>su gran diferencia</Center>
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% 0", display: "flex", alignItems: "center", gap: 18, scale: String(pop(f, aNo, 10)) }}>
        <div style={{ position: "relative", width: 110, height: 80, background: "#C9CED8", borderRadius: 10, border: "4px solid #8E97A8" }}>
          <div style={{ position: "absolute", left: -10, right: -10, top: 34, height: 10, background: "#E5412D", rotate: "-25deg", borderRadius: 5 }} />
        </div>
        <div style={tx(54, "#FF8A7A")}>sin cartuchos</div>
      </div>
      <Panel src="recarga.jpg" top={480} h={760} a={0} pos="45% 35%" z={[1.05, 1.2]} />
      <Chip text="💧 se recarga con botellas" x={540} y={1300} a={at(2, "botellas") - 3} bg={CYAN} fg={INK} size={44} />
      <Cred />
    </Tech>
  );
};
const Rinde: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T21;
  return (
    <Tech tint="#123A80">
      <Center top={180} style={{ ...tx(50), opacity: pop(f, 0, 8) }}>con la tinta incluida:</Center>
      <Counter to={3600} a={at(2, "3.600", t0) - 8} dur={20} top={270} size={150} />
      <Center top={430} style={{ ...tx(46, "#DDE3EA"), opacity: pop(f, at(2, "negro", t0) - 4, 8) }}>páginas en ⚫ negro</Center>
      <Counter to={6500} a={at(2, "6.500", t0) - 8} dur={20} top={520} size={150} color={CYAN} />
      <Center top={680} style={{ ...tx(46, CYAN), opacity: pop(f, at(2, "color", t0) - 4, 8) }}>páginas a 🎨 color</Center>
      <Impresora y={1030} w={860} src="recorte-botellas.png" ar={691 / 1638} a={4} />
      <Center top={1270} style={{ ...label(26, "#BFE3FF"), opacity: pop(f, at(2, "6.500", t0) + 8, 8) }}>hasta · rendimiento según Epson (ISO/IEC 24712)</Center>
      <Cred />
    </Tech>
  );
};

// ---------- 3 · Speed ----------
const T31 = startsAt(3, ["según"])[1];
const Velocidad: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#0E3A8C">
      <div style={{ position: "absolute", left: 90, top: 240, width: 420, textAlign: "center" }}>
        <div style={{ ...tx(220), scale: String(pop(f, at(3, "11 páginas") - 4, 10)) }}>11</div>
        <div style={{ ...tx(40), opacity: pop(f, at(3, "11 páginas") + 2, 8) }}>ppm en ⚫ negro</div>
      </div>
      <div style={{ position: "absolute", left: 570, top: 240, width: 420, textAlign: "center" }}>
        <div style={{ ...tx(220, CYAN), scale: String(pop(f, at(3, "6 a color") - 4, 10)) }}>6</div>
        <div style={{ ...tx(40, CYAN), opacity: pop(f, at(3, "6 a color") + 2, 8) }}>ppm a 🎨 color</div>
      </div>
      <Impresora y={900} w={760} />
      <Chip text="🔥 sin tiempo de calentamiento" x={540} y={1250} a={at(3, "sin") - 3} bg="#FFFFFF" fg={INK} size={44} />
      <Cred />
    </Tech>
  );
};
const Anterior: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T31;
  const aC = at(3, "compacta", t0) - 6;
  const sq = interpolate(f, [aC, aC + 16], [1, 0.8], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Tech tint="#0E3A8C">
      <Center top={180} style={{ ...label(36, "#BFE3FF"), letterSpacing: 6, opacity: pop(f, 0, 8) }}>VS. EL MODELO ANTERIOR, LA L3250</Center>
      <Center top={260} style={{ ...tx(190, CYAN), scale: String(pop(f, at(3, "20 %", t0) - 4, 12)) }}>+20 %</Center>
      <Center top={480} style={{ ...tx(58), opacity: pop(f, at(3, "rápida", t0) - 3, 8) }}>más rápida ⚡</Center>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 800, height: 470, border: `4px dashed rgba(92,200,255,${f > aC ? 0.6 : 0})`, borderRadius: 20 }} />
      <div style={{ scale: String(sq), transformOrigin: "540px 900px", position: "absolute", inset: 0 }}>
        <Impresora y={900} w={760} />
      </div>
      <Center top={1180} style={{ ...tx(54), opacity: pop(f, aC, 8) }}>y más compacta</Center>
      <Center top={1260} style={{ ...label(26, "#BFE3FF"), opacity: pop(f, 4, 8) }}>según Epson</Center>
    </Tech>
  );
};

// ---------- 4 · Quality ----------
const Calidad: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(4, "5760 × 1440");
  return (
    <Tech tint="#163C7E">
      <Center top={200} style={{ ...tx(130, "#FFFFFF"), scale: String(pop(f, a - 4, 12)) }}>5760 × 1440</Center>
      <Center top={360} style={{ ...tx(54, CYAN), opacity: pop(f, at(4, "puntos") - 3, 8) }}>puntos por pulgada</Center>
      <Gota x={300} y={560} c="#00AEEF" a={0} />
      <Gota x={440} y={530} c="#EC008C" a={4} />
      <Gota x={580} y={560} c="#FFD400" a={8} />
      <Gota x={720} y={530} c="#1A1A1A" a={12} />
      {[["📷", "Fotos", "fotos"], ["📚", "Tareas", "tareas"], ["🎨", "Diseños", "diseños"]].map(([e, t, w], k) => (
        <Card key={k} x={540} y={760 + k * 150} w={620} a={at(4, w) - 4} e={e} t={t} />
      ))}
      <Center top={1200} style={{ ...tx(50, "#FFD400"), opacity: pop(f, at(4, "colores") - 3, 8) }}>con colores vivos</Center>
    </Tech>
  );
};

// ---------- 5 · Phone ----------
const Celular: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#1A4AA8">
      <Center top={180} style={{ ...tx(60), opacity: pop(f, 0, 8) }}>imprime desde tu 📱 celular</Center>
      <Panel src="celular.jpg" top={300} h={760} pos="45% 60%" z={[1.0, 1.15]} />
      <Chip text="App Epson Smart Panel" x={540} y={1130} a={at(5, "smart") - 3} bg={BLUE} fg="#FFFFFF" size={46} />
      <Chip text="✨ IA que mejora tus fotos" x={540} y={1230} a={at(5, "inteligencia") - 3} bg="#FFFFFF" fg={INK} size={44} />
      <Center top={1300} style={{ ...label(26, "#BFE3FF"), opacity: pop(f, at(5, "fotos") , 8) }}>también compatible con AirPrint y Mopria</Center>
      <Cred />
    </Tech>
  );
};

// ---------- 6 · Reliable ----------
const Confiable: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#123A80">
      <Impresora y={430} w={760} sweepAt={8} />
      <Card x={540} y={790} w={900} a={at(6, "cabezal") - 4} e="🛡️" t="Cabezal Heat-Free" sub="diseñado para toda la vida útil" />
      <Card x={540} y={990} w={900} a={at(6, "bandeja") - 4} e="📄" t="Bandeja trasera" sub="hasta 100 hojas" />
      <Center top={1140} style={{ ...tx(90, CYAN), scale: String(pop(f, at(6, "100 hojas") - 3, 10)) }}>100 hojas</Center>
      <Cred />
    </Tech>
  );
};

// ---------- 7 · Who it is for ----------
const PARA = [
  { e: "🏠", t: "Hogar", w: "hogar" },
  { e: "🎒", t: "Estudiantes", w: "estudiantes" },
  { e: "💻", t: "Trabajo desde casa", w: "trabajo" },
  { e: "🛍️", t: "Pequeños emprendimientos", w: "pequeños" },
];
const ParaQuien: React.FC = () => {
  const f = useCurrentFrame();
  const a8 = at(7, "800") - 4;
  return (
    <Tech tint="#164497">
      <Center top={180} style={{ ...tx(68), scale: String(pop(f, 0, 12)) }}>¿Para quién es ideal?</Center>
      {PARA.map((x, k) => <Card key={k} x={540} y={370 + k * 165} w={900} a={at(7, x.w) - 4} e={x.e} t={x.t} />)}
      <div style={{ position: "absolute", left: 540, top: 1110, translate: "-50% -50%", textAlign: "center", scale: String(pop(f, a8, 10)) }}>
        <div style={tx(54, "#FFFFFF")}>hasta unas <span style={{ color: CYAN }}>800</span> páginas al mes</div>
        <div style={{ ...label(28, "#BFE3FF"), marginTop: 6 }}>volumen recomendado por Epson</div>
      </div>
      <Colibri x={940} y={1250} size={140} a={6} flip />
    </Tech>
  );
};

// ---------- 8 · Close ----------
const T81 = startsAt(8, ["edaycopy"])[1];
const BADGES = [
  { t: "🎨 a color", w: "color", x: 260, y: 360 },
  { t: "📄 imprime mucho", w: "mucho", x: 800, y: 360 },
  { t: "💧 sin cartuchos", w: "cartuchos", x: 540, y: 460 },
];
const Resumen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#164497">
      {BADGES.map((b, k) => (
        <div key={k} style={{ position: "absolute", left: b.x, top: b.y, translate: "-50% -50%", scale: String(pop(f, at(8, b.w) - 3, 9)), background: "rgba(6,18,46,0.85)", border: `3px solid ${CYAN}`, borderRadius: 20, padding: "14px 24px", ...tx(44), whiteSpace: "nowrap" }}>{b.t}</div>
      ))}
      <Impresora y={830} w={860} sweepAt={at(8, "epson") - 4} />
      <Center top={1120} style={{ ...label(40, "#3F8CFF"), letterSpacing: 8, opacity: pop(f, at(8, "epson") - 3, 8) }}>EPSON ECOTANK</Center>
      <Center top={1170} style={{ ...tx(100), opacity: pop(f, at(8, "l3350") - 3, 8) }}>L3350</Center>
      <Cred />
    </Tech>
  );
};
const Eday: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Tech tint="#1E4FB0">
      <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <div style={{ background: "#FFFFFF", borderRadius: 40, padding: "22px 36px", boxShadow: "0 0 70px rgba(92,200,255,0.35)" }}>
          <EdayLogo width={380} />
        </div>
      </div>
      <Impresora y={800} w={620} />
      <Colibri x={870} y={660} size={170} a={4} flip from={[1300, 1500]} />
      <Center top={1120} style={{ ...tx(50), opacity: pop(f, at(8, "asesoramos", T81) - 4, 8) }}>te asesoramos para que elijas</Center>
      <Center top={1190} style={{ ...tx(50, CYAN), opacity: pop(f, at(8, "ideal", T81) - 4, 8) }}>la impresora ideal para ti</Center>
    </Tech>
  );
};

// ---------- 9 · Question · 10 · Contact ----------
const Preg: React.FC = () => (
  <AbsoluteFill>
    <Pregunta q1="¿para qué usarías más" q2="tu impresora?" options={["📚 tareas", "📷 fotos", "💼 tu negocio"]} typed="para las tareas 📚" aType={at(9, "cuéntanos")} aBottom={at(9, "comentarios")} />
    <Chip text="➕ síguenos para ver más equipos" x={540} y={1345} a={at(9, "síguenos") - 2} bg={BLUE} fg="#FFFFFF" size={36} />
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
  folder: "eday-l3350",
  rate: RATE,
  listOf: 1,
  giftStep: 10,
  music: "music/tech.wav",
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Cine, Presenta, Nombre], ["hoy", "nueva"]) },
    { name: "Presentación", shots: shotsOf(1, [Presentacion]) },
    { name: "Tanques", shots: shotsOf(2, [Tanques, Rinde], ["y"]) },
    { name: "Velocidad", shots: shotsOf(3, [Velocidad, Anterior], ["según"]) },
    { name: "Calidad", shots: shotsOf(4, [Calidad]) },
    { name: "Celular", shots: shotsOf(5, [Celular]) },
    { name: "Confiable", shots: shotsOf(6, [Confiable]) },
    { name: "Para quién", shots: shotsOf(7, [ParaQuien]) },
    { name: "Cierre", shots: shotsOf(8, [Resumen, Eday], ["edaycopy"]) },
    { name: "Pregunta", shots: shotsOf(9, [Preg]) },
    { name: "Contacto", shots: shotsOf(10, [Contacto, Escribenos], ["contáctanos"]) },
  ],
});

const wt = wordTime(Base.starts, W, RATE);
export const L3350_CUES: Cue[] = [
  ...Base.cues,
  { t: 0.1, type: "riser" },
  { t: wt(0, "casa"), type: "pop" },
  { t: wt(0, "emprendimiento"), type: "pop" },
  { t: wt(0, "edaycopy"), type: "chime" },
  { t: wt(0, "epson"), type: "hit" },
  { t: wt(1, "color"), type: "pop" },
  { t: wt(1, "imprime"), type: "paper", from: "papel" },
  { t: wt(1, "escanea"), type: "x_escaner", from: "escaner" },
  { t: wt(2, "cartuchos"), type: "pop" },
  { t: wt(2, "recarga"), type: "whoosh" },
  { t: wt(2, "3.600"), type: "key", from: "teclas" },
  { t: wt(2, "6.500"), type: "key", from: "teclas" },
  { t: wt(3, "11 páginas"), type: "hit" },
  { t: wt(3, "calentamiento"), type: "pop" },
  { t: wt(3, "20 %"), type: "riser" },
  { t: wt(3, "compacta"), type: "whoosh" },
  { t: wt(4, "5760 × 1440"), type: "hit" },
  { t: wt(4, "fotos"), type: "pop" },
  { t: wt(4, "diseños"), type: "pop" },
  { t: wt(5, "celular"), type: "whoosh" },
  { t: wt(5, "inteligencia"), type: "chime" },
  { t: wt(6, "cabezal"), type: "pop" },
  { t: wt(6, "100 hojas"), type: "paper", from: "papel" },
  { t: wt(7, "hogar"), type: "pop" },
  { t: wt(7, "trabajo"), type: "pop" },
  { t: wt(7, "800"), type: "key", from: "teclas" },
  { t: wt(8, "color"), type: "pop" },
  { t: wt(8, "cartuchos"), type: "pop" },
  { t: wt(8, "epson"), type: "hit" },
  { t: wt(8, "edaycopy"), type: "chime" },
  { t: wt(9, "cuéntanos"), type: "key", from: "teclas" },
  { t: wt(10, "whatsapp"), type: "chime", from: "whatsapp" },
];

export const EdayL3350 = { total: Base.total, Component: Base.Component };

export const MiniEdayL3350: React.FC = () => (
  <Tech tint="#164497">
    <Center top={150} style={{ ...label(56, "#3F8CFF"), letterSpacing: 12 }}>EPSON ECOTANK</Center>
    <Center top={220} style={tx(210)}>L3350</Center>
    <Center top={460} style={tx(78, CYAN)}>sin cartuchos 💧</Center>
    <div style={{ position: "absolute", left: 540, top: 580, translate: "-50% 0", background: "#FFFFFF", borderRadius: 14, padding: "10px 26px", whiteSpace: "nowrap", ...label(44, INK) }}>🎨 imprime · copia · escanea</div>
    <Impresora y={1060} w={1000} src="recorte-botellas.png" ar={691 / 1638} a={-30} />
    <Colibri x={900} y={1430} size={200} a={-40} flip />
    <div style={{ position: "absolute", left: 40, top: 1700, background: "#FFFFFF", borderRadius: 26, padding: "12px 18px" }}>
      <EdayLogo width={210} />
    </div>
    <div style={{ position: "absolute", right: 30, top: 1860, ...label(24, "rgba(255,255,255,0.8)") }}>Foto: Epson</div>
  </Tech>
);
export { DEEP };
