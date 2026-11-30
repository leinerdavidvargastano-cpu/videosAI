import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Logo } from "../components/Logo";
import { sans } from "../fonts";

// Zen Travel Medellín, taken from its website (screen recording public/web/zen-web.mp4).
export const ZEN = {
  green: "#14532D",
  greenDark: "#0F3D22",
  lime: "#D9E021", // the website's yellow-lime buttons
  pink: "#F7E9EE",
  whatsapp: "#25D366",
};

// Contact details shown on the website's footer and "¿Hablamos?" section.
// Website confirmed by the user on 2026-11-27.
export const ZEN_CONTACT: { whatsapp: string; email: string; web: string | null } = {
  whatsapp: "+57 320 216 4066",
  email: "zentravelmed@gmail.com",
  web: "www.zentravelmed.com",
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Small pill at the top, like the website's "Atención 100% humana" tags.
export const ZenHeader: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      position: "absolute",
      top: 110,
      left: 0,
      right: 0,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: 18,
      fontFamily: sans,
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(11,46,26,0.78)", padding: "10px 26px 10px 12px", borderRadius: 999 }}>
    <Logo size={84} />
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
      <div style={{ color: "#FFFFFF", fontWeight: 800, fontSize: 40 }}>Zen Travel Medellín</div>
      <div
        style={{
          alignSelf: "flex-start",
          marginTop: 6,
          background: ZEN.lime,
          color: ZEN.greenDark,
          fontWeight: 800,
          fontSize: 26,
          padding: "4px 16px",
          borderRadius: 999,
        }}
      >
        {label}
      </div>
    </div>
    </div>
  </div>
);

// Outro: how to contact Zen Travel Medellín (same in every marathon video).
export const ZenContact: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (at: number) => interpolate(frame, [at, at + 12], [0, 1], { ...clamp, easing: Easing.spring({ damping: 12 }) });
  const rows: { at: number; icon: string; text: string; bg: string; color: string }[] = [
    { at: 14, icon: "💬", text: `WhatsApp ${ZEN_CONTACT.whatsapp}`, bg: ZEN.whatsapp, color: "#FFFFFF" },
    ...(ZEN_CONTACT.web ? [{ at: 22, icon: "🌐", text: ZEN_CONTACT.web, bg: ZEN.lime, color: ZEN.greenDark }] : []),
    { at: 30, icon: "✉️", text: ZEN_CONTACT.email, bg: "#FFFFFF", color: ZEN.green },
  ];
  return (
    <div style={{ position: "absolute", top: 330, left: 70, right: 70, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, fontFamily: sans }}>
      <div style={{ opacity: pop(0), scale: String(0.6 + 0.4 * pop(0)), borderRadius: "50%", border: "8px solid #FFFFFF", boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>
        <Logo size={260} />
      </div>
      <div style={{ color: "#FFFFFF", fontWeight: 800, fontSize: 58, textAlign: "center", lineHeight: 1.1, opacity: pop(6) }}>
        Viajes hechos por personas, para personas
      </div>
      {rows.map((r) => (
        <div
          key={r.text}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            background: r.bg,
            color: r.color,
            borderRadius: 999,
            padding: "22px 40px",
            fontSize: 48,
            fontWeight: 800,
            boxShadow: "0 14px 34px rgba(0,0,0,0.3)",
            opacity: pop(r.at),
            translate: `0px ${(1 - pop(r.at)) * 60}px`,
          }}
        >
          <span>{r.icon}</span>
          {r.text}
        </div>
      ))}
    </div>
  );
};
