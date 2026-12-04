// Zentravelmed · Serie Noruega, capítulo 2: sol de medianoche, noche polar y auroras (2026-12-04). Checked facts
// (sources in voz-zen-noruega-2.json): midnight sun north of the Arctic Circle because the axis leans towards the Sun,
// Tromsø mid-May → late July, North Cape 14 May → 29 July, polar night in Tromsø late Nov → mid Jan, green aurora =
// solar particles + oxygen at ~100-200 km, aurora season ~Sep → Mar. Style D + 2D animations. Hook to chapter 3.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-noruega-2.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { Logo } from "../components/Logo";
import { outline, Text3D } from "../edaycopy/insumos";
import { ZEN } from "./brand";
import { Credit, FotoBg } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const NOR = { red: "#BA0C2F", blue: "#00205B", ice: "#CFEFFF" };
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `zen-noruega/${n}.jpg`;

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


const CR: Record<string, string> = {
  "sol-nordkapp": "Stjepko Krehula · CC BY 4.0",
  "sol-lofoten": "Maeva et Florent Paitrault · CC BY-SA 4.0",
  "sol-tromso": "Kawon Kez Sel · CC0",
  "sol-storgata": "Harald Groven · CC BY-SA 3.0",
  "noche-polar": "Osopolar · CC BY-SA 3.0",
  "aurora-tromso": "Andi Gentsch · CC BY-SA 2.0",
  "aurora-verde": "Adithya Ananth · CC0",
  "aurora-corona": "Alshemal Norway · CC BY 4.0",
  "aurora-reflejo": "Emil Larsen · CC BY 2.0",
  "mapa-mundo": "NASA · dominio público",
};
const credit = (...ns: string[]) => `${ns.map((n) => CR[n]).join(" · ")} · Wikimedia Commons`;
const Title: React.FC<{ text: string; sub?: string; a?: number }> = ({ text, sub, a = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 12);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, scale: String(p) }}>
      {sub ? <div style={{ background: NOR.red, borderRadius: 999, padding: "8px 26px", ...label(40) }}>{sub}</div> : null}
      <div style={{ ...big(108), textAlign: "center" }}>{text}</div>
    </div>
  );
};


// Year bar: 12 months, highlighted ranges in fractional months (0 = 1 Jan, 12 = 31 Dec).
const MESES = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const Calendario: React.FC<{ ranges: [number, number][]; color: string; top: number; a?: number; icon: string }> = ({ ranges, color, top, a = 0, icon }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const L = 60;
  const W = 960;
  const cw = W / 12;
  return (
    <div style={{ position: "absolute", left: L, top, width: W, height: 200 }}>
      <div style={{ position: "absolute", left: 0, top: 60, width: W, height: 90, borderRadius: 20, background: "rgba(255,255,255,0.18)", border: "3px solid rgba(255,255,255,0.6)" }} />
      {ranges.map(([s, e], k) => (
        <div key={k} style={{ position: "absolute", left: s * cw, top: 60, width: (e - s) * cw * p, height: 90, borderRadius: 20, background: color, boxShadow: `0 0 30px ${color}` }} />
      ))}
      {MESES.map((m, k) => (
        <div key={k} style={{ position: "absolute", left: k * cw, width: cw, top: 78, textAlign: "center", ...label(48, "#FFFFFF"), textShadow: "0 2px 6px rgba(0,0,0,0.6)" }}>{m}</div>
      ))}
      {ranges.map(([s, e], k) => (
        <div key={k} style={{ position: "absolute", left: ((s + e) / 2) * cw, top: -20, translate: "-50% 0", fontSize: 64, scale: String(pop(f, a + 16, 10)) }}>{icon}</div>
      ))}
    </div>
  );
};
const Sun: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 60 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2, translate: "-50% -50%", borderRadius: "50%", background: "#FFE27A", boxShadow: "0 0 80px #FFD23F, 0 0 160px rgba(255,210,63,0.6)" }} />
);

