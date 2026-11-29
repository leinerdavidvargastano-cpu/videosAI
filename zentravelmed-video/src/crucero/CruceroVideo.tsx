import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, Series, staticFile } from "remotion";
import voiceover from "../voiceover-crucero.json";
import { ElevatorHook } from "./scenes/ElevatorHook";
import { SailingIntro } from "./scenes/SailingIntro";
import { WaterFromSea } from "./scenes/WaterFromSea";
import { CruiseLoopCrazier, CruiseLoopTrick } from "./scenes/CruiseLoops";
import { FloatingCity } from "./scenes/FloatingCity";
import { MysteryFour } from "./scenes/MysteryFour";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { SceneShell } from "../components/SceneShell";

type BgProps = React.ComponentProps<typeof AnimatedBackground>;
import { CruiseCTA } from "./scenes/CruiseCTA";

const FPS = 30;
// Base length of each scene (frames); a scene grows if its voice needs more time.
const BASE = [90, 120, 180, 60, 240, 75, 240, 240];
const VOICE_DELAY = 3;
const VOICE_TAIL = 12;

const voiceSeconds: (number | null)[] = voiceover.seconds;

export const cruceroDurations = BASE.map((base, i) => {
  const s = voiceSeconds[i];
  return s ? Math.max(base, Math.ceil(s * FPS) + VOICE_DELAY + VOICE_TAIL) : base;
});
export const cruceroTotal = cruceroDurations.reduce((a, b) => a + b, 0);
const sceneStart = cruceroDurations.map((_, i) =>
  cruceroDurations.slice(0, i).reduce((a, b) => a + b, 0),
);

// Sound effects (from ../sonidos, made with Earshot): `at` is frames from the start of `scene`.
const SFX: { scene: number; at: number; file: string; frames: number; volume: number }[] = [
  // 1 Gancho: a click per floor, swipe on the zoom, impact on "¿Y el 13?"
  { scene: 0, at: 6, file: "click_1.wav", frames: 12, volume: 0.5 },
  { scene: 0, at: 18, file: "click_1.wav", frames: 12, volume: 0.5 },
  { scene: 0, at: 30, file: "click_1.wav", frames: 12, volume: 0.5 },
  { scene: 0, at: 42, file: "click_1.wav", frames: 12, volume: 0.5 },
  { scene: 0, at: 44, file: "swipe_1.wav", frames: 10, volume: 0.5 },
  { scene: 0, at: 48, file: "impact_1.wav", frames: 12, volume: 0.35 },
  // 2 Intro: the ship sails in
  { scene: 1, at: -6, file: "whoosh_1.wav", frames: 50, volume: 0.45 },
  { scene: 1, at: 50, file: "pop_1.wav", frames: 9, volume: 0.4 },
  // 3 Cuerpo 1: one pop per step of the diagram
  { scene: 2, at: 30, file: "pop_1.wav", frames: 9, volume: 0.45 },
  { scene: 2, at: 85, file: "pop_2.wav", frames: 9, volume: 0.45 },
  { scene: 2, at: 145, file: "notify_1.wav", frames: 57, volume: 0.4 },
  // 4 Bucle 1 → riser lands on scene 5
  { scene: 4, at: -86, file: "riser_2.wav", frames: 90, volume: 0.35 },
  // 5 Cuerpo 2: counter lands, chips pop
  { scene: 4, at: 108, file: "impact_1.wav", frames: 12, volume: 0.3 },
  { scene: 4, at: 150, file: "pop_1.wav", frames: 9, volume: 0.45 },
  { scene: 4, at: 180, file: "pop_2.wav", frames: 9, volume: 0.45 },
  { scene: 4, at: 210, file: "pop_3.wav", frames: 9, volume: 0.45 },
  // 6 Bucle 2 → riser lands on scene 7
  { scene: 6, at: -103, file: "riser_1.wav", frames: 106, volume: 0.35 },
  // 7 Cuerpo 3: suspense, the curtain opens, impact on the reveal
  { scene: 6, at: 0, file: "whoosh_1.wav", frames: 50, volume: 0.35 },
  { scene: 6, at: 90, file: "swipe_1.wav", frames: 10, volume: 0.5 },
  { scene: 6, at: 112, file: "impact_1.wav", frames: 12, volume: 0.32 },
  { scene: 6, at: 112, file: "subdrop_1.wav", frames: 50, volume: 0.28 },
  { scene: 6, at: 200, file: "pop_2.wav", frames: 9, volume: 0.4 },
  // 8 CTA: the four numbers pop, then the contact card
  { scene: 7, at: -6, file: "whoosh_1.wav", frames: 50, volume: 0.4 },
  { scene: 7, at: 14, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 21, file: "pop_2.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 28, file: "pop_3.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 35, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 110, file: "notify_2.wav", frames: 57, volume: 0.4 },
];

