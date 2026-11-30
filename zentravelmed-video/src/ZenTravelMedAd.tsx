import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Series, staticFile } from "remotion";
import voiceover from "./voiceover.json";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { SceneShell } from "./components/SceneShell";

type BgProps = React.ComponentProps<typeof AnimatedBackground>;
import { Hook } from "./scenes/Hook";
import { Intro } from "./scenes/Intro";
import { Problem } from "./scenes/Problem";
import { LoopNotTheWorst, LoopSomethingDifferent } from "./scenes/OpenLoop";
import { NotATemplate } from "./scenes/NotATemplate";
import { Reveal } from "./scenes/Reveal";
import { CallToAction } from "./scenes/CallToAction";

const FPS = 30;
// Base length of each scene (frames), in the order of the 8-piece script.
const BASE = [90, 90, 150, 60, 150, 60, 180, 150];
// The voice starts this many frames into its scene, and leaves this much air after it.
const VOICE_DELAY = 3;
const VOICE_TAIL = 12;

const voiceSeconds: (number | null)[] = voiceover.seconds;

// A scene lasts its base length, or longer if its voice needs it.
export const sceneDurations = BASE.map((base, i) => {
  const s = voiceSeconds[i];
  return s ? Math.max(base, Math.ceil(s * FPS) + VOICE_DELAY + VOICE_TAIL) : base;
});
export const totalDuration = sceneDurations.reduce((a, b) => a + b, 0);
const sceneStart = sceneDurations.map((_, i) =>
  sceneDurations.slice(0, i).reduce((a, b) => a + b, 0),
);

// Sound effects from ../sonidos (made with Earshot): `at` is frames from the start of
// `scene` (0-based), so effects follow their scene when a voice stretches it.
// Risers use a negative `at` so their peak lands on the start of the next scene.
const SFX: { scene: number; at: number; file: string; frames: number; volume: number }[] = [
  // 1 Gancho: bubbles pop, glitch on the headline, swipe on the zoom punch
  { scene: 0, at: 4, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 0, at: 18, file: "pop_2.wav", frames: 9, volume: 0.4 },
  { scene: 0, at: 30, file: "pop_3.wav", frames: 9, volume: 0.4 },
  { scene: 0, at: 44, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 0, at: 50, file: "glitch_1.wav", frames: 10, volume: 0.55 },
  { scene: 0, at: 70, file: "swipe_1.wav", frames: 10, volume: 0.6 },
  // 2 Intro
  { scene: 1, at: -6, file: "whoosh_1.wav", frames: 50, volume: 0.45 },
  // 3 Cuerpo 1: one pop per card
  { scene: 2, at: 40, file: "pop_1.wav", frames: 9, volume: 0.45 },
  { scene: 2, at: 90, file: "pop_2.wav", frames: 9, volume: 0.45 },
  { scene: 2, at: 170, file: "pop_3.wav", frames: 9, volume: 0.45 },
  // 4 Bucle 1: riser_2 peaks 2.87 s in, landing on the start of scene 5
  { scene: 4, at: -86, file: "riser_2.wav", frames: 90, volume: 0.35 },
  // 5 Cuerpo 2: swipe on the strike-through, pops on the chips
  { scene: 4, at: 76, file: "swipe_1.wav", frames: 10, volume: 0.55 },
  { scene: 4, at: 100, file: "pop_1.wav", frames: 9, volume: 0.35 },
  { scene: 4, at: 118, file: "pop_2.wav", frames: 9, volume: 0.4 },
  { scene: 1, at: 100, file: "swipe_1.wav", frames: 10, volume: 0.45 },
  { scene: 7, at: 36, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 44, file: "pop_2.wav", frames: 9, volume: 0.4 },
  { scene: 4, at: 180, file: "pop_1.wav", frames: 9, volume: 0.45 },
  { scene: 4, at: 210, file: "pop_2.wav", frames: 9, volume: 0.45 },
  { scene: 4, at: 240, file: "pop_3.wav", frames: 9, volume: 0.45 },
  // 6 Bucle 2: riser_1 peaks 3.43 s in, landing on the start of scene 7
  { scene: 6, at: -103, file: "riser_1.wav", frames: 106, volume: 0.35 },
  // 7 Cuerpo 3: impact + sub drop on the brand, notification on the first real message
  { scene: 6, at: 0, file: "impact_1.wav", frames: 12, volume: 0.32 },
  { scene: 6, at: 0, file: "subdrop_1.wav", frames: 50, volume: 0.28 },
  { scene: 6, at: 46, file: "whoosh_1.wav", frames: 50, volume: 0.3 },
  { scene: 6, at: 62, file: "notify_1.wav", frames: 57, volume: 0.45 },
  { scene: 6, at: 82, file: "pop_2.wav", frames: 9, volume: 0.4 },
  { scene: 6, at: 104, file: "pop_3.wav", frames: 9, volume: 0.4 },
  { scene: 6, at: 126, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 6, at: 138, file: "impact_1.wav", frames: 12, volume: 0.3 },
  // 8 CTA
  { scene: 7, at: -6, file: "whoosh_1.wav", frames: 50, volume: 0.45 },
  { scene: 7, at: 22, file: "click_1.wav", frames: 12, volume: 0.55 },
  { scene: 7, at: 90, file: "notify_2.wav", frames: 57, volume: 0.45 },
];

