import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";

const chips = [
  { at: 180, text: "📅 Tus fechas" },
  { at: 210, text: "💶 Tu presupuesto" },
  { at: 240, text: "🌴 Tu forma de viajar" },
];

// Illustrative comparison chart (no real data): how well each option fits you.
const bars = [
  { at: 100, label: "Paquete estándar", emoji: "😕", height: 90, color: "#B9C2C3" },
  { at: 118, label: "Tu viaje a medida", emoji: "😍", height: 250, color: "#0E5A5F" },
];

const FitChart: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        width: 820,
        background: "#FFFFFF",
        borderRadius: 36,
        padding: "30px 50px 26px",
        boxShadow: "0 20px 50px rgba(14,59,64,0.12)",
        boxSizing: "border-box",
        opacity: interpolate(frame, [92, 102], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <div style={{ fontSize: 44, fontWeight: 700, color: "#0E3B40", textAlign: "center" }}>
        ¿Cuánto se adapta a ti?
      </div>
      <div
        style={{
          height: 340,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-around",
          borderBottom: "5px solid #0E3B40",
        }}
      >
        {bars.map((b) => {
          const grow = interpolate(frame, [b.at, b.at + 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 13 }),
          });
          return (
            <div key={b.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 60, opacity: grow }}>{b.emoji}</div>
              <div
                style={{
                  width: 180,
                  height: b.height * grow,
                  borderRadius: "22px 22px 0 0",
                  background: b.color,
                }}
              />
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", marginTop: 14 }}>
        {bars.map((b) => (
          <div key={b.label} style={{ width: 260, textAlign: "center", fontSize: 36, fontWeight: 700, color: "#3C5558" }}>
            {b.label}
          </div>
        ))}
      </div>
    </div>
  );
};

// 5. Cuerpo 2: el paquete genérico se tacha y aparece lo que importa de verdad.
export const NotATemplate: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Not a template"
      style={{
        background: "transparent",
        justifyContent: "center",
        alignItems: "center",
        padding: "0 90px",
        gap: 40,
        fontFamily: sans,
      }}
    >
      <Interactive.Div
        name="Title"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 108,
          lineHeight: 1.04,
          color: "#0E3B40",
          textAlign: "center",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Tu viaje no es una plantilla.
      </Interactive.Div>
      <div style={{ position: "relative" }}>
        <Interactive.Div
          name="Generic package card"
          style={{
            background: "#FFFFFF",
            borderRadius: 36,
            padding: "40px 64px",
            fontSize: 56,
            fontWeight: 700,
            color: "#7D8A8C",
            boxShadow: "0 20px 50px rgba(14,59,64,0.12)",
            opacity: interpolate(frame, [12, 22, 76, 92], [0, 1, 1, 0.45], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          📦 Paquete estándar
        </Interactive.Div>
        <div
          style={{
            position: "absolute",
            left: -20,
            top: "50%",
            height: 12,
            borderRadius: 6,
            background: "#FF6B4A",
            rotate: "-4deg",
            width: `${interpolate(frame, [76, 88], [0, 106], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.6, 0, 0.2, 1),
            })}%`,
          }}
        />
      </div>
      <FitChart />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        {chips.map((c) => (
          <div
            key={c.text}
            style={{
              background: "#0E5A5F",
              color: "#FFFFFF",
              borderRadius: 999,
              padding: "26px 54px",
              fontSize: 54,
              fontWeight: 700,
              opacity: interpolate(frame, [c.at, c.at + 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: String(
                interpolate(frame, [c.at, c.at + 12], [0.6, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 12 }),
                }),
              ),
            }}
          >
            {c.text}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
