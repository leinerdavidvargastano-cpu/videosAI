import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  interpolateColors,
  useCurrentFrame,
} from "remotion";
import { Person } from "../components/Person";
import { sans, serif } from "../fonts";

const items = [
  { at: 40, text: "Respuestas copiadas y pegadas" },
  { at: 90, text: "Menús que nunca terminan" },
  { at: 170, text: "Nadie entiende lo que tú quieres" },
];

// 3. Cuerpo 1: lo que pasa cuando buscas ayuda: un viajero frustrado y su paciencia
// que se vacía (gráfica de batería, ilustrativa: no son datos).
export const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const patience = interpolate(frame, [20, 230], [100, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.6, 1),
  });
  const barColor = interpolateColors(patience, [0, 40, 100], ["#FF4D3A", "#FFC43D", "#2FD27F"]);
  const face = patience > 66 ? "🙂" : patience > 33 ? "😐" : "😤";

  return (
    <AbsoluteFill
      name="Problem"
      style={{ background: "transparent", padding: "150px 80px 0", gap: 30, fontFamily: sans }}
    >
      <Interactive.Div
        name="Title"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.05,
          color: "#FFFFFF",
          marginBottom: 16,
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Pides ayuda para tu viaje y…
      </Interactive.Div>
      {items.map((item) => (
        <div
          key={item.text}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            background: "rgba(255,255,255,0.07)",
            borderWidth: 2,
            borderStyle: "solid",
            borderColor: "rgba(255,255,255,0.12)",
            borderRadius: 30,
            padding: "26px 36px",
            opacity: interpolate(frame, [item.at, item.at + 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `${interpolate(frame, [item.at, item.at + 14], [-80, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            })}px 0px`,
          }}
        >
          <div
            style={{
              width: 70,
              height: 70,
              flexShrink: 0,
              borderRadius: 35,
              background: "#FF6B4A",
              color: "#FFFFFF",
              fontSize: 42,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              rotate: `${interpolate(frame, [item.at, item.at + 14], [-90, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 12 }),
              })}deg`,
            }}
          >
            ✕
          </div>
          <div style={{ fontSize: 48, fontWeight: 500, color: "#F1F4F4" }}>{item.text}</div>
        </div>
      ))}

      {/* Bottom: frustrated traveler + draining patience gauge */}
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 90,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <Interactive.Div
          name="Frustrated traveler"
          style={{
            opacity: interpolate(frame, [10, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: interpolate(frame, [10, 28], ["0px 120px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 14 }),
            }),
          }}
        >
          <Person size={330} mood="frustrated" shirt="#3D7BD9" skin="#E7B58C" hair="#3A2618" />
        </Interactive.Div>

        <Interactive.Div
          name="Patience gauge"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            marginRight: 30,
            opacity: interpolate(frame, [16, 28], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ fontSize: 44, fontWeight: 700, color: "#F1F4F4" }}>Tu paciencia</div>
          <div style={{ position: "relative" }}>
            <div
              style={{
                width: 34,
                height: 18,
                margin: "0 auto",
                borderRadius: "8px 8px 0 0",
                background: "#4B5E62",
              }}
            />
            <div
              style={{
                width: 170,
                height: 340,
                borderRadius: 28,
                borderWidth: 7,
                borderStyle: "solid",
                borderColor: "#4B5E62",
                padding: 10,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
              }}
            >
              <div
                style={{
                  height: `${patience}%`,
                  borderRadius: 16,
                  background: barColor,
                  boxShadow: `0 0 30px ${barColor}`,
                }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                top: 18,
                left: 0,
                right: 0,
                bottom: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 76,
              }}
            >
              {face}
            </div>
          </div>
          <div style={{ fontSize: 52, fontWeight: 800, color: barColor, fontFamily: serif }}>
            {Math.round(patience)}%
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
