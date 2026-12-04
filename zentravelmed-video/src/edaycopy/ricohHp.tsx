// EdayCopy Digital · Ricoh vs HP, a fair duel (2026-12-04). User request: "otro video de ricoh y [HP] haz la competencia",
// approach chosen: "Duelo justo". Colombian comparative advertising must be true and verifiable and must not disparage,
// so: real history of each brand (Ricoh 1936 Tokyo, sensitized paper, Ricopy 101 in 1955; HP 1939 Palo Alto garage,
// a historic landmark, LaserJet 1984), what each is known for, "depends on your business", and EdayCopy works both.
// Real photos (Wikimedia Commons + an official Ricoh product photo) + 2D animations + the 3D toy kit. No prices.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-ricoh-hp.json";
import { orbit, Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, INK, OFFICE, outline, TECH, Text3D } from "./insumos";
import { Credit, FotoBg } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.15;
const RC = "#E0283C"; // Ricoh side colour
const HC = "#1A9BE0"; // HP side colour
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `eday-ricoh-hp/${n}.jpg`;
const IM2702 = "maquinas/comparar-2701-2702/im2702.jpg";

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
  garage: "Calrosl · CC BY-SA 3.0 · Wikimedia Commons",
  garage2: "Oysterboy9 · CC BY-SA 4.0 · Wikimedia Commons",
  ricohhq: "Akonnchiroll · CC BY-SA 4.0 · Wikimedia Commons",
  lj1100: "Norsk Teknisk Museum · CC BY-SA 4.0 · Wikimedia Commons",
  deskjet: "Kskhh · CC BY-SA 4.0 · Wikimedia Commons",
  "ricohmp-local": "Dinkun Chen · CC BY-SA 4.0 · Wikimedia Commons",
  im2702: "Foto: Ricoh (IM 2702)",
};
const credit = (...ns: string[]) => ns.map((n) => CR[n]).join(" · ");

const Chip: React.FC<{ text: string; x: number; y: number; a: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ text, x, y, a, bg = "#FFFFFF", fg = INK, size = 48, rot = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: bg, borderRadius: 999, padding: "12px 30px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};
const Panel: React.FC<{ x: number; w: number; src: string; pos?: string; s0?: number; s1?: number; bg?: string; contain?: boolean; top?: number }> = ({ x, w, src, pos, s0 = 1.15, s1 = 1.3, bg, contain, top = 560 }) => (
  <div style={{ position: "absolute", left: x, top: 0, width: w, height: 1920, overflow: "hidden", background: bg }}>
    {contain ? (
      <Img src={staticFile(src)} style={{ position: "absolute", left: 10, top, width: w - 20, height: w - 20, objectFit: "contain" }} />
    ) : (
      <FotoBg src={src} s0={s0} s1={s1} pos={pos} dim={0.25} />
    )}
  </div>
);
const Year: React.FC<{ y: number; from: number; to: number; a: number; color: string; size?: number }> = ({ y, from, to, a, color, size = 200 }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [a, a + 22], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return <Center top={y} style={{ ...big(size, color), opacity: f >= a ? 1 : 0 }}>{v}</Center>;
};
const Tag: React.FC<{ brand: "RICOH" | "HP"; x: number; y: number; a?: number; size?: number }> = ({ brand, x, y, a = 0, size = 64 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, a, 10)), background: brand === "RICOH" ? RC : HC, borderRadius: 16, padding: "10px 34px", border: "5px solid #FFFFFF", boxShadow: "0 10px 26px rgba(0,0,0,0.4)", ...big(size), letterSpacing: 4, whiteSpace: "nowrap" }}>{brand}</div>
  );
};

