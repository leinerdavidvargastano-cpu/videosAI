// New TanoSoft "serie" style (2026-11-29): varied transitions between shots (cube, iris, flip,
// clock wipe, slide, wipe, push cut), a big number that slams in for each item of a list and
// parks in the corner, a gift badge that waits until the gift is shown, open captions and a
// small brand mark. Each shot draws its own environment, so there is no single background colour.
import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionPresentation, TransitionSeries } from "@remotion/transitions";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { cube } from "@remotion/transitions/cube";
import { flip } from "@remotion/transitions/flip";
import { iris } from "@remotion/transitions/iris";
import { pushCut } from "@remotion/transitions/push-cut";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { AbsoluteFill, Easing, getInputProps, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, Word } from "../../atascos/Captions";
import { sans, serif } from "../../fonts";
import { TanoMark } from "../gitgithub";
import { drop, page, tear } from "../../estilos/papel";
import { cut, flash, whip, zoom } from "../../estilos/tipo";

const FPS = 30;
const W = 1080;
const H = 1920;
const VOICE_DELAY = 2;
const TAIL = 4;
const END_HOLD = 90;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type Trans = "cube" | "flip" | "iris" | "clock" | "slide" | "wipe" | "push" | "page" | "tear" | "drop" | "cut" | "flash" | "zoom" | "whip";
export type SerieShot = { C: React.FC; w?: number; t?: Trans };
export type SerieStep = { name: string; shots: SerieShot[]; n?: number; hold?: number };

// Default order of transitions: never the same one twice in a row.
const CYCLE: Trans[] = ["push", "cube", "iris", "flip", "slide", "clock", "wipe", "cube", "push", "iris"];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const presentation = (t: Trans, k: number): TransitionPresentation<any> => {
  switch (t) {
    case "cube":
      return cube({ direction: k % 2 ? "from-left" : "from-right" });
    case "flip":
      return flip({ direction: k % 2 ? "from-top" : "from-left" });
    case "iris":
      return iris({ width: W, height: H });
    case "clock":
      return clockWipe({ width: W, height: H });
    case "slide":
      return slide({ direction: k % 2 ? "from-right" : "from-bottom" });
    case "wipe":
      return wipe({ direction: k % 2 ? "from-top-left" : "from-left" });
    case "push":
      return pushCut();
    case "page":
      return page();
    case "tear":
      return tear();
    case "drop":
      return drop();
    case "cut":
      return cut();
    case "flash":
      return flash();
    case "zoom":
      return zoom();
    case "whip":
      return whip();
  }
};
const TLEN: Record<Trans, number> = { cube: 14, flip: 14, iris: 12, clock: 14, slide: 12, wipe: 12, push: 10, page: 14, tear: 12, drop: 10, cut: 2, flash: 6, zoom: 8, whip: 8 };

const SFX: Record<Trans, string> = {
  push: "sfx/impact_1.wav",
  cube: "sfx/swipe_1.wav",
  flip: "sfx/swipe_1.wav",
  iris: "sfx/whoosh_1.wav",
  clock: "sfx/whoosh_1.wav",
  slide: "sfx/whoosh_1.wav",
  wipe: "sfx/whoosh_1.wav",
  page: "sfx/swipe_1.wav",
  tear: "sfx/glitch_1.wav",
  drop: "sfx/pop_2.wav",
  cut: "sfx/click_1.wav",
  flash: "sfx/impact_1.wav",
  zoom: "sfx/whoosh_1.wav",
  whip: "sfx/swipe_1.wav",
};

// Big number that slams in the middle and then parks in the top-right corner ("3 de 5").
const NumberSlam: React.FC<{ n: number; of: number }> = ({ n, of }) => {
  const f = useCurrentFrame();
  const park = interpolate(f, [16, 26], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.3, 1) });
  const hit = interpolate(f, [0, 6], [3.2, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.5) });
  const shake = f > 5 && f < 16 ? Math.sin(f * 3.1) * 14 * (1 - (f - 5) / 11) : 0;
  const x = interpolate(park, [0, 1], [W / 2, 948]);
  const y = interpolate(park, [0, 1], [H / 2 - 120, 168]);
  const size = interpolate(park, [0, 1], [520, 118]);
  const dim = interpolate(f, [0, 3, 14, 22], [0, 0.45, 0.45, 0], clamp);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "#000000", opacity: dim }} />
      <div
        style={{
          position: "absolute",
          left: x + shake,
          top: y,
          translate: "-50% -50%",
          scale: String(hit),
          display: "flex",
          alignItems: "baseline",
          fontFamily: serif,
          fontWeight: 800,
          color: "#FFFFFF",
          WebkitTextStroke: `${interpolate(park, [0, 1], [14, 6])}px #1B1220`,
          paintOrder: "stroke fill",
          textShadow: "0 14px 40px rgba(0,0,0,0.45)",
          lineHeight: 1,
        }}
      >
        <span style={{ fontSize: size }}>{n}</span>
        <span style={{ fontSize: size * 0.36, color: "#F3CF6A", marginLeft: size * 0.04 }}>/{of}</span>
      </div>
    </AbsoluteFill>
  );
};

