// TanoSoft · TANIX runs in and tells a curiosity (30 s, 2026-12-10). TANIX is the rig in tanixRig.tsx,
// drawn again every frame; his mouth opens with the loudness of the voice (src/boca-*.json, made by
// scripts/boca.py from the joined voice track). Curiosity: the 1947 moth in the Harvard Mark II log.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as butterfly from "pixelfx/fx/critters/butterfly";
import * as confetti from "pixelfx/fx/ui/confetti";
import { CommentBubble } from "../../efectos/efectos";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-tanix-habla.json";
import { clamp, TanoMark } from "../gitgithub";

const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const WINE = "#7B1E33";
const PINK = "#FF5C9A";
const INK = "#07060A";
const YEL = "#FFC72C";
const FPS = 30;
const S = boca.starts.map((s) => Math.round(s * FPS)); // first frame of each voice scene
const END_HOLD = 45;
export const TANIX_HABLA_TOTAL = Math.ceil(boca.seconds * FPS) + END_HOLD;
const openAt = (f: number) => boca.open[f] ?? 0;
const HOY = Math.round((boca.words.find((w) => w.w.startsWith("Hoy"))?.start ?? 0) * FPS);

// Poses of the user's new sheet (public/tanix/v2, transparent PNGs). The pose changes on cue words;
// each change pops in with a little squash, and while he talks he bobs with the loudness of the voice.
const CUES: [string, number][] = [
  ["¡Espérenme", 19], ["Vengo", 19], ["esto", 15],
  ["¿Sabías", 11], ["falló", 9], ["Estaba", 6],
  ["Los", 6], ["así", 13], ["el", 7], ["Hoy", 12],
  ["Soy", 17], ["¿Cuál", 2], ["Cuéntamelo", 4],
];
const POSE_AT: { from: number; pose: number }[] = (() => {
  const out: { from: number; pose: number }[] = [];
  let wi = 0;
  for (const [cue, pose] of CUES) {
    while (wi < boca.words.length && !boca.words[wi].w.startsWith(cue)) wi++;
    if (wi >= boca.words.length) break;
    out.push({ from: Math.max(0, Math.round(boca.words[wi].start * FPS) - 3), pose });
    wi++;
  }
  out[0].from = 0;
  return out;
})();
const END_POSE = 21;
const poseFor = (f: number) => {
  if (f >= TANIX_HABLA_TOTAL - END_HOLD) return { pose: END_POSE, since: TANIX_HABLA_TOTAL - END_HOLD };
  let cur = POSE_AT[0];
  for (const p of POSE_AT) if (f >= p.from) cur = p;
  return { pose: cur.pose, since: cur.from };
};

const Pose: React.FC<{ f: number; x: number; y: number; s?: number; run?: boolean }> = ({ f, x, y, s = 3, run = false }) => {
  const { pose, since } = poseFor(f);
  const t = f - since;
  const pop = Math.exp(-t / 5) * Math.cos(t * 0.8); // 1 → 0, wobbling
  const sx = 1 - 0.1 * pop;
  const sy = 1 + 0.1 * pop;
  const o = openAt(f);
  const bob = run ? -Math.abs(Math.sin(f / 3)) * 28 : -o * 16 + Math.sin(f / 14) * 3;
  const tilt = run ? Math.sin(f / 3) * 3 : Math.sin(f / 11) * 1.5 + o * 1.5;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: "absolute", left: -55 * s, top: -8 * s, width: 110 * s, height: 14 * s, borderRadius: "50%", background: "rgba(0,0,0,0.35)", scale: String(1 + bob / 200) }} />
      <Img
        src={staticFile(`tanix/v2/pose-${String(pose).padStart(2, "0")}.png`)}
        style={{ position: "absolute", bottom: -bob, left: 0, translate: "-50% 0", scale: `${s * sx} ${s * sy}`, transformOrigin: "50% 100%", rotate: `${tilt}deg`, imageRendering: "pixelated" }}
      />
    </div>
  );
};

