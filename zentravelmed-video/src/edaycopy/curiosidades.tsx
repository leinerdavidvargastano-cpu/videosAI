// EdayCopy Digital · how a photocopier works + curiosities (2026-12-05). User request: "un video de curiosidades de
// fotocopiadoras, explícame cómo funciona una fotocopiadora". Xerography step by step in 2D (charge the drum, light
// erases the charge where the original is white, toner sticks to the remaining charge, paper takes it, the fuser melts
// it, the drum is cleaned) + 4 verified curiosities (first copy "10-22-38 Astoria", 20+ companies said no, Xerox 914 in
// 1959, "xerography" = dry writing, yellow tracking dots). Real photos from Wikimedia Commons with credits. No prices.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-curiosidades.json";
import { orbit, Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, NO_SFX, SerieShot, SFX_KIND } from "../tanosoft/serie/SerieTemplate";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, INK, outline, TECH, Text3D } from "./insumos";
import { Credit, FotoBg } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.15;
const RED = "#FF3B30";
const GREEN = "#16A34A";
const DRUM = "#2F7D3A";
const DRUML = "#7BD88F";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `eday-curiosidades/${n}.jpg`;
const CR: Record<string, string> = {
  replica: "Réplica del primer aparato de Carlson · HAER (dominio público) · Wikimedia Commons",
  m3: "Xerox 914 · Marcin Wichary · CC BY 2.0 · Wikimedia Commons",
  m4: "Xerox 914 · Marcin Wichary · CC BY 2.0 · Wikimedia Commons",
  dots: "Hustvedt · CC BY-SA 3.0 · Wikimedia Commons",
  mic: "Ianusius · CC BY-SA 3.0 · Wikimedia Commons",
};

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

const Chip: React.FC<{ text: string; x: number; y: number; a: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ text, x, y, a, bg = "#FFFFFF", fg = INK, size = 48, rot = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: bg, borderRadius: 999, padding: "12px 30px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};
const Paso: React.FC<{ n: number; t: string }> = ({ n, t }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 270, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, scale: String(pop(f, 0, 12)) }}>
      <div style={{ background: CMYK.y, borderRadius: 16, padding: "8px 22px", ...label(40, INK) }}>PASO {n}</div>
      <div style={big(74)}>{t}</div>
    </div>
  );
};
const LAB: React.FC<{ children: React.ReactNode }> = ({ children }) => <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1F2937 0%, #0B0F17 75%)" }}>{children}</AbsoluteFill>;

