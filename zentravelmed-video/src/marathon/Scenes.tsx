// Full-screen animated scenes for the marathon videos (characters, planes, suitcases…).
// Content sits between y≈280 and y≈1400: the brand pill is above and captions below.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { Bubble } from "../components/Bubble";
import { Logo } from "../components/Logo";
import { Person } from "../components/Person";
import { Phone } from "../components/Phone";
import { Robot } from "../components/Robot";
import { Ship } from "../crucero/components/Ship";
import { Waves } from "../crucero/components/Waves";
import { sans, serif } from "../fonts";
import { ZEN } from "./brand";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (frame: number, at: number, d = 12) =>
  interpolate(frame, [at, at + d], [0, 1], { ...clamp, easing: Easing.spring({ damping: 11 }) });

// Side view airliner, nose to the right.
export const Airliner: React.FC<{ width: number; color?: string }> = ({ width, color = "#FFFFFF" }) => (
  <svg width={width} height={width * 0.36} viewBox="0 0 500 180" style={{ overflow: "visible" }}>
    <path d="M20 95 Q40 70 120 68 H400 Q470 70 492 95 Q470 112 400 114 H120 Q40 114 20 95 Z" fill={color} stroke="#B9C3CB" strokeWidth={4} />
    <path d="M60 70 L30 20 H70 L120 70 Z" fill={ZEN.green} />
    <path d="M230 100 L170 170 H215 L300 102 Z" fill="#D5DBE0" />
    <path d="M230 78 L200 40 H230 L290 76 Z" fill="#D5DBE0" />
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={150 + i * 20} cy={86} r={6} fill="#5BB8E0" />
    ))}
    <path d="M440 78 Q470 80 482 92 H440 Z" fill="#2A3440" />
    <rect x={120} y={98} width={280} height={6} fill={ZEN.lime} />
  </svg>
);

const Cloud: React.FC<{ w: number; x: number; y: number; o?: number }> = ({ w, x, y, o = 0.9 }) => (
  <svg width={w} height={w * 0.45} viewBox="0 0 200 90" style={{ position: "absolute", left: x, top: y, opacity: o }}>
    <path d="M30 80 Q0 80 8 58 Q14 40 38 46 Q44 16 78 20 Q104 0 130 24 Q166 18 170 50 Q200 54 190 78 Q186 84 170 84 L36 84 Z" fill="#FFFFFF" />
  </svg>
);

// A traveler walks in with a suitcase while a plane takes off behind.
export const Takeoff: React.FC = () => {
  const frame = useCurrentFrame();
  const px = interpolate(frame, [0, 70], [-500, 1150], clamp);
  const py = interpolate(frame, [0, 70], [1100, 380], { ...clamp, easing: Easing.bezier(0.5, 0, 0.8, 0.6) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #7CC8F0 0%, #CDEBFA 60%, #F2E2C4 60%)" }}>
      {[0, 1, 2, 3].map((i) => (
        <Cloud key={i} w={260 + i * 40} x={((i * 300 - frame * (2 + i)) % 1400 + 1400) % 1400 - 260} y={300 + i * 110} />
      ))}
      <div style={{ position: "absolute", top: 1150, left: 0, right: 0, height: 60, background: "#5A6670" }} />
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} style={{ position: "absolute", top: 1175, left: ((i * 160 - frame * 18) % 1280 + 1280) % 1280 - 100, width: 90, height: 10, background: "#FFFFFF" }} />
      ))}
      <div style={{ position: "absolute", left: px, top: py, rotate: "-16deg" }}>
        <Airliner width={620} />
      </div>
      <div style={{ position: "absolute", top: 870, left: interpolate(frame, [0, 40], [-300, 380], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) }) }}>
        <Person size={300} mood="happy" shirt={ZEN.green} skin="#E7B58C" hair="#3A2618" prop="suitcase" />
      </div>
    </AbsoluteFill>
  );
};