// Pixel road running towards the camera: stripes come down and grow, buildings slide outwards.
const Camino: React.FC<{ f: number; speed?: number }> = ({ f, speed = 1 }) => {
  const stripes = Array.from({ length: 9 }, (_, i) => {
    const t = ((i / 9 + (f * speed) / 60) % 1 + 1) % 1; // 0 far, 1 near
    const y = 900 + Math.pow(t, 2.2) * 1020;
    const w = 20 + t * 140;
    const h = 8 + t * 60;
    return { y, w, h };
  });
  const blocks = Array.from({ length: 6 }, (_, i) => {
    const t = ((i / 6 + (f * speed) / 90) % 1 + 1) % 1;
    return { t, h: 160 + ((i * 97) % 200) };
  });
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #14061E 0%, #3A0C18 45%, ${WINE} 47%)`, overflow: "hidden" }}>
      {Array.from({ length: 30 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: (i * 211) % 1080, top: (i * 97) % 760, width: 8, height: 8, background: i % 4 ? "#FFFFFF" : PINK, opacity: Math.floor(f / 8 + i) % 5 ? 0.7 : 0.2 }} />
      ))}
      {blocks.map((b, i) =>
        [-1, 1].map((side) => {
          const x = 540 + side * (60 + Math.pow(b.t, 2) * 700);
          const sc = 0.3 + b.t * 1.6;
          return (
            <div key={`${i}${side}`} style={{ position: "absolute", left: x - (side < 0 ? 120 * sc : 0), top: 900 - b.h * sc, width: 120 * sc, height: b.h * sc, background: i % 2 ? "#2A0A18" : "#3D1024", border: `${Math.max(2, 5 * sc)}px solid ${INK}` }}>
              {Array.from({ length: 4 }, (_, k) => (
                <div key={k} style={{ position: "absolute", left: `${20 + (k % 2) * 40}%`, top: `${15 + Math.floor(k / 2) * 30}%`, width: "22%", height: "14%", background: (i + k) % 3 ? PINK : YEL, opacity: 0.7 }} />
              ))}
            </div>
          );
        }),
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, bottom: 0, background: "#2A0A14", clipPath: "polygon(46% 0, 54% 0, 100% 100%, 0 100%)" }} />
      {stripes.map((s, i) => (
        <div key={i} style={{ position: "absolute", left: 540 - s.w / 2, top: s.y, width: s.w, height: s.h, background: YEL }} />
      ))}
    </AbsoluteFill>
  );
};

// 1947: a room-sized computer of relays with blinking lamps.
const Sala1947: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #1E1A14 0%, #0E0B08 100%)" }}>
    {Array.from({ length: 3 }, (_, p) => (
      <div key={p} style={{ position: "absolute", left: 40 + p * 340, top: 330, width: 320, height: 960, background: "#3B3A34", border: `8px solid ${INK}`, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, padding: 18 }}>
        {Array.from({ length: 36 }, (_, k) => (
          <div key={k} style={{ background: "#22211C", border: "4px solid #111", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 18, height: 18, background: Math.floor(f / 5 + k * 7 + p * 3) % 6 === 0 ? "#FFB43C" : "#4A3A20" }} />
          </div>
        ))}
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: 130, color: YEL, textShadow: `8px 8px 0 ${INK}` }}>1947</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 235, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: 52, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>Harvard Mark II</div>
  </AbsoluteFill>
);

// The log book page with the moth taped on and the note (in Spanish on screen).
const Cuaderno: React.FC<{ f: number; museo: boolean }> = ({ f, museo }) => {
  const p = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #4A1028 0%, #12040A 80%)" }}>
      <div style={{ position: "absolute", left: 50, top: 220, width: 680, height: 900, background: "#E9E4D6", border: `10px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}`, rotate: "-3deg", scale: String(p), padding: 40, backgroundImage: "repeating-linear-gradient(180deg, transparent 0 58px, #9DB4D8 58px 61px)" }}>
        <div style={{ fontFamily: px, fontWeight: 700, fontSize: 40, color: "#2A2A6A" }}>9/9/1947  15:45</div>
        <div style={{ position: "absolute", left: 230, top: 220, width: 220, height: 70, background: "rgba(255,255,255,0.6)", border: "3px solid #BFB7A0", rotate: "6deg" }} />
        <div style={{ position: "absolute", left: 280, top: 600, width: 330, fontFamily: px, fontWeight: 700, fontSize: 40, lineHeight: 1.1, color: "#2A2A6A", rotate: "-2deg", opacity: f > 30 ? 1 : 0 }}>«primer caso real de un bug encontrado»</div>
      </div>
      <PixelFx fx={butterfly} x={390} y={470} scale={6} at={-40} opts={{ palette: ["#140e08", "#2a1e12", "#4a3622", "#6e5434", "#93774e", "#bfa478", "#e8d8b4"], spots: ["#1a1208", "#3a2a18", "#5a4428", "#8a7048"], seed: 2 }} />
      {museo ? (
        <div style={{ position: "absolute", left: 40, width: 700, top: 1180, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: 56, color: YEL, textShadow: `5px 5px 0 ${INK}` }}>hoy está en un museo</div>
      ) : null}
    </AbsoluteFill>
  );
};

