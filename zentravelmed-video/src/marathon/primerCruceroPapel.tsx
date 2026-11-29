// Zen Travel Medellín · "6 trucos para tu primer crucero" — STYLE B (papel recortado), 2026-11-29.
// Six tips, the surprise is the LAST one (the ship leaves without you); the gift is a secret extra
// tip (magnetic hooks). Every shot is a different desk: kraft, grid notebook, cork board, coloured
// card, night paper… Cut by the voice's word timings (seconds at playback rate 1.2).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Logo } from "../components/Logo";
import { Person } from "../components/Person";
import voice from "../voiceover-zen-primer-crucero.json";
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
} from "../estilos/papel";
import { makeSerieVideo } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const s = (sec: number) => Math.round(sec * 30); // seconds → frames inside a shot

// ---------- Paper illustrations ----------
const PaperShip: React.FC<{ w?: number; antenna?: boolean }> = ({ w = 700, antenna }) => {
  const st = useStop();
  return (
    <svg width={w} height={(w * 360) / 800} viewBox="0 0 800 360" style={{ overflow: "visible" }}>
      {antenna ? (
        <g>
          <line x1={520} y1={60} x2={520} y2={-20} stroke={P.ink} strokeWidth={8} />
          <circle cx={520} cy={-26} r={14} fill={P.red} opacity={0.5 + 0.5 * Math.round((Math.sin(st / 3) + 1) / 2)} />
        </g>
      ) : null}
      <rect x={250} y={20} width={70} height={70} fill={P.red} />
      <rect x={250} y={20} width={70} height={16} fill={P.ink} />
      <rect x={140} y={80} width={460} height={60} fill="#FFFFFF" />
      <rect x={100} y={140} width={560} height={60} fill="#FFFFFF" />
      <rect x={60} y={200} width={640} height={60} fill="#FFFFFF" />
      {[0, 1, 2].map((r) =>
        Array.from({ length: 9 + r * 2 }, (_, i) => <rect key={`${r}-${i}`} x={160 - r * 40 + i * 50} y={98 + r * 60} width={26} height={24} rx={4} fill="#3C7DD9" />),
      )}
      <path d="M20 260 H780 L730 350 H90 Z" fill="#1F3A5F" />
      <path d="M20 260 H780 L770 280 H30 Z" fill={ZEN.lime} />
    </svg>
  );
};

const Waves: React.FC<{ y: number; color?: string; dark?: string }> = ({ y, color = "#3C7DD9", dark = "#2457A8" }) => {
  const st = useStop();
  const o = (st * 3) % 120;
  return (
    <svg width={1080} height={1920 - y} style={{ position: "absolute", left: 0, top: y }}>
      <path d={`M${-120 + o} 30 ${Array.from({ length: 12 }, (_, i) => `q 30 -30 60 0 q 30 30 60 0`).join(" ")} V 2000 H -200 Z`} fill={color} />
      <path d={`M${-60 - o} 90 ${Array.from({ length: 12 }, (_, i) => `q 30 -26 60 0 q 30 26 60 0`).join(" ")} V 2000 H -200 Z`} fill={dark} />
    </svg>
  );
};

const PersonS: React.FC<{ x: number; y: number; mood?: "happy" | "frustrated"; shirt?: string; skin?: string; hair?: string; size?: number; at?: number; rot?: number; prop?: "suitcase" | "headset"; seed?: string }> = ({
  x,
  y,
  mood = "happy",
  shirt = "#FF6B4A",
  skin = "#C98B5E",
  hair = "#3A2618",
  size = 300,
  at = 0,
  rot = 0,
  prop,
  seed = "ps",
}) => (
  <Sticker x={x} y={y} at={at} rot={rot} seed={seed}>
    <Person size={size} mood={mood} shirt={shirt} skin={skin} hair={hair} prop={prop} />
  </Sticker>
);