// Each scene gets its own animated background (see components/AnimatedBackground).
const scenes: { name: string; Component: React.FC; bg: BgProps }[] = [
  { name: "1 Gancho", Component: Hook, bg: { base: "linear-gradient(180deg, #0B1D21 0%, #06262B 100%)", blobs: ["#0E5A5F", "#FF6B4A", "#123E8C"], patterns: ["grid"], accent: "#3FE0D0" } },
  { name: "2 Introducción", Component: Intro, bg: { base: "#F4ECE1", blobs: ["#FFD3B8", "#BFE8DF", "#FFE7A8"], patterns: ["doodles"], accent: "#FF6B4A" } },
  { name: "3 Cuerpo 1", Component: Problem, bg: { base: "linear-gradient(180deg, #1A0F12 0%, #0B1D21 100%)", blobs: ["#7A1F1F", "#3A1A4A", "#0E3B40"], patterns: ["symbols"], accent: "#FF6B4A", symbols: ["?", "✕", "…", "🤖"] } },
  { name: "4 Bucle abierto 1", Component: LoopNotTheWorst, bg: { base: "#000000", blobs: ["#3A1A4A", "#0E3B40", "#4A1F12"], patterns: ["bokeh"], accent: "#FF8F6B" } },
  { name: "5 Cuerpo 2", Component: NotATemplate, bg: { base: "#F4ECE1", blobs: ["#BFE8DF", "#FFD3B8", "#D9E8FF"], patterns: ["doodles"], accent: "#0E5A5F" } },
  { name: "6 Bucle abierto 2", Component: LoopSomethingDifferent, bg: { base: "#0E3B40", blobs: ["#1C7A7C", "#2FE6E0", "#0B1D21"], patterns: ["bokeh"], accent: "#8CFFF0" } },
  { name: "7 Cuerpo 3", Component: Reveal, bg: { base: "radial-gradient(circle at 50% 30%, #1C7A7C 0%, #0E3B40 55%, #071E21 100%)", blobs: ["#2FE6E0", "#1C7A7C", "#F2B84B"], patterns: ["rays", "bokeh"], accent: "#BFFFF5" } },
  { name: "8 Llamada a la acción", Component: CallToAction, bg: { base: "linear-gradient(180deg, #F4ECE1 0%, #F1D9C4 100%)", blobs: ["#FFD3B8", "#BFE8DF", "#FFE7A8"], patterns: ["clouds", "confetti"], accent: "#0E5A5F" } },
];

export const ZenTravelMedAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <Series>
        {scenes.map(({ name, Component, bg }, i) => (
          <Series.Sequence key={name} name={name} durationInFrames={sceneDurations[i]}>
            <SceneShell bg={bg}>
              <Component />
            </SceneShell>
          </Series.Sequence>
        ))}
      </Series>

      {SFX.map((s, i) => (
        <Sequence
          key={i}
          name={`SFX ${s.file}`}
          from={sceneStart[s.scene] + s.at}
          durationInFrames={s.frames}
          layout="none"
        >
          <Audio src={staticFile(`sfx/${s.file}`)} volume={s.volume} />
        </Sequence>
      ))}

      {voiceSeconds.map((s, i) =>
        s ? (
          <Sequence
            key={`voz-${i}`}
            name={`Voz ${scenes[i].name}`}
            from={sceneStart[i] + VOICE_DELAY}
            durationInFrames={Math.ceil(s * FPS) + 2}
            layout="none"
          >
            <Audio src={staticFile(`voiceover/escena-${i + 1}.mp3`)} volume={0.85} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
