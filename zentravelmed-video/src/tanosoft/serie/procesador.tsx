// TanoSoft · "Cómo leer el nombre de un procesador" (i5, i7, generación, modelo, letra U/H) —
// STYLE B (papel recortado), 2026-11-29. Five clues; the surprise is the FIFTH (an i5 H beats an
// i7 U). Gift: a checklist to take to the store. Next: the bottleneck in a PC.
// The running device is a paper name tag "i7-12700H" whose part is circled in each clue.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import voice from "../../voiceover-tanosoft-procesador.json";
import {
  arrowPath,
  circlePath,
  Desk,
  Doodle,
  Emoji,
  hand,
  Hand,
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
import { Chip, TanoBugPapel, WineDesk } from "./transistor";

const s = (sec: number) => Math.round(sec * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Colours of each part of the name
const C_GAMA = P.red;
const C_GEN = P.blue;
const C_MOD = P.green;
const C_LET = "#E0A400";

// ---------- The name tag ----------
type Part = "gama" | "gen" | "mod" | "letra" | null;
// "Intel Core i7-12700H" written on a paper strip; the active part is coloured and circled.
const NameTag: React.FC<{ y?: number; active?: Part; at?: number; scale?: number; name?: [string, string, string, string] }> = ({ y = 520, active = null, at = 0, scale = 1, name = ["i7", "12", "700", "H"] }) => {
  const f = useCurrentFrame();
  const parts: { t: string; k: Part; c: string }[] = [
    { t: name[0], k: "gama", c: C_GAMA },
    { t: "-", k: null, c: P.ink },
    { t: name[1], k: "gen", c: C_GEN },
    { t: name[2], k: "mod", c: C_MOD },
    { t: name[3], k: "letra", c: C_LET },
  ];
  const on = stopIn(f, at + 4, 6);
  return (
    <Paper x={540} y={y} w={940 * scale} rot={-2} at={at} seed="tag" pad={28 * scale}>
      <div style={{ fontFamily: hand, fontSize: 52 * scale, color: "#666", lineHeight: 1 }}>Intel Core</div>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", fontFamily: hand, fontWeight: 700, fontSize: 210 * scale, lineHeight: 1.0, color: P.ink }}>
        {parts.map((p, i) => {
          const lit = active && p.k === active;
          return (
            <span key={i} style={{ position: "relative", color: active && !lit ? "#BBB" : p.k ? p.c : P.ink, padding: "0 4px" }}>
              {p.t}
              {lit ? (
                <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", left: "-12%", top: "-8%", width: "124%", height: "116%", overflow: "visible" }}>
                  <ellipse cx={50} cy={52} rx={48} ry={46} fill="none" stroke={p.c} strokeWidth={5} vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - on} />
                </svg>
              ) : null}
            </span>
          );
        })}
      </div>
    </Paper>
  );
};
const PartLabel: React.FC<{ text: string; color: string; x: number; y: number; at: number; rot?: number }> = ({ text, color, x, y, at, rot = -3 }) => (
  <Strip x={x} y={y} at={at} size={74} bg={color} color="#FFFFFF" rot={rot}>
    {text}
  </Strip>
);

// A paper laptop.
export const Laptop: React.FC<{ w?: number; screen?: string; children?: React.ReactNode }> = ({ w = 360, screen = "#3C7DD9", children }) => (
  <div style={{ width: w, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ width: w * 0.86, height: w * 0.56, background: P.ink, borderRadius: 14, padding: 12, boxSizing: "border-box" }}>
      <div style={{ width: "100%", height: "100%", background: screen, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>{children}</div>
    </div>
    <div style={{ width: w, height: w * 0.06, background: "#9AA3AB", borderRadius: "0 0 16px 16px" }} />
  </div>
);

// ---------- 1. Hook ----------
const Tienda: React.FC = () => (
  <Desk name="azul">
    <Sticker x={300} y={640} seed="t1" rot={-6}>
      <Laptop w={380} />
    </Sticker>
    <Sticker x={780} y={700} seed="t2" rot={5} at={3}>
      <Laptop w={380} screen="#2E9B57" />
    </Sticker>
    <Emoji e="🏷️" x={430} y={470} at={s(0.4)} size={120} seed="t3" />
    <Strip x={540} y={1150} at={s(0.3)} size={72} rot={-3}>
      ¿vas a comprar computador?
    </Strip>
  </Desk>
);
const ChipName: React.FC = () => (
  <Desk name="noche">
    <Sticker x={540} y={540} seed="cn" rot={-4}>
      <Chip w={420} />
    </Sticker>
    <NameTag y={850} at={s(0.4)} scale={0.9} />
    <Hand x={540} y={260} at={s(0.8)} size={86} color="#FFFFFF" font="hand">
      ¿y esto qué significa?
    </Hand>
  </Desk>
);
const I5vsI7: React.FC = () => (
  <Desk name="rojo">
    <Stamp x={300} y={680} at={0} text="i5" color="#FFFFFF" size={200} rot={-10} />
    <Hand x={540} y={700} at={4} size={110} color={P.yellow}>
      vs
    </Hand>
    <Stamp x={790} y={700} at={s(0.6)} text="i7" color={P.yellow} size={200} rot={8} />
  </Desk>
);
const CincoPistas: React.FC = () => (
  <Desk name="cuadricula">
    <Hand x={420} y={600} size={460} rot={-4}>
      5
    </Hand>
    <Doodle d={circlePath(420, 600, 220, 250)} at={s(0.3)} color={P.red} width={14} />
    <Hand x={780} y={560} at={s(0.4)} size={110} rot={4}>
      pistas
    </Hand>
    <Emoji e="🔍" x={800} y={740} at={s(0.6)} size={150} seed="cp" />
    <Note x={540} y={1050} at={s(1.6)} rot={-3} size={54} w={640}>
      al final: la lista para la tienda 🧾
    </Note>
  </Desk>
);

// ---------- 2. Clue 1: range ----------
const GamaTag: React.FC = () => (
  <Desk name="kraft">
    <NameTag y={360} active="gama" />
    <PartLabel text="la gama" color={C_GAMA} x={540} y={820} at={s(0.6)} />
    {["i3", "i5", "i7", "i9"].map((g, i) => (
      <Stamp key={g} x={180 + i * 240} y={1060} at={s(1.0) + i * 6} text={g} color={[P.ink, P.blue, C_GAMA, "#7A3AC0"][i]} size={86} rot={i % 2 ? 6 : -6} />
    ))}
  </Desk>
);
const Carros: React.FC = () => {
  const cars = [
    { g: "i3", e: "🚗", t: "básico", at: s(1.0) },
    { g: "i5", e: "🚙", t: "medio", at: s(1.6) },
    { g: "i7", e: "🚘", t: "alto", at: s(2.2) },
    { g: "i9", e: "🏎️", t: "tope de gama", at: s(2.8) },
  ];
  return (
    <Desk name="menta">
      <Hand x={540} y={340} size={84} font="hand">
        como en los carros
      </Hand>
      {cars.map((c, i) => (
        <React.Fragment key={c.g}>
          <Emoji e={c.e} x={i % 2 ? 790 : 290} y={520 + Math.floor(i / 2) * 400} at={c.at} size={190} seed={`car${i}`} />
          <Strip x={i % 2 ? 790 : 290} y={690 + Math.floor(i / 2) * 400} at={c.at + 2} size={52} rot={i % 2 ? 3 : -3}>
            {c.g} · {c.t}
          </Strip>
        </React.Fragment>
      ))}
    </Desk>
  );
};
const Potencia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk name="noche">
      {["i3", "i5", "i7", "i9"].map((g, i) => {
        const h = interpolate(Math.floor((f * 12) / 30) * 2.5, [i * 4, i * 4 + 14], [0, 180 + i * 150], clamp);
        return (
          <React.Fragment key={g}>
            <div style={{ position: "absolute", left: 150 + i * 210, top: 1150 - h, width: 150, height: h, background: [P.ink, P.blue, C_GAMA, "#7A3AC0"][i], border: "5px solid #FFFFFF", boxSizing: "border-box" }} />
            <div style={{ position: "absolute", left: 150 + i * 210, top: 1170, width: 150, textAlign: "center", fontFamily: marker, fontSize: 64, color: "#FFFFFF" }}>{g}</div>
          </React.Fragment>
        );
      })}
      <Hand x={540} y={330} at={4} size={96} color={P.yellow}>
        más potencia
      </Hand>
    </Desk>
  );
};

// ---------- 3. Clue 2: generation ----------
const GenTag: React.FC = () => (
  <Desk name="azul">
    <NameTag y={420} active="gen" />
    <PartLabel text="la generación" color={C_GEN} x={540} y={880} at={s(0.6)} />
  </Desk>
);
const Doce: React.FC = () => (
  <Desk name="cuadricula">
    <NameTag y={300} active="gen" scale={0.8} />
    <Doodle d={arrowPath(420, 560, 400, 760, -40)} at={s(0.8)} color={C_GEN} />
    <Hand x={420} y={900} at={s(1.0)} size={300} color={C_GEN}>
      12
    </Hand>
    <Hand x={760} y={920} at={s(1.3)} size={70} font="hand" rot={-4}>
      generación 12
    </Hand>
  </Desk>
);
const AnioModelo: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🚗" x={360} y={700} size={300} seed="am" />
    <Paper x={780} y={480} w={300} h={340} rot={6} at={4} seed="cal" pad={0}>
      <div style={{ background: P.red, height: 80, fontFamily: marker, fontSize: 44, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>MODELO</div>
      <div style={{ fontFamily: marker, fontSize: 150, textAlign: "center", lineHeight: 1.5 }}>?</div>
    </Paper>
    <Strip x={540} y={1150} at={s(0.4)} size={66} rot={-2}>
      como el año del modelo
    </Strip>
  </Desk>
);

// ---------- 4. Clue 3: model number ----------
const ModTag: React.FC = () => (
  <Desk name="verde">
    <NameTag y={420} active="mod" />
    <PartLabel text="el modelo" color={C_MOD} x={540} y={880} at={s(0.6)} />
  </Desk>
);
const Escalera: React.FC = () => (
  <Desk name="kraft">
    {["12650H", "12700H", "12800H"].map((n, i) => (
      <Paper key={n} x={230 + i * 310} y={900 - i * 170} w={300} rot={(i - 1) * 3} at={i * 5} seed={`es${i}`} pad={18}>
        <div style={{ fontFamily: marker, fontSize: 50, textAlign: "center", color: [P.ink, C_MOD, P.green][i] }}>i7-{n}</div>
      </Paper>
    ))}
    <Doodle d={arrowPath(200, 1150, 900, 620, -80)} at={s(1.2)} color={C_MOD} width={14} />
    <Hand x={820} y={480} at={s(1.6)} size={90} color={P.ink}>
      mejor ↑
    </Hand>
    <Note x={360} y={1180} at={s(2.4)} rot={-4} size={46} w={520}>
      si es la misma generación y gama
    </Note>
  </Desk>
);

// ---------- 5. Follow ----------
const AhorraPlata: React.FC = () => {
  const f = useCurrentFrame();
  const press = f > s(1.3) && f < s(1.6);
  const on = f >= s(1.6);
  return (
    <Desk name="corcho">
      <Emoji e="💸" x={300} y={440} size={200} seed="ap" bob={8} />
      <Hand x={700} y={440} at={2} size={86} color="#FFFFFF" font="hand">
        te ahorra plata
      </Hand>
      <Paper x={540} y={680} w={700} rot={-2} at={4} seed="sg" pad={34}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, justifyContent: "center" }}>
          <TanoMark size={100} />
          <div style={{ fontFamily: marker, fontSize: 64 }}>TanoSoft</div>
        </div>
        <div style={{ marginTop: 26, background: on ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 60, textAlign: "center", padding: "12px 0", scale: press ? "0.94" : "1" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Emoji e="👆" x={720} y={1080} at={s(0.8)} size={150} seed="ap2" />
    </Desk>
  );
};

// ---------- 6. Clue 4: the letter ----------
const LetraTag: React.FC = () => (
  <Desk name="rojo">
    <NameTag y={420} active="letra" />
    <PartLabel text="la letra" color={C_LET} x={540} y={880} at={s(0.5)} />
  </Desk>
);
const UvsH: React.FC = () => (
  <Desk name="cuadricula">
    <Paper x={290} y={330} w={440} h={820} rot={-3} seed="u" bg="#EAF7EE" pad={30}>
      <div style={{ fontFamily: marker, fontSize: 200, textAlign: "center", color: P.green, lineHeight: 1 }}>U</div>
      <div style={{ fontSize: 130, textAlign: "center" }}>🔋</div>
      <div style={{ fontFamily: hand, fontSize: 58, textAlign: "center", lineHeight: 1.05 }}>ahorra batería, portátil liviano</div>
    </Paper>
    <Paper x={790} y={350} w={440} h={820} rot={3} at={s(1.15)} seed="h" bg="#FFF3E6" pad={30}>
      <div style={{ fontFamily: marker, fontSize: 200, textAlign: "center", color: "#E07A2B", lineHeight: 1 }}>H</div>
      <div style={{ fontSize: 130, textAlign: "center" }}>⚡</div>
      <div style={{ fontFamily: hand, fontSize: 58, textAlign: "center", lineHeight: 1.05 }}>alto rendimiento, más potencia</div>
    </Paper>
  </Desk>
);
const Escritorio: React.FC = () => (
  <Desk name="azul">
    <Sticker x={540} y={520} seed="tw">
      <div style={{ width: 230, height: 380, background: "#2C3140", border: `8px solid ${P.ink}`, borderRadius: 14, position: "relative" }}>
        <div style={{ position: "absolute", left: 30, top: 40, width: 150, height: 14, background: "#5EC8F2" }} />
        <div style={{ position: "absolute", left: 30, top: 70, width: 150, height: 14, background: "#5EC8F2" }} />
        <div style={{ position: "absolute", left: 95, top: 290, width: 40, height: 40, borderRadius: 20, border: "6px solid #9AA3AB" }} />
      </div>
    </Sticker>
    <Hand x={540} y={250} at={0} size={80} color="#FFFFFF" font="hand">
      en escritorio
    </Hand>
    <Paper x={280} y={830} w={420} rot={-4} at={s(0.4)} seed="k" pad={24}>
      <div style={{ fontFamily: marker, fontSize: 110, color: "#7A3AC0", textAlign: "center", lineHeight: 1 }}>K 🚀</div>
      <div style={{ fontFamily: hand, fontSize: 50, textAlign: "center" }}>se deja acelerar</div>
    </Paper>
    <Paper x={800} y={850} w={420} rot={4} at={s(1.3)} seed="f" pad={24}>
      <div style={{ fontFamily: marker, fontSize: 110, color: P.red, textAlign: "center", lineHeight: 1 }}>F 🖼️</div>
      <div style={{ fontFamily: hand, fontSize: 50, textAlign: "center" }}>no trae gráficos</div>
    </Paper>
  </Desk>
);

// ---------- 7. Clue 5: the surprise ----------
const Ojo: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🤯" x={540} y={600} size={360} seed="ojo" />
    <Stamp x={540} y={1000} at={s(0.4)} text="¡CAMBIA TU COMPRA!" color={P.red} size={76} rot={-6} />
  </Desk>
);
const Pelea: React.FC = () => (
  <Desk name="kraft">
    <Sticker x={290} y={560} seed="p1" rot={-6}>
      <Chip w={330} label="i5 H" />
    </Sticker>
    <Sticker x={800} y={620} seed="p2" rot={8} at={s(0.6)}>
      <Chip w={280} label="i7 U" />
    </Sticker>
    <Emoji e="👑" x={290} y={300} at={s(1.6)} size={150} seed="p3" />
    <Hand x={545} y={620} at={s(0.3)} size={110} color={P.red}>
      vs
    </Hand>
    <Strip x={540} y={1050} at={s(1.4)} size={64} rot={-2} bg={P.yellow}>
      el i5 H puede ganar
    </Strip>
  </Desk>
);
const Barras: React.FC = () => {
  const f = useCurrentFrame();
  const g = (target: number, at: number) => interpolate(Math.floor((f * 12) / 30) * 2.5, [at, at + 20], [0, target], clamp);
  const bar = (label: string, score: number, color: string, y: number, at: number) => (
    <div style={{ position: "absolute", left: 90, top: y }}>
      <div style={{ fontFamily: marker, fontSize: 58, color: P.ink }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 8 }}>
        <div style={{ width: (g(score, at) / 14000) * 720, height: 90, background: color, border: `5px solid ${P.ink}` }} />
        <div style={{ fontFamily: marker, fontSize: 56 }}>{Math.round(g(score, at)).toLocaleString("es-CO")}</div>
      </div>
    </div>
  );
  return (
    <Desk name="cuadricula">
      <Hand x={500} y={270} size={64} font="hand">
        prueba de varios núcleos
      </Hand>
      <Hand x={500} y={340} size={46} font="hand" color="#555">
        (Cinebench R23)
      </Hand>
      {bar("i5-12500H", 13325, "#E07A2B", 420, 4)}
      {bar("i7-1255U", 7970, P.green, 680, 10)}
      <Stamp x={800} y={1010} at={s(2.6)} text="+67 %" color={P.red} size={110} rot={-8} />
      <Note x={330} y={1060} at={s(3.4)} rot={-3} size={42} w={480}>
        promedios de Notebookcheck
      </Note>
    </Desk>
  );
};

