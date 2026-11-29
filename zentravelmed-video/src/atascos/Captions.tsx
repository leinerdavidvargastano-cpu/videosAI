import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { sans } from "../fonts";

export type Word = { w: string; start: number; end: number }; // seconds on the video timeline

// TikTok-style captions: 3 words at a time, the word being spoken in yellow and popping.
export const Captions: React.FC<{ words: Word[]; fps: number; highlight?: string; boxed?: boolean; boxBg?: string }> = ({ words, fps, highlight = "#FFD400", boxed = false, boxBg = "rgba(8,30,18,0.72)" }) => {
  const frame = useCurrentFrame();
  const t = frame / fps;
  const idx = words.findIndex((w) => t >= w.start - 0.05 && t < w.end + 0.15);
  // Keep the last word on screen until the next one starts.
  const current = idx >= 0 ? idx : words.reduce((last, w, i) => (w.start <= t ? i : last), -1);
  if (current < 0) return null;
  if (t > words[current].end + 0.6) return null; // silence: hide
  const chunkStart = current - (current % 3);
  const chunk = words.slice(chunkStart, chunkStart + 3);

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 300,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 22px",
        fontFamily: sans,
        fontWeight: 900,
        fontSize: 84,
        lineHeight: 1.15,
        textAlign: "center",
        // Optional dark capsule so captions read on light scenes too.
        ...(boxed ? { left: 90, right: 90, background: boxBg, borderRadius: 40, padding: "18px 26px" } : {}),
      }}
    >
      {chunk.map((w, i) => {
        const k = chunkStart + i;
        const active = k === current;
        const pop = interpolate(t, [w.start, w.start + 0.12], [1.25, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });
        return (
          <span
            key={k}
            style={{
              color: active ? highlight : "#FFFFFF",
              WebkitTextStroke: "3px #000000",
              paintOrder: "stroke fill",
              textShadow: "0 8px 24px rgba(0,0,0,0.6)",
              scale: active ? String(pop) : "1",
              opacity: k <= current ? 1 : 0.55,
            }}
          >
            {w.w}
          </span>
        );
      })}
    </div>
  );
};
