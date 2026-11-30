// TanoSoft · Curiosidades: "El primer transistor" — STYLE B (papel recortado), 2026-11-29.
// First video of the "curiosidades" series told as a story (no numbered list): ENIAC's tubes →
// Bell Labs 1947 (germanium, plastic triangle with gold, a spring from a paper clip) → Shockley's
// anger → the eight who left → Intel and Silicon Valley → Bardeen's two Nobel prizes.
// Gift: ENIAC vs your phone in one image. Next: conditionals ("si esto, entonces aquello").
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Person } from "../../components/Person";
import voice from "../../voiceover-tanosoft-transistor.json";
import {
  arrowPath,
  checkPath,
  circlePath,
  crossPath,
  Desk,
  Doodle,
  Emoji,
  hand,
  Hand,
  jit,
  marker,
  Note,
  NoteBadge,
  P,
  Paper,
  PaperNumber,
  Stamp,
  Sticker,
  stopIn,
  Strip,
  Tape,
  useStop,
} from "../../estilos/papel";
import { T, TanoMark } from "../gitgithub";
import { makeSerieVideo } from "./SerieTemplate";

const s = (sec: number) => Math.round(sec * 30); // seconds → frames inside a shot
const GOLD = "#E8B43A";
const GERMANIO = "#8D939B";

// ---------- Paper illustrations ----------
const VacuumTube: React.FC<{ w?: number; on?: boolean; burnt?: boolean }> = ({ w = 220, on = true, burnt }) => {
  const st = useStop();
  const glow = on && !burnt ? 0.65 + 0.35 * Math.round((Math.sin(st / 4) + 1) / 2) : 0;
  return (
    <svg width={w} height={w * 1.7} viewBox="0 0 200 340" style={{ overflow: "visible" }}>
      {glow ? <ellipse cx={100} cy={120} rx={95} ry={110} fill="#FF9A3C" opacity={0.35 * glow} /> : null}
      <path d="M40 250 V110 C40 30 160 30 160 110 V250 Z" fill={burnt ? "#9AA0A6" : "#DDEFF7"} stroke={P.ink} strokeWidth={8} />
      <path d="M58 110 C58 60 90 48 100 48" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
      <rect x={78} y={120} width={44} height={90} fill="none" stroke={P.ink} strokeWidth={6} />
      <path d="M86 200 L92 150 L100 190 L108 150 L114 200" fill="none" stroke={burnt ? "#444" : glow ? "#FF6A1A" : "#777"} strokeWidth={7} strokeLinejoin="round" />
      {burnt ? <path d="M60 80 L84 104 L72 120 L96 150" fill="none" stroke={P.ink} strokeWidth={5} /> : null}
      <rect x={30} y={248} width={140} height={40} rx={6} fill={P.ink} />
      {[60, 85, 115, 140].map((x) => (
        <rect key={x} x={x - 5} y={286} width={10} height={36} fill="#B8B8B8" />
      ))}
    </svg>
  );
};

const Clip: React.FC<{ w?: number; color?: string }> = ({ w = 260, color = "#9DA6B0" }) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 300 126" style={{ overflow: "visible" }}>
    <path d="M60 100 H250 A35 35 0 0 0 250 30 H40 A25 25 0 0 0 40 80 H230 A15 15 0 0 0 230 50 H70" fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" />
  </svg>
);

