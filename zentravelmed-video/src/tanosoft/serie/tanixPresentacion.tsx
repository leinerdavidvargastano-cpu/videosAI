// TanoSoft · Official presentation of TANIX (user's master prompt, 2026-12-11). TANIX is drawn with the
// poses of the user's new sheet (public/tanix/v2); the pose changes on cue words of the voice, pops in,
// and bobs with the loudness of the voice (src/boca-*.json from scripts/boca.py).
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as warpIn from "pixelfx/fx/scifi/warp-in";
import * as sunburst from "pixelfx/fx/holy/sunburst";
import * as confetti from "pixelfx/fx/ui/confetti";
import { CommentBubble } from "../../efectos/efectos";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-tanix-presentacion.json";
import { clamp, TanoMark } from "../gitgithub";

const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const WINE = "#7B1E33";
const PINK = "#FF5C9A";
const BLUE = "#3CB8FF";
const INK = "#07060A";
const YEL = "#FFC72C";
const FPS = 30;
const S = boca.starts.map((s) => Math.round(s * FPS));
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 330; // final texts + ~3 s of quiet
export const TANIX_PRES_TOTAL = VOICE_END + END_HOLD;
const openAt = (f: number) => boca.open[f] ?? 0;
const wordAt = (start: string, from = 0) => {
  const i = boca.words.findIndex((w, k) => k >= from && w.w.startsWith(start));
  return i < 0 ? 0 : Math.round(boca.words[i].start * FPS);
};
const wordIdx = (start: string, from = 0) => boca.words.findIndex((w, k) => k >= from && w.w.startsWith(start));

// cue word → pose of the sheet
const CUES: [string, number][] = [
  ["¡Eyyy", 6], ["¡Soy", 17], ["aventura", 15],
  ["Vamos", 6], ["curiosidades", 9], ["computadores", 8], ["programación", 5], ["tecnología", 7],
  ["Pero", 2], ["Así", 18], ["porque", 12],
  ["Síganme", 4], ["Y", 3], ["TanoSoft", 13],
  ["¡Soy", 4], ["Y", 21],
];
const POSE_AT: { from: number; pose: number }[] = (() => {
  const out = [{ from: 0, pose: 1 }];
  let wi = 0;
  for (const [cue, pose] of CUES) {
    const i = wordIdx(cue, wi);
    if (i < 0) continue;
    out.push({ from: Math.round(boca.words[i].start * FPS) - 3, pose });
    wi = i + 1;
  }
  return out;
})();
const poseFor = (f: number) => {
  let cur = POSE_AT[0];
  for (const p of POSE_AT) if (f >= p.from) cur = p;
  return cur;
};

const Pose: React.FC<{ f: number; x: number; y: number; s?: number; walk?: boolean; silhouette?: boolean; pose?: number; style?: React.CSSProperties }> = ({ f, x, y, s = 3, walk, silhouette, pose: forced, style }) => {
  const cur = poseFor(f);
  const pose = forced ?? cur.pose;
  const t = f - cur.from;
  const pop = forced ? 0 : Math.exp(-t / 5) * Math.cos(t * 0.8);
  const o = openAt(f);
  const bob = walk ? -Math.abs(Math.sin(f / 4)) * 18 : -o * 16 + Math.sin(f / 14) * 3;
  const tilt = walk ? Math.sin(f / 4) * 2.5 : Math.sin(f / 11) * 1.5 + o * 1.5;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: "absolute", left: -55 * s, top: -8 * s, width: 110 * s, height: 14 * s, borderRadius: "50%", background: "rgba(0,0,0,0.35)" }} />
      <Img
        src={staticFile(`tanix/v2/pose-${String(pose).padStart(2, "0")}.png`)}
        style={{ position: "absolute", bottom: -bob, left: 0, translate: "-50% 0", scale: `${s * (1 - 0.1 * pop)} ${s * (1 + 0.1 * pop)}`, transformOrigin: "50% 100%", rotate: `${tilt}deg`, imageRendering: "pixelated", filter: silhouette ? "brightness(0)" : undefined, ...style }}
      />
    </div>
  );
};

