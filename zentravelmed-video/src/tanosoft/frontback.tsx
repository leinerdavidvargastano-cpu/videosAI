// TanoSoft · "Frontend y backend": what each one is, explained with a restaurant
// (dining room = frontend, kitchen = backend, waiter = API). Same template as Git y GitHub.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { Person } from "../components/Person";
import { sans, serif } from "../fonts";
import { makeMarathonVideo, Shot } from "../marathon/MarathonTemplate";
import voice from "../voiceover-tanosoft-frontend.json";
import { Centered, clamp, mono, Pill, pop, slide, T, TANO_BRAND, TanoMark, TanoOutro } from "./gitgithub";

const CREAM = "#FBF6EE";
const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------- Illustrations ----------
const Phone: React.FC<{ width: number; glow?: string; children?: React.ReactNode }> = ({ width, glow, children }) => (
  <div
    style={{
      width,
      height: width * 1.9,
      borderRadius: width * 0.15,
      background: "#1A0D12",
      padding: width * 0.045,
      boxSizing: "border-box",
      boxShadow: `0 30px 70px rgba(0,0,0,0.5)${glow ? `, 0 0 80px ${glow}` : ""}`,
    }}
  >
    <div style={{ width: "100%", height: "100%", borderRadius: width * 0.11, background: CREAM, overflow: "hidden", position: "relative", fontFamily: sans }}>{children}</div>
  </div>
);

const AppBar: React.FC<{ title: string; size: number }> = ({ title, size }) => (
  <div style={{ background: `linear-gradient(90deg, ${T.rose}, ${T.wine})`, padding: `${size * 1.1}px ${size * 0.7}px ${size * 0.5}px`, color: "#FFFFFF", fontWeight: 900, fontSize: size }}>{title}</div>
);