// ---------- Hook ----------
const M0 = ["en", "es"];
const Reloj: React.FC = () => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 15) % 2 === 0 ? 1 : 0.25;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sol-storgata")} s0={1.15} s1={1.3} />
      <Text3D text="¿A medianoche…" y={250} size={104} color="#FFFFFF" side={NOR.blue} at={0} enter="drop" />
      <div style={{ position: "absolute", left: 540, top: 700, translate: "-50% 0", scale: String(pop(f, 8, 12)), background: "rgba(0,0,0,0.75)", border: `6px solid ${NOR.ice}`, borderRadius: 30, padding: "10px 46px", fontFamily: sans, fontWeight: 800, fontSize: 170, color: "#FFE27A", letterSpacing: 6 }}>
        00<span style={{ opacity: blink }}>:</span>00
      </div>
      <Center top={960} style={{ ...big(84, "#FFE27A"), opacity: pop(f, at(0, "todavía") - 4, 10) }}>…con sol? ☀️</Center>
      <Credit text={credit("sol-storgata")} />
    </AbsoluteFill>
  );
};
const T0 = startsAt(0, M0);
const Norte: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sol-tromso")} s0={1.1} s1={1.25} x0={-2} x1={2} />
      <Center top={300} style={big(80)}>norte de Noruega 🇳🇴</Center>
      <div style={{ position: "absolute", left: 540, top: 430, translate: "-50% 0", background: NOR.red, borderRadius: 999, padding: "10px 34px", ...label(52), scale: String(pop(f, at(0, "cada", T0[1]) - 4, 10)) }}>cada verano</div>
      <Credit text={credit("sol-tromso")} />
    </AbsoluteFill>
  );
};
const SolMedianoche: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("sol-nordkapp")} s0={1.4} s1={1.6} pos="50% 50%" />
    <Title text="Sol de medianoche" sub="el sol que no se oculta" />
    <Credit text={credit("sol-nordkapp")} />
  </AbsoluteFill>
);