export const Phone: React.FC<{ w?: number; screen?: React.ReactNode }> = ({ w = 260, screen }) => (
  <div style={{ width: w, height: w * 2, background: P.ink, borderRadius: w * 0.16, padding: w * 0.06, boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", background: "linear-gradient(160deg, #3C7DD9, #7CCFB0)", borderRadius: w * 0.11, overflow: "hidden", position: "relative" }}>{screen}</div>
  </div>
);

// The point-contact transistor: germanium block, plastic triangle with gold foil, and the spring.
const TransistorArt: React.FC<{ w?: number; spring?: number }> = ({ w = 520, spring = 1 }) => (
  <svg width={w} height={w * 1.05} viewBox="0 0 400 420" style={{ overflow: "visible" }}>
    <g opacity={spring}>
      <path d="M200 20 C150 30 250 50 200 60 C150 70 250 90 200 100 C150 110 250 130 200 140" fill="none" stroke="#9DA6B0" strokeWidth={12} strokeLinecap="round" />
    </g>
    <path d="M120 140 H280 L200 300 Z" fill="#F4F1EA" stroke={P.ink} strokeWidth={7} />
    <path d="M150 150 H250 L200 290 Z" fill={GOLD} />
    <line x1={200} y1={240} x2={200} y2={300} stroke={P.ink} strokeWidth={4} />
    <rect x={80} y={300} width={240} height={70} fill={GERMANIO} stroke={P.ink} strokeWidth={7} />
    <path d="M150 170 C80 170 60 220 30 240" fill="none" stroke={P.red} strokeWidth={8} />
    <path d="M250 170 C320 170 340 220 370 240" fill="none" stroke={P.blue} strokeWidth={8} />
    <path d="M200 370 V410" fill="none" stroke={P.ink} strokeWidth={8} />
  </svg>
);

const Wave: React.FC<{ amp: number; w?: number; color?: string; speed?: number }> = ({ amp, w = 380, color = P.blue, speed = 1 }) => {
  const st = useStop();
  const o = st * 4 * speed;
  const pts = Array.from({ length: 61 }, (_, i) => {
    const x = (i / 60) * w;
    return `${i ? "L" : "M"} ${x.toFixed(1)} ${(130 + Math.sin((x + o) / 26) * amp).toFixed(1)}`;
  }).join(" ");
  return (
    <svg width={w} height={260} style={{ overflow: "visible" }}>
      <path d={pts} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" />
    </svg>
  );
};

export const Chip: React.FC<{ w?: number; label?: string }> = ({ w = 300, label }) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    {Array.from({ length: 6 }, (_, i) => (
      <g key={i} fill="#C9CED6">
        <rect x={38 + i * 24} y={4} width={10} height={26} />
        <rect x={38 + i * 24} y={170} width={10} height={26} />
        <rect x={4} y={38 + i * 24} width={26} height={10} />
        <rect x={170} y={38 + i * 24} width={26} height={10} />
      </g>
    ))}
    <rect x={28} y={28} width={144} height={144} rx={12} fill="#2A2F3A" />
    <rect x={52} y={52} width={96} height={96} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
    {label ? (
      <text x={100} y={110} textAnchor="middle" fontFamily={marker} fontSize={30} fill="#FFFFFF">
        {label}
      </text>
    ) : null}
  </svg>
);

const Medal: React.FC<{ w?: number; year: string }> = ({ w = 300, year }) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 200 260">
    <path d="M60 0 L100 110 L140 0 Z" fill={T.wine} />
    <path d="M80 0 L100 70 L120 0 Z" fill={T.rose} />
    <circle cx={100} cy={170} r={80} fill={GOLD} stroke="#B07D12" strokeWidth={8} />
    <circle cx={100} cy={170} r={60} fill="none" stroke="#B07D12" strokeWidth={4} />
    <text x={100} y={163} textAnchor="middle" fontFamily={marker} fontSize={30} fill="#5A3E05">
      Nobel
    </text>
    <text x={100} y={200} textAnchor="middle" fontFamily={marker} fontSize={30} fill="#5A3E05">
      {year}
    </text>
  </svg>
);

const Building: React.FC<{ w?: number; sign: string; color?: string; floors?: number }> = ({ w = 640, sign, color = "#E7E2D8", floors = 3 }) => {
  const st = useStop();
  return (
    <svg width={w} height={w * 0.8} viewBox="0 0 400 320" style={{ overflow: "visible" }}>
      <rect x={20} y={320 - floors * 80} width={360} height={floors * 80} fill={color} stroke={P.ink} strokeWidth={7} />
      {Array.from({ length: floors }, (_, r) =>
        Array.from({ length: 6 }, (_, i) => (
          <rect key={`${r}-${i}`} x={44 + i * 56} y={336 - floors * 80 + r * 80} width={34} height={44} fill={(r * 6 + i + Math.floor(st / 5)) % 5 === 0 ? P.yellow : "#7FB2E6"} stroke={P.ink} strokeWidth={4} />
        )),
      )}
      <rect x={70} y={320 - floors * 80 - 60} width={260} height={56} fill={T.wine} stroke={P.ink} strokeWidth={6} />
      <text x={200} y={320 - floors * 80 - 20} textAnchor="middle" fontFamily={marker} fontSize={34} fill="#FFFFFF">
        {sign}
      </text>
    </svg>
  );
};

const Scientist: React.FC<{ x: number; y: number; at?: number; mood?: "happy" | "frustrated"; shirt?: string; skin?: string; hair?: string; size?: number; seed: string; rot?: number }> = ({
  x,
  y,
  at = 0,
  mood = "happy",
  shirt = "#FFFFFF",
  skin = "#EBC29C",
  hair = "#3A2618",
  size = 260,
  seed,
  rot = 0,
}) => (
  <Sticker x={x} y={y} at={at} seed={seed} rot={rot}>
    <Person size={size} mood={mood} shirt={shirt} skin={skin} hair={hair} />
  </Sticker>
);
const BARDEEN = { skin: "#F0C9A4", hair: "#6B5B4B", shirt: "#FFFFFF" };
const BRATTAIN = { skin: "#E9BE98", hair: "#2B2118", shirt: "#DDE7F3" };
const SHOCKLEY = { skin: "#F2CDA8", hair: "#8A6A3E", shirt: "#7B1E33" };

// Calendar sheet torn from a wall calendar.
const CalendarPage: React.FC<{ x: number; y: number; top: string; big: string; bottom: string; at?: number; rot?: number; seed: string }> = ({ x, y, top, big, bottom, at = 0, rot = -3, seed }) => (
  <Paper x={x} y={y} w={560} h={620} rot={rot} at={at} seed={seed} pad={0}>
    <div style={{ background: P.red, height: 130, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: marker, fontSize: 70, color: "#FFFFFF" }}>{top}</div>
    <div style={{ textAlign: "center", fontFamily: marker, fontSize: 300, color: P.ink, lineHeight: 1.15 }}>{big}</div>
    <div style={{ textAlign: "center", fontFamily: hand, fontSize: 80, color: P.ink, marginTop: -20 }}>{bottom}</div>
  </Paper>
);

const Confetti: React.FC<{ at?: number }> = ({ at = 0 }) => {
  const f = useCurrentFrame();
  const st = useStop();
  if (f < at) return null;
  return (
    <>
      {Array.from({ length: 26 }, (_, i) => {
        const x = 60 + ((i * 137) % 960);
        const y = 200 + (((st - at) * (6 + (i % 5))) % 1300) + (i % 3) * 40;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 26, height: 14, background: [P.yellow, P.red, P.blue, P.green, T.rose][i % 5], rotate: `${(i * 47 + st * 9) % 360}deg` }} />;
      })}
    </>
  );
};

// Tiny worker for the crowd shots.
const Mini: React.FC<{ x: number; y: number; at?: number; shirt: string; mood?: "happy" | "frustrated"; seed: string; size?: number }> = ({ x, y, at = 0, shirt, mood = "happy", seed, size = 150 }) => (
  <Sticker x={x} y={y} at={at} seed={seed}>
    <Person size={size} mood={mood} shirt={shirt} skin={["#EBC29C", "#C98B5E", "#F0C9A4", "#A86F48"][seed.length % 4]} hair={["#3A2618", "#151515", "#6B3A1E"][seed.length % 3]} />
  </Sticker>
);

