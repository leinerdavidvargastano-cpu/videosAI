// Zentravelmed · Advert "El mundo tiene muchos lugares por descubrir" — destinations (~31 s, 2026-12-03).
// User's prompt, approved: a real Wikimedia photo of every named place (Cartagena, San Andrés, Medellín, Eje Cafetero,
// Tayrona, Cancún, Punta Cana, Río, Machu Picchu, New York, Paris, Rome, Swiss Alps, Japan, Dubai), cut on the words
// of the voice, with gold name tags, polaroid drops, a zoom into the Earth and a gold logo reveal. Forest green,
// gold, cream and white; logo watermark the whole video. No packages, prices or offers.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-destinos.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { ZEN_CONTACT } from "./brand";
import { Credit, FotoBg, Polaroid } from "../estilos/fotos";
import { hand } from "../estilos/papel";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.35;
const C = { green: "#123D26", green2: "#1F5C38", gold: "#D4AF37", gold2: "#F3D77A", cream: "#F5EFE0", white: "#FFFFFF" };
const GOLD_TEXT: React.CSSProperties = { backgroundImage: `linear-gradient(180deg, ${C.gold2} 0%, ${C.gold} 55%, #A9812A 100%)`, WebkitBackgroundClip: "text", color: "transparent" };
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-destinos/${n}.jpg`;

// ---------- Timing ----------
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
const shotsOf = (i: number, cs: React.FC[], marks: string[], cut = true): SerieShot[] => {
  const t = [...startsAt(i, marks), voice.seconds[i] as number];
  return cs.map((Comp, k) => ({ C: Comp, w: Math.max(0.4, t[k + 1] - t[k]), ...(cut && k > 0 ? { t: "cut" as const } : {}) }));
};

// ---------- Credits (Wikimedia Commons) ----------
const CR: Record<string, string> = {
  cartagena: "Jorge Láscar · CC BY 2.0",
  sanandres: "Carlosguaimaro · CC BY-SA 4.0",
  tayrona: "Jorge Láscar · CC BY 2.0",
  cocora: "Bernard Gagnon · CC BY-SA 4.0",
  medellin: "Steffen Schmitz · CC BY-SA 4.0",
  cancun: "Luka Peternel · CC BY-SA 4.0",
  puntacana: "Oleg Yunakov · CC BY-SA 4.0",
  rio: "Arne Müseler · CC BY-SA 3.0 de",
  machupicchu: "Diego Delso · CC BY-SA 4.0",
  nuevayork: "Percival Kestreltail · CC BY-SA 3.0",
  paris: "Benh LIEU SONG · dominio público",
  roma: "Wilfredo Rodríguez · CC0",
  alpes: "Dirk Beyer · CC BY-SA 3.0",
  japon: "Stjepko Krehula · CC BY 4.0",
  dubai: "Laika ac · CC BY-SA 2.0",
  tierra: "NASA, Apollo 17 · dominio público",
  "nubes-vuelo": "Harry Knight · CC0",
};
const credit = (...ns: string[]) => `${ns.map((n) => CR[n]).join(" · ")} · Wikimedia Commons`;

// Gold tag with the place name, sticks to the bottom-middle of the frame.
const Tag: React.FC<{ text: string; a?: number; top?: number }> = ({ text, a = 2, top = 1180 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 10);
  return (
    <div style={{ position: "absolute", left: 540, top, translate: "-50% 0", scale: String(p), display: "flex", alignItems: "center", gap: 12, background: "rgba(18,61,38,0.9)", border: `4px solid ${C.gold}`, borderRadius: 999, padding: "10px 30px", ...label(50, C.cream), whiteSpace: "nowrap", boxShadow: "0 14px 30px rgba(0,0,0,0.35)" }}>
      <span style={{ color: C.gold2 }}>📍</span>
      {text}
    </div>
  );
};
const Banner: React.FC<{ text: string; a?: number; top?: number }> = ({ text, a = 0, top = 300 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 12);
  return (
    <div style={{ position: "absolute", left: 50, right: 50, top, display: "flex", justifyContent: "center", opacity: p, translate: `0 ${(1 - p) * 40}px` }}>
      <div style={{ background: "rgba(18,61,38,0.9)", border: `4px solid ${C.gold}`, borderRadius: 24, padding: "16px 34px", ...label(58, C.cream), textAlign: "center", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }}>{text}</div>
    </div>
  );
};
// One place: real photo, drone move, gold tag.
const Place: React.FC<{ n: string; name: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; pos?: string; banner?: string }> = ({ n, name, s0 = 1.15, s1 = 1.32, x0 = 0, x1 = 0, y0 = 0, y1 = 0, pos, banner }) => (
  <AbsoluteFill>
    <FotoBg src={ph(n)} s0={s0} s1={s1} x0={x0} x1={x1} y0={y0} y1={y1} pos={pos} dur={60} />
    {banner ? <Banner text={banner} /> : null}
    <Tag text={name} />
    <Credit text={credit(n)} />
  </AbsoluteFill>
);

// ---------- 1. Intro ----------
const Nubes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("nubes-vuelo")} s0={1.2} s1={2.0} dur={50} pos="35% 60%" />
      {[0, 1, 2, 3].map((k) => {
        const t = ((f * 1.8 + k * 25) % 100) / 100;
        return <div key={k} style={{ position: "absolute", left: 540 + (k % 2 ? 1 : -1) * t * 700, top: 960 + (k < 2 ? -1 : 1) * t * 500, width: 600 + t * 900, height: 300 + t * 450, translate: "-50% -50%", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%)", filter: "blur(10px)", opacity: t < 0.2 ? t * 5 : 1 - t }} />;
      })}
      <Center top={560} style={{ ...label(66, C.white), textShadow: "0 4px 14px rgba(0,0,0,0.6)", padding: "0 60px" }}>¿CUÁL SERÁ TU PRÓXIMO DESTINO?</Center>
      <Credit text={credit("nubes-vuelo")} />
    </AbsoluteFill>
  );
};
const PINS = [
  { x: 470, y: 820 },
  { x: 610, y: 1010 },
  { x: 560, y: 760 },
  { x: 700, y: 900 },
  { x: 420, y: 1060 },
];
const Tierra: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 70], [0.75, 1.35], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#03060F" }}>
      {Array.from({ length: 60 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: (k * 173) % 1080, top: (k * 311) % 1920, width: 3, height: 3, borderRadius: 2, background: "#FFFFFF", opacity: 0.5 + ((k * 7) % 5) / 10 }} />
      ))}
      <div style={{ position: "absolute", left: 540, top: 930, width: 860, height: 860, translate: "-50% -50%", scale: String(z), rotate: `${f * 0.15}deg`, borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 80px rgba(120,180,255,0.45)" }}>
        <Img src={staticFile(ph("tierra"))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: "1.08" }} />
      </div>
      {PINS.map((p, k) => (
        <div key={k} style={{ position: "absolute", left: p.x, top: p.y, translate: "-50% -100%", fontSize: 70, scale: String(pop(f, 10 + k * 5, 8)), filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.6)) sepia(1) saturate(4) hue-rotate(5deg)" }}>📍</div>
      ))}
      <Center top={280} style={{ ...label(66, C.gold2), padding: "0 60px" }}>¿CUÁL SERÁ TU PRÓXIMO DESTINO?</Center>
      <Credit text={credit("tierra")} />
    </AbsoluteFill>
  );
};

// ---------- 2. Colombia ----------
const M1 = ["playas", "montañas", "ciudades", "y"];
const Cartagena: React.FC = () => <Place n="cartagena" name="Cartagena" banner="🇨🇴 DESCUBRE COLOMBIA" s0={1.2} s1={1.4} />;
const Playas: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: C.green }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 958, overflow: "hidden", translate: `${(1 - split) * -1080}px 0` }}>
        <FotoBg src={ph("sanandres")} s0={1.1} s1={1.25} pos="50% 70%" />
        <Tag text="San Andrés" top={760} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 962, bottom: 0, overflow: "hidden", translate: `${(1 - split) * 1080}px 0` }}>
        <FotoBg src={ph("tayrona")} s0={1.15} s1={1.3} />
        <Tag text="Parque Tayrona" top={40} a={5} />
      </div>
      <Credit text={credit("sanandres", "tayrona")} />
    </AbsoluteFill>
  );
};
const Cocora: React.FC = () => <Place n="cocora" name="Eje Cafetero" s0={1.3} s1={1.5} x0={-3} x1={3} />;
const Medellin: React.FC = () => <Place n="medellin" name="Medellín" s0={2.0} s1={2.2} x0={4} x1={-4} />;
const ColombiaCollage: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("cocora")} blur={14} dim={0.35} s0={1.2} s1={1.3} />
    <Polaroid src={ph("cartagena")} x={300} y={620} w={380} h={290} rot={-7} at={0} caption="Cartagena" seed="c1" />
    <Polaroid src={ph("sanandres")} x={780} y={700} w={380} h={290} rot={6} at={4} caption="San Andrés" seed="c2" />
    <Polaroid src={ph("medellin")} x={540} y={1100} w={420} h={300} rot={-2} at={8} caption="Medellín" seed="c3" />
    <Center top={260} style={{ fontFamily: hand, fontWeight: 700, fontSize: 90, color: C.gold2, textShadow: "0 4px 12px rgba(0,0,0,0.6)" }}>experiencias inolvidables</Center>
    <Credit text={credit("cartagena", "sanandres", "medellin")} />
  </AbsoluteFill>
);

// ---------- 3. Caribbean and America ----------
const M2 = ["cancún", "punta", "perú", "brasil", "grandes"];
const CaribeIntro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("cancun")} s0={1.5} s1={1.3} dur={90} />
      <Banner text="🌴 CARIBE Y AMÉRICA" top={330} />
      <div style={{ position: "absolute", left: -200 + f * 18, top: 760 - f * 2, fontSize: 120, rotate: "10deg", filter: "drop-shadow(0 10px 10px rgba(0,0,0,0.4))" }}>✈️</div>
      <Credit text={credit("cancun")} />
    </AbsoluteFill>
  );
};
const Cancun: React.FC = () => <Place n="cancun" name="Cancún, México" s0={1.15} s1={1.3} />;
const PuntaCana: React.FC = () => <Place n="puntacana" name="Punta Cana, Rep. Dominicana" s0={1.2} s1={1.35} />;
const Machu: React.FC = () => <Place n="machupicchu" name="Machu Picchu, Perú" s0={1.25} s1={1.4} />;
const Rio: React.FC = () => <Place n="rio" name="Río de Janeiro, Brasil" s0={1.05} s1={1.2} y0={3} y1={0} />;
const NuevaYork: React.FC = () => <Place n="nuevayork" name="Nueva York" s0={1.6} s1={1.8} x0={3} x1={-3} />;

// ---------- 4. Europe, Asia and more ----------
const M3 = ["destinos", "hay"];
const Europa: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("roma")} blur={10} dim={0.35} s0={1.2} s1={1.3} />
    <Banner text="🌍 EUROPA, ASIA Y MUCHO MÁS" top={300} />
    <Polaroid src={ph("paris")} x={320} y={900} w={400} h={520} rot={-6} at={0} caption="París" seed="e1" pos="50% 30%" />
    <Polaroid src={ph("roma")} x={760} y={820} w={420} h={320} rot={5} at={5} caption="Roma" seed="e2" from="right" />
    <Polaroid src={ph("japon")} x={640} y={1230} w={440} h={300} rot={-3} at={Math.max(8, Math.round(((startsAt(3, ["asia"])[1]) / RATE) * 30) - 4)} caption="Japón" seed="e3" />
    <Credit text={credit("paris", "roma", "japon")} />
  </AbsoluteFill>
);
const Dubai: React.FC = () => <Place n="dubai" name="Dubái" s0={1.2} s1={1.4} y0={3} y1={-2} />;
const Alpes: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("alpes")} s0={1.05} s1={1.2} />
    <Tag text="Alpes suizos" />
    <Center top={300} style={{ fontFamily: hand, fontWeight: 700, fontSize: 92, color: C.gold2, textShadow: "0 4px 12px rgba(0,0,0,0.6)" }}>tu próxima aventura</Center>
    <Credit text={credit("alpes")} />
  </AbsoluteFill>
);

// ---------- 5. Close ----------
const ALL = ["cartagena", "sanandres", "medellin", "cocora", "tayrona", "cancun", "puntacana", "rio", "machupicchu", "nuevayork", "paris", "roma", "alpes", "japon", "dubai"];
const Rafaga: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(ALL.length - 1, Math.floor(f / 5));
  return (
    <AbsoluteFill>
      <FotoBg src={ph(ALL[k])} s0={1.15 + (f % 5) * 0.02} s1={1.15} dur={1} dim={0.25} />
      <AbsoluteFill style={{ background: C.white, opacity: f % 5 === 0 ? 0.25 : 0 }} />
      <Center top={560} style={{ ...label(62, C.cream), textShadow: "0 4px 14px rgba(0,0,0,0.7)", padding: "0 60px" }}>TE AYUDAMOS A ENCONTRAR TU DESTINO IDEAL</Center>
    </AbsoluteFill>
  );
};
const Avion: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 36], [-200, 1280], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #7FB8E8 0%, ${C.cream} 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M -200 1100 Q 540 ${700} ${x} ${900 - (x / 1280) * 100}`} fill="none" stroke={C.gold} strokeWidth={10} strokeDasharray="24 18" />
      </svg>
      <div style={{ position: "absolute", left: x, top: 900 - (x / 1280) * 100, translate: "-50% -50%", fontSize: 170, rotate: "8deg", filter: "drop-shadow(0 14px 14px rgba(0,0,0,0.3))" }}>✈️</div>
      <Center top={380} style={{ ...label(62, C.green), padding: "0 60px" }}>CUÉNTANOS DÓNDE QUIERES IR</Center>
    </AbsoluteFill>
  );
};
const LogoFinal: React.FC = () => {
  const f = useCurrentFrame();
  const ring = interpolate(f, [0, 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shine = interpolate(f, [10, 40], [-0.4, 1.4], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 38%, ${C.green2} 0%, ${C.green} 80%)` }}>
      {Array.from({ length: 30 }, (_, k) => {
        const t = ((f + k * 7) % 80) / 80;
        const a = (k / 30) * Math.PI * 2;
        return <div key={k} style={{ position: "absolute", left: 540 + Math.cos(a) * (260 + t * 260), top: 660 + Math.sin(a) * (260 + t * 260), width: 10, height: 10, borderRadius: 5, background: C.gold2, opacity: (1 - t) * 0.9, boxShadow: `0 0 12px ${C.gold}` }} />;
      })}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={660} r={240} fill="none" stroke={C.gold} strokeWidth={10} pathLength={1} style={{ strokeDasharray: `${ring} 1` }} transform="rotate(-90 540 660)" />
      </svg>
      <div style={{ position: "absolute", left: 540, top: 660, translate: "-50% -50%", scale: String(pop(f, 4, 16)) }}>
        <div style={{ position: "relative", borderRadius: "50%", border: `10px solid ${C.gold}`, boxShadow: "0 0 60px rgba(212,175,55,0.55)", overflow: "hidden" }}>
          <Logo size={380} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(105deg, rgba(255,255,255,0) ${(shine - 0.15) * 100}%, rgba(255,240,190,0.75) ${shine * 100}%, rgba(255,255,255,0) ${(shine + 0.15) * 100}%)` }} />
        </div>
      </div>
      <Center top={950} style={{ fontFamily: serif, fontWeight: 800, fontSize: 100, letterSpacing: 1, ...GOLD_TEXT, opacity: pop(f, 10, 12) }}>ZENTRAVELMED</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1085, display: "flex", justifyContent: "center", gap: 22 }}>
        {["VIAJA.", "DESCUBRE.", "VIVE."].map((w, k) => (
          <div key={w} style={{ ...label(48, C.cream), opacity: pop(f, 16 + k * 5, 10) }}>{w}</div>
        ))}
      </div>
      <Center top={1190} style={{ ...label(46, C.gold2), opacity: pop(f, 30, 10) }}>✈️ TU PRÓXIMO DESTINO TE ESPERA</Center>
      <div style={{ position: "absolute", left: 540, top: 1270, translate: "-50% 0", scale: String(pop(f, 38, 12)), background: C.gold, borderRadius: 40, padding: "14px 36px", ...label(46, C.green), whiteSpace: "nowrap", boxShadow: "0 12px 0 #8C6D1C" }}>📲 ESCRÍBENOS Y COTIZA TU VIAJE</div>
      <Center top={1390} style={{ ...label(38, C.cream), opacity: pop(f, 44, 10) }}>WhatsApp {ZEN_CONTACT.whatsapp}</Center>
    </AbsoluteFill>
  );
};

