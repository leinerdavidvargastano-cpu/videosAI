// TanoSoft · "¿Qué PC necesitamos para GTA 6?" — STYLE D (fotos reales) + 2D (gráficas, holograma) + 3D, 2026-12-02.
// From the user's master prompt (prompts/README.md, approved with «Sí, hazlo»). Real photos of the exact parts
// (official Thermaltake shots of the Versa H16 and Smart BX1, store photos of the ASRock RX 7600 Challenger,
// Ryzen 5 5500 box, Crucial RAM and Patriot P300) live in public/gta6/ (outside the public repo) with a credit.
// The white studio backgrounds were cut out (scratchpad cutout.py) so the parts sit on the night city.
// Never says the PC runs GTA VI: Rockstar has not published PC requirements. Watermark above everything.
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans } from "../../fonts";
import voice from "../../voiceover-tanosoft-gta6.json";
import { TanoMark } from "../gitgithub";
import { V3 } from "../led/kit3d";
import { CommentBubble, Label3D } from "../../efectos/efectos";
import { code, heavy } from "../../estilos/tipo";
import { makeSerieVideo } from "./SerieTemplate";
import { back, BoardPhoto, clamp, Credit, CYAN, Doodle, GOLD, Holo, INK, k, onBoard, ORANGE, out, PhotoCard, Spec, Studio, TechBg, Title, Watermark } from "./pc2m";

const RED = "#FF4D5E";
const PINK = "#FF5FA8";
// One second of voice = 25 frames (series speed 1.2). `S` is the second of the scene where the shot starts.
const v = (sec: number, S = 0) => Math.round((sec - S) * 25);
const pic = (n: string) => staticFile(`gta6/${n}`);
const sfx = (n: string, from: number, vol = 0.4, len = 20) => (
  <Sequence from={Math.max(0, from)} durationInFrames={len} layout="none">
    <Audio src={staticFile(`sfx/${n}.wav`)} volume={vol} />
  </Sequence>
);

// ---------- Shared looks ----------
// The night city (user's image 1) with a slow drone move.
const City: React.FC<{ dim?: number; blur?: number; z?: number; x?: number }> = ({ dim = 0, blur = 0, z = 1, x = 0 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#05060C", overflow: "hidden" }}>
      <Img
        src={pic("city.jpg")}
        style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: `${50 + x}% 50%`, scale: String(z * (1.12 + f * 0.0009)), translate: `${-f * 0.25}px 0`, filter: `brightness(${1 - dim * 0.7}) blur(${blur}px) saturate(1.2)` }}
      />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,6,12,0.75) 0%, rgba(5,6,12,0) 30%, rgba(5,6,12,0) 60%, rgba(5,6,12,0.85) 100%)" }} />
    </AbsoluteFill>
  );
};
// A cut-out product photo floating with a coloured glow behind it.
const Cut: React.FC<{ src: string; x: number; y: number; w: number; at?: number; glow?: string; from?: "bottom" | "left" | "right" | "top"; rot?: number; float?: boolean }> = ({ src, x, y, w, at = 0, glow = CYAN, from = "bottom", rot = 0, float = true }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = k(f, at, 16, back);
  const d = (1 - p) * 1200;
  const dx = from === "left" ? -d : from === "right" ? d : 0;
  const dy = from === "bottom" ? d : from === "top" ? -d : 0;
  const fl = float ? Math.sin((f - at) / 24) * 8 : 0;
  return (
    <div style={{ position: "absolute", left: x - w / 2 + dx, top: y - w / 2 + dy + fl, width: w, height: w, rotate: `${rot}deg` }}>
      <div style={{ position: "absolute", inset: "12%", borderRadius: "50%", background: glow, filter: "blur(90px)", opacity: 0.45 + Math.sin(f / 14) * 0.08 }} />
      <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.7))" }} />
    </div>
  );
};
// Price slam (no store: the prices come from the user's own list).
const Price: React.FC<{ x?: number; y: number; value: string; at: number; size?: number; note?: string }> = ({ x = 540, y, value, at, size = 112, note }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 5, at + 10], [1.7, 0.94, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(s), display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{ fontFamily: heavy, fontSize: size, color: GOLD, lineHeight: 1, whiteSpace: "nowrap", textShadow: "0 0 40px rgba(243,207,106,0.45), 0 8px 24px rgba(0,0,0,0.7)" }}>{value}</div>
      {note ? <div style={{ fontFamily: code, fontWeight: 800, fontSize: 32, color: "#C9D6E8", letterSpacing: 2 }}>{note}</div> : null}
      {sfx("impact_1", 0, 0.22)}
    </div>
  );
};
const Tag: React.FC<{ text: string; at: number; x: number; y: number; color?: string; size?: number }> = ({ text, at, x, y, color = CYAN, size = 40 }) => {
  const f = useCurrentFrame();
  const p = k(f, at, 10, back);
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p), fontFamily: code, fontWeight: 800, fontSize: size, color: INK, background: color, padding: "8px 22px", borderRadius: 12, whiteSpace: "nowrap", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
      {text}
    </div>
  );
};
const Kicker: React.FC<{ text: string; color?: string }> = ({ text, color = PINK }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top: 212, left: 60, fontFamily: code, fontWeight: 800, fontSize: 36, color, letterSpacing: 3, opacity: k(f, 0, 8), textShadow: "0 2px 10px #000" }}>
      {text}
    </div>
  );
};

