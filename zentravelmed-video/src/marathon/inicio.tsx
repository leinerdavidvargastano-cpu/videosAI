// Zentravelmed · Presentation video for the Instagram highlight «INICIO» (~30 s, 2026-12-03).
// User's prompt, approved: real Wikimedia photos (Colombia + the world) animated on top, 3D toys for the couple,
// family and friends, 2D itinerary/calendar/passport/boarding pass, gold logo reveal. Palette: dark green, elegant
// gold, cream and white. Logo watermark top-right the whole video. Key text kept in the middle (story safe area).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-inicio.json";
import { Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { outline } from "../edaycopy/insumos";
import { ZEN_CONTACT } from "./brand";
import { Credit, FotoBg, Polaroid } from "../estilos/fotos";
import { hand } from "../estilos/papel";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.35;
const C = { green: "#0F3D22", green2: "#1D5A36", gold: "#D4AF37", gold2: "#F3D77A", cream: "#F5EFE0", white: "#FFFFFF" };
const GOLD_TEXT: React.CSSProperties = { backgroundImage: `linear-gradient(180deg, ${C.gold2} 0%, ${C.gold} 55%, #A9812A 100%)`, WebkitBackgroundClip: "text", color: "transparent" };
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-inicio/${n}.jpg`;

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
const shotsOf = (i: number, cs: React.FC[], marks: string[], cutIn: number[] = []): SerieShot[] => {
  const t = [...startsAt(i, marks), voice.seconds[i] as number];
  return cs.map((Comp, k) => ({ C: Comp, w: Math.max(0.4, t[k + 1] - t[k]), ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

// Gold banner with an emoji, like a premium tag.
const Banner: React.FC<{ text: string; sub?: string; a?: number; top?: number }> = ({ text, sub, a = 0, top = 300 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 12);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: p, translate: `0 ${(1 - p) * 40}px` }}>
      <div style={{ background: "rgba(15,61,34,0.88)", border: `4px solid ${C.gold}`, borderRadius: 24, padding: "16px 34px", ...label(56, C.cream), textAlign: "center", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }}>{text}</div>
      {sub ? <div style={{ ...label(42, C.gold2), textShadow: "0 3px 10px rgba(0,0,0,0.7)", textAlign: "center" }}>{sub}</div> : null}
    </div>
  );
};
// Quick photo montage (one photo every `every` frames, with a push-in).
const Montage: React.FC<{ photos: string[]; every?: number; credit?: string }> = ({ photos, every = 18, credit }) => {
  const f = useCurrentFrame();
  const k = Math.min(photos.length - 1, Math.floor(f / every));
  const local = f - k * every;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, scale: String(1 + (local / every) * 0.1) }}>
        <FotoBg src={ph(photos[k])} s0={1.12} s1={1.12} dur={1} dim={0.2} />
      </div>
      <AbsoluteFill style={{ background: C.white, opacity: interpolate(local, [0, 3], [0.45, 0], clamp) * (f > 3 ? 1 : 0) }} />
      {credit ? <Credit text={credit} /> : null}
    </AbsoluteFill>
  );
};

// ---------- 1. Welcome ----------
const M0 = ["el"];
const Nubes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("nubes-vuelo")} s0={1.2} s1={1.9} dur={60} pos="35% 60%" />
      {/* clouds rushing past the camera */}
      {[0, 1, 2, 3].map((k) => {
        const t = ((f * 1.6 + k * 25) % 100) / 100;
        return <div key={k} style={{ position: "absolute", left: 540 + (k % 2 ? 1 : -1) * t * 700, top: 960 + (k < 2 ? -1 : 1) * t * 500, width: 600 + t * 900, height: 300 + t * 450, translate: "-50% -50%", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%)", filter: "blur(10px)", opacity: t < 0.2 ? t * 5 : 1 - t }} />;
      })}
      <Credit text="Harry Knight · CC0 · Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const Bienvenido: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Montage photos={["cayo-bolivar", "cocora", "venecia-salute", "uyuni-espejo"]} every={20} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, rgba(15,61,34,0.15) 0%, rgba(15,61,34,0.55) 80%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", scale: String(pop(f, 0, 14)) }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 100, letterSpacing: 1, ...GOLD_TEXT, filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.6))" }}>ZENTRAVELMED</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", gap: 24 }}>
        {["VIAJA.", "DESCUBRE.", "VIVE."].map((w, k) => (
          <div key={w} style={{ ...label(54, C.cream), textShadow: "0 3px 10px rgba(0,0,0,0.7)", opacity: pop(f, 8 + k * 6, 10) }}>{w}</div>
        ))}
      </div>
      <Credit text="Fotos: Wikimedia Commons (…some guy CC BY 2.0, B. Gagnon CC BY-SA 4.0, J. Herzog CC BY 4.0, C. Crouzet CC BY-SA 4.0)" />
    </AbsoluteFill>
  );
};

// ---------- 2. Destinations ----------
const M1 = ["desde", "hasta"];
const T1 = startsAt(1, M1);
const Destinos: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("cartagena-atardecer")} s0={1.3} s1={1.45} />
    <Banner text="🌎 DESTINOS NACIONALES E INTERNACIONALES" top={560} />
    <Credit text="Igvir Ramirez · CC BY-SA 2.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const Colombia: React.FC = () => (
  <AbsoluteFill>
    <Montage photos={["guatape-dron", "cocora", "sanandres", "cano-rio"]} every={Math.round((((T1[2] - T1[1]) / RATE) * 30) / 4)} />
    <Banner text="🇨🇴 COLOMBIA" sub="Guatapé · Cocora · San Andrés · Caño Cristales" top={600} />
    <Credit text="Juan Gómez CC BY 2.0 · B. Gagnon, Carlosguaimaro CC BY-SA 4.0 · M. Carvajal CC BY 3.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const Mundo: React.FC = () => (
  <AbsoluteFill>
    <Montage photos={["santorini-caldera", "uyuni-espejo", "venecia-salute", "china-tianzi"]} every={Math.round(((((voice.seconds[1] as number) - T1[2]) / RATE) * 30) / 4)} />
    <Banner text="🌍 EL MUNDO" sub="Grecia · Bolivia · Italia · China" top={600} />
    <Credit text="S. Jurvetson CC BY 2.0 · C. Crouzet CC BY-SA 4.0 · J. Herzog CC BY 4.0 · ICOLEF CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);

// ---------- 3. Tours ----------
const M2 = ["excursiones", "para"];
const Tours: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("vinicunca")} s0={1.6} s1={1.8} pos="52% 60%" blur={3} dim={0.25} />
    <Banner text="✈️ TOURS Y EXPERIENCIAS" top={300} />
    <Polaroid src={ph("vinicunca")} x={540} y={980} w={640} h={460} rot={-4} at={2} caption="tours" seed="t1" pos="50% 75%" />
    <Credit text="Steve FUNG · CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const Excursiones: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("guatape-piedra")} s0={1.1} s1={1.25} y0={3} y1={-3} dim={0.25} />
    <Banner text="✈️ TOURS Y EXPERIENCIAS" top={300} />
    <Polaroid src={ph("hielo-explorador")} x={330} y={900} w={400} h={320} rot={-7} at={0} caption="excursiones" seed="e1" />
    <Polaroid src={ph("venecia-rialto")} x={740} y={1160} w={400} h={320} rot={6} at={6} caption="ciudades" seed="e2" from="right" />
    <Credit text="S. Reategui CC0 · E. Kilby CC BY-SA 2.0 · I. Cameron CC BY 2.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const Experiencias: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("uyuni-monje")} s0={1.0} s1={1.12} dur={90} pos="50% 40%" />
    <Center top={330} style={{ fontFamily: hand, fontWeight: 700, fontSize: 96, color: C.gold2, textShadow: "0 4px 12px rgba(0,0,0,0.6)" }}>de una manera diferente</Center>
    <Credit text="Christopher Crouzet · CC BY-SA 4.0 · Wikimedia Commons" />
  </AbsoluteFill>
);

// ---------- 4. Packages ----------
const M3 = ["totalmente", "gustos"];
const T3 = startsAt(3, M3);
// A small 3D suitcase.
const Suitcase3D: React.FC<{ position: [number, number, number]; color: string; scale?: number }> = ({ position, color, scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh position={[0, 0.32, 0]}>
      <boxGeometry args={[0.42, 0.56, 0.2]} />
      <meshStandardMaterial color={color} roughness={0.45} />
    </mesh>
    <mesh position={[0, 0.66, 0]}>
      <boxGeometry args={[0.16, 0.06, 0.05]} />
      <meshStandardMaterial color="#2B2B2B" />
    </mesh>
    <mesh position={[0, 0.32, 0.105]}>
      <boxGeometry args={[0.44, 0.06, 0.01]} />
      <meshStandardMaterial color={C.gold} metalness={0.6} roughness={0.3} />
    </mesh>
  </group>
);
const Viajeros: React.FC = () => {
  const f = useCurrentFrame();
  const groups = [
    { t: "pareja 💑", x: 220 },
    { t: "familia 👨‍👩‍👧", x: 540 },
    { t: "amigos 🎉", x: 860 },
  ];
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0, 2.0, 9.6]} look={[0, 1.0, 0]}>
        {/* couple */}
        <Toy position={[-2.7, 0, 0]} rotY={0.3} shirt="#B03A48" hair="#3A2618" anim="wave" />
        <Toy position={[-2.0, 0, 0.1]} rotY={-0.2} shirt={C.green2} hair="#1B1B1F" anim="idle" phase={8} />
        <Suitcase3D position={[-1.5, 0, 0.4]} color={C.gold} />
        {/* family */}
        <Toy position={[-0.5, 0, 0]} shirt="#2E6FB5" hair="#2B1B12" anim="idle" />
        <Toy position={[0.5, 0, 0]} shirt="#C46A2F" hair="#3A2618" glasses anim="wave" phase={5} />
        <Toy position={[0, 0, 0.6]} shirt="#E0B000" hair="#2B1B12" scale={0.62} anim="jump" />
        <Suitcase3D position={[1.0, 0, 0.4]} color="#2E6FB5" scale={0.9} />
        {/* friends */}
        <Toy position={[1.9, 0, 0.1]} rotY={-0.3} shirt="#7A3FA0" hair="#1B1B1F" anim="jump" phase={3} />
        <Toy position={[2.6, 0, -0.1]} rotY={-0.5} shirt="#1E9E5A" hair="#6B3A1E" anim="wave" phase={11} />
        <Toy position={[3.2, 0, 0.2]} rotY={-0.6} shirt="#E5412D" hair="#2A1B12" glasses anim="jump" phase={7} />
        <Suitcase3D position={[2.3, 0, 0.6]} color="#E5412D" scale={0.9} />
      </World>
      <Banner text="🧳 PAQUETES A TU MEDIDA" top={300} />
      {groups.map((g, k) => (
        <div key={g.t} style={{ position: "absolute", left: g.x, top: 1260, translate: "-50% 0", scale: String(pop(f, 6 + k * 5, 10)), background: C.cream, border: `4px solid ${C.gold}`, borderRadius: 20, padding: "8px 18px", ...label(36, C.green), whiteSpace: "nowrap" }}>{g.t}</div>
      ))}
    </AbsoluteFill>
  );
};
const DIAS = [
  { d: "Día 1", t: "✈️ vuelo y llegada" },
  { d: "Día 2", t: "🏖️ playa" },
  { d: "Día 3", t: "🗺️ tour por la ciudad" },
  { d: "Día 4", t: "🍽️ cena especial" },
];
const Itinerario: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${C.cream} 0%, #E7DCC2 100%)` }}>
      <Center top={250} style={{ ...label(52, C.green) }}>TU ITINERARIO</Center>
      <div style={{ position: "absolute", left: 110, right: 110, top: 360, background: C.white, borderRadius: 30, border: `5px solid ${C.gold}`, padding: "30px 36px", boxShadow: "0 24px 50px rgba(0,0,0,0.2)", rotate: "-2deg" }}>
        {DIAS.map((x, k) => {
          const p = pop(f, 4 + k * 7, 8);
          return (
            <div key={x.d} style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 0", borderBottom: k < 3 ? `3px dashed ${C.gold}` : "none", opacity: p, translate: `${(1 - p) * 60}px 0` }}>
              <div style={{ ...label(40, C.white), background: C.green, borderRadius: 14, padding: "6px 14px" }}>{x.d}</div>
              <div style={label(42, C.green)}>{x.t}</div>
              <div style={{ marginLeft: "auto", ...label(46, C.gold) }}>✓</div>
            </div>
          );
        })}
      </div>
      {/* calendar */}
      <div style={{ position: "absolute", left: 640, top: 1000, width: 300, height: 300, background: C.white, borderRadius: 26, border: `5px solid ${C.green}`, overflow: "hidden", rotate: "6deg", scale: String(pop(f, 14, 10)), boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
        <div style={{ height: 80, background: C.green, ...label(40, C.gold2), display: "flex", alignItems: "center", justifyContent: "center" }}>VIAJE</div>
        <div style={{ ...big(130, C.green), textAlign: "center", marginTop: 30, WebkitTextStroke: "0px" }}>{Math.min(24, 10 + Math.floor(f / 3))}</div>
      </div>
      <div style={{ position: "absolute", left: 160, top: 1080, fontSize: 170, rotate: `${Math.sin(f / 8) * 6}deg`, scale: String(pop(f, 10, 10)) }}>🧳</div>
      <Center top={1400} style={{ ...label(54, C.green), opacity: pop(f, at(3, "personalizables", T3[1]) - 6, 10) }}>totalmente personalizable</Center>
    </AbsoluteFill>
  );
};
const AJUSTES = [
  { t: "tus gustos", w: "gustos" },
  { t: "tus necesidades", w: "necesidades" },
  { t: "tu presupuesto", w: "presupuesto" },
];
const TuEliges: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[2];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${C.green2} 0%, ${C.green} 85%)` }}>
      {AJUSTES.map((x, k) => {
        const a = at(3, x.w, t0) - 4;
        const v = interpolate(f, [a, a + 14], [0.15, 0.85], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div key={x.t} style={{ position: "absolute", left: 120, right: 120, top: 520 + k * 200 }}>
            <div style={label(46, C.cream)}>{x.t}</div>
            <div style={{ marginTop: 18, height: 18, borderRadius: 9, background: "rgba(255,255,255,0.2)" }}>
              <div style={{ width: `${v * 100}%`, height: "100%", borderRadius: 9, background: C.gold }} />
            </div>
            <div style={{ position: "absolute", left: `calc(${v * 100}% - 26px)`, top: 58, width: 52, height: 52, borderRadius: 26, background: C.white, border: `6px solid ${C.gold}` }} />
          </div>
        );
      })}
      <Center top={250} style={{ ...label(58, C.gold2) }}>TÚ ELIGES,</Center>
      <Center top={1180} style={{ ...label(52, C.cream), opacity: pop(f, 10, 10), padding: "0 60px" }}>NOSOTROS TE AYUDAMOS A PLANEAR</Center>
    </AbsoluteFill>
  );
};

// ---------- 5. Much more ----------
const M4 = ["descubre", "experiencia"];
const Documentos: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [4, 18], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const ticket = interpolate(f, [10, 24], [700, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.cream} 0%, #E9DDBF 100%)` }}>
      {/* passport */}
      <div style={{ position: "absolute", left: 160, top: 560, width: 380, height: 520, perspective: 1200 }}>
        <div style={{ position: "absolute", inset: 0, background: "#F7F2E4", borderRadius: 16, border: "3px solid #D8CBA8", padding: 30, ...label(30, "#7A6A45") }}>✈️ VISAS · SELLOS</div>
        <div style={{ position: "absolute", inset: 0, background: C.green, borderRadius: 16, border: `4px solid ${C.gold}`, transformOrigin: "0 50%", transform: `rotateY(${-open * 160}deg)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, backfaceVisibility: "hidden" }}>
          <div style={{ ...label(40, C.gold2) }}>PASAPORTE</div>
          <div style={{ width: 120, height: 120, borderRadius: 60, border: `5px solid ${C.gold}` }} />
        </div>
      </div>
      {/* boarding pass */}
      <div style={{ position: "absolute", left: 300, top: 1100, width: 620, height: 230, background: C.white, borderRadius: 22, border: `4px solid ${C.green}`, translate: `${ticket}px 0`, rotate: "-5deg", display: "flex", boxShadow: "0 18px 36px rgba(0,0,0,0.2)" }}>
        <div style={{ flex: 1, padding: 24 }}>
          <div style={label(28, "#7A7A7A")}>BOARDING PASS</div>
          <div style={{ ...label(64, C.green), marginTop: 8 }}>MDE ✈ ???</div>
          <div style={{ ...label(28, C.gold), marginTop: 10 }}>tu próximo destino</div>
        </div>
        <div style={{ width: 130, borderLeft: `4px dashed ${C.green}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70 }}>🎫</div>
      </div>
      <Center top={280} style={{ ...label(60, C.green) }}>Y ESO NO ES TODO…</Center>
    </AbsoluteFill>
  );
};
const MuchoMas: React.FC = () => (
  <AbsoluteFill>
    <Montage photos={["cartagena-muralla", "cocora", "hielo-techo", "cayo-bolivar"]} every={Math.round((((startsAt(4, M4)[2] - startsAt(4, M4)[1]) / RATE) * 30) / 4)} />
    <Banner text="MUCHO MÁS POR DESCUBRIR" top={600} />
    <Credit text="B. Gagnon CC BY-SA 4.0 · E. Kilby CC BY-SA 2.0 · …some guy CC BY 2.0 · Wikimedia Commons" />
  </AbsoluteFill>
);
const Inolvidable: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("ventana-avion")} s0={1.0} s1={1.15} />
    <Center top={340} style={{ fontFamily: hand, fontWeight: 700, fontSize: 100, color: C.gold2, textShadow: "0 4px 12px rgba(0,0,0,0.6)" }}>una experiencia inolvidable</Center>
    <Credit text="Salwa Farwaneh Dameh · CC0 · Wikimedia Commons" />
  </AbsoluteFill>
);

