import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import { NumberBadge } from "../components/NumberBadge";

const nodes = [
  { at: 30, icon: "🌊", title: "Agua de mar", note: "salada" },
  { at: 85, icon: "⚙️", title: "Planta a bordo", note: "le quita la sal" },
  { at: 145, icon: "🚰", title: "Agua potable", note: "¡lista para beber!" },
];

// 3. Cuerpo 1: diagrama de cómo el barco convierte agua de mar en agua potable.
export const WaterFromSea: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      name="Water from the sea"
      style={{
        background: "transparent",
        padding: "190px 80px 0",
        alignItems: "center",
        fontFamily: sans,
      }}
    >
      <NumberBadge n={2} top={50} />
      <Interactive.Div
        name="Title"
        style={{
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 90,
          lineHeight: 1.05,
          color: "#FFFFFF",
          textAlign: "center",
          marginBottom: 60,
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        El agua que bebes… <span style={{ color: "#5BD1F5" }}>viene del mar</span>
      </Interactive.Div>

      {nodes.map((n, i) => {
        const show = interpolate(frame, [n.at, n.at + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.spring({ damping: 13 }),
        });
        const next = nodes[i + 1];
        // The connector below this node grows just before the next node appears.
        const line = next
          ? interpolate(frame, [next.at - 22, next.at], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0;
        return (
          <React.Fragment key={n.title}>
            <div
              style={{
                width: 860,
                display: "flex",
                alignItems: "center",
                gap: 34,
                background: i === 2 ? "#FFFFFF" : "rgba(255,255,255,0.1)",
                borderRadius: 40,
                padding: "26px 40px",
                opacity: show,
                scale: String(0.8 + 0.2 * show),
              }}
            >
              <div
                style={{
                  width: 130,
                  height: 130,
                  borderRadius: 65,
                  background: i === 2 ? "#E6F7FD" : "rgba(91,209,245,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 74,
                  rotate: i === 1 ? `${frame * 4}deg` : "0deg",
                }}
              >
                {n.icon}
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 60, fontWeight: 800, color: i === 2 ? "#0A3D62" : "#FFFFFF" }}>
                  {n.title}
                </div>
                <div style={{ fontSize: 44, fontWeight: 500, color: i === 2 ? "#2E86C1" : "#A9DDF0" }}>
                  {n.note}
                </div>
              </div>
            </div>
            {next && (
              <div style={{ position: "relative", height: 150, width: 20 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 4,
                    top: 0,
                    width: 12,
                    height: 150 * line,
                    borderRadius: 6,
                    background: "#5BD1F5",
                  }}
                />
                {/* water drops travelling down the pipe */}
                {line >= 1 &&
                  [0, 1, 2].map((d) => {
                    const t = ((frame + d * 12) % 36) / 36;
                    return (
                      <div
                        key={d}
                        style={{
                          position: "absolute",
                          left: -6,
                          top: t * 130,
                          fontSize: 30,
                          opacity: 1 - t * 0.6,
                        }}
                      >
                        💧
                      </div>
                    );
                  })}
              </div>
            )}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