const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 230, display: "flex", alignItems: "center", gap: 10, opacity: 0.75, pointerEvents: "none" }}>
    <div style={{ ...label(24, C.cream), textShadow: "0 2px 8px rgba(0,0,0,0.6)", letterSpacing: 1 }}>ZENTRAVELMED</div>
    <div style={{ borderRadius: "50%", border: `3px solid ${C.gold}` }}>
      <Logo size={56} />
    </div>
  </div>
);

const T4 = startsAt(4, ["cuéntanos", "tu"]);
const CLOSE_S = (Math.ceil(((voice.seconds[4] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-destinos",
  rate: RATE,
  listOf: 1,
  giftStep: 4,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "slide", "zoom", "push"],
  brand: { Bug: () => null, highlight: C.gold2, captionBox: "rgba(18,61,38,0.85)", base: "#0B0B10" },
  steps: [
    { name: "Intro", shots: shotsOf(0, [Nubes, Tierra], ["el"], false) },
    { name: "Colombia", shots: shotsOf(1, [Cartagena, Playas, Cocora, Medellin, ColombiaCollage], M1) },
    { name: "Caribe y América", shots: shotsOf(2, [CaribeIntro, Cancun, PuntaCana, Machu, Rio, NuevaYork], M2) },
    { name: "Europa y el mundo", shots: shotsOf(3, [Europa, Dubai, Alpes], M3) },
    {
      name: "Cierre",
      shots: [
        { C: Rafaga, w: T4[1] / RATE },
        { C: Avion, w: (T4[2] - T4[1]) / RATE, t: "cut" },
        { C: LogoFinal, w: CLOSE_S - T4[2] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "top10/avion", vol: 0.5, dur: 60 },
  { at: wordFrame(0, "el") - 2, file: "top10/whoosh", vol: 0.45 },
  { at: Base.starts[1] + 2, file: "top10/boom", vol: 0.4, dur: 40 },
  { at: wordFrame(1, "playas"), file: "zen/agua", vol: 0.3, dur: 40 },
  { at: wordFrame(1, "montañas"), file: "top10/whoosh", vol: 0.3 },
  { at: wordFrame(1, "ciudades"), file: "top10/whoosh", vol: 0.3 },
  { at: Base.starts[2] + 2, file: "top10/avion", vol: 0.4, dur: 50 },
  { at: wordFrame(2, "cancún"), file: "zen/agua", vol: 0.3, dur: 40 },
  { at: wordFrame(2, "perú"), file: "top10/whoosh", vol: 0.35 },
  { at: wordFrame(2, "brasil"), file: "top10/whoosh", vol: 0.35 },
  { at: wordFrame(2, "grandes"), file: "top10/whoosh", vol: 0.35 },
  { at: Base.starts[3] + 2, file: "eday/papel", vol: 0.45 },
  { at: wordFrame(3, "asia"), file: "eday/papel", vol: 0.4 },
  { at: wordFrame(3, "destinos"), file: "top10/whoosh", vol: 0.35 },
  { at: wordFrame(3, "hay"), file: "eday/riser", vol: 0.3 },
  { at: wordFrame(4, "cuéntanos"), file: "top10/avion", vol: 0.5, dur: 60 },
  { at: wordFrame(4, "tu", 6.5), file: "top10/boom", vol: 0.5, dur: 45 },
];

export const ZenDestinos = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Watermark />
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

export const MiniZenDestinos: React.FC = () => (
  <AbsoluteFill style={{ background: C.green }}>
    {["cartagena", "machupicchu", "paris", "japon", "rio", "sanandres"].map((n, k) => (
      <div key={n} style={{ position: "absolute", left: (k % 2) * 540, top: 700 + Math.floor(k / 2) * 410, width: 540, height: 410, overflow: "hidden" }}>
        <Img src={staticFile(ph(n))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    ))}
    <Center top={200} style={{ fontFamily: serif, fontWeight: 800, fontSize: 120, ...GOLD_TEXT }}>DESTINOS</Center>
    <Center top={350} style={label(54, C.cream)}>¿cuál será el tuyo?</Center>
    <Center top={450} style={label(40, C.gold2)}>ZENTRAVELMED · VIAJA. DESCUBRE. VIVE.</Center>
  </AbsoluteFill>
);