// The photoconductor drum. `charge` 0..1 fills its rim with + signs; `letters` shows the latent image as + signs in
// the shape of "ABC"; `toner` 0..1 dusts that image black.
const Drum: React.FC<{ cy?: number; r?: number; charge?: number; erase?: number; letters?: number; toner?: number; spin?: number }> = ({ cy = 900, r = 300, charge = 0, erase = 0, letters = 0, toner = 0, spin = 0 }) => {
  const N = 28;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="plus" width="34" height="34" patternUnits="userSpaceOnUse">
          <text x="17" y="27" textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={30} fill="#FFE14D">+</text>
        </pattern>
      </defs>
      <circle cx={540} cy={cy} r={r} fill={DRUM} stroke={DRUML} strokeWidth={10} />
      <circle cx={540} cy={cy} r={r * 0.25} fill="#1B4D24" stroke={DRUML} strokeWidth={6} />
      {Array.from({ length: N }, (_, k) => {
        const a = (k / N) * Math.PI * 2 + spin;
        const vis = k / N < charge && random(`e${k}`) > erase;
        return vis ? (
          <text key={k} x={540 + Math.cos(a) * (r - 34)} y={cy + Math.sin(a) * (r - 34) + 14} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={42} fill="#FFE14D">+</text>
        ) : null;
      })}
      {letters > 0 ? (
        <text x={540} y={cy + 70} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={210} letterSpacing={10} fill="url(#plus)" opacity={letters} stroke="#FFE14D" strokeOpacity={0.35 * letters} strokeWidth={3}>ABC</text>
      ) : null}
      {toner > 0 ? (
        <text x={540} y={cy + 70} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={210} letterSpacing={10} fill="#111318" opacity={toner}>ABC</text>
      ) : null}
    </svg>
  );
};
const Dust: React.FC<{ to: number; seed: string; cy?: number }> = ({ to, seed, cy = 900 }) => {
  // Powder grains fly from below into the letters.
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {Array.from({ length: 140 }, (_, k) => {
        const tx = 300 + random(`${seed}x${k}`) * 480;
        const ty = cy - 60 + random(`${seed}y${k}`) * 140;
        const sx = 200 + random(`${seed}s${k}`) * 680;
        const sy = 1400;
        const p = interpolate(f, [to + (k % 20), to + (k % 20) + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        if (p <= 0 || p >= 1) return null;
        return <circle key={k} cx={sx + (tx - sx) * p} cy={sy + (ty - sy) * p} r={4} fill="#111318" />;
      })}
    </svg>
  );
};

// ---------- Scene 1 · Hook ----------
const M0 = ["te"];
const Intro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.5 + f * 0.012, 4.6, 2.0, [0, 0.8, 0])} look={[0, 0.8, 0]}>
        <Copier3D position={[0, 0, 0]} paper={(f % 14) / 14} />
      </World>
      <Chip text="⚡ electricidad" x={270} y={330} a={at(0, "electricidad") - 4} bg={CMYK.y} size={52} rot={-3} />
      <Chip text="💡 luz" x={800} y={330} a={at(0, "luz") - 4} bg="#FFFFFF" size={52} rot={3} />
      <Chip text="🔥 polvo que se derrite" x={540} y={470} a={at(0, "polvo") - 4} bg={RED} fg="#FFFFFF" size={52} />
    </AbsoluteFill>
  );
};
const ComoFunciona: React.FC = () => (
  <LAB>
    <Text3D text="¿CÓMO" y={560} size={170} color="#FFFFFF" side={CMYK.m} at={0} enter="drop" />
    <Text3D text="FUNCIONA?" y={760} size={150} color={CMYK.y} side="#8A6A00" at={6} enter="drop" />
    <Center top={1050} style={big(64)}>una fotocopiadora 🖨️</Center>
  </LAB>
);

// ---------- Scene 2 · Charge ----------
const Carga: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [at(1, "carga") - 6, at(1, "estática") + 10], [0, 1], clamp);
  return (
    <LAB>
      <Paso n={1} t="cargar" />
      <Drum charge={c} spin={f * 0.03} />
      <Center top={420} style={big(66, DRUML)}>el tambor</Center>
      <Chip text="⚡ electricidad estática" x={540} y={1240} a={at(1, "electricidad") - 4} bg={CMYK.y} size={52} />
      <Chip text="🎈 como frotar un globo en el pelo" x={540} y={560} a={at(1, "globo") - 4} bg="#FFFFFF" size={46} rot={-3} />
    </LAB>
  );
};

