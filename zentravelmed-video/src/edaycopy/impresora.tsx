// EdayCopy Digital · "¿Impresora o fotocopiadora?" — animated, hard-cut shots (marathon template).
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { AnimatedBackground } from "../components/AnimatedBackground";
import { Person } from "../components/Person";
import { sans, serif } from "../fonts";
import { Brand, makeMarathonVideo, Shot } from "../marathon/MarathonTemplate";
import voice from "../voiceover-eday-impresora.json";
import { CMYK, Copier, EdayContact, EdayLogo } from "./components/Copier";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (frame: number, at: number, d = 12) =>
  interpolate(frame, [at, at + d], [0, 1], { ...clamp, easing: Easing.spring({ damping: 11 }) });

// ---------- Brand ----------
const EdayHeader: React.FC<{ label: string }> = ({ label }) => (
  <div style={{ position: "absolute", top: 100, left: 0, right: 0, display: "flex", justifyContent: "center", fontFamily: sans }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, background: "rgba(20,24,29,0.82)", padding: "10px 28px 10px 10px", borderRadius: 999 }}>
      <EdayLogo width={110} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <div style={{ color: "#FFFFFF", fontWeight: 800, fontSize: 40 }}>EdayCopy Digital</div>
        <div style={{ alignSelf: "flex-start", marginTop: 6, background: CMYK.m, color: "#FFFFFF", fontWeight: 800, fontSize: 26, padding: "4px 16px", borderRadius: 999 }}>
          {label}
        </div>
      </div>
    </div>
  </div>
);

const EdayOutro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: 330, opacity: pop(frame, 0), scale: String(0.6 + 0.4 * pop(frame, 0)) }}>
        <EdayLogo width={400} />
      </div>
      <div style={{ position: "absolute", top: 760, opacity: pop(frame, 10) }}>
        <EdayContact dark scale={1.05} />
      </div>
    </AbsoluteFill>
  );
};

const EdayBackground: React.FC = () => (
  <AnimatedBackground
    base="linear-gradient(180deg, #14181D 0%, #1E252C 100%)"
    blobs={[CMYK.c, CMYK.m, "#0A3A5A"]}
    patterns={["grid"]}
    accent={CMYK.c}
  />
);

const EDAY_BRAND: Brand = { Header: EdayHeader, Outro: EdayOutro, Background: EdayBackground, highlight: CMYK.y, music: "music/warm.wav" };

// ---------- Illustrations ----------
// A small desktop inkjet printer that prints sheets one by one.
const Printer: React.FC<{ width: number; printing: boolean }> = ({ width, printing }) => {
  const frame = useCurrentFrame();
  const out = printing ? (frame % 40) / 40 : 0;
  return (
    <svg width={width} height={width * 0.8} viewBox="0 0 500 400" style={{ overflow: "visible" }}>
      <rect x={110} y={20} width={280} height={110} rx={10} fill="#FFFFFF" stroke="#C9D2D7" strokeWidth={4} />
      <rect x={40} y={110} width={420} height={190} rx={36} fill="#E9EDF0" stroke="#B9C3CB" strokeWidth={6} />
      <rect x={300} y={150} width={120} height={40} rx={10} fill="#1B1B1F" />
      <circle cx={320} cy={170} r={8} fill={Math.floor(frame / 8) % 2 ? "#2FD27F" : "#155E3A"} />
      <rect x={90} y={250} width={320} height={16} rx={8} fill="#9AA6AF" />
      <rect x={120} y={258 + out * 90} width={260} height={110} fill="#FFFFFF" stroke="#D5DBE0" strokeWidth={3} opacity={printing ? 1 : 0} />
      <text x={250} y={325 + out * 90} textAnchor="middle" fontSize={44} fontWeight={900} fill={CMYK.m} opacity={printing ? 1 : 0} fontFamily="sans-serif">
        $
      </text>
      <circle cx={100} cy={310} r={14} fill="#4A535A" />
      <circle cx={400} cy={310} r={14} fill="#4A535A" />
    </svg>
  );
};

