// Reusable effects from aprendiendo-a-hacer-mejores-videos.md (the 16 effects), 2026-12-01.
// Every effect is driven by useCurrentFrame(), so renders are deterministic.
//   CommentBubble  (16 comment bubble)   BeforeAfter (13 before + after)
//   DepthScatter   (15 depth scatter)    Label3D     (12 sticky text, a label that follows a 3D object)
//   FovRig/vertigo (03 vertigo)          PhoneMockup + ChatBubble (05 phone mockup)
//   HeadlineWall   (01 headline wall)    FrameBreak helpers live in the videos (10 frame break)
import React, { useMemo } from "react";
import { useThree } from "@react-three/fiber";
import { Easing, interpolate, random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { sans } from "../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const INK = "#14141C";
export type V3 = [number, number, number];

// ---------- 16 · Comment bubble ----------
// A TikTok/Instagram-style comment that pops in: avatar, user name and the question.
export const CommentBubble: React.FC<{ text: string; user?: string; x?: number; y: number; at?: number; color?: string; tilt?: number; width?: number }> = ({
  text,
  user = "usuario",
  x = 540,
  y,
  at = 0,
  color = "#FE2C55",
  tilt = -2,
  width = 860,
}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 10], [0, 1], { ...clamp, easing: back });
  const float = Math.sin((f - at) / 14) * 6;
  return (
    <div style={{ position: "absolute", left: x, top: y + float, translate: "-50% -50%", scale: String(p), rotate: `${tilt}deg`, width, display: "flex", gap: 22, alignItems: "flex-start", background: "#FFFFFF", borderRadius: 34, padding: "26px 30px", boxShadow: "0 24px 60px rgba(0,0,0,0.35)" }}>
      <div style={{ width: 86, height: 86, borderRadius: 43, flexShrink: 0, background: `linear-gradient(135deg, ${color}, #25F4EE)` }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#8A8B91" }}>@{user}</div>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK, lineHeight: 1.12 }}>{text}</div>
      </div>
      <div style={{ position: "absolute", right: 26, bottom: 18, fontSize: 40, color, opacity: interpolate(f, [at + 14, at + 20], [0, 1], clamp) }}>♥</div>
    </div>
  );
};