// ---------- 1 · Hook ----------
const Llego: React.FC = () => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [2, 8, 14], [1.8, 0.95, 1], clamp);
  return (
    <AbsoluteFill>
      <City />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(f, [0, 5], [0.6, 0], clamp) }} />
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, textAlign: "center", fontFamily: heavy, lineHeight: 0.92, scale: String(pop), opacity: f < 2 ? 0 : 1, textShadow: "0 10px 40px rgba(0,0,0,0.8)" }}>
        <div style={{ fontSize: 210, color: "#FFFFFF" }}>GTA 6</div>
        <div style={{ fontSize: 118, color: GOLD }}>ya está aquí</div>
      </div>
      <Credit text="imagen de referencia" />
      {sfx("subdrop_1", 0, 0.5, 30)}
    </AbsoluteFill>
  );
};
const Consolas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#05060C" }}>
      <Img src={pic("gta-art.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "42% 50%", scale: String(1.1 + f * 0.002) }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,6,12,0.7) 0%, rgba(5,6,12,0) 35%, rgba(5,6,12,0) 60%, rgba(5,6,12,0.85) 100%)" }} />
      <Title top={260} size={96}>solo en consolas</Title>
      <Tag text="PS5" at={6} x={330} y={1250} color="#FFFFFF" size={56} />
      <Tag text="Xbox Series X|S" at={12} x={690} y={1350} color="#FFFFFF" size={48} />
      <Credit text="Imagen: Rockstar Games" />
    </AbsoluteFill>
  );
};
const SinPc: React.FC = () => {
  const f = useCurrentFrame();
  const S = 3.9;
  const stamp = interpolate(f, [v(5.3, S), v(5.3, S) + 6], [2.6, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <TechBg hue="#2A1238">
      <div style={{ position: "absolute", left: 190, top: 470, width: 700, height: 440, borderRadius: 26, border: "10px solid #C9D6E8", background: "rgba(10,14,28,0.8)", boxShadow: `0 0 60px ${CYAN}33` }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 200, color: "#FFFFFF", opacity: 0.9 }}>PC</div>
      </div>
      <div style={{ position: "absolute", left: 470, top: 910, width: 140, height: 70, background: "#C9D6E8" }} />
      <div style={{ position: "absolute", left: 370, top: 975, width: 340, height: 20, borderRadius: 10, background: "#C9D6E8" }} />
      {f > v(5.3, S) ? (
        <div style={{ position: "absolute", left: 540, top: 690, translate: "-50% -50%", scale: String(stamp), rotate: "-9deg", border: `10px solid ${RED}`, borderRadius: 18, padding: "10px 30px", color: RED, fontFamily: heavy, fontSize: 92, background: "rgba(8,6,14,0.85)", whiteSpace: "nowrap" }}>SIN ANUNCIAR</div>
      ) : null}
      <Title top={260} size={84} at={2}>¿y en computador?</Title>
      <Holo x={880} y={1330} s={0.75} pose="point" dir={-1} at={4} />
      {sfx("impact_1", v(5.3, S) + 5, 0.45)}
    </TechBg>
  );
};
const QuePc: React.FC = () => {
  const S = 7.9;
  return (
    <AbsoluteFill>
      <City dim={0.35} blur={4} z={1.15} />
      <Cut src={pic("case-cut.png")} x={420} y={860} w={900} at={0} glow={PINK} />
      <Cut src={pic("gpu-cut.png")} x={800} y={1150} w={520} at={v(9.4, S)} glow={CYAN} from="right" rot={-6} />
      <Title top={250} size={84} at={v(9.0, S)}>¿qué PC armamos</Title>
      <Title top={345} size={84} at={v(10.6, S)} color={GOLD}>para estar listos?</Title>
      <Credit text="Thermaltake y ASRock (vía tienda)" />
      {sfx("whoosh_1", v(9.4, S), 0.35)}
    </AbsoluteFill>
  );
};
// Frame-time graph: 60 bars, one spike. Used in the hook teaser, curiosity 2 and the gift.
const FrameGraph: React.FC<{ x: number; y: number; w: number; h: number; draw: number; spikes: number[]; spikeAt?: number; flash?: number }> = ({ x, y, w, h, draw, spikes, spikeAt = 0, flash = 0 }) => {
  const n = 60;
  const bw = w / n;
  const scale = h / 110; // 110 ms full height
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderLeft: "3px solid #5B6B80", borderBottom: "3px solid #5B6B80" }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 16.7 * scale, borderTop: `3px dashed ${CYAN}88` }} />
      <div style={{ position: "absolute", right: 6, bottom: 16.7 * scale + 6, fontFamily: code, fontWeight: 800, fontSize: 26, color: CYAN }}>16,7 ms</div>
      {Array.from({ length: n }, (_, i) => {
        if (i / n > draw) return null;
        const spike = spikes.includes(i) && draw >= spikeAt;
        const ms = spike ? 100 : 15 + (random(`fg${i}`) - 0.5) * 1.5;
        return <div key={i} style={{ position: "absolute", left: i * bw + 1, bottom: 0, width: bw - 2, height: ms * scale, background: spike ? RED : "#7CF2B0", boxShadow: spike ? `0 0 ${20 + flash * 40}px ${RED}` : undefined, opacity: spike ? 1 : 0.85 }} />;
      })}
    </div>
  );
};
const Truco: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#14304A">
      <div style={{ filter: "blur(6px)", opacity: 0.7 }}>
        <FrameGraph x={120} y={560} w={840} h={500} draw={interpolate(f, [0, 60], [0, 1], clamp)} spikes={[38]} />
      </div>
      <Title top={260} size={100} at={2}>Al final</Title>
      <Spec top={380} at={v(1.0)} size={50} color={GOLD}>¿tu PC de verdad va fluido?</Spec>
      <Doodle kind="circle" x={480} y={520} w={260} h={330} at={v(2.6)} color={RED} />
      <Holo x={170} y={1350} s={0.7} pose="present" at={6} />
    </TechBg>
  );
};