// Pixel circuits: traces of square pixels that grow from the edges with blinking nodes.
const TRACES = Array.from({ length: 16 }, (_, i) => {
  const r = (n: number) => ((i * 9301 + n * 49297) % 233280) / 233280;
  const vertical = i % 2 === 0;
  return { vertical, pos: Math.floor(r(1) * 27) * 40, from: Math.floor(r(2) * 48) * 40, len: 6 + Math.floor(r(3) * 14), delay: Math.floor(r(4) * 40) };
});
const Circuitos: React.FC<{ f: number; color?: string; grow?: boolean }> = ({ f, color = WINE, grow = true }) => (
  <>
    {TRACES.map((tr, i) => {
      const n = grow ? Math.max(0, Math.min(tr.len, Math.floor((f - tr.delay) / 2))) : tr.len;
      return Array.from({ length: n }, (_, k) => (
        <div key={`${i}-${k}`} style={{ position: "absolute", left: tr.vertical ? tr.pos : tr.from + k * 40, top: tr.vertical ? tr.from + k * 40 : tr.pos, width: 16, height: 16, background: k === n - 1 ? PINK : color, opacity: k === n - 1 && Math.floor(f / 6 + i) % 2 ? 1 : 0.8 }} />
      ));
    })}
  </>
);

const Fondo: React.FC<{ f: number; top: string; bottom: string; children?: React.ReactNode }> = ({ f, top, bottom, children }) => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${top} 0%, ${bottom} 100%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.05) 2px, transparent 2px)", backgroundSize: "40px 40px" }} />
    {Array.from({ length: 24 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: (i * 173) % 1080, top: ((i * 263 + f * (1 + (i % 3))) % 2000) - 40, width: 10, height: 10, background: i % 3 ? "#FFFFFF" : PINK, opacity: 0.35 }} />
    ))}
    {children}
  </AbsoluteFill>
);

const PxTitle: React.FC<{ text: string; top: number; size?: number; color?: string; at?: number; f: number }> = ({ text, top, size = 90, color = "#FFFFFF", at = 0, f }) => {
  const p = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: size, lineHeight: 1.05, color, textShadow: `7px 7px 0 ${INK}`, scale: String(Math.round(p * 8) / 8), opacity: p > 0 ? 1 : 0 }}>
      {text}
    </div>
  );
};

// Glitch bars for the cuts between scenes.
const Glitch: React.FC<{ f: number; at: number; len?: number }> = ({ f, at, len = 8 }) => {
  const t = f - at;
  if (t < -2 || t > len) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 9 }, (_, i) => {
        const r = ((i * 7919 + (t + 3) * 104729) % 1000) / 1000;
        return <div key={i} style={{ position: "absolute", left: r * 300 - 150, top: r * 1900, width: 1300, height: 20 + r * 90, background: i % 3 === 0 ? PINK : i % 3 === 1 ? BLUE : INK, opacity: 0.8, mixBlendMode: i % 3 === 2 ? "normal" : "screen" }} />;
      })}
    </AbsoluteFill>
  );
};

// Icons drawn as pixel grids.
const PixelIcon: React.FC<{ rows: string[]; cell: number; x: number; y: number; colors: Record<string, string>; f: number; at: number }> = ({ rows, cell, x, y, colors, f, at }) => {
  const p = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <div style={{ position: "absolute", left: x, top: y + Math.sin(f / 9) * 8, scale: String(p), opacity: p > 0 ? 1 : 0 }}>
      {rows.map((row, j) =>
        row.split("").map((c, i) =>
          c === "." ? null : <div key={`${i}-${j}`} style={{ position: "absolute", left: i * cell, top: j * cell, width: cell, height: cell, background: colors[c] }} />,
        ),
      )}
    </div>
  );
};
const ICON_Q = ["..kkkk..", ".kyyyyk.", "kyykkyyk", "....kyyk", "...kyyk.", "...kyk..", "........", "...kyk.."];
const ICON_PC = ["kkkkkkkkkk", "kbbbbbbbbk", "kbwbbbbbbk", "kbbbbbbbbk", "kbbbbbbbbk", "kkkkkkkkkk", "....kk....", "..kkkkkk.."];
const ICON_CODE = ["..k....k..", ".k......k.", "k...pp...k", "k..p.....k", ".k...p..k.", "..k....k.."];
const ICON_STAR = ["....y....", "....y....", "...yyy...", "yyyyyyyyy", ".yyyyyyy.", "..yyyyy..", ".yy...yy.", "yy.....yy"];