const ClockPaper: React.FC<{ h: number; m: number; color: string; size?: number }> = ({ h, m, color, size = 300 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <circle cx={100} cy={100} r={90} fill="#FFFFFF" stroke={color} strokeWidth={14} />
    <line x1={100} y1={100} x2={100} y2={55} stroke={P.ink} strokeWidth={10} strokeLinecap="round" transform={`rotate(${h * 30 + m * 0.5} 100 100)`} />
    <line x1={100} y1={100} x2={100} y2={34} stroke={color} strokeWidth={7} strokeLinecap="round" transform={`rotate(${m * 6} 100 100)`} />
    <circle cx={100} cy={100} r={9} fill={P.ink} />
  </svg>
);

// ---------- 1. Hook ----------
const HookPolaroid: React.FC = () => (
  <Desk name="kraft">
    <Paper x={540} y={360} w={760} h={820} rot={-4} seed="pol" pad={36}>
      <div style={{ width: "100%", height: 620, background: "linear-gradient(180deg, #7FCBF2 0%, #CDEBFA 62%, #3C7DD9 62%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 20, top: 210 }}>
          <PaperShip w={640} />
        </div>
      </div>
      <div style={{ fontFamily: hand, fontSize: 70, color: P.ink, textAlign: "center", marginTop: 10 }}>¿Primer crucero?</div>
    </Paper>
    <Emoji e="🧳" x={860} y={1270} rot={12} at={s(1)} size={190} seed="hk" />
    <Hand x={330} y={1300} rot={-6} at={s(1.1)} size={84}>
      ¡No empaques aún!
    </Hand>
  </Desk>
);

const HookSix: React.FC = () => {
  return (
    <Desk name="cuadricula">
      <Hand x={540} y={420} at={0} size={80} color={P.blue}>
        mira esto:
      </Hand>
      <Hand x={500} y={800} at={s(0.3)} size={520} rot={-4}>
        6
      </Hand>
      <Doodle d={circlePath(500, 800, 260, 290)} at={s(0.5)} color={P.red} width={16} />
      <Hand x={560} y={1170} at={s(0.6)} size={120} rot={2}>
        trucos
      </Hand>
      {["🚢", "🧳", "📱", "🍹", "🦺", "⏰"].map((e, i) => (
        <Emoji key={e} e={e} x={140 + i * 160} y={1360} at={s(0.4) + i * 2} size={92} rot={(i - 2.5) * 6} seed={`h6${i}`} />
      ))}
    </Desk>
  );
};

const HookLast: React.FC = () => {
  const f = useCurrentFrame();
  const go = interpolate(Math.floor((f * 12) / 30) * 2.5, [10, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Desk name="azul">
      <Waves y={980} />
      <div style={{ position: "absolute", left: 420 + go * 520, top: 760 }}>
        <PaperShip w={520} />
      </div>
      <Paper x={260} y={1010} w={520} h={130} bg="#8A6A4A" tape={false} pad={0} seed="dock" />
      <PersonS x={250} y={850} mood="frustrated" size={250} at={0} seed="hl" />
      <Strip x={540} y={430} at={s(0.2)} size={78} bg={P.red} color="#FFFFFF">
        el último…
      </Strip>
      <Hand x={540} y={580} at={s(0.6)} size={78} color="#FFFFFF">
        ¡te deja en tierra!
      </Hand>
    </Desk>
  );
};

// ---------- 2. Gift promise ----------
const Envelope: React.FC<{ open?: number }> = ({ open = 0 }) => (
  <svg width={600} height={420} viewBox="0 0 600 420" style={{ overflow: "visible" }}>
    <rect x={0} y={60} width={600} height={360} fill="#F2E3C6" stroke={P.ink} strokeWidth={6} />
    <path d="M0 420 L300 230 L600 420" fill="#E8D3AE" stroke={P.ink} strokeWidth={6} />
    <path d={open > 0.5 ? "M0 60 L300 -150 L600 60" : "M0 60 L300 260 L600 60"} fill="#EAD7B4" stroke={P.ink} strokeWidth={6} />
    <circle cx={300} cy={open > 0.5 ? 0 : 250} r={46} fill={P.red} />
    <text x={300} y={open > 0.5 ? 14 : 264} textAnchor="middle" fontSize={44} fill="#fff" fontFamily={marker}>
      Z
    </text>
  </svg>
);
const SecretEnvelope: React.FC = () => (
  <Desk name="corcho">
    <Sticker x={540} y={820} at={0} rot={-5} seed="env">
      <Envelope />
    </Sticker>
    <Strip x={540} y={420} at={s(0.4)} size={70} bg={ZEN.green} color="#FFFFFF">
      Truco extra 🤫
    </Strip>
    <Note x={760} y={1120} at={s(0.9)} rot={6} size={56} w={360}>
      al final del video
    </Note>
  </Desk>
);
const NadieUsa: React.FC = () => (
  <Desk name="noche">
    <Hand x={540} y={620} at={0} size={110} color="#FFFFFF" rot={-3}>
      casi nadie
    </Hand>
    <Hand x={540} y={790} at={s(0.4)} size={130} color={P.yellow} rot={2}>
      lo usa
    </Hand>
    <Emoji e="👀" x={540} y={1080} at={s(0.6)} size={200} seed="eyes" />
  </Desk>
);

// ---------- 3. Carry-on ----------
const CarryOn: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🎒" x={540} y={820} at={0} size={420} seed="co" />
    <Strip x={540} y={440} at={s(0.4)} size={82}>
      Maleta de mano
    </Strip>
    <Doodle d={arrowPath(230, 1180, 380, 960, -40)} at={s(0.8)} color={P.ink} />
  </Desk>
);

const BigBagLate: React.FC = () => {
  const f = useCurrentFrame();
  const hours = Math.min(5, Math.floor(stopIn(f, s(0.8), 50) * 5));
  return (
    <Desk name="corcho">
      <Paper x={300} y={420} w={420} h={520} rot={-5} seed="bb" bg="#FFFFFF">
        <div style={{ fontSize: 300, textAlign: "center", lineHeight: 1.2 }}>🧳</div>
        <div style={{ fontFamily: hand, fontSize: 52, textAlign: "center" }}>la grande</div>
      </Paper>
      <Paper x={790} y={560} w={380} h={460} rot={5} seed="cab" bg="#EEF4FB">
        <div style={{ fontSize: 200, textAlign: "center", lineHeight: 1.3 }}>🚪</div>
        <div style={{ fontFamily: hand, fontSize: 50, textAlign: "center" }}>tu camarote</div>
      </Paper>
      <Doodle d={arrowPath(470, 700, 620, 760, -70)} at={s(0.4)} color={P.red} />
      <Sticker x={540} y={1210} at={s(0.8)} seed="clk" rot={-4}>
        <ClockPaper h={1 + hours} m={0} color={P.red} size={250} />
      </Sticker>
      <Hand x={810} y={1240} at={s(1)} size={100} color={P.red}>
        +{hours} h
      </Hand>
    </Desk>
  );
};

const PackCarry: React.FC = () => (
  <Desk name="cuadricula">
    <Paper x={540} y={640} w={800} h={700} rot={-2} seed="pc" bg="#2F6FD6" tape={false}>
      <div style={{ width: "100%", height: "100%", border: "8px dashed rgba(255,255,255,0.5)", borderRadius: 30 }} />
    </Paper>
    <Hand x={540} y={480} at={0} size={70} color={P.ink} font="hand">
      ahí van…
    </Hand>
    {[
      { e: "🛂", t: "pasaporte", x: 300, at: 0.9 },
      { e: "💊", t: "remedios", x: 540, at: 1.8 },
      { e: "👙", t: "vestido de baño", x: 790, at: 2.7 },
    ].map((it, i) => (
      <React.Fragment key={it.t}>
        <Emoji e={it.e} x={it.x} y={900} at={s(it.at)} size={180} rot={(i - 1) * 10} seed={`pk${i}`} />
        <Hand x={it.x} y={1120} at={s(it.at + 0.2)} size={52} font="hand" color="#FFFFFF">
          {it.t}
        </Hand>
      </React.Fragment>
    ))}
  </Desk>
);

// ---------- 4. What you pay ----------
const BuffetIncluded: React.FC = () => (
  <Desk name="menta">
    <Paper x={540} y={380} w={840} h={620} rot={2} seed="bf">
      <div style={{ fontFamily: marker, fontSize: 64, color: P.ink, textAlign: "center" }}>Bufé</div>
      <div style={{ display: "flex", justifyContent: "space-around", fontSize: 130, marginTop: 30 }}>
        <span>🍝</span>
        <span>🥗</span>
        <span>🍗</span>
      </div>
      <div style={{ fontFamily: hand, fontSize: 56, color: P.ink, textAlign: "center", marginTop: 30 }}>+ restaurante principal</div>
    </Paper>
    <Stamp x={700} y={1130} at={s(1.9)} text="INCLUIDO ✓" color={P.green} size={70} />
  </Desk>
);

const PaidApart: React.FC = () => (
  <Desk name="noche">
    <Emoji e="🍹" x={260} y={620} at={0} size={230} rot={-10} seed="d1" />
    <Emoji e="🥤" x={500} y={560} at={s(0.4)} size={170} rot={6} seed="d2" />
    <Paper x={780} y={420} w={420} h={420} rot={6} seed="menu" bg="#2B2233">
      <div style={{ fontFamily: hand, fontSize: 52, color: "#FFFFFF", textAlign: "center" }}>Restaurante especial</div>
      <div style={{ fontSize: 150, textAlign: "center" }}>🍣</div>
    </Paper>
    <Stamp x={540} y={1060} at={s(2.4)} text="SE PAGA APARTE" color={P.red} size={74} rot={-8} />
    <Doodle d="M 200 1240 l 40 -60 M 300 1250 l 30 -70 M 760 1240 l 40 -60 M 860 1250 l 30 -70" at={s(2.8)} color={P.yellow} width={10} />
  </Desk>
);

const AskFirst: React.FC = () => (
  <Desk name="kraft">
    <Note x={540} y={520} at={0} rot={-4} size={110} w={620}>
      ¿Qué incluye?
    </Note>
    <PersonS x={540} y={1110} at={s(0.3)} size={280} shirt="#2B6CB0" skin="#E7B58C" hair="#1B1B1F" seed="ak" />
    <Doodle d={arrowPath(320, 1050, 360, 760, 50)} at={s(0.5)} color={P.red} />
  </Desk>
);

// ---------- 5. Airplane mode ----------
const PhonePaper: React.FC<{ on: boolean; children?: React.ReactNode }> = ({ on, children }) => (
  <div style={{ width: 420, height: 820, background: P.ink, borderRadius: 60, padding: 20, boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: 44, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
      {children ?? (
        <>
          <div style={{ fontSize: 150 }}>✈️</div>
          <div style={{ fontFamily: marker, fontSize: 46, color: P.ink }}>Modo avión</div>
          <div style={{ width: 200, height: 100, borderRadius: 50, background: on ? P.green : "#C9D2D7", position: "relative" }}>
            <div style={{ position: "absolute", top: 10, left: on ? 110 : 10, width: 80, height: 80, borderRadius: 40, background: "#FFFFFF" }} />
          </div>
        </>
      )}
    </div>
  </div>
);
const AirplanePaper: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk name="azul">
      <Sticker x={540} y={800} at={0} rot={-5} seed="ph">
        <PhonePaper on={f > s(1.1)} />
      </Sticker>
      <Strip x={540} y={330} at={s(0.2)} size={66}>
        al zarpar ⚓
      </Strip>
    </Desk>
  );
};

const AntennaPaper: React.FC = () => (
  <Desk name="noche">
    <Waves y={1060} color="#1F3A5F" dark="#14273F" />
    <div style={{ position: "absolute", left: 160, top: 760 }}>
      <PaperShip w={760} antenna />
    </div>
    {[0, 1, 2].map((i) => (
      <Doodle key={i} d={`M ${640 - 60 - i * 50} ${720 - i * 40} Q 640 ${640 - i * 70} ${640 + 60 + i * 50} ${720 - i * 40}`} at={s(0.3) + i * 5} color={P.red} width={10} />
    ))}
    <Hand x={540} y={420} at={s(0.4)} size={84} color="#FFFFFF">
      antena del barco
    </Hand>
  </Desk>
);

const RoamingReceipt: React.FC = () => (
  <Desk name="rojo">
    <Paper x={540} y={300} w={560} h={900} rot={3} seed="rc" torn>
      <div style={{ fontFamily: marker, fontSize: 54, color: P.ink, textAlign: "center" }}>ROAMING</div>
      <div style={{ fontFamily: hand, fontSize: 40, textAlign: "center", color: "#666" }}>alta mar</div>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", fontFamily: hand, fontSize: 50, marginTop: 22, borderBottom: "3px dotted #bbb" }}>
          <span>datos 📶</span>
          <span style={{ color: P.red }}>$$$</span>
        </div>
      ))}
    </Paper>
    <Doodle d={circlePath(670, 680, 120, 60)} at={s(0.6)} color={P.red} width={12} />
    <Emoji e="😱" x={880} y={1250} at={s(0.5)} size={170} seed="sc" />
  </Desk>
);

