import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Logo } from "../../components/Logo";
import { sans, serif } from "../../fonts";
import { Ship } from "../components/Ship";
import { Waves } from "../components/Waves";

// 8. Llamada a la acción: una pregunta para que el público comente + contacto.
export const CruiseCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = frame > 120 ? 1 + 0.04 * Math.sin((frame - 120) / 5) : 1;

  return (
    <AbsoluteFill
      name="Cruise CTA"
      style={{
        background: "transparent",
        alignItems: "center",
        padding: "150px 70px 0",
        gap: 36,
        fontFamily: sans,
        textAlign: "center",
      }}
    >
      <Interactive.Div
        name="Question"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 104,
          lineHeight: 1.02,
          color: "#0A3D62",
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
        ¿Cuál te sorprendió <span style={{ color: "#FF6B4A" }}>más</span>?
      </Interactive.Div>

      <div style={{ display: "flex", gap: 26 }}>
        {[1, 2, 3, 4].map((n, i) => {
          const at = 14 + i * 7;
          const pop = interpolate(frame, [at, at + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 9 }),
          });
          const bounce = frame > 60 ? Math.max(0, Math.sin((frame - 60) / 6 - i * 0.9)) * -16 : 0;
          return (
            <div
              key={n}
              style={{
                width: 150,
                height: 150,
                borderRadius: 34,
                background: n === 4 ? "#FF6B4A" : "#0A3D62",
                color: "#FFFFFF",
                fontFamily: serif,
                fontWeight: 800,
                fontSize: 84,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 16px 34px rgba(10,61,98,0.3)",
                opacity: pop,
                scale: String(0.5 + 0.5 * pop),
                translate: `0px ${bounce}px`,
              }}
            >
              {n}
            </div>
          );
        })}
      </div>

      <Interactive.Div
        name="Comment"
        style={{
          fontSize: 56,
          fontWeight: 800,
          color: "#0A3D62",
          opacity: interpolate(frame, [44, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${frame > 54 ? Math.sin(frame / 5) * 8 : 0}px`,
        }}
      >
        Déjalo en los comentarios 👇
      </Interactive.Div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 30,
          marginTop: 20,
          background: "rgba(255,255,255,0.85)",
          borderRadius: 40,
          padding: "26px 34px",
          boxShadow: "0 20px 50px rgba(10,61,98,0.18)",
          opacity: interpolate(frame, [110, 122], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [110, 128], ["0px 80px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <Logo size={190} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 14 }}>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#2D4D5E", textAlign: "left" }}>
            ¿Tu primer crucero?
            <br />
            Un asesor real te ayuda
          </div>
          <div
            style={{
              background: "#0A3D62",
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "18px 40px",
              fontSize: 46,
              fontWeight: 700,
              scale: String(pulse),
            }}
          >
            Escríbenos 🛳️
          </div>
        </div>
      </div>
      <div
        style={{
          fontSize: 40,
          fontWeight: 600,
          color: "#2D4D5E",
          opacity: interpolate(frame, [130, 142], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span style={{ fontWeight: 800, color: "#0A3D62" }}>Zen Travel Medellín</span> · Link en el perfil
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0 }}>
        <Waves height={340} colors={["#5BB8E0", "#2E86C1", "#0A3D62"]} />
      </div>
      <Interactive.Div
        name="Ship"
        style={{
          position: "absolute",
          bottom: 190,
          left: 0,
          translate: interpolate(frame, [0, 330], ["-480px 0px", "1100px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Ship width={340} />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