// A server: stacked units with blinking lights.
const Server: React.FC<{ width: number; units?: number; ok?: number }> = ({ width, units = 3, ok = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ width, position: "relative" }}>
      <div style={{ background: "#2E1C22", borderRadius: width * 0.08, padding: width * 0.06, display: "flex", flexDirection: "column", gap: width * 0.05, boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
        {Array.from({ length: units }, (_, i) => (
          <div key={i} style={{ height: width * 0.22, background: "#1A0D12", borderRadius: width * 0.04, display: "flex", alignItems: "center", gap: width * 0.04, padding: `0 ${width * 0.07}px` }}>
            {[0, 1, 2].map((k) => (
              <div
                key={k}
                style={{
                  width: width * 0.06,
                  height: width * 0.06,
                  borderRadius: "50%",
                  background: k === 0 ? T.green : random(`led${i}${k}${Math.floor(frame / 5)}`) > 0.5 ? T.sand : "#4B2A33",
                }}
              />
            ))}
            <div style={{ flex: 1, height: width * 0.03, borderRadius: 99, background: "#3A2A30", marginLeft: width * 0.05 }} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", right: -width * 0.12, top: -width * 0.14, fontSize: width * 0.36, opacity: ok, scale: String(0.4 + 0.6 * ok) }}>✅</div>
    </div>
  );
};

const Gear: React.FC<{ size: number; color: string; speed: number }> = ({ size, color, speed }) => {
  const frame = useCurrentFrame();
  const teeth = 10;
  return (
    <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ rotate: `${frame * speed}deg` }}>
      {Array.from({ length: teeth }, (_, i) => (
        <rect key={i} x={-7} y={-50} width={14} height={20} rx={3} fill={color} transform={`rotate(${(360 / teeth) * i})`} />
      ))}
      <circle r={36} fill={color} />
      <circle r={13} fill={T.bg} />
    </svg>
  );
};

const Table: React.FC<{ width: number; children?: React.ReactNode }> = ({ width, children }) => (
  <div style={{ width, position: "relative" }}>
    <div style={{ position: "absolute", bottom: width * 0.2, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: width * 0.05 }}>{children}</div>
    <div style={{ height: width * 0.2, background: CREAM, borderRadius: `${width * 0.04}px ${width * 0.04}px 0 0`, borderBottom: `${width * 0.05}px solid ${T.wine}`, boxShadow: "0 20px 40px rgba(0,0,0,0.35)" }} />
    <div style={{ display: "flex", justifyContent: "space-between", padding: `0 ${width * 0.12}px` }}>
      {[0, 1].map((i) => (
        <div key={i} style={{ width: width * 0.05, height: width * 0.32, background: T.sand }} />
      ))}
    </div>
  </div>
);

// ---------- Hook ----------
// Hook 1: the screen splits in two, frontend above, backend below.
const VsSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const open = interpolate(frame, [0, 12], [0, 1], ease);
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 300, left: 0, right: 0, height: 520, background: "rgba(233,216,190,0.12)", translate: `${(1 - open) * -1100}px 0px` }}>
        <div style={{ position: "absolute", left: 90, top: 40 }}>
          <Phone width={230}>
            <AppBar title="Tu app" size={26} />
            {[T.beige, T.rose, T.green].map((c, i) => (
              <div key={c} style={{ margin: "16px 14px 0", height: 56, borderRadius: 14, background: "#EADFCF", display: "flex", alignItems: "center", gap: 10, padding: "0 12px", opacity: pop(frame, 8 + i * 3) }}>
                <div style={{ width: 30, height: 30, borderRadius: 9, background: c }} />
                <div style={{ width: 90 - i * 16, height: 12, borderRadius: 6, background: "#B8A48C" }} />
              </div>
            ))}
          </Phone>
        </div>
        <div style={{ position: "absolute", left: 400, top: 150 }}>
          <div style={{ fontFamily: serif, fontWeight: 900, fontSize: 120, color: T.beige }}>Frontend</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#FFFFFF", opacity: pop(frame, 14) }}>👀 lo que ves</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 840, left: 0, right: 0, height: 520, background: "rgba(0,0,0,0.3)", translate: `${(1 - open) * 1100}px 0px` }}>
        <div style={{ position: "absolute", left: 80, top: 150 }}>
          <div style={{ fontFamily: serif, fontWeight: 900, fontSize: 120, color: T.rose }}>Backend</div>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#FFFFFF", opacity: pop(frame, 18) }}>🙈 lo que no ves</div>
        </div>
        <div style={{ position: "absolute", right: 70, top: 70 }}>
          <Gear size={240} color={T.wine} speed={4} />
        </div>
        <div style={{ position: "absolute", right: 250, top: 290 }}>
          <Gear size={150} color={T.sand} speed={-6.4} />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 730,
          left: 450,
          width: 180,
          height: 180,
          borderRadius: "50%",
          background: T.beige,
          color: T.ink,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 900,
          fontSize: 110,
          boxShadow: "0 0 60px rgba(233,216,190,0.6)",
          opacity: pop(frame, 10),
          scale: String(interpolate(frame, [10, 18], [2.6, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5) })),
          rotate: `${Math.sin(frame / 5) * 8}deg`,
        }}
      >
        ¿?
      </div>
    </AbsoluteFill>
  );
};

// Hook 2: "I'll explain it with a restaurant": a storefront with a striped awning.
const Storefront: React.FC = () => {
  const frame = useCurrentFrame();
  const doorOpen = interpolate(frame, [16, 30], [0, 1], ease);
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Centered top={330}>
        <Pill bg={T.beige} color={T.ink} size={52} p={pop(frame, 0)}>
          Te lo explico con un restaurante 🍽️
        </Pill>
      </Centered>
      <div style={{ position: "absolute", top: 500, left: 140, width: 800, translate: `0px ${slide(frame, 0, 14) * 900}px` }}>
        <div style={{ background: T.wine, borderRadius: "30px 30px 0 0", padding: "22px 0", textAlign: "center", fontFamily: serif, fontWeight: 900, fontSize: 64, color: T.beige }}>Restaurante</div>
        <div style={{ display: "flex", height: 90 }}>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} style={{ flex: 1, background: i % 2 ? CREAM : T.rose, borderRadius: "0 0 60px 60px" }} />
          ))}
        </div>
        <div style={{ background: "#EADFCF", height: 560, display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 50px", boxSizing: "border-box" }}>
          <div style={{ width: 230, height: 230, marginBottom: 200, background: "#F7E7B8", border: `14px solid ${T.sand}`, borderRadius: 16, boxShadow: "inset 0 0 40px rgba(232,196,138,0.9)" }} />
          <div style={{ width: 230, height: 400, background: "#3A2A30", borderRadius: "120px 120px 0 0", overflow: "hidden", position: "relative", perspective: 800 }}>
            <div style={{ position: "absolute", inset: 0, background: "#F7E7B8" }} />
            <div style={{ position: "absolute", inset: 0, background: T.wine, transformOrigin: "left center", rotate: `y ${-doorOpen * 75}deg`, border: `8px solid ${T.ink}`, boxSizing: "border-box", borderRadius: "120px 120px 0 0" }} />
          </div>
          <div style={{ width: 230, height: 230, marginBottom: 200, background: "#F7E7B8", border: `14px solid ${T.sand}`, borderRadius: 16, boxShadow: "inset 0 0 40px rgba(232,196,138,0.9)" }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1100, left: 470, fontSize: 130, opacity: pop(frame, 26), scale: String(0.4 + 0.6 * pop(frame, 26)) }}>🍝</div>
    </AbsoluteFill>
  );
};