const WifiPaper: React.FC = () => (
  <Desk name="menta">
    <Emoji e="📶" x={540} y={600} at={0} size={260} seed="wf" />
    <Strip x={540} y={880} at={s(0.2)} size={74} bg={ZEN.green} color="#FFFFFF">
      wifi de a bordo
    </Strip>
    <PersonS x={540} y={1210} at={s(0.4)} size={230} shirt="#F2B84B" skin="#EBC29C" hair="#6B3A1E" seed="wp" />
  </Desk>
);

// ---------- Follow ----------
const FollowBoard: React.FC = () => {
  const f = useCurrentFrame();
  const done = f > s(1.0);
  return (
    <Desk name="verde">
      <Sticker x={540} y={560} at={0} seed="lg" rot={-3}>
        <Logo size={300} />
      </Sticker>
      <Hand x={540} y={820} at={s(0.2)} size={78} color="#FFFFFF">
        Zen Travel Medellín
      </Hand>
      <Strip x={540} y={1000} at={s(0.4)} size={84} bg={done ? "#FFFFFF" : ZEN.lime} color={P.ink} rot={-3}>
        {done ? "Siguiendo ✓" : "Seguir"}
      </Strip>
      <Doodle d={arrowPath(860, 1300, 760, 1060, 60)} at={s(0.5)} color={ZEN.lime} />
    </Desk>
  );
};
const PostcardFan: React.FC = () => (
  <Desk name="corcho">
    {[
      { e: "🏰", t: "Cartagena", bg: "#F2B84B", x: 280, r: -10 },
      { e: "🗾", t: "Japón", bg: "#F08FAE", x: 540, r: 2 },
      { e: "🚢", t: "Caribe", bg: "#7FCBF2", x: 800, r: 10 },
    ].map((c, i) => (
      <Paper key={c.t} x={c.x} y={520 + (i % 2) * 70} w={300} h={400} rot={c.r} at={i * 4} seed={`pf${i}`} bg={c.bg} pad={20}>
        <div style={{ fontSize: 170, textAlign: "center" }}>{c.e}</div>
        <div style={{ fontFamily: hand, fontSize: 56, textAlign: "center" }}>{c.t}</div>
      </Paper>
    ))}
    <Hand x={540} y={1160} at={s(0.5)} size={76} color="#FFFFFF">
      contigo en cada video
    </Hand>
  </Desk>
);