// A plane crossing the sky fast (good between two scenes).
export const PlanePass: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #3FA2E0 0%, #9ED6F5 100%)" }}>
      {Array.from({ length: 6 }, (_, i) => (
        <Cloud key={i} w={300} x={((i * 260 - frame * 40) % 1600 + 1600) % 1600 - 300} y={250 + random(`c${i}`) * 1000} o={0.8} />
      ))}
      <div style={{ position: "absolute", top: 760, left: interpolate(frame, [0, 45], [1150, -80], clamp), rotate: "180deg", scale: "-1 1" }}>
        <Airliner width={900} />
      </div>
    </AbsoluteFill>
  );
};

// A frustrated person with a phone full of robot answers.
export const RobotFrustration: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A1A2E 0%, #0F3D22 100%)", alignItems: "center" }}>
      <div style={{ position: "absolute", top: 300, left: 90, scale: "0.62", transformOrigin: "top left" }}>
        <Phone title="Asistente virtual" status="Respuesta automática" avatar="🤖" online={false} screen="#EEF0F1">
          <Bubble at={2} variant="user">Quiero cotizar un viaje</Bubble>
          <Bubble at={14} variant="bot">Elige una opción: 1️⃣ 2️⃣ 3️⃣</Bubble>
          <Bubble at={28} variant="bot">No entendí tu pregunta 😕</Bubble>
        </Phone>
      </div>
      <div style={{ position: "absolute", top: 380, right: 70 }}>
        <Robot size={260} shakeFrom={28} />
      </div>
      <div style={{ position: "absolute", top: 900, right: 140 }}>
        <Person size={300} mood="frustrated" shirt="#3D7BD9" skin="#E7B58C" hair="#3A2618" />
      </div>
    </AbsoluteFill>
  );
};

// A suitcase opens and fills with travel items.
export const Packing: React.FC<{ items?: string[] }> = ({ items = ["🛂", "🕶️", "📷", "👕", "🩴", "🧴"] }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, #2F8A55 0%, ${ZEN.greenDark} 80%)`, alignItems: "center" }}>
      <svg width={820} height={560} viewBox="0 0 820 560" style={{ position: "absolute", top: 700 }}>
        <rect x={40} y={140} width={740} height={400} rx={50} fill="#FF6B4A" />
        <rect x={80} y={180} width={660} height={320} rx={30} fill="#FFE2D9" />
        <rect x={340} y={80} width={140} height={70} rx={24} fill="none" stroke="#24363A" strokeWidth={20} />
      </svg>
      {items.map((it, i) => {
        const at = 8 + i * 6;
        const p = interpolate(frame, [at, at + 14], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 1.4, 0.5, 1) });
        const tx = 240 + (i % 3) * 210;
        const ty = 880 + Math.floor(i / 3) * 150;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: tx - 60 + (1 - p) * (i % 2 ? 400 : -400),
              top: ty - 60 - (1 - p) * 500,
              fontSize: 120,
              rotate: `${(1 - p) * 180}deg`,
              opacity: p > 0 ? 1 : 0,
            }}
          >
            {it}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// A real advisor (headset) chatting with you.
export const AdvisorChat: React.FC<{ lines?: string[] }> = ({
  lines = ["¡Hola! Soy tu asesora 👋", "¿A dónde quieres ir y con quién?", "Te armo el plan a tu medida ✨"],
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.pink} 0%, #FFFFFF 100%)` }}>
      <div style={{ position: "absolute", top: 300, left: 60, scale: "0.62", transformOrigin: "top left" }}>
        <Phone title="Zen Travel Medellín" status="Asesora real · en línea" avatar={<Logo size={84} />} online screen="#F6F1EA">
          {lines.map((l, i) => (
            <Bubble key={l} at={4 + i * 14} variant={i === 1 ? "user" : "human"}>
              {l}
            </Bubble>
          ))}
        </Phone>
      </div>
      <div style={{ position: "absolute", top: 820, right: 70, translate: `${interpolate(frame, [0, 16], [400, 0], { ...clamp, easing: Easing.spring({ damping: 14 }) })}px 0px` }}>
        <Person size={300} mood="happy" shirt={ZEN.green} skin="#EBC29C" hair="#6B3A1E" prop="headset" />
      </div>
    </AbsoluteFill>
  );
};