// ---------- Scene 1 · Hook ----------
const M0 = ["vamos"];
const Duelo: React.FC = () => {
  const f = useCurrentFrame();
  const sl = interpolate(f, [0, 10], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: INK }}>
      <div style={{ translate: `${-sl * 540}px 0`, position: "absolute", inset: 0 }}>
        <Panel x={0} w={538} src={IM2702} bg="#F3F4F6" contain />
      </div>
      <div style={{ translate: `${sl * 540}px 0`, position: "absolute", inset: 0 }}>
        <Panel x={542} w={538} src={ph("deskjet")} bg="#E9EEF5" contain />
      </div>
      <Tag brand="RICOH" x={270} y={1220} a={at(0, "ricoh") + 2} size={78} />
      <Tag brand="HP" x={810} y={1220} a={at(0, "hp") - 2} size={78} />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", width: 170, height: 170, borderRadius: 85, background: CMYK.y, border: "10px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...big(80, INK), scale: String(pop(f, 8, 10)) }}>VS</div>
      <Text3D text="¿CUÁL ES MEJOR?" y={300} size={100} color="#FFFFFF" side={CMYK.m} at={at(0, "cuál") - 2} enter="drop" />
      <Credit text={credit("im2702", "deskjet")} />
    </AbsoluteFill>
  );
};
// 2D: a balance scale levels out with one brand on each pan: the comparison is fair.
const Justo: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(0, M0)[1];
  const aJ = at(0, "justo", t0) - 4;
  const tilt = interpolate(f, [0, aJ, aJ + 14], [-12, 8, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) }) + (f > aJ + 14 ? 0 : Math.sin(f / 4) * 1.5);
  const rad = (tilt * Math.PI) / 180;
  const L = { x: 540 - Math.cos(rad) * 300, y: 820 - Math.sin(rad) * 300 };
  const R = { x: 540 + Math.cos(rad) * 300, y: 820 + Math.sin(rad) * 300 };
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFF7D6 0%, #F2D98A 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={525} y={820} width={30} height={440} fill="#6B4E16" />
        <rect x={400} y={1250} width={280} height={40} rx={12} fill="#6B4E16" />
        <line x1={L.x} y1={L.y} x2={R.x} y2={R.y} stroke="#6B4E16" strokeWidth={22} strokeLinecap="round" />
        <circle cx={540} cy={820} r={26} fill={CMYK.y} stroke="#6B4E16" strokeWidth={8} />
        {[L, R].map((p, k) => (
          <g key={k}>
            <line x1={p.x} y1={p.y} x2={p.x - 110} y2={p.y + 200} stroke="#6B4E16" strokeWidth={6} />
            <line x1={p.x} y1={p.y} x2={p.x + 110} y2={p.y + 200} stroke="#6B4E16" strokeWidth={6} />
            <path d={`M ${p.x - 140} ${p.y + 200} Q ${p.x} ${p.y + 280} ${p.x + 140} ${p.y + 200} Z`} fill="#8A6A26" />
          </g>
        ))}
      </svg>
      <Tag brand="RICOH" x={L.x} y={L.y + 170} size={56} />
      <Tag brand="HP" x={R.x} y={R.y + 170} size={56} />
      <Center top={290} style={big(78, INK)}>vamos a compararlas</Center>
      <Center top={390} style={{ ...big(96, CMYK.m), scale: String(pop(f, aJ, 10)) }}>⚖️ duelo justo</Center>
    </AbsoluteFill>
  );
};