// ---------- Frontend ----------
// Frontend 1: the dining room, a happy customer at the table with the menu.
const DiningRoom: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Centered top={320}>
        <Pill bg={T.beige} color={T.ink} size={54} p={pop(frame, 0)}>
          🎨 Frontend = el salón
        </Pill>
      </Centered>
      {/* lamps */}
      {[260, 820].map((x, i) => (
        <div key={x} style={{ position: "absolute", left: x - 60, top: 440, opacity: pop(frame, 4 + i * 3) }}>
          <div style={{ width: 6, height: 70, background: T.sand, margin: "0 auto" }} />
          <div style={{ width: 120, height: 60, background: T.beige, borderRadius: "60px 60px 10px 10px", boxShadow: `0 40px 80px rgba(247,231,184,${0.5 + 0.2 * Math.sin(frame / 6 + i)})` }} />
        </div>
      ))}
      <div style={{ position: "absolute", top: 640, left: 60 }}>
        <Person size={260} mood="happy" shirt={T.rose} skin="#E7B58C" hair="#2A1B12" />
      </div>
      <div style={{ position: "absolute", top: 860, left: 300 }}>
        <Table width={640}>
          <div style={{ fontSize: 90, opacity: pop(frame, 8) }}>🕯️</div>
          <div style={{ fontSize: 110, opacity: pop(frame, 12) }}>🍽️</div>
          <div
            style={{
              width: 150,
              height: 200,
              background: T.wine,
              borderRadius: 14,
              border: `6px solid ${T.beige}`,
              color: T.beige,
              fontFamily: serif,
              fontWeight: 900,
              fontSize: 34,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              rotate: `${interpolate(frame, [14, 26], [-90, -8], ease)}deg`,
              opacity: pop(frame, 14),
            }}
          >
            Menú
          </div>
        </Table>
      </div>
      <div style={{ position: "absolute", top: 1190, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 24 }}>
        <Pill bg="rgba(255,255,255,0.14)" size={46} p={pop(frame, 22)}>
          👀 Lo ves
        </Pill>
        <Pill bg="rgba(255,255,255,0.14)" size={46} p={pop(frame, 28)}>
          👆 Lo tocas
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

