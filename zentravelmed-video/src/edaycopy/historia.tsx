// EdayCopy Digital · "La historia de EdayCopy" (2026-12-14). User request: tell the company's story, empathise with
// the viewer and show how hard it was and how it grew little by little. Facts come only from what the owners told us:
// Eduardo was a copier technician in Bogotá, some days there was not enough to eat, a borrowed fax and a handwritten
// sheet offering service to companies; then in Medellín a small copier in a school and a few rental machines, clients
// asking for Eduardo by name and referring others; Dayana sold toner online and wrote to companies one by one on
// WhatsApp; the name is Eduardo + Dayana, blue is her favourite colour, "Digital" because she digitised documents then;
// registered at the Cámara de Comercio in October 2019; the pandemic closed the schools and the copy business. No money
// figures, no suppliers, clients or family details. People are cartoon toys, not photos.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { ChatBubble, PhoneMockup } from "../efectos/efectos";
import { hand } from "../estilos/papel";
import voice from "../voiceover-eday-historia.json";
import { OWNER, TECH, Text3D } from "./insumos";
import {
  big, Center, Chip, clamp, CMYK, Cue, Dark, EdayLogo, Escena, Escribenos, GREEN, INK, label, makeLista, pop, Pregunta,
  Sello, timing, VoiceJson, wordTime,
} from "./lista";

const RATE = 1.1;
const V = voice as unknown as VoiceJson;
const { W, startsAt, shotsOf, at } = timing(V, RATE);
const SEPIA = "radial-gradient(circle at 50% 40%, #F3E6CC 0%, #CDB48A 95%)";
const WARM = "radial-gradient(circle at 50% 40%, #FFF4E0 0%, #F6D9A8 95%)";
const NAVY = "radial-gradient(circle at 50% 40%, #1D3A78 0%, #070D1F 80%)";
const BLUE = "#1E63D6";

const Emoji: React.FC<{ e: string; x: number; y: number; size: number; a: number; rot?: number; style?: React.CSSProperties }> = ({ e, x, y, size, a, rot = 0, style }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", fontSize: size, scale: String(pop(f, a, 10)), rotate: `${rot}deg`, ...style }}>{e}</div>;
};
// Paper grain over the "back then" scenes.
const Grano: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: "radial-gradient(circle, rgba(0,0,0,0) 55%, rgba(60,35,10,0.35) 100%)", opacity: 0.9 + 0.1 * Math.sin(f * 0.7) }} />;
};
const Era: React.FC<{ t: string; a?: number }> = ({ t, a = 0 }) => <Chip text={t} x={540} y={250} a={a} bg={INK} fg="#F3E6CC" size={46} />;

// ---------- 0 · Hook ----------
const Gancho: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [at(0, "casi") - 4, at(0, "nada") + 14], [0.3, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: SEPIA }}>
      <Center top={250} style={{ ...label(64, "#7A2E12"), letterSpacing: 8, scale: String(pop(f, 0, 10)) }}>ASÍ EMPEZÓ</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", scale: String(pop(f, at(0, "edaycopy") - 4, 14)) }}>
        <div style={{ background: "#FFFFFF", borderRadius: 44, padding: "28px 44px", boxShadow: "0 20px 40px rgba(60,35,10,0.3)" }}>
          <EdayLogo width={460} />
        </div>
      </div>
      <Center top={830} style={{ ...big(90, INK), opacity: pop(f, at(0, "casi") - 4, 10) }}>…con casi nada</Center>
      <div style={{ position: "absolute", left: 540, top: 1130, translate: "-50% -50%", fontSize: 300, scale: String(g * pop(f, at(0, "casi") - 6, 12)) }}>🌱</div>
      <div style={{ position: "absolute", left: 380, right: 380, top: 1270, height: 26, borderRadius: "50%", background: "#5A3A1A", opacity: pop(f, at(0, "casi") - 6, 10) }} />
      <Grano />
    </AbsoluteFill>
  );
};