// ---------- 8. Gift: checklist for the store ----------
const Sobre: React.FC = () => {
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
      <Emoji e="🧾" x={540} y={560 - open * 160} at={s(0.4)} size={200} seed="so" />
      <Hand x={540} y={1160} at={s(0.2)} size={100}>
        tu regalo
      </Hand>
    </Desk>
  );
};
const CHECK = [
  "Generación: los primeros números. Entre más reciente, mejor.",
  "Gama: i5 alcanza para casi todo; i7 si editas video o juegas pesado.",
  "Letra: U = batería y poco peso · H = potencia.",
  "No compares solo i5 contra i7: mira el nombre completo.",
  "Busca «modelo + benchmark» antes de pagar.",
];
const Checklist: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk name="kraft">
      <Paper x={540} y={210} w={980} h={1130} rot={-1} seed="chk" pad={40}>
        <div style={{ fontFamily: marker, fontSize: 68, color: T.wine, textAlign: "center" }}>Antes de pagar, mira:</div>
        {CHECK.map((c, i) => (
          <div key={i} style={{ display: "flex", gap: 20, alignItems: "flex-start", marginTop: 24, opacity: f >= 4 + i * 6 ? 1 : 0 }}>
            <div style={{ width: 56, height: 56, border: `5px solid ${P.ink}`, flexShrink: 0, position: "relative", marginTop: 6 }}>
              {f >= 10 + i * 6 ? <div style={{ position: "absolute", left: 6, top: -16, fontFamily: marker, fontSize: 64, color: P.green }}>✓</div> : null}
            </div>
            <div style={{ fontFamily: hand, fontSize: 54, lineHeight: 1.05, color: P.ink }}>{c}</div>
          </div>
        ))}
        <div style={{ marginTop: 30, fontFamily: hand, fontSize: 42, color: "#666", lineHeight: 1.05 }}>Ojo: desde 2023 Intel los llama Core Ultra 5, 7 y 9; las letras significan lo mismo.</div>
      </Paper>
    </Desk>
  );
};