// Frontend 2: the app screen builds itself: colours, menu, buttons; a finger taps.
const AppScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const items = [
    { e: "🍕", n: "Pizza", c: T.beige },
    { e: "🍔", n: "Hamburguesa", c: T.rose },
    { e: "🥗", n: "Ensalada", c: T.green },
  ];
  const tapT = interpolate(frame, [34, 44], [0, 1], ease);
  const pressed = frame >= 44 && frame < 52;
  const callout = (label: string, top: number, side: "l" | "r", at: number) => (
    <div style={{ position: "absolute", top, [side === "l" ? "left" : "right"]: 30, display: "flex", alignItems: "center", flexDirection: side === "l" ? "row" : "row-reverse", gap: 10, opacity: pop(frame, at), scale: String(0.5 + 0.5 * pop(frame, at)) }}>
      <div style={{ background: T.sand, color: T.ink, fontWeight: 900, fontSize: 38, padding: "10px 22px", borderRadius: 999 }}>{label}</div>
      <div style={{ width: 60, height: 6, background: T.sand, borderRadius: 3 }} />
    </div>
  );
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 310, left: 340, translate: `0px ${slide(frame, 0, 12) * 900}px` }}>
        <Phone width={400} glow="rgba(233,216,190,0.3)">
          <div style={{ opacity: pop(frame, 6) }}>
            <AppBar title="🍽️ Menú" size={38} />
          </div>
          {items.map((it, i) => (
            <div key={it.n} style={{ margin: "20px 20px 0", height: 104, borderRadius: 22, background: "#EADFCF", display: "flex", alignItems: "center", gap: 16, padding: "0 18px", borderLeft: `12px solid ${it.c}`, translate: `${slide(frame, 10 + i * 4, 12) * 400}px 0px` }}>
              <span style={{ fontSize: 56 }}>{it.e}</span>
              <span style={{ fontWeight: 900, fontSize: 30, color: T.ink }}>{it.n}</span>
            </div>
          ))}
          <div
            style={{
              position: "absolute",
              left: 30,
              right: 30,
              bottom: 40,
              height: 100,
              borderRadius: 999,
              background: pressed ? T.green : T.wine,
              color: "#FFFFFF",
              fontWeight: 900,
              fontSize: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: pop(frame, 24),
              scale: String((0.5 + 0.5 * pop(frame, 24)) * (pressed ? 0.92 : 1)),
            }}
          >
            {pressed || frame >= 52 ? "✅ Pedido" : "Pedir"}
          </div>
        </Phone>
      </div>
      {callout("🎨 Colores", 420, "l", 8)}
      {callout("📋 Menú", 640, "r", 14)}
      {callout("🔘 Botones", 1000, "l", 26)}
      <div style={{ position: "absolute", left: lerp(900, 560, tapT), top: lerp(1300, 1030, tapT), fontSize: 130, opacity: frame >= 32 ? 1 : 0, scale: String(pressed ? 0.85 : 1) }}>👆</div>
    </AbsoluteFill>
  );
};

// ---------- Backend ----------
// Backend 1: the kitchen behind the door: a chef, a steaming pot, fire.
const Kitchen: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Centered top={320}>
        <Pill bg={T.wine} size={54} p={pop(frame, 0)}>
          ⚙️ Backend = la cocina
        </Pill>
      </Centered>
      {/* tiled wall */}
      <div style={{ position: "absolute", top: 450, left: 60, width: 960, height: 820, borderRadius: 36, overflow: "hidden", background: "#2A1418", backgroundImage: "linear-gradient(rgba(255,255,255,0.06) 3px, transparent 3px), linear-gradient(90deg, rgba(255,255,255,0.06) 3px, transparent 3px)", backgroundSize: "80px 80px", opacity: pop(frame, 2) }}>
        {/* stove */}
        <div style={{ position: "absolute", bottom: 0, left: 380, width: 520, height: 260, background: "#5A4A50", borderRadius: "20px 20px 0 0" }}>
          <div style={{ position: "absolute", top: 70, left: 60, width: 400, height: 30, borderRadius: 15, background: "#3A2A30" }} />
        </div>
        {/* pot + flames */}
        <div style={{ position: "absolute", bottom: 240, left: 500, width: 280, height: 170, background: "#9CA3AF", borderRadius: "10px 10px 60px 60px", border: "8px solid #6B7280", boxSizing: "border-box" }} />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} style={{ position: "absolute", bottom: 196, left: 520 + i * 62, fontSize: 64, scale: String(0.85 + 0.25 * Math.abs(Math.sin(frame / 3 + i))) }}>
            🔥
          </div>
        ))}
        {/* steam */}
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((frame + i * 12) % 60) / 60;
          return <div key={i} style={{ position: "absolute", left: 560 + (i % 3) * 60 + Math.sin(t * 6 + i) * 20, bottom: 420 + t * 280, width: 70, height: 70, borderRadius: "50%", background: "rgba(255,255,255,0.5)", opacity: (1 - t) * 0.8, scale: String(0.6 + t) }} />;
        })}
        <div style={{ position: "absolute", left: 60, bottom: 30, fontSize: 300, translate: `0px ${Math.abs(Math.sin(frame / 6)) * -16}px` }}>👨‍🍳</div>
      </div>
      <div style={{ position: "absolute", top: 1180, right: 90, rotate: "-6deg" }}>
        <Pill bg={T.sand} color={T.ink} size={46} p={pop(frame, 20)}>
          🙈 No la ves
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

