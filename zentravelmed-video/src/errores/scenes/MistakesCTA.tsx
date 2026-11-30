import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Logo } from "../../components/Logo";
import { Person } from "../../components/Person";
import { sans, serif } from "../../fonts";

const options = [
  { n: 1, text: "🛂 Pasaporte" },
  { n: 2, text: "🧳 Maleta" },
  { n: 3, text: "🛡️ Seguro" },
];

// 8. Llamada a la acción: pregunta al público + tarjeta de contacto.
export const MistakesCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = frame > 130 ? 1 + 0.04 * Math.sin((frame - 130) / 5) : 1;

  return (
    <AbsoluteFill
      name="Mistakes CTA"
      style={{ background: "transparent", alignItems: "center", padding: "150px 70px 0", gap: 34, fontFamily: sans, textAlign: "center" }}
    >
      <Interactive.Div
        name="Question"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 98,
          lineHeight: 1.03,
          color: "#14292C",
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
        ¿Cuál de estos errores has <span style={{ color: "#FF6B4A" }}>cometido</span> tú?
      </Interactive.Div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 720 }}>
        {options.map((o, i) => {
          const at = 16 + i * 8;
          const p = interpolate(frame, [at, at + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 11 }),
          });
          return (
            <div
              key={o.n}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 26,
                background: "#FFFFFF",
                borderRadius: 30,
                padding: "18px 26px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                fontSize: 50,
                fontWeight: 800,
                color: "#14292C",
                opacity: p,
                translate: `${(1 - p) * -200}px 0px`,
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 24,
                  background: "#14292C",
                  color: "#FFF",
                  fontFamily: serif,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {o.n}
              </div>
              {o.text}
            </div>
          );
        })}
      </div>

      <Interactive.Div
        name="Comment"
        style={{
          fontSize: 54,
          fontWeight: 800,
          color: "#14292C",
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
          alignItems: "center",
          gap: 28,
          marginTop: 10,
          background: "rgba(255,255,255,0.9)",
          borderRadius: 40,
          padding: "24px 32px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
          opacity: interpolate(frame, [120, 132], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [120, 138], ["0px 80px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <Logo size={180} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#2D4D5E", textAlign: "left" }}>
            Un asesor real revisa
            <br />
            todo esto contigo
          </div>
          <div
            style={{
              background: "#0E5A5F",
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "16px 38px",
              fontSize: 44,
              fontWeight: 700,
              scale: String(pulse),
            }}
          >
            Escríbenos ✈️
          </div>
        </div>
      </div>
      <div
        style={{
          fontSize: 38,
          fontWeight: 600,
          color: "#2D4D5E",
          opacity: interpolate(frame, [140, 152], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span style={{ fontWeight: 800, color: "#0E5A5F" }}>Zen Travel Medellín</span> · Link en el perfil
      </div>

      <Interactive.Div
        name="Happy traveler"
        style={{
          position: "absolute",
          bottom: 20,
          right: 60,
          translate: interpolate(frame, [60, 80], ["500px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
          }),
        }}
      >
        <Person size={200} mood="happy" shirt="#FF6B4A" skin="#C98B5E" hair="#1E140D" prop="suitcase" />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
