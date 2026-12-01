// TanoSoft · "Tipos de memoria RAM" — STYLE C (tipografía en movimiento), 2026-12-01.
// Five things; the surprise is the THIRD (two 8 GB sticks in dual channel usually beat one 16 GB).
// Gift: a one-image comparison of how much RAM you need. Next: Intel or Ryzen (asked by the user).
// The running device is a flat RAM stick drawn to scale, with its notch: it shows the shape,
// why generations don't mix, and the dual-channel pair.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import voice from "../../voiceover-tanosoft-ram.json";
import { sans } from "../../fonts";
import { code, CounterNumber, Flat, FlatBadge, heavy, Icon, K, Label, Slam, Split, Stretch } from "../../estilos/tipo";
import { TanoMark } from "../gitgithub";
import { makeSerieVideo } from "./SerieTemplate";

const s = (sec: number) => Math.round(sec * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PCB = "#1E8F4E";
const GOLD = "#E3B341";

// ---------- Pieces ----------
// A flat RAM stick. `notch` is where the key gap sits along the gold edge (0–1).
const Stick: React.FC<{ w: number; notch?: number; label?: string; chips?: number; pcb?: string }> = ({ w, notch = 0.5, label, chips = 8, pcb = PCB }) => {
  const h = w * 0.24;
  const pins = Math.round(w / 16);
  const nx = w * notch;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible", display: "block" }}>
      <path d={`M0 0 H${w} V${h} H${nx + 10} V${h - 22} H${nx - 10} V${h} H0 Z`} fill={pcb} />
      {Array.from({ length: chips }, (_, i) => {
        const cw = (w - 40) / chips - 12;
        return <rect key={i} x={20 + i * (cw + 12) + 6} y={h * 0.16} width={cw} height={h * 0.5} rx={4} fill="#1B1D22" />;
      })}
      {Array.from({ length: pins }, (_, i) => {
        const x = 8 + i * ((w - 16) / pins);
        return Math.abs(x + 4 - nx) < 14 ? null : <rect key={i} x={x} y={h - 20} width={8} height={18} fill={GOLD} />;
      })}
      {label ? <rect x={w / 2 - h * 0.62} y={h * 0.27} width={h * 1.24} height={h * 0.46} rx={8} fill={K.black} /> : null}
      {label ? (
        <text x={w / 2} y={h * 0.5} textAnchor="middle" dominantBaseline="middle" fontFamily={heavy} fontSize={h * 0.32} fill={K.white}>
          {label}
        </text>
      ) : null}
    </svg>
  );
};

// Line drawings that the kit does not have (same stroke style as Icon).
const LINE: Record<string, React.ReactNode> = {
  laptop: (
    <>
      <rect x={22} y={26} width={84} height={56} rx={4} />
      <path d="M8 96 H120 L112 104 H16 Z" />
    </>
  ),
  tower: (
    <>
      <rect x={40} y={10} width={48} height={108} rx={6} />
      <path d="M52 28 H76 M52 40 H76" />
      <circle cx={64} cy={94} r={8} />
    </>
  ),
  sheet: (
    <>
      <rect x={14} y={14} width={100} height={100} rx={4} />
      <path d="M14 40 H114 M14 66 H114 M14 92 H114 M46 14 V114 M80 14 V114" />
    </>
  ),
};
const Line: React.FC<{ name: keyof typeof LINE; x?: number; y: number; size?: number; color?: string; at?: number; width?: number }> = ({ name, x = 540, y, size = 300, color = K.white, at = 0, width = 8 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 6], [0.4, 1], clamp);
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p), overflow: "visible" }}>
      <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
        {LINE[name]}
      </g>
    </svg>
  );
};

