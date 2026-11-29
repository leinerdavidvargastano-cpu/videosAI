import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Bubble } from "../components/Bubble";
import { Phone } from "../components/Phone";
import { Robot } from "../components/Robot";
import { sans, serif } from "../fonts";

// 1. Gancho: un chat con un bot que no entiende nada + "¿Otra vez un BOT?"
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  // Glitch: the headline jitters for a few frames when it lands.
  const glitch = frame >= 52 && frame < 62 ? (frame % 2 === 0 ? 8 : -8) : 0;

  return (
    <AbsoluteFill
      name="Hook"
      style={{ background: "transparent", alignItems: "center", fontFamily: sans }}
    >
      <Interactive.Div
        name="Phone (digital zoom)"
        style={{
          marginTop: 110,
          scale: interpolate(frame, [0, 70, 76, 90], [0.96, 1, 1.14, 1.18], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [Easing.linear, Easing.bezier(0.2, 0.9, 0.3, 1), Easing.linear],
            output: "perceptual-scale",
          }),
          rotate: interpolate(frame, [0, 90], ["-2deg", "1deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Phone
          title="Asistente virtual"
          status="Respuesta automática"
          avatar="🤖"
          online={false}
          screen="#EEF0F1"
        >
          <Bubble at={4} variant="user">
            Hola, quiero planear un viaje en familia
          </Bubble>
          <Bubble at={18} variant="bot">
            ¡Hola! Soy tu asistente virtual 🤖
          </Bubble>
          <Bubble at={30} variant="bot">
            Elige una opción: 1️⃣ Vuelos 2️⃣ Hoteles 3️⃣ Otro
          </Bubble>
          <Bubble at={44} variant="bot">
            Lo siento, no entendí tu pregunta 😕
          </Bubble>
        </Phone>
      </Interactive.Div>
      <Interactive.Div
        name="Robot"
        style={{
          position: "absolute",
          top: 1010,
          right: 20,
          rotate: "-8deg",
          translate: interpolate(frame, [14, 26], ["320px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 13 }),
          }),
        }}
      >
        <Robot size={230} shakeFrom={44} />
      </Interactive.Div>
      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          bottom: 150,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 112,
          lineHeight: 1.02,
          color: "#FFFFFF",
          textShadow: `${glitch}px 0 0 #FF3D6E, ${-glitch}px 0 0 #2FE6E0, 0 10px 40px rgba(0,0,0,0.6)`,
          opacity: interpolate(frame, [50, 54], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [50, 60], [1.5, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 12 }),
            output: "perceptual-scale",
          }),
        }}
      >
        ¿Otra vez un <span style={{ color: "#FF6B4A" }}>BOT</span>?
      </Interactive.Div>
    </AbsoluteFill>
  );
};