// ---------- Scene 2 · Ricoh history ----------
const M1 = ["haciendo", "en"];
const T1 = startsAt(1, M1);
const RicohTokio: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("ricohhq")} s0={1.3} s1={1.45} dim={0.3} />
    <Tag brand="RICOH" x={540} y={330} size={96} />
    <Chip text="📍 Tokio, Japón" x={540} y={500} a={at(1, "tokio") - 4} bg="#FFFFFF" size={56} />
    <Year y={720} from={1900} to={1936} a={at(1, "1936") - 6} color="#FFFFFF" size={220} />
    <Credit text={credit("ricohhq")} />
  </AbsoluteFill>
);
// 2D: light hits a photosensitive sheet and the exposed part darkens, leaving the shape of what covered it.
const Papel: React.FC = () => {
  const f = useCurrentFrame();
  const exp = interpolate(f, [6, 46], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#1B1F27" }}>
      <div style={{ position: "absolute", left: 540, top: 580, translate: "-50% -50%", fontSize: 170, opacity: 0.6 + 0.4 * Math.sin(f / 5) }}>☀️</div>
      {Array.from({ length: 7 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 300 + k * 80, top: 700, width: 10, height: 260 * exp, background: "linear-gradient(180deg, rgba(255,230,120,0.8), rgba(255,230,120,0))", borderRadius: 5 }} />
      ))}
      <div style={{ position: "absolute", left: 540, top: 1150, translate: "-50% -50%", width: 620, height: 400, borderRadius: 14, background: `rgb(${Math.round(245 - 150 * exp)},${Math.round(240 - 160 * exp)},${Math.round(225 - 150 * exp)})`, boxShadow: "0 24px 60px rgba(0,0,0,0.5)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 170, top: 90, width: 280, height: 220, background: "#F5F0E1", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120 }}>🍃</div>
      </div>
      <Center top={290} style={big(72)}>empezó haciendo</Center>
      <Center top={380} style={big(76, CMYK.y)}>papel fotosensible</Center>
    </AbsoluteFill>
  );
};
const Ricopy: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T1[2];
  const aR = at(1, "ricopy", t0) - 4;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #3A0A12 0%, #15060A 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={120} y1={1160} x2={960} y2={1160} stroke="#FFFFFF" strokeWidth={8} opacity={0.5} />
        <circle cx={260} cy={1160} r={20} fill="#FFFFFF" opacity={0.6} />
        <circle cx={760} cy={1160} r={28} fill={RC} stroke="#FFFFFF" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", left: 260, top: 1210, translate: "-50% 0", ...label(40, "#CFCFD6") }}>1936</div>
      <div style={{ position: "absolute", left: 260, top: 1260, translate: "-50% 0", ...label(30, "#CFCFD6") }}>papel</div>
      <Year y={560} from={1936} to={1955} a={0} color="#FFFFFF" size={200} />
      <div style={{ position: "absolute", left: 760, top: 960, translate: "-50% -50%", scale: String(pop(f, aR, 10)), background: "#FFFFFF", borderRadius: 22, padding: "18px 40px", boxShadow: "0 14px 34px rgba(0,0,0,0.5)", textAlign: "center" }}>
        <div style={label(30, "#5B6475")}>su primera copiadora</div>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 70, color: RC, whiteSpace: "nowrap" }}>Ricopy 101</div>
      </div>
      <Center top={290} style={big(74)}>lanzó su primera</Center>
      <Center top={380} style={big(84, "#FF8A96")}>copiadora 📠</Center>
    </AbsoluteFill>
  );
};

// ---------- Scene 3 · Ricoh today ----------
const M2 = ["copian"];
const RicohHoy: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("ricohmp-local")} s0={1.15} s1={1.3} pos="50% 45%" dim={0.25} />
    <Tag brand="RICOH" x={540} y={320} size={80} />
    <Center top={430} style={big(72)}>multifuncionales</Center>
    <Center top={520} style={big(80, CMYK.y)}>de oficina 🏢</Center>
    <Credit text={credit("ricohmp-local")} />
  </AbsoluteFill>
);
const Funciones: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(2, M2)[1];
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.5 + f * 0.012, 4.6, 2.0, [0, 0.8, 0])} look={[0, 0.8, 0]}>
        <Copier3D position={[0, 0, 0]} paper={(f % 14) / 14} />
      </World>
      <Chip text="📄 copian" x={250} y={330} a={at(2, "copian", t0) - 4} bg="#FFFFFF" size={54} rot={-3} />
      <Chip text="🖨️ imprimen" x={800} y={330} a={at(2, "imprimen", t0) - 4} bg={CMYK.y} size={54} rot={3} />
      <Chip text="🔍 escanean" x={540} y={470} a={at(2, "escanean", t0) - 4} bg={RC} fg="#FFFFFF" size={54} />
      <Chip text="⏱️ todo el día" x={540} y={1300} a={at(2, "todo", t0) - 4} bg={INK} fg="#FFFFFF" size={50} />
    </AbsoluteFill>
  );
};

