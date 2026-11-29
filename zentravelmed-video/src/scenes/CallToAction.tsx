import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { FlyingPlane } from "../components/FlyingPlane";
import { Logo } from "../components/Logo";
import { Person } from "../components/Person";
import { sans, serif } from "../fonts";

// 8. Llamada a la acción.
export const CallToAction: React.FC = () => {
  const frame = useCurrentFrame();
  // Gentle pulse on the button after it lands.
  const pulse = frame > 40 ? 1 + 0.04 * Math.sin((frame - 40) / 5) : 1;

  return (
    <AbsoluteFill
      name="Call to action"
      style={{
        background: "transparent",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 90px 300px",
        gap: 48,
        fontFamily: sans,
        textAlign: "center",
      }}
    >
      <Interactive.Div
        name="Logo"
        style={{
          borderRadius: "50%",
          boxShadow: "0 24px 60px rgba(11,74,54,0.35)",
          borderWidth: 8,
          borderStyle: "solid",
          borderColor: "#FFFFFF",
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 18], [0.6, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        <Logo size={340} />
      </Interactive.Div>
      <Interactive.Div
        name="Headline"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 118,
          lineHeight: 1.02,
          color: "#0E3B40",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, 18], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Habla hoy con un asesor <span style={{ color: "#FF6B4A" }}>real</span>
      </Interactive.Div>
      <div
        style={{
          background: "#0E5A5F",
          color: "#FFFFFF",
          borderRadius: 999,
          padding: "40px 90px",
          fontSize: 68,
          fontWeight: 700,
          boxShadow: "0 24px 60px rgba(14,90,95,0.35)",
          opacity: interpolate(frame, [22, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: String(
            pulse *
              interpolate(frame, [22, 36], [0.5, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 11 }),
              }),
          ),
        }}
      >
        Escríbenos ✈️
      </div>
      <Interactive.Div
        name="Brand + link"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 14,
          opacity: interpolate(frame, [50, 62], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 74, color: "#0E3B40" }}>
          Zen Travel Medellín
        </div>
        <div style={{ fontSize: 46, fontWeight: 500, color: "#3C5558" }}>
          Link en el perfil · Viajes a tu medida
        </div>
      </Interactive.Div>
      <div style={{ position: "absolute", top: 60, left: 0 }}>
        <FlyingPlane width={1080} height={200} from={8} to={80} color="#0E5A5F" />
      </div>
      {/* Question to the audience, as a speech bubble from the traveler */}
      <Interactive.Div
        name="Question bubble"
        style={{
          position: "absolute",
          bottom: 395,
          left: 60,
          right: 60,
          background: "#FFFFFF",
          color: "#0E3B40",
          borderRadius: 34,
          padding: "22px 30px",
          fontSize: 44,
          fontWeight: 800,
          lineHeight: 1.15,
          boxShadow: "0 18px 40px rgba(14,59,64,0.18)",
          transformOrigin: "20% 100%",
          opacity: interpolate(frame, [64, 72], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [64, 78], [0.5, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 11 }),
            output: "perceptual-scale",
          }),
        }}
      >
        ¿A ti también te ha respondido un bot? 🤖 Cuéntanos en los comentarios 👇
        <div
          style={{
            position: "absolute",
            bottom: -26,
            left: 120,
            width: 0,
            height: 0,
            borderLeft: "22px solid transparent",
            borderRight: "22px solid transparent",
            borderTop: "28px solid #FFFFFF",
          }}
        />
      </Interactive.Div>
      {/* Bottom: the happy traveler and the real advisor wave at you */}
      <Interactive.Div
        name="Happy traveler"
        style={{
          position: "absolute",
          bottom: 40,
          left: 70,
          translate: interpolate(frame, [36, 54], ["-420px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
          }),
        }}
      >
        <Person size={240} mood="happy" shirt="#FF6B4A" skin="#C98B5E" hair="#1E140D" prop="suitcase" />
      </Interactive.Div>
      <Interactive.Div
        name="Real advisor"
        style={{
          position: "absolute",
          bottom: 40,
          right: 70,
          translate: interpolate(frame, [44, 62], ["420px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
          }),
        }}
      >
        <Person size={240} mood="happy" shirt="#0E5A5F" skin="#EBC29C" hair="#6B3A1E" prop="headset" />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