// Printer VS copier.
const Versus: React.FC = () => {
  const frame = useCurrentFrame();
  const vs = interpolate(frame, [10, 18], [3, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 520, left: interpolate(frame, [0, 10], [-500, 40], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>
        <Printer width={430} printing={false} />
        <div style={{ textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 52, color: "#FFFFFF" }}>Impresora</div>
      </div>
      <div style={{ position: "absolute", top: 430, right: interpolate(frame, [0, 10], [-500, 30], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>
        <Copier width={460} scanFrom={20} paperAt={40} steam={false} />
        <div style={{ textAlign: "center", fontFamily: sans, fontWeight: 900, fontSize: 52, color: "#FFFFFF" }}>Fotocopiadora</div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: serif,
          fontWeight: 900,
          fontSize: 190,
          color: CMYK.y,
          textShadow: "0 0 40px rgba(255,212,0,0.7), 0 10px 30px rgba(0,0,0,0.6)",
          opacity: frame >= 10 ? 1 : 0,
          scale: String(vs),
          rotate: "-8deg",
        }}
      >
        VS
      </div>
    </AbsoluteFill>
  );
};

// Pages raining down, each one costing money.
const MoneySheets: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #3A1030 0%, #14181D 80%)" }}>
      {Array.from({ length: 18 }, (_, i) => {
        const y = ((random(`my${i}`) * 1500 + frame * (8 + random(`mv${i}`) * 8)) % 1500) + 200;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 40 + random(`mx${i}`) * 880,
              top: y,
              width: 150,
              height: 200,
              background: "#FFFFFF",
              borderRadius: 8,
              rotate: `${(random(`mr${i}`) - 0.5) * 60 + frame * (i % 2 ? 2 : -2)}deg`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 90,
              fontWeight: 900,
              color: CMYK.m,
              fontFamily: sans,
              boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
            }}
          >
            $
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 740, left: 60, right: 60, textAlign: "center", fontFamily: serif, fontWeight: 900, fontSize: 92, color: "#FFFFFF", background: "rgba(20,24,29,0.88)", borderRadius: 40, padding: "26px 30px", boxShadow: "0 20px 50px rgba(0,0,0,0.5)", opacity: pop(frame, 6) }}>
        Pagás de más en cada hoja 😬
      </div>
    </AbsoluteFill>
  );
};

// The printer: cheap to buy, expensive per page.
const PrinterScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: 560 }}>
        <Printer width={640} printing />
      </div>
      <div style={{ position: "absolute", top: 340, background: "#2FD27F", color: "#0B2E1A", fontFamily: sans, fontWeight: 900, fontSize: 56, padding: "16px 34px", borderRadius: 999, rotate: "-4deg", opacity: pop(frame, 4) }}>
        Barata de comprar 🙂
      </div>
      <div style={{ position: "absolute", top: 1130, background: CMYK.m, color: "#FFFFFF", fontFamily: sans, fontWeight: 900, fontSize: 56, padding: "16px 34px", borderRadius: 999, rotate: "3deg", opacity: pop(frame, 40) }}>
        Cara por hoja 😬
      </div>
      <div style={{ position: "absolute", top: 380, right: 80 }}>
        <Person size={220} mood="happy" shirt={CMYK.c} skin="#E7B58C" hair="#3A2618" />
      </div>
    </AbsoluteFill>
  );
};

