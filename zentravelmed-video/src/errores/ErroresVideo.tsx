import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, Series, staticFile } from "remotion";
import voiceover from "../voiceover-errores.json";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { SceneShell } from "../components/SceneShell";
import { DeniedHook } from "./scenes/DeniedHook";
import { ThreeMistakesIntro } from "./scenes/ThreeMistakesIntro";
import { PassportMistake } from "./scenes/PassportMistake";
import { LoopEveryone, LoopPocket } from "./scenes/MistakesLoops";
import { LuggageMistake } from "./scenes/LuggageMistake";
import { InsuranceMistake } from "./scenes/InsuranceMistake";
import { MistakesCTA } from "./scenes/MistakesCTA";

type BgProps = React.ComponentProps<typeof AnimatedBackground>;

const FPS = 30;
const BASE = [90, 120, 210, 75, 240, 75, 240, 240];
const VOICE_DELAY = 3;
const VOICE_TAIL = 12;

const voiceSeconds: (number | null)[] = voiceover.seconds;

export const erroresDurations = BASE.map((base, i) => {
  const s = voiceSeconds[i];
  return s ? Math.max(base, Math.ceil(s * FPS) + VOICE_DELAY + VOICE_TAIL) : base;
});
export const erroresTotal = erroresDurations.reduce((a, b) => a + b, 0);
const sceneStart = erroresDurations.map((_, i) => erroresDurations.slice(0, i).reduce((a, b) => a + b, 0));

// Frames where the voice is speaking, used to duck the music under it.
const voiceWindows = voiceSeconds.flatMap((s, i) =>
  s ? [[sceneStart[i] + VOICE_DELAY, sceneStart[i] + VOICE_DELAY + Math.ceil(s * FPS)] as const] : [],
);

