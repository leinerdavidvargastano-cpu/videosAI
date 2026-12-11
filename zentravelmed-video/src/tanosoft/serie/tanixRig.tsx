// TANIX rig: the standing pose of the user's sheet cut into head, torso, arms and legs
// (public/tanix/rig/*.png, all on the same 157×343 canvas). Every video frame is drawn again on a
// small canvas at sprite resolution with nearest-neighbour transforms and scaled up "pixelated":
// a real frame-by-frame run cycle and a pixel mouth that opens with the loudness of the voice.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";

const PARTS = ["head", "head-nomouth", "torso", "armL", "armR", "legL", "legR"] as const;
type Part = (typeof PARTS)[number];
const SW = 157;
const SH = 343;
const PAD = 24; // room around the sprite for swinging arms and bounces
const CW = SW + PAD * 2;
const CH = SH + PAD * 2;
const HIP = 250; // y where the legs hang from
const FEET = 343;
const SHOULDER_L: [number, number] = [34, 160];
const SHOULDER_R: [number, number] = [123, 160];
const NECK: [number, number] = [79, 136];
const MOUTH: [number, number] = [79, 113];

let cache: Record<Part, HTMLImageElement> | null = null;
let loading: Promise<Record<Part, HTMLImageElement>> | null = null;
const loadParts = () => {
  if (cache) return Promise.resolve(cache);
  if (!loading) {
    loading = Promise.all(
      PARTS.map(
        (p) =>
          new Promise<[Part, HTMLImageElement]>((res, rej) => {
            const i = new Image();
            i.onload = () => res([p, i]);
            i.onerror = rej;
            i.src = staticFile(`tanix/rig/${p}.png`);
          }),
      ),
    ).then((list) => {
      cache = Object.fromEntries(list) as Record<Part, HTMLImageElement>;
      return cache;
    });
  }
  return loading;
};

// Pixel mouth: an ellipse filled pixel by pixel (no smoothing) with teeth and tongue.
const drawMouth = (ctx: CanvasRenderingContext2D, cx: number, cy: number, open: number) => {
  const w = Math.round(9 + 9 * open);
  const h = Math.max(3, Math.round(2 + 9 * open));
  const rx = w / 2;
  const ry = h / 2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = (x + 0.5 - rx) / rx;
      const ny = (y + 0.5 - ry) / ry;
      const d = nx * nx + ny * ny;
      if (d > 1) continue;
      let c = "#6B1018";
      if (d > 0.62) c = "#2A0608"; // outline
      else if (open > 0.4 && y <= 1 + Math.round(open)) c = "#FFFFFF"; // teeth
      else if (open > 0.55 && y >= h - 2 - Math.round(open * 2)) c = "#E8607A"; // tongue
      ctx.fillStyle = c;
      ctx.fillRect(Math.round(cx - rx) + x, Math.round(cy - ry) + y, 1, 1);
    }
  }
};

export type RigMode = "run" | "idle";

// x, y = centre of the feet on screen; s = whole-number scale.
export const TanixRig: React.FC<{ frame: number; mode: RigMode; open: number; x: number; y: number; s?: number; speed?: number }> = ({ frame, mode, open, x, y, s = 3, speed = 1 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [parts, setParts] = useState<Record<Part, HTMLImageElement> | null>(cache);
  const [handle] = useState(() => (cache ? null : delayRender("tanix-rig")));
  useLayoutEffect(() => {
    if (parts) return;
    loadParts().then((p) => {
      setParts(p);
      if (handle !== null) continueRender(handle);
    });
  }, [parts, handle]);

  useLayoutEffect(() => {
    const c = ref.current;
    if (!c || !parts) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, CW, CH);

    const run = mode === "run";
    const ph = (frame * speed * Math.PI * 2) / 16; // one stride = 16 frames
    const sin = Math.sin(ph);
    // body height: two bounces per stride when running, slow breathing when still
    const bob = run ? -Math.round(Math.abs(Math.sin(ph)) * 6) : Math.round(Math.sin(frame / 12) * 1.5);
    const liftL = run ? Math.max(0, sin) : 0;
    const liftR = run ? Math.max(0, -sin) : 0;
    const armA = run ? sin * 0.08 : Math.sin(frame / 18) * 0.04;
    const tilt = run ? Math.sin(ph) * 0.03 : Math.sin(frame / 30) * 0.02;
    const headTilt = run ? Math.sin(ph - 0.6) * 0.05 : Math.sin(frame / 24) * 0.04 + open * 0.02;
    const headBob = run ? Math.round(-Math.abs(Math.sin(ph - 0.5)) * 3) : -Math.round(open * 2);

    const O = (px: number, py: number) => [PAD + px, PAD + py] as const;

    // legs: hang from the (moving) hip; the planted leg stretches to the floor, the other one lifts
    const drawLeg = (img: HTMLImageElement, lift: number) => {
      const hipY = HIP + bob;
      const footY = FEET - Math.round(lift * 24);
      const hScale = (footY - hipY) / (FEET - HIP);
      ctx.save();
      const [ox, oy] = O(0, hipY);
      ctx.translate(ox, oy);
      ctx.scale(1, hScale);
      ctx.drawImage(img, 0, HIP, SW, FEET - HIP, -PAD + PAD, 0, SW, FEET - HIP);
      ctx.restore();
    };
    drawLeg(parts.legL, liftL);
    drawLeg(parts.legR, liftR);

    // upper body rotates a little around the hip centre
    ctx.save();
    const [hx, hy] = O(79, HIP + bob);
    ctx.translate(hx, hy);
    ctx.rotate(tilt);
    ctx.translate(-hx, -hy);
    ctx.translate(0, bob);
    ctx.drawImage(parts.torso, PAD, PAD);
    // an arm swinging forward looks shorter from the front (foreshortening) and opens a little
    const drawArm = (img: HTMLImageElement, [sx, sy]: [number, number], a: number, fwd: number) => {
      ctx.save();
      const [px, py] = O(sx, sy);
      ctx.translate(px, py);
      ctx.rotate(a);
      ctx.scale(1, 1 - 0.3 * fwd);
      ctx.translate(-px, -py);
      ctx.drawImage(img, PAD, PAD);
      ctx.restore();
    };
    drawArm(parts.armL, SHOULDER_L, armA + (run ? 0.18 * Math.max(0, -sin) : 0), run ? Math.max(0, -sin) : 0);
    drawArm(parts.armR, SHOULDER_R, armA - (run ? 0.18 * Math.max(0, sin) : 0), run ? Math.max(0, sin) : 0);
    // head on the neck
    ctx.save();
    const [nx, ny] = O(NECK[0], NECK[1]);
    ctx.translate(nx, ny + headBob);
    ctx.rotate(headTilt);
    ctx.translate(-nx, -ny);
    const talking = open > 0.12;
    ctx.drawImage(talking ? parts["head-nomouth"] : parts.head, PAD, PAD);
    if (talking) drawMouth(ctx, PAD + MOUTH[0], PAD + MOUTH[1], open);
    ctx.restore();
    ctx.restore();
  }, [parts, frame, mode, open, speed]);

  return (
    <canvas
      ref={ref}
      width={CW}
      height={CH}
      style={{ position: "absolute", left: x - (CW * s) / 2, top: y - (PAD + FEET) * s, width: CW * s, height: CH * s, imageRendering: "pixelated" }}
    />
  );
};
