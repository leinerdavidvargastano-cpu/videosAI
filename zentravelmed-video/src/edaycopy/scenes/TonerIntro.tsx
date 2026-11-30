import React from "react";
import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { NumberBadge } from "../../crucero/components/NumberBadge";
import { sans, serif } from "../../fonts";
import { CMYK, TonerMelt } from "../components/Copier";

// 2. Introducción + curiosidad 1: el tóner es polvo que se derrite con calor.
export const TonerIntro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Toner intro" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <NumberBadge n={1} top={60} color={CMYK.m} />
      <Interactive.Div
        name="Title"
        style={{
          position: "absolute",
          top: 200,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 84,
          lineHeight: 1.05,
          color: CMYK.k,
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        El tóner es un <span style={{ color: CMYK.m }}>polvo</span> que se derrite con calor
      </Interactive.Div>
      <div style={{ position: "absolute", top: 560 }}>
        <TonerMelt startAt={10} width={560} />
      </div>
      <Interactive.Div
        name="Teaser"
        style={{
          position: "absolute",
          bottom: 130,
          left: 80,
          right: 80,
          textAlign: "center",
          background: CMYK.k,
          color: "#FFFFFF",
          borderRadius: 34,
          padding: "26px 30px",
          fontSize: 50,
          fontWeight: 800,
          opacity: interpolate(frame, [160, 172], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        3 curiosidades… la 3 te sirve 👀
      </Interactive.Div>
    </AbsoluteFill>
  );
};