// ---------- 9. Sale ----------
const AhorraMaquina: React.FC = () => (
  <Desk name="menta">
    <Sticker x={540} y={560} seed="am2" rot={-3}>
      <Laptop w={520} screen="#9AA3AB">
        <div style={{ fontSize: 150 }}>🐌</div>
      </Laptop>
    </Sticker>
    <Strip x={540} y={1000} at={s(0.5)} size={66} rot={-2}>
      un buen programa ahorra máquina
    </Strip>
  </Desk>
);
const CorreBien: React.FC = () => (
  <WineDesk>
    <Sticker x={540} y={560} seed="cb" rot={2}>
      <Laptop w={520} screen="#2E9B57">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <TanoMark size={110} />
          <div style={{ fontFamily: hand, fontSize: 50, color: "#FFFFFF" }}>corre bien ✓</div>
        </div>
      </Laptop>
    </Sticker>
    <Hand x={540} y={900} at={s(0.6)} size={120} color="#FFFFFF">
      TanoSoft
    </Hand>
    <Strip x={540} y={1070} at={s(0.9)} size={70} bg={T.beige} color={T.wine}>
      software a tu medida
    </Strip>
  </WineDesk>
);

// ---------- 10. Next video + follow ----------
const Botella: React.FC = () => {
  const st = useStop();
  return (
    <Desk name="azul">
      <Note x={540} y={230} rot={-3} size={60} w={600}>
        en el próximo video
      </Note>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M430 1240 V760 Q430 690 500 650 V520 H580 V650 Q650 690 650 760 V1240 Z" fill="rgba(255,255,255,0.85)" stroke={P.ink} strokeWidth={8} />
        {Array.from({ length: 18 }, (_, i) => (
          <circle key={i} cx={460 + (i % 6) * 32} cy={1200 - Math.floor(i / 6) * 40 - ((st * 2 + i * 7) % 30)} r={13} fill={P.red} />
        ))}
        <circle cx={540} cy={560 - ((st * 6) % 60)} r={13} fill={P.red} />
      </svg>
      <Strip x={540} y={1330} at={s(0.5)} size={70} rot={-2} bg={P.yellow}>
        el cuello de botella
      </Strip>
      <Hand x={820} y={580} at={s(1.6)} size={64} font="hand" color="#FFFFFF" rot={6}>
        ¿por qué va lento?
      </Hand>
    </Desk>
  );
};
const FinalSigue: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WineDesk>
      <Paper x={540} y={380} w={800} h={640} rot={-2} seed="fs" pad={40}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, justifyContent: "center" }}>
          <TanoMark size={140} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: marker, fontSize: 76, color: P.ink, lineHeight: 1 }}>TanoSoft</div>
            <div style={{ fontFamily: hand, fontSize: 48, color: T.wine }}>Software a tu medida</div>
          </div>
        </div>
        <div style={{ fontFamily: hand, fontSize: 60, textAlign: "center", marginTop: 40, lineHeight: 1.05 }}>aprende a escoger tu computador</div>
        <div style={{ marginTop: 40, background: f > s(1.4) ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 66, textAlign: "center", padding: "16px 0" }}>{f > s(1.4) ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Emoji e="👆" x={720} y={1110} at={s(0.8)} size={160} seed="fs2" />
    </WineDesk>
  );
};