// Illustrative cost-per-page chart (no prices).
const CostChart: React.FC = () => {
  const frame = useCurrentFrame();
  const bars = [
    { label: "Impresora", h: 420, color: CMYK.m, emoji: "😬", at: 6 },
    { label: "Fotocopiadora", h: 150, color: CMYK.c, emoji: "😎", at: 16 },
  ];
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: sans }}>
      <div style={{ position: "absolute", top: 380, width: 880, background: "#FFFFFF", borderRadius: 40, padding: "30px 50px 24px", boxSizing: "border-box", boxShadow: "0 30px 70px rgba(0,0,0,0.4)" }}>
        <div style={{ textAlign: "center", fontSize: 54, fontWeight: 900, color: CMYK.k }}>Costo por hoja</div>
        <div style={{ height: 560, display: "flex", alignItems: "flex-end", justifyContent: "space-around", borderBottom: `6px solid ${CMYK.k}` }}>
          {bars.map((b) => {
            const g = pop(frame, b.at, 22);
            return (
              <div key={b.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                <div style={{ fontSize: 80, opacity: g }}>{b.emoji}</div>
                <div style={{ width: 230, height: b.h * g, background: b.color, borderRadius: "26px 26px 0 0" }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", marginTop: 14 }}>
          {bars.map((b) => (
            <div key={b.label} style={{ width: 340, textAlign: "center", fontSize: 46, fontWeight: 800, color: "#3C4650" }}>
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// A busy office: the copier throws out page after page.
const OfficeCopier: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 500, left: 260 }}>
        <Copier width={560} scanFrom={0} paperAt={0} steam={false} />
      </div>
      {Array.from({ length: 10 }, (_, i) => {
        const t = ((frame + i * 6) % 40) / 40;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 380 - t * 340,
              top: 760 - Math.sin(t * Math.PI) * 300,
              width: 130,
              height: 170,
              background: "#FFFFFF",
              borderRadius: 6,
              rotate: `${-t * 200}deg`,
              boxShadow: "0 6px 14px rgba(0,0,0,0.3)",
              opacity: 1 - t * 0.3,
            }}
          />
        );
      })}
      <div style={{ position: "absolute", top: 950, right: 40 }}>
        <Person size={240} mood="happy" shirt={CMYK.m} skin="#C98B5E" hair="#1E140D" />
      </div>
      <div style={{ position: "absolute", top: 1010, left: 30 }}>
        <Person size={220} mood="happy" shirt={CMYK.c} skin="#E7B58C" hair="#3A2618" />
      </div>
      <div style={{ position: "absolute", top: 360, left: 0, right: 0, textAlign: "center" }}>
        <span style={{ background: CMYK.y, color: CMYK.k, fontFamily: sans, fontWeight: 900, fontSize: 58, padding: "14px 34px", borderRadius: 999, opacity: pop(frame, 6) }}>
          Todos los días 💪
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Scan · copy · print orbiting the copier.
const Multifunction: React.FC = () => {
  const frame = useCurrentFrame();
  const items = [
    { e: "🖨️", t: "Imprime", c: CMYK.c },
    { e: "📄", t: "Copia", c: CMYK.m },
    { e: "🔍", t: "Escanea", c: CMYK.y },
  ];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 560, left: 310 }}>
        <Copier width={460} scanFrom={4} paperAt={20} steam={false} />
      </div>
      {items.map((it, i) => {
        const a = (frame / 30) * 1.4 + (i * Math.PI * 2) / 3;
        const p = pop(frame, 4 + i * 6);
        return (
          <div
            key={it.t}
            style={{
              position: "absolute",
              left: 540 + Math.cos(a) * 380 - 130,
              top: 800 + Math.sin(a) * 330 - 80,
              width: 260,
              background: "#FFFFFF",
              borderRadius: 30,
              padding: "14px 10px",
              textAlign: "center",
              fontFamily: sans,
              boxShadow: "0 18px 40px rgba(0,0,0,0.4)",
              borderTop: `10px solid ${it.c}`,
              opacity: p,
              scale: String(0.4 + 0.6 * p),
            }}
          >
            <div style={{ fontSize: 80 }}>{it.e}</div>
            <div style={{ fontSize: 46, fontWeight: 900, color: CMYK.k }}>{it.t}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Rent it, and if it breaks, the technician fixes it.
const RentRepair: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 340, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24 }}>
        {[
          { t: "🔑 Alquilala", c: CMYK.c, at: 4 },
          { t: "🔧 Te la reparamos", c: CMYK.m, at: 30 },
        ].map((b) => (
          <span key={b.t} style={{ background: b.c, color: "#FFFFFF", fontFamily: sans, fontWeight: 900, fontSize: 50, padding: "14px 30px", borderRadius: 999, opacity: pop(frame, b.at), scale: String(0.5 + 0.5 * pop(frame, b.at)) }}>
            {b.t}
          </span>
        ))}
      </div>
      <div style={{ position: "absolute", top: 560, right: 90 }}>
        <Copier width={480} scanFrom={50} paperAt={70} steam={false} />
        <div style={{ position: "absolute", top: -30, right: -20, fontSize: 120, opacity: pop(frame, 70) }}>✅</div>
      </div>
      <div style={{ position: "absolute", top: 820, left: 40, translate: `${interpolate(frame, [20, 40], [-500, 0], { ...clamp, easing: Easing.spring({ damping: 14 }) })}px 0px` }}>
        <Person size={300} mood="happy" shirt={CMYK.c} skin="#C98B5E" hair="#1E140D" prop="wrench" />
      </div>
    </AbsoluteFill>
  );
};

const scene = (C: React.FC, weight = 1): Shot => ({ kind: "scene", C, weight });

export const EdayImpresora = makeMarathonVideo({
  voice,
  voiceFolder: "eday-impresora",
  label: "¿Impresora o fotocopiadora?",
  rate: 1,
  brand: EDAY_BRAND,
  steps: [
    { name: "Gancho", shots: [scene(Versus, 1.3), scene(MoneySheets)] },
    { name: "Impresora", shots: [scene(PrinterScene), scene(MoneySheets, 0.7)] },
    { name: "Fotocopiadora", shots: [scene(OfficeCopier), scene(CostChart)] },
    { name: "Multifunción", shots: [scene(Multifunction)] },
    { name: "Alquiler", shots: [scene(RentRepair)] },
    { name: "Cierre" },
  ],
});