const Subtitulos: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const ws = boca.words;
  const i = ws.findIndex((w) => t >= w.start - 0.05 && t < w.end + 0.25);
  if (i < 0) return null;
  const g0 = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1580, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 64, lineHeight: 1.15, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}, -2px -2px 0 ${INK}` }}>
      {ws.slice(g0, g0 + 4).map((w, k) => (
        <span key={k} style={{ color: g0 + k === i ? YEL : "#FFFFFF" }}>{w.w} </span>
      ))}
    </div>
  );
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.35 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

export const TanixPresentacion: React.FC = () => {
  const f = useCurrentFrame();
  const P1 = S[0]; // "¡Eyyy!"
  const P3 = S[2]; // personality
  const C1 = wordAt("computadores");
  const C2 = wordAt("programación");
  const C3 = wordAt("tecnología", wordIdx("increíbles"));
  const P4 = S[3]; // connection
  const COM = wordAt("comentarios");
  const P5 = S[4]; // follow + sale
  const VENTA = wordAt("negocio");
  const P6 = S[5]; // closing
  const cuts = [P1 - 12, P3, C1, C2, C3, P4, P5, P6, VOICE_END + 10];

  let scene: React.ReactNode;
  if (f < P1 - 12) {
    // 1 · something new is coming
    const sil = interpolate(f, [100, 140], [-300, 540], { ...clamp, easing: Easing.out(Easing.quad) });
    const glassesOn = f >= 148;
    const shirtOn = f >= 163;
    scene = (
      <AbsoluteFill style={{ background: INK }}>
        <Circuitos f={f} />
        <PxTitle f={f} at={25} top={260} size={74} text={"EN TANOSOFT TENEMOS"} />
        <PxTitle f={f} at={45} top={350} size={74} color={PINK} text={"ALGO NUEVO PARA TI..."} />
        {f >= 140 ? <PixelFx fx={warpIn} x={540} y={1150} scale={5} at={140} opts={{ palette: ["#12060c", "#3a0c18", WINE, "#a8324e", PINK, "#ffb3cf", "#ffe6f0", "#ffffff"] }} /> : null}
        {f >= 100 ? (
          <>
            <Pose f={f} x={sil} y={1480} walk pose={1} silhouette />
            {/* colour comes in by parts: first the glasses band, then the shirt, then all */}
            {glassesOn ? <Pose f={f} x={sil} y={1480} walk pose={1} style={{ clipPath: shirtOn ? "inset(0 0 25% 0)" : "inset(21% 0 70% 0)" }} /> : null}
            {f >= 178 ? <Pose f={f} x={sil} y={1480} walk pose={1} /> : null}
          </>
        ) : null}
        <Glitch f={f} at={100} len={6} />
        <Glitch f={f} at={135} len={10} />
      </AbsoluteFill>
    );
  } else if (f < P3) {
    // 2 · the appearance
    scene = (
      <Fondo f={f} top="#14060C" bottom={WINE}>
        <Circuitos f={f} grow={false} color="#4A1222" />
        {f >= S[1] - 3 ? <PxTitle f={f} at={S[1]} top={230} size={150} text="¡SOY TANIX!" /> : <PxTitle f={f} at={P1} top={260} size={110} color={PINK} text="¡EYYY!" />}
        <Pose f={f} x={540} y={1500} />
      </Fondo>
    );
  } else if (f < P4) {
    // 3 · personality: one cut per idea, each with its own world
    const k = f < C1 ? 0 : f < C2 ? 1 : f < C3 ? 2 : 3;
    const worlds = [
      { top: "#2A0A2E", bottom: "#7B1E5A", title: "CURIOSIDADES", icon: ICON_Q, at: P3 },
      { top: "#06183A", bottom: "#1D4F9E", title: "COMPUTADORES", icon: ICON_PC, at: C1 },
      { top: "#030806", bottom: "#0E2A1A", title: "PROGRAMACIÓN", icon: ICON_CODE, at: C2 },
      { top: "#1A0A2E", bottom: "#3B1F5C", title: "TECNOLOGÍA", icon: ICON_STAR, at: C3 },
    ][k];
    scene = (
      <Fondo f={f} top={worlds.top} bottom={worlds.bottom}>
        {k === 2
          ? Array.from({ length: 14 }, (_, i) => (
              <div key={i} style={{ position: "absolute", left: 30 + i * 76, top: ((f * 9 + i * 211) % 2200) - 300, fontFamily: px, fontSize: 40, color: "#3CF08A", opacity: 0.45, writingMode: "vertical-rl" }}>{"if(){}=>01;let"}</div>
            ))
          : null}
        <PxTitle f={f} at={worlds.at} top={200} size={104} color={k === 0 ? PINK : k === 1 ? BLUE : k === 2 ? "#3CF08A" : YEL} text={worlds.title} />
        <PixelIcon f={f} at={worlds.at + 4} rows={worlds.icon} cell={26} x={760} y={420} colors={{ k: INK, y: YEL, b: BLUE, w: "#FFFFFF", p: PINK }} />
        <Pose f={f} x={440} y={1500} />
      </Fondo>
    );
  } else if (f < P5) {
    // 4 · connection: he comes closer pointing at the viewer
    const near = interpolate(f, [P4, P4 + 40], [2.5, 3.5], { ...clamp, easing: Easing.out(Easing.cubic) });
    const megaphone = poseFor(f).pose === 18 || f >= COM - 20;
    scene = (
      <Fondo f={f} top="#14060C" bottom="#5A1228">
        <Circuitos f={f} grow={false} color="#3A0C18" />
        {!megaphone ? <PxTitle f={f} at={P4 + 50} top={150} size={84} color={PINK} text={"¡SÉ PARTE DE"} /> : null}
        {!megaphone ? <PxTitle f={f} at={P4 + 56} top={240} size={84} text={"ESTA AVENTURA!"} /> : null}
        {megaphone ? <PxTitle f={f} at={COM - 20} top={150} size={76} color={YEL} text={"¿QUÉ QUIERES APRENDER?"} /> : null}
        {f >= COM ? <CommentBubble text="¡Quiero aprender a programar!" user="tu_comentario" x={300} y={420} at={COM} color={PINK} tilt={-3} width={500} /> : null}
        {f >= COM + 25 ? <CommentBubble text="¿Cómo armo mi primer PC?" user="otro_seguidor" x={790} y={500} at={COM + 25} color={BLUE} tilt={2} width={460} /> : null}
        <Pose f={f} x={540} y={1540} s={megaphone ? 2.75 : Math.round(near * 4) / 4} />
      </Fondo>
    );
  } else if (f < P6) {
    // 4b · follow + custom software
    const sale = f >= VENTA - 10;
    const click = wordAt("Síganme") + 25;
    scene = (
      <Fondo f={f} top={sale ? "#0B0B12" : "#14060C"} bottom={sale ? "#2A2A3A" : WINE}>
        {!sale ? (
          <div style={{ position: "absolute", left: 270, top: 260, width: 540, height: 150, background: f >= click ? "#FFFFFF" : PINK, border: `10px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontWeight: 700, fontSize: 80, color: f >= click ? WINE : "#FFFFFF", translate: f >= click && f < click + 4 ? "6px 6px" : "0 0" }}>
            {f >= click ? "SIGUIENDO" : "SEGUIR"}
          </div>
        ) : (
          <div style={{ position: "absolute", left: 90, top: 150, width: 900, height: 470, background: "#EDEDF2", border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, scale: String(interpolate(f, [VENTA - 10, VENTA], [0.6, 1], { ...clamp, easing: Easing.out(Easing.back(1.5)) })) }}>
            <div style={{ height: 60, background: WINE, display: "flex", alignItems: "center", gap: 14, paddingLeft: 20 }}>
              {[PINK, YEL, "#3CF08A"].map((c) => <div key={c} style={{ width: 22, height: 22, background: c, border: `3px solid ${INK}` }} />)}
              <div style={{ fontFamily: px, fontWeight: 700, fontSize: 36, color: "#FFFFFF", marginLeft: 16 }}>tu_negocio.exe</div>
            </div>
            {[0.8, 0.55, 0.95, 0.7].map((w, i) => (
              <div key={i} style={{ margin: "26px 30px 0", height: 46, width: `${Math.min(w, interpolate(f, [VENTA + i * 6, VENTA + i * 6 + 14], [0, w], clamp)) * 100}%`, background: i % 2 ? BLUE : WINE }} />
            ))}
            <div style={{ position: "absolute", bottom: 22, left: 30, fontFamily: px, fontWeight: 700, fontSize: 52, color: WINE }}>A TU MEDIDA</div>
          </div>
        )}
        <Pose f={f} x={sale ? 760 : 540} y={1520} s={sale ? 2.75 : 3} />
      </Fondo>
    );
  } else {
    // 5 · epic closing
    const end = f >= VOICE_END + 10;
    scene = (
      <Fondo f={f} top="#0C0408" bottom={WINE}>
        <PixelFx fx={sunburst} x={540} y={760} scale={9} at={P6} opts={{ palette: ["#3a0c18", WINE, "#c0365a", PINK, "#ffb3cf", "#fff0f6", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", scale: String(interpolate(f, [P6, P6 + 14], [0.3, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) })) }}>
          <div style={{ background: "#FFFFFF", padding: 28, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={300} />
          </div>
        </div>
        {end ? (
          <>
            <PxTitle f={f} at={VOICE_END + 10} top={170} size={120} text="TANIX + TANOSOFT" />
            <PxTitle f={f} at={VOICE_END + 22} top={1080} size={58} color={YEL} text={"TECNOLOGÍA, PROGRAMACIÓN"} />
            <PxTitle f={f} at={VOICE_END + 28} top={1150} size={58} color={YEL} text={"E INNOVACIÓN"} />
            <PixelFx fx={confetti} x={540} y={900} scale={7} at={VOICE_END + 10} />
          </>
        ) : null}
        <Pose f={f} x={540} y={end ? 1880 : 1560} s={end ? 2 : 3} />
      </Fondo>
    );
  }

  return (
    <AbsoluteFill style={{ background: INK }}>
      {scene}
      {cuts.map((c) => <Glitch key={c} f={f} at={c - 3} len={6} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 54, opacity: 0.7 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-tanix-presentacion/voz.wav")} />
      <Audio src={staticFile("music/funky.mp3")} volume={(fr) => interpolate(fr, [0, 20, TANIX_PRES_TOTAL - 60, TANIX_PRES_TOTAL], [0, 0.12, 0.12, 0], clamp)} />
      <Sfx at={5} src="riser_1.wav" volume={0.3} />
      <Sfx at={100} src="glitch_1.wav" />
      <Sfx at={148} src="glitch_1.wav" />
      <Sfx at={140} src="impact_1.wav" volume={0.3} />
      {cuts.slice(1).map((c) => <Sfx key={c} at={c - 4} src="whoosh_1.wav" volume={0.25} />)}
      <Sfx at={wordAt("Síganme") + 25} src="click_1.wav" volume={0.5} />
      <Sfx at={COM_SFX} src="notify_1.wav" volume={0.35} />
      <Sfx at={VOICE_END + 10} src="pop_2.wav" volume={0.4} />
    </AbsoluteFill>
  );
};
const COM_SFX = wordAt("comentarios");

// Thumbnail (also frame 0).
export const MiniTanixPresentacion: React.FC = () => (
  <Fondo f={0} top="#14060C" bottom={WINE}>
    <Circuitos f={0} grow={false} color="#4A1222" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: px, fontWeight: 700, lineHeight: 1.0, textShadow: `8px 8px 0 ${INK}` }}>
      <div style={{ fontSize: 92, color: "#FFFFFF" }}>NUEVO INTEGRANTE</div>
      <div style={{ fontSize: 170, color: PINK }}>¡TANIX!</div>
    </div>
    <Img src={staticFile("tanix/v2/pose-06.png")} style={{ position: "absolute", left: 540, bottom: 180, translate: "-50% 0", scale: "3.6", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 54 }}>
      <TanoMark size={90} />
    </div>
  </Fondo>
);