// ---------- 1 · Bogotá ----------
const T1 = startsAt(1, ["hubo", "con", "así"]);
const Bogota: React.FC = () => (
  <AbsoluteFill>
    <Escena env="noche" person={{ ...TECH, anim: "work" }} copier={{ paper: 1 }} />
    <Era t="AL PRINCIPIO" />
    <Chip text="📍 Bogotá" x={540} y={390} a={at(1, "bogotá") - 2} bg={CMYK.y} size={64} />
    <Chip text="🔧 Eduardo, técnico de fotocopiadoras" x={540} y={520} a={at(1, "técnico") - 2} size={46} />
  </AbsoluteFill>
);
const Hambre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: SEPIA }}>
      <Center top={260} style={{ ...big(80, INK), scale: String(pop(f, 0, 12)) }}>hubo días…</Center>
      <Center top={370} style={{ ...big(70, "#7A2E12"), opacity: pop(f, at(1, "no", T1[1]) - 2, 10) }}>en que no alcanzaba</Center>
      <Center top={465} style={{ ...big(70, "#7A2E12"), opacity: pop(f, at(1, "comer", T1[1]) - 4, 10) }}>ni para comer</Center>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 520, height: 520, borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 30px 60px rgba(60,35,10,0.35), inset 0 0 0 40px #F1ECE2", scale: String(pop(f, 4, 14)) }} />
      <Emoji e="🍴" x={200} y={900} size={200} a={8} rot={-10} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", ...label(46, "#B9AE9A"), opacity: pop(f, 20, 20) }}>vacío</div>
      <Grano />
    </AbsoluteFill>
  );
};
const Fax: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T1[2];
  const aHoja = at(1, "hoja", t0);
  const aEmp = at(1, "empresas", t0);
  const into = interpolate(f, [aEmp - 14, aEmp + 2], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: SEPIA }}>
      <Chip text="📠 un fax prestado" x={540} y={260} a={at(1, "fax", t0) - 2} bg={INK} fg="#F3E6CC" size={58} />
      <div style={{ position: "absolute", left: 540, top: 820 - into * 200, translate: "-50% -50%", width: 620, padding: "40px 44px", background: "#FFFDF5", rotate: `${-4 + into * 4}deg`, scale: String(pop(f, aHoja - 4, 12) * (1 - into * 0.6)), boxShadow: "0 20px 40px rgba(60,35,10,0.3)", fontFamily: hand, fontWeight: 700, color: "#1B2A6B", lineHeight: 1.15 }}>
        <div style={{ fontSize: 76 }}>Servicio técnico</div>
        <div style={{ fontSize: 60 }}>de fotocopiadoras</div>
        <div style={{ height: 4, background: "#1B2A6B", opacity: 0.6, margin: "18px 0" }} />
        <div style={{ fontSize: 50 }}>Reparamos su máquina ✓</div>
        <div style={{ fontSize: 50 }}>Llámenos</div>
      </div>
      <Center top={1120} style={{ ...label(54, "#7A2E12"), opacity: pop(f, at(1, "mano", t0) - 2, 8) }}>✍️ escrita a mano</Center>
      {[0, 1, 2, 3].map((k) => {
        const a = aEmp + k * 5;
        const p = interpolate(f, [a, a + 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return p > 0 ? (
          <div key={k} style={{ position: "absolute", left: 540 + (k - 1.5) * 240 * p, top: 620 - p * 260, translate: "-50% -50%", width: 90, height: 120, background: "#FFFDF5", border: "3px solid #1B2A6B", rotate: `${(k - 1.5) * 20 * p}deg`, opacity: 1 - interpolate(f, [a + 18, a + 26], [0, 1], clamp) }} />
        ) : null;
      })}
      {[0, 1, 2, 3].map((k) => (
        <Emoji key={k} e="🏢" x={180 + k * 240} y={1270} size={140} a={aEmp + 8 + k * 4} />
      ))}
      <Grano />
    </AbsoluteFill>
  );
};
const Clientes: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(1, "clientes", T1[3]);
  return (
    <AbsoluteFill style={{ background: SEPIA }}>
      <Center top={260} style={{ ...big(80, INK), scale: String(pop(f, 0, 12)) }}>así llegaron</Center>
      <Center top={370} style={{ ...big(92, GREEN), scale: String(pop(f, a - 4, 12)) }}>los primeros clientes</Center>
      {[0, 1, 2].map((k) => (
        <React.Fragment key={k}>
          <Emoji e="🏢" x={250 + k * 290} y={850} size={200} a={6 + k * 6} />
          <Emoji e="✅" x={320 + k * 290} y={760} size={90} a={a + k * 5} />
        </React.Fragment>
      ))}
      <Grano />
    </AbsoluteFill>
  );
};