const Pop: React.FC<{ x: number; y: number; at?: number; from?: "left" | "right" | "down"; children: React.ReactNode }> = ({ x, y, at = 0, from = "down", children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 7], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const dx = from === "left" ? -900 : from === "right" ? 900 : 0;
  const dy = from === "down" ? 600 : 0;
  return <div style={{ position: "absolute", left: x, top: y, translate: `calc(-50% + ${(1 - p) * dx}px) calc(-50% + ${(1 - p) * dy}px)` }}>{children}</div>;
};

// ---------- 1. Hook ----------
const NoIgual: React.FC = () => (
  <Flat bg={K.blue}>
    <Pop x={540} y={540} from="left">
      <Stick w={820} />
    </Pop>
    <Slam y={850} size={150} color={K.white} at={4}>
      no toda la RAM
    </Slam>
    <Slam y={1030} size={170} color={K.yellow} at={s(1.0)} from="stretch">
      es igual
    </Slam>
  </Flat>
);
const NoEntra: React.FC = () => {
  const f = useCurrentFrame();
  const down = interpolate(f, [4, 14], [-320, 0], clamp);
  const bump = f > 14 && f < 30 ? Math.sin(f * 2.4) * 12 : 0;
  return (
    <Flat bg={K.red}>
      <div style={{ position: "absolute", left: 540 + bump, top: 520 + down, translate: "-50% -50%" }}>
        <Stick w={760} notch={0.56} />
      </div>
      {/* the slot, with its key in another place */}
      <svg width={1080} height={200} style={{ position: "absolute", left: 0, top: 640 }}>
        <rect x={130} y={20} width={820} height={70} rx={8} fill={K.black} />
        <rect x={160} y={30} width={760} height={24} fill="#3A3D44" />
        <rect x={160 + 760 * 0.42 - 9} y={22} width={18} height={34} fill={K.yellow} />
      </svg>
      <Icon name="cross" x={880} y={420} size={160} color={K.white} at={16} width={14} />
      <Slam y={1000} size={150} color={K.white} at={s(0.7)}>
        ni siquiera
      </Slam>
      <Slam y={1160} size={190} color={K.black} at={s(1.0)}>
        entra
      </Slam>
    </Flat>
  );
};
const CincoCosas: React.FC = () => (
  <Flat bg={K.yellow}>
    <Slam y={580} size={480} color={K.black}>
      5
    </Slam>
    <Slam y={900} size={150} color={K.black} at={4} from="right">
      cosas
    </Slam>
    <Label y={1080} size={54} color={K.black} at={s(0.9)}>
      la tercera cambia cómo compras
    </Label>
  </Flat>
);
const TablaFinal: React.FC = () => (
  <Flat bg={K.wine}>
    <Icon name="gift" y={520} size={300} color={K.yellow} bob />
    <Slam y={850} size={110} color={K.white} at={4}>
      ¿cuánta necesitas?
    </Slam>
    <Label y={1010} size={62} color={K.yellow} at={s(1.0)}>
      la tabla, al final
    </Label>
  </Flat>
);

// ---------- 2. One: the shape ----------
const Formas: React.FC = () => (
  <Flat bg={K.black}>
    <Label y={340} size={56} color="#8A8F98">
      a escala
    </Label>
    <Pop x={540} y={540} from="left">
      <Stick w={880} chips={8} />
    </Pop>
    <Slam y={730} size={150} color={K.white} at={6}>
      DIMM
    </Slam>
    <Pop x={540} y={970} at={s(1.6)} from="right">
      <Stick w={450} chips={4} />
    </Pop>
    <Slam y={1160} size={130} color={K.yellow} at={s(1.9)}>
      SO-DIMM
    </Slam>
  </Flat>
);
const DondeVa: React.FC = () => (
  <Split colors={[K.sky, K.orange]} vertical>
    {[
      <React.Fragment key="a">
        <Line name="tower" x={270} y={600} size={340} color={K.black} at={3} />
        <Slam x={270} y={900} size={110} color={K.black} at={5}>
          DIMM
        </Slam>
        <Label x={270} y={1030} size={52} color={K.black} at={8}>
          escritorio
        </Label>
      </React.Fragment>,
      <React.Fragment key="b">
        <Line name="laptop" x={270} y={600} size={360} color={K.black} at={s(1.2)} />
        <Slam x={270} y={900} size={96} color={K.black} at={s(1.4)}>
          SO-DIMM
        </Slam>
        <Label x={270} y={1030} size={52} color={K.black} at={s(1.6)}>
          portátil
        </Label>
      </React.Fragment>,
    ]}
  </Split>
);