// ---------- Why ----------
const M1 = ["en", "y"];
const T1 = startsAt(1, M1);
const Circulo: React.FC = () => {
  const f = useCurrentFrame();
  // world map zoomed onto Scandinavia, Arctic Circle (66.56°N) drawn across
  const W = 7200;
  const H = 3600;
  const x = ((15 + 180) / 360) * W;
  const y = ((90 - 66) / 180) * H;
  const yc = 1000 - y + ((90 - 66.56) / 180) * H;
  const d = interpolate(f, [6, 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: NOR.blue, overflow: "hidden" }}>
      <Img src={staticFile(ph("mapa-mundo"))} style={{ position: "absolute", left: 540 - x, top: 1000 - y, width: W, height: H }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(255,226,122,0.25) 0%, rgba(255,226,122,0.25) ${(yc / 1920) * 100}%, rgba(0,0,0,0) ${(yc / 1920) * 100}%)`, opacity: d }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={0} y1={yc} x2={1080 * d} y2={yc} stroke="#FFE27A" strokeWidth={8} strokeDasharray="26 16" />
      </svg>
      <div style={{ position: "absolute", left: 60, top: yc + 20, ...label(44, "#FFE27A"), textShadow: "0 2px 8px #000", opacity: d }}>Círculo Polar Ártico · 66,5° N</div>
      <Center top={300} style={big(82)}>al norte del</Center>
      <Center top={400} style={big(82, "#FFE27A")}>Círculo Polar Ártico</Center>
      <Credit text={credit("mapa-mundo")} />
    </AbsoluteFill>
  );
};
// Side view at the June solstice: the axis leans 23.4° towards the Sun, so the whole Arctic Circle stays lit.
const Tierra: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [0, 30], [0, 23.4], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cx = 680;
  const cy = 1000;
  const r = 250;
  const yA = -r * 0.917;
  const xA = r * 0.399;
  const spin = (f / 40) % (2 * Math.PI);
  const dot = { x: Math.cos(spin) * xA, y: yA + Math.sin(spin) * 18 };
  const lit = interpolate(f, [at(1, "inclina", T1[1]) - 4, at(1, "inclina", T1[1]) + 20], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 20% 50%, #1B2A5A 0%, #050814 70%)" }}>
      <Sun x={120} y={1000} r={110} />
      {Array.from({ length: 5 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 260, top: 860 + k * 70, width: 200, height: 4, background: "linear-gradient(90deg, #FFE27A, rgba(255,226,122,0))", opacity: 0.7 }} />
      ))}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <clipPath id="dia">
            <rect x={0} y={0} width={cx} height={1920} />
          </clipPath>
        </defs>
        <circle cx={cx} cy={cy} r={r} fill="#14305C" />
        <circle cx={cx} cy={cy} r={r} fill="#3D8BD9" clipPath="url(#dia)" />
        <g transform={`rotate(${-tilt} ${cx} ${cy})`}>
          <line x1={cx} y1={cy - r - 90} x2={cx} y2={cy + r + 90} stroke="#FFFFFF" strokeWidth={5} strokeDasharray="14 10" />
          <ellipse cx={cx} cy={cy + yA} rx={xA} ry={18} fill="none" stroke="#FFE27A" strokeWidth={6} opacity={lit} />
          <circle cx={cx + dot.x} cy={cy + dot.y} r={14} fill={NOR.red} stroke="#FFFFFF" strokeWidth={4} opacity={lit} />
          <text x={cx} y={cy - r - 110} textAnchor="middle" fontFamily={sans} fontWeight={800} fontSize={44} fill="#FFFFFF">polo norte</text>
        </g>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(160,210,255,0.6)" strokeWidth={10} />
      </svg>
      <div style={{ position: "absolute", left: 720, top: 600, ...label(44, "#FFE27A"), opacity: lit }}>☀️ 24 h de luz</div>
      <Center top={300} style={big(74)}>en verano, la Tierra</Center>
      <Center top={395} style={big(74, "#FFE27A")}>se inclina hacia el Sol</Center>
    </AbsoluteFill>
  );
};
// The sun circles the sky and never goes below the horizon.
const Vueltas: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / 16 + Math.PI / 2;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sol-lofoten")} s0={1.15} s1={1.25} dim={0.25} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <ellipse cx={540} cy={820} rx={360} ry={150} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={4} strokeDasharray="12 12" />
      </svg>
      <Sun x={540 + Math.cos(a) * 360} y={820 + Math.sin(a) * 150} r={50} />
      <Center top={300} style={big(80)}>da vueltas por el cielo</Center>
      <Center top={400} style={big(84, "#FFE27A")}>¡sin ocultarse! ☀️</Center>
      <Credit text={credit("sol-lofoten")} />
    </AbsoluteFill>
  );
};

// ---------- Tromsø + North Cape ----------
const M2 = ["y"];
const T2 = startsAt(2, M2);
const TromsoVerano: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("sol-tromso")} s0={1.3} s1={1.4} blur={5} dim={0.35} />
    <Title text="Tromsø" sub="sol de medianoche" />
    <Calendario ranges={[[4.55, 6.83]]} color="#FFB627" top={900} a={at(2, "mediados") - 6} icon="☀️" />
    <Center top={1160} style={{ ...label(52, "#FFE27A"), textShadow: "0 2px 8px #000" }}>mediados de mayo → finales de julio</Center>
    <Credit text={credit("sol-tromso")} />
  </AbsoluteFill>
);
const CaboNorte: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(2, "más", T2[1]) - 6;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sol-nordkapp")} s0={1.15} s1={1.3} />
      <Title text="Cabo Norte" sub="el extremo norte de Europa" />
      <Center top={700} style={{ ...big(130, "#FFE27A"), scale: String(pop(f, a, 12)) }}>+2,5 meses</Center>
      <Center top={850} style={{ ...big(76), opacity: pop(f, a + 8, 10) }}>sin noche 🌞</Center>
      <Center top={1500} style={{ ...label(40, NOR.ice), opacity: pop(f, a + 14, 10), textShadow: "0 2px 8px #000" }}>del 14 de mayo al 29 de julio</Center>
      <Credit text={credit("sol-nordkapp")} />
    </AbsoluteFill>
  );
};

// ---------- Polar night ----------
const M3 = ["es"];
const Invierno: React.FC = () => {
  const f = useCurrentFrame();
  const flip = interpolate(f, [0, 24], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #050A24 0%, #13285A 60%, #24406E 100%)` }}>
      {Array.from({ length: 40 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: (k * 263) % 1080, top: (k * 157) % 1300, width: 5, height: 5, borderRadius: 3, background: "#FFFFFF", opacity: 0.3 + 0.5 * Math.abs(Math.sin(f / 9 + k)) }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, height: 4, background: "#FFFFFF", opacity: 0.6 }} />
      {/* the sun sinks below the horizon and stays there */}
      <Sun x={540} y={interpolate(flip, [0, 1], [1050, 1420])} r={70} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1304, bottom: 0, background: "#0A1430" }} />
      <Center top={290} style={big(84)}>en invierno…</Center>
      <Center top={390} style={big(84, NOR.ice)}>¡lo contrario! 🌙</Center>
      <Calendario ranges={[[0, 0.48], [10.87, 12]]} color="#5B7BD5" top={620} a={at(3, "finales") - 6} icon="🌙" />
      <Center top={860} style={{ ...label(50, NOR.ice), opacity: pop(f, at(3, "sol") - 4, 10) }}>en Tromsø el sol no sale</Center>
    </AbsoluteFill>
  );
};
const NochePolar: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("noche-polar")} s0={1.3} s1={1.45} x0={-3} x1={3} />
    <Title text="Noche polar" sub="Tromsø en invierno" />
    <Credit text={credit("noche-polar")} />
  </AbsoluteFill>
);