// ---------- 2 · Curiosity 1: VRAM full → RAM over a narrow road ----------
const Tanque: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [v(1.6), v(3.6)], [0.15, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const full = f >= v(3.6);
  const arrow = k(f, v(5.9), 14);
  return (
    <TechBg hue="#122238">
      <Kicker text="CURIOSIDAD 1" />
      <Title top={260} size={88} at={2}>memoria de video</Title>
      <Cut src={pic("gpu-cut.png")} x={540} y={600} w={560} at={0} glow={CYAN} float={false} />
      <div style={{ position: "absolute", left: 160, top: 860, width: 760, height: 90, borderRadius: 18, border: "4px solid #C9D6E8", overflow: "hidden", background: "rgba(255,255,255,0.06)" }}>
        <div style={{ width: `${fill * 100}%`, height: "100%", background: full ? RED : CYAN, boxShadow: `0 0 30px ${full ? RED : CYAN}` }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: code, fontWeight: 800, fontSize: 44, color: INK }}>{full ? "8 GB · LLENA" : "VRAM 8 GB"}</div>
      </div>
      <Spec top={990} at={v(4.3)} size={46} color="#7CF2B0">el juego no se cierra…</Spec>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: arrow }}>
        <path d="M 540 1060 L 540 1150" stroke={GOLD} strokeWidth={12} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${arrow} 1` }} />
        <path d="M 510 1125 L 540 1160 L 570 1125" fill="none" stroke={GOLD} strokeWidth={12} strokeLinecap="round" opacity={arrow > 0.9 ? 1 : 0} />
      </svg>
      <div style={{ position: "absolute", left: 230, top: 1180, width: 620, height: 200, display: "flex", alignItems: "center", gap: 20, opacity: k(f, v(7.6), 10) }}>
        <Img src={pic("ram-cut.png")} style={{ width: 300, height: 160, objectFit: "contain" }} />
        <div style={{ fontFamily: heavy, fontSize: 64, color: GOLD, lineHeight: 1 }}>RAM del PC</div>
      </div>
      {full ? sfx("glitch_1", v(3.6), 0.35) : null}
    </TechBg>
  );
};
// Two roads: the graphics memory (wide, fast) and the PCIe link to system RAM (one lane, slow).
const Roads: React.FC<{ showWide: number; showNarrow: number; jam?: boolean }> = ({ showWide, showNarrow, jam = false }) => {
  const f = useCurrentFrame();
  const W = 1080;
  const cars = (n: number, speed: number, y0: number, lanes: number, laneH: number, color: string, len: number, seed: string) =>
    Array.from({ length: n }, (_, i) => {
      const lane = i % lanes;
      const xx = ((random(`${seed}${i}`) * (W + 300) + f * speed * (0.85 + random(`${seed}s${i}`) * 0.3)) % (W + 300)) - 200;
      return <div key={i} style={{ position: "absolute", left: xx, top: y0 + lane * laneH + laneH * 0.25, width: len, height: laneH * 0.5, borderRadius: 8, background: color, boxShadow: `0 0 14px ${color}` }} />;
    });
  return (
    <>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, height: 360, opacity: showWide, background: "#121826", borderTop: "4px solid #C9D6E8", borderBottom: "4px solid #C9D6E8", overflow: "hidden" }}>
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, top: (i + 1) * 45, height: 0, borderTop: "3px dashed rgba(201,214,232,0.35)" }} />
        ))}
        {cars(40, 26, 0, 8, 45, CYAN, 70, "w")}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1010, height: 90, opacity: showNarrow, background: "#121826", borderTop: "4px solid #C9D6E8", borderBottom: "4px solid #C9D6E8", overflow: "hidden" }}>
        {cars(4, jam ? 0.6 : 2.2, 0, 1, 90, ORANGE, 150, "n")}
      </div>
    </>
  );
};
const Autopista: React.FC = () => {
  const f = useCurrentFrame();
  const S = 9.4;
  return (
    <TechBg hue="#122238">
      <Kicker text="CURIOSIDAD 1" />
      <Title top={262} size={70} at={2}>un camino más angosto</Title>
      <Roads showWide={k(f, v(15.2, S) - 8, 12)} showNarrow={k(f, v(11.7, S), 12)} />
      <div style={{ position: "absolute", left: 60, top: 860, fontFamily: code, fontWeight: 800, fontSize: 44, color: CYAN, opacity: k(f, v(15.2, S), 8) }}>memoria de video · 288 GB/s</div>
      <div style={{ position: "absolute", left: 60, top: 1130, fontFamily: code, fontWeight: 800, fontSize: 44, color: ORANGE, opacity: k(f, v(12.7, S), 8) }}>hacia la RAM (PCIe 3.0 ×8) · ~8 GB/s</div>
      {sfx("whoosh_1", v(15.2, S), 0.3)}
    </TechBg>
  );
};
const Treinta: React.FC = () => {
  const f = useCurrentFrame();
  const S = 18.2;
  const stut = f > v(21.3, S) && Math.floor(f / 5) % 3 === 0;
  const shake = f > v(21.3, S) ? (random(`sh${Math.floor(f / 2)}`) - 0.5) * 24 : 0;
  return (
    <AbsoluteFill>
      <City dim={0.55} blur={stut ? 0 : 2} x={stut ? 6 : 0} />
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: heavy, fontSize: 340, color: RED, lineHeight: 1, scale: String(interpolate(f, [4, 10, 16], [1.8, 0.95, 1], clamp)), opacity: f < 4 ? 0 : 1, textShadow: "0 0 60px rgba(255,77,94,0.6)" }}>×36</div>
      <Title top={880} size={92} at={v(19.6, S)}>más lento</Title>
      <div style={{ position: "absolute", top: 1100, left: 0, right: 0, textAlign: "center", translate: `${shake}px 0`, fontFamily: heavy, fontSize: 130, color: GOLD, opacity: k(f, v(21.8, S), 6), textShadow: "0 8px 30px #000" }}>TIRONES</div>
      <Spec top={1290} at={v(19.0, S)} size={36} color="#C9D6E8">288 ÷ ~8 GB/s</Spec>
      {sfx("impact_1", 4, 0.4)}
      {sfx("glitch_1", v(21.8, S), 0.4)}
    </AbsoluteFill>
  );
};

// ---------- 3 · Curiosity 2: two PCs at 60 FPS ----------
const Monitor: React.FC<{ x: number; label: string; stutter: boolean; at: number }> = ({ x, label, stutter, at }) => {
  const f = useCurrentFrame();
  const p = k(f, at, 12, back);
  const local = stutter && f > v(4.3) ? f - ((f % 40) < 9 ? (f % 40) : 0) : f;
  return (
    <div style={{ position: "absolute", left: x, top: 560, width: 470, scale: String(p) }}>
      <div style={{ width: 470, height: 300, borderRadius: 18, border: "8px solid #C9D6E8", overflow: "hidden", position: "relative", background: "#000" }}>
        <Img src={pic("city.jpg")} style={{ position: "absolute", height: "100%", width: 900, left: -((local * 3) % 400), objectFit: "cover" }} />
        <div style={{ position: "absolute", right: 10, top: 8, fontFamily: code, fontWeight: 800, fontSize: 34, color: "#7CF2B0", background: "rgba(0,0,0,0.7)", padding: "2px 10px", borderRadius: 6 }}>60 FPS</div>
      </div>
      <div style={{ margin: "0 auto", width: 90, height: 50, background: "#C9D6E8" }} />
      <div style={{ textAlign: "center", fontFamily: heavy, fontSize: 60, color: "#FFFFFF", marginTop: 16 }}>{label}</div>
    </div>
  );
};
const DosPc: React.FC = () => {
  return (
    <TechBg hue="#1D1440">
      <Kicker text="CURIOSIDAD 2" color={CYAN} />
      <Title top={260} size={96} at={v(2.5)}>60 FPS y 60 FPS</Title>
      <Monitor x={40} label="PC A" stutter={false} at={v(1.0)} />
      <Monitor x={570} label="PC B" stutter at={v(1.3)} />
      <Spec top={1120} at={v(4.3)} size={54} color={GOLD}>…y se sienten distinto</Spec>
    </TechBg>
  );
};
const Grafica: React.FC = () => {
  const f = useCurrentFrame();
  const S = 6.3;
  const draw = interpolate(f, [v(6.6, S), v(10.4, S)], [0, 1], clamp);
  const flash = f > v(14.7, S) ? 0.5 + Math.sin(f / 2) * 0.5 : 0;
  return (
    <TechBg hue="#1D1440">
      <Kicker text="CURIOSIDAD 2" color={CYAN} />
      <Title top={250} size={76} at={2}>tiempo de cada cuadro</Title>
      <FrameGraph x={110} y={460} w={860} h={560} draw={draw} spikes={[41]} spikeAt={0.69} flash={flash} />
      <div style={{ position: "absolute", left: 110, top: 1050, fontFamily: code, fontWeight: 800, fontSize: 40, color: "#7CF2B0", opacity: k(f, v(8.5, S), 8) }}>59 cuadros × 15 ms</div>
      <div style={{ position: "absolute", left: 110, top: 1110, fontFamily: code, fontWeight: 800, fontSize: 40, color: RED, opacity: k(f, v(10.8, S), 8) }}>1 cuadro × 100 ms</div>
      <div style={{ position: "absolute", right: 90, top: 1060, fontFamily: heavy, fontSize: 96, color: "#FFFFFF", opacity: k(f, v(12.1, S), 8), textAlign: "right", lineHeight: 1 }}>
        ≈ 60
        <div style={{ fontFamily: code, fontWeight: 800, fontSize: 30, color: "#C9D6E8" }}>FPS en el contador</div>
      </div>
      <Doodle kind="arrow" x={900} y={300} to={[640, 480]} at={v(14.7, S)} color={GOLD} label="el salto" labelPos={[760, 360]} />
      {sfx("click_1", v(10.8, S), 0.5)}
    </TechBg>
  );
};
const UnoPorCiento: React.FC = () => {
  const f = useCurrentFrame();
  const S = 15.7;
  const bar = (label: string, val: string, w: number, color: string, y: number, at: number) => (
    <div style={{ position: "absolute", left: 100, top: y, width: 880, opacity: k(f, at, 8) }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: code, fontWeight: 800, fontSize: 42, color: "#FFFFFF", marginBottom: 12 }}>
        <span>{label}</span>
        <span style={{ color }}>{val}</span>
      </div>
      <div style={{ height: 60, borderRadius: 30, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
        <div style={{ width: `${w * interpolate(f, [at, at + 18], [0, 1], { ...clamp, easing: out })}%`, height: "100%", background: color, boxShadow: `0 0 24px ${color}` }} />
      </div>
    </div>
  );
  return (
    <TechBg hue="#1D1440">
      <Title top={260} size={84} at={2}>las pruebas serias</Title>
      <Spec top={370} at={v(17.3, S)} size={46} color={GOLD}>miran el 1 % más lento</Spec>
      {bar("promedio", "60 FPS", 100, "#7CF2B0", 620, v(16.4, S))}
      {bar("1 % más lento", "~10 FPS", 17, RED, 820, v(18.5, S))}
      <Spec top={1010} at={v(18.9, S)} size={32} color="#C9D6E8">(en este ejemplo: el cuadro de 100 ms)</Spec>
      <Holo x={880} y={1380} s={0.7} pose="point" dir={-1} at={4} />
    </TechBg>
  );
};

// ---------- 4 · Curiosity 3: GTA 5 on two discs ----------
const Disc: React.FC<{ x: number; y: number; label: string; spin: number; dim?: number }> = ({ x, y, label, spin, dim = 0 }) => (
  <div style={{ position: "absolute", left: x - 170, top: y - 170, width: 340 }}>
    <div style={{ width: 340, height: 340, borderRadius: "50%", rotate: `${spin}deg`, background: "conic-gradient(from 0deg, #DDE6F0, #9FB8FF, #F5D0FF, #C9F4FF, #FFF3C4, #DDE6F0)", boxShadow: "0 30px 60px rgba(0,0,0,0.6)", filter: `brightness(${1 - dim * 0.6})`, position: "relative" }}>
      <div style={{ position: "absolute", left: 135, top: 135, width: 70, height: 70, borderRadius: "50%", background: "#0A0F18", border: "10px solid #B8C2CF" }} />
    </div>
    <div style={{ textAlign: "center", marginTop: 20, fontFamily: code, fontWeight: 800, fontSize: 38, color: "#FFFFFF" }}>{label}</div>
  </div>
);
const Discos: React.FC = () => {
  const f = useCurrentFrame();
  const no = f >= v(8.6);
  const x = k(f, v(8.6), 8);
  return (
    <TechBg hue="#173A33">
      <Kicker text="CURIOSIDAD 3" color="#7CF2B0" />
      <Title top={262} size={86} at={v(1.9)}>Xbox 360 · GTA 5</Title>
      <Spec top={370} at={v(5.8)} size={50} color={GOLD}>venía en 2 discos</Spec>
      <div style={{ opacity: k(f, v(5.6), 10) }}>
        <Disc x={290} y={720} label="1 · instalación" spin={f * 6} />
      </div>
      <div style={{ opacity: k(f, v(6.0), 10) }}>
        <Disc x={790} y={720} label="2 · juego" spin={f * 6 + 40} />
      </div>
      {no ? (
        <>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path d="M 640 560 L 940 880 M 940 560 L 640 880" stroke={RED} strokeWidth={26} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${x} 1` }} />
          </svg>
          <div style={{ position: "absolute", left: 540, top: 1180, translate: "-50% -50%", rotate: "-4deg", border: `8px solid ${RED}`, borderRadius: 16, padding: "10px 26px", fontFamily: heavy, fontSize: 64, color: RED, background: "rgba(8,6,14,0.85)", whiteSpace: "nowrap", scale: String(k(f, v(8.8), 8, back)) }}>NO instalar el disco 2</div>
        </>
      ) : null}
      <Credit text="dato: soporte de Rockstar Games" />
      {sfx("impact_1", v(8.6), 0.45)}
    </TechBg>
  );
};
// Two data pipes feed the city; with everything installed only one source works and the city pops in late.
const Tuberias: React.FC = () => {
  const f = useCurrentFrame();
  const S = 9.4;
  const single = f >= v(15.9, S);
  const pop = (i: number) => (single ? interpolate(f, [v(17.0, S) + i * 7, v(17.0, S) + i * 7 + 5], [0, 1], clamp) : 1);
  const flow = (x0: number, on: boolean, seed: string) =>
    Array.from({ length: 6 }, (_, i) => {
      const t = ((f * (on ? 0.03 : 0) + i / 6 + random(seed) * 0.1) % 1);
      return <div key={i} style={{ position: "absolute", left: x0 - 14, top: 760 - t * 260, width: 28, height: 28, borderRadius: 14, background: on ? CYAN : "#3A4250", boxShadow: on ? `0 0 16px ${CYAN}` : undefined }} />;
    });
  return (
    <TechBg hue="#173A33">
      <Title top={240} size={74} at={2}>según Digital Foundry</Title>
      {/* the city that is being drawn, as tiles */}
      <div style={{ position: "absolute", left: 90, top: 360, width: 900, height: 360, borderRadius: 20, overflow: "hidden", border: "4px solid #C9D6E8", background: "#0A0F18" }}>
        {Array.from({ length: 12 }, (_, i) => {
          const c = i % 6;
          const rr = Math.floor(i / 6);
          return (
            <div key={i} style={{ position: "absolute", left: c * 150, top: rr * 180, width: 150, height: 180, overflow: "hidden", opacity: pop(i), filter: single && pop(i) < 1 ? "blur(8px)" : undefined }}>
              <Img src={pic("city.jpg")} style={{ position: "absolute", left: -c * 150, top: -rr * 180, width: 900, height: 360, objectFit: "cover", filter: single && f < v(18.5, S) + i * 4 ? "blur(6px) saturate(0.4)" : undefined }} />
            </div>
          );
        })}
      </div>
      {/* pipes */}
      <div style={{ position: "absolute", left: 300, top: 720, width: 40, height: 300, background: "#1B2433", border: "4px solid #C9D6E8" }} />
      <div style={{ position: "absolute", left: 740, top: 720, width: 40, height: 300, background: "#1B2433", border: "4px solid #C9D6E8" }} />
      {flow(320, true, "a")}
      {flow(760, !single, "b")}
      <div style={{ position: "absolute", left: 170, top: 1040, width: 300, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>disco duro</div>
      <div style={{ position: "absolute", left: 610, top: 1040, width: 300, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: 40, color: single ? "#5B6B80" : "#FFFFFF", textDecoration: single ? "line-through" : undefined }}>disco del juego</div>
      <Spec top={1150} at={v(13.6, S)} size={48} color="#7CF2B0">al mismo tiempo</Spec>
      <Spec top={1230} at={v(17.3, S)} size={52} color={GOLD}>texturas tarde</Spec>
      {sfx("glitch_1", v(15.9, S), 0.3)}
    </TechBg>
  );
};
const Carga: React.FC = () => {
  const f = useCurrentFrame();
  const S = 19.1;
  const n = 8;
  return (
    <AbsoluteFill style={{ background: "#05060C" }}>
      <AbsoluteFill style={{ scale: String(1.05 + f * 0.003) }}>
        {Array.from({ length: n * n }, (_, i) => {
          const c = i % n;
          const rr = Math.floor(i / n);
          const d = Math.hypot(c - 3.5, rr - 3.5);
          const at = 4 + d * 9 + random(`t${i}`) * 10;
          const p = interpolate(f, [at, at + 6], [0, 1], clamp);
          return (
            <div key={i} style={{ position: "absolute", left: `${(c * 100) / n}%`, top: `${(rr * 100) / n}%`, width: `${100 / n}%`, height: `${100 / n}%`, overflow: "hidden", opacity: p }}>
              <Img src={pic("city.jpg")} style={{ position: "absolute", left: `${-c * 100}%`, top: `${-rr * 100}%`, width: `${n * 100}%`, height: `${n * 100}%`, objectFit: "cover" }} />
            </div>
          );
        })}
      </AbsoluteFill>
      <Title top={260} size={80} at={v(20.5, S)}>la ciudad se carga</Title>
      <Title top={350} size={80} at={v(21.7, S)} color={GOLD}>mientras manejas</Title>
      <Credit text="imagen de referencia" />
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const press = interpolate(f, [v(2.0), v(2.2), v(2.5)], [1, 0.9, 1], clamp);
  return (
    <AbsoluteFill>
      <City dim={0.5} blur={12} />
      <CommentBubble text="¿y entonces qué PC?" user="tú" y={560} at={2} color={PINK} />
      <div style={{ position: "absolute", left: 540, top: 920, translate: "-50% -50%", scale: String(k(f, v(1.6), 10, back) * press), background: "#FE2C55", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 64, padding: "22px 70px", borderRadius: 20, boxShadow: "0 20px 50px rgba(254,44,85,0.45)" }}>
        Seguir
      </div>
      <Spec top={1120} at={v(3.2)} size={56} color={GOLD}>ahora: la máquina</Spec>
      {sfx("notify_1", v(2.0), 0.45)}
    </AbsoluteFill>
  );
};

// ---------- 5 · The parts ----------
const CpuCaja: React.FC = () => (
  <TechBg hue="#3A2414">
    <PhotoCard src={pic("cpu-box.png")} x={540} y={820} w={600} h={720} at={0} from="bottom" />
    <Title top={250} size={70} at={2} color={ORANGE}>el procesador</Title>
    <Title top={330} size={110} at={v(1.2)}>Ryzen 5 5500</Title>
    <Credit text="PcComponentes (tienda)" />
  </TechBg>
);
const CpuNucleos: React.FC = () => {
  const f = useCurrentFrame();
  const S = 3.3;
  return (
    <TechBg hue="#3A2414">
      <div style={{ position: "absolute", left: 240, top: 400, width: 600, height: 400, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {Array.from({ length: 6 }, (_, i) => {
          const on = k(f, 2 + i * 3, 6);
          const thread = f > v(4.6, S) + i * 2;
          return (
            <div key={i} style={{ borderRadius: 18, border: `5px solid ${ORANGE}`, background: `rgba(255,122,26,${0.15 + on * 0.35})`, boxShadow: on ? `0 0 30px ${ORANGE}88` : undefined, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, opacity: on }}>
              <div style={{ width: 26, height: 90, borderRadius: 8, background: "#FFFFFF" }} />
              <div style={{ width: 26, height: 90, borderRadius: 8, background: thread ? "#FFFFFF" : "rgba(255,255,255,0.15)" }} />
            </div>
          );
        })}
      </div>
      <Spec top={860} at={2} size={64} color="#FFFFFF">6 núcleos</Spec>
      <Spec top={950} at={v(4.6, S)} size={64} color={ORANGE}>12 hilos</Spec>
      <Tag text="+ disipador en la caja" at={v(5.7, S)} x={540} y={1110} color={GOLD} size={42} />
      <Price x={540} y={1290} value="$440.000" at={v(6.6, S)} size={100} />
      {sfx("pop_2", v(5.7, S), 0.4)}
    </TechBg>
  );
};
const GpuCaja: React.FC = () => (
  <TechBg hue="#3A1420">
    <PhotoCard src={pic("gpu-box.png")} x={540} y={820} w={900} h={720} at={0} from="right" />
    <Title top={240} size={70} at={2} color={RED}>la tarjeta de video</Title>
    <Title top={320} size={104} at={v(1.6)}>ASRock RX 7600</Title>
    <Credit text="compumaxchile (tienda)" />
  </TechBg>
);
const GpuHero: React.FC = () => {
  const S = 5.0;
  return (
    <AbsoluteFill>
      <City dim={0.6} blur={8} z={1.2} />
      <Cut src={pic("gpu-cut.png")} x={540} y={720} w={860} at={0} glow={RED} float />
      <Title top={240} size={86} at={2}>Challenger · 8 GB</Title>
      <Price x={540} y={1160} value="$1.580.000" at={v(6.7, S)} size={124} />
      <Tag text="la pieza más cara" at={v(7.5, S)} x={540} y={1300} color={GOLD} size={44} />
      <Credit text="compumaxchile (tienda)" />
    </AbsoluteFill>
  );
};
const BoardFoto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#122238">
      <div style={{ position: "absolute", left: 140, top: 420, width: 800, height: 880, scale: String(0.94 + k(f, 0, 16) * 0.06 + f * 0.0006), opacity: k(f, 0, 10) }}>
        <Img src={pic("board.png")} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.7))" }} />
      </div>
      <Title top={240} size={100} at={v(0.9)}>Gigabyte</Title>
      <Spec top={350} at={v(1.6)} size={60} color="#FFFFFF">A520M K V2</Spec>
      <Price x={540} y={1300} value="$240.000" at={v(2.6)} size={104} />
      <Credit text="Gigabyte" />
    </TechBg>
  );
};
// 3D: the camera circles over the real board photo; a label marks the socket.
const SOCKET = onBoard(0.57, 0.35);
const Bios3D: React.FC = () => {
  const f = useCurrentFrame();
  const S = 3.8;
  const ang = -0.5 + f * 0.008;
  const cam: V3 = [SOCKET[0] + Math.sin(ang) * 1.9, SOCKET[1] - 1.5, 1.7 + Math.cos(ang) * 0.4];
  return (
    <AbsoluteFill>
      <Studio cam={cam} look={[SOCKET[0], SOCKET[1] - 0.2, 0]} fov={42} hue="#122238">
        <BoardPhoto />
        {f > v(4.5, S) ? <Label3D text="Ryzen 5 5500 ✓" position={[SOCKET[0], SOCKET[1] + 0.35, 0.35]} scale={0.11} bg={CYAN} color={INK} /> : null}
      </Studio>
      <Title top={240} size={92} at={v(5.6, S)}>desde la BIOS F1</Title>
      <Spec top={1260} at={v(6.1, S)} size={44} color={GOLD}>lo reconoce desde la primera</Spec>
      {sfx("click_1", v(4.5, S), 0.4)}
    </AbsoluteFill>
  );
};
const RamFoto: React.FC = () => {
  const S = 7.2;
  return (
    <TechBg hue="#0F3324">
      <Cut src={pic("ram-cut.png")} x={540} y={720} w={900} at={0} glow="#7CF2B0" from="left" rot={-4} />
      <Title top={250} size={150} at={2} color="#7CF2B0">16 GB</Title>
      <Spec top={410} at={v(8.9, S)} size={52} color="#FFFFFF">Crucial DDR4</Spec>
      <Spec top={1010} at={v(9.7, S)} size={56}>3200 MHz · 1 módulo</Spec>
      <Price x={540} y={1210} value="$370.000" at={v(10.1, S)} size={100} />
      <Credit text="comx (tienda)" />
    </TechBg>
  );
};
const SsdFoto: React.FC = () => {
  const S = 11.0;
  return (
    <TechBg hue="#10264A">
      <Cut src={pic("ssd-cut.png")} x={540} y={760} w={900} at={0} glow={CYAN} from="right" rot={3} />
      <Title top={250} size={110} at={v(11.8, S)}>Patriot P300</Title>
      <Spec top={380} at={v(13.3, S)} size={54} color="#FFFFFF">512 GB · M.2 NVMe</Spec>
      <Price x={540} y={1210} value="$350.000" at={v(14.7, S)} size={100} />
      <Credit text="memoryzone (tienda)" />
    </TechBg>
  );
};
const SsdVelocidad: React.FC = () => {
  const f = useCurrentFrame();
  const S = 15.5;
  const n = Math.round(interpolate(f, [v(16.8, S), v(18.6, S)], [0, 1700], { ...clamp, easing: out }));
  return (
    <TechBg hue="#10264A">
      <Title top={260} size={84} at={2}>lee hasta</Title>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, textAlign: "center", fontFamily: heavy, fontSize: 250, color: CYAN, lineHeight: 1, textShadow: `0 0 50px ${CYAN}66` }}>{n.toLocaleString("es-CO")}</div>
      <Spec top={800} at={4} size={64} color="#FFFFFF">MB por segundo</Spec>
      <div style={{ position: "absolute", left: 120, top: 960, width: 840, height: 40, borderRadius: 20, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
        <div style={{ width: `${(n / 1700) * 100}%`, height: "100%", background: CYAN, boxShadow: `0 0 24px ${CYAN}` }} />
      </div>
      {sfx("riser_1", v(16.8, S) - 10, 0.25, 50)}
    </TechBg>
  );
};
const Ventiladores: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 60], [1.5, 1], { ...clamp, easing: out });
  return (
    <AbsoluteFill>
      <City dim={0.6} blur={10} />
      <AbsoluteFill style={{ scale: String(z), transformOrigin: "50% 45%" }}>
        <Cut src={pic("case-fans-cut.png")} x={540} y={820} w={980} at={0} glow={PINK} float={false} />
      </AbsoluteFill>
      <Title top={240} size={82} at={v(0.5)}>Thermaltake</Title>
      <Title top={330} size={110} at={v(1.2)} color={GOLD}>Versa H16</Title>
      <Credit text="Thermaltake" />
    </AbsoluteFill>
  );
};
const Psu: React.FC = () => {
  const S = 2.8;
  return (
    <TechBg hue="#2A2410">
      <Cut src={pic("psu-cut.png")} x={540} y={760} w={820} at={0} glow={GOLD} from="bottom" />
      <Title top={250} size={150} at={v(3.5, S)} color={GOLD}>650 W</Title>
      <Spec top={1140} at={v(5.1, S)} size={60} color="#FFFFFF">80 Plus Bronze</Spec>
      <Credit text="Thermaltake" />
    </TechBg>
  );
};
const TresFans: React.FC = () => {
  const f = useCurrentFrame();
  const S = 6.6;
  return (
    <AbsoluteFill>
      <City dim={0.45} blur={5} z={1.1} />
      <Cut src={pic("case-cut.png")} x={540} y={800} w={940} at={0} glow={PINK} float={false} />
      {[
        [228, 652],
        [652, 588],
        [652, 830],
      ].map(([x, y], i) => (
        <div key={i} style={{ position: "absolute", left: x - 85, top: y - 85, width: 170, height: 170, borderRadius: "50%", border: `8px solid ${GOLD}`, opacity: k(f, v(6.8, S) + i * 5, 6), scale: String(k(f, v(6.8, S) + i * 5, 8, back)), boxShadow: `0 0 24px ${GOLD}` }} />
      ))}
      <Tag text="3 ventiladores incluidos" at={v(7.1, S)} x={540} y={1250} color={GOLD} size={44} />
      <Price x={540} y={1380} value="$450.000" at={v(7.9, S)} size={86} note="GABINETE + FUENTE" />
      <Credit text="Thermaltake" />
    </AbsoluteFill>
  );
};