// ---------- 3. Two: the generation ----------
const GENS = [
  { g: "DDR3", v: "1,5 V", c: "#8A8F98" },
  { g: "DDR4", v: "1,2 V", c: K.sky },
  { g: "DDR5", v: "1,1 V", c: K.lime },
];
const Generaciones: React.FC = () => (
  <Flat bg={K.purple}>
    <Label y={380} size={56} color={K.white}>
      la generación
    </Label>
    {GENS.map((g, i) => (
      <React.Fragment key={g.g}>
        <Slam x={360} y={560 + i * 220} size={190} color={g.c} at={4 + i * 9} from="left">
          {g.g}
        </Slam>
        <Slam x={800} y={575 + i * 220} size={90} color={K.white} at={8 + i * 9} from="right">
          {g.v}
        </Slam>
      </React.Fragment>
    ))}
    <Label x={800} y={1230} size={40} color="rgba(255,255,255,0.7)" at={s(1.6)}>
      voltaje
    </Label>
  </Flat>
);
const MasRapida: React.FC = () => (
  <Split colors={[K.green, K.black]}>
    {[
      <React.Fragment key="a">
        <Icon name="arrow" x={540} y={330} size={240} color={K.white} />
        <Slam x={540} y={620} size={140} color={K.white} at={4}>
          más rápida
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Slam x={540} y={170} size={130} color={K.lime} at={s(1.0)}>
          menos energía
        </Slam>
        <Label x={540} y={330} size={50} color="#8A8F98" at={s(1.3)}>
          en cada generación
        </Label>
      </React.Fragment>,
    ]}
  </Split>
);
const Muesca: React.FC = () => {
  const f = useCurrentFrame();
  const down = interpolate(f, [s(1.2), s(1.7)], [-130, 0], clamp);
  const bump = f > s(1.7) && f < s(2.3) ? Math.sin(f * 2.4) * 10 : 0;
  const stuck = f > s(1.8);
  return (
    <Flat bg={K.black}>
      <Slam y={330} size={130} color={K.white}>
        la muesca
      </Slam>
      <div style={{ position: "absolute", left: 540 + bump, top: 640 + down, translate: "-50% -50%" }}>
        <Stick w={820} notch={0.56} label="DDR4" />
      </div>
      <svg width={1080} height={300} style={{ position: "absolute", left: 0, top: 740 }}>
        <rect x={110} y={10} width={860} height={80} rx={8} fill="#2A2D33" stroke={stuck ? K.red : "#555"} strokeWidth={6} />
        <rect x={130} y={22} width={820} height={26} fill="#4A4E57" />
        <rect x={130 + 820 * 0.42 - 9} y={12} width={18} height={38} fill={K.yellow} />
        <text x={540} y={160} textAnchor="middle" fontFamily={sans} fontWeight={700} fontSize={50} fill="#8A8F98">
          ranura DDR5
        </text>
      </svg>
      {/* dashed guides: where each notch is */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: f > s(0.6) ? 1 : 0 }}>
        <line x1={130 + 820 * 0.42} y1={600} x2={130 + 820 * 0.42} y2={760} stroke={K.yellow} strokeWidth={5} strokeDasharray="12 10" />
        <line x1={130 + 820 * 0.56} y1={600} x2={130 + 820 * 0.56} y2={760} stroke={K.white} strokeWidth={5} strokeDasharray="12 10" />
      </svg>
      <Slam y={1180} size={170} color={K.red} at={s(2.0)}>
        no entra
      </Slam>
    </Flat>
  );
};

