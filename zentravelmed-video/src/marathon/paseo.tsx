// Zen Travel Medellín · «Lo complicado que es planear un paseo por tu cuenta» (2026-12-09).
// Asked by the user: one effect from each repo installed that day.
//   · three.js + Rapier (@react-three/rapier's engine): the bookings rain on the traveller's desk and pile up.
//   · Lemo-Opuscar, Transit Map style: the trip as a metro map whose lines never connect.
//   · PixelFX: pixel-art coins and a comic «ZAS» for «lo barato sale caro».
//   · Blender (the Blender MCP set-up): a lone suitcase in an airport at night, flight CANCELADO, rendered by
//     scripts/blender/aeropuerto.py.
// Opens with a real photo (Wikimedia Commons, credited), 4 points (the surprise is the 3rd), an open question
// for the comments, a checklist gift, the Zen sales line and the contact outro.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-paseo.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { Logo } from "../components/Logo";
import { outline } from "../edaycopy/insumos";
import { ZEN, ZenContact } from "./brand";
import { AdvisorChat, BeachBoat, Packing } from "./Scenes";
import { Credit } from "../estilos/fotos";
import { BookingPile, Drop } from "./paseo/fisica";
import { Metro, MetroShot } from "./paseo/metro";
import { PixelFx } from "./paseo/pixel";
import * as coinSpin from "pixelfx/fx/pickups/coin-spin";
import * as pow from "pixelfx/fx/explosions/cartoon-pow";
import * as coinDrop from "pixelfx/fx/spawn/coin-drop";
import * as implosion from "pixelfx/fx/explosions/implosion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const RATE = 1.2;
const FPS = 30;
const VOICE_DELAY = 2;
const INK = "#0F1A14";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1.02, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 700, fontSize: size, color, lineHeight: 1.1 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const CREDIT = "Foto: Shixart1985, Wikimedia Commons (CC BY 2.0)";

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
const weights = (i: number, marks: string[]) => {
  const t = [...startsAt(i, marks), voice.seconds[i] as number];
  return t.slice(1).map((x, k) => Math.max(0.4, x - t[k]));
};
const shotsOf = (i: number, cs: React.FC[], marks: string[], cutIn: number[] = []): SerieShot[] => {
  const w = weights(i, marks);
  return cs.map((C, k) => ({ C, w: w[k], ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
// Frame (inside the shot that starts at voice time t0) when a word is said.
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * FPS));
};

// ---------- Shared pieces ----------
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", left: 34, top: 96, display: "flex", alignItems: "center", gap: 14, pointerEvents: "none" }}>
    <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF", boxShadow: "0 4px 14px rgba(0,0,0,0.4)" }}>
      <Logo size={64} />
    </div>
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
      <div style={{ ...label(34), ...outline(5) }}>Zen Travel</div>
      <div style={{ ...label(24, ZEN.lime), ...outline(4) }}>Medellín</div>
    </div>
  </div>
);
const Photo: React.FC<{ k: string; s0?: number; s1?: number; y0?: number; y1?: number; dur?: number; blur?: number; dim?: number }> = ({ k, s0 = 1.05, s1 = 1.2, y0 = 0, y1 = 0, dur = 90, blur = 0, dim = 0.1 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={staticFile(`zen-paseo/${k}.jpg`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(s0 + (s1 - s0) * p), translate: `0% ${y0 + (y1 - y0) * p}%`, filter: blur ? `blur(${blur}px) brightness(0.7)` : undefined }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dim + 0.45}) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0) 62%, rgba(0,0,0,${dim + 0.35}) 100%)` }} />
    </AbsoluteFill>
  );
};
// Flat colour field with giant words (kinetic type), each word slamming in on its frame.
const Kinetic: React.FC<{ bg: string; lines: { t: string; at: number; color?: string; size?: number }[]; top?: number; children?: React.ReactNode }> = ({ bg, lines, top = 520, children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: bg }}>
      {children}
      <div style={{ position: "absolute", top, left: 50, right: 50, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        {lines.map((l) => {
          const p = pop(f, l.at, 8);
          return (
            <div key={l.t} style={{ ...big(l.size ?? 120, l.color ?? "#FFFFFF"), textAlign: "center", scale: String(0.6 + 0.4 * p), opacity: p, translate: `0px ${(1 - p) * 40}px` }}>
              {l.t}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
const BlenderClip: React.FC<{ from?: number; zoom?: number; zoomTo?: number; ox?: number; oy?: number; dim?: number; blur?: number; dur?: number; freeze?: boolean }> = ({ from = 0, zoom = 1, zoomTo, ox = 540, oy = 960, dim = 0, blur = 0, dur = 60, freeze }) => {
  const f = useCurrentFrame();
  const s = zoom + ((zoomTo ?? zoom) - zoom) * interpolate(f, [0, dur], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: "#02040A", overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: `${ox}px ${oy}px`, scale: String(s), filter: blur ? `blur(${blur}px)` : undefined }}>
        {freeze ? (
          // a video cannot be held on one frame, so the last frame of the render is used as a still
          <Img src={staticFile("zen-paseo/aeropuerto-final.jpg")} style={{ width: "100%", height: "100%" }} />
        ) : (
          <OffthreadVideo src={staticFile("zen-paseo/aeropuerto.mp4")} startFrom={from} muted style={{ width: "100%", height: "100%" }} />
        )}
      </AbsoluteFill>
      {dim ? <AbsoluteFill style={{ background: `rgba(0,0,0,${dim})` }} /> : null}
    </AbsoluteFill>
  );
};

// ---------- 0 · Hook ----------
const M0 = ["trabajo", "veinte", "cero"];
const Facepalm: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="estres-barra" s0={1.2} s1={1.05} y0={4} y1={0} dur={70} />
      <Center top={250}>
        <div style={{ ...big(100), opacity: pop(f, 2, 8), scale: String(0.7 + 0.3 * pop(f, 2, 8)) }}>¿Planear un paseo</div>
        <div style={{ ...big(130, ZEN.lime), marginTop: 10, opacity: pop(f, at(0, "solito")), scale: String(0.7 + 0.3 * pop(f, at(0, "solito"))) }}>tú solito?</div>
      </Center>
      <Credit text={CREDIT} />
    </AbsoluteFill>
  );
};
const Trabajo: React.FC = () => {
  const f = useCurrentFrame();
  const hand = f * 9;
  return (
    <Kinetic bg={ZEN.lime} top={900} lines={[{ t: "trabajo de", at: 0, color: ZEN.greenDark, size: 120 }, { t: "TIEMPO COMPLETO", at: 6, color: "#FFFFFF", size: 112 }]}>
      <svg width={420} height={420} viewBox="-110 -110 220 220" style={{ position: "absolute", left: 330, top: 360, scale: String(pop(f, 0, 10)) }}>
        <circle r={100} fill="#FFFFFF" stroke={ZEN.greenDark} strokeWidth={10} />
        {Array.from({ length: 12 }, (_, k) => (
          <line key={k} x1={0} y1={-82} x2={0} y2={-92} stroke={ZEN.greenDark} strokeWidth={6} transform={`rotate(${k * 30})`} />
        ))}
        <line x1={0} y1={0} x2={0} y2={-70} stroke={ZEN.greenDark} strokeWidth={8} strokeLinecap="round" transform={`rotate(${hand})`} />
        <line x1={0} y1={0} x2={0} y2={-48} stroke="#E3002B" strokeWidth={10} strokeLinecap="round" transform={`rotate(${hand / 12})`} />
        <circle r={9} fill={ZEN.greenDark} />
      </svg>
    </Kinetic>
  );
};
const TABS = ["vuelos baratos", "hotel cerca de…", "¿cómo llegar?", "clima en", "tours en", "opiniones", "seguro de viaje", "cambio de moneda", "¿qué llevar?", "vuelos +1 día", "hostal o hotel", "traslado aeropuerto", "playas", "restaurantes", "¿necesito visa?", "mapa", "promo", "otra aerolínea", "check-in", "itinerario"];
const Pestanas: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(20, Math.floor(interpolate(f, [0, 40], [1, 20], clamp)));
  const tabW = Math.max(46, 900 / n);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #DCE6F2 0%, #B8C7DA 100%)" }}>
      <div style={{ position: "absolute", left: 40, right: 40, top: 360, height: 900, background: "#FFFFFF", borderRadius: 26, boxShadow: "0 30px 70px rgba(0,0,0,0.3)", overflow: "hidden" }}>
        <div style={{ height: 96, background: "#E7EAEE", display: "flex", alignItems: "flex-end", padding: "0 14px", gap: 3 }}>
          {TABS.slice(0, n).map((t, k) => (
            <div key={t} style={{ width: tabW, height: 70, background: k === n - 1 ? "#FFFFFF" : "#F5F6F8", borderRadius: "14px 14px 0 0", overflow: "hidden", whiteSpace: "nowrap", padding: "0 12px", display: "flex", alignItems: "center", ...label(22, "#3B4351"), fontWeight: 500 }}>
              {tabW > 120 ? t : "✈"}
            </div>
          ))}
        </div>
        <div style={{ padding: 40, display: "flex", flexDirection: "column", gap: 26 }}>
          {[0.9, 0.7, 0.8, 0.5, 0.75].map((w, k) => (
            <div key={k} style={{ height: 50, width: `${w * 100}%`, borderRadius: 12, background: "#EEF1F5" }} />
          ))}
        </div>
        <div style={{ position: "absolute", right: 40, bottom: 40, ...big(170, "#E3002B"), scale: String(1 + 0.15 * Math.max(0, 1 - (f % 4) / 4) * (n < 20 ? 1 : 0)) }}>{n}</div>
        <div style={{ position: "absolute", right: 50, bottom: 220, ...label(46, "#3B4351") }}>pestañas</div>
      </div>
    </AbsoluteFill>
  );
};
const Cero: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 6], [2.6, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.5) });
  return (
    <AbsoluteFill style={{ background: "#14181F" }}>
      <Center top={430}>
        <div style={{ ...big(560, "#FFFFFF"), scale: String(s), translate: `${f > 6 && f < 14 ? Math.sin(f * 3) * 10 : 0}px 0px` }}>0</div>
        <div style={{ ...big(120, ZEN.lime), marginTop: -20, opacity: pop(f, 8) }}>reservas</div>
      </Center>
    </AbsoluteFill>
  );
};

// ---------- 1 · Curiosity ----------
const M1 = ["mientras", "cuando"];
const T1 = startsAt(1, M1);
const Ojo: React.FC = () => (
  <Kinetic bg="#0F1A14" top={620} lines={[{ t: "lo más", at: 0, size: 120 }, { t: "complicado", at: 4, color: ZEN.lime, size: 150 }]} />
);
const Mientras: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo k="estres-cocina" s0={1.1} s1={1.2} dur={60} />
      <Center top={300}>
        <div style={{ ...big(92), opacity: pop(f, 0) }}>no pasa mientras</div>
        <div style={{ ...big(92), opacity: pop(f, 4) }}>lo planeas…</div>
      </Center>
      <Credit text={CREDIT} />
    </AbsoluteFill>
  );
};
const Alla: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <BlenderClip from={0} blur={14} dim={0.35} zoom={1.15} zoomTo={1.3} dur={90} />
      <Center top={470}>
        <div style={{ ...big(100), opacity: pop(f, 2) }}>pasa cuando</div>
        <div style={{ ...big(150, ZEN.lime), opacity: pop(f, at(1, "allá", T1[2])) }}>ya estás allá</div>
        <div style={{ ...big(260, "#FFFFFF"), marginTop: 40, opacity: pop(f, at(1, "ahorita", T1[2])), rotate: `${Math.sin(f / 6) * 8}deg` }}>?</div>
      </Center>
    </AbsoluteFill>
  );
};

// ---------- 2 · Point 1: everything is scattered (Rapier) ----------
const M2 = ["vuelo", "traslado", "cada"];
const T2 = startsAt(2, M2);
const W2 = weights(2, M2);
const tAfter = (word: string, t0: number) => VOICE_DELAY + Math.round(((WORDS[2].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word)?.start ?? t0) / RATE) * FPS);
const CARDS: { word: string; label: string; icon: string; color: string; ink?: string; x: number; z: number }[] = [
  { word: "vuelo", label: "VUELO", icon: "✈️", color: "#E3002B", x: -0.9, z: 0.2 },
  { word: "hotel", label: "HOTEL", icon: "🏨", color: "#24346E", x: 0.9, z: -0.1 },
  { word: "traslado", label: "TRASLADO", icon: "🚐", color: "#F2A007", ink: "#1B1C1E", x: -0.4, z: 0.5 },
  { word: "tours", label: "TOURS", icon: "🏝️", color: "#14532D", x: 0.5, z: 0.4 },
];
const DROPS: Drop[] = [
  ...CARDS.map((c, k) => ({ at: tAfter(c.word, 0), kind: "card" as const, label: c.label, icon: c.icon, color: c.color, ink: c.ink, x: c.x, z: c.z, seed: k + 1 })),
  ...(["reserva", "pago", "correo"] as const).flatMap((w, g) =>
    Array.from({ length: 6 }, (_, k) => ({
      at: tAfter(w, T2[3]) + k * 3,
      kind: "small" as const,
      label: ["RESERVA", "PAGO", "CORREO"][g],
      icon: ["🎫", "💳", "✉️"][g],
      color: ["#FDE68A", "#93C5FD", "#FFFFFF"][g],
      ink: "#1B1C1E",
      x: -1.6 + ((k * 0.63 + g * 0.37) % 3.2),
      z: -0.6 + ((k * 0.41 + g * 0.29) % 1.4),
      seed: 10 + g * 6 + k,
    })),
  ),
];
// Where each shot of step 2 starts inside the step (same rounding as the template).
const shotStart2 = (k: number) => {
  const D = Base.durations[2];
  const sum = W2.reduce((a, b) => a + b, 0);
  let s = 0;
  for (let j = 0; j < k; j++) s += Math.round((D * W2[j]) / sum);
  return s;
};
const SIM_FRAMES = () => Base.durations[2] + 30;
const Regado: React.FC = () => {
  const f = useCurrentFrame();
  const notes = [
    { t: "vuelo ✈", x: 120, y: 360, r: -8, c: "#FDE68A" },
    { t: "hotel 🏨", x: 640, y: 420, r: 6, c: "#BFDBFE" },
    { t: "traslado 🚐", x: 160, y: 1100, r: 5, c: "#FBCFE8" },
    { t: "tours 🏝", x: 620, y: 1160, r: -6, c: "#BBF7D0" },
  ];
  return (
    <AbsoluteFill style={{ background: "#2A2420" }}>
      {notes.map((n, k) => {
        const p = pop(f, k * 3, 10);
        const drift = Math.sin((f + k * 20) / 14) * 8;
        return (
          <div key={n.t} style={{ position: "absolute", left: n.x, top: n.y + drift, width: 320, height: 240, background: n.c, rotate: `${n.r}deg`, scale: String(p), boxShadow: "0 16px 30px rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", ...label(46, "#1B1C1E") }}>
            {n.t}
          </div>
        );
      })}
      <Center top={720}>
        <div style={{ ...big(150, ZEN.lime), opacity: pop(f, 20) }}>todo regado</div>
      </Center>
    </AbsoluteFill>
  );
};
const PileA: React.FC = () => <BookingPile drops={DROPS} frames={SIM_FRAMES()} offset={shotStart2(1)} cam={[0, 9.5, 16]} camTo={[1.6, 8.6, 14.5]} look={[0, 0.9, -0.6]} fov={40} len={70} />;
const PileB: React.FC = () => <BookingPile drops={DROPS} frames={SIM_FRAMES()} offset={shotStart2(2)} cam={[9.5, 5, 11]} camTo={[7.5, 4.5, 12]} look={[0, 1.0, -0.6]} fov={40} len={60} />;
const PileC: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[3];
  return (
    <AbsoluteFill>
      <BookingPile drops={DROPS} frames={SIM_FRAMES()} offset={shotStart2(3)} cam={[0, 12.5, 5.5]} camTo={[0, 11.2, 4.6]} look={[0, 1, -0.4]} fov={44} len={120} />
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24 }}>
        {(["reserva", "pago", "correo"] as const).map((w, k) => (
          <div key={w} style={{ ...label(50, "#1B1C1E"), background: ["#FDE68A", "#93C5FD", "#FFFFFF"][k], borderRadius: 16, padding: "14px 26px", scale: String(pop(f, at(2, w, t0))), boxShadow: "0 10px 24px rgba(0,0,0,0.35)" }}>
            {["🎫", "💳", "✉️"][k]} ×4
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3 · Point 2: the pieces don't connect (Transit Map style) ----------
const M3 = ["tu", "el", "nadie"];
const W3 = weights(3, M3);
const shotLen3 = (k: number) => {
  const D = Base.durations[3];
  const sum = W3.reduce((a, b) => a + b, 0);
  return Math.round((D * W3[k]) / sum) + 12;
};
const metro = (shot: MetroShot, k: number): React.FC => {
  const C: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill>
        <Metro shot={shot} dur={shotLen3(k)} />
        {shot === "intro" ? (
          <Center top={1180}>
            <div style={{ ...big(96), opacity: pop(f, 4) }}>las piezas no</div>
            <div style={{ ...big(120, ZEN.lime), opacity: pop(f, 10) }}>siempre encajan</div>
          </Center>
        ) : null}
      </AbsoluteFill>
    );
  };
  return C;
};
const MetroIntro = metro("intro", 0);
const MetroVuelo = metro("vuelo", 1);
const MetroHotel = metro("hotel", 2);
const MetroHueco = metro("hueco", 3);

// ---------- 4 · Follow ----------
const M4 = ["aquí"];
const Sigue: React.FC = () => {
  const f = useCurrentFrame();
  const click = at(4, "sigue");
  const done = f > click + 6;
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
      <div style={{ position: "absolute", left: 140, top: 330, width: 800, height: 900, background: "#FFFFFF", borderRadius: 50, boxShadow: "0 30px 80px rgba(0,0,0,0.45)", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 80, scale: String(pop(f, 0, 12)) }}>
        <div style={{ borderRadius: "50%", border: `8px solid ${ZEN.lime}` }}>
          <Logo size={240} />
        </div>
        <div style={{ ...label(64, INK), marginTop: 36 }}>Zen Travel Medellín</div>
        <div style={{ ...label(36, "#5B6470"), marginTop: 12, fontWeight: 500 }}>Viajes hechos por personas</div>
        <div style={{ marginTop: 60, width: 520, height: 120, borderRadius: 60, background: done ? "#E5E7EB" : ZEN.lime, display: "flex", alignItems: "center", justifyContent: "center", ...label(56, done ? "#4B5563" : ZEN.greenDark), scale: String(f > click && f < click + 6 ? 0.92 : 1) }}>
          {done ? "Siguiendo ✓" : "Seguir"}
        </div>
      </div>
      <div style={{ position: "absolute", left: 640, top: 1010, fontSize: 130, translate: `${interpolate(f, [0, click], [200, 0], { ...clamp, easing: ease })}px ${interpolate(f, [0, click], [260, 0], { ...clamp, easing: ease })}px`, scale: String(f > click && f < click + 6 ? 0.85 : 1) }}>👆</div>
    </AbsoluteFill>
  );
};
const SinEnredos: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: ease });
  const pts = Array.from({ length: 60 }, (_, k) => {
    const x = 120 + k * 14;
    const tangle = (1 - t) * (Math.sin(k * 0.9) * 220 + Math.cos(k * 0.37) * 160);
    return `${x},${900 + tangle}`;
  }).join(" ");
  return (
    <AbsoluteFill style={{ background: "#F4F7F2" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <polyline points={pts} fill="none" stroke={ZEN.green} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={120} cy={900} r={26} fill={ZEN.green} />
        <circle cx={946} cy={900} r={26} fill={ZEN.lime} stroke={ZEN.green} strokeWidth={8} />
      </svg>
      <Center top={460}>
        <div style={{ ...big(110, ZEN.green), WebkitTextStroke: "0px", opacity: pop(f, 2) }}>viajar</div>
        <div style={{ ...big(130, "#FFFFFF"), WebkitTextStroke: `12px ${ZEN.green}`, opacity: pop(f, 8) }}>sin enredos</div>
      </Center>
    </AbsoluteFill>
  );
};

// ---------- 5 · Point 3 (the surprise): cheap turns expensive (PixelFX) ----------
const M5 = ["lo", "tarifa", "maleta", "pagando"];
const T5 = startsAt(5, M5);
const PixelSky: React.FC<{ children?: React.ReactNode; top?: string; bottom?: string }> = ({ children, top = "#1A1440", bottom = "#3B2A6B" }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)` }}>
    {/* chunky pixel stars and a ground strip, so the effects sit in a game-like world */}
    {Array.from({ length: 26 }, (_, k) => (
      <div key={k} style={{ position: "absolute", left: (k * 397) % 1060, top: 120 + ((k * 211) % 1000), width: 12, height: 12, background: k % 3 ? "#FFFFFF" : ZEN.lime, opacity: 0.5 }} />
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1290, height: 630, background: "repeating-linear-gradient(90deg, #2B1F4F 0 48px, #251A45 48px 96px)", borderTop: "12px solid #5A4A9A" }} />
    {children}
  </AbsoluteFill>
);
const pixelText = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: "'Courier New', monospace", fontWeight: 900, fontSize: size, color, letterSpacing: 2, textShadow: `6px 6px 0 #0B0820, -3px -3px 0 #0B0820, 3px -3px 0 #0B0820, -3px 3px 0 #0B0820` });
const Sorpresa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PixelSky>
      <Center top={420}>
        <div style={{ ...pixelText(80, ZEN.lime), opacity: pop(f, 0) }}>ESTA CASI</div>
        <div style={{ ...pixelText(80, ZEN.lime), opacity: pop(f, 4) }}>NADIE LA</div>
        <div style={{ ...pixelText(110), opacity: pop(f, 8) }}>VE VENIR</div>
      </Center>
      <div style={{ position: "absolute", left: 420, top: 1000, fontSize: 200, scale: String(pop(f, 10)) }}>👀</div>
    </PixelSky>
  );
};
const BaratoCaro: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T5[1];
  return (
    <PixelSky>
      <PixelFx fx={coinSpin} x={540} y={900} scale={11} />
      <Center top={300}>
        <div style={{ ...pixelText(96), opacity: pop(f, 0) }}>LO BARATO</div>
        <div style={{ ...pixelText(96, "#FF5A5A"), opacity: pop(f, at(5, "salir", t0)) }}>SALE CARO</div>
      </Center>
    </PixelSky>
  );
};
const Tarifa: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T5[2];
  const x = at(5, "no", t0);
  return (
    <PixelSky top="#10233A" bottom="#1C4A5C">
      <div style={{ position: "absolute", left: 140, top: 420, width: 800, padding: 40, background: "#F4F1E4", border: "10px solid #0B0820", boxShadow: "16px 16px 0 #0B0820", scale: String(pop(f, 0, 10)) }}>
        <div style={{ ...pixelText(56, "#1A1440"), textShadow: "none" }}>TARIFA ECONÓMICA</div>
        <div style={{ height: 8, background: "#0B0820", margin: "24px 0" }} />
        {[
          ["artículo personal", true],
          ["maleta de bodega", false],
        ].map(([t, ok], k) => (
          <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "20px 0", ...pixelText(46, "#1A1440"), textShadow: "none" }}>
            <span>{t as string}</span>
            <span style={{ color: ok ? "#1F9D55" : "#E3002B", fontSize: 70, scale: String(ok ? 1 : pop(f, x, 8)) }}>{ok ? "✓" : "✗"}</span>
          </div>
        ))}
      </div>
    </PixelSky>
  );
};
const Bodega: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PixelSky top="#3A0F1E" bottom="#6B1A2E">
      <div style={{ position: "absolute", left: 360, top: 820, width: 360, height: 440, background: ZEN.green, border: "12px solid #0B0820", boxShadow: "14px 14px 0 #0B0820", scale: String(pop(f, 0)) }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 110, height: 40, background: ZEN.lime }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 290, height: 40, background: ZEN.lime }} />
      </div>
      <PixelFx fx={pow} opts={{ text: "ZAS" }} at={4} x={560} y={620} scale={6} />
      <Center top={250}>
        <div style={{ ...pixelText(88), opacity: pop(f, 0) }}>+ MALETA</div>
      </Center>
    </PixelSky>
  );
};
const Aparte: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PixelSky top="#2A1A08" bottom="#5C3A0E">
      <PixelFx fx={coinDrop} x={540} y={1100} scale={7} />
      <PixelFx fx={implosion} at={30} x={540} y={760} scale={5} />
      <Center top={300}>
        <div style={{ ...pixelText(86, "#FFD24A"), opacity: pop(f, 0) }}>LA PAGAS</div>
        <div style={{ ...pixelText(120), opacity: pop(f, 6) }}>APARTE</div>
      </Center>
    </PixelSky>
  );
};

