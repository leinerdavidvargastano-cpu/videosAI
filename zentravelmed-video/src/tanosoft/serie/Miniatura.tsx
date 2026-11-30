// Thumbnail (cover) for every TanoSoft video: huge title, a 3D hero of the topic, a stamp and the
// logo. Everything important sits in the middle 3:4 area, because profile grids crop top and bottom.
// It is rendered as a PNG to upload as the cover AND used as frame 0 of the video (no white cover).
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { sans, serif } from "../../fonts";
import { T, TanoMark } from "../gitgithub";
import { V3 } from "../led/kit3d";
import { EnvName, World } from "./escenarios";

const INK = "#1B1220";

export const Miniatura: React.FC<{
  env: EnvName;
  title: string[]; // 1–3 short lines
  accent?: number; // which line goes in yellow
  stamp?: string; // tilted stamp under the title
  stampColor?: string;
  cam: V3;
  look: V3;
  ambient?: number;
  children: React.ReactNode; // the 3D hero
}> = ({ env, title, accent = 1, stamp, stampColor = T.rose, cam, look, ambient, children }) => {
  const size = (s: string) => Math.min(230, Math.floor(1560 / Math.max(5, s.length)));
  return (
    <AbsoluteFill>
      <World env={env} cam={cam} look={look} ambient={ambient}>
        {children}
      </World>
      {/* darken the top a little so the title always reads */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(27,18,32,0.45) 0%, rgba(27,18,32,0) 45%)" }} />
      <div style={{ position: "absolute", top: 300, left: 30, right: 30, textAlign: "center" }}>
        {title.map((line, i) => (
          <div
            key={line}
            style={{
              fontFamily: serif,
              fontWeight: 800,
              fontSize: size(line),
              lineHeight: 1.0,
              color: i === accent ? "#F3CF6A" : "#FFFFFF",
              WebkitTextStroke: `${Math.round(size(line) / 12)}px ${INK}`,
              paintOrder: "stroke fill",
              textShadow: "0 16px 40px rgba(0,0,0,0.45)",
              rotate: `${i % 2 ? 1.5 : -1.5}deg`,
            }}
          >
            {line}
          </div>
        ))}
        {stamp ? (
          <div style={{ display: "flex", justifyContent: "center", marginTop: 34 }}>
            <div
              style={{
                fontFamily: sans,
                fontWeight: 700,
                fontSize: 54,
                color: "#FFFFFF",
                background: stampColor,
                border: `6px solid ${INK}`,
                borderRadius: 18,
                padding: "10px 30px",
                rotate: "-4deg",
                boxShadow: "0 14px 30px rgba(0,0,0,0.35)",
              }}
            >
              {stamp}
            </div>
          </div>
        ) : null}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1530, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
        <TanoMark size={86} />
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
          <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: "#FFFFFF", WebkitTextStroke: `7px ${INK}`, paintOrder: "stroke fill" }}>TanoSoft</div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#F3CF6A", WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke fill" }}>Software a tu medida</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Wraps a video so its first frame is the cover: platforms that take frame 0 as the default
// thumbnail show the designed cover instead of a white flash. One frame = 33 ms, nobody sees it.
export const withCover = (Video: React.FC, Cover: React.FC): React.FC => {
  const Wrapped: React.FC = () => (
    <AbsoluteFill>
      <Video />
      <Sequence durationInFrames={1} layout="absolute-fill" name="Portada (fotograma 0)">
        <Cover />
      </Sequence>
    </AbsoluteFill>
  );
  return Wrapped;
};