// ---------- 4. Three: dual channel (surprise) ----------
const CambiaCompra: React.FC = () => (
  <Flat bg={K.red}>
    <Slam y={560} size={150} color={K.white} from="stretch">
      cambia
    </Slam>
    <Slam y={740} size={150} color={K.black} at={4}>
      tu compra
    </Slam>
  </Flat>
);
const DosVsUno: React.FC = () => {
  const f = useCurrentFrame();
  const win = f > s(2.0);
  return (
    <Split colors={[K.blue, "#2A2D33"]} vertical>
      {[
        <React.Fragment key="a">
          <Slam x={270} y={500} size={120} color={K.white}>
            2 × 8
          </Slam>
          <Pop x={270} y={700} at={4}>
            <Stick w={440} chips={4} />
          </Pop>
          <Pop x={270} y={860} at={8}>
            <Stick w={440} chips={4} />
          </Pop>
          {win ? <Icon name="check" x={270} y={1060} size={200} color={K.lime} width={14} /> : null}
          <Label x={270} y={1230} size={50} color={K.white} at={s(2.2)}>
            suele rendir más
          </Label>
        </React.Fragment>,
        <React.Fragment key="b">
          <Slam x={270} y={500} size={120} color={K.white} at={s(0.8)}>
            1 × 16
          </Slam>
          <Pop x={270} y={780} at={s(1.0)}>
            <Stick w={440} chips={4} />
          </Pop>
        </React.Fragment>,
      ]}
    </Split>
  );
};
const Carretera: React.FC = () => {
  const f = useCurrentFrame();
  const cars = (y: number, n: number, color: string, speed: number) =>
    Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: ((f * speed + i * 230) % 1300) - 160, top: y, width: 130, height: 56, borderRadius: 12, background: color }} />);
  return (
    <Flat bg="#24262C">
      <Slam y={310} size={120} color={K.yellow}>
        doble canal
      </Slam>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, height: 240, background: "#3A3D44" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 536, height: 8, background: `repeating-linear-gradient(90deg, ${K.white} 0 60px, transparent 60px 110px)` }} />
      {cars(450, 6, K.lime, 22)}
      {cars(574, 6, K.sky, 22)}
      <Label y={790} size={60} color={K.white} at={s(1.2)}>
        un solo canal
      </Label>
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, height: 120, background: "#3A3D44" }} />
      {cars(892, 6, K.orange, 11)}
      <Label y={1110} size={52} color="#8A8F98" at={s(1.8)}>
        más carriles para los datos
      </Label>
    </Flat>
  );
};

// ---------- 5. Follow ----------
const SalvoSigue: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(2.4);
  return (
    <Flat bg={K.lime}>
      <Slam y={420} size={130} color={K.black} from="left">
        ¿te salvó
      </Slam>
      <Slam y={560} size={110} color={K.black} at={4} from="right">
        de una mala compra?
      </Slam>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 28, background: on ? K.black : K.white, padding: "30px 60px", scale: f > s(2.2) && f < s(2.4) ? "0.92" : "1" }}>
        <TanoMark size={110} />
        <div style={{ fontFamily: heavy, fontSize: 110, color: on ? K.yellow : K.black, textTransform: "uppercase" }}>{on ? "siguiendo" : "seguir"}</div>
      </div>
      <Icon name="hand" x={760} y={1060} size={200} color={K.black} at={s(1.6)} />
    </Flat>
  );
};

