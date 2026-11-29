import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, Sequence, Series, staticFile, useCurrentFrame } from "remotion";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Captions, Word } from "../atascos/Captions";
import { ZEN, ZenContact, ZenHeader } from "./brand";
import { MapShot } from "./MapShot";
import { Focus, WebClip } from "./WebClip";
import { Postcard } from "./Postcard";

const FPS = 30;
const VOICE_DELAY = 2;
const TAIL = 4;
const END_HOLD = 90; // 3 s of breathing room at the end

type Clip = { from: number; to: number; start: Focus; end: Focus; cursor?: Focus; still?: boolean };

// One "shot" (plano) inside a step. A step can chain several shots with hard cuts.
export type Shot =
  | { kind: "web"; clip: Clip; weight?: number }
  | { kind: "scene"; C: React.FC; weight?: number } // full-screen animated scene
  | { kind: "postcard"; C: React.FC; weight?: number } // illustration in a framed card
  | { kind: "map"; map: Omit<React.ComponentProps<typeof MapShot>, "frames">; weight?: number };

export type MarathonStep = {
  name: string;
  shots?: Shot[]; // omit (and omit clip/visual) for the contact outro
  // Older single-shot forms, still supported:
  clip?: Clip;
  visual?: React.FC;
};

type VoiceManifest = { seconds: (number | null)[]; words?: Word[][] };

// Branding of a video: Zen Travel Medellín by default; EdayCopy passes its own.
export type Brand = {
  Header: React.FC<{ label: string }>;
  Outro: React.FC;
  Background: React.FC;
  highlight: string; // color of the word being spoken in the captions
  captionBox?: string; // background of the caption capsule (default: dark green)
  music: string; // file in public/
};

const ZenBackground: React.FC = () => (
  // The website's green, with its faint travel-icon pattern
  <AnimatedBackground
    base={`linear-gradient(180deg, ${ZEN.greenDark} 0%, ${ZEN.green} 100%)`}
    blobs={["#1F7A45", "#0B2E1A", "#5A8F1F"]}
    patterns={["symbols"]}
    accent="#FFFFFF"
    symbols={["✈", "🌴", "🧳", "🗺", "⛵"]}
  />
);

export const ZEN_BRAND: Brand = { Header: ZenHeader, Outro: ZenContact, Background: ZenBackground, highlight: ZEN.lime, music: "music/playful.wav" };

const shotsOf = (s: MarathonStep): Shot[] =>
  s.shots ?? (s.clip ? [{ kind: "web", clip: s.clip }] : s.visual ? [{ kind: "postcard", C: s.visual }] : []);

// Hard cut: the new shot slams in sideways with motion blur and a white flash.
const Whip: React.FC<{ dir: number; children: React.ReactNode }> = ({ dir, children }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, 5], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          translate: `${dir * t * 45}% 0px`,
          filter: t > 0.01 ? `blur(${t * 26}px)` : undefined,
          scale: String(1 + t * 0.08),
        }}
      >
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(frame, [0, 4], [0.65, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

// Builds one marathon video: hard-cut shots (maps, characters, planes, the website…),
// synced captions, the voice, ducked music and the contact outro.
export const makeMarathonVideo = ({
  voice,
  voiceFolder,
  steps,
  label,
  rate,
  brand = ZEN_BRAND,
}: {
  voice: VoiceManifest;
  voiceFolder: string; // public/voiceover/<voiceFolder>/escena-N.mp3
  steps: MarathonStep[];
  label: string; // the pill under the brand name, e.g. "Cruceros"
  rate: number; // voice playback speed (pitch preserved)
  brand?: Brand;
}) => {
  const seconds = steps.map((_, i) => voice.seconds[i] ?? 3);
  // The last step (the outro) stays 3 s longer after the voice ends, so the video does not
  // cut off abruptly and people can read the contact or take a screenshot.
  const durations = seconds.map((s, i) => Math.ceil((s / rate) * FPS) + VOICE_DELAY + TAIL + (i === steps.length - 1 ? END_HOLD : 0));
  const total = durations.reduce((a, b) => a + b, 0);
  const starts = durations.map((_, i) => durations.slice(0, i).reduce((a, b) => a + b, 0));

  // Split every step into its shots by weight.
  const plan = steps.map((step, i) => {
    const shots = shotsOf(step);
    const w = shots.reduce((a, s) => a + (s.weight ?? 1), 0);
    let at = 0;
    return shots.map((shot, k) => {
      const len = k === shots.length - 1 ? durations[i] - at : Math.round((durations[i] * (shot.weight ?? 1)) / w);
      const item = { shot, from: at, len };
      at += len;
      return item;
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
    const open = windows.reduce(
      (level, [a, b]) => Math.min(level, interpolate(f, [a - 6, a, b, b + 8], [1, 0, 0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
      1,
    );
    const fade = interpolate(f, [0, 10, total - 45, total - 1], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (0.1 + 0.22 * open) * fade;
  };

  let cut = 0;
  const renderShot = (shot: Shot, len: number) => {
    switch (shot.kind) {
      case "web":
        return <WebClip frames={len} {...shot.clip} />;
      case "scene":
        return <shot.C />;
      case "postcard":
        return (
          <Postcard>
            <shot.C />
          </Postcard>
        );
      case "map":
        return <MapShot frames={len} {...shot.map} />;
    }
  };

  const Component: React.FC = () => (
    <AbsoluteFill>
      <brand.Background />
      <Series>
        {steps.map((step, i) => (
          <Series.Sequence key={step.name} name={step.name} durationInFrames={durations[i]}>
            {plan[i].length === 0 ? (
              <Whip dir={1}>
                <brand.Outro />
              </Whip>
            ) : (
              plan[i].map(({ shot, from, len }, k) => (
                <Sequence key={k} name={`${step.name} · ${shot.kind}`} from={from} durationInFrames={len} layout="absolute-fill">
                  <Whip dir={cut++ % 2 ? -1 : 1}>{renderShot(shot, len)}</Whip>
                </Sequence>
              ))
            )}
          </Series.Sequence>
        ))}
      </Series>
      <brand.Header label={label} />

      <Captions words={words} fps={FPS} highlight={brand.highlight} boxed boxBg={brand.captionBox} />

      <Audio name="Música de fondo" src={staticFile(brand.music)} loop volume={musicVolume} />
      {/* a swoosh on every hard cut */}
      {plan.flatMap((shots, i) =>
        (shots.length ? shots : [{ from: 0 }]).map(({ from }, k) => (
          <Sequence key={`sfx-${i}-${k}`} name="SFX cut" from={starts[i] + from} durationInFrames={10} layout="none">
            <Audio src={staticFile(i === steps.length - 1 ? "sfx/notify_2.wav" : "sfx/swipe_1.wav")} volume={0.3} />
          </Sequence>
        )),
      )}
      {seconds.map((s, i) => (
        <Sequence key={`voz-${i}`} name={`Voz ${steps[i].name}`} from={starts[i] + VOICE_DELAY} durationInFrames={Math.ceil((s / rate) * FPS) + 2} layout="none">
          <Audio src={staticFile(`voiceover/${voiceFolder}/escena-${i + 1}.mp3`)} playbackRate={rate} preservePitch volume={1} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );

  return { Component, total };
};