// ---------- 6. Seasickness ----------
const Seasick: React.FC = () => {
  const st = useStop();
  return (
    <Desk name="menta">
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", rotate: `${Math.sin(st / 5) * 10}deg` }}>
        <Emoji e="🤢" x={0} y={0} size={330} seed="sk" />
      </div>
      <Hand x={540} y={430} at={s(0.4)} size={96}>
        ¿te mareas?
      </Hand>
    </Desk>
  );
};

const CutawayPaper: React.FC = () => {
  const f = useCurrentFrame();
  const mark = f > s(1.2);
  return (
    <Desk name="cuadricula">
      <Hand x={540} y={380} at={0} size={70} color={P.blue} font="hand">
        camarote en la mitad y abajo
      </Hand>
      <Paper x={540} y={540} w={940} h={600} rot={-1} seed="cw" pad={30}>
        <svg width={880} height={540} viewBox="0 0 880 540">
          <path d="M10 140 H870 L830 520 H50 Z" fill="#FFFFFF" stroke={P.ink} strokeWidth={6} />
          {Array.from({ length: 5 * 9 }, (_, i) => {
            const r = Math.floor(i / 9);
            const c = i % 9;
            const best = r === 4 && c === 4;
            return <rect key={i} x={70 + c * 84} y={165 + r * 66} width={70} height={50} rx={6} fill={best && mark ? ZEN.lime : r < 2 && (c < 2 || c > 6) ? "#FFB4B4" : "#BFE6FF"} stroke={P.ink} strokeWidth={3} />;
          })}
          <rect x={300} y={40} width={80} height={100} fill={P.red} stroke={P.ink} strokeWidth={5} />
        </svg>
      </Paper>
      <Doodle d={circlePath(540, 1005, 80, 50)} at={s(1.2)} color={P.red} width={12} />
      <Hand x={810} y={1240} at={s(1.5)} size={80} color={P.red}>
        ¡aquí!
      </Hand>
      <Doodle d={arrowPath(720, 1210, 610, 1050, -30)} at={s(1.6)} color={P.red} />
    </Desk>
  );
};

