// Writes a video's sound-effect cue list (seconds + Real SFX kind) as JSON, for the Real SFX skill.
// The composition carries the list in its defaultProps.cues (the component ignores it).
//   node scripts/export-cues.mjs <bundle dir> <composition id> <out.json> [chrome path]
import { selectComposition } from "@remotion/renderer";
import { writeFileSync } from "node:fs";
const [serveUrl, id, out, browserExecutable] = process.argv.slice(2);
const comp = await selectComposition({ serveUrl, id, browserExecutable, chromeMode: "chrome-for-testing", inputProps: {} });
const cues = [...(comp.defaultProps.cues ?? comp.props.cues ?? [])]
  .sort((a, b) => a.t - b.t)
  .map((c) => ({ ...c, t: Math.round(c.t * 1000) / 1000 }));
writeFileSync(out, JSON.stringify(cues, null, 1));
console.log(`${cues.length} cues -> ${out}`);