// ---------- Scene 3 · Light ----------
const M2 = ["lo", "lo"];
const T2 = startsAt(2, M2);
const Lampara: React.FC = () => {
  const f = useCurrentFrame();
  const sweep = interpolate(f, [6, 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <LAB>
      <Paso n={2} t="la luz" />
      <div style={{ position: "absolute", left: 140, top: 600, width: 800, height: 560, background: "#9EC5E8", borderRadius: 18, border: "10px solid #4B5563", opacity: 0.9 }} />
      <div style={{ position: "absolute", left: 220, top: 650, width: 640, height: 460, background: "#FFFFFF", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 200, letterSpacing: 10, color: "#111" }}>ABC</div>
      <div style={{ position: "absolute", left: 140, top: 600 + 560 * sweep - 20, width: 800, height: 40, background: "linear-gradient(180deg, rgba(255,255,255,0), #FFFFFF, rgba(255,255,255,0))", boxShadow: "0 0 60px 30px rgba(255,255,220,0.8)" }} />
      <Center top={420} style={big(60, CMYK.y)}>ilumina tu documento 💡</Center>
    </LAB>
  );
};
const Blanco: React.FC = () => {
  const f = useCurrentFrame();
  const e = interpolate(f, [at(2, "borra", T2[1]) - 10, at(2, "borra", T2[1]) + 14], [0, 0.9], clamp);
  return (
    <LAB>
      <Paso n={2} t="la luz" />
      <Drum charge={1} erase={e} spin={f * 0.02} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[-1, -0.4, 0.2, 0.8].map((d, k) => (
          <line key={k} x1={180 + k * 50} y1={420 + ((f * 6 + k * 40) % 120)} x2={430 + d * 80} y2={680} stroke="#FFFDE0" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
        ))}
      </svg>
      <Chip text="⬜ lo blanco refleja la luz" x={540} y={460} a={0} bg="#FFFFFF" size={46} />
      <Chip text="✖ y borra la carga" x={540} y={1300} a={at(2, "borra", T2[1]) - 4} bg={RED} fg="#FFFFFF" size={52} />
    </LAB>
  );
};
const Negro: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[2];
  return (
    <LAB>
      <Paso n={2} t="la luz" />
      <Drum letters={interpolate(f, [at(2, "carga", t0) - 6, at(2, "carga", t0) + 10], [0, 1], clamp)} spin={0} />
      <Chip text="⬛ lo negro no refleja" x={540} y={460} a={0} bg={INK} fg="#FFFFFF" size={46} />
      <Chip text="👻 un dibujo invisible de tu hoja" x={540} y={1300} a={at(2, "dibujo", t0) - 4} bg={CMYK.m} fg="#FFFFFF" size={46} />
    </LAB>
  );
};

// ---------- Scene 4 · Toner ----------
const Iman: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(3, "pega") - 10;
  return (
    <LAB>
      <Paso n={3} t="el tóner" />
      <Drum letters={1 - interpolate(f, [a + 10, a + 40], [0, 1], clamp)} toner={interpolate(f, [a + 10, a + 40], [0, 1], clamp)} />
      <Dust to={a} seed="t" />
      <Chip text="🌫️ polvo finísimo" x={540} y={460} a={at(3, "polvo") - 4} bg="#FFFFFF" size={50} />
      <Chip text="🧲 como un imán" x={540} y={1300} a={at(3, "imán") - 4} bg={RED} fg="#FFFFFF" size={56} />
    </LAB>
  );
};

// ---------- Scene 5 · Paper and fuser ----------
const M4 = ["fusor"];
const T4 = startsAt(4, M4);
const Transfer: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [4, 60], [-560, 540], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const took = x > 300;
  return (
    <LAB>
      <Paso n={4} t="el papel" />
      <Drum cy={760} r={260} toner={took ? 0.15 : 1} spin={f * 0.03} />
      <div style={{ position: "absolute", left: x, top: 1080, translate: "-50% 0", width: 620, height: 200, background: "#FFFFFF", borderRadius: 8, boxShadow: "0 16px 40px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 900, fontSize: 120, letterSpacing: 8, color: took ? "#2A2E36" : "transparent", filter: "blur(1.5px)" }}>ABC</div>
      <Chip text="📄 se lleva el polvo" x={540} y={1360} a={at(4, "lleva") - 4} bg="#FFFFFF" size={50} />
    </LAB>
  );
};
const Fusor: React.FC = () => {
  const f = useCurrentFrame();
  const px = interpolate(f, [0, 60], [-260, 1340], clamp);
  const heat = 0.5 + 0.5 * Math.sin(f / 3);
  const fused = px > 540;
  const t0 = T4[1];
  return (
    <LAB>
      <Paso n={5} t="el fusor" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={760} r={160} fill="#4A4F5A" stroke={`rgba(255,120,40,${0.5 + heat * 0.5})`} strokeWidth={24} />
        <circle cx={540} cy={1090} r={150} fill="#2A2E36" />
        <rect x={px - 320} y={918} width={640} height={26} fill="#FFFFFF" />
        <text x={px} y={910} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={64} fill={fused ? "#111" : "#666"} letterSpacing={8} opacity={fused ? 1 : 0.6}>ABC</text>
      </svg>
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% 0", fontSize: 90 }}>🔥</div>
      <Chip text="🧺 como una plancha" x={540} y={555} a={at(4, "plancha", t0) - 4} bg="#FFFFFF" size={50} rot={3} />
      <Chip text="🔥 calor + presión" x={540} y={460} a={at(4, "calor", t0) - 4} bg={RED} fg="#FFFFFF" size={52} />
      <Chip text="♨️ la hoja sale calientita" x={540} y={1330} a={at(4, "calientita", t0) - 6} bg={CMYK.y} size={52} />
    </LAB>
  );
};

// ---------- Scene 6 · Cleaning ----------
const Limpia: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [4, 40], [1, 0], clamp);
  return (
    <LAB>
      <Paso n={6} t="limpieza" />
      <Drum toner={0.15 * c} spin={f * 0.05} />
      <div style={{ position: "absolute", left: 830, top: 620, width: 30, height: 240, background: "#9CA3AF", borderRadius: 8, rotate: "-35deg" }} />
      <Center top={1260} style={{ ...big(66, DRUML), opacity: pop(f, at(5, "listo") - 4, 8) }}>✨ lista para la siguiente</Center>
    </LAB>
  );
};