// Backend 2: the server does the work: saves data, checks the password, processes payments.
const ServerJobs: React.FC = () => {
  const frame = useCurrentFrame();
  const jobs = [
    { e: "🗄️", t: "Guarda tus datos", at: 8 },
    { e: "🔑", t: "Revisa tu clave", at: 20 },
    { e: "💳", t: "Procesa los pagos", at: 32 },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 330, left: 340, opacity: pop(frame, 0), scale: String(0.6 + 0.4 * pop(frame, 0)) }}>
        <Server width={400} />
        <div style={{ textAlign: "center", marginTop: 14, fontFamily: mono, fontWeight: 700, fontSize: 38, color: T.beige }}>servidor</div>
      </div>
      {jobs.map((j, i) => {
        const done = pop(frame, j.at + 10);
        return (
          <div
            key={j.t}
            style={{
              position: "absolute",
              top: 840 + i * 150,
              left: 90,
              width: 900,
              height: 125,
              background: CREAM,
              borderRadius: 28,
              borderLeft: `16px solid ${[T.beige, T.rose, T.green][i]}`,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "0 30px",
              boxShadow: "0 18px 36px rgba(0,0,0,0.35)",
              translate: `${slide(frame, j.at, 12) * (i % 2 ? 1000 : -1000)}px 0px`,
            }}
          >
            <span style={{ fontSize: 70 }}>{j.e}</span>
            <span style={{ flex: 1, fontSize: 50, fontWeight: 900, color: T.ink }}>{j.t}</span>
            <span style={{ fontSize: 64, opacity: done, scale: String(0.3 + 0.7 * done) }}>✅</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- API ----------
// API 1: the waiter takes the order to the kitchen and brings the food back.
const Waiter: React.FC = () => {
  const frame = useCurrentFrame();
  // 0..1 goes to the kitchen, 1..2 comes back
  const trip = interpolate(frame, [6, 26, 34, 54], [0, 1, 1, 2], ease);
  const x = trip <= 1 ? lerp(250, 640, trip) : lerp(640, 250, trip - 1);
  const carry = trip < 1 ? "📝" : trip >= 1 && frame >= 30 ? "🍝" : "";
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <Centered top={320}>
        <Pill bg={T.green} color="#052E16" size={54} p={pop(frame, 0)}>
          🤵 API = el mesero
        </Pill>
      </Centered>
      {/* zones */}
      <div style={{ position: "absolute", top: 470, left: 40, width: 480, height: 760, borderRadius: 36, background: "rgba(233,216,190,0.14)", border: `4px dashed ${T.beige}` }} />
      <div style={{ position: "absolute", top: 470, right: 40, width: 480, height: 760, borderRadius: 36, background: "rgba(0,0,0,0.3)", border: `4px dashed ${T.rose}` }} />
      <div style={{ position: "absolute", top: 490, left: 40, width: 480, textAlign: "center", fontWeight: 900, fontSize: 46, color: T.beige }}>Salón · frontend</div>
      <div style={{ position: "absolute", top: 490, right: 40, width: 480, textAlign: "center", fontWeight: 900, fontSize: 46, color: T.rose }}>Cocina · backend</div>
      <div style={{ position: "absolute", top: 640, left: 70, fontSize: 170 }}>🧑</div>
      <div style={{ position: "absolute", top: 640, right: 70, fontSize: 170 }}>👨‍🍳</div>
      {/* the waiter */}
      <div style={{ position: "absolute", top: 860, left: x, width: 200, display: "flex", flexDirection: "column", alignItems: "center", translate: `0px ${Math.abs(Math.sin(frame / 2.5)) * -14}px` }}>
        <div style={{ fontSize: 90, height: 110, scale: String(carry ? 1 : 0) }}>{carry}</div>
        <div style={{ fontSize: 190, lineHeight: 1, scale: `${trip > 1 ? -1 : 1} 1` }}>🤵</div>
      </div>
      <div style={{ position: "absolute", top: 1130, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 20 }}>
        <Pill bg={T.beige} color={T.ink} size={38} p={pop(frame, 12)}>
          Lleva el pedido ➡️
        </Pill>
        <Pill bg={T.wine} size={38} p={pop(frame, 40)}>
          ⬅️ Trae la respuesta
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

// API 2: same thing in software: phone ⇄ server, request goes, response comes back.
const ApiFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const go = interpolate(frame, [10, 28], [0, 1], ease);
  const back = interpolate(frame, [32, 50], [0, 1], ease);
  const laneL = 330;
  const laneR = 760;
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 470, left: 50, opacity: pop(frame, 0) }}>
        <Phone width={250}>
          <AppBar title="Tu app" size={28} />
          <div style={{ margin: 18, fontSize: 70, textAlign: "center", opacity: frame >= 50 ? 1 : 0.15 }}>🍕🍔🥗</div>
        </Phone>
      </div>
      <div style={{ position: "absolute", top: 590, right: 60, opacity: pop(frame, 4) }}>
        <Server width={260} ok={pop(frame, 30)} />
      </div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ background: T.sand, color: T.ink, fontFamily: mono, fontWeight: 900, fontSize: 64, padding: "10px 40px", borderRadius: 24, opacity: pop(frame, 6), boxShadow: "0 0 40px rgba(205,178,138,0.6)" }}>API</div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={laneL} y1={760} x2={laneR} y2={760} stroke="rgba(255,255,255,0.3)" strokeWidth={6} strokeDasharray="14 12" />
        <line x1={laneL} y1={980} x2={laneR} y2={980} stroke="rgba(255,255,255,0.3)" strokeWidth={6} strokeDasharray="14 12" />
      </svg>
      <div style={{ position: "absolute", top: 700, left: lerp(laneL, laneR - 230, go), opacity: frame >= 10 && frame < 32 ? 1 : 0, fontFamily: mono, fontWeight: 700, fontSize: 34, background: T.beige, color: T.ink, padding: "10px 18px", borderRadius: 14 }}>
        pedido ➡️
      </div>
      <div style={{ position: "absolute", top: 920, left: lerp(laneR - 260, laneL, back), opacity: frame >= 32 && frame < 54 ? 1 : 0, fontFamily: mono, fontWeight: 700, fontSize: 34, background: T.wine, color: "#FFFFFF", padding: "10px 18px", borderRadius: 14 }}>
        ⬅️ respuesta
      </div>
      <Centered top={1150}>
        <div style={{ fontFamily: mono, fontSize: 40, fontWeight: 700, color: T.green, background: "#1A0D12", padding: "18px 30px", borderRadius: 20, border: "3px solid #334155", opacity: pop(frame, 44) }}>
          {'{ "menu": ["🍕", "🍔", "🥗"] }'}
        </div>
      </Centered>
    </AbsoluteFill>
  );
};