// ---------- 6 · Point 4: alone when something fails (Blender) ----------
const M6 = ["cuando", "pantalla", "cancelado"];
const T6 = startsAt(6, M6);
const Cuatro: React.FC = () => (
  <Kinetic bg="#101826" top={640} lines={[{ t: "lo que te decía", at: 20, size: 100 }, { t: "al principio", at: 26, color: ZEN.lime, size: 120 }]} />
);
const Solo: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T6[1];
  return (
    <AbsoluteFill>
      <BlenderClip from={0} />
      <Center top={260}>
        <div style={{ ...big(108), opacity: pop(f, at(6, "estás", t0)) }}>estás solo</div>
      </Center>
    </AbsoluteFill>
  );
};
// The board at the end of the camera move: CANCELADO spans about x 650-880, y 848.
const Pantalla: React.FC = () => <BlenderClip from={78} zoom={1.3} zoomTo={2.0} ox={780} oy={840} dur={50} />;
const Cancelado: React.FC = () => {
  const f = useCurrentFrame();
  const flash = interpolate(f, [0, 2, 8], [0.85, 0.85, 0], clamp);
  return (
    <AbsoluteFill>
      <BlenderClip from={118} freeze zoom={2.2} zoomTo={2.3} ox={800} oy={848} dur={60} />
      <AbsoluteFill style={{ background: "#E3002B", opacity: flash, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 3px, transparent 3px 6px)" }} />
      <Center top={1180}>
        <div style={{ ...big(150, "#FF3B3B"), rotate: "-6deg", scale: String(interpolate(f, [0, 5], [2.2, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.5) })) }}>CANCELADO</div>
      </Center>
    </AbsoluteFill>
  );
};

