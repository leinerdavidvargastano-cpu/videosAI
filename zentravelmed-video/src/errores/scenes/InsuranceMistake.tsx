import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Person } from "../../components/Person";
import { NumberBadge } from "../../crucero/components/NumberBadge";
import { sans, serif } from "../../fonts";
import { Receipt } from "../components/Illustrations";

// 7. Error 3: viajar sin seguro. El recibo del hospital no para de crecer.
export const InsuranceMistake: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (at: number) =>
    interpolate(frame, [at, at + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.spring({ damping: 12 }),
    });

  return (
    <AbsoluteFill name="Insurance mistake" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <NumberBadge n={3} top={60} label="ERROR" color="#E53935" />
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
          fontSize: 96,
          lineHeight: 1.05,
          color: "#FFFFFF",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Viajar <span style={{ color: "#FF8F6B" }}>sin seguro</span>
      </Interactive.Div>

      <div style={{ position: "absolute", top: 400, right: 70, opacity: pop(20), rotate: "3deg" }}>
        <Receipt startAt={80} width={600} />
      </div>

      <Interactive.Div
        name="Worried traveler"
        style={{
          position: "absolute",
          top: 860,
          left: 40,
          translate: interpolate(frame, [20, 40], ["-500px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
          }),
        }}
      >
        <Person size={280} mood="frustrated" shirt="#3D7BD9" skin="#E7B58C" hair="#3A2618" />
      </Interactive.Div>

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
          opacity: pop(230),
          scale: String(0.8 + 0.2 * pop(230)),
        }}
      >
        🛡️ Viaja siempre con seguro
      </Interactive.Div>
    </AbsoluteFill>
  );
};