// ---------- Scene 4 · HP history ----------
const M3 = ["con", "ese"];
const T3 = startsAt(3, M3);
const Garaje: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("garage2")} s0={1.5} s1={1.7} pos="55% 50%" dim={0.25} />
    <Tag brand="HP" x={540} y={320} size={96} />
    <Year y={470} from={1900} to={1939} a={at(3, "1939") - 6} color="#FFFFFF" size={200} />
    <Chip text="🏠 un garaje" x={540} y={1180} a={at(3, "garaje") - 4} bg="#FFFFFF" size={56} />
    <Chip text="📍 Palo Alto, California" x={540} y={1300} a={at(3, "palo") - 4} bg={HC} fg="#FFFFFF" size={50} />
    <Credit text={credit("garage2")} />
  </AbsoluteFill>
);
const Fundadores: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[1];
  const card = (name: string, a: number, x: number, rot: number) => (
    <div style={{ position: "absolute", left: x, top: 900, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 10)), background: "#FFFFFF", borderRadius: 24, padding: "30px 36px", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", textAlign: "center", width: 440 }}>
      <div style={{ fontSize: 110 }}>👨‍🔧</div>
      <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 50, color: INK, whiteSpace: "nowrap" }}>{name}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <FotoBg src={ph("garage2")} s0={1.8} s1={1.9} dim={0.6} blur={6} />
      {card("Bill Hewlett", at(3, "bill", t0) - 4, 290, -4)}
      {card("Dave Packard", at(3, "dave", t0) - 4, 790, 4)}
      <Center top={300} style={big(74)}>los fundadores</Center>
      <Center top={1180} style={{ ...big(150, HC), opacity: pop(f, at(3, "packard", t0) + 4, 8) }}>H + P</Center>
      <Credit text={credit("garage2")} />
    </AbsoluteFill>
  );
};
const Historico: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("garage")} s0={1.05} s1={1.18} pos="50% 40%" dim={0.25} />
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", scale: String(pop(f, at(3, "histórico", T3[2]) - 6, 10)), background: "#2F5D46", border: "8px solid #D9C27A", borderRadius: 20, padding: "22px 44px", boxShadow: "0 18px 40px rgba(0,0,0,0.5)", textAlign: "center" }}>
        <div style={label(36, "#D9C27A")}>HOY ES</div>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 76, color: "#FFFFFF", whiteSpace: "nowrap" }}>sitio histórico 🏛️</div>
      </div>
      <Center top={300} style={big(76)}>ese garaje…</Center>
      <Credit text={credit("garage")} />
    </AbsoluteFill>
  );
};