// Captions: the current group of words, the spoken one in yellow.
const Subtitulos: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const ws = boca.words;
  const i = ws.findIndex((w) => t >= w.start - 0.05 && t < w.end + 0.25);
  if (i < 0) return null;
  const g0 = Math.floor(i / 4) * 4;
  const group = ws.slice(g0, g0 + 4);
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1560, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 64, lineHeight: 1.15, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}, -2px -2px 0 ${INK}` }}>
      {group.map((w, k) => (
        <span key={k} style={{ color: g0 + k === i ? YEL : "#FFFFFF" }}>{w.w} </span>
      ))}
    </div>
  );
};

const Whoosh: React.FC<{ at: number }> = ({ at }) => (
  <Sequence from={at} durationInFrames={30} layout="none">
    <Audio src={staticFile("sfx/whoosh_1.wav")} volume={0.3} />
  </Sequence>
);

export const TanixHabla: React.FC = () => {
  const f = useCurrentFrame();
  const scene = S.filter((s) => f >= s - 6).length - 1; // switch a little before each scene
  const local = f - (S[Math.max(0, scene)] - 6);
  // Scene 0: runs towards the camera, growing. Scene 1: stops in 1947. Scene 2: the log book.
  // Scene 3: runs again, the logo and the question.
  return (
    <AbsoluteFill style={{ background: INK }}>
      {scene <= 0 ? (
        <>
          <Camino f={f} speed={1.4} />
          <Pose f={f} x={interpolate(f, [0, 40], [1250, 540], { ...clamp, easing: Easing.out(Easing.cubic) })} y={1500} run={f < 40 || poseFor(f).pose === 19} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: 110, color: "#FFFFFF", textShadow: `8px 8px 0 ${INK}`, rotate: `${Math.sin(f / 3) * 3}deg` }}>¡ESPÉRENME!</div>
        </>
      ) : scene === 1 ? (
        <>
          <Sala1947 f={f} />
          <PixelFx fx={butterfly} x={760} y={600} scale={5} at={S[1] - 40} opts={{ palette: ["#140e08", "#2a1e12", "#4a3622", "#6e5434", "#93774e", "#bfa478", "#e8d8b4"], spots: ["#1a1208", "#3a2a18", "#5a4428", "#8a7048"], seed: 2 }} />
          <Pose f={f} x={320} y={1500} />
        </>
      ) : scene === 2 ? (
        <>
          <Cuaderno f={local} museo={f >= HOY} />
          <Pose f={f} x={890} y={1520} s={2} />
        </>
      ) : (
        <>
          <Camino f={f} speed={1} />
          <Pose f={f} x={540} y={1500} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
            <div style={{ background: "#FFFFFF", padding: 12, border: `8px solid ${INK}` }}>
              <TanoMark size={110} />
            </div>
            <div style={{ fontFamily: px, fontWeight: 700, fontSize: 120, color: "#FFFFFF", textShadow: `8px 8px 0 ${INK}` }}>TANIX</div>
          </div>
          {f > S[3] + 40 ? <CommentBubble text="¡Una vez se me borró todo!" user="tu_comentario" y={420} at={S[3] + 40} color={PINK} tilt={-3} width={720} /> : null}
          {f > TANIX_HABLA_TOTAL - END_HOLD ? <PixelFx fx={confetti} x={540} y={900} scale={7} at={TANIX_HABLA_TOTAL - END_HOLD} /> : null}
        </>
      )}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 54, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-tanix-habla/voz.wav")} />
      <Audio src={staticFile("music/funky.mp3")} volume={0.12} />
      {S.slice(1).map((s) => (
        <Whoosh key={s} at={s - 8} />
      ))}
    </AbsoluteFill>
  );
};

// Thumbnail (also frame 0).
export const MiniTanixHabla: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <Sala1947 f={0} />
    <Img src={staticFile("tanix/v2/pose-09.png")} style={{ position: "absolute", left: 540, bottom: 160, translate: "-50% 0", scale: "3.4", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: px, fontWeight: 700, lineHeight: 1.0, textShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ fontSize: 96, color: "#FFFFFF" }}>¿EL PRIMER BUG</div>
      <div style={{ fontSize: 120, color: YEL }}>FUE UN BICHO?</div>
    </div>
    <div style={{ position: "absolute", right: 36, top: 54 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);

// Backgrounds only, for the first frames sent to the video model.
export const TanixFondo: React.FC<{ fondo: "calle" | "sala" | "cierre" }> = ({ fondo }) =>
  fondo === "sala" ? <Sala1947 f={0} /> : <Camino f={fondo === "calle" ? 20 : 50} />;
