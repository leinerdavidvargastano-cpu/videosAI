import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Person } from "../../components/Person";
import { sans, serif } from "../../fonts";

// 2. Introducción: la promesa de 3 errores, y el 3 queda en misterio.
export const ThreeMistakesIntro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Three mistakes intro" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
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
          fontSize: 104,
          lineHeight: 1.03,
          color: "#14292C",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        3 errores de viajeros <span style={{ color: "#FF6B4A" }}>primerizos</span>
      </Interactive.Div>

      <div style={{ position: "absolute", top: 620, display: "flex", gap: 40 }}>
        {["1", "2", "?"].map((n, i) => {
          const at = 18 + i * 14;
          const pop = interpolate(frame, [at, at + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 9 }),
          });
          const wobble = n === "?" && frame > 60 ? Math.sin(frame / 4) * 8 : 0;
          return (
            <div
              key={n}
              style={{
                width: 230,
                height: 230,
                borderRadius: 60,
                background: n === "?" ? "#FF6B4A" : "#14292C",
                color: "#FFFFFF",
                fontFamily: serif,
                fontWeight: 800,
                fontSize: 150,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 24px 50px rgba(0,0,0,0.25)",
                opacity: pop,
                scale: String(0.4 + 0.6 * pop),
                rotate: `${wobble}deg`,
              }}
            >
              {n}
            </div>
          );
        })}
      </div>

      <Interactive.Div
        name="Teaser"
        style={{
          position: "absolute",
          top: 930,
          left: 80,
          right: 80,
          textAlign: "center",
          fontSize: 54,
          fontWeight: 800,
          color: "#14292C",
          opacity: interpolate(frame, [115, 127], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        …y el 3 lo comete muchísima gente 😬
      </Interactive.Div>

      <Interactive.Div
        name="Traveler"
        style={{
          position: "absolute",
          bottom: 80,
          translate: interpolate(frame, [20, 40], ["0px 500px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
          }),
        }}
      >
        <Person size={300} mood="happy" shirt="#2E86C1" skin="#E7B58C" hair="#3A2618" prop="suitcase" />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