// Gift badge in the corner: "the gift is at the end".
const GiftBadge: React.FC = () => {
  const f = useCurrentFrame();
  const hop = Math.abs(Math.sin(f / 9)) * 10;
  const tilt = Math.sin(f / 4.5) * (f % 90 < 20 ? 12 : 3);
  return (
    <div style={{ position: "absolute", right: 40, top: 270, display: "flex", flexDirection: "column", alignItems: "center", pointerEvents: "none" }}>
      <div style={{ fontSize: 86, translate: `0px ${-hop}px`, rotate: `${tilt}deg`, filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.35))" }}>🎁</div>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 26, color: "#FFFFFF", WebkitTextStroke: "5px #1B1220", paintOrder: "stroke fill" }}>al final</div>
    </div>
  );
};

const BrandBug: React.FC = () => (
  <div style={{ position: "absolute", left: 40, top: 110, display: "flex", alignItems: "center", gap: 14, pointerEvents: "none" }}>
    <TanoMark size={70} />
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: "#FFFFFF", WebkitTextStroke: "6px #1B1220", paintOrder: "stroke fill" }}>TanoSoft</div>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 24, color: "#F3CF6A", WebkitTextStroke: "5px #1B1220", paintOrder: "stroke fill" }}>Software a tu medida</div>
    </div>
  </div>
);

type VoiceManifest = { seconds: (number | null)[]; words?: Word[][] };

// Render with --props='{"noSfx":true}' to leave out every in-code sound effect (voice and music stay):
// the Real SFX skill then places real sounds from the cue list (`cues`, in seconds, with Real SFX kinds).
export const NO_SFX = (() => {
  try {
    return getInputProps()?.noSfx === true;
  } catch {
    return false;
  }
})();
// Real SFX kind for each transition and for the project's own sound files (public/sfx/eday).
const TRANS_KIND: Record<string, string> = { cut: "click", flash: "hit", tear: "glitch", drop: "pop" };
export const SFX_KIND: Record<string, string> = {
  zoom: "whoosh", chisporroteo: "glitch", encendido: "click", polvo: "whoosh", escaner: "whoosh", burbuja: "pop",
  golpe: "hit", papel: "paper", tap: "click", riser: "riser", teclas: "key", camara: "camera", sello: "hit",
  lapiz: "paper", alerta: "error", llave: "click", whatsapp: "chime", latido: "thump", monedas: "coins",
  telefono: "chime", camion: "whoosh",
};

