import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, Series, staticFile } from "remotion";
import voiceover from "../voiceover-atascos.json";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Captions, Word } from "./Captions";
import {
  FanStep,
  FillLineStep,
  GuidesStep,
  HumidityStep,
  JamHook,
  OutroStep,
  RemoveStep,
  RollerStep,
  TapStep,
} from "./Steps";

const FPS = 30;
// The voice is played 20 % faster (pitch preserved) to keep the video around 40 s.
const RATE = 1.2;
const VOICE_DELAY = 2;
const TAIL = 4;

const seconds: number[] = voiceover.seconds.map((s) => s ?? 2);
const wordsPerScene: Word[][] = (voiceover.words ?? []) as Word[][];

export const atascosDurations = seconds.map((s) => Math.ceil((s / RATE) * FPS) + VOICE_DELAY + TAIL);
export const atascosTotal = atascosDurations.reduce((a, b) => a + b, 0);
const sceneStart = atascosDurations.map((_, i) => atascosDurations.slice(0, i).reduce((a, b) => a + b, 0));

// All words on the video timeline, for the captions.
const captionWords: Word[] = wordsPerScene.flatMap((ws, i) =>
  (ws ?? []).map((w) => {
    const base = (sceneStart[i] + VOICE_DELAY) / FPS;
    return { w: w.w, start: base + w.start / RATE, end: base + w.end / RATE };
  }),
);

// Music (Earshot bed/warm loop) ducked under the voice.
const voiceWindows = seconds.map((s, i) => [sceneStart[i] + VOICE_DELAY, sceneStart[i] + VOICE_DELAY + Math.ceil((s / RATE) * FPS)]);
const musicVolume = (f: number) => {
  const open = voiceWindows.reduce(
    (level, [a, b]) => Math.min(level, interpolate(f, [a - 6, a, b, b + 8], [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
    1,
  );
  const fade = interpolate(f, [0, 10, atascosTotal - 30, atascosTotal - 1], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (0.1 + 0.22 * open) * fade;
};

const SFX: { scene: number; at: number; file: string; frames: number; volume: number }[] = [
  { scene: 0, at: 10, file: "glitch_1.wav", frames: 10, volume: 0.45 },
  { scene: 0, at: 10, file: "impact_1.wav", frames: 12, volume: 0.3 },
  { scene: 1, at: 6, file: "swipe_1.wav", frames: 10, volume: 0.45 },
  { scene: 1, at: 34, file: "swipe_1.wav", frames: 10, volume: 0.35 },
  { scene: 2, at: 10, file: "whoosh_1.wav", frames: 50, volume: 0.3 },
  { scene: 2, at: 72, file: "impact_1.wav", frames: 12, volume: 0.35 },
  { scene: 2, at: 80, file: "pop_3.wav", frames: 9, volume: 0.4 },
  ...[22, 44, 66].map((at) => ({ scene: 3, at, file: "impact_1.wav", frames: 12, volume: 0.25 })),
  { scene: 3, at: 74, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 4, at: 4, file: "swipe_1.wav", frames: 10, volume: 0.4 },
  { scene: 4, at: 88, file: "click_1.wav", frames: 12, volume: 0.45 },
  { scene: 4, at: 95, file: "pop_2.wav", frames: 9, volume: 0.4 },
  { scene: 5, at: 50, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 6, at: 14, file: "click_1.wav", frames: 12, volume: 0.45 },
  { scene: 6, at: 50, file: "swipe_1.wav", frames: 10, volume: 0.35 },
  { scene: 7, at: 70, file: "whoosh_1.wav", frames: 50, volume: 0.3 },
  { scene: 8, at: 4, file: "notify_2.wav", frames: 57, volume: 0.35 },
];

const steps: { name: string; Component: React.FC }[] = [
  { name: "Gancho", Component: JamHook },
  { name: "Abanicar", Component: FanStep },
  { name: "Humedad", Component: HumidityStep },
  { name: "Emparejar", Component: TapStep },
  { name: "Guías", Component: GuidesStep },
  { name: "Línea de llenado", Component: FillLineStep },
  { name: "Sacar la hoja", Component: RemoveStep },
  { name: "Rodillo gastado", Component: RollerStep },
  { name: "Cierre", Component: OutroStep },
];

export const AtascosVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* One continuous workshop background for the whole story */}
      <AnimatedBackground
        base="linear-gradient(180deg, #14181D 0%, #1E252C 100%)"
        blobs={["#00AEEF", "#EC008C", "#0A3A5A"]}
        patterns={["grid"]}
        accent="#00AEEF"
      />
      <Series>
        {steps.map(({ name, Component }, i) => (
          <Series.Sequence key={name} name={name} durationInFrames={atascosDurations[i]}>
            <Component />
          </Series.Sequence>
        ))}
      </Series>

      <Captions words={captionWords} fps={FPS} />

      <Audio name="Música de fondo" src={staticFile("music/warm.wav")} loop volume={musicVolume} />

      {SFX.map((s, i) => (
        <Sequence key={i} name={`SFX ${s.file}`} from={Math.max(0, sceneStart[s.scene] + s.at)} durationInFrames={s.frames} layout="none">
          <Audio src={staticFile(`sfx/${s.file}`)} volume={s.volume} />
        </Sequence>
      ))}

      {seconds.map((s, i) => (
        <Sequence
          key={`voz-${i}`}
          name={`Voz ${steps[i].name}`}
          from={sceneStart[i] + VOICE_DELAY}
          durationInFrames={Math.ceil((s / RATE) * FPS) + 2}
          layout="none"
        >
          <Audio src={staticFile(`voiceover/atascos/escena-${i + 1}.mp3`)} playbackRate={RATE} preservePitch volume={1} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