// ---------- 2 · Medellín ----------
const T2 = startsAt(2, ["los"])[1];
const Colegio: React.FC = () => {
  const f = useCurrentFrame();
  const aP = at(2, "papelerías");
  const aC = at(2, "colegios");
  return (
    <AbsoluteFill style={{ background: WARM }}>
      <Chip text="📍 Medellín" x={540} y={260} a={0} bg={CMYK.y} size={64} />
      <Center top={400} style={{ ...big(66, INK), opacity: pop(f, at(2, "cuantas") - 2, 8) }}>unas cuantas fotocopiadoras</Center>
      <Emoji e="🏪" x={300} y={760} size={280} a={aP - 4} />
      <Emoji e="🖨️" x={410} y={890} size={120} a={aP + 2} />
      <Center top={950} style={{ left: 60, right: 540, ...label(52, INK), opacity: pop(f, aP, 8) }}>papelerías</Center>
      <Emoji e="🏫" x={780} y={760} size={280} a={aC - 4} />
      <Emoji e="🖨️" x={890} y={890} size={120} a={aC + 2} />
      <Center top={950} style={{ left: 540, right: 60, ...label(52, INK), opacity: pop(f, aC, 8) }}>colegios</Center>
    </AbsoluteFill>
  );
};
const Referidos: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "cada", T2);
  return (
    <AbsoluteFill>
      <Escena env="menta" person={{ ...TECH, anim: "work" }} copier={{ paper: 1 }} />
      <Chip text="☎️ “que venga Eduardo”" x={540} y={260} a={at(2, "eduardo", T2) - 2} size={56} />
      {[0, 1, 2, 3].map((k) => (
        <React.Fragment key={k}>
          <Emoji e="🧑‍💼" x={170 + k * 250} y={440} size={110} a={a + k * 7} />
          {k < 3 ? <div style={{ position: "absolute", left: 230 + k * 250, top: 420, ...label(60, INK), opacity: pop(f, a + k * 7 + 4, 6) }}>➜</div> : null}
        </React.Fragment>
      ))}
      <Center top={530} style={{ ...big(60, INK), opacity: pop(f, a + 4, 8) }}>cada cliente traía a otro</Center>
    </AbsoluteFill>
  );
};

// ---------- 3 · Dayana ----------
const Dayana: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #E8F7EE 0%, #BFE8CF 100%)" }}>
      <Chip text="🛒 Dayana vendía tóner por internet" x={540} y={240} a={0} bg="#FFFFFF" size={44} />
      <PhoneMockup y={850} scale={0.72} header={<span>Empresas 💬</span>}>
        <ChatBubble me text="Hola 👋 somos EdayCopy Digital" at={at(3, "escribía") - 2} typing />
        <ChatBubble me text="¿Le ayudamos con su fotocopiadora?" at={at(3, "empresas") + 4} typing />
        <ChatBubble text="¡Sí! ¿Tienen tóner?" at={at(3, "whatsapp")} />
      </PhoneMockup>
      <Chip text="una por una ☝️" x={830} y={420} a={at(3, "una") - 2} bg={CMYK.y} size={44} rot={6} />
      <Center top={1330} style={{ ...big(66, GREEN), scale: String(pop(f, at(3, "solo") - 2, 10)) }}>solo ganas + constancia 💪</Center>
    </AbsoluteFill>
  );
};

