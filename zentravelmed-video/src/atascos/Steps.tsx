import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { Person } from "../components/Person";
import { sans } from "../fonts";
import { CMYK, Copier, EdayContact, EdayLogo } from "../edaycopy/components/Copier";

// Each step is one illustration that plays while its sentence is spoken.
// Content sits between y≈200 and y≈1350; captions live below (see Captions).

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const spring = (frame: number, at: number, d = 14) =>
  interpolate(frame, [at, at + d], [0, 1], { ...clamp, easing: Easing.spring({ damping: 12 }) });

const Stage: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  // Soft continuous entry (no flash): the story flows from one step to the next.
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        fontFamily: sans,
        opacity: interpolate(frame, [0, 6], [0, 1], clamp),
        scale: String(interpolate(frame, [0, 10], [0.96, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) })),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const Sheet: React.FC<{ w: number; h: number; style?: React.CSSProperties }> = ({ w, h, style }) => (
  <div style={{ position: "absolute", width: w, height: h, background: "#FFFFFF", borderRadius: 6, boxShadow: "0 2px 6px rgba(0,0,0,0.18)", ...style }} />
);

const Mark: React.FC<{ ok: boolean; at: number; size: number; style?: React.CSSProperties }> = ({ ok, at, size, style }) => {
  const frame = useCurrentFrame();
  const p = spring(frame, at, 12);
  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: size / 2,
        background: ok ? "#2FD27F" : "#E53935",
        color: "#FFF",
        fontSize: size * 0.62,
        fontWeight: 900,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        opacity: p,
        scale: String(0.3 + 0.7 * p),
        ...style,
      }}
    >
      {ok ? "✓" : "✕"}
    </div>
  );
};

// Hook: a crumpled sheet jammed in the copier, red error light blinking.
export const JamHook: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = frame > 10 && frame < 40 ? Math.sin(frame * 2.4) * 6 : 0;
  const on = Math.floor(frame / 6) % 2 === 0;
  return (
    <Stage>
      <div style={{ position: "absolute", top: 330, translate: `${shake}px 0px`, scale: String(interpolate(frame, [0, 60, 66], [1, 1, 1.08], clamp)) }}>
        <Copier width={760} scanFrom={-100} paperAt={-100} steam={false} />
        {/* crumpled jammed sheet */}
        <svg width={300} height={200} viewBox="0 0 300 200" style={{ position: "absolute", left: 60, top: 150 }}>
          <polygon points="20,150 60,60 110,110 150,30 200,95 250,40 280,140 200,170 120,130 70,185" fill="#FFFFFF" stroke="#C9D2D7" strokeWidth={5} />
          <polyline points="60,60 90,140 150,30 170,150 250,40" fill="none" stroke="#D5DBE0" strokeWidth={4} />
        </svg>
        {/* error bubble */}
        <div
          style={{
            position: "absolute",
            top: 40,
            right: -20,
            background: on ? "#E53935" : "#7A1F1F",
            color: "#FFF",
            fontWeight: 900,
            fontSize: 52,
            padding: "16px 28px",
            borderRadius: 24,
            boxShadow: on ? "0 0 40px rgba(229,57,53,0.8)" : "none",
            opacity: spring(frame, 8),
          }}
        >
          ⚠ ATASCO
        </div>
      </div>
    </Stage>
  );
};

// Fan the ream so the sheets come apart.
export const FanStep: React.FC = () => {
  const frame = useCurrentFrame();
  const fan = interpolate(frame, [6, 26], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) });
  const wave = frame > 26 ? Math.sin((frame - 26) / 3.5) * 0.35 : 0;
  return (
    <Stage>
      <div style={{ position: "absolute", top: 520, left: 300, width: 480, height: 640 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <Sheet
            key={i}
            w={440}
            h={600}
            style={{ left: 0, top: 0, transformOrigin: "10% 95%", rotate: `${(i - 6) * (4 + wave * 2) * fan}deg` }}
          />
        ))}
      </div>
      <div style={{ position: "absolute", top: 300, fontSize: 120, opacity: spring(frame, 20), rotate: `${Math.sin(frame / 4) * 12}deg` }}>🌬️</div>
    </Stage>
  );
};