// ---------- Scene 5 · HP today ----------
const M4 = ["hoy"];
const T4 = startsAt(4, M4);
const LaserJet: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #DCE3EA 0%, #9FB0C0 100%)" }} />
      <Img src={staticFile(ph("lj1100"))} style={{ position: "absolute", left: 60, top: 640, width: 960, height: 520, objectFit: "contain", scale: String(1 + f * 0.0015) }} />
      <Year y={290} from={1939} to={1984} a={0} color="#FFFFFF" size={190} />
      <Chip text="⚡ HP LaserJet" x={540} y={560} a={at(4, "laserjet") - 4} bg={HC} fg="#FFFFFF" size={64} />
      <div style={{ position: "absolute", left: 540, top: 1250, translate: "-50% -50%", scale: String(pop(f, at(4, "populares") - 4, 10)), background: "#FFFFFF", borderRadius: 22, padding: "18px 36px", boxShadow: "0 14px 34px rgba(0,0,0,0.45)", textAlign: "center" }}>
        <div style={label(34, "#5B6475")}>una de las impresoras láser</div>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: INK, whiteSpace: "nowrap" }}>más populares ⭐</div>
      </div>
      <Credit text={credit("lj1100")} />
    </AbsoluteFill>
  );
};
const HpHoy: React.FC = () => {
  const t0 = T4[1];
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Panel x={0} w={538} src={ph("deskjet")} bg="#E9EEF5" contain top={700} />
      <Panel x={542} w={538} src={ph("lj1100")} bg="#DCE3EA" contain top={700} />
      <Tag brand="HP" x={540} y={320} size={90} />
      <Chip text="💧 tinta" x={270} y={560} a={at(4, "tinta", t0) - 4} bg={HC} fg="#FFFFFF" size={58} />
      <Chip text="⚡ láser" x={810} y={560} a={at(4, "láser", t0) - 4} bg="#FFFFFF" size={58} />
      <Chip text="🏠 casa" x={270} y={1260} a={at(4, "casa", t0) - 4} bg="#FFFFFF" size={58} />
      <Chip text="🏢 oficina" x={810} y={1260} a={at(4, "oficina", t0) - 4} bg={CMYK.y} size={58} />
      <Credit text={credit("deskjet", "lj1100")} />
    </AbsoluteFill>
  );
};

// ---------- Scene 6 · Which one ----------
const M5 = ["las"];
const Cual: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F3F4F6 0%, #D1D5DB 100%)" }}>
      <Center top={300} style={big(84, INK)}>¿cuál escoger?</Center>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", fontSize: 260, rotate: `${Math.sin(f / 6) * 8}deg` }}>🤔</div>
      <div style={{ position: "absolute", left: 540, top: 1180, translate: "-50% -50%", scale: String(pop(f, at(5, "depende") - 4, 10)), background: CMYK.m, borderRadius: 24, padding: "22px 44px", boxShadow: "0 14px 34px rgba(0,0,0,0.35)", ...big(70), whiteSpace: "nowrap" }}>depende de tu negocio</div>
    </AbsoluteFill>
  );
};
const Tamanos: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(5, M5)[1];
  const col = (brand: "RICOH" | "HP", x: number) => (
    <>
      <Tag brand={brand} x={x} y={640} a={2} size={70} />
      <div style={{ position: "absolute", left: x, top: 900, translate: "-50% -50%", scale: String(pop(f, at(5, "pequeños", t0) - 4, 10)), ...label(52, INK), textAlign: "center" }}>
        <div style={{ fontSize: 80 }}>🖨️</div>pequeños
      </div>
      <div style={{ position: "absolute", left: x, top: 1170, translate: "-50% -50%", scale: String(pop(f, at(5, "grandes", t0) - 4, 10)), ...label(52, INK), textAlign: "center" }}>
        <div style={{ fontSize: 170, lineHeight: 1 }}>🖨️</div>grandes
      </div>
    </>
  );
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F3F4F6 0%, #D1D5DB 100%)" }}>
      <div style={{ position: "absolute", left: 539, top: 560, width: 3, height: 760, background: "#9CA3AF" }} />
      {col("RICOH", 270)}
      {col("HP", 810)}
      <Center top={300} style={big(76, INK)}>las dos tienen equipos</Center>
      <Center top={390} style={big(76, CMYK.m)}>pequeños y grandes</Center>
    </AbsoluteFill>
  );
};

