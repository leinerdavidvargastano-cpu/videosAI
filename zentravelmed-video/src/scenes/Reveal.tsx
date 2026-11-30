import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Bubble } from "../components/Bubble";
import { Logo } from "../components/Logo";
import { Phone } from "../components/Phone";
import { sans, serif } from "../fonts";

// 7. Cuerpo 3: aparece Zen Travel Medellín (glass type) y un chat con una asesora real.
export const Reveal: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Reveal"
      style={{
        background: "transparent",
        alignItems: "center",
        fontFamily: sans,
      }}
    >
      {/* Glass type: the brand name, then it shrinks to the top as the phone arrives. */}
      <Interactive.Div
        name="Brand (glass type)"
        style={{
          position: "absolute",
          top: interpolate(frame, [0, 40, 56], [760, 760, 120], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [Easing.linear, Easing.bezier(0.6, 0, 0.2, 1)],
          }),
          fontFamily: serif,
          fontWeight: 800,
          fontSize: interpolate(frame, [40, 56], [104, 66], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.6, 0, 0.2, 1),
          }),
          color: "rgba(255,255,255,0.18)",
          WebkitTextStroke: "3px rgba(255,255,255,0.85)",
          textShadow:
            "0 0 30px rgba(140,255,240,0.45), 0 18px 50px rgba(0,0,0,0.45)",
          letterSpacing: -2,
          opacity: interpolate(frame, [0, 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 16], [1.6, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 14 }),
            output: "perceptual-scale",
          }),
          transform: `perspective(1200px) rotateY(${interpolate(frame, [0, 40], [-28, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })}deg)`,
        }}
      >
        Zen Travel Medellín
      </Interactive.Div>
      <Interactive.Div
        name="Phone"
        style={{
          position: "absolute",
          top: 270,
          scale: 0.92,
          opacity: interpolate(frame, [46, 58], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [46, 66], ["0px 300px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <Phone
          title="Zen Travel Medellín"
          status="Asesora real · en línea"
          avatar={<Logo size={84} />}
          online
          screen="#F6F1EA"
        >
          <Bubble at={62} variant="human">
            ¡Hola! 👋 Soy tu asesora de viajes.
          </Bubble>
          <Bubble at={82} variant="human">
            Cuéntame, ¿a dónde sueñas ir y con quién?
          </Bubble>
          <Bubble at={104} variant="user">
            A Italia, con mis papás 🍝
          </Bubble>
          <Bubble at={126} variant="human">
            ¡Me encanta! Te armo un plan a tu medida ✨
          </Bubble>
        </Phone>
      </Interactive.Div>
      <Interactive.Div
        name="Claim"
        style={{
          position: "absolute",
          bottom: 110,
          left: 80,
          right: 80,
          textAlign: "center",
          background: "#FF6B4A",
          color: "#FFFFFF",
          borderRadius: 34,
          padding: "30px 36px",
          fontSize: 58,
          fontWeight: 700,
          lineHeight: 1.15,
          boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
          opacity: interpolate(frame, [138, 146], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [138, 150], [0.8, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        Te asesora una persona real.
        <br />
        Nada de robots.
      </Interactive.Div>
    </AbsoluteFill>
  );
};
