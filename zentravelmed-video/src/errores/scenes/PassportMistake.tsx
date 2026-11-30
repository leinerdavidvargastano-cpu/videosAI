import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { NumberBadge } from "../../crucero/components/NumberBadge";
import { sans, serif } from "../../fonts";
import { MonthsCounter, Passport } from "../components/Illustrations";

// 3. Error 1: el pasaporte vence en 4 meses y muchos países piden 6.
export const PassportMistake: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (at: number) =>
    interpolate(frame, [at, at + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.spring({ damping: 12 }),
    });

  return (
    <AbsoluteFill name="Passport mistake" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <NumberBadge n={1} top={60} label="ERROR" color="#E53935" />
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
          fontSize: 88,
          lineHeight: 1.05,
          color: "#FFFFFF",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        No revisar la vigencia del pasaporte
      </Interactive.Div>

      <div style={{ position: "absolute", top: 560, opacity: pop(10), rotate: "-3deg" }}>
        <Passport width={760} />
      </div>

      <div style={{ position: "absolute", top: 1120, display: "flex", gap: 60, alignItems: "center" }}>
        <div style={{ opacity: pop(90), scale: String(0.6 + 0.4 * pop(90)) }}>
          <MonthsCounter startAt={90} from={12} to={4} label="Tu pasaporte" danger />
        </div>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 110, color: "#FFFFFF", opacity: pop(150) }}>&lt;</div>
        <div style={{ opacity: pop(150), scale: String(0.6 + 0.4 * pop(150)) }}>
          <MonthsCounter startAt={150} from={6} to={6} label="Muchos países" danger={false} />
        </div>
      </div>

      <Interactive.Div
        name="Tip"
        style={{
          position: "absolute",
          bottom: 110,
          left: 80,
          right: 80,
          textAlign: "center",
          background: "#2FA36B",
          color: "#FFFFFF",
          borderRadius: 34,
          padding: "28px 30px",
          fontSize: 50,
          fontWeight: 800,
          opacity: pop(250),
          scale: String(0.8 + 0.2 * pop(250)),
        }}
      >
        ✅ Revísalo antes de comprar el vuelo
      </Interactive.Div>
    </AbsoluteFill>
  );
};