// ---------- 6. Four: soldered ----------
const Delgado: React.FC = () => (
  <Flat bg={K.sky}>
    <Line name="laptop" y={560} size={520} color={K.black} width={6} />
    <Slam y={920} size={140} color={K.black} at={4}>
      portátil
    </Slam>
    <Slam y={1070} size={140} color={K.white} at={8} outline={K.black}>
      delgado
    </Slam>
  </Flat>
);
const Soldada: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.5 + 0.5 * Math.sin(f / 3);
  return (
    <Flat bg={K.black}>
      <div style={{ position: "absolute", left: 120, top: 330, width: 840, height: 460, background: PCB, borderRadius: 18 }}>
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 50 + (i % 4) * 195, top: 60 + Math.floor(i / 4) * 200, width: 150, height: 130, background: "#1B1D22", borderRadius: 6 }}>
            {Array.from({ length: 6 }, (_, k) => (
              <div key={k} style={{ position: "absolute", left: -12 + (k % 2) * 162, top: 14 + Math.floor(k / 2) * 40, width: 12, height: 12, borderRadius: 6, background: `rgba(255,138,31,${0.4 + 0.6 * glow})` }} />
            ))}
          </div>
        ))}
      </div>
      <Slam y={930} size={190} color={K.yellow} at={6}>
        soldada
      </Slam>
      <Label y={1100} size={62} color={K.white} at={s(1.2)}>
        no se puede ampliar
      </Label>
    </Flat>
  );
};
const MiraAntes: React.FC = () => (
  <Flat bg={K.yellow}>
    <Icon name="cart" y={520} size={320} color={K.black} />
    <Slam y={840} size={140} color={K.black} at={4}>
      mira cuánta trae
    </Slam>
    <Label y={1000} size={64} color={K.black} at={s(0.9)}>
      antes de pagar
    </Label>
  </Flat>
);

// ---------- 7. Five: speed ----------
const Numeros: React.FC = () => (
  <Flat bg={K.orange}>
    <Label y={360} size={60} color={K.black}>
      la velocidad
    </Label>
    <Slam y={600} size={280} color={K.white} at={4} outline={K.black}>
      3200
    </Slam>
    <Slam y={900} size={280} color={K.black} at={s(1.3)}>
      5600
    </Slam>
    <Label y={1110} size={60} color={K.black} at={s(1.8)}>
      se mide en MT/s
    </Label>
  </Flat>
);
const Limite: React.FC = () => {
  const f = useCurrentFrame();
  const ram = interpolate(f, [4, 24], [0, 5600], clamp);
  const drop = f > s(2.0);
  const shown = drop ? interpolate(f, [s(2.0), s(2.5)], [5600, 4800], clamp) : ram;
  const bar = (label: string, v: number, y: number, color: string) => (
    <div style={{ position: "absolute", left: 100, top: y, width: 880 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: heavy, fontSize: 64, color: K.white, textTransform: "uppercase" }}>
        <span>{label}</span>
        <span>{Math.round(v)}</span>
      </div>
      <div style={{ height: 70, background: "rgba(255,255,255,0.15)", marginTop: 8 }}>
        <div style={{ width: `${(v / 5600) * 100}%`, height: "100%", background: color }} />
      </div>
    </div>
  );
  return (
    <Flat bg={K.black}>
      {bar("tu memoria", shown, 500, drop ? K.yellow : K.lime)}
      {f > s(1.0) ? bar("máximo del equipo", interpolate(f, [s(1.0), s(1.6)], [0, 4800], clamp), 760, K.red) : null}
      <Slam y={1080} size={120} color={K.yellow} at={s(2.4)}>
        trabaja a 4800
      </Slam>
      <Label y={1210} size={42} color="#8A8F98" at={s(2.6)}>
        (números de ejemplo)
      </Label>
    </Flat>
  );
};
const Baja: React.FC = () => (
  <Flat bg={K.blue}>
    <Stretch y={620} size={260} color={K.white}>
      baja
    </Stretch>
    <Label y={860} size={64} color={K.yellow} at={s(0.5)}>
      a la velocidad que
    </Label>
    <Label y={950} size={64} color={K.yellow} at={s(0.7)}>
      tu equipo permite
    </Label>
  </Flat>
);

