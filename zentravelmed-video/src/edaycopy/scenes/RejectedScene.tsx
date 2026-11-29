import React from "react";
import { AbsoluteFill, Interactive, interpolate, random, useCurrentFrame } from "remotion";
import { NumberBadge } from "../../crucero/components/NumberBadge";
import { Stamp } from "../../errores/components/Illustrations";
import { sans, serif } from "../../fonts";
import { CMYK } from "../components/Copier";

const COLS = 8;
const ROWS = 6;

// 5. Cuerpo 2 (curiosidad 3): más de 20 empresas rechazaron el invento… y hoy está en casi cualquier oficina.
export const RejectedScene: React.FC = () => {
  const frame = useCurrentFrame();
  const stamps = Math.floor(interpolate(frame, [20, 110], [0, 12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const counter = Math.round(interpolate(frame, [20, 110], [0, 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const officesOn = frame >= 150;
  const filled = Math.round(interpolate(frame, [160, 240], [0, COLS * ROWS], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill name="Rejected" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <NumberBadge n={3} top={60} color={CMYK.m} />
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
          fontSize: 88,
          lineHeight: 1.05,
          color: CMYK.k,
          opacity: interpolate(frame, [0, 12, 140, 150], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <span style={{ color: CMYK.m }}>+{counter}</span> empresas dijeron que no
      </Interactive.Div>

      {/* A pile of rejection letters, each one stamped */}
      {!officesOn &&
        Array.from({ length: stamps }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 560 + random(`ry${i}`) * 620,
              left: 60 + random(`rx${i}`) * 520,
              width: 420,
              height: 260,
              background: "#FFFFFF",
              borderRadius: 12,
              boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
              rotate: `${(random(`rr${i}`) - 0.5) * 30}deg`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Stamp at={20 + i * 7.5} text="RECHAZADO" color="#E53935" size={46} />
          </div>
        ))}

      {officesOn && (
        <>
          <Interactive.Div
            name="Today"
            style={{
              position: "absolute",
              top: 200,
              left: 80,
              right: 80,
              textAlign: "center",
              fontFamily: serif,
              fontWeight: 800,
              fontSize: 88,
              lineHeight: 1.05,
              color: CMYK.k,
              opacity: interpolate(frame, [150, 162], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Hoy: en casi cualquier <span style={{ color: CMYK.c }}>oficina</span> 🏢
          </Interactive.Div>
          <div
            style={{
              position: "absolute",
              top: 560,
              display: "grid",
              gridTemplateColumns: `repeat(${COLS}, 100px)`,
              gap: 12,
              padding: 26,
              background: "#FFFFFF",
              borderRadius: 34,
              boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
            }}
          >
            {Array.from({ length: COLS * ROWS }, (_, i) => (
              <div
                key={i}
                style={{
                  fontSize: 70,
                  textAlign: "center",
                  opacity: i < filled ? 1 : 0.1,
                  scale: i < filled ? "1" : "0.7",
                  filter: i < filled ? undefined : "grayscale(1)",
                }}
              >
                🖨️
              </div>
            ))}
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