// ---------- Example ----------
// Example 1: you tap "Pagar"; the request flies to the server, which checks it.
const PayTap: React.FC = () => {
  const frame = useCurrentFrame();
  const tapT = interpolate(frame, [4, 14], [0, 1], ease);
  const pressed = frame >= 14 && frame < 20;
  const fly = interpolate(frame, [18, 34], [0, 1], ease);
  const from = { x: 330, y: 1000 };
  const to = { x: 790, y: 560 };
  const checking = frame >= 34 && frame < 46;
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 560, left: 90 }}>
        <Phone width={380}>
          <AppBar title="🛒 Carrito" size={34} />
          <div style={{ padding: "30px 26px", fontSize: 36, color: T.ink, fontWeight: 700 }}>
            <div>🍕 Pizza</div>
            <div style={{ marginTop: 14 }}>🥤 Gaseosa</div>
            <div style={{ marginTop: 30, fontWeight: 900, fontSize: 44 }}>Total $45.000</div>
          </div>
          <div style={{ position: "absolute", left: 26, right: 26, bottom: 40, height: 100, borderRadius: 999, background: T.wine, color: "#FFFFFF", fontWeight: 900, fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center", scale: pressed ? "0.92" : "1" }}>
            💳 Pagar
          </div>
        </Phone>
      </div>
      <div style={{ position: "absolute", left: lerp(700, 300, tapT), top: lerp(1400, 1180, tapT), fontSize: 130, scale: pressed ? "0.85" : "1" }}>👆</div>
      <div style={{ position: "absolute", top: 380, right: 70, opacity: pop(frame, 0) }}>
        <Server width={300} ok={pop(frame, 46)} />
        <div style={{ textAlign: "center", marginTop: 10, fontWeight: 900, fontSize: 40, color: "#FFFFFF" }}>⚙️ Backend</div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M ${from.x} ${from.y} Q 560 560 ${to.x} ${to.y}`} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={6} strokeDasharray="14 12" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: (1 - fly) ** 2 * from.x + 2 * (1 - fly) * fly * 560 + fly ** 2 * to.x - 50,
          top: (1 - fly) ** 2 * from.y + 2 * (1 - fly) * fly * 560 + fly ** 2 * to.y - 50,
          fontSize: 90,
          opacity: frame >= 18 && frame < 36 ? 1 : 0,
        }}
      >
        ✉️
      </div>
      <div style={{ position: "absolute", top: 870, right: 80, fontSize: 120, opacity: checking ? 1 : 0, rotate: `${Math.sin(frame / 2) * 15}deg` }}>🔍</div>
      <div style={{ position: "absolute", top: 1050, right: 60 }}>
        <Pill bg={T.green} color="#052E16" size={42} p={pop(frame, 46)}>
          ✅ Revisado
        </Pill>
      </div>
    </AbsoluteFill>
  );
};

// Example 2: "Pago aprobado" in one second, with confetti.
const Approved: React.FC = () => {
  const frame = useCurrentFrame();
  const ok = pop(frame, 6, 14);
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <div style={{ position: "absolute", top: 330, left: 320 }}>
        <Phone width={440} glow="rgba(34,197,94,0.45)">
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
            <div style={{ width: 230, height: 230, borderRadius: "50%", background: T.green, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 140, color: "#FFFFFF", fontWeight: 900, scale: String(ok), boxShadow: "0 0 60px rgba(34,197,94,0.6)" }}>✓</div>
            <div style={{ fontWeight: 900, fontSize: 54, color: T.ink, textAlign: "center", lineHeight: 1.1, opacity: pop(frame, 14) }}>
              Pago
              <br />
              aprobado
            </div>
            <div style={{ fontSize: 34, color: "#64748B", fontWeight: 700, opacity: pop(frame, 20) }}>$45.000 · 🍕🥤</div>
          </div>
        </Phone>
      </div>
      {Array.from({ length: 26 }, (_, i) => {
        const t = Math.max(0, frame - 8);
        const vx = (random(`cx${i}`) - 0.5) * 34;
        const vy = -14 - random(`cy${i}`) * 16;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 540 + vx * t,
              top: 760 + vy * t + 0.6 * t * t,
              width: 22,
              height: 34,
              borderRadius: 6,
              background: [T.beige, T.rose, T.green, T.sand][i % 4],
              rotate: `${t * (10 + i)}deg`,
              opacity: frame < 8 ? 0 : interpolate(t, [30, 50], [1, 0], clamp),
            }}
          />
        );
      })}
      <Centered top={1210}>
        <Pill bg={T.beige} color={T.ink} size={50} p={pop(frame, 24)}>
          ⏱️ En un segundo
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

// ---------- TanoSoft ----------
// TanoSoft 1: we do both: a nice, easy frontend + a fast, safe backend.
const BothSides: React.FC = () => {
  const frame = useCurrentFrame();
  const card = (front: boolean) => (
    <div
      style={{
        position: "absolute",
        top: 360,
        [front ? "left" : "right"]: 40,
        width: 470,
        height: 600,
        background: CREAM,
        borderRadius: 40,
        borderTop: `20px solid ${front ? T.beige : T.wine}`,
        boxSizing: "border-box",
        padding: "34px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
        translate: `${(front ? -1 : 1) * slide(frame, front ? 0 : 6, 14) * 700}px 0px`,
        rotate: `${front ? -2 : 2}deg`,
      }}
    >
      <div style={{ fontSize: 140, lineHeight: 1 }}>{front ? "🎨" : "⚙️"}</div>
      <div style={{ fontSize: 76, fontWeight: 900, color: T.ink, marginTop: 14 }}>{front ? "Frontend" : "Backend"}</div>
      <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}>
        {(front ? ["✨ Bonito", "👌 Fácil de usar"] : ["⚡ Rápido", "🔒 Seguro"]).map((t, i) => (
          <div key={t} style={{ fontSize: 46, fontWeight: 800, color: "#334155", opacity: pop(frame, (front ? 14 : 22) + i * 6) }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      {card(true)}
      {card(false)}
      <div style={{ position: "absolute", top: 580, left: 465, width: 150, height: 150, borderRadius: "50%", background: T.sand, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 110, color: T.ink, boxShadow: "0 0 50px rgba(205,178,138,0.6)", opacity: pop(frame, 10) }}>
        +
      </div>
      <div style={{ position: "absolute", top: 1030, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 26, opacity: pop(frame, 34), scale: String(0.5 + 0.5 * pop(frame, 34)) }}>
        <span style={{ fontWeight: 900, fontSize: 90, color: "#FFFFFF" }}>=</span>
        <TanoMark size={130} />
        <span style={{ fontFamily: serif, fontWeight: 900, fontSize: 96, color: "#FFFFFF" }}>TanoSoft</span>
      </div>
    </AbsoluteFill>
  );
};

// TanoSoft 2: the iceberg: the app is the tip you see; the backend is the big part underwater.
const Iceberg: React.FC = () => {
  const frame = useCurrentFrame();
  const water = 700;
  const rise = slide(frame, 0, 16);
  const wave = (k: number) => Math.sin(frame / 8 + k) * 10;
  return (
    <AbsoluteFill style={{ fontFamily: sans }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, translate: `0px ${rise * 400}px` }}>
        <defs>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3B6E8F" stopOpacity="0.75" />
            <stop offset="1" stopColor="#0E2233" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path d={`M 360 ${water} L 470 ${water - 200} L 560 ${water - 260} L 640 ${water - 170} L 720 ${water}`} fill="#F1F5F9" />
        <path d={`M 360 ${water} L 140 ${water + 330} L 260 ${water + 600} L 820 ${water + 640} L 960 ${water + 300} L 720 ${water}`} fill="#C9DCEA" />
        <path d={`M 0 ${water + wave(0)} Q 270 ${water - 24 + wave(1)} 540 ${water + wave(2)} T 1080 ${water + wave(3)} L 1080 1920 L 0 1920 Z`} fill="url(#sea)" />
      </svg>
      <div style={{ position: "absolute", top: water - 400 + rise * 400, left: 470, opacity: pop(frame, 6) }}>
        <Phone width={140}>
          <AppBar title="App" size={18} />
        </Phone>
      </div>
      <div style={{ position: "absolute", top: water - 300, left: 60, opacity: pop(frame, 12) }}>
        <Pill bg={T.beige} color={T.ink} size={40}>
          👀 Frontend
        </Pill>
      </div>
      <div style={{ position: "absolute", top: water + 120, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40, opacity: pop(frame, 18) }}>
        {["🗄️", "🔑", "💳", "⚙️"].map((e, i) => (
          <div key={e} style={{ fontSize: 100, translate: `0px ${Math.sin(frame / 7 + i) * 8}px` }}>
            {e}
          </div>
        ))}
      </div>
      <Centered top={water + 330}>
        <Pill bg={T.wine} size={44} p={pop(frame, 24)}>
          🧊 Backend: lo que lo hace funcionar
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

const FrontBackOutro: React.FC = () => <TanoOutro tags={["Frontend", "Backend", "API"]} />;

const scene = (C: React.FC, weight = 1): Shot => ({ kind: "scene", C, weight });

export const TanoFrontBack = makeMarathonVideo({
  voice,
  voiceFolder: "tanosoft-frontend",
  label: "Frontend y backend",
  rate: 1.2,
  brand: { ...TANO_BRAND, Outro: FrontBackOutro },
  steps: [
    { name: "Gancho", shots: [scene(VsSplit, 1.3), scene(Storefront)] },
    { name: "Frontend", shots: [scene(DiningRoom), scene(AppScreen, 1.2)] },
    { name: "Backend", shots: [scene(Kitchen), scene(ServerJobs, 1.2)] },
    { name: "API", shots: [scene(Waiter, 1.3), scene(ApiFlow)] },
    { name: "Ejemplo", shots: [scene(PayTap, 1.3), scene(Approved)] },
    { name: "TanoSoft", shots: [scene(BothSides, 1.2), scene(Iceberg)] },
    { name: "Cierre" },
  ],
});