const LessSway: React.FC = () => {
  const st = useStop();
  return (
    <Desk name="azul">
      <Waves y={1000} />
      <div style={{ position: "absolute", left: 180, top: 760, rotate: `${Math.sin(st / 6) * 1.5}deg` }}>
        <PaperShip w={720} />
      </div>
      <Hand x={540} y={480} at={0} size={100} color="#FFFFFF">
        menos vaivén 😌
      </Hand>
    </Desk>
  );
};

// ---------- 7. Safety drill ----------
const DayOne: React.FC = () => (
  <Desk name="kraft">
    <Paper x={540} y={420} w={560} h={640} rot={-3} seed="cal">
      <div style={{ background: P.red, margin: -34, marginBottom: 20, padding: 20, fontFamily: marker, fontSize: 56, color: "#FFFFFF", textAlign: "center" }}>CRUCERO</div>
      <div style={{ fontFamily: marker, fontSize: 280, color: P.ink, textAlign: "center", lineHeight: 1 }}>1</div>
      <div style={{ fontFamily: hand, fontSize: 64, textAlign: "center" }}>primer día</div>
    </Paper>
  </Desk>
);
const LifeJacket: React.FC = () => (
  <Desk name="rojo">
    <Emoji e="🦺" x={540} y={760} at={0} size={380} seed="lj" />
    <Strip x={540} y={400} at={s(0.2)} size={70}>
      simulacro de seguridad
    </Strip>
    <Stamp x={540} y={1150} at={s(1.6)} text="OBLIGATORIO" color="#FFFFFF" size={84} rot={-6} />
  </Desk>
);
const MusterMap: React.FC = () => (
  <Desk name="cuadricula">
    <Hand x={540} y={380} at={0} size={70} color={P.blue} font="hand">
      a dónde ir si pasa algo
    </Hand>
    <Paper x={540} y={480} w={880} h={760} rot={1.5} seed="mm" bg="#FFFFFF" pad={20}>
      <svg width={840} height={720} viewBox="0 0 840 720">
        {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={40 + c * 270} y={40 + r * 170} width={220} height={120} fill="#EEF4FB" stroke={P.ink} strokeWidth={4} />))}
      </svg>
    </Paper>
    <PersonS x={250} y={640} at={0} size={150} shirt="#FF6B4A" seed="mp" />
    <Doodle d="M 250 760 C 250 900, 520 900, 560 1000 S 800 1060, 820 1150" at={s(0.4)} color={P.red} width={10} dur={25} />
    <Hand x={830} y={1170} at={s(1.6)} size={130} color={P.red}>
      X
    </Hand>
    <Strip x={760} y={1330} at={s(1.8)} size={44} bg={P.yellow}>
      punto de encuentro
    </Strip>
  </Desk>
);

// ---------- 8. The ship does not wait (the surprise) ----------
const SixWarning: React.FC = () => (
  <Desk name="rojo">
    <Hand x={540} y={500} at={0} size={110} color="#FFFFFF" rot={-3}>
      el sexto:
    </Hand>
    <Strip x={540} y={720} at={s(0.5)} size={84} bg={P.yellow} rot={2}>
      te deja en tierra
    </Strip>
    <PersonS x={540} y={1110} mood="frustrated" at={s(0.8)} size={300} shirt="#2B6CB0" skin="#E7B58C" hair="#1B1B1F" seed="sw" />
  </Desk>
);

