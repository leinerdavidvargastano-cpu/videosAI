// Own entry for the Zen Travel video «planear un paseo por tu cuenta» (2026-12-09), so it can be rendered
// without touching src/Root.tsx, which other sessions are editing. To move it into the main Studio later,
// copy these two lines into Root.tsx.
import React from "react";
import { Composition, Still } from "remotion";
import { withCover } from "./tanosoft/serie/Miniatura";
import { MiniZenPaseo, ZenPaseo } from "./marathon/paseo";

export const RootPaseo: React.FC = () => (
  <>
    <Composition id="Zen-Paseo" component={withCover(ZenPaseo.Component, MiniZenPaseo)} width={1080} height={1920} fps={30} durationInFrames={ZenPaseo.total} />
    <Still id="Miniatura-Zen-Paseo" component={MiniZenPaseo} width={1080} height={1920} />
  </>
);
