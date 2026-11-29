import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, Series, staticFile } from "remotion";
import voiceover from "../voiceover-edaycopy.json";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { SceneShell } from "../components/SceneShell";
import { HotPaperHook } from "./scenes/HotPaperHook";
import { TonerIntro } from "./scenes/TonerIntro";
import { FirstCopyScene } from "./scenes/FirstCopyScene";
import { EdayLoopAfter, EdayLoopUseful } from "./scenes/EdayLoops";
import { RejectedScene } from "./scenes/RejectedScene";
import { RentOrBuy } from "./scenes/RentOrBuy";
import { EdayCTA } from "./scenes/EdayCTA";

type BgProps = React.ComponentProps<typeof AnimatedBackground>;

const FPS = 30;
const BASE = [90, 150, 210, 75, 270, 75, 270, 270];
const VOICE_DELAY = 3;
const VOICE_TAIL = 12;

const voiceSeconds: (number | null)[] = voiceover.seconds;

export const edayDurations = BASE.map((base, i) => {
  const s = voiceSeconds[i];
  return s ? Math.max(base, Math.ceil(s * FPS) + VOICE_DELAY + VOICE_TAIL) : base;
});
export const edayTotal = edayDurations.reduce((a, b) => a + b, 0);
const sceneStart = edayDurations.map((_, i) => edayDurations.slice(0, i).reduce((a, b) => a + b, 0));