// ---------- Auroras ----------
const M4 = ["partículas", "y"];
const T4 = startsAt(4, M4);
const Aurora: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("aurora-verde")} s0={1.3} s1={1.5} pos="50% 30%" />
    <Title text="Aurora boreal" sub="el mejor espectáculo" a={at(4, "aurora") - 8} />
    <Credit text={credit("aurora-verde")} />
  </AbsoluteFill>
);
// Charged particles from the Sun hit the oxygen ~100 km up and it glows green.
const Particulas: React.FC = () => {
  const f = useCurrentFrame();
  const glow = interpolate(f, [at(4, "oxígeno", T4[1]) - 4, at(4, "oxígeno", T4[1]) + 30], [0, 1], clamp);
  const ER = 1100;
  const ecx = 540;
  const ecy = 2550;
  const atm = ER + 120;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 15% 15%, #1B2350 0%, #03050F 70%)" }}>
      <Sun x={110} y={620} r={90} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={ecx} cy={ecy} r={atm} fill="rgba(120,180,255,0.12)" stroke="rgba(150,200,255,0.5)" strokeWidth={4} strokeDasharray="10 10" />
        <circle cx={ecx} cy={ecy} r={ER} fill="#1D4E8F" />
        {/* aurora curtain along the atmosphere */}
        {Array.from({ length: 26 }, (_, k) => {
          const ang = -Math.PI / 2 + (k - 12.5) * 0.028;
          const h = 90 + 60 * Math.abs(Math.sin(f / 10 + k * 0.7));
          const x1 = ecx + Math.cos(ang) * (atm - 20);
          const y1 = ecy + Math.sin(ang) * (atm - 20);
          const x2 = ecx + Math.cos(ang) * (atm - 20 + h);
          const y2 = ecy + Math.sin(ang) * (atm - 20 + h);
          return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3DFF8C" strokeWidth={22} strokeLinecap="round" opacity={glow * 0.75} style={{ filter: "blur(6px)" }} />;
        })}
        {Array.from({ length: 18 }, (_, k) => {
          const per = 34;
          const t = ((f + k * 7) % per) / per;
          const tx = 260 + ((k * 97) % 560);
          const ty = ecy - atm + 10;
          return <circle key={k} cx={110 + (tx - 110) * t} cy={620 + (ty - 620) * t} r={9} fill="#FFD9A0" opacity={1 - t * 0.4} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 60, top: 1520, ...label(42, "#BFE0FF") }}>atmósfera · oxígeno</div>
      <div style={{ position: "absolute", right: 60, top: 1170, ...label(56, "#3DFF8C"), opacity: glow, textShadow: "0 0 20px #0A5" }}>~100 km ↕</div>
      <Center top={290} style={big(70)}>partículas del Sol ☀️</Center>
      <Center top={385} style={big(70, "#3DFF8C")}>+ oxígeno = luz verde</Center>
    </AbsoluteFill>
  );
};
const Verde: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("aurora-reflejo")} s0={1.3} s1={1.45} pos="75% 50%" />
    <Center top={330} style={big(80)}>el cielo se pinta</Center>
    <Center top={430} style={big(90, "#3DFF8C")}>de verde 💚</Center>
    <Credit text={credit("aurora-reflejo")} />
  </AbsoluteFill>
);

