import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { Person } from "../../components/Person";
import { sans, serif } from "../../fonts";
import { CMYK, Copier } from "../components/Copier";

// Illustrative chart (no prices): what you pay up front.
const bars = [
  { at: 50, label: "Comprar", emoji: "😰", height: 210, color: CMYK.m },
  { at: 75, label: "Alquilar", emoji: "😌", height: 80, color: CMYK.c },
];

// 7. Cuerpo 3: ¿comprar o alquilar? + un técnico que repara rápido.
export const RentOrBuy: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (at: number) =>
    interpolate(frame, [at, at + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.spring({ damping: 12 }),
    });

  return (
    <AbsoluteFill name="Rent or buy" style={{ background: "transparent", alignItems: "center", fontFamily: sans }}>
      <Interactive.Div
        name="Title"
        style={{
          position: "absolute",
          top: 140,
          left: 60,
          right: 60,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.05,
          color: "#FFFFFF",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        ¿Comprar o <span style={{ color: CMYK.y }}>alquilar</span>?
      </Interactive.Div>

      <div
        style={{
          position: "absolute",
          top: 390,
          width: 860,
          background: "#FFFFFF",
          borderRadius: 36,
          padding: "24px 40px 20px",
          boxSizing: "border-box",
          boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
          opacity: pop(36),
        }}
      >
        <div style={{ fontSize: 42, fontWeight: 800, color: CMYK.k, textAlign: "center" }}>Lo que pagas al inicio</div>
        <div style={{ height: 320, display: "flex", alignItems: "flex-end", justifyContent: "space-around", borderBottom: `5px solid ${CMYK.k}` }}>
          {bars.map((b) => {
            const grow = interpolate(frame, [b.at, b.at + 26], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 13 }),
            });
            return (
              <div key={b.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ fontSize: 60, opacity: grow }}>{b.emoji}</div>
                <div style={{ width: 200, height: b.height * grow, borderRadius: "22px 22px 0 0", background: b.color }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 12 }}>
          {bars.map((b) => (
            <div key={b.label} style={{ width: 260, textAlign: "center", fontSize: 42, fontWeight: 800, color: "#3C4650" }}>
              {b.label}
            </div>
          ))}
        </div>
      </div>

      {/* The technician fixes a copier */}
      <div style={{ position: "absolute", top: 1010, display: "flex", alignItems: "flex-end", gap: 10, opacity: pop(180) }}>
        <Interactive.Div
          name="Technician"
          style={{
            translate: interpolate(frame, [180, 200], ["-400px 0px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 14 }),
            }),
          }}
        >
          <Person size={300} mood="happy" shirt={CMYK.c} skin="#C98B5E" hair="#1E140D" prop="wrench" />
        </Interactive.Div>
        <div style={{ position: "relative" }}>
          <Copier width={400} scanFrom={215} paperAt={240} steam={false} />
          <div
            style={{
              position: "absolute",
              top: -40,
              right: -10,
              fontSize: 90,
              opacity: pop(245),
              scale: String(0.4 + 0.6 * pop(245)),
            }}
          >
            ✅
          </div>
        </div>
      </div>

      <Interactive.Div
        name="Tip"
        style={{
          position: "absolute",
          bottom: 90,
          left: 80,
          right: 80,
          textAlign: "center",
          background: CMYK.y,
          color: CMYK.k,
          borderRadius: 34,
          padding: "26px 30px",
          fontSize: 48,
          fontWeight: 800,
          opacity: pop(255),
          scale: String(0.8 + 0.2 * pop(255)),
        }}
      >
        🔧 Un técnico rápido = una oficina feliz
      </Interactive.Div>
    </AbsoluteFill>
  );
};