// Caribbean beach with a speedboat heading to the islands.
export const BeachBoat: React.FC<{ label?: string }> = ({ label }) => {
  const frame = useCurrentFrame();
  const bx = interpolate(frame, [0, 80], [-300, 1100], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #58C3F0 0%, #BDEBFF 50%)" }}>
      <div style={{ position: "absolute", top: 330, right: 120, width: 180, height: 180, borderRadius: 90, background: "radial-gradient(circle, #FFE08A 0%, #F2B84B 70%)", boxShadow: "0 0 90px rgba(242,184,75,0.9)" }} />
      {/* island */}
      <svg width={1080} height={400} style={{ position: "absolute", top: 640 }}>
        <ellipse cx={760} cy={250} rx={260} ry={60} fill="#F2D59A" />
        <path d="M760 240 Q770 140 740 60" stroke="#7A4E2A" strokeWidth={16} fill="none" />
        {[-60, -20, 20, 60].map((a) => (
          <path key={a} d={`M740 60 q${a} 20 ${a * 2.2} 70`} stroke="#2F8A55" strokeWidth={22} fill="none" strokeLinecap="round" />
        ))}
      </svg>
      <div style={{ position: "absolute", top: 860, left: 0 }}>
        <Waves height={1100} colors={["#3FD0E0", "#14A8C8", "#0B6E99"]} />
      </div>
      <div style={{ position: "absolute", top: 930 + Math.sin(frame / 4) * 6, left: bx, fontSize: 150, scale: "-1 1" }}>🚤</div>
      {label && (
        <div style={{ position: "absolute", top: 1240, left: 0, right: 0, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 70, color: "#FFFFFF", textShadow: "0 6px 20px rgba(0,0,0,0.4)", opacity: pop(frame, 10) }}>
          {label}
        </div>
      )}
    </AbsoluteFill>
  );
};

// A colonial fortress with a waving flag (Castillo San Felipe vibe, illustrative).
export const Fortress: React.FC = () => {
  const frame = useCurrentFrame();
  const wave = Math.sin(frame / 4) * 10;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F7B267 0%, #F9DFA8 55%, #9BCB6A 55%)" }}>
      <svg width={1080} height={1000} viewBox="0 0 1080 1000" style={{ position: "absolute", top: 420 }}>
        <path d="M120 600 L200 380 H880 L960 600 Z" fill="#B9946A" />
        <path d="M260 380 L300 230 H780 L820 380 Z" fill="#C9A47A" />
        <path d="M380 230 L400 140 H680 L700 230 Z" fill="#D8B48A" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={210 + i * 56} y={360} width={30} height={26} fill="#C9A47A" />
        ))}
        {[300, 540, 780].map((x) => (
          <rect key={x} x={x - 22} y={450} width={44} height={70} rx={22} fill="#5A3E26" />
        ))}
        <line x1={540} y1={140} x2={540} y2={20} stroke="#3A2A1A" strokeWidth={8} />
        <path d={`M540 24 q60 ${wave} 120 0 v60 q-60 ${-wave} -120 0 Z`} fill="#FFD400" />
        <path d={`M540 54 q60 ${wave} 120 0 v15 q-60 ${-wave} -120 0 Z`} fill="#1F5FBF" />
        <path d={`M540 69 q60 ${wave} 120 0 v15 q-60 ${-wave} -120 0 Z`} fill="#D32F2F" />
      </svg>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontSize: 140, opacity: pop(frame, 6) }}>🏰</div>
    </AbsoluteFill>
  );
};

