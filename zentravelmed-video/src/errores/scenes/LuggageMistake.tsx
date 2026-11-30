import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { NumberBadge } from "../../crucero/components/NumberBadge";
import { sans, serif } from "../../fonts";
import { Suitcase } from "../components/Illustrations";

// Illustrative chart (no real prices): paying for a bag at booking vs at the airport.
const bars = [
  { at: 200, label: "Al reservar", emoji: "🙂", height: 90, color: "#2FA36B" },
  { at: 240, label: "En el aeropuerto", emoji: "😩", height: 220, color: "#E53935" },
];

// 5. Error 2: no mirar qué equipaje incluye la tarifa.
export const LuggageMistake: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (at: number) =>
    interpolate(frame, [at, at + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.spring({ damping: 12 }),
    });

  return (
    <AbsoluteFill name="Luggage mistake" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <NumberBadge n={2} top={60} label="ERROR" color="#E53935" />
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
          fontSize: 86,
          lineHeight: 1.05,
          color: "#14292C",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        No mirar qué equipaje incluye tu tarifa
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          top: 560,
          left: 120,
          opacity: pop(14),
          translate: `0px ${(1 - pop(14)) * 200}px`,
        }}
      >
        <Suitcase width={330} tag="+ $$ 💸" />
      </div>

      <div
        style={{
          position: "absolute",
          top: 990,
          width: 860,
          background: "#FFFFFF",
          borderRadius: 36,
          padding: "26px 40px 20px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
          boxSizing: "border-box",
          opacity: pop(120),
        }}
      >
        <div style={{ fontSize: 42, fontWeight: 800, color: "#14292C", textAlign: "center" }}>Pagar la maleta…</div>
        <div style={{ height: 300, display: "flex", alignItems: "flex-end", justifyContent: "space-around", borderBottom: "5px solid #14292C" }}>
          {bars.map((b) => {
            const grow = interpolate(frame, [b.at, b.at + 26], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 13 }),
            });
            return (
              <div key={b.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ fontSize: 60, opacity: grow }}>{b.emoji}</div>
                <div style={{ width: 190, height: b.height * grow, borderRadius: "22px 22px 0 0", background: b.color }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 12 }}>
          {bars.map((b) => (
            <div key={b.label} style={{ width: 300, textAlign: "center", fontSize: 38, fontWeight: 700, color: "#3C5558" }}>
              {b.label}
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", fontSize: 30, color: "#7A8A90", marginTop: 8 }}>suele salir más caro en el aeropuerto</div>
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
          opacity: pop(300),
          scale: String(0.8 + 0.2 * pop(300)),
        }}
      >
        ✅ Revisa qué incluye antes de pagar
      </Interactive.Div>
    </AbsoluteFill>
  );
};