// Background music (Earshot bed/warm, a seamless 22.9 s lo-fi loop), ducked under the voice.
const voiceWindows = voiceSeconds.flatMap((s, i) =>
  s ? [[sceneStart[i] + VOICE_DELAY, sceneStart[i] + VOICE_DELAY + Math.ceil(s * FPS)] as const] : [],
);
const MUSIC_UP = 0.35;
const MUSIC_DOWN = 0.1;
const musicVolume = (f: number) => {
  const open = voiceWindows.reduce(
    (level, [a, b]) =>
      Math.min(level, interpolate(f, [a - 8, a, b, b + 12], [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
    1,
  );
  const fade = interpolate(f, [0, 15, edayTotal - 40, edayTotal - 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (MUSIC_DOWN + (MUSIC_UP - MUSIC_DOWN) * open) * fade;
};

// Sound effects (from ../sonidos, made with Earshot): `at` is frames from the start of `scene`.
const SFX: { scene: number; at: number; file: string; frames: number; volume: number }[] = [
  // 1 Gancho: the scan, the page comes out, zoom punch
  { scene: 0, at: 4, file: "swipe_1.wav", frames: 10, volume: 0.45 },
  { scene: 0, at: 30, file: "pop_1.wav", frames: 9, volume: 0.45 },
  { scene: 0, at: 36, file: "whoosh_1.wav", frames: 50, volume: 0.35 },
  { scene: 0, at: 44, file: "impact_1.wav", frames: 12, volume: 0.3 },
  // 2 Toner
  { scene: 1, at: 10, file: "whoosh_1.wav", frames: 50, volume: 0.3 },
  { scene: 1, at: 50, file: "swipe_1.wav", frames: 10, volume: 0.4 },
  { scene: 1, at: 160, file: "notify_1.wav", frames: 57, volume: 0.35 },
  // 3 1938: ticks while the year rolls back, impact when it lands, typing on the sheet
  ...[90, 98, 106, 114, 122, 130, 138, 146].map((at) => ({ scene: 2, at, file: "click_1.wav", frames: 12, volume: 0.25 })),
  { scene: 2, at: 150, file: "impact_1.wav", frames: 12, volume: 0.35 },
  { scene: 2, at: 200, file: "typing_1.wav", frames: 66, volume: 0.45 },
  // 4 Bucle 1 → riser lands on scene 5
  { scene: 4, at: -86, file: "riser_2.wav", frames: 90, volume: 0.3 },
  // 5 Rejected: a thump per stamp, then the offices fill up
  ...Array.from({ length: 12 }, (_, i) => ({ scene: 4, at: Math.round(20 + i * 7.5), file: i % 2 ? "pop_2.wav" : "pop_1.wav", frames: 9, volume: 0.35 })),
  { scene: 4, at: 150, file: "whoosh_1.wav", frames: 50, volume: 0.35 },
  { scene: 4, at: 240, file: "notify_1.wav", frames: 57, volume: 0.35 },
  // 6 Bucle 2 → riser lands on scene 7
  { scene: 6, at: -103, file: "riser_1.wav", frames: 106, volume: 0.3 },
  // 7 Rent or buy
  { scene: 6, at: 50, file: "pop_1.wav", frames: 9, volume: 0.45 },
  { scene: 6, at: 75, file: "pop_2.wav", frames: 9, volume: 0.45 },
  { scene: 6, at: 180, file: "whoosh_1.wav", frames: 50, volume: 0.35 },
  { scene: 6, at: 215, file: "swipe_1.wav", frames: 10, volume: 0.35 },
  { scene: 6, at: 245, file: "notify_2.wav", frames: 57, volume: 0.35 },
  // 8 CTA
  { scene: 7, at: -6, file: "whoosh_1.wav", frames: 50, volume: 0.4 },
  { scene: 7, at: 18, file: "pop_1.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 28, file: "pop_2.wav", frames: 9, volume: 0.4 },
  { scene: 7, at: 210, file: "notify_2.wav", frames: 57, volume: 0.35 },
];

// CMYK palette: cyan #00AEEF, magenta #EC008C, yellow #FFD400, black #1B1B1F.
const scenes: { name: string; Component: React.FC; bg: BgProps }[] = [
  { name: "1 Gancho", Component: HotPaperHook, bg: { base: "linear-gradient(180deg, #101418 0%, #1B1B1F 100%)", blobs: ["#00AEEF", "#EC008C", "#FFD400"], patterns: ["grid"], accent: "#00AEEF" } },
  { name: "2 Introducción", Component: TonerIntro, bg: { base: "#F7F9FB", blobs: ["#BFEFFF", "#FFC7E6", "#FFF3B0"], patterns: ["doodles"], accent: "#EC008C" } },
  { name: "3 Cuerpo 1", Component: FirstCopyScene, bg: { base: "linear-gradient(180deg, #2A2015 0%, #14100A 100%)", blobs: ["#7A5A20", "#3A2A10", "#5A3A1A"], patterns: ["bokeh"], accent: "#FFD400" } },
  { name: "4 Bucle abierto 1", Component: EdayLoopAfter, bg: { base: "#000000", blobs: ["#5A0A3A", "#0A3A5A", "#3A3A0A"], patterns: ["bokeh"], accent: "#EC008C" } },
  { name: "5 Cuerpo 2", Component: RejectedScene, bg: { base: "#FFF8F0", blobs: ["#FFC7E6", "#BFEFFF", "#FFF3B0"], patterns: ["doodles"], accent: "#00AEEF" } },
  { name: "6 Bucle abierto 2", Component: EdayLoopUseful, bg: { base: "#00283A", blobs: ["#00AEEF", "#005A80", "#EC008C"], patterns: ["bokeh"], accent: "#7FE0FF" } },
  { name: "7 Cuerpo 3", Component: RentOrBuy, bg: { base: "linear-gradient(180deg, #0A1C2A 0%, #1B1B1F 100%)", blobs: ["#00AEEF", "#EC008C", "#0A3A5A"], patterns: ["grid"], accent: "#00AEEF" } },
  { name: "8 Llamada a la acción", Component: EdayCTA, bg: { base: "linear-gradient(180deg, #E6F7FD 0%, #FFF0F8 100%)", blobs: ["#BFEFFF", "#FFC7E6", "#FFF3B0"], patterns: ["confetti"], accent: "#EC008C" } },
];

export const EdayVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <Series>
        {scenes.map(({ name, Component, bg }, i) => (
          <Series.Sequence key={name} name={name} durationInFrames={edayDurations[i]}>
            <SceneShell bg={bg}>
              <Component />
            </SceneShell>
          </Series.Sequence>
        ))}
      </Series>

      <Audio name="Música de fondo" src={staticFile("music/warm.wav")} loop volume={musicVolume} />

      {SFX.map((s, i) => (
        <Sequence key={i} name={`SFX ${s.file}`} from={Math.max(0, sceneStart[s.scene] + s.at)} durationInFrames={s.frames} layout="none">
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
            <Audio src={staticFile(`voiceover/edaycopy/escena-${i + 1}.mp3`)} volume={1} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