// ---------- 6 · Honest detail: PCIe 3.0 ×8 ----------
const Carriles: React.FC = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [4, 26], [0, 1], { ...clamp, easing: out });
  const half = k(f, v(7.8), 14);
  return (
    <TechBg hue="#2A1238">
      <Kicker text="DETALLE HONESTO" color={GOLD} />
      <Title top={260} size={86} at={v(1.8)}>usa 8 carriles</Title>
      <div style={{ position: "absolute", left: 230, top: 330 + slide * 140, width: 620, height: 620, opacity: 1 - half * 0.6 }}>
        <Img src={pic("gpu-cut.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      {/* the x16 slot: 16 lanes, the card lights 8 */}
      <div style={{ position: "absolute", left: 90, top: 1000, width: 900, height: 80, borderRadius: 10, background: "#1B2433", border: "4px solid #C9D6E8", display: "flex", gap: 8, padding: 10, boxSizing: "border-box" }}>
        {Array.from({ length: 16 }, (_, i) => {
          const on = i < 8 && f > v(2.8) + i * 2;
          return <div key={i} style={{ flex: 1, borderRadius: 4, background: on ? CYAN : "#2D3748", boxShadow: on ? `0 0 14px ${CYAN}` : undefined }} />;
        })}
      </div>
      <Tag text="PCIe 3.0" at={v(5.4)} x={540} y={1150} color="#FFFFFF" size={46} />
      <div style={{ position: "absolute", left: 120, top: 1220, width: 840, opacity: half }}>
        <div style={{ fontFamily: code, fontWeight: 800, fontSize: 36, color: "#C9D6E8" }}>PCIe 4.0 ×8 ≈ 15,8 GB/s</div>
        <div style={{ height: 22, borderRadius: 11, background: "rgba(201,214,232,0.4)", marginTop: 6 }} />
        <div style={{ fontFamily: code, fontWeight: 800, fontSize: 36, color: GOLD, marginTop: 14 }}>PCIe 3.0 ×8 ≈ 7,9 GB/s · la mitad</div>
        <div style={{ height: 22, width: `${100 - half * 50}%`, borderRadius: 11, background: GOLD, marginTop: 6, boxShadow: `0 0 18px ${GOLD}` }} />
      </div>
      {sfx("click_1", 26, 0.5)}
    </TechBg>
  );
};
const SeNota: React.FC = () => {
  const f = useCurrentFrame();
  const S = 9.2;
  return (
    <TechBg hue="#122238">
      <Kicker text="← CURIOSIDAD 1" />
      <Title top={262} size={70} at={2}>cuando la VRAM se llena</Title>
      <Roads showWide={0.35} showNarrow={1} jam={f > v(11.5, S)} />
      <Spec top={1180} at={v(11.5, S)} size={62} color={GOLD}>se nota más</Spec>
    </TechBg>
  );
};

// ---------- 7 · Budget ----------
const ROWS: [string, string, string][] = [
  ["Procesador", "AMD Ryzen 5 5500", "$440.000"],
  ["Board", "Gigabyte A520M K V2", "$240.000"],
  ["Tarjeta de video", "ASRock RX 7600 8 GB", "$1.580.000"],
  ["RAM", "Crucial DDR4 16 GB 3200", "$370.000"],
  ["SSD", "Patriot P300 NVMe 512 GB", "$350.000"],
  ["Gabinete + fuente", "Thermaltake Versa H16 + 650 W", "$450.000"],
];
const Recibo: React.FC<{ print: number; sub: number; iva: number }> = ({ print, sub, iva }) => (
  <div style={{ width: 860, background: "#F7F9FC", borderRadius: 26, padding: "30px 36px 26px", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", fontFamily: sans, color: INK }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
      <TanoMark size={60} />
      <div style={{ fontFamily: heavy, fontSize: 48, lineHeight: 1 }}>PC Ryzen 5 + RX 7600</div>
    </div>
    {ROWS.map((row, i) => (
      <div key={row[0]} style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", padding: "9px 0", borderTop: "2px dashed #C9D3E0", opacity: print * ROWS.length > i ? 1 : 0 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 31 }}>{row[1]}</div>
          <div style={{ fontWeight: 600, fontSize: 22, color: "#5B6B80" }}>{row[0]}</div>
        </div>
        <div style={{ fontFamily: code, fontWeight: 800, fontSize: 34 }}>{row[2]}</div>
      </div>
    ))}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: `4px solid ${INK}`, paddingTop: 12, marginTop: 4, opacity: sub }}>
      <div style={{ fontFamily: heavy, fontSize: 44 }}>SUBTOTAL</div>
      <div style={{ fontFamily: code, fontWeight: 800, fontSize: 50 }}>$3.430.000</div>
    </div>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", paddingTop: 6, opacity: iva }}>
      <div style={{ fontFamily: heavy, fontSize: 44 }}>CON IVA (19 %)</div>
      <div style={{ fontFamily: code, fontWeight: 800, fontSize: 54, color: "#C0392B" }}>$4.081.700</div>
    </div>
  </div>
);
const Cuenta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#14304A">
      <div style={{ position: "absolute", left: 110, top: 250, translate: `0 ${(1 - k(f, 0, 14)) * 300}px` }}>
        <Recibo print={interpolate(f, [0, v(0.8)], [0.2, 1], clamp)} sub={k(f, v(0.8), 6)} iva={k(f, v(4.1), 6)} />
      </div>
      {Array.from({ length: 6 }, (_, i) => (
        <Sequence key={i} from={i * 4} durationInFrames={8} layout="none">
          <Audio src={staticFile("sfx/typing_1.wav")} volume={0.22} />
        </Sequence>
      ))}
    </TechBg>
  );
};
const Sello: React.FC = () => {
  const f = useCurrentFrame();
  const S = 7.2;
  const at = v(11.2, S);
  const stamp = interpolate(f, [at, at + 6], [2.6, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <TechBg hue="#14304A">
      <div style={{ position: "absolute", left: 110, top: 380, filter: "blur(3px) brightness(0.55)" }}>
        <Recibo print={1} sub={1} iva={1} />
      </div>
      <Title top={240} size={100} at={2}>¿correrá GTA 6?</Title>
      <Spec top={1260} at={v(8.7, S)} size={52} color="#FFFFFF">nadie lo sabe aún</Spec>
      {f > at ? (
        <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", scale: String(stamp), rotate: "-8deg", border: `10px solid ${RED}`, borderRadius: 18, padding: "16px 34px", color: RED, fontFamily: heavy, fontSize: 70, lineHeight: 1.05, textAlign: "center", background: "rgba(255,255,255,0.94)" }}>
          REQUISITOS DE PC:
          <br />
          SIN PUBLICAR
        </div>
      ) : null}
      {sfx("impact_1", at + 5, 0.5)}
    </TechBg>
  );
};

// ---------- Gift: the frame-time overlay in AMD Software (generic steps, not a copy of its screen) ----------
const Regalo: React.FC = () => {
  const f = useCurrentFrame();
  const steps: [string, number][] = [
    ["AMD Software", v(2.0)],
    ["Rendimiento", v(4.0)],
    ["Métricas", v(5.0)],
    ["Panel en pantalla: tiempo de cuadro", v(6.7)],
  ];
  const shutter = interpolate(f, [v(12.4), v(12.4) + 3, v(12.4) + 10], [0, 0.85, 0], clamp);
  return (
    <TechBg hue="#14304A">
      <Title top={230} size={96} at={2} color={GOLD}>El truco</Title>
      <div style={{ position: "absolute", left: 90, top: 360, width: 900 }}>
        {steps.map(([t, at], i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 22, marginBottom: 18, opacity: k(f, at, 8), translate: `${(1 - k(f, at, 10)) * -60}px 0` }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: i === 3 ? GOLD : CYAN, color: INK, fontFamily: heavy, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: i === 3 ? 42 : 50, color: "#FFFFFF", lineHeight: 1.1 }}>{t}</div>
          </div>
        ))}
      </div>
      <div style={{ opacity: k(f, v(8.0), 10) }}>
        <FrameGraph x={120} y={820} w={840} h={380} draw={interpolate(f, [v(8.0), v(9.4)], [0, 1], clamp)} spikes={[22, 47]} />
      </div>
      <Doodle kind="circle" x={300} y={780} w={180} h={300} at={v(9.8)} color={RED} />
      <Doodle kind="circle" x={710} y={780} w={180} h={300} at={v(10.2)} color={RED} label="tirones" labelPos={[700, 1230]} />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: shutter }} />
      {sfx("click_1", v(12.4), 0.6)}
    </TechBg>
  );
};

