import React from "react";
import { Video } from "@remotion/media";
import { Easing, Freeze, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { sans } from "../fonts";
import { ZEN, ZEN_CONTACT } from "./brand";

// Source: the screen recording of the website, 1902×970 at 30 fps.
const SRC_W = 1902;
const SRC_H = 970;
const WIN_W = 980;
const WIN_H = 1040;
const BAR = 64;

export type Focus = { x: number; y: number; zoom: number }; // a point of the recording and how close to get

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// A browser window playing part of the website recording, panning and zooming from one
// focus point to another during the step (the camera "walks" the user through the page).
export const WebClip: React.FC<{ frames: number; from: number; to: number; start: Focus; end: Focus; cursor?: Focus; still?: boolean }> = ({
  frames: durationInFrames,
  still,
  from,
  to,
  start,
  end,
  cursor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Fit the source segment into the step; slow it down rather than cut it short.
  const rate = Math.max(0.3, Math.min(1, ((to - from) * fps) / durationInFrames));
  const t = interpolate(frame, [0, durationInFrames], [0, 1], { ...clamp, easing: Easing.bezier(0.45, 0, 0.25, 1) });
  const zoom = start.zoom + (end.zoom - start.zoom) * t;
  const fx = start.x + (end.x - start.x) * t;
  const fy = start.y + (end.y - start.y) * t;
  const viewH = WIN_H - BAR;
  // Keep the page covering the window.
  const left = Math.min(0, Math.max(WIN_W - SRC_W * zoom, WIN_W / 2 - fx * zoom));
  const top = Math.min(0, Math.max(viewH - SRC_H * zoom, viewH / 2 - fy * zoom));
  const enter = interpolate(frame, [0, 10], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });

  return (
    <div
      style={{
        position: "absolute",
        top: 300,
        left: (1080 - WIN_W) / 2,
        width: WIN_W,
        height: WIN_H,
        borderRadius: 30,
        overflow: "hidden",
        background: "#FFFFFF",
        boxShadow: "0 40px 90px rgba(0,0,0,0.45)",
        opacity: enter,
        scale: String(0.94 + 0.06 * enter),
        fontFamily: sans,
      }}
    >
      {/* browser bar */}
      <div style={{ height: BAR, background: "#EEF1EF", display: "flex", alignItems: "center", gap: 12, padding: "0 22px" }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
        ))}
        <div
          style={{
            flex: 1,
            marginLeft: 16,
            height: 40,
            borderRadius: 20,
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            padding: "0 22px",
            fontSize: 24,
            fontWeight: 600,
            color: "#3C4A42",
          }}
        >
          🔒 {ZEN_CONTACT.web ?? "Zen Travel Medellín"}
        </div>
      </div>
      <div style={{ position: "relative", width: WIN_W, height: viewH, overflow: "hidden", background: ZEN.green }}>
        <div style={{ position: "absolute", left, top, width: SRC_W * zoom, height: SRC_H * zoom }}>
          {/* `still` freezes one moment of the recording (when the page scrolls away too soon) */}
          <Freeze frame={0} active={Boolean(still)}>
            <Video
              src={staticFile("web/zen-web.mp4")}
              trimBefore={Math.round(from * fps)}
              playbackRate={rate}
              muted
              style={{ width: "100%", height: "100%" }}
            />
          </Freeze>
          {cursor && (
            <div
              style={{
                position: "absolute",
                left: cursor.x * zoom - 50,
                top: cursor.y * zoom - 50,
                width: 100,
                height: 100,
                borderRadius: 50,
                border: `8px solid ${ZEN.lime}`,
                boxShadow: `0 0 30px ${ZEN.lime}`,
                scale: String(1 + 0.15 * Math.sin(frame / 4)),
                opacity: interpolate(frame, [durationInFrames * 0.3, durationInFrames * 0.4], [0, 1], clamp),
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};
