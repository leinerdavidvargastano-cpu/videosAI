import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import { NumberBadge } from "../components/NumberBadge";

// The floor display counts 10, 11, 12… and jumps to 14.
const steps = [
  { at: 6, floor: 10 },
  { at: 18, floor: 11 },
  { at: 30, floor: 12 },
  { at: 42, floor: 14 },
];
const rows = [
  [15, 16],
  [12, 14],
  [10, 11],
];

// 1. Gancho: la botonera del ascensor de un crucero no tiene el 13.
export const ElevatorHook: React.FC = () => {
  const frame = useCurrentFrame();
  const current = [...steps].reverse().find((s) => frame >= s.at)?.floor ?? null;
  const lit = steps.filter((s) => frame >= s.at).map((s) => s.floor);

  return (
    <AbsoluteFill
      name="Elevator hook"
      style={{
        background: "transparent",
        alignItems: "center",
        fontFamily: sans,
      }}
    >
      <NumberBadge n={1} top={36} />
      <Interactive.Div
        name="Elevator panel (digital zoom)"
        style={{
          marginTop: 240,
          width: 560,
          padding: "50px 60px 60px",
          borderRadius: 48,
          background: "linear-gradient(160deg, #E9EEF1 0%, #B7C3CA 55%, #DCE3E7 100%)",
          boxShadow: "0 40px 90px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,255,255,0.8)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 40,
          scale: interpolate(frame, [0, 44, 50, 90], [0.94, 1, 1.12, 1.15], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: [Easing.linear, Easing.bezier(0.2, 0.9, 0.3, 1), Easing.linear],
            output: "perceptual-scale",
          }),
        }}
      >
        <div
          style={{
            width: 300,
            height: 150,
            borderRadius: 22,
            background: "#0B0F12",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            color: "#FF5A3C",
            fontSize: 104,
            fontWeight: 700,
            fontFamily: "monospace",
            textShadow: "0 0 24px rgba(255,90,60,0.8)",
          }}
        >
          <span style={{ fontSize: 60 }}>▲</span>
          {current ?? "--"}
        </div>
        {rows.map((row) => (
          <div key={row.join("-")} style={{ display: "flex", gap: 70 }}>
            {row.map((n) => {
              const on = lit.includes(n);
              return (
                <div
                  key={n}
                  style={{
                    width: 150,
                    height: 150,
                    borderRadius: 75,
                    background: on
                      ? "radial-gradient(circle, #FFF3C4 0%, #F2B84B 70%)"
                      : "radial-gradient(circle, #FDFDFD 0%, #C9D2D7 80%)",
                    border: "6px solid #8E9BA3",
                    boxShadow: on ? "0 0 40px rgba(242,184,75,0.9)" : "inset 0 -6px 10px rgba(0,0,0,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 66,
                    fontWeight: 700,
                    color: on ? "#5A3A00" : "#38464D",
                  }}
                >
                  {n}
                </div>
              );
            })}
          </div>
        ))}
      </Interactive.Div>

      <Interactive.Div
        name="Where is 13"
        style={{
          position: "absolute",
          top: 1180,
          right: 140,
          background: "#FF6B4A",
          color: "#FFFFFF",
          fontSize: 56,
          fontWeight: 800,
          padding: "22px 34px",
          borderRadius: 30,
          rotate: "8deg",
          boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
          opacity: interpolate(frame, [48, 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [48, 60], [1.8, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 10 }),
            output: "perceptual-scale",
          }),
        }}
      >
        ¿Y el 13? 🤔
      </Interactive.Div>

      <Interactive.Div
        name="Headline"
        style={{
          position: "absolute",
          bottom: 130,
          left: 80,
          right: 80,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 800,
          fontSize: 92,
          lineHeight: 1.05,
          color: "#FFFFFF",
          textShadow: "0 10px 40px rgba(0,0,0,0.6)",
          opacity: interpolate(frame, [54, 62], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [54, 66], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Muchos cruceros <span style={{ color: "#FF6B4A" }}>no tienen</span> piso 13
      </Interactive.Div>
    </AbsoluteFill>
  );
};
