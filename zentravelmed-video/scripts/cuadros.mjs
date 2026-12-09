// Renders loose frames of a composition into a folder, to review them before the final render.
//   node scripts/cuadros.mjs <composición> <carpeta> <cuadro1,cuadro2,...|cada:N> [escala]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const [id, out, list, scale = "0.4"] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
// ENTRY=src/index-paseo.ts for a video with its own entry; GL=angle for 3D scenes.
const serveUrl = await bundle({ entryPoint: join(process.cwd(), process.env.ENTRY ?? "src/index.ts") });
const chromiumOptions = process.env.GL ? { gl: process.env.GL } : {};
const composition = await selectComposition({ serveUrl, id });
const frames = list.startsWith("cada:")
  ? Array.from({ length: Math.floor(composition.durationInFrames / Number(list.slice(5))) + 1 }, (_, k) => k * Number(list.slice(5)))
  : list.split(",").map(Number);
for (const frame of frames) {
  if (frame >= composition.durationInFrames) continue;
  await renderStill({ serveUrl, composition, frame, output: join(out, `f${String(frame).padStart(5, "0")}.jpg`), imageFormat: "jpeg", scale: Number(scale), chromiumOptions });
  process.stdout.write(`${frame} `);
}
console.log("\nlisto");