// ---------- Sale ----------
const MasCaro: React.FC = () => {
  const f = useCurrentFrame();
  const card = (x: number, title: string, mods: string[], used: number, at: number, good: boolean) => (
    <div style={{ position: "absolute", left: x, top: 470, width: 440, opacity: k(f, at, 10), scale: String(0.9 + k(f, at, 12, back) * 0.1) }}>
      <div style={{ fontFamily: heavy, fontSize: 46, color: good ? "#7CF2B0" : "#FF8A8A", textAlign: "center", marginBottom: 16, lineHeight: 1.05 }}>{title}</div>
      <div style={{ borderRadius: 22, background: "#0E1526", border: `3px solid ${good ? "#7CF2B0" : "#5B6B80"}`, padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, boxShadow: good ? "0 0 40px rgba(124,242,176,0.3)" : undefined }}>
        {mods.map((m, i) => (
          <div key={m} style={{ height: 80, borderRadius: 12, background: i < used ? (good ? "#173A33" : "#1E3A5F") : "#1A1F2B", color: i < used ? "#FFFFFF" : "#4A5568", fontFamily: sans, fontWeight: 800, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center", textDecoration: i < used ? undefined : "line-through" }}>{m}</div>
        ))}
      </div>
    </div>
  );
  return (
    <TechBg hue="#1D1440">
      <Title top={240} size={84} at={2}>en tu negocio, igual</Title>
      {card(60, "el más caro", ["Ventas", "Nómina", "Flotas", "Hoteles", "Aduanas", "Bolsa", "Clínicas", "Minería"], 1, v(3.4), false)}
      {card(580, "el hecho para ti", ["Pedidos", "Caja", "Clientes", "Domicilios"], 4, v(4.8), true)}
      <Spec top={1180} at={v(5.6)} size={46} color={GOLD}>lo que haces, nada de más</Spec>
    </TechBg>
  );
};
const ALaMedida: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#1D1440">
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", scale: String(k(f, 0, 14, back)) }}>
        <TanoMark size={240} />
      </div>
      <Title top={880} size={120} at={6}>TanoSoft</Title>
      <Spec top={1030} at={v(1.6)} size={58} color={GOLD}>software a tu medida</Spec>
    </TechBg>
  );
};