// ---------- 4 · The name ----------
const Letras: React.FC<{ word: string; keep: [number, number]; y: number; merge: number; dir: 1 | -1; a: number }> = ({ word, keep, y, merge, dir, a }) => {
  const f = useCurrentFrame();
  const n = word.length;
  return (
    <>
      {Array.from(word).map((c, k) => {
        const kept = k >= keep[0] && k < keep[1];
        const x0 = 540 + (k - (n - 1) / 2) * 120;
        const xk = 540 + dir * -1 * 0 + (dir === 1 ? -180 + (k - keep[0]) * 120 : 60 + (k - keep[0]) * 120);
        const x = kept ? x0 + (xk - x0) * merge : x0;
        const yy = kept ? y + (960 - y) * merge : y + merge * 60;
        return (
          <div key={k} style={{ position: "absolute", left: x, top: yy, translate: "-50% -50%", ...big(130, kept ? (merge > 0.5 ? BLUE : CMYK.y) : "#FFFFFF"), scale: String(pop(f, a + k * 2, 8)), opacity: kept ? 1 : 1 - merge }}>
            {c}
          </div>
        );
      })}
    </>
  );
};
const Nombre: React.FC = () => {
  const f = useCurrentFrame();
  const aM = at(4, "dayana") + 8;
  const merge = interpolate(f, [aM, aM + 18], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const aAzul = at(4, "azul") - 4;
  const blue = interpolate(f, [aAzul, aAzul + 14], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#16213A" }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${BLUE} 0%, #0A2A66 80%)`, clipPath: `circle(${blue * 75}% at 50% 50%)` }} />
      <Center top={230} style={{ ...big(86), scale: String(pop(f, 0, 12)) }}>¿y el nombre?</Center>
      <Letras word="EDUARDO" keep={[0, 2]} y={620} merge={merge} dir={1} a={at(4, "eduardo") - 4} />
      <Letras word="DAYANA" keep={[1, 3]} y={800} merge={merge} dir={-1} a={at(4, "dayana") - 4} />
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", width: 520, height: 180, borderRadius: 30, border: `8px solid ${CMYK.y}`, opacity: merge > 0.95 ? 1 : 0, scale: String(pop(f, aM + 18, 8)) }} />
      <Center top={1120} style={{ ...big(64), opacity: blue }}>💙 su color favorito</Center>
    </AbsoluteFill>
  );
};
const T41 = startsAt(4, ["digital"])[1];
const Digital: React.FC = () => {
  const f = useCurrentFrame();
  const aDoc = at(4, "digitalizaba", T41) - 4;
  const scan = interpolate(f, [aDoc, aDoc + 30], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${BLUE} 0%, #0A2A66 80%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 220, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 12)) }}>
        <div style={{ background: "#FFFFFF", borderRadius: 40, padding: "26px 40px" }}>
          <EdayLogo width={420} />
        </div>
      </div>
      <Center top={620} style={{ ...big(110, "#FFFFFF"), letterSpacing: 14, scale: String(pop(f, 2, 10)) }}>DIGITAL</Center>
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", width: 360, height: 460, background: "#FFFFFF", borderRadius: 12, opacity: pop(f, aDoc - 4, 8), overflow: "hidden" }}>
        {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ margin: "34px 34px 0", height: 22, borderRadius: 6, background: k * 0.16 < scan ? BLUE : "#D5D9E0" }} />)}
        <div style={{ position: "absolute", left: 0, right: 0, top: `${scan * 100}%`, height: 14, background: "#7CFFB2", boxShadow: "0 0 30px #7CFFB2" }} />
      </div>
      <Center top={1330} style={{ ...big(56, CMYK.y), opacity: pop(f, aDoc + 10, 8) }}>📄 ➜ 💾 ella digitalizaba documentos</Center>
    </AbsoluteFill>
  );
};

