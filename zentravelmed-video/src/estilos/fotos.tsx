// Style D · Real photos with animation (user's request, 2026-12-02): what the voice says is shown with a
// real photo from the internet, animated on top. Kit: FotoBg (drone-like move over a full-bleed photo),
// Polaroid (printed photo that drops in with tape, shadow and a handwritten caption), Marker (hand-drawn circle or
// arrow on top of a photo) and Credit (author · licence · source, required by Wikimedia licences).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { sans } from "../fonts";
import { hand, marker } from "./papel";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const FotoBg: React.FC<{ src: string; s0?: number; s1?: number; x0?: number; x1?: number; y0?: number; y1?: number; dur?: number; dim?: number; blur?: number; pos?: string }> = ({
  src,
  s0 = 1.08,
  s1 = 1.22,
  x0 = 0,
  x1 = 0,
  y0 = 0,
  y1 = 0,
  dur = 120,
  dim = 0.15,
  blur = 0,
  pos = "50% 50%",
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={staticFile(src)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(s0 + (s1 - s0) * p), translate: `${x0 + (x1 - x0) * p}% ${y0 + (y1 - y0) * p}%`, filter: blur ? `blur(${blur}px) brightness(0.8)` : undefined }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dim + 0.25}) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 65%, rgba(0,0,0,${dim + 0.2}) 100%)` }} />
    </AbsoluteFill>
  );
};

// A printed photo that drops onto the scene (bounce + settle), with tape and an optional handwritten caption.
export const Polaroid: React.FC<{ src: string; x: number; y: number; w?: number; h?: number; rot?: number; at?: number; caption?: string; seed?: string; from?: "top" | "left" | "right"; pos?: string }> = ({
  src,
  x,
  y,
  w = 520,
  h = 400,
  rot = -4,
  at = 0,
  caption,
  seed = "pol",
  from = "top",
  pos = "50% 50%",
}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: Easing.bezier(0.2, 1.4, 0.4, 1) });
  if (f < at) return null;
  const off = (1 - p) * 1400;
  const dx = from === "left" ? -off : from === "right" ? off : 0;
  const dy = from === "top" ? -off : 0;
  const wob = Math.sin((f - at) / 10 + random(seed) * 6) * 0.8;
  const pad = 18;
  const capH = caption ? 86 : pad;
  return (
    <div style={{ position: "absolute", left: x - w / 2 + dx, top: y - h / 2 + dy, width: w + pad * 2, height: h + pad + capH, rotate: `${rot + (1 - p) * 18 * (random(seed + "r") - 0.5) + wob}deg`, background: "#FFFDF7", padding: `${pad}px ${pad}px 0`, boxShadow: "0 24px 40px rgba(0,0,0,0.45)", borderRadius: 4 }}>
      <Img src={staticFile(src)} style={{ width: w, height: h, objectFit: "cover", objectPosition: pos, display: "block" }} />
      {caption ? <div style={{ height: capH, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: hand, fontWeight: 700, fontSize: 52, color: "#22252B" }}>{caption}</div> : null}
      <div style={{ position: "absolute", left: "50%", top: -22, translate: "-50% 0", width: 170, height: 46, background: "rgba(255,235,160,0.75)", rotate: `${(random(seed + "t") - 0.5) * 14}deg` }} />
    </div>
  );
};

// Hand-drawn marker circle or arrow pointing at something in the photo.
export const Marker: React.FC<{ kind: "circle" | "arrow"; x: number; y: number; w?: number; h?: number; to?: [number, number]; at?: number; color?: string; dur?: number; label?: string }> = ({ kind, x, y, w = 300, h = 200, to, at = 0, color = "#FFD24A", dur = 12, label }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + dur], [0, 1], clamp);
  if (p <= 0) return null;
  const d = `M ${x} ${y} Q ${(x + (to?.[0] ?? x)) / 2 + 60} ${(y + (to?.[1] ?? y)) / 2 - 80} ${to?.[0] ?? x} ${to?.[1] ?? y}`;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {kind === "circle" ? (
          <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2} ry={h / 2} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${p} 1` }} transform={`rotate(-8 ${x + w / 2} ${y + h / 2})`} />
        ) : (
          <path d={d} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${p} 1` }} />
        )}
      </svg>
      {label ? <div style={{ position: "absolute", left: kind === "circle" ? x : x - 20, top: kind === "circle" ? y + h / 2 + 20 : y + 20, fontFamily: marker, fontSize: 56, color, opacity: p, textShadow: "0 3px 8px rgba(0,0,0,0.7)", whiteSpace: "nowrap" }}>{label}</div> : null}
    </>
  );
};

export const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 30, bottom: 40, fontFamily: sans, fontWeight: 600, fontSize: 22, color: "rgba(255,255,255,0.88)", textShadow: "0 2px 6px #000" }}>📷 {text}</div>
);