// Damp sheets stuck together get pulled in two at a time and jam.
export const HumidityStep: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [10, 70], [0, 330], clamp);
  const crumple = interpolate(frame, [70, 84], [1, 0.55], clamp);
  return (
    <Stage>
      {/* rollers */}
      {[0, 1].map((k) => (
        <div
          key={k}
          style={{
            position: "absolute",
            left: 700,
            top: 690 + k * 150,
            width: 140,
            height: 140,
            borderRadius: 70,
            background: "repeating-conic-gradient(#3C4650 0deg 15deg, #5B6670 15deg 30deg)",
            rotate: `${frame * (k ? -9 : 9)}deg`,
            border: "8px solid #2A3138",
          }}
        />
      ))}
      {/* two stuck sheets */}
      <div style={{ position: "absolute", left: 160 + x, top: 760, scale: `${1} ${crumple}` }}>
        <Sheet w={520} h={110} style={{ left: 0, top: 0, rotate: "-2deg" }} />
        <Sheet w={520} h={110} style={{ left: 14, top: 12, rotate: "2deg" }} />
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 40 + i * 66, top: 10 + (i % 2) * 40, fontSize: 40 }}>
            💧
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 420, left: 80, right: 80, textAlign: "center", fontSize: 70, fontWeight: 900, color: "#7FD8F7", opacity: spring(frame, 4) }}>
        2 hojas pegadas
      </div>
      <Mark ok={false} at={80} size={170} style={{ left: 455, top: 1000 }} />
    </Stage>
  );
};

// Tap the block on the table to line up the edges.
export const TapStep: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame % 22;
  const lift = frame < 70 ? -Math.max(0, Math.sin((t / 22) * Math.PI)) * 120 : 0;
  const align = interpolate(frame, [0, 70], [1, 0], clamp);
  const hit = frame < 70 && t < 4;
  return (
    <Stage>
      <div style={{ position: "absolute", top: 1180, width: 900, height: 24, borderRadius: 12, background: "#8B5E3C" }} />
      <div style={{ position: "absolute", top: 540 + lift, left: 300, width: 480, height: 640 }}>
        {Array.from({ length: 10 }, (_, i) => (
          <Sheet key={i} w={460} h={600} style={{ left: (random(`ta${i}`) - 0.5) * 80 * align, top: i * 3, rotate: `${(random(`tr${i}`) - 0.5) * 10 * align}deg` }} />
        ))}
      </div>
      {hit && (
        <div style={{ position: "absolute", top: 1100, fontSize: 90, letterSpacing: 300, color: "#F2B84B" }}>
          ⟋ ⟍
        </div>
      )}
      <Mark ok at={74} size={150} style={{ left: 760, top: 420 }} />
    </Stage>
  );
};

// Put the stack in the tray and slide the guides in until they touch it.
export const GuidesStep: React.FC = () => {
  const frame = useCurrentFrame();
  const slideIn = interpolate(frame, [4, 30], [-700, 0], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const g = interpolate(frame, [50, 90], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) });
  return (
    <Stage>
      {/* tray seen from above */}
      <div style={{ position: "absolute", top: 400, width: 880, height: 900, borderRadius: 40, background: "#D5DBE0", border: "10px solid #9AA6AF" }} />
      <div style={{ position: "absolute", top: 520, translate: `${slideIn}px 0px` }}>
        <div style={{ width: 460, height: 640, background: "#FFFFFF", borderRadius: 8, boxShadow: "0 8px 0 #E6EAED, 0 16px 0 #DDE2E6, 0 24px 30px rgba(0,0,0,0.2)" }} />
      </div>
      {/* guides */}
      {[-1, 1].map((side) => (
        <div
          key={side}
          style={{
            position: "absolute",
            top: 640,
            left: side < 0 ? 140 + g * 140 : undefined,
            right: side > 0 ? 140 + g * 140 : undefined,
            width: 40,
            height: 400,
            borderRadius: 12,
            background: CMYK.c,
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
          }}
        />
      ))}
      {[-1, 1].map((side) => (
        <div
          key={`a${side}`}
          style={{
            position: "absolute",
            top: 790,
            left: side < 0 ? 40 + g * 140 : undefined,
            right: side > 0 ? 40 + g * 140 : undefined,
            fontSize: 80,
            fontWeight: 900,
            color: CMYK.c,
            opacity: frame < 92 ? 1 : 0,
          }}
        >
          {side < 0 ? "→" : "←"}
        </div>
      ))}
      <Mark ok at={95} size={150} style={{ left: 830, top: 300 }} />
    </Stage>
  );
};

// Never fill past the MAX line.
export const FillLineStep: React.FC = () => {
  const frame = useCurrentFrame();
  const fill = (target: number) => interpolate(frame, [6, 40], [0, target], { ...clamp, easing: Easing.bezier(0.3, 0, 0.2, 1) });
  const Tray: React.FC<{ left: number; sheets: number; ok: boolean }> = ({ left, sheets, ok }) => (
    <div style={{ position: "absolute", left, top: 560, width: 380, height: 640 }}>
      <div style={{ position: "absolute", bottom: 0, width: 380, height: 520, borderRadius: 24, border: "10px solid #9AA6AF", borderTop: "none", background: "rgba(213,219,224,0.5)" }} />
      {Array.from({ length: Math.round(fill(sheets)) }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 24, bottom: 14 + i * 16, width: 332, height: 12, borderRadius: 3, background: "#FFFFFF", boxShadow: "0 1px 0 #C9D2D7" }} />
      ))}
      <div style={{ position: "absolute", left: -20, right: -20, bottom: 330, borderTop: "6px dashed #E53935" }} />
      <div style={{ position: "absolute", right: -10, bottom: 340, fontSize: 40, fontWeight: 900, color: "#E53935" }}>MAX</div>
      <Mark ok={ok} at={50} size={140} style={{ left: 120, top: -170 }} />
    </div>
  );
  return (
    <Stage>
      <Tray left={90} sheets={28} ok={false} />
      <Tray left={610} sheets={16} ok />
    </Stage>
  );
};