// ---------- Scene 7 · Curiosity 1 ----------
const M6 = ["hizo"];
const T6 = startsAt(6, M6);
const Curio: React.FC<{ n: number }> = ({ n }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 270, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 12)) }}>
      <div style={{ background: CMYK.m, borderRadius: 18, padding: "10px 30px", ...big(60), whiteSpace: "nowrap" }}>🤓 CURIOSIDAD #{n}</div>
    </div>
  );
};
const Primera: React.FC = () => {
  const f = useCurrentFrame();
  const txt = "10-22-38 ASTORIA";
  const a = at(6, "diez") - 4;
  const n = Math.max(0, Math.min(txt.length, Math.floor((f - a) / 2)));
  return (
    <AbsoluteFill>
      <FotoBg src={ph("replica")} s0={1.1} s1={1.25} dim={0.55} blur={4} />
      <Curio n={1} />
      <Center top={420} style={big(62)}>la primera fotocopia decía:</Center>
      <div style={{ position: "absolute", left: 90, right: 90, top: 640, height: 360, background: "#F5EFD9", borderRadius: 10, boxShadow: "0 20px 50px rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", rotate: "-2deg" }}>
        <div style={{ fontFamily: "monospace", fontWeight: 800, fontSize: 84, color: "#2A2016", letterSpacing: 2, whiteSpace: "nowrap" }}>{txt.slice(0, n)}</div>
      </div>
      <Credit text={CR.replica} />
    </AbsoluteFill>
  );
};
const Carlson: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T6[1];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("replica")} s0={1.05} s1={1.15} dim={0.3} />
      <Curio n={1} />
      <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", scale: String(pop(f, at(6, "chester", t0) - 4, 10)), background: "#FFFFFF", borderRadius: 24, padding: "18px 40px", boxShadow: "0 14px 34px rgba(0,0,0,0.45)", textAlign: "center" }}>
        <div style={label(32, "#5B6475")}>la hizo</div>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 74, color: INK, whiteSpace: "nowrap" }}>Chester Carlson</div>
      </div>
      <Chip text="📍 Nueva York" x={330} y={1240} a={at(6, "nueva", t0) - 4} bg={CMYK.y} size={50} rot={-3} />
      <Chip text="📅 1938" x={790} y={1240} a={at(6, "mil", t0) - 4} bg="#FFFFFF" size={56} rot={3} />
      <Credit text={CR.replica} />
    </AbsoluteFill>
  );
};