// A Caribbean plate: fried fish, coconut rice, patacones, lemonade.
export const FoodPlate: React.FC = () => {
  const frame = useCurrentFrame();
  const items = [
    { e: "🐟", x: 380, y: 760 },
    { e: "🍚", x: 610, y: 720 },
    { e: "🥥", x: 520, y: 880 },
    { e: "🍋", x: 330, y: 920 },
    { e: "🥤", x: 800, y: 560 },
  ];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #FFE7C2 0%, #F2B84B 90%)" }}>
      <div style={{ position: "absolute", top: 620, left: 190, width: 700, height: 420, borderRadius: "50%", background: "#FFFFFF", boxShadow: "0 30px 60px rgba(0,0,0,0.25), inset 0 0 0 26px #F3F3F3" }} />
      {items.map((it, i) => {
        const p = pop(frame, 4 + i * 6);
        return (
          <div key={i} style={{ position: "absolute", left: it.x, top: it.y - (1 - p) * 300, fontSize: 150, opacity: p, rotate: `${(1 - p) * -90}deg` }}>
            {it.e}
          </div>
        );
      })}
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 10) % 36) / 36;
        return (
          <div key={i} style={{ position: "absolute", left: 470 + i * 70, top: 640 - t * 160, fontSize: 60, opacity: 0.6 * (1 - t) }}>
            〰
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// A cruise ship sailing with seagulls.
export const CruiseScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #7FCBF2 0%, #DDF3FC 55%)" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", top: 380 + i * 70, left: ((i * 300 + frame * 6) % 1300) - 100, fontSize: 60, rotate: `${Math.sin(frame / 5 + i) * 10}deg` }}>
          🕊️
        </div>
      ))}
      <div style={{ position: "absolute", top: 700, left: interpolate(frame, [0, 90], [-120, 220], clamp) }}>
        <Ship width={760} />
      </div>
      <div style={{ position: "absolute", top: 1060, left: 0 }}>
        <Waves height={900} colors={["#5BB8E0", "#2E86C1", "#0A3D62"]} />
      </div>
    </AbsoluteFill>
  );
};

// A group of travelers waving (couple, family, friends).
export const TravelGroup: React.FC<{ label?: string }> = ({ label }) => {
  const frame = useCurrentFrame();
  const people = [
    { shirt: "#FF6B4A", skin: "#C98B5E", hair: "#1E140D", prop: "suitcase" as const },
    { shirt: ZEN.green, skin: "#EBC29C", hair: "#6B3A1E", prop: undefined },
    { shirt: "#3D7BD9", skin: "#E7B58C", hair: "#3A2618", prop: "suitcase" as const },
    { shirt: "#F2B84B", skin: "#F0C9A0", hair: "#1B1B1F", prop: undefined },
  ];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.pink} 0%, #FFFFFF 70%)` }}>
      {people.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 760 + (i % 2) * 60,
            left: 40 + i * 240,
            translate: `0px ${(1 - pop(frame, i * 5)) * 600}px`,
          }}
        >
          <Person size={230} mood="happy" {...p} />
        </div>
      ))}
      {label && (
        <div style={{ position: "absolute", top: 420, left: 60, right: 60, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 76, color: ZEN.green, opacity: pop(frame, 8) }}>
          {label}
        </div>
      )}
    </AbsoluteFill>
  );
};

// Icons for "hotel, traslados, tours" popping in.
export const PlanIcons: React.FC = () => {
  const frame = useCurrentFrame();
  const icons = [
    { e: "🏨", t: "Hotel" },
    { e: "🚐", t: "Traslados" },
    { e: "🗺️", t: "Tours" },
    { e: "🍳", t: "Desayuno" },
  ];
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #2F8A55 0%, ${ZEN.greenDark} 80%)`, alignItems: "center" }}>
      <div style={{ position: "absolute", top: 420, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
        {icons.map((ic, i) => {
          const p = pop(frame, 4 + i * 6);
          return (
            <div
              key={ic.t}
              style={{
                width: 380,
                height: 380,
                borderRadius: 50,
                background: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                boxShadow: "0 24px 50px rgba(0,0,0,0.3)",
                opacity: p,
                scale: String(0.4 + 0.6 * p),
                fontFamily: sans,
              }}
            >
              <div style={{ fontSize: 170 }}>{ic.e}</div>
              <div style={{ fontSize: 54, fontWeight: 900, color: ZEN.green }}>{ic.t}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
