import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Person } from "../../components/Person";
import { sans, serif } from "../../fonts";
import { CMYK, EdayContact, EdayLogo } from "../components/Copier";

const options = [
  { text: "😍 Mi mejor amiga", color: CMYK.c },
  { text: "😤 Mi peor enemiga", color: CMYK.m },
];

// 8. Llamada a la acción: pregunta al público + tarjeta de EdayCopy Digital.
export const EdayCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = frame > 230 ? 1 + 0.04 * Math.sin((frame - 230) / 5) : 1;

  return (
    <AbsoluteFill
      name="EdayCopy CTA"
      style={{ background: "transparent", alignItems: "center", padding: "140px 70px 0", gap: 32, fontFamily: sans, textAlign: "center" }}
    >
      <Interactive.Div
        name="Question"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 86,
          lineHeight: 1.05,
          color: CMYK.k,
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 16], [1.3, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        En tu oficina, la fotocopiadora es…
      </Interactive.Div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, width: 760 }}>
        {options.map((o, i) => {
          const at = 18 + i * 10;
          const p = interpolate(frame, [at, at + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 11 }),
          });
          return (
            <div
              key={o.text}
              style={{
                background: o.color,
                color: "#FFFFFF",
                borderRadius: 30,
                padding: "26px 30px",
                fontSize: 58,
                fontWeight: 800,
                boxShadow: "0 14px 34px rgba(0,0,0,0.18)",
                opacity: p,
                translate: `${(1 - p) * (i === 0 ? -260 : 260)}px 0px`,
              }}
            >
              {o.text}
            </div>
          );
        })}
      </div>

      <Interactive.Div
        name="Comment"
        style={{
          fontSize: 52,
          fontWeight: 800,
          color: CMYK.k,
          opacity: interpolate(frame, [44, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${frame > 54 ? Math.sin(frame / 5) * 8 : 0}px`,
        }}
      >
        Cuéntamelo en los comentarios 👇
      </Interactive.Div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          marginTop: 10,
          width: 860,
          background: "#FFFFFF",
          borderRadius: 40,
          padding: "30px 34px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
          borderTop: `14px solid ${CMYK.c}`,
          opacity: interpolate(frame, [210, 222], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [210, 228], ["0px 80px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ scale: String(pulse) }}>
          <EdayLogo width={300} />
        </div>
        <EdayContact dark={false} scale={0.92} />
      </div>

      <Interactive.Div
        name="Office worker"
        style={{
          position: "absolute",
          bottom: 10,
          left: 50,
          translate: interpolate(frame, [60, 80], ["-500px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
          }),
        }}
      >
        <Person size={190} mood="happy" shirt={CMYK.m} skin="#E7B58C" hair="#3A2618" />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
