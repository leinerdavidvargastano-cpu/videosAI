// EdayCopy Digital · static ad (Instagram/Facebook post 4:5, 1080×1350).
// Style taken from the references in videosIA/marketing-higgsfield/ejemplos: bold two-tone headline,
// the copier as hero, CMYK accents, service list with round icons, CTA button and a contact strip.
import React from "react";
import { AbsoluteFill } from "remotion";
import { sans } from "../fonts";
import { CMYK, Copier, EDAY_CONTACT, EdayLogo } from "./components/Copier";

const services = [
  { icon: "🔧", text: "Reparación de fotocopiadoras" },
  { icon: "🖨️", text: "Alquiler para tu oficina" },
  { icon: "🛠️", text: "Servicio técnico" },
];

export const EdayAdPost: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(160deg, #FFFFFF 0%, #EEF3F7 55%, #DDE6EE 100%)", fontFamily: sans, overflow: "hidden" }}>
    {/* CMYK ribbon sweeping behind the copier */}
    <svg width={1080} height={1350} style={{ position: "absolute", inset: 0 }}>
      {[CMYK.c, CMYK.m, CMYK.y].map((c, i) => (
        <path
          key={c}
          d={`M${560 + i * 20} ${1350} C ${640 + i * 30} 1000, ${1150 - i * 20} 980, ${980 - i * 20} 560 S ${1120 + i * 10} 160, ${1080} ${120 + i * 40}`}
          fill="none"
          stroke={c}
          strokeWidth={46}
          strokeLinecap="round"
          opacity={0.9}
        />
      ))}
    </svg>

    {/* Header: logo + location tag */}
    <div style={{ position: "absolute", top: 50, left: 60, right: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <EdayLogo width={210} />
      <div style={{ background: CMYK.m, color: "#FFFFFF", fontWeight: 900, fontSize: 30, padding: "12px 26px", borderRadius: 999 }}>📍 Medellín</div>
    </div>

    {/* Headline */}
    <div style={{ position: "absolute", top: 280, left: 60, width: 540, lineHeight: 0.98, whiteSpace: "nowrap" }}>
      <div style={{ fontWeight: 900, fontSize: 72, color: CMYK.k, letterSpacing: -2 }}>TU OFICINA</div>
      <div style={{ fontWeight: 900, fontSize: 72, color: CMYK.k, letterSpacing: -2 }}>NO PARA.</div>
      <div style={{ fontWeight: 900, fontSize: 72, color: CMYK.m, letterSpacing: -2 }}>TU COPIADORA</div>
      <div style={{ fontWeight: 900, fontSize: 72, color: CMYK.c, letterSpacing: -2 }}>TAMPOCO.</div>
      <div style={{ display: "flex", height: 10, width: 420, marginTop: 26, borderRadius: 5, overflow: "hidden" }}>
        {[CMYK.c, CMYK.m, CMYK.y, CMYK.k].map((c) => (
          <div key={c} style={{ flex: 1, background: c }} />
        ))}
      </div>
      <div style={{ marginTop: 22, fontSize: 30, fontWeight: 700, color: "#3C4650", lineHeight: 1.25, whiteSpace: "normal", width: 520 }}>{EDAY_CONTACT.slogan}</div>
    </div>

    {/* Services with round icons */}
    <div style={{ position: "absolute", top: 760, left: 60, display: "flex", flexDirection: "column", gap: 16 }}>
      {services.map((s) => (
        <div key={s.text} style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 74,
              height: 74,
              borderRadius: 37,
              background: "#FFFFFF",
              border: `4px solid ${CMYK.c}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 38,
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
            }}
          >
            {s.icon}
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: CMYK.k }}>{s.text}</div>
        </div>
      ))}
    </div>

    {/* Hero copier with a page coming out */}
    <div style={{ position: "absolute", top: 560, right: 30, filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.25))" }}>
      <Copier width={430} scanFrom={-100} paperAt={-100} steam={false} />
    </div>
    {/* flying pages with CMYK prints */}
    {[
      { x: 660, y: 390, r: -18, c: CMYK.c },
      { x: 820, y: 300, r: 14, c: CMYK.m },
      { x: 940, y: 420, r: -8, c: CMYK.y },
    ].map((p) => (
      <div
        key={p.c}
        style={{
          position: "absolute",
          left: p.x,
          top: p.y,
          width: 120,
          height: 156,
          background: "#FFFFFF",
          borderRadius: 8,
          rotate: `${p.r}deg`,
          boxShadow: "0 14px 28px rgba(0,0,0,0.18)",
          padding: 14,
          boxSizing: "border-box",
        }}
      >
        <div style={{ height: 56, borderRadius: 6, background: p.c }} />
        <div style={{ height: 8, marginTop: 12, width: "80%", background: "#C9D2D7", borderRadius: 4 }} />
        <div style={{ height: 8, marginTop: 8, width: "60%", background: "#C9D2D7", borderRadius: 4 }} />
      </div>
    ))}

    {/* CTA */}
    <div
      style={{
        position: "absolute",
        top: 1078,
        left: 60,
        display: "flex",
        alignItems: "center",
        gap: 14,
        background: "#25D366",
        color: "#FFFFFF",
        fontWeight: 900,
        fontSize: 40,
        padding: "20px 38px",
        borderRadius: 999,
        boxShadow: "0 16px 34px rgba(37,211,102,0.35)",
      }}
    >
      Escríbenos por WhatsApp →
    </div>

    {/* Contact strip */}
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 100,
        background: CMYK.k,
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        fontSize: 30,
        fontWeight: 800,
      }}
    >
      <span>💬 {EDAY_CONTACT.whatsapp.join(" · ")}</span>
      <span style={{ color: CMYK.y }}>🌐 {EDAY_CONTACT.web}</span>
    </div>
  </AbsoluteFill>
);