// ---------- Close (the user's own words) + next video ----------
const Inteligencia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <City dim={0.3} />
      <Cut src={pic("case-cut.png")} x={540} y={900} w={820} at={0} glow={PINK} float />
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center", fontFamily: heavy, fontSize: 80, color: "#FFFFFF", opacity: k(f, v(2.5), 8), textShadow: "0 6px 30px #000" }}>
        <span style={{ position: "relative" }}>
          lo más caro
          <span style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 12, background: RED, scale: `${k(f, v(3.6), 8)} 1`, transformOrigin: "left", rotate: "-4deg" }} />
        </span>
      </div>
      <Title top={350} size={100} at={v(4.5)} color={GOLD}>elegir con inteligencia</Title>
      <Credit text="Thermaltake · imagen de referencia" />
    </AbsoluteFill>
  );
};
const TuMaquina: React.FC = () => {
  const S = 6.4;
  return (
    <AbsoluteFill>
      <City dim={0.55} blur={10} />
      <Title top={260} size={96} at={2}>¿tú qué le</Title>
      <Title top={370} size={96} at={8} color={GOLD}>pondrías?</Title>
      <CommentBubble text="Yo le pondría…" user="tú" y={800} at={v(9.3, S)} color={PINK} width={720} />
    </AbsoluteFill>
  );
};
const Bucles: React.FC = () => {
  const f = useCurrentFrame();
  const S = 11.0;
  const lines = ["for (let i = 1; i <= 1000; i++) {", "  saludar(i);", "}"];
  const typed = Math.floor(Math.max(0, f - v(13.4, S)) * 1.6);
  let left = typed;
  const n = Math.round(interpolate(f, [v(15.7, S), v(17.6, S)], [1, 1000], { ...clamp, easing: Easing.in(Easing.quad) }));
  return (
    <TechBg hue="#101A10">
      <Title top={240} size={64} at={0} color="#C9D6E8">en el próximo video</Title>
      <Title top={330} size={120} at={v(13.4, S)} color="#7CF2B0">los bucles</Title>
      <div style={{ position: "absolute", left: 90, top: 520, width: 900, borderRadius: 22, background: "#050805", border: "3px solid #3BFF7A55", padding: "30px 34px", fontFamily: code, fontWeight: 800, fontSize: 40, color: "#5BFF8E", lineHeight: 1.5 }}>
        {lines.map((l, i) => {
          const s = l.slice(0, Math.max(0, left));
          left -= l.length;
          return <div key={i} style={{ whiteSpace: "pre" }}>{s || " "}</div>;
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", fontFamily: heavy, fontSize: 200, color: "#FFFFFF", opacity: k(f, v(15.7, S), 6), lineHeight: 1 }}>
        {n}
        <span style={{ fontSize: 60, color: "#C9D6E8" }}> veces</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1080, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: 52, color: "#FF8A8A", opacity: k(f, v(18.4, S), 8) }}>
        <span style={{ textDecoration: "line-through" }}>1.000 líneas</span> → 3 líneas
      </div>
      {sfx("typing_1", v(13.4, S), 0.35)}
      {sfx("riser_2", v(15.7, S) - 6, 0.3, 50)}
    </TechBg>
  );
};
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <City dim={0.65} blur={6} />
      <div style={{ position: "absolute", top: 480, left: 0, right: 0, display: "flex", justifyContent: "center", scale: String(k(f, 0, 14, back)), rotate: `${Math.sin(f / 30) * 4}deg` }}>
        <TanoMark size={260} />
      </div>
      <Title top={820} size={130} at={6}>TanoSoft</Title>
      <Spec top={970} at={12} size={52} color={GOLD}>software a tu medida</Spec>
      <div style={{ position: "absolute", left: 540, top: 1160, translate: "-50% -50%", scale: String(k(f, 18, 10, back)), background: "#FE2C55", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 56, padding: "18px 60px", borderRadius: 20 }}>Seguir</div>
    </AbsoluteFill>
  );
};