// ---------- 8. Gift: how much RAM ----------
const TuRegalo: React.FC = () => (
  <Flat bg={K.yellow}>
    <Icon name="gift" y={560} size={360} color={K.black} />
    <Slam y={930} size={170} color={K.black} at={4}>
      tu regalo
    </Slam>
  </Flat>
);
const ROWS = [
  { gb: "8", t: "estudiar, navegar,", t2: "correo y redes", c: K.sky },
  { gb: "16", t: "jugar y trabajar", t2: "con varios programas", c: K.lime },
  { gb: "32", t: "editar video y", t2: "trabajos pesados", c: K.orange },
];
const Tabla: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg="#1D1F27">
      <Slam y={330} size={110} color={K.white}>
        ¿cuánta RAM?
      </Slam>
      {ROWS.map((r, i) => (
        <div key={r.gb} style={{ position: "absolute", left: 70, right: 70, top: 440 + i * 270, height: 240, display: "flex", alignItems: "center", gap: 36, borderTop: `6px solid ${r.c}`, opacity: f >= 6 + i * 8 ? 1 : 0 }}>
          <div style={{ width: 330, display: "flex", alignItems: "baseline", fontFamily: heavy, color: r.c, lineHeight: 1 }}>
            <span style={{ fontSize: 190 }}>{r.gb}</span>
            <span style={{ fontSize: 80, marginLeft: 12 }}>GB</span>
          </div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 52, color: K.white, lineHeight: 1.15 }}>
            {r.t}
            <br />
            {r.t2}
          </div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 70, top: 1270, fontFamily: code, fontWeight: 500, fontSize: 30, color: "#8A8F98", opacity: f > s(1.5) ? 1 : 0 }}>orientación general (Corsair, Micro Center)</div>
    </Flat>
  );
};

// ---------- 9. Sale ----------
const HojasCalculo: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(10, 1 + Math.floor(f / 3));
  return (
    <Flat bg={K.green}>
      {Array.from({ length: n }, (_, i) => (
        <Line key={i} name="sheet" x={200 + (i % 5) * 170} y={460 + Math.floor(i / 5) * 210 + (i % 2) * 20} size={190} color={K.white} width={6} />
      ))}
      <Slam y={1000} size={130} color={K.white} at={s(0.9)}>
        diez hojas
      </Slam>
      <Slam y={1140} size={110} color={K.black} at={s(1.2)}>
        abiertas al tiempo
      </Slam>
    </Flat>
  );
};
const UnPrograma: React.FC = () => (
  <Flat bg={K.wine}>
    <div style={{ position: "absolute", left: 540, top: 440, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 30 }}>
      <TanoMark size={180} />
      <div style={{ fontFamily: heavy, fontSize: 150, color: K.white, textTransform: "uppercase" }}>TanoSoft</div>
    </div>
    <Slam y={720} size={110} color={K.white} at={s(0.5)} from="stretch">
      todo en un programa
    </Slam>
    <Slam y={950} size={160} color={K.yellow} at={s(1.4)}>
      a tu medida
    </Slam>
  </Flat>
);

// ---------- 10. Next video + follow ----------
const IntelRyzen: React.FC = () => (
  <Split colors={[K.blue, K.orange]} vertical>
    {[
      <React.Fragment key="a">
        <Label x={270} y={360} size={50} color={K.white}>
          próximo video
        </Label>
        <Icon name="chip" x={270} y={680} size={300} color={K.white} at={4} />
        <Slam x={270} y={980} size={150} color={K.white} at={6}>
          Intel
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Icon name="chip" x={270} y={680} size={300} color={K.black} at={s(1.0)} />
        <Slam x={270} y={980} size={150} color={K.black} at={s(1.2)}>
          Ryzen
        </Slam>
        <Label x={270} y={1170} size={50} color={K.black} at={s(2.0)}>
          ¿cuál te conviene?
        </Label>
      </React.Fragment>,
    ]}
  </Split>
);
const Versus: React.FC = () => {
  const f = useCurrentFrame();
  return f < 4 ? null : (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Slam y={680} size={200} color={K.yellow} at={s(1.5)} outline={K.black}>
        VS
      </Slam>
    </AbsoluteFill>
  );
};
const IntelRyzenVs: React.FC = () => (
  <AbsoluteFill>
    <IntelRyzen />
    <Versus />
  </AbsoluteFill>
);
const FinalSigue: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(1.6);
  return (
    <Flat bg={K.wine}>
      <div style={{ position: "absolute", left: 540, top: 440, translate: "-50% -50%", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <TanoMark size={220} />
        <div style={{ fontFamily: heavy, fontSize: 160, color: K.white, textTransform: "uppercase", lineHeight: 1 }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 56, color: K.yellow, whiteSpace: "nowrap" }}>Software a tu medida</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", background: on ? K.black : K.white, padding: "26px 80px", fontFamily: heavy, fontSize: 110, color: on ? K.yellow : K.black, textTransform: "uppercase" }}>{on ? "siguiendo" : "seguir"}</div>
      <Icon name="hand" x={760} y={1170} size={200} color={K.white} at={s(0.8)} />
    </Flat>
  );
};

