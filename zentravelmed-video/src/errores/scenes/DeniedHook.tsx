import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { FlyingPlane } from "../../components/FlyingPlane";
import { sans, serif } from "../../fonts";
import { Passport, Stamp } from "../components/Illustrations";

// 1. Gancho: el pasaporte recibe el sello "EMBARQUE DENEGADO" y el avión se va sin ti.
export const DeniedHook: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = frame >= 34 && frame < 46 ? Math.sin(frame * 3) * (46 - frame) * 1.2 : 0;

  return (
    <AbsoluteFill name="Denied hook" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <div style={{ position: "absolute", top: 120, left: 0 }}>
        <FlyingPlane width={1080} height={260} from={40} to={90} color="#FFFFFF" />
      </div>
      <Interactive.Div
        name="Passport (digital zoom)"
        style={{
          position: "absolute",
          top: 520,
          translate: `${shake}px 0px`,
          rotate: interpolate(frame, [0, 14], ["-20deg", "-4deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 14, 34, 40], [0.6, 1, 1, 1.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      >
        <Passport width={900} />
      </Interactive.Div>
      {/* Frame break: the stamp is bigger than the passport and spills past it */}
      <div style={{ position: "absolute", top: 700 }}>
        <Stamp at={34} text={"EMBARQUE\nDENEGADO"} color="#E53935" size={92} />
      </div>
      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          bottom: 170,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 100,
          lineHeight: 1.03,
          color: "#FFFFFF",
          textShadow: "0 10px 40px rgba(0,0,0,0.5)",
          opacity: interpolate(frame, [48, 56], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [48, 60], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Este error te deja <span style={{ color: "#FF6B4A" }}>sin viaje</span> ✈️
      </Interactive.Div>
    </AbsoluteFill>
  );
};