// ---------- Season ----------
const M5 = ["y"];
const Temporada: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("aurora-corona")} s0={1.25} s1={1.35} blur={5} dim={0.35} />
    <Center top={300} style={big(80)}>temporada de auroras</Center>
    <Calendario ranges={[[0, 3], [8, 12]]} color="#2FD27A" top={800} a={at(5, "septiembre") - 6} icon="🌌" />
    <Center top={1060} style={{ ...label(52, "#3DFF8C"), textShadow: "0 2px 8px #000" }}>más o menos de septiembre a marzo</Center>
    <Credit text={credit("aurora-corona")} />
  </AbsoluteFill>
);
const TromsoAurora: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("aurora-tromso")} s0={1.3} s1={1.45} x0={2} x1={-2} />
    <Title text="Tromsø 📍" sub="de los mejores lugares para verlas" />
    <Credit text={credit("aurora-tromso")} />
  </AbsoluteFill>
);

// ---------- Close ----------
const M6 = ["en", "y", "síguenos"];
const T6 = startsAt(6, M6);
const Escoge: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 960, overflow: "hidden", translate: `${(1 - pop(f, 0, 12)) * -100}% 0` }}>
        <Img src={staticFile(ph("sol-nordkapp"))} style={{ width: "100%", height: "100%", objectFit: "cover", scale: "1.3" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", ...big(76, "#FFE27A") }}>verano sin noche ☀️</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, height: 960, overflow: "hidden", translate: `${(1 - pop(f, at(6, "invierno") - 4, 12)) * 100}% 0` }}>
        <Img src={staticFile(ph("aurora-verde"))} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", ...big(76, "#3DFF8C") }}>invierno con auroras 🌌</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", scale: String(pop(f, at(6, "cuál") - 4, 12)), background: ZEN.lime, borderRadius: 40, padding: "14px 40px", ...label(60, ZEN.greenDark) }}>¿cuál escogerías? 🤔</div>
      <Credit text={credit("sol-nordkapp", "aurora-verde")} />
    </AbsoluteFill>
  );
};
const Plan: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sol-lofoten")} s0={1.2} s1={1.3} blur={8} dim={0.35} />
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <Logo size={320} />
        </div>
      </div>
      <Center top={300} style={big(70)}>te ayudamos a planear</Center>
      <Center top={400} style={big(76, ZEN.lime)}>tu viaje a Noruega 🇳🇴</Center>
      <Credit text={credit("sol-lofoten")} />
    </AbsoluteFill>
  );
};
// Teaser for chapter 3: Svalbard, Arctic islands where polar bears live.
const Proximo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #DDF3FF 0%, #9FD3F0 55%, #2F6FB3 100%)` }}>
      {Array.from({ length: 30 }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: (k * 191) % 1080, top: ((k * 233 + f * (3 + (k % 3))) % 1920), width: 10, height: 10, borderRadius: 5, background: "#FFFFFF", opacity: 0.8 }} />
      ))}
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", fontSize: 260, scale: String(pop(f, at(6, "osos", T6[2]) - 4, 12)) }}>🐻‍❄️</div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M 0 1300 L 200 1240 L 380 1290 L 620 1230 L 860 1280 L 1080 1250 L 1080 1920 L 0 1920 Z" fill="#FFFFFF" opacity={0.9} />
      </svg>
      <Center top={260} style={{ ...label(46, NOR.blue), letterSpacing: 4 }}>PRÓXIMO CAPÍTULO</Center>
      <Center top={340} style={big(84)}>unas islas del Ártico</Center>
      <Center top={450} style={big(84, NOR.blue)}>con osos polares</Center>
    </AbsoluteFill>
  );
};
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #1F6B3E 0%, ${ZEN.greenDark} 85%)` }}>
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", scale: String(pop(f, 0, 14)) }}>
        <div style={{ borderRadius: "50%", border: "10px solid #FFFFFF" }}>
          <Logo size={380} />
        </div>
      </div>
      <Center top={1030} style={big(90)}>Zentravelmed</Center>
      <div style={{ position: "absolute", left: 540, top: 1170, translate: "-50% 0", scale: String(pop(f, 6, 10) * (1 + Math.max(0, Math.sin(f / 4)) * 0.05)), background: ZEN.lime, borderRadius: 40, padding: "16px 50px", ...label(66, ZEN.greenDark) }}>+ SÍGUENOS</div>
      <Center top={1320} style={{ ...label(44, "#CFE8D8"), opacity: pop(f, 14, 10) }}>serie Noruega 🇳🇴 · capítulo 3 muy pronto</Center>
    </AbsoluteFill>
  );
};