// ---------- Scene 8 · Curiosity 2 ----------
const M7 = ["hasta"];
const T7 = startsAt(7, M7);
const Rechazos: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(20, Math.floor(f / 2));
  return (
    <LAB>
      <Curio n={2} />
      {Array.from({ length: n }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 120 + (k % 4) * 240 + random(`rx${k}`) * 40, top: 440 + Math.floor(k / 4) * 170 + random(`ry${k}`) * 30, rotate: `${-15 + random(`rr${k}`) * 30}deg`, border: `6px solid ${RED}`, borderRadius: 12, padding: "6px 14px", ...label(30, RED), background: "rgba(255,255,255,0.92)" }}>RECHAZADO</div>
      ))}
      <div style={{ position: "absolute", left: 540, top: 1250, translate: "-50% -50%", scale: String(pop(f, at(7, "veinte") - 4, 10)), background: RED, borderRadius: 24, padding: "14px 36px", ...big(64), whiteSpace: "nowrap" }}>+20 empresas dijeron NO</div>
    </LAB>
  );
};
const Xerox914: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T7[1];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("m4")} s0={1.15} s1={1.3} pos="70% 60%" dim={0.25} />
      <Curio n={2} />
      <Center top={420} style={{ ...big(170, CMYK.y), opacity: pop(f, at(7, "mil", t0) - 4, 8) }}>1959</Center>
      <Chip text="Xerox 914" x={540} y={680} a={at(7, "xerox", t0) - 4} bg="#FFFFFF" size={64} />
      <div style={{ position: "absolute", left: 540, top: 1280, translate: "-50% -50%", scale: String(pop(f, at(7, "primera", t0) - 4, 10)), background: GREEN, borderRadius: 22, padding: "14px 34px", textAlign: "center", boxShadow: "0 14px 34px rgba(0,0,0,0.4)" }}>
        <div style={label(34)}>la primera copiadora de oficina</div>
        <div style={{ ...big(54), whiteSpace: "nowrap" }}>automática en papel normal</div>
      </div>
      <Credit text={CR.m4} />
    </AbsoluteFill>
  );
};

// ---------- Scene 9 · Curiosity 3 ----------
const Griego: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F5EFD9 0%, #E2D3A8 100%)" }}>
      <Curio n={3} />
      <Center top={440} style={{ ...big(120, INK), opacity: pop(f, at(8, "xerografía") - 4, 8) }}>XEROGRAFÍA</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 720, display: "flex", justifyContent: "center", gap: 60 }}>
        {[
          { g: "ξηρός", s: "seca", a: at(8, "seca") - 10 },
          { g: "γραφία", s: "escritura", a: at(8, "escritura") - 4 },
        ].map((x, k) => (
          <div key={k} style={{ textAlign: "center", scale: String(pop(f, x.a, 10)), background: "#FFFFFF", borderRadius: 24, padding: "26px 34px", boxShadow: "0 14px 34px rgba(0,0,0,0.25)" }}>
            <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 84, color: CMYK.m }}>{x.g}</div>
            <div style={label(54, INK)}>= {x.s}</div>
          </div>
        ))}
      </div>
      <Center top={1120} style={{ ...big(66, INK), opacity: pop(f, at(8, "escritura") + 6, 8) }}>🏛️ en griego: escritura seca</Center>
    </AbsoluteFill>
  );
};

// ---------- Scene 10 · Curiosity 4 ----------
const M9 = ["con"];
const T9 = startsAt(9, M9);
const Puntos: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("dots")} s0={1.0} s1={1.25} dim={0.1} />
    <Curio n={4} />
    <Center top={420} style={big(64)}>puntitos amarillos 🟡</Center>
    <Center top={510} style={big(60, CMYK.y)}>casi invisibles</Center>
    <Chip text="🔵 así se ven con luz azul" x={540} y={1290} a={6} bg="#FFFFFF" size={44} />
    <Credit text={CR.dots} />
  </AbsoluteFill>
);
const Datos: React.FC = () => {
  const t0 = T9[1];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("mic")} s0={1.2} s1={1.35} dim={0.2} />
      <Curio n={4} />
      <Chip text="🔢 número de serie" x={540} y={500} a={at(9, "número", t0) - 4} bg={CMYK.y} size={56} rot={-2} />
      <Chip text="📅 fecha" x={540} y={640} a={at(9, "fecha", t0) - 4} bg="#FFFFFF" size={56} rot={2} />
      <Chip text="en muchas láser a color" x={540} y={1290} a={4} bg={INK} fg="#FFFFFF" size={44} />
      <Credit text={CR.mic} />
    </AbsoluteFill>
  );
};