// ---------- 13 · Before + after ----------
// Two layers and a handle that sweeps across: `after` is revealed from the left.
export const BeforeAfter: React.FC<{ before: React.ReactNode; after: React.ReactNode; labelBefore: string; labelAfter: string; at?: number; dur?: number; to?: number }> = ({
  before,
  after,
  labelBefore,
  labelAfter,
  at = 6,
  dur = 30,
  to = 0.5,
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const x = 1080 * p;
  const label = (t: string, left: boolean, bg: string) => (
    <div style={{ position: "absolute", top: 1180, [left ? "left" : "right"]: 40, background: bg, color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 46, padding: "10px 26px", borderRadius: 16 }}>{t}</div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", inset: 0 }}>{before}</div>
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${1080 - x}px 0 0)` }}>{after}</div>
      {label(labelBefore, false, "#E5412D")}
      {p > 0.02 ? label(labelAfter, true, "#1E9E5A") : null}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: x - 5, width: 10, background: "#FFFFFF", boxShadow: "0 0 30px rgba(0,0,0,0.5)" }} />
      <div style={{ position: "absolute", top: 960, left: x, translate: "-50% -50%", width: 110, height: 110, borderRadius: 55, background: "#FFFFFF", boxShadow: "0 10px 30px rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 46, color: INK }}>⇆</div>
    </div>
  );
};

// ---------- 15 · Depth scatter ----------
// Items float at several depths: near ones are big, blurred and fast; far ones small, sharp and slow.
export const DepthScatter: React.FC<{ items: React.ReactNode[]; count?: number; seed?: string; front?: boolean }> = ({ items, count = 16, seed = "ds", front }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, k) => {
        const z = random(`${seed}z${k}`); // 0 far … 1 near
        if (front && z < 0.6) return null;
        if (!front && z >= 0.6) return null;
        const size = 60 + z * 200;
        const speed = 0.4 + z * 2.2;
        const x = ((random(`${seed}x${k}`) * 1300 + f * speed) % 1300) - 110;
        const y = 200 + random(`${seed}y${k}`) * 1500 + Math.sin(f / 20 + k) * 30 * z;
        return (
          <div key={k} style={{ position: "absolute", left: x, top: y, fontSize: size, translate: "-50% -50%", rotate: `${(f * (k % 2 ? 1 : -1) * 0.6 + k * 40) % 360}deg`, filter: `blur(${Math.max(0, (z - 0.55) * 18)}px)`, opacity: 0.55 + z * 0.45 }}>
            {items[k % items.length]}
          </div>
        );
      })}
    </div>
  );
};

// ---------- 12 · Sticky text (3D) ----------
// A label drawn on a canvas and shown as a sprite: put it inside the same <group> as a moving object
// and it follows it, always facing the camera.
export const Label3D: React.FC<{ text: string; position: V3; bg?: string; color?: string; scale?: number }> = ({ text, position, bg = "#FFFFFF", color = INK, scale = 0.45 }) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 256;
    const g = c.getContext("2d") as CanvasRenderingContext2D;
    g.font = `800 120px ${sans}, sans-serif`;
    const w = Math.min(1000, g.measureText(text).width + 120);
    const x0 = (1024 - w) / 2;
    g.fillStyle = bg;
    g.beginPath();
    g.roundRect(x0, 40, w, 176, 60);
    g.fill();
    g.fillStyle = color;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 512, 132);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [text, bg, color]);
  return (
    <sprite position={position} scale={[scale * 4, scale, 1]} renderOrder={10}>
      <spriteMaterial map={tex} depthTest={false} transparent />
    </sprite>
  );
};

// ---------- 03 · Vertigo (dolly zoom) ----------
// Put <FovRig fov={…}/> inside a <World>. vertigo() moves the camera back while narrowing the lens so
// the subject keeps its size and the background stretches.
export const FovRig: React.FC<{ fov: number }> = ({ fov }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.fov = fov;
  camera.updateProjectionMatrix();
  return null;
};
export const vertigo = (f: number, d0: number, d1: number, frames: number, subjectHeight = 2.2) => {
  const t = interpolate(f, [0, frames], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const d = d0 + (d1 - d0) * t;
  const fov = (2 * Math.atan(subjectHeight / 2 / d) * 180) / Math.PI * 1.9;
  return { d, fov };
};

// ---------- 05 · Phone mockup + chat ----------
export const PhoneMockup: React.FC<{ x?: number; y?: number; scale?: number; tilt?: number; children: React.ReactNode; header?: React.ReactNode }> = ({ x = 540, y = 900, scale = 1, tilt = 0, children, header }) => (
  <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(scale), transform: `perspective(1600px) rotateY(${tilt}deg)`, width: 620, height: 1200, borderRadius: 80, background: "#111214", padding: 22, boxShadow: "0 50px 100px rgba(0,0,0,0.5), inset 0 0 0 4px #2A2B30" }}>
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 60, overflow: "hidden", background: "#ECE5DD" }}>
      <div style={{ height: 150, background: "#075E54", display: "flex", alignItems: "flex-end", padding: "0 26px 22px", gap: 18, color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 36 }}>{header}</div>
      <div style={{ position: "absolute", top: 18, left: "50%", translate: "-50% 0", width: 160, height: 34, borderRadius: 17, background: "#111214" }} />
      <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 18 }}>{children}</div>
    </div>
  </div>
);
export const ChatBubble: React.FC<{ text: string; me?: boolean; at: number; typing?: boolean }> = ({ text, me, at, typing }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: back });
  const n = typing ? Math.max(1, Math.floor((f - at) * 1.6)) : text.length;
  return (
    <div style={{ alignSelf: me ? "flex-end" : "flex-start", maxWidth: "82%", background: me ? "#DCF8C6" : "#FFFFFF", borderRadius: 22, padding: "16px 22px", fontFamily: sans, fontWeight: 700, fontSize: 36, color: INK, boxShadow: "0 3px 8px rgba(0,0,0,0.12)", scale: String(p), transformOrigin: me ? "right bottom" : "left bottom" }}>
      {text.slice(0, n)}
      <span style={{ marginLeft: 12, fontSize: 22, color: "#7A8B8C" }}>{me ? "✓✓" : ""}</span>
    </div>
  );
};

// ---------- 01 · Headline wall ----------
export const HeadlineWall: React.FC<{ cards: { text: string; color: string }[]; at?: number; every?: number; top?: number }> = ({ cards, at = 0, every = 5, top = 640 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, height: 900 }}>
      {cards.map((c, k) => {
        const a = at + k * every;
        const p = interpolate(f, [a, a + 10], [0, 1], { ...clamp, easing: back });
        const col = k % 2;
        const row = Math.floor(k / 2);
        return (
          <div key={c.text} style={{ position: "absolute", left: col ? 560 : 80, top: row * 190 + (col ? 60 : 0), width: 440, padding: "26px 20px", background: "#FFFFFF", borderRadius: 24, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 64, color: c.color, boxShadow: `0 10px 0 ${c.color}, 0 24px 50px rgba(0,0,0,0.3)`, scale: String(p), rotate: `${(random(`hw${k}`) - 0.5) * 8}deg`, opacity: p > 0 ? 1 : 0 }}>
            {c.text}
          </div>
        );
      })}
    </div>
  );
};