// Last step: weights in frames, because the end hold (90 frames) stretches it.
const LAST = Math.ceil((23.12 / 1.2) * 30) + 6 + 90;
const Serie = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-gta6",
  rate: 1.2,
  listOf: 6,
  giftStep: 11,
  music: "music/tech.mp3",
  cycle: ["flash", "whip", "slide", "push", "cut", "zoom", "wipe", "whip", "iris", "flash", "push", "cut"],
  steps: [
    { name: "Gancho", shots: [{ C: Llego, w: 2.0 }, { C: Consolas, w: 1.9 }, { C: SinPc, w: 4.0 }, { C: QuePc, w: 4.5 }, { C: Truco, w: 4.4 }] },
    { name: "Curiosidad 1", shots: [{ C: Tanque, w: 9.4 }, { C: Autopista, w: 8.8 }, { C: Treinta, w: 5.24 }] },
    { name: "Curiosidad 2", shots: [{ C: DosPc, w: 6.3 }, { C: Grafica, w: 9.4 }, { C: UnoPorCiento, w: 4.46 }] },
    { name: "Curiosidad 3", shots: [{ C: Discos, w: 9.4 }, { C: Tuberias, w: 9.7 }, { C: Carga, w: 3.78 }] },
    { name: "Seguir", shots: [{ C: Seguir, w: 1 }] },
    { name: "Procesador", shots: [{ C: CpuCaja, w: 3.3 }, { C: CpuNucleos, w: 4.46 }] },
    { name: "Tarjeta", shots: [{ C: GpuCaja, w: 5.0 }, { C: GpuHero, w: 4.84 }] },
    { name: "Board, RAM y SSD", shots: [{ C: BoardFoto, w: 3.8 }, { C: Bios3D, w: 3.4 }, { C: RamFoto, w: 3.8 }, { C: SsdFoto, w: 4.5 }, { C: SsdVelocidad, w: 3.78 }] },
    { name: "Gabinete", shots: [{ C: Ventiladores, w: 2.8 }, { C: Psu, w: 3.8 }, { C: TresFans, w: 2.2 }] },
    { name: "Detalle", shots: [{ C: Carriles, w: 9.2 }, { C: SeNota, w: 5.36 }] },
    { name: "Presupuesto", shots: [{ C: Cuenta, w: 7.2 }, { C: Sello, w: 6.08 }] },
    { name: "Regalo", hold: 90, shots: [{ C: Regalo, w: 1 }] },
    { name: "Venta", shots: [{ C: MasCaro, w: 6.6 }, { C: ALaMedida, w: 2.68 }] },
    {
      name: "Próximo video",
      shots: [
        { C: Inteligencia, w: 2 + 6.4 * 25 },
        { C: TuMaquina, w: (11.0 - 6.4) * 25 },
        { C: Bucles, w: (20.4 - 11.0) * 25 },
        { C: Outro, w: LAST - (2 + 20.4 * 25) },
      ],
    },
  ],
});