export const TanoRam = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-ram",
  rate: 1.2,
  listOf: 5,
  giftStep: 7,
  music: "music/playful.wav",
  cycle: ["cut", "zoom", "flash", "cut", "whip", "zoom", "cut", "flash"],
  Num: CounterNumber,
  Badge: FlatBadge,
  steps: [
    { name: "Gancho", shots: [{ C: NoIgual, w: 2.3 }, { C: NoEntra, w: 2.4 }, { C: CincoCosas, w: 2.6 }, { C: TablaFinal, w: 2.6 }] },
    { name: "1 Forma", n: 1, shots: [{ C: Formas, w: 4.2 }, { C: DondeVa, w: 3.4 }] },
    { name: "2 Generación", n: 2, shots: [{ C: Generaciones, w: 4.0 }, { C: MasRapida, w: 2.9 }, { C: Muesca, w: 4.6 }] },
    { name: "3 Doble canal", n: 3, shots: [{ C: CambiaCompra, w: 1.9 }, { C: DosVsUno, w: 3.7 }, { C: Carretera, w: 3.3 }] },
    { name: "Seguir", shots: [{ C: SalvoSigue, w: 1 }] },
    { name: "4 Soldada", n: 4, shots: [{ C: Delgado, w: 2.6 }, { C: Soldada, w: 3.0 }, { C: MiraAntes, w: 2.4 }] },
    { name: "5 Velocidad", n: 5, shots: [{ C: Numeros, w: 3.3 }, { C: Limite, w: 3.8 }, { C: Baja, w: 2.4 }] },
    { name: "Regalo", hold: 100, shots: [{ C: TuRegalo, w: 1.6 }, { C: Tabla, w: 9 }] },
    { name: "Venta", shots: [{ C: HojasCalculo, w: 2.9 }, { C: UnPrograma, w: 3.4 }] },
    { name: "Próximo video", shots: [{ C: IntelRyzenVs, w: 5.2 }, { C: FinalSigue, w: 4.2 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniRam: React.FC = () => (
  <AbsoluteFill style={{ background: K.black }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: heavy, textTransform: "uppercase", lineHeight: 0.95 }}>
      <div style={{ fontSize: 170, color: K.white }}>¿qué RAM</div>
      <div style={{ fontSize: 230, color: K.yellow }}>compro?</div>
    </div>
    <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", rotate: "-4deg" }}>
      <Stick w={820} notch={0.56} label="DDR4" pcb="#1E8F4E" />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontFamily: heavy, fontSize: 150, lineHeight: 1, color: K.red }}>≠</div>
    <div style={{ position: "absolute", left: 540, top: 1260, translate: "-50% -50%", rotate: "3deg" }}>
      <Stick w={820} notch={0.42} label="DDR5" pcb="#2F5BEA" />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1600, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div style={{ fontFamily: heavy, fontSize: 64, color: K.white, textTransform: "uppercase" }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: K.yellow }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