// Each scene gets its own animated background (see components/AnimatedBackground).
const scenes: { name: string; Component: React.FC; bg: BgProps }[] = [
  { name: "1 Gancho", Component: ElevatorHook, bg: { base: "radial-gradient(circle at 50% 35%, #16486E 0%, #071E33 70%)", blobs: ["#1E6FA8", "#F2B84B", "#3A1A6A"], patterns: ["bokeh"], accent: "#F2B84B" } },
  { name: "2 Introducción", Component: SailingIntro, bg: { base: "linear-gradient(180deg, #8FD3F4 0%, #DDF3FC 60%, #FFF6E5 100%)", blobs: ["#FFFFFF", "#BDE9FF", "#FFE7A8"], patterns: ["clouds"], accent: "#FFFFFF" } },
  { name: "3 Cuerpo 1", Component: WaterFromSea, bg: { base: "linear-gradient(180deg, #0A3D62 0%, #062642 100%)", blobs: ["#1E6FA8", "#0E8FA8", "#062642"], patterns: ["rays", "bubbles"], accent: "#8FE3FF" } },
  { name: "4 Bucle abierto 1", Component: CruiseLoopCrazier, bg: { base: "#000000", blobs: ["#0A3D62", "#3A1A6A", "#0E5A5F"], patterns: ["bokeh"], accent: "#5BD1F5" } },
  { name: "5 Cuerpo 2", Component: FloatingCity, bg: { base: "#FFF6E5", blobs: ["#BDE9FF", "#FFD3B8", "#FFE7A8"], patterns: ["confetti"], accent: "#2E86C1" } },
  { name: "6 Bucle abierto 2", Component: CruiseLoopTrick, bg: { base: "#120A24", blobs: ["#3A1A6A", "#0A3D62", "#6A1A3A"], patterns: ["bokeh", "symbols"], accent: "#C9A7FF", symbols: ["?"] } },
  { name: "7 Cuerpo 3", Component: MysteryFour, bg: { base: "linear-gradient(180deg, #1B0F33 0%, #0A0F24 100%)", blobs: ["#3A1A6A", "#6A1A3A", "#0A3D62"], patterns: ["rays", "symbols"], accent: "#C9A7FF", symbols: ["?", "🤫"] } },
  { name: "8 Llamada a la acción", Component: CruiseCTA, bg: { base: "linear-gradient(180deg, #DDF3FC 0%, #FFF6E5 100%)", blobs: ["#BDE9FF", "#FFD3B8", "#FFFFFF"], patterns: ["clouds", "confetti"], accent: "#2E86C1" } },
];

export const CruceroVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <Series>
        {scenes.map(({ name, Component, bg }, i) => (
          <Series.Sequence key={name} name={name} durationInFrames={cruceroDurations[i]}>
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
            <Audio src={staticFile(`voiceover/crucero/escena-${i + 1}.mp3`)} volume={0.85} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