export const makeSerieVideo = ({
  voice,
  voiceFolder,
  steps,
  rate,
  listOf,
  giftStep,
  music = "music/playful.wav",
  brand,
  cycle,
  Num,
  Badge,
}: {
  voice: VoiceManifest;
  voiceFolder: string;
  steps: SerieStep[];
  rate: number;
  listOf: number; // "/5"
  giftStep: number; // index of the step where the gift is shown (the badge disappears there)
  music?: string;
  // Another client's look (Zen Travel…): its own corner mark and caption colours.
  brand?: { Bug: React.FC; highlight: string; captionBox: string; base: string };
  // Look of the style (A 3D toys by default; B paper passes its own): transition order,
  // the list number and the "gift at the end" badge.
  cycle?: Trans[];
  Num?: React.FC<{ n: number; of: number }>;
  Badge?: React.FC;
}) => {
  const order = cycle ?? CYCLE;
  const Numero = Num ?? NumberSlam;
  const Insignia = Badge ?? GiftBadge;
  const Bug = brand?.Bug ?? BrandBug;
  const seconds = steps.map((_, i) => voice.seconds[i] ?? 3);
  const durations = seconds.map((s, i) => Math.ceil((s / rate) * FPS) + VOICE_DELAY + TAIL + (steps[i].hold ?? 0) + (i === steps.length - 1 ? END_HOLD : 0));
  const total = durations.reduce((a, b) => a + b, 0);
  const starts = durations.map((_, i) => durations.slice(0, i).reduce((a, b) => a + b, 0));

  // Flatten every shot with its nominal length (by weight inside its step).
  const flat: { C: React.FC; len: number; t: Trans; at: number }[] = [];
  let cyc = 0;
  steps.forEach((step, i) => {
    const wsum = step.shots.reduce((a, s) => a + (s.w ?? 1), 0);
    let at = 0;
    step.shots.forEach((s, k) => {
      const len = k === step.shots.length - 1 ? durations[i] - at : Math.round((durations[i] * (s.w ?? 1)) / wsum);
      let t = s.t ?? order[cyc % order.length];
      if (flat.length && t === flat[flat.length - 1].t) t = order[(cyc + 1) % order.length];
      cyc++;
      flat.push({ C: s.C, len, t, at: starts[i] + at });
      at += len;
    });
  });

  const words: Word[] = (voice.words ?? []).flatMap((ws, i) =>
    (ws ?? []).map((w) => {
      const base = (starts[i] + VOICE_DELAY) / FPS;
      return { w: w.w, start: base + w.start / rate, end: base + w.end / rate };
    }),
  );
  const windows = seconds.map((s, i) => [starts[i] + VOICE_DELAY, starts[i] + VOICE_DELAY + Math.ceil((s / rate) * FPS)]);
  const musicVolume = (f: number) => {
    const open = windows.reduce((level, [a, b]) => Math.min(level, interpolate(f, [a - 6, a, b, b + 8], [1, 0, 0, 1], clamp)), 1);
    const fade = interpolate(f, [0, 10, total - 45, total - 1], [0, 1, 1, 0], clamp);
    return (0.1 + 0.24 * open) * fade;
  };

  const Component: React.FC = () => (
    <AbsoluteFill style={{ background: brand?.base ?? "#1B1220" }}>
      {/* own stacking context, so transitions that raise a shot (page, tear, drop) never cover the overlays */}
      <AbsoluteFill style={{ isolation: "isolate" }}>
      <TransitionSeries>
        {flat.flatMap((s, k) => {
          // Each sequence is stretched by the length of the transition that follows it,
          // so the shots stay in sync with the voice even though transitions overlap.
          const next = flat[k + 1];
          const extra = next ? TLEN[next.t] : 0;
          const items = [
            <TransitionSeries.Sequence key={`s${k}`} durationInFrames={s.len + extra}>
              <s.C />
            </TransitionSeries.Sequence>,
          ];
          if (next) {
            items.push(<TransitionSeries.Transition key={`t${k}`} presentation={presentation(next.t, k)} timing={linearTiming({ durationInFrames: TLEN[next.t] })} />);
          }
          return items;
        })}
      </TransitionSeries>
      </AbsoluteFill>

      <Bug />
      <Sequence durationInFrames={starts[giftStep]} layout="none">
        <Insignia />
      </Sequence>
      {steps.map((st, i) =>
        st.n ? (
          <Sequence key={`n${i}`} from={starts[i]} durationInFrames={durations[i]} layout="none">
            <Numero n={st.n} of={listOf} />
          </Sequence>
        ) : null,
      )}

      <Captions words={words} fps={FPS} highlight={brand?.highlight ?? "#F3CF6A"} boxed boxBg={brand?.captionBox ?? "rgba(27,18,32,0.78)"} />

      <Audio name="Música" src={staticFile(music)} loop volume={musicVolume} />
      {!NO_SFX && flat.map((s, k) =>
        k === 0 ? null : (
          <Sequence key={`sfx${k}`} name="SFX transición" from={s.at} durationInFrames={14} layout="none">
            <Audio src={staticFile(SFX[s.t])} volume={0.28} />
          </Sequence>
        ),
      )}
      {!NO_SFX && steps.map((st, i) =>
        st.n ? (
          <Sequence key={`hit${i}`} from={starts[i] + 1} durationInFrames={20} layout="none">
            <Audio src={staticFile("sfx/subdrop_1.wav")} volume={0.35} />
          </Sequence>
        ) : null,
      )}
      {seconds.map((s, i) => (
        <Sequence key={`voz${i}`} name={`Voz ${steps[i].name}`} from={starts[i] + VOICE_DELAY} durationInFrames={Math.ceil((s / rate) * FPS) + 2} layout="none">
          <Audio src={staticFile(`voiceover/${voiceFolder}/escena-${i + 1}.mp3`)} playbackRate={rate} preservePitch volume={1} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );

  const cues = [
    ...flat.slice(1).map((s) => ({ t: s.at / FPS, type: TRANS_KIND[s.t] ?? "wipe", from: `transition ${s.t}` })),
    ...steps.flatMap((st, i) => (st.n ? [{ t: (starts[i] + 1) / FPS, type: "drop", from: "number" }] : [])),
  ];
  return { Component, total, starts, durations, cues };
};