// ---------- 5 · 2019 and the pandemic ----------
const T5 = startsAt(5, ["luego", "pero"]);
const Registro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: WARM }}>
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%", width: 560, borderRadius: 36, background: "#FFFFFF", boxShadow: "0 30px 60px rgba(0,0,0,0.25)", overflow: "hidden", scale: String(pop(f, 0, 12)) }}>
        <div style={{ background: "#E5412D", padding: "26px 0", textAlign: "center", ...label(70) }}>OCTUBRE</div>
        <div style={{ padding: "30px 0 40px", textAlign: "center", ...big(190, INK) }}>2019</div>
      </div>
      <Sello ok text="CÁMARA DE COMERCIO" y={1180} a={at(5, "cámara") - 2} size={60} />
      <Center top={260} style={{ ...big(70, INK), opacity: pop(f, at(5, "registraron") - 2, 8) }}>se hizo oficial 📝</Center>
    </AbsoluteFill>
  );
};
const Pandemia: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T5[1];
  const aCerro = at(5, "cerró", t0);
  return (
    <Dark tint="#3A1414">
      <Center top={240} style={{ ...big(96, "#FF8A80"), scale: String(pop(f, 0, 12)) }}>luego… la pandemia</Center>
      {Array.from({ length: 7 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 120 + random(`v${k}`) * 840, top: 420 + random(`w${k}`) * 900 + Math.sin(f * 0.05 + k) * 30, fontSize: 70 + random(`s${k}`) * 50, opacity: 0.35, rotate: `${f + k * 40}deg` }}>🦠</div>
      ))}
      <Emoji e="🏫" x={540} y={820} size={360} a={4} style={{ filter: `grayscale(${interpolate(f, [aCerro, aCerro + 16], [0, 1], clamp)})` }} />
      <div style={{ position: "absolute", left: 540, top: 1030, translate: "-50% -50%", rotate: "-6deg", background: "#E5412D", border: "8px solid #FFFFFF", borderRadius: 18, padding: "14px 40px", ...big(84), scale: String(pop(f, aCerro, 8)) }}>CERRADO</div>
      <Chip text="📉 y con ellos, el negocio de copias" x={540} y={1250} a={at(5, "negocio", t0) - 4} bg="#FFFFFF" size={44} />
    </Dark>
  );
};
const NoRindieron: React.FC = () => (
  <Dark tint="#123A28">
    <Text3D text="PERO NO" y={560} size={150} color="#FFFFFF" side="#0A3A1E" at={0} enter="drop" />
    <Text3D text="SE RINDIERON" y={760} size={130} color={CMYK.y} side="#5A4A00" at={at(5, "rindieron", T5[2]) - 6} enter="drop" />
    <Emoji e="💪" x={540} y={1100} size={220} a={at(5, "rindieron", T5[2])} />
  </Dark>
);

// ---------- 6 · Step by step ----------
const T6 = startsAt(6, ["hoy", "no"]);
const ESCALONES = [
  { e: "📠", t: "fax prestado", w: "fax" },
  { e: "🏪", t: "papelerías", w: "papelerías" },
  { e: "🏫", t: "colegios", w: "colegios" },
];
const Escalera: React.FC = () => {
  const f = useCurrentFrame();
  const as = ESCALONES.map((s) => at(6, s.w) - 4);
  const step = as.reduce((n, a) => n + interpolate(f, [a, a + 10], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }), 0);
  const s = Math.max(0, step - 1);
  const hopY = Math.sin((step % 1) * Math.PI) * 60;
  return (
    <AbsoluteFill style={{ background: WARM }}>
      <Center top={230} style={{ ...big(110, INK), scale: String(pop(f, 0, 12)) }}>paso a paso</Center>
      {ESCALONES.map((s, k) => (
        <React.Fragment key={k}>
          <div style={{ position: "absolute", left: 90 + k * 300, top: 1050 - k * 220, width: 300, height: 220 + k * 220 + 300, background: [CMYK.c, CMYK.m, CMYK.y][k], borderTop: `10px solid ${INK}`, opacity: pop(f, as[k] - 4, 8) }} />
          <Emoji e={s.e} x={240 + k * 300} y={950 - k * 220} size={130} a={as[k]} />
          <div style={{ position: "absolute", left: 240 + k * 300, top: 1130 - k * 220, translate: "-50% 0", ...label(40, k === 2 ? INK : "#FFFFFF"), opacity: pop(f, as[k] + 2, 8), whiteSpace: "nowrap" }}>{s.t}</div>
        </React.Fragment>
      ))}
      <div style={{ position: "absolute", left: 330 + s * 300, top: 940 - s * 220 - hopY, translate: "-50% -50%", fontSize: 120, opacity: pop(f, as[0], 8) }}>🚶</div>
    </AbsoluteFill>
  );
};
const Hoy: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T6[1];
  return (
    <AbsoluteFill>
      <Escena env="azul" person={{ ...OWNER, anim: "wave" }} />
      <Text3D text="HOY" y={160} size={150} color="#FFFFFF" side="#0A2A66" at={0} enter="drop" />
      <Chip text="🏢 grandes empresas" x={540} y={430} a={at(6, "grandes", t0) - 2} bg={GREEN} fg="#FFFFFF" size={60} />
      <Chip text="🏦 y bancos" x={540} y={560} a={at(6, "bancos", t0) - 2} bg={CMYK.y} size={60} />
      <Chip text="les prestamos servicio ✓" x={540} y={330} a={at(6, "servicio", t0) - 2} bg={INK} fg="#FFFFFF" size={40} />
    </AbsoluteFill>
  );
};
const Ganas: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T6[2];
  const aP = at(6, "pero", t0);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Center top={300} style={{ ...big(76, "#BFD3FF"), scale: String(pop(f, 0, 12)) }}>no somos gigantes…</Center>
      <Center top={420} style={{ ...big(76), opacity: pop(f, aP, 8) }}>pero seguimos con</Center>
      <Center top={530} style={{ ...big(92, CMYK.y), scale: String(pop(f, at(6, "mismas", t0) - 2, 10)) }}>las mismas ganas</Center>
      <Center top={650} style={{ ...big(76), opacity: pop(f, at(6, "primer", t0) - 2, 8) }}>del primer día</Center>
      <Emoji e="❤️‍🔥" x={540} y={1020} size={260} a={at(6, "ganas", t0)} style={{ rotate: `${Math.sin(f * 0.15) * 4}deg` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1210, display: "flex", justifyContent: "center", opacity: pop(f, 4, 10) }}>
        <div style={{ background: "#FFFFFF", borderRadius: 30, padding: "14px 26px" }}>
          <EdayLogo width={260} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 7 · Empathy + question ----------