// ---------- Scene 11 · Close ----------
const M10 = ["y", "escríbenos"];
const T10 = startsAt(10, M10);
const Pregunta: React.FC = () => {
  const f = useCurrentFrame();
  const datos = ["📄 la primera copia", "🚫 los 20 «NO»", "🇬🇷 xerografía", "🟡 los puntitos"];
  const typed = "el de los puntitos 🟡".slice(0, Math.max(0, Math.floor((f - at(10, "escríbelo") - 6) / 2)));
  return (
    <LAB>
      <Center top={250} style={big(66)}>💬 ¿cuál de estos datos</Center>
      <Center top={340} style={big(76, CMYK.y)}>no sabías?</Center>
      {datos.map((d, k) => (
        <div key={k} style={{ position: "absolute", left: k % 2 ? 790 : 290, top: 560 + Math.floor(k / 2) * 170, translate: "-50% -50%", scale: String(pop(f, 4 + k * 4, 9)), background: "#FFFFFF", borderRadius: 20, width: 420, padding: "22px 0", textAlign: "center", ...label(46, INK), boxShadow: "0 10px 26px rgba(0,0,0,0.4)" }}>{d}</div>
      ))}
      <div style={{ position: "absolute", left: 90, right: 90, top: 940, scale: String(pop(f, at(10, "escríbelo") - 2, 10)), background: "#FFFFFF", borderRadius: 34, padding: "26px 34px", boxShadow: "0 14px 34px rgba(0,0,0,0.45)" }}>
        <div style={label(36, "#7A7F8C")}>Escribe un comentario…</div>
        <div style={{ ...label(52, INK), minHeight: 64, marginTop: 8 }}>{typed}<span style={{ opacity: f % 16 < 8 ? 1 : 0 }}>|</span></div>
      </div>
      <Center top={1250} style={{ ...big(56, CMYK.m), opacity: pop(f, at(10, "comentarios") - 2, 8) }}>👇 en los comentarios</Center>
    </LAB>
  );
};
const Revisamos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.4 + f * 0.012, 5.0, 2.2, [0, 0.8, 0])} look={[0, 0.9, 0]}>
        <Copier3D position={[0.5, 0, 0]} />
        <Toy position={[-1.1, 0, 0.5]} rotY={0.6} {...TECH} anim="work" />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <EdayLogo width={360} />
      </div>
      <Center top={560} style={{ ...big(76, INK), opacity: pop(f, at(10, "revisamos", T10[1]) - 4, 8) }}>🔧 la revisamos</Center>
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
      <Center top={850} style={big(66)}>servicio técnico</Center>
      <Center top={940} style={big(64, CMYK.y)}>de fotocopiadoras 🔧</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1070, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, scale: String(pop(f, 8, 10)) }}>
        <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 54, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={label(40)}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
      </div>
    </AbsoluteFill>
  );
};