// Background music: loud enough in the gaps, low under the voice, faded in and out.
const MUSIC_UP = 0.3;
const MUSIC_DOWN = 0.09;
const musicVolume = (f: number) => {
  const open = voiceWindows.reduce(
    (level, [a, b]) =>
      Math.min(
        level,
        interpolate(f, [a - 8, a, b, b + 12], [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      ),
    1,
  );
  const fade = interpolate(f, [0, 15, erroresTotal - 40, erroresTotal - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (MUSIC_DOWN + (MUSIC_UP - MUSIC_DOWN) * open) * fade;
};

// Sound effects (from ../sonidos, made with Earshot): `at` is frames from the start of `scene`.
const SFX: { scene: number; at: number; file: string; frames: number; volume: number }[] = [
  // 1 Gancho: the stamp thumps, the plane leaves
  { scene: 0, at: 34, file: "impact_1.wav", frames: 12, volume: 0.45 },
  { scene: 0, at: 34, file: "subdrop_1.wav", frames: 50, volume: 0.3 },
  { scene: 0, at: 40, file: "whoosh_1.wav", frames: 50, volume: 0.4 },
  // 2 Intro: 1, 2, ?
  { scene: 1, at: 18, file: "pop_1.wav", frames: 9, volume: 0.45 },
  { scene: 1, at: 32, file: "pop_2.wav", frames: 9, volume: 0.45 },
  { scene: 1, at: 46, file: "pop_3.wav", frames: 9, volume: 0.45 },
  { scene: 1, at: 115, file: "pop_1.wav", frames: 9, volume: 0.4 },
  // 3 Error 1
  { scene: 2, at: 10, file: "swipe_1.wav", frames: 10, volume: 0.45 },
  { scene: 2, at: 90, file: "click_1.wav", frames: 12, volume: 0.45 },
  { scene: 2, at: 150, file: "pop_1.wav", frames: 9, volume: 0.45 },
  { scene: 2, at: 250, file: "notify_1.wav", frames: 57, volume: 0.35 },
  // 4 Bucle 1 → riser lands on scene 5
  { scene: 4, at: -86, file: "riser_2.wav", frames: 90, volume: 0.3 },
  // 5 Error 2
  { scene: 4, at: 14, file: "whoosh_1.wav", frames: 50, volume: 0.35 },
  { scene: 4, at: 200, file: "pop_2.wav", frames: 9, volume: 0.45 },
  { scene: 4, at: 240, file: "pop_3.wav", frames: 9, volume: 0.45 },
  { scene: 4, at: 300, file: "notify_1.wav", frames: 57, volume: 0.35 },
  // 6 Bucle 2 → riser lands on scene 7
  { scene: 6, at: -103, file: "riser_1.wav", frames: 106, volume: 0.3 },
  // 7 Error 3: a tick for every line of the receipt
  ...[80, 93, 106, 119, 132, 145, 158].map((at) => ({ scene: 6, at, file: "click_1.wav", frames: 12, volume: 0.3 })),
  { scene: 6, at: 170, file: "impact_1.wav", frames: 12, volume: 0.3 },
  { scene: 6, at: 230, file: "notify_2.wav", frames: 57, volume: 0.35 },
  // 8 CTA
  { scene: 7, at: -6, file: "whoosh_1.wav", frames: 50, volume: 0.4 },
  { scene: 7, at: 16, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 24, file: "pop_2.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 32, file: "pop_3.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 120, file: "notify_2.wav", frames: 57, volume: 0.35 },
];

const scenes: { name: string; Component: React.FC; bg: BgProps }[] = [
  { name: "1 Gancho", Component: DeniedHook, bg: { base: "linear-gradient(180deg, #0B1530 0%, #1B2A4A 100%)", blobs: ["#E53935", "#1F3B73", "#3A1A4A"], patterns: ["bokeh"], accent: "#FF8F6B" } },
  { name: "2 Introducción", Component: ThreeMistakesIntro, bg: { base: "#F4ECE1", blobs: ["#FFD3B8", "#BFE8DF", "#FFE7A8"], patterns: ["doodles"], accent: "#FF6B4A" } },
  { name: "3 Error 1", Component: PassportMistake, bg: { base: "linear-gradient(180deg, #0E2347 0%, #1F3B73 100%)", blobs: ["#2E5AA8", "#0E2347", "#5B3FA8"], patterns: ["grid"], accent: "#8FB7FF" } },
  { name: "4 Bucle abierto 1", Component: LoopPocket, bg: { base: "#000000", blobs: ["#4A3A0E", "#0E3B40", "#3A1A4A"], patterns: ["bokeh"], accent: "#F2B84B" } },
  { name: "5 Error 2", Component: LuggageMistake, bg: { base: "#FFF6E5", blobs: ["#FFD3B8", "#BDE9FF", "#FFE7A8"], patterns: ["doodles"], accent: "#2E86C1" } },
  { name: "6 Bucle abierto 2", Component: LoopEveryone, bg: { base: "#120A24", blobs: ["#3A1A6A", "#6A1A3A", "#0A3D62"], patterns: ["bokeh", "symbols"], accent: "#C9A7FF", symbols: ["?"] } },
  { name: "7 Error 3", Component: InsuranceMistake, bg: { base: "linear-gradient(180deg, #2A0E14 0%, #0B1D21 100%)", blobs: ["#7A1F1F", "#3A1A4A", "#0E3B40"], patterns: ["symbols"], accent: "#FF8F6B", symbols: ["$", "🏥", "!"] } },
  { name: "8 Llamada a la acción", Component: MistakesCTA, bg: { base: "linear-gradient(180deg, #DDF3FC 0%, #FFF6E5 100%)", blobs: ["#BDE9FF", "#FFD3B8", "#FFFFFF"], patterns: ["clouds", "confetti"], accent: "#2E86C1" } },
];

export const ErroresVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <Series>
        {scenes.map(({ name, Component, bg }, i) => (
          <Series.Sequence key={name} name={name} durationInFrames={erroresDurations[i]}>
            <SceneShell bg={bg}>
              <Component />
            </SceneShell>
          </Series.Sequence>
        ))}
      </Series>

      {/* Background music: Earshot bed/playful, a seamless 16 s loop, ducked under the voice */}
      <Audio name="Música de fondo" src={staticFile("music/playful.wav")} loop volume={musicVolume} />

      {SFX.map((s, i) => (
        <Sequence
          key={i}
          name={`SFX ${s.file}`}
          from={Math.max(0, sceneStart[s.scene] + s.at)}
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
            <Audio src={staticFile(`voiceover/errores/escena-${i + 1}.mp3`)} volume={1} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
