// Zen Travel Medellín · "¿Nos regalas tu opinión?" — video to send one by one on WhatsApp, inviting clients to
// leave a review on the Google business profile (SEO done by TanoSoft). Script approved by the user on 2026-12-02.
// Warm and personal (not the series hook format). The steps use the user's real screen recording
// (public/zen-resena/pasos.mp4, kept out of the public repo) inside a phone, with tap rings and digital zooms;
// the account name and photos in the recording are covered. Never asks for 5 stars, offers nothing in return.
import React from "react";
import { Video } from "@remotion/media";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-opiniones.json";
import { Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN, ZEN_CONTACT } from "./brand";
import { ZenBug } from "./hiroshima";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const STAR = "#FBBC04";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });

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
// Length in video frames of shot k of step i (cut on marks).
const shotFrames = (i: number, marks: string[], k: number) => {
  const t = [...startsAt(i, marks), voice.seconds[i] as number];
  return Math.max(12, Math.round(((t[k + 1] - t[k]) / RATE) * 30));
};

// ---------- The phone with the real screen recording ----------
const SRC_W = 576;
const SRC_H = 1280;
const PH_W = 560;
const SC = PH_W / SRC_W;
type Ring = { t: number; x: number; y: number }; // source seconds + source pixels
type Zoom = { t: number; s: number; x: number; y: number }; // zoom keyframes (source seconds)
// Covers for private details in the recording (source seconds + source pixel boxes).
const COVERS: { from: number; to: number; box: [number, number, number, number]; text?: string }[] = [
  { from: 0, to: 2.9, box: [55, 66, 240, 130] }, // WhatsApp contact name
  { from: 2.9, to: 9.2, box: [495, 140, 570, 215] }, // Google account photo
  { from: 8.6, to: 27.2, box: [30, 212, 470, 292], text: "Aquí sale tu nombre" }, // reviewer name
];
const Phone: React.FC<{ from: number; to: number; frames: number; rings?: Ring[]; zooms?: Zoom[]; x?: number; y?: number; tilt?: number }> = ({ from, to, frames, rings = [], zooms = [], x = 540, y = 880, tilt = -3 }) => {
  const f = useCurrentFrame();
  const rate = (to - from) / (frames / 30);
  const src = from + (f / 30) * rate; // source second shown now
  const zk = zooms.length ? zooms : [{ t: from, s: 1, x: SRC_W / 2, y: SRC_H / 2 }];
  const zt = zk.map((z) => z.t);
  const one = zk.length === 1;
  const zs = one ? zk[0].s : interpolate(src, zt, zk.map((z) => z.s), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const zx = one ? zk[0].x : interpolate(src, zt, zk.map((z) => z.x), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const zy = one ? zk[0].y : interpolate(src, zt, zk.map((z) => z.y), { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const scrH = SRC_H * SC;
  const inP = pop(f, 0, 12);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(0.85 + 0.15 * inP), rotate: `${tilt}deg`, width: PH_W + 36, height: scrH + 36, borderRadius: 70, background: "#111214", padding: 18, boxShadow: "0 50px 100px rgba(0,0,0,0.5), inset 0 0 0 4px #2A2B30" }}>
      <div style={{ position: "relative", width: PH_W, height: scrH, borderRadius: 54, overflow: "hidden", background: "#202124" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: PH_W, height: scrH, transformOrigin: `${zx * SC}px ${zy * SC}px`, scale: String(zs) }}>
          <Video src={staticFile("zen-resena/pasos.mp4")} trimBefore={Math.round(from * 30)} playbackRate={rate} muted style={{ width: "100%", height: "100%" }} />
          {/* hide the screen-recording status bar */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 40 * SC, background: "#111214" }} />
          {COVERS.filter((c) => src >= c.from && src <= c.to).map((c, k) => (
            <div key={k} style={{ position: "absolute", left: c.box[0] * SC, top: c.box[1] * SC, width: (c.box[2] - c.box[0]) * SC, height: (c.box[3] - c.box[1]) * SC, borderRadius: 20, background: c.text ? ZEN.lime : "rgba(60,64,67,0.96)", display: "flex", alignItems: "center", justifyContent: "center", ...label(24, ZEN.greenDark) }}>
              {c.text ? `👤 ${c.text}` : ""}
            </div>
          ))}
          {rings.map((r, k) => {
            const p = interpolate(src, [r.t - 0.15, r.t + 0.7], [0, 1], clamp);
            if (p <= 0 || p >= 1) return null;
            return (
              <div key={k}>
                <div style={{ position: "absolute", left: r.x * SC, top: r.y * SC, width: 60 + p * 110, height: 60 + p * 110, translate: "-50% -50%", borderRadius: "50%", border: `8px solid ${ZEN.lime}`, opacity: 1 - p }} />
                <div style={{ position: "absolute", left: r.x * SC, top: r.y * SC, width: 46, height: 46, translate: "-50% -50%", borderRadius: "50%", background: "rgba(217,224,33,0.75)", opacity: p < 0.5 ? 1 : 2 - p * 2 }} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
const StepBadge: React.FC<{ n: number; text: string }> = ({ n, text }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 40, top: 230, display: "flex", alignItems: "center", gap: 16, scale: String(pop(f, 2, 10)), transformOrigin: "0 50%" }}>
      <div style={{ width: 130, height: 130, borderRadius: 65, background: ZEN.lime, border: `8px solid ${ZEN.greenDark}`, display: "flex", alignItems: "center", justifyContent: "center", ...big(84, ZEN.greenDark) }}>{n}</div>
      <div style={{ background: "#FFFFFF", borderRadius: 26, padding: "12px 26px", ...label(52, ZEN.greenDark), boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>{text}</div>
    </div>
  );
};
const STEP_BG = `radial-gradient(circle at 50% 35%, #1F6B3E 0%, ${ZEN.greenDark} 85%)`;

// ---------- 0. Hello ----------
const Hola: React.FC = () => (
  <AbsoluteFill>
    <World env="atardecer" cam={[0, 1.5, 4.6]} look={[0, 1.2, 0]}>
      <Toy shirt={ZEN.green} hair="#2B1B12" skin="#E7B58C" anim="wave" mood="happy" />
    </World>
    <Text3D text="¡Hola! 👋" y={260} size={170} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="drop" />
  </AbsoluteFill>
);
const Favor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.pink} 0%, #FFFFFF 100%)` }}>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", scale: String(pop(f, 0, 12)) }}>
        <div style={{ borderRadius: "50%", border: `10px solid ${ZEN.green}`, boxShadow: "0 20px 50px rgba(0,0,0,0.2)" }}>
          <Logo size={340} />
        </div>
      </div>
      <Center top={1080} style={{ ...label(60, ZEN.greenDark) }}>Zen Travel Medellín</Center>
      <div style={{ position: "absolute", left: 540, top: 1260, translate: "-50% 0", scale: String(pop(f, at(0, "favor", startsAt(0, ["queremos"])[1]) - 4, 10)), background: ZEN.green, borderRadius: 40, padding: "16px 44px", ...label(64), whiteSpace: "nowrap" }}>un favor especial 🙏</div>
    </AbsoluteFill>
  );
};
const UnMinuto: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 50], [0, 360], clamp);
  return (
    <AbsoluteFill style={{ background: ZEN.lime }}>
      <div style={{ position: "absolute", left: 540, top: 950, translate: "-50% -50%", width: 520, height: 520, borderRadius: "50%", background: "#FFFFFF", border: `16px solid ${ZEN.greenDark}`, scale: String(pop(f, 0, 10)) }}>
        <div style={{ position: "absolute", inset: 30, borderRadius: "50%", background: `conic-gradient(${ZEN.green} ${a}deg, transparent ${a}deg)`, opacity: 0.85 }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 14, height: 200, background: ZEN.greenDark, borderRadius: 7, transformOrigin: "50% 100%", translate: "-50% -100%", rotate: `${a}deg` }} />
      </div>
      <Center top={250} style={big(110, ZEN.greenDark)}>solo te toma</Center>
      <Center top={1300} style={big(150, ZEN.greenDark)}>1 minuto ⏱️</Center>
    </AbsoluteFill>
  );
};

