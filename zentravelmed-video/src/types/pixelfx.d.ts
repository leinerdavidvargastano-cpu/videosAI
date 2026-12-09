// pixelfx (github:patch-gg/pixelfx) is plain JavaScript without types: just what our components use.
declare module "pixelfx" {
  export type PixelFrame = { w: number; h: number };
  export type PixelFxInstance = { update: (dt: number) => void; draw: (frame: PixelFrame, layer: "back" | "front") => void; done: () => boolean };
  export function createFrame(w: number, h: number): PixelFrame;
  export function clearFrame(frame: PixelFrame): void;
  export function createFx(module: unknown, options?: Record<string, unknown>): PixelFxInstance;
  export function composite(frame: PixelFrame, out: Uint8ClampedArray, background: unknown): void;
}
declare module "pixelfx/fx/*" {
  export const meta: { size: [number, number]; origin: [number, number]; duration: number };
}