export const TanoProcesador = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-procesador",
  rate: 1.2,
  listOf: 5,
  giftStep: 7,
  music: "music/playful.wav",
  cycle: ["page", "drop", "tear", "slide", "page", "drop", "flip", "tear"],
  Num: PaperNumber,
  Badge: NoteBadge,
  brand: { Bug: TanoBugPapel, highlight: P.yellow, captionBox: "rgba(30,26,22,0.85)", base: P.kraft },
  steps: [
    { name: "Gancho", shots: [{ C: Tienda, w: 1.4 }, { C: ChipName, w: 2.6 }, { C: I5vsI7, w: 1.7 }, { C: CincoPistas, w: 3.6 }] },
    { name: "1 Gama", n: 1, shots: [{ C: GamaTag, w: 4.2 }, { C: Carros, w: 4.8 }, { C: Potencia, w: 2.1 }] },
    { name: "2 Generación", n: 2, shots: [{ C: GenTag, w: 2.8 }, { C: Doce, w: 4.7 }, { C: AnioModelo, w: 2.3 }] },
    { name: "3 Modelo", n: 3, shots: [{ C: ModTag, w: 2.6 }, { C: Escalera, w: 5.0 }] },
    { name: "Seguir", shots: [{ C: AhorraPlata, w: 4.1 }] },
    { name: "4 Letra", n: 4, shots: [{ C: LetraTag, w: 1.8 }, { C: UvsH, w: 4.0 }, { C: Escritorio, w: 5.3 }] },
    { name: "5 Sorpresa", n: 5, shots: [{ C: Ojo, w: 1.6 }, { C: Pelea, w: 3.0 }, { C: Barras, w: 7.1 }] },
    { name: "Regalo", hold: 100, shots: [{ C: Sobre, w: 1.4 }, { C: Checklist, w: 7.5 }] },
    { name: "Venta", shots: [{ C: AhorraMaquina, w: 2.8 }, { C: CorreBien, w: 5.5 }] },
    { name: "Próximo video", shots: [{ C: Botella, w: 5.6 }, { C: FinalSigue, w: 4.6 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniProcesador: React.FC = () => (
  <Desk name="noche">
    <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ background: "#FFFFFF", fontFamily: hand, fontWeight: 700, fontSize: 150, color: P.ink, padding: "0 46px 6px", lineHeight: 1.1, rotate: "-3deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>¿i5 o i7?</div>
      <div style={{ background: P.yellow, fontFamily: marker, fontSize: 96, color: P.ink, padding: "0 36px 14px", rotate: "2deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>lee la letra</div>
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, top: 760, background: "#FFFFFF", padding: "26px 20px", rotate: "-2deg", filter: "drop-shadow(10px 16px 10px rgba(0,0,0,0.4))", textAlign: "center" }}>
      <div style={{ fontFamily: hand, fontSize: 52, color: "#666", lineHeight: 1 }}>Intel Core</div>
      <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 210, lineHeight: 1.0 }}>
        <span style={{ color: C_GAMA }}>i7</span>-<span style={{ color: C_GEN }}>12</span>
        <span style={{ color: C_MOD }}>700</span>
        <span style={{ color: C_LET, position: "relative" }}>
          H
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", left: "-30%", top: "-10%", width: "160%", height: "120%", overflow: "visible" }}>
            <ellipse cx={50} cy={52} rx={48} ry={46} fill="none" stroke={P.red} strokeWidth={6} vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
      </div>
      <Tape x={470} y={-18} rot={-4} w={220} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1150, display: "flex", justifyContent: "center", gap: 60 }}>
      <div style={{ background: "#EAF7EE", fontFamily: marker, fontSize: 70, padding: "10px 30px", rotate: "-5deg" }}>U 🔋</div>
      <div style={{ background: "#FFF3E6", fontFamily: marker, fontSize: 70, padding: "10px 30px", rotate: "4deg" }}>H ⚡</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1600, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={92} />
      <div style={{ background: "#FFFFFF", padding: "6px 22px 10px", rotate: "-2deg", lineHeight: 1 }}>
        <div style={{ fontFamily: marker, fontSize: 50, color: T.wine }}>TanoSoft</div>
        <div style={{ fontFamily: hand, fontSize: 38, color: P.ink }}>Software a tu medida</div>
      </div>
    </div>
  </Desk>
);