// ---------- 7 · Comments ----------
const M7 = ["cuéntanos"];
const T7 = startsAt(7, M7);
const Pregunta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <BlenderClip from={118} freeze blur={16} dim={0.45} zoom={1.3} />
      <Center top={560}>
        <div style={{ ...big(130), opacity: pop(f, 0) }}>¿Tú qué</div>
        <div style={{ ...big(170, ZEN.lime), opacity: pop(f, 4) }}>harías?</div>
      </Center>
    </AbsoluteFill>
  );
};
const Burbujas: React.FC = () => {
  const t0 = T7[1];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F3F4F6 0%, #DDE3EA 100%)" }}>
      <CommentBubble text="Buscaría otro vuelo ese mismo día" user="tu_respuesta" y={460} at={2} tilt={-2} />
      <CommentBubble text="Yo me pongo a llorar en la sala 😅" user="tu_respuesta" y={800} at={at(7, "cuéntanos", t0) + 8} tilt={2} color="#25A55F" />
      <CommentBubble text="¡A mí me pasó! Te cuento…" user="tu_historia" y={1140} at={at(7, "pasó", t0)} tilt={-1} color="#F2A007" />
    </AbsoluteFill>
  );
};

// ---------- 8 · Gift: checklist ----------
const M8 = ["que"];
const T8 = startsAt(8, M8);
const AntesPagar: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Kinetic bg={ZEN.greenDark} top={980} lines={[{ t: "antes de pagar", at: 0, size: 104 }, { t: "revisa 5 cosas", at: at(8, "revisa"), color: ZEN.lime, size: 112 }]}>
      <div style={{ position: "absolute", left: 300, top: 360, width: 480, height: 300, borderRadius: 30, background: "linear-gradient(135deg, #3B82F6, #1E3A8A)", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", rotate: `${-8 + Math.sin(f / 10) * 2}deg`, scale: String(pop(f, 0, 12)) }}>
        <div style={{ position: "absolute", left: 40, top: 60, width: 90, height: 66, borderRadius: 12, background: "#F2C94C" }} />
        <div style={{ position: "absolute", left: 40, bottom: 50, ...label(40, "#FFFFFF"), letterSpacing: 6 }}>•••• ••••</div>
      </div>
      <div style={{ position: "absolute", left: 620, top: 300, fontSize: 200, scale: String(pop(f, 8)) }}>✋</div>
    </Kinetic>
  );
};
const ITEMS = [
  { w: "nombre", t: "El nombre, igual al de tu documento", i: "🪪" },
  { w: "equipaje", t: "Qué equipaje incluye la tarifa", i: "🧳" },
  { w: "cancelar", t: "Si la puedes cancelar", i: "↩️" },
  { w: "papeles", t: "Qué papeles pide el destino", i: "🛂" },
  { w: "llegas", t: "Cómo llegas del aeropuerto al hotel", i: "🚐" },
];
const Lista: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T8[1];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F5F2E9 0%, #E9E3D3 100%)" }}>
      <div style={{ position: "absolute", top: 200, left: 0, right: 0, textAlign: "center", ...big(84, ZEN.green), WebkitTextStroke: "0px" }}>Antes de pagar, revisa:</div>
      <div style={{ position: "absolute", top: 360, left: 40, right: 40, display: "flex", flexDirection: "column", gap: 30 }}>
        {ITEMS.map((it, k) => {
          const a = at(8, it.w, t0);
          const p = pop(f, Math.max(0, a - 6), 10);
          const tick = interpolate(f, [a + 6, a + 14], [0, 1], clamp);
          return (
            <div key={it.w} style={{ display: "flex", alignItems: "center", gap: 26, background: "#FFFFFF", borderRadius: 26, padding: "34px 30px", boxShadow: "0 10px 26px rgba(0,0,0,0.12)", opacity: p, translate: `${(1 - p) * 120}px 0px` }}>
              <div style={{ width: 84, height: 84, borderRadius: 20, border: `6px solid ${ZEN.green}`, display: "flex", alignItems: "center", justifyContent: "center", ...label(64, ZEN.green), flexShrink: 0 }}>
                <span style={{ scale: String(tick), display: "inline-block" }}>✓</span>
              </div>
              <div style={{ ...label(54, "#1B1C1E"), flex: 1 }}>
                <span style={{ marginRight: 14 }}>{it.i}</span>
                {it.t}
              </div>
              <div style={{ ...big(54, ZEN.lime), WebkitTextStroke: `5px ${ZEN.green}` }}>{k + 1}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 9 · Sale ----------
const M9 = ["en", "comodidad"];
const T9 = startsAt(9, M9);
const NoSolo: React.FC = () => (
  <Kinetic bg="#F4F7F2" top={700} lines={[{ t: "¿prefieres no", at: 0, color: ZEN.green, size: 110 }, { t: "hacerlo solo?", at: 6, color: ZEN.lime, size: 130 }]} />
);
const Asesora: React.FC = () => <AdvisorChat lines={["¡Hola! ¿A dónde quieres ir?", "A Cartagena, con mi familia", "Listo: vuelo, hotel y traslado, todo junto"]} />;
const Comodidad: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <BeachBoat label="a tu comodidad" />
      <Center top={330}>
        <div style={{ ...big(100), opacity: pop(f, at(9, "como", T9[2])) }}>como tú lo deseas</div>
      </Center>
    </AbsoluteFill>
  );
};

// ---------- 10 · Next video ----------
const M10 = ["qué"];
const Proximo: React.FC = () => (
  <Kinetic bg={ZEN.lime} top={700} lines={[{ t: "en el próximo", at: 0, color: ZEN.greenDark, size: 110 }, { t: "video", at: 5, size: 140 }]} />
);
const Maleta: React.FC = () => <Packing items={["🛂", "👕", "🔌", "🧴", "💊", "🎧"]} />;

// ---------- 11 · Closing ----------
const LAST = 11;
const LogoFinal: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 22], [0.2, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const spin = interpolate(f, [0, 22], [-180, 0], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, #1F6B3E 0%, ${ZEN.greenDark} 75%)`, alignItems: "center" }}>
      <div style={{ position: "absolute", top: 520, scale: String(s), rotate: `${spin}deg`, borderRadius: "50%", border: `10px solid ${ZEN.lime}` }}>
        <Logo size={380} />
      </div>
      <Center top={1020}>
        <div style={{ ...big(96), opacity: pop(f, 14) }}>Zen Travel Medellín</div>
        <div style={{ ...label(54, ZEN.lime), marginTop: 18, opacity: pop(f, 22) }}>Viajes hechos por personas</div>
      </Center>
    </AbsoluteFill>
  );
};
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.green} 0%, ${ZEN.greenDark} 100%)` }}>
    <ZenContact />
  </AbsoluteFill>
);
const TF = startsAt(LAST, ["viajes"]);
const CLOSE_S = (Math.ceil(((voice.seconds[LAST] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-paseo",
  rate: RATE,
  listOf: 4,
  giftStep: 8,
  music: "music/uplift.mp3",
  Badge: () => null,
  cycle: ["whip", "zoom", "flash", "slide", "push", "iris", "whip", "cube", "wipe", "flash"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(10,28,20,0.8)", base: "#07130D" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Facepalm, Trabajo, Pestanas, Cero], M0, [1, 3]) },
    { name: "Curiosidad", shots: shotsOf(1, [Ojo, Mientras, Alla], M1, [1]) },
    { name: "Punto 1", n: 1, shots: shotsOf(2, [Regado, PileA, PileB, PileC], M2, [2, 3]) },
    { name: "Punto 2", n: 2, shots: shotsOf(3, [MetroIntro, MetroVuelo, MetroHotel, MetroHueco], M3, [1, 2, 3]) },
    { name: "Seguir", shots: shotsOf(4, [Sigue, SinEnredos], M4) },
    { name: "Punto 3", n: 3, shots: shotsOf(5, [Sorpresa, BaratoCaro, Tarifa, Bodega, Aparte], M5, [2, 3]) },
    { name: "Punto 4", n: 4, shots: shotsOf(6, [Cuatro, Solo, Pantalla, Cancelado], M6, [2, 3]) },
    { name: "Comentarios", shots: shotsOf(7, [Pregunta, Burbujas], M7) },
    { name: "Regalo", hold: 75, shots: shotsOf(8, [AntesPagar, Lista], M8) },
    { name: "Venta", shots: shotsOf(9, [NoSolo, Asesora, Comodidad], M9) },
    { name: "Próximo", shots: shotsOf(10, [Proximo, Maleta], M10) },
    { name: "Final", shots: [{ C: LogoFinal, w: Math.max(2.2, TF[1] / RATE + 1) }, { C: Contacto, w: CLOSE_S - Math.max(2.2, TF[1] / RATE + 1) }] },
  ],
});

// ---------- Sound on top of the template (music, voice, transition swooshes) ----------
const S = Base.starts;
const D = Base.durations;
const wf = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return S[i] + VOICE_DELAY + Math.round(((w?.start ?? 0) / RATE) * FPS);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: wf(0, "veinte"), file: "sfx/eday/teclas.wav", vol: 0.35, dur: 40 },
  { at: wf(0, "cero"), file: "sfx/eday/sello.wav", vol: 0.5 },
  ...CARDS.map((c) => ({ at: S[2] + tAfter(c.word, 0) + 14, file: "sfx/eday/golpe.wav", vol: 0.32 })),
  { at: wf(2, "reserva", T2[3]) + 12, file: "sfx/eday/papel.wav", vol: 0.4 },
  { at: wf(3, "nadie") + Math.round(shotLen3(3) * 0.55) - 8, file: "sfx/eday/sello.wav", vol: 0.5 },
  { at: wf(4, "sigue"), file: "sfx/eday/tap.wav", vol: 0.5 },
  { at: wf(5, "lo", T5[0]), file: "sfx/eday/monedas.wav", vol: 0.35 },
  { at: wf(5, "maleta", T5[2]) + 4, file: "sfx/impact_1.wav", vol: 0.45 },
  { at: wf(5, "pagando", T5[3]), file: "sfx/eday/monedas.wav", vol: 0.45 },
  { at: wf(6, "cancelado", T6[3]), file: "sfx/eday/alerta.wav", vol: 0.5 },
  { at: wf(6, "cancelado", T6[3]), file: "sfx/subdrop_1.wav", vol: 0.5 },
  { at: wf(7, "cuéntanos", T7[1]) + 8, file: "sfx/eday/burbuja.wav", vol: 0.45 },
  ...ITEMS.map((it) => ({ at: wf(8, it.w, T8[1]) + 6, file: "sfx/pop_2.wav", vol: 0.4 })),
  { at: wf(9, "persona", T9[1]), file: "sfx/eday/whatsapp.wav", vol: 0.4 },
  { at: S[LAST] + 2, file: "sfx/eday/riser.wav", vol: 0.3 },
];

export const ZenPaseo = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Watermark />
      {/* airport hall ambience under the Blender shots */}
      <Sequence from={S[6] + Math.round((T6[1] / RATE) * FPS)} durationInFrames={D[6] + D[7]} layout="none" name="Ambiente aeropuerto">
        <Audio src={staticFile("sfx/zen/aeropuerto.wav")} volume={(f) => 0.3 * interpolate(f, [0, 10, D[6] + D[7] - 15, D[6] + D[7]], [0, 1, 1, 0], clamp)} />
      </Sequence>
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 60} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(x.file)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

// ---------- Thumbnail (also frame 0): the real photo, the question and the cancelled flight ----------
export const MiniZenPaseo: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={staticFile("zen-paseo/estres-barra.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", scale: "1.12" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 42%, rgba(0,0,0,0.1) 58%, rgba(0,0,0,0.75) 100%)" }} />
    <div style={{ position: "absolute", top: 300, left: 40, right: 40, textAlign: "center" }}>
      <div style={{ ...big(150) }}>¿Planear</div>
      <div style={{ ...big(150, ZEN.lime) }}>tu paseo</div>
      <div style={{ ...big(150) }}>solo?</div>
    </div>
    <div style={{ position: "absolute", top: 1250, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#0B0D12", border: "6px solid #FF3B3B", borderRadius: 18, padding: "18px 34px", rotate: "-4deg", display: "flex", gap: 30, alignItems: "center", boxShadow: "0 20px 40px rgba(0,0,0,0.6)" }}>
        <span style={{ ...label(54, "#FFFFFF") }}>✈ MEDELLÍN</span>
        <span style={{ ...label(58, "#FF3B3B"), fontWeight: 700 }}>CANCELADO</span>
      </div>
    </div>
    <Watermark />
  </AbsoluteFill>
);