// ---------- 6. Close ----------
const Planeta: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / 14;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #123B5C 0%, #071726 80%)` }}>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", fontSize: 520, rotate: `${f * 0.5}deg` }}>🌍</div>
      <div style={{ position: "absolute", left: 540 + Math.cos(a) * 390, top: 900 + Math.sin(a) * 300, translate: "-50% -50%", fontSize: 110, rotate: `${(a * 180) / Math.PI + 90}deg` }}>✈️</div>
      <Center top={300} style={{ ...label(64, C.gold2) }}>¿LISTO PARA TU PRÓXIMA AVENTURA?</Center>
    </AbsoluteFill>
  );
};
const LogoFinal: React.FC = () => {
  const f = useCurrentFrame();
  const ring = interpolate(f, [0, 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const shine = interpolate(f, [10, 40], [-0.4, 1.4], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${C.green2} 0%, ${C.green} 80%)` }}>
      {Array.from({ length: 24 }, (_, k) => {
        const t = ((f + k * 9) % 90) / 90;
        return <div key={k} style={{ position: "absolute", left: (k * 137) % 1080, top: 1700 - t * 1500, width: 8, height: 8, borderRadius: 4, background: C.gold2, opacity: (1 - t) * 0.8 }} />;
      })}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={540} cy={700} r={250} fill="none" stroke={C.gold} strokeWidth={10} pathLength={1} style={{ strokeDasharray: `${ring} 1` }} transform="rotate(-90 540 700)" />
      </svg>
      <div style={{ position: "absolute", left: 540 + Math.cos(f / 9) * 290, top: 700 + Math.sin(f / 9) * 290, translate: "-50% -50%", fontSize: 64, rotate: `${(f / 9) * (180 / Math.PI) + 90}deg` }}>✈️</div>
      <div style={{ position: "absolute", left: 540, top: 700, translate: "-50% -50%", scale: String(pop(f, 4, 16)) }}>
        <div style={{ position: "relative", borderRadius: "50%", border: `10px solid ${C.gold}`, boxShadow: "0 0 60px rgba(212,175,55,0.55)", overflow: "hidden" }}>
          <Logo size={400} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(105deg, rgba(255,255,255,0) ${(shine - 0.15) * 100}%, rgba(255,240,190,0.75) ${shine * 100}%, rgba(255,255,255,0) ${(shine + 0.15) * 100}%)` }} />
        </div>
      </div>
      <Center top={1010} style={{ fontFamily: serif, fontWeight: 800, fontSize: 104, letterSpacing: 2, ...GOLD_TEXT, opacity: pop(f, 12, 12) }}>ZENTRAVELMED</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", justifyContent: "center", gap: 22 }}>
        {["VIAJA.", "DESCUBRE.", "VIVE."].map((w, k) => (
          <div key={w} style={{ ...label(50, C.cream), opacity: pop(f, 18 + k * 6, 10) }}>{w}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 540, top: 1270, translate: "-50% 0", scale: String(pop(f, 34, 12)), background: C.gold, borderRadius: 40, padding: "16px 40px", ...label(52, C.green), whiteSpace: "nowrap", boxShadow: "0 12px 0 #8C6D1C" }}>📲 ¡COTIZA TU PRÓXIMO VIAJE!</div>
      <Center top={1410} style={{ ...label(40, C.cream), opacity: pop(f, 40, 10) }}>WhatsApp {ZEN_CONTACT.whatsapp}</Center>
    </AbsoluteFill>
  );
};