const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 30, top: 96, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, opacity: 0.78, pointerEvents: "none" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{ ...label(26), textShadow: "0 2px 8px rgba(0,0,0,0.6)", letterSpacing: 1 }}>ZENTRAVELMED</div>
      <div style={{ borderRadius: "50%", border: "3px solid #FFFFFF" }}>
        <Logo size={60} />
      </div>
    </div>
    <div style={{ background: NOR.red, borderRadius: 999, padding: "4px 14px", ...label(22) }}>🇳🇴 NORUEGA · CAP. 2</div>
  </div>
);

const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "zen-noruega-2",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  music: "music/warm.wav",
  Badge: () => null,
  cycle: ["zoom", "whip", "flash", "slide", "push", "zoom"],
  brand: { Bug: () => null, highlight: ZEN.lime, captionBox: "rgba(0,32,91,0.82)", base: "#0B0B10" },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Reloj, Norte, SolMedianoche], M0) },
    { name: "Por qué", shots: shotsOf(1, [Circulo, Tierra, Vueltas], M1) },
    { name: "Tromsø y Cabo Norte", shots: shotsOf(2, [TromsoVerano, CaboNorte], M2) },
    { name: "Noche polar", shots: shotsOf(3, [Invierno, NochePolar], M3) },
    { name: "Auroras", shots: shotsOf(4, [Aurora, Particulas, Verde], M4) },
    { name: "Temporada", shots: shotsOf(5, [Temporada, TromsoAurora], M5) },
    {
      name: "Cierre",
      shots: [
        { C: Escoge, w: T6[1] / RATE },
        { C: Plan, w: (T6[2] - T6[1]) / RATE },
        { C: Proximo, w: (T6[3] - T6[2]) / RATE },
        { C: Siguenos, w: CLOSE_S - T6[3] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "top10/whoosh", vol: 0.45 },
  { at: 8, file: "eday/alerta", vol: 0.3 },
  { at: wordFrame(0, "es"), file: "eday/riser", vol: 0.3 },
  { at: Base.starts[1] + 2, file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(1, "inclina"), file: "eday/zoom", vol: 0.35 },
  { at: wordFrame(1, "y"), file: "top10/whoosh", vol: 0.3 },
  { at: Base.starts[2] + 2, file: "eday/tap", vol: 0.45 },
  { at: wordFrame(2, "más"), file: "eday/golpe", vol: 0.45 },
  { at: Base.starts[3] + 2, file: "top10/viento-nieve", vol: 0.3, dur: 90 },
  { at: wordFrame(3, "es"), file: "eday/golpe", vol: 0.4 },
  { at: wordFrame(4, "aurora"), file: "top10/niebla", vol: 0.35, dur: 90 },
  { at: wordFrame(4, "oxígeno"), file: "eday/chisporroteo", vol: 0.3, dur: 60 },
  { at: wordFrame(4, "y", 9), file: "eday/riser", vol: 0.3 },
  { at: wordFrame(5, "septiembre") - 4, file: "eday/tap", vol: 0.45 },
  { at: wordFrame(6, "cuál"), file: "eday/burbuja", vol: 0.4 },
  { at: wordFrame(6, "osos"), file: "top10/hielo", vol: 0.4, dur: 60 },
  { at: wordFrame(6, "síguenos"), file: "eday/burbuja", vol: 0.55 },
];

export const ZenNoruega2 = {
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

export const MiniZenNoruega2: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(ph("aurora-verde"))} style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "50%", objectFit: "cover" }} />
    <Img src={staticFile(ph("sol-nordkapp"))} style={{ position: "absolute", left: 0, top: "50%", width: "100%", height: "50%", objectFit: "cover", scale: "1.2" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,32,91,0.75) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0) 70%, rgba(0,32,91,0.6) 100%)" }} />
    <Center top={180} style={{ ...label(50), letterSpacing: 4 }}>🇳🇴 NORUEGA · CAPÍTULO 2</Center>
    <Center top={270} style={big(124, "#3DFF8C")}>AURORAS</Center>
    <Center top={420} style={big(84)}>y el sol de</Center>
    <Center top={520} style={big(110, "#FFE27A")}>MEDIANOCHE</Center>
    <div style={{ position: "absolute", left: 540, top: 1640, translate: "-50% -50%" }}>
      <div style={{ borderRadius: "50%", border: "8px solid #FFFFFF" }}>
        <Logo size={200} />
      </div>
    </div>
  </AbsoluteFill>
);