const ShipSails: React.FC = () => {
  const f = useCurrentFrame();
  const go = interpolate(Math.floor((f * 12) / 30) * 2.5, [s(1.4), s(3.6)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <Desk name="kraft">
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #F4A46A 0%, #F9D3A0 52%)", clipPath: "inset(0 0 48% 0)" }} />
      <Waves y={980} color="#4A5E8A" dark="#33456E" />
      <div style={{ position: "absolute", left: 360 + go * 600, top: 760, scale: String(1 - go * 0.3) }}>
        <PaperShip w={560} />
      </div>
      <Paper x={270} y={1000} w={540} h={160} bg="#8A6A4A" tape={false} pad={0} seed="dk2" />
      <PersonS x={180 + go * 180} y={870} mood="frustrated" size={230} at={0} seed="run" prop="suitcase" />
      <Stamp x={700} y={500} at={s(2.4)} text="¡ZARPÓ!" color={P.red} size={96} rot={-10} />
    </Desk>
  );
};

const ClocksPaper: React.FC = () => (
  <Desk name="cuadricula">
    <Hand x={540} y={380} at={0} size={80} color={P.blue} font="hand">
      la hora que cuenta…
    </Hand>
    <Paper x={290} y={520} w={420} h={600} rot={-4} seed="c1">
      <div style={{ fontSize: 100, textAlign: "center" }}>🚢</div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <ClockPaper h={4} m={30} color={P.green} size={300} />
      </div>
      <div style={{ fontFamily: marker, fontSize: 50, textAlign: "center" }}>barco</div>
    </Paper>
    <Paper x={790} y={560} w={420} h={600} rot={5} seed="c2" at={s(0.6)}>
      <div style={{ fontSize: 100, textAlign: "center" }}>📱</div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <ClockPaper h={3} m={30} color={P.red} size={300} />
      </div>
      <div style={{ fontFamily: marker, fontSize: 50, textAlign: "center" }}>celular</div>
    </Paper>
    <Doodle d={checkPath(290, 1250, 1.2)} at={s(1.2)} color={P.green} width={18} />
    <Doodle d={crossPath(790, 1270, 0.9)} at={s(2.2)} color={P.red} width={18} />
  </Desk>
);

// ---------- Gift: the secret extra tip ----------
const OpenEnvelope: React.FC = () => (
  <Desk name="corcho">
    <Sticker x={540} y={800} at={0} rot={4} seed="oe">
      <Envelope open={1} />
    </Sticker>
    <Strip x={540} y={420} at={s(0.2)} size={74} bg={P.yellow}>
      tu truco extra
    </Strip>
  </Desk>
);

const MetalWall: React.FC<{ hooks?: boolean }> = ({ hooks }) => {
  const f = useCurrentFrame();
  const snap = stopIn(f, s(0.9), 5);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(90deg, #9AA6B0 0%, #C3CCD3 50%, #9AA6B0 100%)" }}>
      {Array.from({ length: 4 }, (_, c) =>
        Array.from({ length: 6 }, (_, r) => <div key={`${c}${r}`} style={{ position: "absolute", left: 120 + c * 280, top: 260 + r * 260, width: 18, height: 18, borderRadius: 9, background: "#7D8A95", boxShadow: "inset -3px -3px 0 rgba(0,0,0,0.25)" }} />),
      )}
      {hooks ? (
        <>
          {[
            { x: 270, e: "🧢" },
            { x: 540, e: "🏖️" },
            { x: 810, e: "👜" },
          ].map((h, i) => (
            <React.Fragment key={h.x}>
              <div style={{ position: "absolute", left: h.x - 40, top: 470, width: 80, height: 50, borderRadius: 12, background: P.red, boxShadow: "0 6px 8px rgba(0,0,0,0.3)" }} />
              <Emoji e={h.e} x={h.x} y={700} at={s(0.3) + i * 6} size={210} seed={`hk${i}`} />
            </React.Fragment>
          ))}
          <Strip x={540} y={1050} at={s(0.4)} size={70} bg={ZEN.green} color="#FFFFFF">
            ganchos con imán
          </Strip>
          <Note x={760} y={1180} at={s(1.6)} rot={-5} size={52} w={340}>
            toma captura 📸
          </Note>
        </>
      ) : (
        <>
          <Hand x={540} y={420} at={0} size={90} color={P.ink}>
            paredes de metal
          </Hand>
          <div style={{ position: "absolute", left: 540, top: interpolate(snap, [0, 1], [1300, 800]), translate: "-50% -50%", fontSize: 260, rotate: `${(1 - snap) * 30}deg` }}>🧲</div>
          {snap >= 1 ? <Doodle d="M 380 700 l -60 -40 M 380 800 h -80 M 380 900 l -60 40 M 700 700 l 60 -40 M 700 800 h 80 M 700 900 l 60 40" at={s(1.1)} color={P.yellow} width={12} /> : null}
        </>
      )}
    </AbsoluteFill>
  );
};
const Magnet: React.FC = () => <MetalWall />;
const Hooks: React.FC = () => <MetalWall hooks />;

// ---------- Sales ----------
const MessyDesk: React.FC = () => {
  const st = useStop();
  return (
    <Desk name="kraft">
      {["🎫", "🛂", "🗺️", "🧾", "📅", "💳"].map((e, i) => (
        <Emoji key={e} e={e} x={200 + (i % 3) * 340 + jit(`md${i}`, st, 20)} y={500 + Math.floor(i / 3) * 360 + jit(`mdy${i}`, st, 20)} size={170} rot={(i - 3) * 14} at={i * 2} seed={`md${i}`} />
      ))}
      <PersonS x={540} y={1180} mood="frustrated" at={0} size={260} shirt="#7BBF7A" seed="msd" />
    </Desk>
  );
};
const GroupPolaroid: React.FC = () => (
  <Desk name="azul">
    <Paper x={540} y={330} w={820} h={860} rot={3} seed="gp" pad={34}>
      <div style={{ width: "100%", height: 600, background: "linear-gradient(180deg, #7FCBF2 0%, #CDEBFA 100%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 30, top: 300 }}>
          <PaperShip w={700} />
        </div>
        {["#FF6B4A", "#2B6CB0", "#F2B84B", "#7BBF7A"].map((c, i) => (
          <div key={c} style={{ position: "absolute", left: 150 + i * 120, top: 120 }}>
            <Person size={120} mood="happy" shirt={c} skin={i % 2 ? "#E7B58C" : "#C98B5E"} hair="#3A2618" />
          </div>
        ))}
      </div>
      <div style={{ fontFamily: hand, fontSize: 64, textAlign: "center", marginTop: 14 }}>grupos de Royal Caribbean</div>
    </Paper>
    <Strip x={540} y={1300} at={s(0.8)} size={64} bg={ZEN.lime}>
      somos especialistas
    </Strip>
  </Desk>
);
const AdvisorPaper: React.FC = () => (
  <Desk name="verde">
    <Paper x={360} y={330} w={520} h={860} rot={-3} seed="chat" bg="#FFFFFF" pad={26}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, borderBottom: "3px solid #ddd", paddingBottom: 14 }}>
        <Logo size={70} />
        <div style={{ fontFamily: hand, fontSize: 44 }}>tu asesora</div>
      </div>
      {[
        { t: "¡Hola! ¿A dónde quieres ir?", me: false, at: 0.2 },
        { t: "Mi primer crucero 🚢", me: true, at: 0.9 },
        { t: "Te lo cotizo como tú lo deseas", me: false, at: 1.7 },
      ].map((b) => (
        <BubblePaper key={b.t} {...b} />
      ))}
    </Paper>
    <PersonS x={830} y={1080} at={s(0.3)} size={260} shirt={ZEN.green} skin="#EBC29C" hair="#6B3A1E" prop="headset" seed="as" />
    <Strip x={760} y={500} at={s(0.6)} size={52} bg={ZEN.lime} rot={6}>
      una persona
    </Strip>
  </Desk>
);
const BubblePaper: React.FC<{ t: string; me: boolean; at: number }> = ({ t, me, at }) => {
  const f = useCurrentFrame();
  const p = stopIn(f, s(at), 5);
  return (
    <div style={{ display: "flex", justifyContent: me ? "flex-end" : "flex-start", marginTop: 26, opacity: p > 0 ? 1 : 0, scale: String(0.8 + 0.2 * p) }}>
      <div style={{ maxWidth: 360, background: me ? "#DCF8C6" : "#EEF4FB", border: `3px solid ${P.ink}`, borderRadius: 24, padding: "12px 20px", fontFamily: hand, fontSize: 44, lineHeight: 1.05 }}>{t}</div>
    </div>
  );
};

// ---------- Next video + contact ----------
const NextBag: React.FC = () => (
  <Desk name="rosa">
    <Note x={540} y={330} at={0} rot={-3} size={64} w={560}>
      en el próximo video
    </Note>
    <Emoji e="🧳" x={540} y={860} at={s(0.4)} size={360} seed="nb" />
    <Doodle d="M 330 1080 H 750 M 330 1060 v 40 M 750 1060 v 40" at={s(1.0)} color={P.ink} width={8} />
    <Strip x={540} y={1230} at={s(1.0)} size={66}>
      la maleta de mano perfecta
    </Strip>
  </Desk>
);
const ContactPaper: React.FC = () => (
  <Desk name="verde">
    <Tape x={540} y={300} rot={3} w={260} />
    <ZenContact />
  </Desk>
);

// Corner mark: the logo as a sticker with a hand-written name.
const ZenBugPapel: React.FC = () => (
  <div style={{ position: "absolute", left: 36, top: 100, display: "flex", alignItems: "center", gap: 12, pointerEvents: "none" }}>
    <div style={{ filter: "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(4px 6px 4px rgba(0,0,0,0.3))" }}>
      <Logo size={74} />
    </div>
    <div style={{ background: "#FFFFFF", padding: "4px 16px 6px", rotate: "-2deg", filter: "drop-shadow(4px 6px 4px rgba(0,0,0,0.3))", fontFamily: hand, fontSize: 40, color: ZEN.green, lineHeight: 1 }}>Zen Travel Medellín</div>
  </div>
);

export const ZenPrimerCrucero = makeSerieVideo({
  voice,
  voiceFolder: "zen-primer-crucero",
  rate: 1.2,
  listOf: 6,
  giftStep: 9,
  music: "music/warm.wav",
  cycle: ["drop", "page", "tear", "drop", "slide", "page", "tear"],
  Num: PaperNumber,
  Badge: NoteBadge,
  brand: { Bug: ZenBugPapel, highlight: P.yellow, captionBox: "rgba(30,26,22,0.85)", base: P.kraft },
  steps: [
    { name: "Gancho", shots: [{ C: HookPolaroid, w: 2.4 }, { C: HookSix, w: 2.2 }, { C: HookLast, w: 2.1 }] },
    { name: "Promesa", shots: [{ C: SecretEnvelope, w: 2.0 }, { C: NadieUsa, w: 1.6 }] },
    { name: "1 Maleta", n: 1, shots: [{ C: CarryOn, w: 2.2 }, { C: BigBagLate, w: 2.9 }, { C: PackCarry, w: 3.9 }] },
    { name: "2 Se paga", n: 2, shots: [{ C: BuffetIncluded, w: 3.4 }, { C: PaidApart, w: 3.6 }, { C: AskFirst, w: 1.7 }] },
    { name: "3 Modo avión", n: 3, shots: [{ C: AirplanePaper, w: 2.2 }, { C: AntennaPaper, w: 2.8 }, { C: RoamingReceipt, w: 1.5 }, { C: WifiPaper, w: 1.3 }] },
    { name: "Seguir", shots: [{ C: FollowBoard, w: 3.5 }, { C: PostcardFan, w: 2.6 }] },
    { name: "4 Mareo", n: 4, shots: [{ C: Seasick, w: 2.3 }, { C: CutawayPaper, w: 3.6 }, { C: LessSway, w: 2.0 }] },
    { name: "5 Simulacro", n: 5, shots: [{ C: DayOne, w: 2.0 }, { C: LifeJacket, w: 2.7 }, { C: MusterMap, w: 3.9 }] },
    { name: "6 No espera", n: 6, shots: [{ C: SixWarning, w: 3.1 }, { C: ShipSails, w: 4.3 }, { C: ClocksPaper, w: 3.7 }] },
    { name: "Regalo", hold: 75, shots: [{ C: OpenEnvelope, w: 1.1 }, { C: Magnet, w: 3.3 }, { C: Hooks, w: 5.3 }] },
    { name: "Venta", shots: [{ C: MessyDesk, w: 2.2 }, { C: GroupPolaroid, w: 3.6 }, { C: AdvisorPaper, w: 3.5 }] },
    { name: "Próximo video", shots: [{ C: NextBag, w: 3.8 }, { C: ContactPaper, w: 6.6 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniZenPrimerCrucero: React.FC = () => (
  <Desk name="kraft">
    <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% 0%", rotate: "-4deg", width: 820, height: 560, background: "#FFFFFF", padding: 30, boxSizing: "border-box", filter: "drop-shadow(10px 16px 10px rgba(0,0,0,0.35))" }}>
      <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, #F4A46A 0%, #F9D3A0 55%, #3C7DD9 55%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 50, top: 150 }}>
          <PaperShip w={660} />
        </div>
      </div>
      <Tape x={410} y={-16} rot={-5} w={220} />
    </div>
    <div style={{ position: "absolute", left: 90, top: 980, filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(8px 12px 6px rgba(0,0,0,0.35))", rotate: "-8deg" }}>
      <Person size={230} mood="frustrated" shirt="#FF6B4A" skin="#C98B5E" hair="#3A2618" />
    </div>
    <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ background: "#FFFFFF", fontFamily: marker, fontSize: 130, color: P.ink, padding: "4px 40px 14px", rotate: "-3deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>Tu primer</div>
      <div style={{ background: P.yellow, fontFamily: marker, fontSize: 170, color: P.ink, padding: "0 46px 20px", rotate: "2deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>crucero</div>
      <div style={{ background: P.red, fontFamily: hand, fontSize: 92, color: "#FFFFFF", padding: "0 34px 8px", rotate: "-4deg", marginTop: 16, filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>6 trucos que te salvan el viaje</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1600, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <div style={{ filter: "drop-shadow(4px 0 0 #fff) drop-shadow(-4px 0 0 #fff) drop-shadow(0 4px 0 #fff) drop-shadow(0 -4px 0 #fff)" }}>
        <Logo size={96} />
      </div>
      <div style={{ background: "#FFFFFF", padding: "6px 22px 10px", rotate: "-2deg", fontFamily: hand, fontSize: 58, color: ZEN.green, lineHeight: 1 }}>Zen Travel Medellín</div>
    </div>
  </Desk>
);
