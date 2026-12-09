// PixelFX (patch-gg/pixelfx) inside Remotion. Remotion may render any frame on its own and in
// several tabs at once, so the effect is played from its frame 0 up to the current frame with a
// fixed step (1/30 s) and a fixed seed: frame N always looks the same. The tiny pixel canvas is
// scaled up with image-rendering: pixelated, and its background stays transparent.
import React, { useLayoutEffect, useRef } from "react";
import { useCurrentFrame } from "remotion";
import { clearFrame, composite, createFrame, createFx } from "pixelfx";

export const PixelFx: React.FC<{
  fx: { meta: { size: [number, number]; origin: [number, number] } };
  opts?: Record<string, unknown>;
  at?: number; // frame of the shot where the effect starts
  scale?: number;
  x: number; // centre of the effect on screen (px)
  y: number;
  speed?: number;
}> = ({ fx, opts, at = 0, scale = 6, x, y, speed = 1 }) => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  const [w, h] = fx.meta.size;
  const [ox, oy] = fx.meta.origin;
  const steps = Math.max(0, Math.floor((f - at) * speed));
  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const frame = createFrame(w, h);
    const img = ctx.createImageData(w, h);
    if (f >= at) {
      const e = createFx(fx, { x: ox, y: oy, ...opts });
      for (let i = 0; i < steps; i++) e.update(1 / 30);
      clearFrame(frame);
      e.draw(frame, "back");
      e.draw(frame, "front");
      composite(frame, img.data, null);
    }
    ctx.putImageData(img, 0, 0);
  }, [f, at, steps, fx, opts, w, h, ox, oy]);
  return (
    <canvas
      ref={ref}
      width={w}
      height={h}
      style={{ position: "absolute", left: x - ox * scale, top: y - oy * scale, width: w * scale, height: h * scale, imageRendering: "pixelated" }}
    />
  );
};