// ---------- Scene 7 · Examples ----------
const M6 = ["si"];
const T6 = startsAt(6, M6);
const OficinaRicoh: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.35 + f * 0.01, 5.6, 2.0, [0, 0.8, 0])} look={[0, 1.05, 0]}>
        <Copier3D position={[0.5, 0, 0]} paper={(f % 12) / 12} />
        <Toy position={[-1.1, 0, 0.5]} rotY={0.6} {...OFFICE} anim="carry" />
      </World>
      <Center top={290} style={big(66)}>si tu oficina…</Center>
      <Chip text="📄📄 saca muchas copias" x={540} y={440} a={at(6, "muchas") - 4} bg="#FFFFFF" size={50} rot={-2} />
      <Chip text="🔍 y escanea a diario" x={540} y={560} a={at(6, "escanea") - 4} bg={CMYK.y} size={50} rot={2} />
      <div style={{ position: "absolute", left: 540, top: 1280, translate: "-50% -50%", scale: String(pop(f, at(6, "multifuncional") - 4, 10)), background: RC, borderRadius: 24, padding: "16px 36px", border: "5px solid #FFFFFF", boxShadow: "0 14px 34px rgba(0,0,0,0.4)", textAlign: "center", whiteSpace: "nowrap" }}>
        <div style={label(34)}>👉 una multifuncional</div>
        <div style={{ ...big(76), letterSpacing: 4 }}>RICOH</div>
      </div>
    </AbsoluteFill>
  );
};
const CasaHp: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T6[1];
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #E9EEF5 0%, #B9C6D6 100%)" }} />
      <Img src={staticFile(ph("deskjet"))} style={{ position: "absolute", left: 90, top: 650, width: 900, height: 520, objectFit: "contain", borderRadius: 24, scale: String(1 + f * 0.0015) }} />
      <Center top={290} style={big(66)}>si imprimes…</Center>
      <Chip text="🏠 en casa" x={300} y={450} a={at(6, "casa", t0) - 4} bg="#FFFFFF" size={54} rot={-3} />
      <Chip text="🏪 negocio pequeño" x={720} y={560} a={at(6, "negocio", t0) - 4} bg={CMYK.y} size={50} rot={3} />
      <div style={{ position: "absolute", left: 540, top: 1280, translate: "-50% -50%", scale: String(pop(f, at(6, "impresora", t0) - 4, 10)), background: HC, borderRadius: 24, padding: "16px 36px", border: "5px solid #FFFFFF", boxShadow: "0 14px 34px rgba(0,0,0,0.4)", textAlign: "center", whiteSpace: "nowrap" }}>
        <div style={label(34)}>👉 una impresora</div>
        <div style={{ ...big(76), letterSpacing: 4 }}>HP</div>
      </div>
      <Credit text={credit("deskjet")} />
    </AbsoluteFill>
  );
};

// ---------- Scene 8 · Close ----------
const M7 = ["te", "escríbenos"];
const T7 = startsAt(7, M7);
const LasDos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Panel x={0} w={538} src={IM2702} bg="#F3F4F6" contain top={700} />
      <Panel x={542} w={538} src={ph("deskjet")} bg="#E9EEF5" contain top={760} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <EdayLogo width={420} />
      </div>
      <Tag brand="RICOH" x={270} y={1230} a={at(7, "dos") - 4} size={64} />
      <Tag brand="HP" x={810} y={1230} a={at(7, "marcas") - 4} size={70} />
      <Center top={1340} style={{ ...big(60), opacity: pop(f, at(7, "marcas"), 8) }}>trabajamos las dos ✅</Center>
      <Credit text={credit("im2702", "deskjet")} />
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
      <Center top={370} style={big(74, CMYK.m)}>la que de verdad necesitas</Center>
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
      <Center top={850} style={big(70)}>¿Ricoh o HP?</Center>
      <Center top={940} style={big(66, CMYK.y)}>te asesoramos 💪</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1070, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, scale: String(pop(f, 8, 10)) }}>
        <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 54, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={label(40)}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
      </div>
    </AbsoluteFill>
  );
};