// ---------- 1. Why ----------
const TuOpinion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      <Center top={260} style={{ fontFamily: sans, fontWeight: 700, fontSize: 130, letterSpacing: -2 }}>
        <span style={{ color: "#4285F4" }}>G</span><span style={{ color: "#EA4335" }}>o</span><span style={{ color: "#FBBC05" }}>o</span><span style={{ color: "#4285F4" }}>g</span><span style={{ color: "#34A853" }}>l</span><span style={{ color: "#EA4335" }}>e</span>
      </Center>
      <div style={{ position: "absolute", left: 90, right: 90, top: 560, borderRadius: 40, background: "#FFFFFF", boxShadow: "0 16px 50px rgba(0,0,0,0.15)", padding: 40, scale: String(pop(f, 2, 12)) }}>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <Logo size={120} />
          <div>
            <div style={label(54, "#202124")}>Zen Travel Medellín</div>
            <div style={{ ...label(34, "#5F6368"), marginTop: 8 }}>Agencia de viajes · Medellín</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 30 }}>
          {[0, 1, 2, 3, 4].map((k) => (
            <div key={k} style={{ fontSize: 90, color: STAR, scale: String(pop(f, 10 + k * 4, 8)) }}>★</div>
          ))}
        </div>
        <div style={{ ...label(40, "#5F6368"), marginTop: 10 }}>💬 tu opinión</div>
      </div>
      <Center top={1240} style={big(84, ZEN.greenDark)}>ayuda a que más viajeros</Center>
    </AbsoluteFill>
  );
};
const PEOPLE = ["🧳", "👨‍👩‍👧", "👫", "🧑‍💼", "👵", "🎒"];
const NosEncuentren: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #CFEBDC 0%, #9ED3B5 100%)" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.35 }}>
        {Array.from({ length: 12 }, (_, k) => <line key={k} x1={0} y1={300 + k * 120} x2={1080} y2={200 + k * 130} stroke="#FFFFFF" strokeWidth={10} />)}
      </svg>
      <div style={{ position: "absolute", left: 540, top: 900 - pop(f, 0, 14) * 80, translate: "-50% -100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}><Logo size={170} /></div>
        <div style={{ width: 0, height: 0, borderLeft: "50px solid transparent", borderRight: "50px solid transparent", borderTop: `80px solid ${ZEN.green}`, marginTop: -6 }} />
      </div>
      {PEOPLE.map((e, k) => {
        const a = (k / PEOPLE.length) * Math.PI * 2;
        const p = interpolate(f, [8 + k * 3, 40 + k * 3], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        const r = 520 - p * 240;
        return <div key={k} style={{ position: "absolute", left: 540 + Math.cos(a) * r, top: 1000 + Math.sin(a) * r * 0.7, translate: "-50% -50%", fontSize: 110 }}>{e}</div>;
      })}
      <Center top={230} style={big(90, ZEN.greenDark)}>nos encuentren</Center>
      <Center top={350} style={big(90, "#FFFFFF")}>y confíen en nosotros 💚</Center>
    </AbsoluteFill>
  );
};

// ---------- 2–5. Steps on the real recording ----------
const M2 = ["se"];
const Paso1Link: React.FC = () => (
  <AbsoluteFill style={{ background: STEP_BG }}>
    <Phone from={0.2} to={2.9} frames={shotFrames(2, M2, 0)} rings={[{ t: 1.9, x: 430, y: 1132 }]} zooms={[{ t: 0.2, s: 1, x: 288, y: 640 }, { t: 1.3, s: 1.6, x: 380, y: 1080 }, { t: 2.6, s: 1.6, x: 380, y: 1080 }]} />
    <StepBadge n={1} text="Toca el link 🔗" />
  </AbsoluteFill>
);
const Paso1Ficha: React.FC = () => (
  <AbsoluteFill style={{ background: STEP_BG }}>
    <Phone from={2.9} to={6.2} frames={shotFrames(2, M2, 1)} zooms={[{ t: 3.4, s: 1, x: 288, y: 640 }, { t: 4.6, s: 1.45, x: 288, y: 430 }]} />
    <StepBadge n={1} text="Se abre nuestra ficha" />
  </AbsoluteFill>
);
const M3 = ["y"];
const Paso2Opiniones: React.FC = () => (
  <AbsoluteFill style={{ background: STEP_BG }}>
    <Phone from={4.6} to={6.6} frames={shotFrames(3, M3, 0)} rings={[{ t: 5.1, x: 508, y: 510 }]} zooms={[{ t: 4.6, s: 1.7, x: 420, y: 500 }, { t: 6.6, s: 1.7, x: 420, y: 500 }]} />
    <StepBadge n={2} text="Toca «Opiniones»" />
  </AbsoluteFill>
);
const Paso2Estrellas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: STEP_BG }}>
      <Phone from={6.8} to={10.2} frames={shotFrames(3, M3, 1)} rings={[{ t: 7.4, x: 285, y: 794 }]} zooms={[{ t: 6.8, s: 1.5, x: 288, y: 780 }, { t: 9.2, s: 1.5, x: 288, y: 780 }, { t: 10, s: 1.25, x: 288, y: 400 }]} />
      <StepBadge n={2} text="Califica con estrellas" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1560, display: "flex", justifyContent: "center", gap: 18 }}>
        {[0, 1, 2, 3, 4].map((k) => (
          <div key={k} style={{ fontSize: 110, color: STAR, scale: String(pop(f, 6 + k * 4, 8)), filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.35))" }}>★</div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
const M4 = ["si"];
const Paso3Escribe: React.FC = () => (
  <AbsoluteFill style={{ background: STEP_BG }}>
    <Phone from={12.5} to={23} frames={shotFrames(4, M4, 0)} zooms={[{ t: 12.5, s: 1.55, x: 288, y: 330 }, { t: 23, s: 1.55, x: 288, y: 330 }]} />
    <StepBadge n={3} text="Cuéntanos cómo te fue ✍️" />
  </AbsoluteFill>
);
const Paso3Preguntas: React.FC = () => (
  <AbsoluteFill style={{ background: STEP_BG }}>
    <Phone from={25.5} to={31.5} frames={shotFrames(4, M4, 1)} rings={[{ t: 27.6, x: 120, y: 520 }, { t: 29.4, x: 125, y: 690 }]} zooms={[{ t: 25.5, s: 1.2, x: 288, y: 600 }, { t: 31.5, s: 1.3, x: 288, y: 700 }]} />
    <StepBadge n={3} text="Fotos y preguntas (si quieres)" />
  </AbsoluteFill>
);
const Paso4: React.FC = () => {
  const f = useCurrentFrame();
  const frames = Math.round(((voice.seconds[5] as number) / RATE) * 30);
  return (
    <AbsoluteFill style={{ background: STEP_BG }}>
      <Phone from={32.6} to={36.4} frames={frames} rings={[{ t: 33.3, x: 288, y: 1212 }]} zooms={[{ t: 32.6, s: 1.3, x: 288, y: 1150 }, { t: 34, s: 1.3, x: 288, y: 1150 }, { t: 35, s: 1, x: 288, y: 640 }]} />
      <StepBadge n={4} text="Toca «Publicar»" />
      <Center top={1660} style={{ ...big(120, ZEN.lime), scale: String(pop(f, at(5, "listo") - 4, 10)) }}>¡Listo! ✅</Center>
    </AbsoluteFill>
  );
};

// ---------- 6. Thanks ----------
const HEARTS = Array.from({ length: 22 }, (_, k) => k);
const Gracias: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.pink} 0%, #FFD6E4 100%)` }}>
      {HEARTS.map((k) => {
        const t = ((f * 1.4 + k * 37) % 220) / 220;
        return <div key={k} style={{ position: "absolute", left: (k * 97) % 1040, top: 1950 - t * 2100, fontSize: 60 + (k % 4) * 20, opacity: 0.85 }}>{k % 3 ? "💚" : "💛"}</div>;
      })}
      <World env="rosa" cam={[0, 1.5, 4.8]} look={[0, 1.2, 0]}>
        <Toy shirt={ZEN.green} hair="#2B1B12" skin="#E7B58C" anim="jump" mood="happy" />
      </World>
      <Text3D text="¡Gracias" y={240} size={170} color="#FFFFFF" side={ZEN.greenDark} at={0} enter="drop" />
      <Text3D text="de corazón!" y={420} size={140} color={ZEN.lime} side={ZEN.greenDark} at={5} enter="flip" />
    </AbsoluteFill>
  );
};
const Mundo: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / 22;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #7FC4F0 0%, #DFF3FF 100%)" }}>
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", fontSize: 420, rotate: `${f * 0.6}deg` }}>🌎</div>
      <div style={{ position: "absolute", left: 540 + Math.cos(a) * 360, top: 1000 + Math.sin(a) * 360, translate: "-50% -50%", fontSize: 120, rotate: `${(a * 180) / Math.PI + 90}deg` }}>✈️</div>
      <Center top={240} style={big(84, ZEN.greenDark)}>cada opinión nos ayuda</Center>
      <Center top={350} style={big(84, "#FFFFFF")}>a llevarte a conocer el mundo</Center>
    </AbsoluteFill>
  );
};
const Final: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1F6B3E 0%, ${ZEN.greenDark} 85%)` }}>
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
          <Logo size={380} />
        </div>
      </div>
      <Center top={1030} style={big(90)}>Zen Travel Medellín</Center>
      <Center top={1160} style={{ ...big(62, ZEN.lime), opacity: pop(f, 6, 10) }}>¡nos vemos en el próximo viaje! ✈️</Center>
      <Center top={1340} style={{ ...label(44, "#CFE8D8"), opacity: pop(f, 14, 10) }}>{ZEN_CONTACT.web ?? ""}</Center>
    </AbsoluteFill>
  );
};

const T6 = startsAt(6, ["cada", "vemos"]);
const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-opiniones",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  music: "music/playful.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "slide", "cut", "zoom", "push"],
  brand: { Bug: ZenBug, highlight: ZEN.lime, captionBox: "rgba(15,30,22,0.82)", base: "#0B0B10" },
  steps: [
    { name: "Saludo", shots: shotsOf(0, [Hola, Favor, UnMinuto], ["queremos", "y"]) },
    { name: "Por qué", shots: shotsOf(1, [TuOpinion, NosEncuentren], ["nos"]) },
    { name: "Paso 1", shots: shotsOf(2, [Paso1Link, Paso1Ficha], M2, [1]) },
    { name: "Paso 2", shots: shotsOf(3, [Paso2Opiniones, Paso2Estrellas], M3, [1]) },
    { name: "Paso 3", shots: shotsOf(4, [Paso3Escribe, Paso3Preguntas], M4, [1]) },
    { name: "Paso 4", shots: [{ C: Paso4 }] },
    {
      name: "Gracias",
      shots: [
        { C: Gracias, w: T6[1] / RATE },
        { C: Mundo, w: (T6[2] - T6[1]) / RATE },
        { C: Final, w: CLOSE_S - T6[2] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "burbuja", vol: 0.5 },
  { at: wordFrame(0, "favor"), file: "sello", vol: 0.4 },
  { at: wordFrame(0, "minuto") - 6, file: "teclas", vol: 0.25, dur: 30 },
  { at: wordFrame(1, "opinión"), file: "tap", vol: 0.6 },
  { at: wordFrame(1, "encuentren"), file: "zoom", vol: 0.4 },
  { at: Base.starts[2] + 2 + Math.round(((1.9 - 0.2) * 30) / (2.7 / (shotFrames(2, M2, 0) / 30))), file: "tap", vol: 0.7 },
  { at: wordFrame(2, "se"), file: "zoom", vol: 0.4 },
  { at: wordFrame(3, "toca") + 10, file: "tap", vol: 0.7 },
  { at: wordFrame(3, "estrellitas"), file: "monedas", vol: 0.35 },
  { at: wordFrame(4, "escribe"), file: "teclas", vol: 0.35, dur: 60 },
  { at: wordFrame(4, "si") + 20, file: "tap", vol: 0.6 },
  { at: wordFrame(5, "publicar") + 4, file: "tap", vol: 0.7 },
  { at: wordFrame(5, "listo"), file: "golpe", vol: 0.45 },
  { at: wordFrame(6, "gracias"), file: "burbuja", vol: 0.6 },
  { at: wordFrame(6, "nos", 5.9), file: "whatsapp", vol: 0.4 },
];

export const ZenOpiniones = {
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

export const MiniZenOpiniones: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1F6B3E 0%, ${ZEN.greenDark} 85%)` }}>
    <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%" }}>
      <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF" }}>
        <Logo size={420} />
      </div>
    </div>
    <Center top={230} style={big(130)}>¿Nos regalas</Center>
    <Center top={380} style={big(150, ZEN.lime)}>tu opinión?</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 570, display: "flex", justifyContent: "center", gap: 14 }}>
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ fontSize: 110, color: STAR }}>★</div>)}
    </div>
    <Center top={1380} style={big(70)}>Zen Travel Medellín</Center>
    <Center top={1490} style={label(48, "#CFE8D8")}>solo te toma 1 minuto ⏱️</Center>
  </AbsoluteFill>
);