// If it still jams: switch it off and pull the sheet out the way paper travels.
export const RemoveStep: React.FC = () => {
  const frame = useCurrentFrame();
  const off = frame > 14;
  const pull = interpolate(frame, [50, 150], [0, 1], { ...clamp, easing: Easing.bezier(0.4, 0, 0.6, 1) });
  return (
    <Stage>
      <div style={{ position: "absolute", top: 380 }}>
        <Copier width={640} scanFrom={-100} paperAt={-100} steam={false} />
        {/* open side door */}
        <div
          style={{
            position: "absolute",
            top: 160,
            right: -170,
            width: 160,
            height: 420,
            background: "#DDE3E8",
            border: "6px solid #9AA6AF",
            borderRadius: 16,
            transformOrigin: "left center",
            rotate: `${interpolate(frame, [20, 40], [0, -12], clamp)}deg`,
            opacity: spring(frame, 20),
          }}
        />
        {/* the jammed sheet being pulled out along the paper path */}
        <div
          style={{
            position: "absolute",
            top: 300,
            left: 470 + pull * 110,
            width: 260,
            height: 70,
            background: "#FFFFFF",
            borderRadius: 6,
            boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
            rotate: `${-4 + pull * 4}deg`,
            opacity: spring(frame, 40),
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 190,
            left: 480,
            fontSize: 110,
            fontWeight: 900,
            color: "#2FD27F",
            opacity: spring(frame, 45),
            translate: `${Math.sin(frame / 5) * 12}px 0px`,
          }}
        >
          →
        </div>
      </div>
      {/* power button */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 110,
          width: 150,
          height: 150,
          borderRadius: 75,
          background: off ? "#4A535A" : "#2FD27F",
          color: "#FFF",
          fontSize: 90,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: off ? "none" : "0 0 40px rgba(47,210,127,0.8)",
        }}
      >
        ⏻
      </div>
    </Stage>
  );
};

// A worn roller loses grip: time for a technician.
export const RollerStep: React.FC = () => {
  const frame = useCurrentFrame();
  const Roller: React.FC<{ worn: boolean; left: number }> = ({ worn, left }) => (
    <div style={{ position: "absolute", left, top: 470, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div
        style={{
          width: 260,
          height: 260,
          borderRadius: 130,
          background: worn
            ? "radial-gradient(circle at 35% 30%, #9AA6AF 0%, #5B6670 60%, #3C4650 100%)"
            : "repeating-conic-gradient(#1B1B1F 0deg 10deg, #3C4650 10deg 20deg)",
          border: "14px solid #2A3138",
          rotate: `${frame * (worn ? 14 : 6)}deg`,
        }}
      />
      <div style={{ fontSize: 50, fontWeight: 900, color: worn ? "#FF8F6B" : "#2FD27F" }}>{worn ? "Gastado" : "Nuevo"}</div>
      <div style={{ fontSize: 34, fontWeight: 700, color: "#C9D2D7" }}>{worn ? "liso, patina" : "con agarre"}</div>
    </div>
  );
  return (
    <Stage>
      <Roller worn={false} left={120} />
      <Roller worn left={700} />
      <div
        style={{
          position: "absolute",
          top: 940,
          translate: interpolate(frame, [70, 92], ["600px 0px", "0px 0px"], { ...clamp, easing: Easing.spring({ damping: 14 }) }),
        }}
      >
        <Person size={260} mood="happy" shirt={CMYK.c} skin="#C98B5E" hair="#1E140D" prop="wrench" />
      </div>
    </Stage>
  );
};

// Close: just the brand, no buttons.
export const OutroStep: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Stage>
      <div style={{ position: "absolute", top: 300, scale: String(0.7 + 0.3 * spring(frame, 4)), opacity: spring(frame, 4) }}>
        <EdayLogo width={400} />
      </div>
      {/* Contact details, small and calm (no buttons) */}
      <div style={{ position: "absolute", top: 760, opacity: spring(frame, 16) }}>
        <EdayContact dark scale={0.95} />
      </div>
      <div style={{ position: "absolute", top: 1040, opacity: spring(frame, 26) }}>
        <Copier width={300} scanFrom={30} paperAt={56} steam={false} />
      </div>
    </Stage>
  );
};