const T71 = startsAt(7, ["y"])[1];
const Empatia: React.FC = () => {
  const f = useCurrentFrame();
  const aG = at(7, "gran");
  const aP = at(7, "pequeño");
  return (
    <AbsoluteFill style={{ background: WARM }}>
      <Center top={250} style={{ ...big(76, INK), scale: String(pop(f, 0, 12)) }}>si hoy te está costando…</Center>
      <Center top={370} style={{ ...big(92, "#C2410C"), scale: String(pop(f, at(7, "no") - 2, 10)) }}>no estás solo 🤝</Center>
      <Emoji e="🌱" x={300} y={900} size={200} a={6} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", ...big(110, INK), opacity: pop(f, aG, 8) }}>➜</div>
      <Emoji e="🌳" x={790} y={860} size={380} a={aG + 6} />
      <Center top={1180} style={{ ...big(62, INK), opacity: pop(f, aG - 4, 8) }}>todo gran negocio</Center>
      <Center top={1270} style={{ ...big(62, GREEN), opacity: pop(f, aP - 4, 8) }}>empezó pequeño</Center>
    </AbsoluteFill>
  );
};
const Preg: React.FC = () => (
  <Pregunta q1="¿y tú cómo empezaste" q2="el tuyo?" options={["🌱 apenas estoy empezando", "💪 empecé con casi nada", "💡 todavía es una idea"]} typed="con una sola máquina 🙌" aType={at(7, "cuéntanos", T71)} aBottom={at(7, "comentarios", T71)} />
);

// ---------- 8 · Close ----------
const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <div style={{ background: "#FFFFFF", borderRadius: 50, padding: "36px 54px" }}>
          <EdayLogo width={520} />
        </div>
      </div>
      <Center top={260} style={{ ...big(64, "#BFD3FF"), opacity: pop(f, 4, 8) }}>Eduardo + Dayana · desde 2019</Center>
      <Emoji e="🌳" x={540} y={1140} size={200} a={8} />
    </AbsoluteFill>
  );
};