export const WineDesk: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2.5px) 0 0 / 26px 26px, ${T.wine}` }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.3) 100%)" }} />
    {children}
  </AbsoluteFill>
);

// ---------- 1. Hook ----------
const ClipPhone: React.FC = () => (
  <Desk name="azul">
    <Sticker x={300} y={720} rot={-14} seed="cp1">
      <Clip w={360} />
    </Sticker>
    <Sticker x={790} y={740} rot={8} at={s(0.4)} seed="cp2">
      <Phone w={250} />
    </Sticker>
    <Hand x={545} y={720} at={s(0.8)} size={220} color={P.yellow}>
      ?
    </Hand>
    <Strip x={540} y={1180} at={s(0.9)} size={72} rot={-3}>
      ¿qué tienen en común?
    </Strip>
  </Desk>
);
const Story1947: React.FC = () => (
  <Desk name="noche">
    <Paper x={540} y={300} w={640} h={760} rot={3} seed="pol" pad={30}>
      <div style={{ width: "100%", height: 560, background: "#3A3F4E", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <VacuumTube w={200} />
      </div>
      <div style={{ fontFamily: hand, fontSize: 76, textAlign: "center", color: P.ink }}>esta es su historia</div>
    </Paper>
    <Stamp x={800} y={1150} at={s(0.6)} text="1946 → hoy" color={P.yellow} size={60} />
  </Desk>
);
const GiftHint: React.FC = () => (
  <Desk name="rojo">
    <Emoji e="🎁" x={540} y={700} size={380} seed="gh" />
    <Note x={540} y={1000} at={s(0.3)} rot={-3} size={64} w={620}>
      al final: una imagen para guardar
    </Note>
  </Desk>
);

// ---------- 2. Before: ENIAC ----------
const Year1946: React.FC = () => (
  <Desk name="kraft">
    <CalendarPage x={540} y={330} top="AÑO" big="1946" bottom="" seed="y46" />
    <Stamp x={540} y={1100} at={s(0.5)} text="ENIAC" color={T.wine} size={110} rot={-8} />
  </Desk>
);
const EniacRoom: React.FC = () => {
  const st = useStop();
  return (
    <Desk name="noche">
      <Paper x={540} y={330} w={980} h={820} rot={-2} seed="room" bg="#2C3140" pad={30}>
        <div style={{ display: "flex", gap: 22, height: "100%" }}>
          {Array.from({ length: 5 }, (_, c) => (
            <div key={c} style={{ flex: 1, background: "#151821", border: "4px solid #000", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", alignContent: "start", gap: 10, padding: 12 }}>
              {Array.from({ length: 27 }, (_, k) => (
                <div key={k} style={{ width: 34, height: 34, borderRadius: "50%", background: (k * 7 + c * 3 + Math.floor(st / 3)) % 6 === 0 ? "#FFB24A" : "#6B4A2A", boxShadow: (k * 7 + c * 3 + Math.floor(st / 3)) % 6 === 0 ? "0 0 14px #FF9A3C" : "none" }} />
              ))}
            </div>
          ))}
        </div>
      </Paper>
      <Strip x={540} y={1240} at={s(0.4)} size={70} bg={P.yellow} rot={2}>
        un salón entero
      </Strip>
    </Desk>
  );
};
const TubeBig: React.FC = () => (
  <Desk name="cuadricula">
    <Sticker x={330} y={760} rot={-6} seed="tb">
      <VacuumTube w={320} />
    </Sticker>
    <Emoji e="💡" x={820} y={560} at={s(0.5)} size={180} rot={10} seed="tb2" />
    <Doodle d={arrowPath(720, 640, 520, 760, -40)} at={s(0.6)} color={P.red} />
    <Hand x={780} y={860} at={s(0.7)} size={70} font="hand" rot={-4}>
      como un bombillo
    </Hand>
    <Strip x={540} y={1260} at={s(0.3)} size={96} rot={-2}>
      17.468 tubos
    </Strip>
  </Desk>
);
const Weight: React.FC = () => {
  const f = useCurrentFrame();
  const fall = interpolate(Math.floor((f * 12) / 30) * 2.5, [0, 10], [-700, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Desk name="rojo">
      <div style={{ position: "absolute", left: 540, top: 600 + fall, translate: "-50% -50%", filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(8px 12px 6px rgba(0,0,0,0.35))" }}>
        <svg width={520} height={480} viewBox="0 0 260 240">
          <path d="M90 60 C90 10 170 10 170 60" fill="none" stroke={P.ink} strokeWidth={22} />
          <path d="M40 70 H220 L250 230 H10 Z" fill="#30343C" />
          <text x={130} y={175} textAnchor="middle" fontFamily={marker} fontSize={70} fill="#FFFFFF">
            27 t
          </text>
        </svg>
      </div>
      <Doodle d="M 200 900 L 300 870 L 380 930 L 470 880 L 560 940 L 660 875 L 760 935 L 880 890" at={s(0.4)} color={P.ink} width={10} />
      <Hand x={540} y={1150} at={s(0.5)} size={110} color="#FFFFFF">
        27 toneladas
      </Hand>
    </Desk>
  );
};

// ---------- 3. The problem ----------
const SwitchTubes: React.FC = () => (
  <Desk name="menta">
    <Sticker x={300} y={680} seed="sw1">
      <VacuumTube w={230} on />
    </Sticker>
    <Sticker x={780} y={680} at={s(0.4)} seed="sw2">
      <VacuumTube w={230} on={false} />
    </Sticker>
    <Hand x={300} y={1080} at={s(0.2)} size={200} color={P.ink}>
      1
    </Hand>
    <Hand x={780} y={1080} at={s(0.6)} size={200} color={P.ink}>
      0
    </Hand>
    <Strip x={300} y={1240} at={s(0.3)} size={56} bg={P.yellow}>
      prendido
    </Strip>
    <Strip x={780} y={1240} at={s(0.7)} size={56}>
      apagado
    </Strip>
  </Desk>
);
const Burnt: React.FC = () => (
  <Desk name="noche">
    <Sticker x={540} y={700} seed="bt" rot={4}>
      <VacuumTube w={330} burnt />
    </Sticker>
    <Emoji e="💨" x={690} y={380} at={s(0.2)} size={170} seed="bt2" bob={10} />
    <Emoji e="🔥" x={380} y={460} at={s(0.4)} size={140} seed="bt3" />
    <Stamp x={540} y={1120} at={s(0.5)} text="¡SE QUEMÓ!" color={P.red} size={96} />
    <Note x={760} y={1230} at={s(0.9)} rot={5} size={50} w={360}>
      casi a diario
    </Note>
  </Desk>
);

// ---------- 4. The lab ----------
const BellLabs: React.FC = () => (
  <Desk name="verde">
    <Sticker x={540} y={700} seed="bl">
      <Building sign="Bell Labs" w={820} />
    </Sticker>
    <Hand x={540} y={1180} at={s(0.4)} size={90} color="#FFFFFF" rot={-3}>
      Estados Unidos
    </Hand>
  </Desk>
);
const ThreeScientists: React.FC = () => (
  <Desk name="kraft">
    <Scientist x={220} y={720} {...BARDEEN} seed="b1" />
    <Scientist x={540} y={680} at={s(0.4)} {...BRATTAIN} seed="b2" />
    <Scientist x={860} y={720} at={s(0.8)} {...SHOCKLEY} seed="b3" />
    <Strip x={220} y={1010} at={s(0.2)} size={50} rot={-4}>
      Bardeen
    </Strip>
    <Strip x={540} y={980} at={s(0.6)} size={50} rot={3}>
      Brattain
    </Strip>
    <Strip x={860} y={1010} at={s(1.0)} size={50} rot={-2} bg={P.yellow}>
      Shockley
    </Strip>
    <Note x={860} y={1110} at={s(1.2)} rot={6} size={50} w={230}>
      el jefe
    </Note>
  </Desk>
);

// ---------- 5. The invention ----------
const Dec1947: React.FC = () => (
  <Desk name="rosa">
    <CalendarPage x={540} y={330} top="DICIEMBRE" big="16" bottom="1947" seed="d47" rot={3} />
    <Doodle d={circlePath(540, 700, 230, 190)} at={s(0.4)} color={P.red} width={14} />
  </Desk>
);
const Ingredients: React.FC = () => (
  <Desk name="cuadricula">
    <Sticker x={540} y={420} seed="in1">
      <div style={{ width: 360, height: 120, background: GERMANIO, border: `6px solid ${P.ink}` }} />
    </Sticker>
    <Hand x={540} y={560} at={s(0.1)} size={64} font="hand">
      germanio
    </Hand>
    <Sticker x={300} y={860} at={s(0.6)} seed="in2" rot={-6}>
      <svg width={260} height={240} viewBox="0 0 160 150">
        <path d="M10 10 H150 L80 145 Z" fill="#F4F1EA" stroke={P.ink} strokeWidth={6} />
        <path d="M35 18 H125 L80 120 Z" fill={GOLD} />
      </svg>
    </Sticker>
    <Hand x={300} y={1040} at={s(0.7)} size={56} font="hand">
      plástico con oro
    </Hand>
    <Sticker x={790} y={880} at={s(1.2)} seed="in3" rot={10}>
      <Clip w={300} />
    </Sticker>
    <Hand x={790} y={1040} at={s(1.3)} size={56} font="hand">
      ¿un clip?
    </Hand>
    <Hand x={540} y={760} at={s(0.5)} size={110} color={P.red}>
      +
    </Hand>
  </Desk>
);
const Assemble: React.FC = () => {
  const f = useCurrentFrame();
  const sp = stopIn(f, s(0.6), 10);
  return (
    <Desk name="azul">
      <Sticker x={540} y={700} seed="as">
        <TransistorArt w={560} spring={sp} />
      </Sticker>
      <Doodle d={arrowPath(860, 330, 640, 440, 30)} at={s(0.8)} color={P.yellow} />
      <Note x={850} y={210} at={s(0.8)} rot={6} size={52} w={300}>
        el resorte: un clip
      </Note>
      <Strip x={540} y={1250} at={s(0.2)} size={64} rot={-2}>
        algo rarísimo
      </Strip>
    </Desk>
  );
};
const Signal: React.FC = () => (
  <Desk name="noche">
    <Paper x={540} y={300} w={900} h={380} rot={-2} seed="sg1" bg="#FFFFFF" pad={20}>
      <div style={{ fontFamily: hand, fontSize: 50 }}>entra</div>
      <Wave amp={14} w={820} color={P.blue} />
    </Paper>
    <Doodle d="M 540 720 V 850 M 500 810 L 540 850 L 580 810" at={s(0.4)} color={P.yellow} width={14} />
    <Paper x={540} y={880} w={900} h={440} rot={2} at={s(0.5)} seed="sg2" bg="#FFFFFF" pad={20}>
      <div style={{ fontFamily: hand, fontSize: 50 }}>sale</div>
      <Wave amp={95} w={820} color={P.red} speed={1.6} />
    </Paper>
    <Stamp x={860} y={1290} at={s(0.9)} text="×100" color={P.yellow} size={100} rot={-10} />
  </Desk>
);
const Born: React.FC = () => (
  <Desk name="rojo">
    <Confetti at={s(0.5)} />
    <Sticker x={540} y={640} seed="bo" bob={8}>
      <TransistorArt w={460} />
    </Sticker>
    <Hand x={540} y={1060} at={s(0.2)} size={80} color="#FFFFFF" font="hand">
      acababa de nacer el
    </Hand>
    <Stamp x={540} y={1210} at={s(0.5)} text="TRANSISTOR" color={P.yellow} size={110} rot={-6} />
  </Desk>
);

// ---------- 6. Follow ----------
const FollowBoard: React.FC = () => {
  const f = useCurrentFrame();
  const press = f > s(0.9) && f < s(1.3);
  return (
    <Desk name="corcho">
      <Paper x={540} y={380} w={760} h={680} rot={-2} seed="fb" pad={40}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <TanoMark size={120} />
          <div style={{ fontFamily: marker, fontSize: 70, color: P.ink }}>TanoSoft</div>
        </div>
        <div style={{ fontFamily: hand, fontSize: 60, color: P.ink, marginTop: 30, lineHeight: 1.05 }}>de dónde salió la tecnología que usas</div>
        <div style={{ marginTop: 40, background: press ? "#2E9B57" : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 64, textAlign: "center", padding: "16px 0", scale: press ? "0.94" : "1" }}>{press ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Emoji e="👆" x={700} y={1080} at={s(0.5)} size={170} seed="fb2" />
    </Desk>
  );
};
const Polaroids: React.FC = () => (
  <Desk name="kraft">
    {[
      { x: 290, y: 420, r: -9, label: "LED azul", art: <div style={{ width: 120, height: 120, borderRadius: "50%", background: "#3B82F6", boxShadow: "0 0 50px #60A5FA" }} /> },
      { x: 780, y: 470, r: 7, label: "transistor", art: <TransistorArt w={190} /> },
      { x: 540, y: 880, r: -2, label: "¿qué sigue?", art: <Hand x={140} y={110} size={180} color={P.ink}>?</Hand> },
    ].map((p, i) => (
      <Paper key={p.label} x={p.x} y={p.y} w={400} h={460} rot={p.r} at={i * s(0.3)} seed={`pl${i}`} pad={22}>
        <div style={{ height: 330, background: "#2C3140", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>{p.art}</div>
        <div style={{ fontFamily: hand, fontSize: 54, textAlign: "center", color: P.ink }}>{p.label}</div>
      </Paper>
    ))}
  </Desk>
);

// ---------- 7. The boss ----------
const BossAngry: React.FC = () => (
  <Desk name="rojo">
    <Scientist x={540} y={780} size={380} mood="frustrated" {...SHOCKLEY} seed="sa" />
    <Paper x={720} y={260} w={420} rot={5} at={s(0.4)} seed="sb" pad={28} tape={false}>
      <div style={{ fontFamily: hand, fontSize: 64, lineHeight: 1.0, textAlign: "center" }}>¿y yo qué?</div>
    </Paper>
    <Strip x={540} y={1250} at={s(0.6)} size={64} rot={-3}>
      lo hicieron sin él
    </Strip>
  </Desk>
);
const LockedDoor: React.FC = () => (
  <Desk name="noche">
    <Paper x={540} y={300} w={460} h={860} rot={-1} seed="door" bg="#8A5A34" pad={0}>
      <div style={{ position: "absolute", right: 50, top: 430, width: 40, height: 40, borderRadius: "50%", background: GOLD }} />
      <div style={{ margin: 60, height: 300, border: "6px solid #6B4426" }} />
      <div style={{ margin: "0 60px", height: 300, border: "6px solid #6B4426" }} />
    </Paper>
    <Emoji e="🔒" x={700} y={760} at={s(0.3)} size={150} seed="lk" />
    <Hand x={540} y={1260} at={s(0.4)} size={90} color="#FFFFFF" rot={-3}>
      se encerró
    </Hand>
  </Desk>
);
const Sketch: React.FC = () => (
  <Desk name="cuadricula">
    <Paper x={540} y={280} w={820} h={760} rot={-3} seed="sk" pad={40}>
      <div style={{ fontFamily: hand, fontSize: 64, color: P.blue }}>uno mejor:</div>
      <div style={{ display: "flex", marginTop: 40, height: 260, border: `6px solid ${P.ink}` }}>
        {[
          ["N", "#7FB2E6"],
          ["P", "#F4A6B5"],
          ["N", "#7FB2E6"],
        ].map(([l, c], i) => (
          <div key={i} style={{ flex: i === 1 ? 0.6 : 1, background: c, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: marker, fontSize: 110, borderLeft: i ? `6px solid ${P.ink}` : undefined }}>
            {l}
          </div>
        ))}
      </div>
      <div style={{ fontFamily: hand, fontSize: 50, marginTop: 30 }}>sin clip, sin triángulo</div>
    </Paper>
    <Doodle d={checkPath(820, 1180, 1.3)} at={s(0.8)} color={P.green} width={16} />
    <Note x={360} y={1120} at={s(0.6)} rot={-5} size={54} w={400}>
      en pocas semanas
    </Note>
  </Desk>
);

// ---------- 8. Silicon Valley ----------
const California: React.FC = () => (
  <Desk name="azul">
    <Sticker x={540} y={700} seed="ca">
      <svg width={560} height={820} viewBox="0 0 420 640">
        <path d="M20 0 H200 V230 L410 540 L400 600 L330 640 L300 590 L160 470 L120 360 L40 250 L0 110 Z" fill="#E9C46A" stroke={P.ink} strokeWidth={8} strokeLinejoin="round" />
      </svg>
    </Sticker>
    <Emoji e="📍" x={420} y={640} at={s(0.5)} size={130} seed="ca2" />
    <Note x={760} y={420} at={s(0.7)} rot={6} size={50} w={330}>
      su propia empresa
    </Note>
    <Strip x={540} y={1240} at={s(0.3)} size={72} rot={-2}>
      California
    </Strip>
  </Desk>
);
const QuitEight: React.FC = () => {
  const f = useCurrentFrame();
  const walk = Math.floor((f * 12) / 30) * 2.5 * 3;
  const shirts = [P.blue, P.green, "#E07A2B", T.rose, "#6C5CE7", P.red, "#2BA6A6", "#B8860B"];
  return (
    <Desk name="kraft">
      <Scientist x={170} y={600} size={230} mood="frustrated" {...SHOCKLEY} seed="qe0" />
      <div style={{ position: "absolute", left: walk, top: 0, width: 1080, height: 1920 }}>
        {shirts.map((c, i) => (
          <Mini key={i} x={380 + (i % 4) * 170} y={520 + Math.floor(i / 4) * 300} shirt={c} seed={`qe${"x".repeat(i + 1)}`} at={i * 2} />
        ))}
      </div>
      <Stamp x={560} y={1180} at={s(0.6)} text="RENUNCIAMOS" color={P.red} size={84} rot={-7} />
      <Hand x={560} y={300} at={s(0.2)} size={90} color={P.ink}>
        ocho ingenieros
      </Hand>
    </Desk>
  );
};
const NewCompany: React.FC = () => (
  <Desk name="verde">
    <Sticker x={540} y={560} seed="nc">
      <Building sign="Fairchild" w={700} color="#F2D7A6" floors={2} />
    </Sticker>
    {[P.blue, P.green, "#E07A2B", T.rose, "#6C5CE7", P.red, "#2BA6A6", "#B8860B"].map((c, i) => (
      <Mini key={i} x={130 + i * 117} y={1020} shirt={c} seed={`nc${"y".repeat(i + 1)}`} at={s(0.3) + i} size={110} />
    ))}
    <Hand x={540} y={1240} at={s(0.5)} size={80} color="#FFFFFF" font="hand">
      fundaron otra
    </Hand>
  </Desk>
);
const IntelChip: React.FC = () => (
  <Desk name="menta">
    <Sticker x={540} y={640} seed="ic" rot={-6}>
      <Chip w={480} label="Intel" />
    </Sticker>
    <Note x={540} y={1020} at={s(0.4)} rot={-3} size={56} w={640}>
      de ese grupo salieron sus creadores
    </Note>
  </Desk>
);
const Valley: React.FC = () => (
  <Desk name="noche">
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d="M0 1050 Q 250 820 520 980 T 1080 920 V 1920 H 0 Z" fill="#2E6B45" />
      <path d="M0 1150 Q 300 980 640 1110 T 1080 1060 V 1920 H 0 Z" fill="#1D5E36" />
    </svg>
    {[
      [180, 960],
      [360, 1000],
      [720, 990],
      [900, 950],
    ].map(([x, y], i) => (
      <Sticker key={i} x={x} y={y} at={i * 2} seed={`va${i}`}>
        <Chip w={130} />
      </Sticker>
    ))}
    {"SILICON VALLEY".split("").map((c, i) => (
      <div key={i} style={{ position: "absolute", left: 90 + i * 66, top: 640 + (i % 2) * 10, fontFamily: marker, fontSize: 92, color: "#FFFFFF", filter: "drop-shadow(4px 6px 4px rgba(0,0,0,0.4))" }}>
        <Letter i={i} c={c} />
      </div>
    ))}
    <Hand x={540} y={470} at={s(0.1)} size={100} color={P.yellow} font="hand">
      y así empezó
    </Hand>
  </Desk>
);
const Letter: React.FC<{ i: number; c: string }> = ({ i, c }) => {
  const f = useCurrentFrame();
  const p = stopIn(f, s(0.3) + i * 1.5, 4);
  return <span style={{ display: "inline-block", scale: String(p), rotate: `${((i % 3) - 1) * 4}deg` }}>{c}</span>;
};

// ---------- 9. Nobel ----------
const Nobel1956: React.FC = () => (
  <Desk name="verde">
    <Sticker x={540} y={560} seed="nb" bob={6}>
      <Medal w={340} year="1956" />
    </Sticker>
    {[BARDEEN, BRATTAIN, SHOCKLEY].map((p, i) => (
      <Scientist key={i} x={220 + i * 320} y={1060} size={180} {...p} seed={`n5${i}`} at={s(0.4) + i * 3} />
    ))}
    <Strip x={540} y={240} at={s(0.2)} size={64} rot={-2}>
      Nobel de Física
    </Strip>
  </Desk>
);
const TwoMedals: React.FC = () => (
  <Desk name="rojo">
    <Scientist x={540} y={820} size={340} {...BARDEEN} seed="tm" />
    <Sticker x={220} y={480} seed="tm1" rot={-10}>
      <Medal w={220} year="1956" />
    </Sticker>
    <Sticker x={860} y={480} at={s(0.6)} seed="tm2" rot={10}>
      <Medal w={220} year="1972" />
    </Sticker>
    <Strip x={540} y={1250} at={s(0.3)} size={64}>
      Bardeen ganó otro
    </Strip>
  </Desk>
);
const OnlyOne: React.FC = () => (
  <Desk name="noche">
    <Hand x={540} y={560} at={0} size={360} color={P.yellow}>
      ×2
    </Hand>
    <Stamp x={540} y={950} at={s(0.4)} text="ÚNICO" color={P.red} size={140} rot={-8} />
    <Hand x={540} y={1210} at={s(0.7)} size={64} color="#FFFFFF" font="hand">
      nadie más tiene dos de Física
    </Hand>
  </Desk>
);

// ---------- 10. Gift ----------
const GiftOpen: React.FC = () => {
  const f = useCurrentFrame();
  const open = stopIn(f, s(0.3), 6);
  return (
    <Desk name="rosa">
      <div style={{ position: "absolute", left: 540, top: 700, translate: "-50% -50%", filter: "drop-shadow(8px 14px 8px rgba(0,0,0,0.3))" }}>
        <svg width={700} height={480} viewBox="0 0 350 240" style={{ overflow: "visible" }}>
          <rect x={0} y={40} width={350} height={200} fill="#FFFFFF" />
          <path d={`M0 40 L175 ${40 + 120 * (1 - 2 * open)} L350 40 Z`} fill="#F1E3D3" stroke={P.ink} strokeWidth={4} />
          <path d="M0 240 L175 130 L350 240" fill="none" stroke={P.ink} strokeWidth={4} />
        </svg>
      </div>
      <Emoji e="🎁" x={540} y={560 - open * 160} at={s(0.4)} size={200} seed="go" />
      <Hand x={540} y={1160} at={s(0.2)} size={100} color={P.ink}>
        tu regalo
      </Hand>
    </Desk>
  );
};
const Compare: React.FC = () => {
  const f = useCurrentFrame();
  const col = (title: string, sub: string, rows: string[], bg: string, art: React.ReactNode, at: number) => (
    <div style={{ flex: 1, background: bg, padding: "26px 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: f >= at ? 1 : 0 }}>
      <div style={{ fontFamily: marker, fontSize: 58, color: P.ink, lineHeight: 1 }}>{title}</div>
      <div style={{ fontFamily: hand, fontSize: 44, color: P.ink, marginTop: -6 }}>{sub}</div>
      <div style={{ height: 260, display: "flex", alignItems: "center" }}>{art}</div>
      {rows.map((r) => (
        <div key={r} style={{ fontFamily: hand, fontSize: 52, color: P.ink, lineHeight: 1.0, textAlign: "center", borderTop: "3px dashed rgba(0,0,0,0.25)", paddingTop: 12, width: "100%" }}>
          {r}
        </div>
      ))}
    </div>
  );
  return (
    <Desk name="kraft">
      <Paper x={540} y={220} w={1000} h={980} rot={-1} seed="cmp" pad={24}>
        <div style={{ fontFamily: marker, fontSize: 74, textAlign: "center", color: T.wine, marginBottom: 16 }}>1946 contra hoy</div>
        <div style={{ display: "flex", gap: 18, height: 800 }}>
          {col("ENIAC", "1946", ["17.468 tubos", "27 toneladas", "un salón de 167 m²"], "#F6D6C8", <VacuumTube w={140} />, 0)}
          {col("Tu celular", "chip A17 Pro, 2023", ["19.000 millones de transistores", "un chip del tamaño de una uña", "cabe en tu bolsillo"], "#CFE6F7", <Chip w={220} />, s(0.6))}
        </div>
      </Paper>
      <Stamp x={540} y={740} at={s(0.4)} text="VS" color={P.red} size={90} rot={-8} />
      <Note x={800} y={1225} at={s(1.2)} rot={5} size={54} w={400}>
        tómale captura 📸
      </Note>
    </Desk>
  );
};

// ---------- 11. Sale ----------
const AtHand: React.FC = () => (
  <Desk name="cuadricula">
    <Sticker x={280} y={560} seed="ah1" rot={-12}>
      <Clip w={300} />
    </Sticker>
    <Emoji e="✂️" x={780} y={520} at={s(0.3)} size={200} seed="ah2" rot={12} />
    <Emoji e="🔧" x={520} y={860} at={s(0.5)} size={200} seed="ah3" rot={-8} />
    <Note x={540} y={1100} at={s(0.7)} rot={-2} size={58} w={680}>
      con lo que tenían a la mano
    </Note>
  </Desk>
);
const ShopToApp: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk name="menta">
      <Paper x={290} y={380} w={400} h={520} rot={-7} seed="cu" pad={26}>
        <div style={{ fontFamily: hand, fontSize: 52 }}>ventas</div>
        {["2 cafés ... $", "1 pan ... $", "¿? ... $"].map((l) => (
          <div key={l} style={{ fontFamily: hand, fontSize: 42, color: "#555", borderBottom: "2px solid #9CC", marginTop: 14 }}>
            {l}
          </div>
        ))}
      </Paper>
      <Doodle d={crossPath(290, 640, 1.8)} at={s(0.6)} color={P.red} width={14} />
      <Sticker x={780} y={720} at={s(0.9)} seed="app">
        <Phone
          w={280}
          screen={
            <div style={{ padding: 22, fontFamily: hand, color: "#FFFFFF" }}>
              <div style={{ fontSize: 44 }}>Mi negocio</div>
              {["Ventas ✓", "Inventario ✓", "Citas ✓"].map((l, i) => (
                <div key={l} style={{ marginTop: 18, background: "rgba(255,255,255,0.9)", color: P.ink, fontSize: 36, padding: "6px 12px", opacity: f > s(1.1) + i * 4 ? 1 : 0 }}>
                  {l}
                </div>
              ))}
            </div>
          }
        />
      </Sticker>
      <Doodle d="M 600 420 Q 780 360 960 430 M 620 430 v 24 M 680 410 v 24 M 740 400 v 24 M 800 398 v 24 M 860 404 v 24 M 920 418 v 24" at={s(1.2)} color={P.yellow} width={10} />
      <Strip x={540} y={1260} at={s(1.3)} size={72} rot={-2} bg={P.yellow}>
        hecho a su medida
      </Strip>
    </Desk>
  );
};
const TanoTagline: React.FC = () => (
  <WineDesk>
    <Sticker x={540} y={620} seed="tt">
      <TanoMark size={300} />
    </Sticker>
    <Hand x={540} y={920} at={s(0.2)} size={130} color="#FFFFFF">
      TanoSoft
    </Hand>
    <Strip x={540} y={1100} at={s(0.4)} size={70} bg={T.beige} color={T.wine}>
      Software a tu medida
    </Strip>
  </WineDesk>
);

// ---------- 12. Next video + follow ----------
const SwitchQuestion: React.FC = () => {
  const st = useStop();
  const on = Math.floor(st / 10) % 2 === 0;
  return (
    <Desk name="azul">
      <Sticker x={540} y={640} seed="sq">
        <div style={{ width: 300, height: 460, background: "#FFFFFF", border: `8px solid ${P.ink}`, borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 120, height: 300, background: "#DDD", borderRadius: 20, border: `6px solid ${P.ink}`, display: "flex", flexDirection: "column", justifyContent: on ? "flex-start" : "flex-end", padding: 10, boxSizing: "border-box" }}>
            <div style={{ height: 130, background: on ? P.green : P.red, borderRadius: 12 }} />
          </div>
        </div>
      </Sticker>
      <Hand x={540} y={300} at={0} size={80} color="#FFFFFF" font="hand">
        solo prende y apaga…
      </Hand>
      <Hand x={540} y={1120} at={s(0.6)} size={110} color={P.yellow}>
        ¿cómo decide?
      </Hand>
    </Desk>
  );
};
const NextIf: React.FC = () => (
  <Desk name="rosa">
    <Note x={540} y={250} rot={-3} size={62} w={600}>
      en el próximo video
    </Note>
    <Strip x={540} y={640} at={s(0.4)} size={84} rot={-2}>
      si esto…
    </Strip>
    <Doodle d={arrowPath(440, 720, 260, 960, -30)} at={s(0.8)} color={P.ink} width={10} />
    <Doodle d={arrowPath(640, 720, 820, 960, 30)} at={s(0.9)} color={P.ink} width={10} />
    <Strip x={260} y={1050} at={s(1.0)} size={60} bg={P.green} color="#FFFFFF" rot={3}>
      entonces…
    </Strip>
    <Strip x={820} y={1050} at={s(1.1)} size={60} bg={P.red} color="#FFFFFF" rot={-3}>
      si no…
    </Strip>
  </Desk>
);
const FollowEnd: React.FC = () => {
  const f = useCurrentFrame();
  const st = useStop();
  return (
    <WineDesk>
      <Paper x={540} y={380} w={800} h={700} rot={-2} seed="fe" pad={40}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, justifyContent: "center" }}>
          <TanoMark size={150} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: marker, fontSize: 80, color: P.ink, lineHeight: 1 }}>TanoSoft</div>
            <div style={{ fontFamily: hand, fontSize: 50, color: T.wine }}>Software a tu medida</div>
          </div>
        </div>
        <div style={{ fontFamily: hand, fontSize: 64, textAlign: "center", marginTop: 50, lineHeight: 1.05 }}>historias de la tecnología y programación desde cero</div>
        <div style={{ marginTop: 44, background: f > s(1.4) ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 70, textAlign: "center", padding: "18px 0", rotate: `${jit("fb", st, 1)}deg` }}>{f > s(1.4) ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Emoji e="👆" x={720} y={1170} at={s(0.8)} size={170} seed="fe2" />
    </WineDesk>
  );
};

// Corner mark in paper style: the logo as a sticker with the name on a strip.
export const TanoBugPapel: React.FC = () => (
  <div style={{ position: "absolute", left: 36, top: 100, display: "flex", alignItems: "center", gap: 12, pointerEvents: "none" }}>
    <div style={{ filter: "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(4px 6px 4px rgba(0,0,0,0.3))" }}>
      <TanoMark size={70} />
    </div>
    <div style={{ background: "#FFFFFF", padding: "4px 16px 6px", rotate: "-2deg", filter: "drop-shadow(4px 6px 4px rgba(0,0,0,0.3))", lineHeight: 1 }}>
      <div style={{ fontFamily: marker, fontSize: 34, color: T.wine }}>TanoSoft</div>
      <div style={{ fontFamily: hand, fontSize: 28, color: P.ink }}>Software a tu medida</div>
    </div>
  </div>
);

export const TanoTransistor = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-transistor",
  rate: 1.2,
  listOf: 1, // story: no numbered list
  giftStep: 9,
  music: "music/warm.wav",
  cycle: ["drop", "page", "tear", "slide", "drop", "page", "flip", "tear"],
  Num: PaperNumber,
  Badge: NoteBadge,
  brand: { Bug: TanoBugPapel, highlight: P.yellow, captionBox: "rgba(30,26,22,0.85)", base: P.kraft },
  steps: [
    { name: "Gancho", shots: [{ C: ClipPhone, w: 1.8 }, { C: Story1947, w: 1.5 }, { C: GiftHint, w: 1.4 }] },
    { name: "Antes", shots: [{ C: Year1946, w: 1.6 }, { C: EniacRoom, w: 2.2 }, { C: TubeBig, w: 2.6 }, { C: Weight, w: 2.4 }] },
    { name: "Problema", shots: [{ C: SwitchTubes, w: 2.2 }, { C: Burnt, w: 2.4 }] },
    { name: "Laboratorio", shots: [{ C: BellLabs, w: 1.6 }, { C: ThreeScientists, w: 3.0 }] },
    { name: "Invento", shots: [{ C: Dec1947, w: 1.6 }, { C: Ingredients, w: 3.2 }, { C: Assemble, w: 2.6 }, { C: Signal, w: 2.6 }, { C: Born, w: 2.2 }] },
    { name: "Seguir", shots: [{ C: FollowBoard, w: 2.2 }, { C: Polaroids, w: 1.8 }] },
    { name: "Jefe", shots: [{ C: BossAngry, w: 2.4 }, { C: LockedDoor, w: 1.6 }, { C: Sketch, w: 2.4 }] },
    { name: "Silicon Valley", shots: [{ C: California, w: 2.0 }, { C: QuitEight, w: 2.6 }, { C: NewCompany, w: 1.6 }, { C: IntelChip, w: 1.8 }, { C: Valley, w: 2.0 }] },
    { name: "Nobel", shots: [{ C: Nobel1956, w: 2.6 }, { C: TwoMedals, w: 2.4 }, { C: OnlyOne, w: 2.4 }] },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: 1.4 }, { C: Compare, w: 6 }] },
    { name: "Venta", shots: [{ C: AtHand, w: 2.4 }, { C: ShopToApp, w: 3.4 }, { C: TanoTagline, w: 2.0 }] },
    { name: "Próximo video", shots: [{ C: SwitchQuestion, w: 2.2 }, { C: NextIf, w: 2.6 }, { C: FollowEnd, w: 4.8 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniTransistor: React.FC = () => (
  <Desk name="noche">
    <div style={{ position: "absolute", left: 540, top: 1060, translate: "-50% 0%", rotate: "-3deg", width: 760, height: 520, background: "#FFFFFF", padding: 26, boxSizing: "border-box", filter: "drop-shadow(10px 16px 10px rgba(0,0,0,0.4))" }}>
      <div style={{ width: "100%", height: "100%", background: "#2C3140", display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
        <TransistorArt w={420} />
      </div>
      <Tape x={380} y={-16} rot={-4} w={220} />
    </div>
    <div style={{ position: "absolute", left: 740, top: 960, rotate: "18deg", filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(8px 12px 6px rgba(0,0,0,0.35))" }}>
      <Clip w={260} />
    </div>
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ background: "#FFFFFF", fontFamily: marker, fontSize: 120, color: P.ink, padding: "4px 40px 14px", rotate: "-3deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>El primer</div>
      <div style={{ background: P.yellow, fontFamily: marker, fontSize: 150, color: P.ink, padding: "0 40px 20px", rotate: "2deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>transistor</div>
      <div style={{ background: P.red, fontFamily: hand, fontSize: 88, color: "#FFFFFF", padding: "0 34px 8px", rotate: "-4deg", marginTop: 16, filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>se armó con un clip</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={92} />
      <div style={{ background: "#FFFFFF", padding: "6px 22px 10px", rotate: "-2deg", lineHeight: 1 }}>
        <div style={{ fontFamily: marker, fontSize: 50, color: T.wine }}>TanoSoft</div>
        <div style={{ fontFamily: hand, fontSize: 38, color: P.ink }}>Software a tu medida</div>
      </div>
    </div>
  </Desk>
);