// Watermark: official logo, top-right, the whole video.
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 230, display: "flex", alignItems: "center", gap: 10, opacity: 0.75, pointerEvents: "none" }}>
    <div style={{ ...label(24, C.cream), textShadow: "0 2px 8px rgba(0,0,0,0.6)", letterSpacing: 1 }}>ZENTRAVELMED</div>
    <div style={{ borderRadius: "50%", border: `3px solid ${C.gold}` }}>
      <Logo size={56} />
    </div>
  </div>
);

const T5 = startsAt(5, ["escríbenos"]);
const CLOSE_S = (Math.ceil(((voice.seconds[5] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-inicio",
  rate: RATE,
  listOf: 1,
  giftStep: 5,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "slide", "whip", "zoom", "push", "slide"],
  brand: { Bug: () => null, highlight: C.gold2, captionBox: "rgba(15,61,34,0.85)", base: "#0B0B10" },
  steps: [
    { name: "Bienvenida", shots: shotsOf(0, [Nubes, Bienvenido], M0) },
    { name: "Destinos", shots: shotsOf(1, [Destinos, Colombia, Mundo], M1) },
    { name: "Tours", shots: shotsOf(2, [Tours, Excursiones, Experiencias], M2) },
    { name: "Paquetes", shots: shotsOf(3, [Viajeros, Itinerario, TuEliges], M3) },
    { name: "Mucho más", shots: shotsOf(4, [Documentos, MuchoMas, Inolvidable], M4) },
    { name: "Cierre", shots: [{ C: Planeta, w: T5[1] / RATE }, { C: LogoFinal, w: CLOSE_S - T5[1] / RATE }] },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "top10/avion", vol: 0.5, dur: 60 },
  { at: wordFrame(0, "el") - 2, file: "top10/whoosh", vol: 0.45 },
  { at: wordFrame(0, "el") + 4, file: "top10/boom", vol: 0.35, dur: 40 },
  { at: wordFrame(1, "desde"), file: "zen/agua", vol: 0.3, dur: 40 },
  { at: wordFrame(1, "hasta"), file: "top10/whoosh", vol: 0.4 },
  { at: Base.starts[2] + 4, file: "eday/papel", vol: 0.45 },
  { at: wordFrame(2, "excursiones"), file: "eday/papel", vol: 0.45 },
  { at: wordFrame(3, "paquetes"), file: "eday/burbuja", vol: 0.45 },
  { at: wordFrame(3, "totalmente") + 4, file: "eday/teclas", vol: 0.3, dur: 40 },
  { at: wordFrame(3, "gustos"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(3, "necesidades"), file: "eday/tap", vol: 0.5 },
  { at: wordFrame(3, "presupuesto"), file: "eday/tap", vol: 0.5 },
  { at: Base.starts[4] + 6, file: "eday/papel", vol: 0.5 },
  { at: wordFrame(4, "descubre"), file: "top10/whoosh", vol: 0.4 },
  { at: Base.starts[5] + 2, file: "top10/avion", vol: 0.4, dur: 60 },
  { at: wordFrame(5, "escríbenos"), file: "eday/riser", vol: 0.35 },
  { at: wordFrame(5, "escríbenos") + 14, file: "top10/boom", vol: 0.45, dur: 40 },
];

export const ZenInicio = {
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

export const MiniZenInicio: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${C.green2} 0%, ${C.green} 80%)` }}>
    <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%" }}>
      <div style={{ borderRadius: "50%", border: `12px solid ${C.gold}`, boxShadow: "0 0 60px rgba(212,175,55,0.55)" }}>
        <Logo size={520} />
      </div>
    </div>
    <Center top={1260} style={{ fontFamily: serif, fontWeight: 800, fontSize: 110, ...GOLD_TEXT }}>INICIO</Center>
    <Center top={1400} style={label(46, C.cream)}>VIAJA. DESCUBRE. VIVE.</Center>
  </AbsoluteFill>
);