const Base = makeLista({
  voice: V,
  folder: "eday-historia",
  rate: RATE,
  listOf: 1,
  giftStep: 8,
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Gancho]) },
    { name: "Bogotá", shots: shotsOf(1, [Bogota, Hambre, Fax, Clientes], ["hubo", "con", "así"]) },
    { name: "Medellín", shots: shotsOf(2, [Colegio, Referidos], ["los"]) },
    { name: "Dayana", shots: shotsOf(3, [Dayana]) },
    { name: "Nombre", shots: shotsOf(4, [Nombre, Digital], ["digital"]) },
    { name: "2019", shots: shotsOf(5, [Registro, Pandemia, NoRindieron], ["luego", "pero"]) },
    { name: "Paso a paso", shots: shotsOf(6, [Escalera, Hoy, Ganas], ["hoy", "no"]) },
    { name: "Pregunta", shots: shotsOf(7, [Empatia, Preg], ["y"]) },
    { name: "Cierre", shots: shotsOf(8, [Cierre, Escribenos], ["escríbenos"]) },
  ],
});

const wt = wordTime(Base.starts, W, RATE);
export const HISTORIA_CUES: Cue[] = [
  ...Base.cues,
  { t: 0, type: "hit" },
  { t: wt(0, "casi"), type: "pop" },
  { t: wt(1, "bogotá"), type: "pop" },
  { t: wt(1, "técnico"), type: "x_llave", from: "llave" },
  { t: wt(1, "comer"), type: "x_latido", from: "latido" },
  { t: wt(1, "fax"), type: "x_telefono", from: "telefono" },
  { t: wt(1, "hoja"), type: "paper", from: "lapiz" },
  { t: wt(1, "empresas"), type: "paper", from: "papel" },
  { t: wt(1, "clientes"), type: "pop" },
  { t: wt(2, "medellín"), type: "pop" },
  { t: wt(2, "papelerías"), type: "pop" },
  { t: wt(2, "colegios"), type: "pop" },
  { t: wt(2, "cada"), type: "pop" },
  { t: wt(3, "escribía"), type: "key", from: "teclas" },
  { t: wt(3, "whatsapp"), type: "chime", from: "whatsapp" },
  { t: wt(4, "dayana") + 0.3, type: "whoosh" },
  { t: wt(4, "azul"), type: "riser" },
  { t: wt(4, "digitalizaba"), type: "x_escaner", from: "escaner" },
  { t: wt(5, "cámara"), type: "x_sello", from: "sello" },
  { t: wt(5, "cerró"), type: "hit" },
  { t: wt(5, "rindieron") - 0.2, type: "hit" },
  { t: wt(6, "fax"), type: "pop" },
  { t: wt(6, "papelerías"), type: "pop" },
  { t: wt(6, "colegios"), type: "pop" },
  { t: wt(6, "hoy"), type: "hit" },
  { t: wt(6, "empresas"), type: "pop" },
  { t: wt(6, "bancos"), type: "x_monedas", from: "monedas" },
  { t: wt(6, "ganas"), type: "riser" },
  { t: wt(7, "no"), type: "pop" },
  { t: wt(7, "pequeño"), type: "pop" },
  { t: wt(7, "cuéntanos"), type: "key", from: "teclas" },
  { t: wt(8, "edaycopy"), type: "chime" },
  { t: wt(8, "whatsapp"), type: "chime", from: "whatsapp" },
];

export const EdayHistoria = { total: Base.total, Component: Base.Component };

export const MiniEdayHistoria: React.FC = () => (
  <AbsoluteFill style={{ background: WARM }}>
    <Center top={170} style={{ ...label(60, "#7A2E12"), letterSpacing: 6 }}>NUESTRA HISTORIA</Center>
    <Center top={270} style={big(96, INK)}>de un fax prestado</Center>
    <Center top={400} style={big(84, "#C2410C")}>a grandes empresas</Center>
    <Center top={510} style={big(84, "#C2410C")}>y bancos</Center>
    <div style={{ position: "absolute", left: 270, top: 1000, translate: "-50% -50%", fontSize: 260 }}>📠</div>
    <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", ...big(120, INK) }}>➜</div>
    <div style={{ position: "absolute", left: 810, top: 960, translate: "-50% -50%", fontSize: 320 }}>🏦</div>
    <Center top={1300} style={big(80, INK)}>así creció EdayCopy</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1520, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#FFFFFF", borderRadius: 40, padding: "24px 40px", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
        <EdayLogo width={380} />
      </div>
    </div>
  </AbsoluteFill>
);