const CLOSE_S = (Math.ceil(((voice.seconds[10] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-curiosidades",
  rate: RATE,
  listOf: 1,
  giftStep: 10,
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
    { name: "Gancho", shots: shotsOf(0, [Intro, ComoFunciona], M0) },
    { name: "Carga", shots: shotsOf(1, [Carga], []) },
    { name: "Luz", shots: shotsOf(2, [Lampara, Blanco, Negro], M2) },
    { name: "Tóner", shots: shotsOf(3, [Iman], []) },
    { name: "Papel", shots: shotsOf(4, [Transfer, Fusor], M4) },
    { name: "Limpieza", shots: shotsOf(5, [Limpia], []) },
    { name: "Curiosidad 1", shots: shotsOf(6, [Primera, Carlson], M6, [0]) },
    { name: "Curiosidad 2", shots: shotsOf(7, [Rechazos, Xerox914], M7) },
    { name: "Curiosidad 3", shots: shotsOf(8, [Griego], []) },
    { name: "Curiosidad 4", shots: shotsOf(9, [Puntos, Datos], M9) },
    {
      name: "Cierre",
      shots: [
        { C: Pregunta, w: T10[1] / RATE },
        { C: Revisamos, w: (T10[2] - T10[1]) / RATE },
        { C: Whats, w: CLOSE_S - T10[2] / RATE },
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
  { at: wordFrame(0, "electricidad"), file: "chisporroteo", vol: 0.35, dur: 30 },
  { at: wordFrame(0, "luz"), file: "encendido", vol: 0.4 },
  { at: wordFrame(0, "polvo"), file: "polvo", vol: 0.45 },
  { at: Base.starts[1] + 2, file: "chisporroteo", vol: 0.4, dur: 50 },
  { at: Base.starts[2] + 8, file: "escaner", vol: 0.4, dur: 60 },
  { at: wordFrame(2, "borra"), file: "zoom", vol: 0.35 },
  { at: wordFrame(2, "dibujo"), file: "burbuja", vol: 0.45 },
  { at: wordFrame(3, "pega"), file: "polvo", vol: 0.5 },
  { at: wordFrame(3, "imán"), file: "golpe", vol: 0.45 },
  { at: Base.starts[4] + 2, file: "papel", vol: 0.5 },
  { at: wordFrame(4, "fusor"), file: "chisporroteo", vol: 0.35, dur: 60 },
  { at: wordFrame(5, "limpia"), file: "tap", vol: 0.45 },
  { at: Base.starts[6] + 2, file: "riser", vol: 0.4, dur: 40 },
  { at: wordFrame(6, "diez"), file: "teclas", vol: 0.45, dur: 50 },
  { at: wordFrame(6, "chester"), file: "camara", vol: 0.45 },
  { at: Base.starts[7] + 4, file: "sello", vol: 0.45 },
  { at: Base.starts[7] + 20, file: "sello", vol: 0.4 },
  { at: wordFrame(7, "mil"), file: "golpe", vol: 0.5 },
  { at: wordFrame(8, "seca"), file: "lapiz", vol: 0.45 },
  { at: Base.starts[9] + 2, file: "zoom", vol: 0.45 },
  { at: wordFrame(9, "número"), file: "tap", vol: 0.45 },
  { at: wordFrame(9, "fecha"), file: "tap", vol: 0.45 },
  { at: Base.starts[10] + 2, file: "alerta", vol: 0.4 },
  { at: wordFrame(10, "revisamos"), file: "llave", vol: 0.5 },
  { at: wordFrame(10, "escríbenos") + 2, file: "teclas", vol: 0.4 },
  { at: wordFrame(10, "whatsapp") + 4, file: "whatsapp", vol: 0.6 },
];

// Sound design is done after the render with the Real SFX skill (render with --props='{"noSfx":true}').
// CUES lists every moment with its kind, for scripts/export-cues.ts.
export const CURIOSIDADES_CUES = [...Base.cues, ...SFX.map((x) => ({ t: x.at / 30, type: SFX_KIND[x.file] ?? "whoosh", from: x.file }))];

export const EdayCuriosidades = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      {!NO_SFX && SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

export const MiniEdayCuriosidades: React.FC = () => (
  <LAB>
    <Drum letters={0.5} toner={0.6} />
    <Center top={200} style={{ ...big(118), whiteSpace: "nowrap" }}>¿CÓMO</Center>
    <Center top={330} style={{ ...big(118), whiteSpace: "nowrap" }}>FUNCIONA</Center>
    <Center top={470} style={{ ...big(84, CMYK.y), whiteSpace: "nowrap" }}>una fotocopiadora?</Center>
    <Center top={1290} style={{ ...big(76, CMYK.m), whiteSpace: "nowrap" }}>+ 4 curiosidades 🤓</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={320} />
    </div>
  </LAB>
);