const Video: React.FC = () => (
  <AbsoluteFill>
    <Serie.Component />
    <Watermark />
  </AbsoluteFill>
);
export const TanoGta6 = { Component: Video, total: Serie.total };

// ---------- Thumbnail (also frame 0): the night city + the real Versa H16 lit ----------
export const MiniGta6: React.FC = () => (
  <AbsoluteFill>
    <City />
    <div style={{ position: "absolute", left: 540 - 470, top: 640, width: 940, height: 940 }}>
      <div style={{ position: "absolute", inset: "14%", borderRadius: "50%", background: PINK, filter: "blur(110px)", opacity: 0.5 }} />
      <Img src={pic("case-cut.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.8))" }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 220, textAlign: "center", fontFamily: heavy, lineHeight: 0.92, textShadow: "0 10px 40px rgba(0,0,0,0.9)" }}>
      <div style={{ fontSize: 140, color: "#FFFFFF" }}>¿QUÉ PC PARA</div>
      <div style={{ fontSize: 250, color: GOLD }}>GTA 6?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1560, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: heavy, fontSize: 70, color: "#FFFFFF", textShadow: "0 4px 20px #000" }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: GOLD, textShadow: "0 4px 20px #000" }}>Software a tu medida</div>
      </div>
    </div>
    <Credit text="Thermaltake · imagen de referencia" />
    <Watermark />
  </AbsoluteFill>
);