const CLOSE_S = (Math.ceil(((voice.seconds[7] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-ricoh-hp",
  rate: RATE,
  listOf: 1,
  giftStep: 7,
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
    { name: "Gancho", shots: shotsOf(0, [Duelo, Justo], M0) },
    { name: "Ricoh historia", shots: shotsOf(1, [RicohTokio, Papel, Ricopy], M1) },
    { name: "Ricoh hoy", shots: shotsOf(2, [RicohHoy, Funciones], M2) },
    { name: "HP historia", shots: shotsOf(3, [Garaje, Fundadores, Historico], M3) },
    { name: "HP hoy", shots: shotsOf(4, [LaserJet, HpHoy], M4) },
    { name: "Cuál", shots: shotsOf(5, [Cual, Tamanos], M5) },
    { name: "Ejemplos", shots: shotsOf(6, [OficinaRicoh, CasaHp], M6) },
    {
      name: "Cierre",
      shots: [
        { C: LasDos, w: T7[1] / RATE },
        { C: Escoger, w: (T7[2] - T7[1]) / RATE },
        { C: Whats, w: CLOSE_S - T7[2] / RATE },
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
  { at: wordFrame(0, "justo"), file: "sello", vol: 0.5 },
  { at: wordFrame(1, "1936"), file: "riser", vol: 0.35, dur: 40 },
  { at: wordFrame(1, "papel"), file: "camara", vol: 0.45 },
  { at: wordFrame(1, "ricopy"), file: "sello", vol: 0.5 },
  { at: wordFrame(2, "copian"), file: "escaner", vol: 0.35, dur: 70 },
  { at: wordFrame(3, "1939"), file: "riser", vol: 0.35, dur: 40 },
  { at: wordFrame(3, "bill"), file: "tap", vol: 0.5 },
  { at: wordFrame(3, "dave"), file: "tap", vol: 0.5 },
  { at: wordFrame(3, "histórico"), file: "sello", vol: 0.5 },
  { at: wordFrame(4, "laserjet"), file: "zoom", vol: 0.4 },
  { at: wordFrame(4, "populares"), file: "burbuja", vol: 0.45 },
  { at: wordFrame(5, "depende"), file: "golpe", vol: 0.45 },
  { at: wordFrame(6, "ricoh"), file: "tap", vol: 0.5 },
  { at: wordFrame(6, "hp"), file: "tap", vol: 0.5 },
  { at: Base.starts[7] + 2, file: "burbuja", vol: 0.5 },
  { at: wordFrame(7, "escríbenos") + 2, file: "teclas", vol: 0.4 },
  { at: wordFrame(7, "whatsapp") + 4, file: "whatsapp", vol: 0.6 },
];

export const EdayRicohHp = {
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

export const MiniEdayRicohHp: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 538, height: 1920, overflow: "hidden", background: "#F3F4F6" }}>
      <Img src={staticFile(IM2702)} style={{ position: "absolute", left: 0, top: 640, width: 538, height: 538, objectFit: "contain" }} />
    </div>
    <div style={{ position: "absolute", left: 542, top: 0, width: 538, height: 1920, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "#E9EEF5" }} />
      <Img src={staticFile(ph("deskjet"))} style={{ position: "absolute", left: 0, top: 690, width: 538, height: 440, objectFit: "contain" }} />
    </div>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,20,28,0.85) 0%, rgba(20,20,28,0.05) 40%, rgba(20,20,28,0.05) 60%, rgba(20,20,28,0.8) 100%)" }} />
    <Tag brand="RICOH" x={240} y={300} a={-30} size={90} />
    <Tag brand="HP" x={840} y={300} a={-30} size={90} />
    <div style={{ position: "absolute", left: 540, top: 300, translate: "-50% -50%", width: 150, height: 150, borderRadius: 75, background: CMYK.y, border: "9px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...big(70, INK) }}>VS</div>
    <Center top={470} style={{ ...big(100), whiteSpace: "nowrap" }}>¿cuál te conviene?</Center>
    <Center top={1290} style={{ ...big(72, CMYK.y), whiteSpace: "nowrap" }}>⚖️ duelo justo</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={320} />
    </div>
  </AbsoluteFill>
);
