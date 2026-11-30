// TanoSoft · "El cuello de botella en un computador" — STYLE C (tipografía en movimiento), 2026-11-29.
// Four causes; the surprise is the THIRD (the spinning hard disk slows even a new processor, the
// most common bottleneck in cheap laptops). Gift: a free tool already in Windows (Task Manager →
// Performance). Next: SSD or hard disk (chosen because the disk is the most common bottleneck);
// after that, RAM.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import voice from "../../voiceover-tanosoft-cuello.json";
import { sans } from "../../fonts";
import { code, CounterNumber, Flat, FlatBadge, heavy, Icon, K, Label, Slam, Split } from "../../estilos/tipo";
import { TanoMark } from "../gitgithub";
import { makeSerieVideo } from "./SerieTemplate";

const s = (sec: number) => Math.round(sec * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// A meter bar that fills to `to` %.
const Meter: React.FC<{ x: number; y: number; w: number; label: string; to: number; color: string; at?: number; dur?: number; textColor?: string }> = ({ x, y, w, label, to, color, at = 0, dur = 24, textColor = K.white }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, at + dur], [0, to], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: heavy, fontSize: 64, color: textColor, textTransform: "uppercase" }}>
        <span>{label}</span>
        <span>{Math.round(v)} %</span>
      </div>
      <div style={{ height: 70, background: "rgba(255,255,255,0.18)", marginTop: 8 }}>
        <div style={{ width: `${v}%`, height: "100%", background: v >= 99 ? K.red : color }} />
      </div>
    </div>
  );
};

// Vertical meter for the CPU / GPU comparison.
const VBar: React.FC<{ x: number; label: string; to: number; at?: number; color: string }> = ({ x, label, to, at = 0, color }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, at + 20], [0, to], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: x, top: 420, width: 220, height: 700, background: "rgba(255,255,255,0.12)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${v}%`, background: v >= 99 ? K.red : color }} />
      </div>
      <div style={{ position: "absolute", left: x, top: 1140, width: 220, textAlign: "center", fontFamily: heavy, fontSize: 70, color: K.white, textTransform: "uppercase" }}>{label}</div>
      <div style={{ position: "absolute", left: x, top: 340, width: 220, textAlign: "center", fontFamily: heavy, fontSize: 70, color: K.white }}>{Math.round(v)} %</div>
    </>
  );
};

// ---------- 1. Hook ----------
const VaLento: React.FC = () => (
  <Flat bg={K.blue}>
    <Icon name="chip" y={470} size={300} color={K.white} />
    <Slam y={790} size={130} color={K.white} at={4} from="left">
      buen procesador
    </Slam>
    <Slam y={990} size={180} color={K.yellow} at={s(1.9)} from="right">
      ¿y va lento?
    </Slam>
  </Flat>
);
const CuelloTitulo: React.FC = () => (
  <Flat bg={K.black}>
    <Icon name="bottle" y={480} size={330} color={K.lime} />
    <Slam y={830} size={170} color={K.white} at={3} from="stretch">
      cuello de
    </Slam>
    <Slam y={1020} size={190} color={K.lime} at={8}>
      botella
    </Slam>
  </Flat>
);
const CuatroComunes: React.FC = () => (
  <Flat bg={K.yellow}>
    <Slam y={600} size={480} color={K.black}>
      4
    </Slam>
    <Slam y={930} size={130} color={K.black} at={5} from="right">
      los más comunes
    </Slam>
  </Flat>
);
const EncuentraTuyo: React.FC = () => (
  <Flat bg={K.wine}>
    <Icon name="gift" y={520} size={300} color={K.yellow} bob />
    <Slam y={830} size={96} color={K.white} at={4}>
      cómo encontrar el tuyo
    </Slam>
    <Slam y={990} size={150} color={K.yellow} at={s(1.6)} from="stretch">
      gratis
    </Slam>
  </Flat>
);

// ---------- 2. Cause 1: the bottle ----------
const PiensaBotella: React.FC = () => (
  <Flat bg={K.sky}>
    <Label y={360} size={64} color={K.black}>
      piensa en una botella
    </Label>
    <Icon name="bottle" y={780} size={560} color={K.black} width={6} />
  </Flat>
);
const BotellaFlujo: React.FC = () => {
  const f = useCurrentFrame();
  const out = Math.floor(f / 7);
  return (
    <Flat bg={K.purple}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, translate: "0px 110px" }}>
        <path d="M480 330 H600 V470 Q600 520 680 560 Q790 620 790 760 V1180 Q790 1230 740 1230 H340 Q290 1230 290 1180 V760 Q290 620 400 560 Q480 520 480 470 Z" fill="none" stroke={K.white} strokeWidth={14} />
        {Array.from({ length: 40 }, (_, i) => {
          const col = i % 8;
          const row = Math.floor(i / 8);
          return <circle key={i} cx={350 + col * 55 + (row % 2) * 20} cy={1180 - row * 60} r={20} fill={K.sky} opacity={i < 40 - Math.min(out, 6) ? 1 : 0} />;
        })}
        {Array.from({ length: 3 }, (_, k) => {
          const t = ((f + k * 7) % 21) / 21;
          return <circle key={k} cx={540} cy={470 - t * 150} r={20} fill={K.yellow} opacity={1 - t * 0.6} />;
        })}
      </svg>
      <Slam x={500} y={240} size={80} color={K.yellow} at={s(1.0)}>
        sale tan rápido
      </Slam>
      <Slam x={500} y={322} size={80} color={K.yellow} at={s(1.2)}>
        como deja el cuello
      </Slam>
    </Flat>
  );
};
const PiezaLenta: React.FC = () => {
  const f = useCurrentFrame();
  const slow = f >= s(1.3);
  const parts: { n: Parameters<typeof Icon>[0]["name"]; t: string }[] = [
    { n: "chip", t: "procesador" },
    { n: "ram", t: "memoria" },
    { n: "hdd", t: "disco" },
    { n: "gamepad", t: "gráfica" },
  ];
  return (
    <Split colors={[K.green, K.blue, slow ? K.red : K.orange, K.purple]}>
      {parts.map((p, i) => (
        <React.Fragment key={p.t}>
          <Icon name={p.n} x={270} y={i < 2 ? 470 : 230} size={i === 2 && slow ? 260 : 220} color={K.white} at={i * 3} />
          <Label x={270} y={i < 2 ? 700 : 420} size={56} color={K.white} at={i * 3}>
            {i === 2 && slow ? "la más lenta" : p.t}
          </Label>
        </React.Fragment>
      ))}
    </Split>
  );
};

// ---------- 3. Cause 2: RAM ----------
const MemoriaRam: React.FC = () => (
  <Flat bg={K.green}>
    <Icon name="ram" y={520} size={420} color={K.white} />
    <Slam y={860} size={170} color={K.white} at={4}>
      memoria ram
    </Slam>
  </Flat>
);
const RamLlena: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg={K.black}>
      <Meter x={100} y={470} w={880} label="ram" to={100} color={K.green} at={2} dur={28} />
      {f > s(1.4) ? (
        <>
          <svg width={1080} height={400} style={{ position: "absolute", left: 0, top: 560 }}>
            <path d="M540 90 V250 M490 200 L540 250 L590 200" fill="none" stroke={K.yellow} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <Icon name="hdd" x={330} y={980} size={240} color={K.white} at={s(1.4)} />
          <Label x={480} y={950} size={60} color={K.white} at={s(1.5)} align="left">
            el disco hace
          </Label>
          <Label x={480} y={1030} size={60} color={K.yellow} at={s(1.6)} align="left">
            de memoria
          </Label>
        </>
      ) : null}
    </Flat>
  );
};
const MuchoMasLento: React.FC = () => {
  const f = useCurrentFrame();
  const lane = (y: number, speed: number, color: string) =>
    Array.from({ length: 4 }, (_, i) => <div key={i} style={{ position: "absolute", left: ((f * speed + i * 270) % 1300) - 150, top: y, width: 90, height: 90, borderRadius: 45, background: color }} />);
  return (
    <Split colors={[K.blue, K.orange]}>
      {[
        <React.Fragment key="a">
          <Slam x={540} y={240} size={130} color={K.white}>
            ram
          </Slam>
          {lane(520, 40, K.white)}
        </React.Fragment>,
        <React.Fragment key="b">
          <Slam x={540} y={110} size={110} color={K.black}>
            disco
          </Slam>
          {lane(240, 3, K.black)}
          <Label x={540} y={400} size={52} color={K.black} at={s(0.6)}>
            mucho más lento
          </Label>
        </React.Fragment>,
      ]}
    </Split>
  );
};
const Pestanas: React.FC = () => {
  const f = useCurrentFrame();
  const tabs = Math.min(14, 1 + Math.floor(f / 3));
  return (
    <Flat bg={K.pink}>
      <div style={{ position: "absolute", left: 80, right: 80, top: 360, height: 620, border: `12px solid ${K.black}`, background: K.white }}>
        <div style={{ display: "flex", borderBottom: `8px solid ${K.black}`, height: 80, overflow: "hidden" }}>
          {Array.from({ length: tabs }, (_, i) => (
            <div key={i} style={{ flex: 1, minWidth: 40, borderRight: `4px solid ${K.black}`, background: i % 2 ? "#F4C6D6" : "#FFE1EB" }} />
          ))}
        </div>
        {f > s(1.3) ? (
          <div style={{ position: "absolute", inset: "80px 0 0 0", background: "rgba(94,200,242,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 150, color: K.black, textTransform: "uppercase" }}>se congela</div>
        ) : null}
      </div>
      <Slam y={1140} size={100} color={K.black} at={4}>
        muchas pestañas
      </Slam>
    </Flat>
  );
};

// ---------- 4. Follow ----------
const GuardaSigue: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(2.9);
  return (
    <Flat bg={K.lime}>
      <Slam y={430} size={170} color={K.black} from="left">
        guárdalo
      </Slam>
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 28, background: on ? K.black : K.white, padding: "30px 60px", scale: f > s(2.7) && f < s(2.9) ? "0.92" : "1" }}>
        <TanoMark size={110} />
        <div style={{ fontFamily: heavy, fontSize: 110, color: on ? K.yellow : K.black, textTransform: "uppercase" }}>{on ? "siguiendo" : "seguir"}</div>
      </div>
      <Icon name="hand" x={760} y={1000} size={200} color={K.black} at={s(2.0)} />
    </Flat>
  );
};

// ---------- 5. Cause 3: the spinning disk (surprise) ----------
const ElMasComun: React.FC = () => (
  <Flat bg={K.red}>
    <Slam y={580} size={170} color={K.white} from="stretch">
      el más común
    </Slam>
    <Label y={800} size={70} color={K.black} at={s(1.0)}>
      en portátiles baratos
    </Label>
  </Flat>
);
const DiscoGira: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg={K.black}>
      <svg width={600} height={600} viewBox="0 0 128 128" style={{ position: "absolute", left: 240, top: 300 }}>
        <g fill="none" stroke={K.white} strokeWidth={4} strokeLinecap="round">
          <rect x={10} y={6} width={108} height={116} rx={10} />
          <g transform={`rotate(${f * 18} 60 56)`}>
            <circle cx={60} cy={56} r={38} />
            <path d="M60 18 V30 M60 82 V94" stroke={K.yellow} />
          </g>
          <circle cx={60} cy={56} r={6} />
          <path d="M106 112 L76 70" stroke={K.orange} strokeWidth={6} />
        </g>
      </svg>
      <Slam y={1000} size={130} color={K.white} at={4}>
        disco mecánico
      </Slam>
      <Label y={1160} size={64} color={K.yellow} at={s(1.6)}>
        el que gira
      </Label>
    </Flat>
  );
};
const TardaPrender: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [s(1.2), s(4)], [0, 0.35], clamp);
  return (
    <Split colors={[K.green, K.black]}>
      {[
        <React.Fragment key="a">
          <Icon name="chip" x={250} y={480} size={260} color={K.white} />
          <Slam x={660} y={490} size={100} color={K.white} at={3}>
            procesador
          </Slam>
          <Slam x={660} y={610} size={100} color={K.lime} at={6}>
            nuevo
          </Slam>
        </React.Fragment>,
        <React.Fragment key="b">
          <Label x={540} y={100} size={60} color={K.white} at={s(1.0)}>
            tarda en prender…
          </Label>
          <div style={{ position: "absolute", left: 140, right: 140, top: 200, height: 60, border: `6px solid ${K.white}` }}>
            <div style={{ width: `${p * 100}%`, height: "100%", background: K.orange }} />
          </div>
          <svg width={120} height={120} viewBox="0 0 50 50" style={{ position: "absolute", left: 480, top: 300, rotate: `${f * 12}deg` }}>
            <circle cx={25} cy={25} r={18} fill="none" stroke={K.white} strokeWidth={5} strokeDasharray="80 40" strokeLinecap="round" />
          </svg>
        </React.Fragment>,
      ]}
    </Split>
  );
};

// ---------- 6. Cause 4: games ----------
const EnJuegos: React.FC = () => (
  <Flat bg={K.purple}>
    <Icon name="gamepad" y={560} size={460} color={K.white} />
    <Slam y={940} size={170} color={K.yellow} at={4}>
      en juegos
    </Slam>
  </Flat>
);
const Desbalance: React.FC = () => (
  <Flat bg={K.black}>
    <VBar x={190} label="procesador" to={100} at={3} color={K.orange} />
    <VBar x={670} label="gráfica" to={40} at={s(1.0)} color={K.green} />
    <Label y={260} size={46} color="#8A8F98">
      ejemplo
    </Label>
  </Flat>
);
const ProcesadorFrena: React.FC = () => (
  <Flat bg={K.orange}>
    <Slam y={600} size={170} color={K.black} from="left">
      el procesador
    </Slam>
    <Slam y={820} size={260} color={K.white} at={5} outline={K.black}>
      frena
    </Slam>
  </Flat>
);
const Parejos: React.FC = () => (
  <Flat bg={K.green}>
    <VBar x={190} label="procesador" to={85} at={2} color={K.yellow} />
    <VBar x={670} label="gráfica" to={92} at={4} color={K.yellow} />
    <Slam x={460} y={250} size={110} color={K.white} at={s(0.8)}>
      parejos ✓
    </Slam>
  </Flat>
);

// ---------- 7. Gift: Task Manager ----------
const Teclas: React.FC = () => {
  const f = useCurrentFrame();
  const key = (t: string, at: number) => {
    const p = interpolate(f, [at, at + 5], [0, 1], clamp);
    return (
      <div style={{ minWidth: 220, height: 200, padding: "0 30px", boxSizing: "border-box", background: K.white, border: `10px solid ${K.black}`, borderBottomWidth: 28, borderRadius: 26, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 700, fontSize: 80, color: K.black, scale: String(0.5 + 0.5 * p), opacity: p }}>
        {t}
      </div>
    );
  };
  return (
    <Flat bg={K.yellow}>
      <Slam y={360} size={150} color={K.black}>
        tu regalo
      </Slam>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, fontFamily: heavy, fontSize: 80, color: K.black }}>
        {key("Ctrl", s(0.6))}+{key("Shift", s(0.9))}+{key("Esc", s(1.2))}
      </div>
    </Flat>
  );
};
const ROWS = [
  { n: "CPU", v: 23 },
  { n: "Memoria", v: 41 },
  { n: "Disco 0 (C:)", v: 100 },
  { n: "GPU 0", v: 12 },
];
const Rendimiento: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg="#1D1F27">
      <div style={{ position: "absolute", left: 70, right: 70, top: 230, background: K.white, border: `8px solid ${K.black}` }}>
        <div style={{ background: "#E8EAF0", padding: "18px 26px", fontFamily: sans, fontWeight: 700, fontSize: 40, color: K.black, borderBottom: "4px solid #CCC" }}>Administrador de tareas · Rendimiento</div>
        {ROWS.map((r, i) => {
          const v = interpolate(f, [4 + i * 4, 30 + i * 4], [0, r.v], clamp);
          const hot = r.v === 100;
          return (
            <div key={r.n} style={{ padding: "22px 26px", borderBottom: "3px solid #EEE", background: hot && f > s(2.2) ? "#FFE1DC" : K.white }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: sans, fontWeight: 700, fontSize: 46, color: K.black }}>
                <span>{r.n}</span>
                <span style={{ color: hot ? K.red : K.black }}>{Math.round(v)} %</span>
              </div>
              <div style={{ height: 22, background: "#EEE", marginTop: 10 }}>
                <div style={{ width: `${v}%`, height: "100%", background: hot ? K.red : K.blue }} />
              </div>
            </div>
          );
        })}
      </div>
      <Slam x={700} y={1060} size={120} color={K.yellow} at={s(2.4)} rot={-4}>
        ¡ahí está!
      </Slam>
      <div style={{ position: "absolute", left: 70, top: 1170, fontFamily: code, fontWeight: 800, fontSize: 34, color: K.white, whiteSpace: "nowrap", opacity: f > s(3.2) ? 1 : 0 }}>Ctrl+Shift+Esc → Rendimiento → busca el 100 %</div>
      <Label x={70} y={1270} size={38} color="#8A8F98" align="left" at={s(4)}>
        (los números son de ejemplo)
      </Label>
    </Flat>
  );
};

// ---------- 8. Sale ----------
const NegocioCuello: React.FC = () => (
  <Split colors={[K.wine, K.black]}>
    {[
      <React.Fragment key="a">
        <Slam y={330} size={120} color={K.white}>
          tu negocio también
        </Slam>
        <Icon name="bottle" x={540} y={640} size={260} color={K.yellow} at={6} />
      </React.Fragment>,
      <React.Fragment key="b">
        <Icon name="book" x={260} y={230} size={240} color={K.white} at={s(1.6)} />
        <Slam x={700} y={190} size={90} color={K.white} at={s(1.7)}>
          inventario
        </Slam>
        <Slam x={700} y={300} size={90} color={K.yellow} at={s(1.9)}>
          en cuaderno
        </Slam>
      </React.Fragment>,
    ]}
  </Split>
);
const PasoLento: React.FC = () => {
  const f = useCurrentFrame();
  const tape = interpolate(f, [s(2.0), s(3.0)], [0, 1], clamp);
  return (
    <Flat bg={K.black}>
      <div style={{ position: "absolute", left: 540, top: 420, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 30 }}>
        <TanoMark size={180} />
        <div style={{ fontFamily: heavy, fontSize: 150, color: K.white, textTransform: "uppercase" }}>TanoSoft</div>
      </div>
      <Slam y={700} size={100} color={K.white} at={s(0.6)} from="stretch">
        paso lento → programa
      </Slam>
      <div style={{ position: "absolute", left: 120, top: 860, width: 840 * tape, height: 80, background: K.yellow, overflow: "hidden" }}>
        {Array.from({ length: 28 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 20 + i * 30, top: 0, width: 4, height: i % 5 === 0 ? 46 : 26, background: K.black }} />
        ))}
      </div>
      <Slam y={1090} size={150} color={K.yellow} at={s(3.0)}>
        a tu medida
      </Slam>
    </Flat>
  );
};

// ---------- 9. Next video + follow ----------
const SsdVsHdd: React.FC = () => (
  <Split colors={[K.sky, K.orange]} vertical>
    {[
      <React.Fragment key="a">
        <Label x={270} y={330} size={56} color={K.black}>
          próximo video
        </Label>
        <Icon name="ssd" x={270} y={760} size={340} color={K.black} at={6} />
        <Slam x={270} y={1050} size={200} color={K.black} at={8}>
          SSD
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Icon name="hdd" x={270} y={760} size={340} color={K.black} at={s(1.6)} />
        <Slam x={270} y={1050} size={110} color={K.black} at={s(1.8)}>
          disco duro
        </Slam>
        <Label x={270} y={1240} size={56} color={K.black} at={s(3.2)}>
          ¿cuál te conviene?
        </Label>
      </React.Fragment>,
    ]}
  </Split>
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

export const TanoCuello = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-cuello",
  rate: 1.2,
  listOf: 4,
  giftStep: 6,
  music: "music/playful.wav",
  cycle: ["zoom", "cut", "flash", "whip", "cut", "zoom", "flash", "cut"],
  Num: CounterNumber,
  Badge: FlatBadge,
  steps: [
    { name: "Gancho", shots: [{ C: VaLento, w: 2.9 }, { C: CuelloTitulo, w: 1.8 }, { C: CuatroComunes, w: 1.9 }, { C: EncuentraTuyo, w: 2.5 }] },
    { name: "1 Botella", n: 1, shots: [{ C: PiensaBotella, w: 1.9 }, { C: BotellaFlujo, w: 3.2 }, { C: PiezaLenta, w: 3.9 }] },
    { name: "2 RAM", n: 2, shots: [{ C: MemoriaRam, w: 1.8 }, { C: RamLlena, w: 3.7 }, { C: MuchoMasLento, w: 2.0 }, { C: Pestanas, w: 2.7 }] },
    { name: "Seguir", shots: [{ C: GuardaSigue, w: 4.0 }] },
    { name: "3 Disco", n: 3, shots: [{ C: ElMasComun, w: 2.3 }, { C: DiscoGira, w: 2.1 }, { C: TardaPrender, w: 4.1 }] },
    { name: "4 Juegos", n: 4, shots: [{ C: EnJuegos, w: 1.6 }, { C: Desbalance, w: 3.8 }, { C: ProcesadorFrena, w: 1.9 }, { C: Parejos, w: 2.3 }] },
    { name: "Regalo", hold: 100, shots: [{ C: Teclas, w: 4.0 }, { C: Rendimiento, w: 8.6 }] },
    { name: "Venta", shots: [{ C: NegocioCuello, w: 3.6 }, { C: PasoLento, w: 4.8 }] },
    { name: "Próximo video", shots: [{ C: SsdVsHdd, w: 5.6 }, { C: FinalSigue, w: 4.9 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniCuello: React.FC = () => (
  <AbsoluteFill style={{ background: K.black }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: heavy, textTransform: "uppercase", lineHeight: 0.95 }}>
      <div style={{ fontSize: 150, color: K.white }}>¿tu pc va</div>
      <div style={{ fontSize: 230, color: K.yellow }}>lento?</div>
    </div>
    <svg width={520} height={620} viewBox="0 0 128 128" style={{ position: "absolute", left: 280, top: 760 }}>
      <g fill="none" stroke={K.lime} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M52 22 H76 V38 Q76 46 88 54 Q102 64 102 82 V112 Q102 118 96 118 H32 Q26 118 26 112 V82 Q26 64 40 54 Q52 46 52 38 Z" />
        <path d="M48 12 H80 V22 H48 Z" />
      </g>
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={38 + (i % 4) * 17} cy={108 - Math.floor(i / 4) * 14} r={6} fill={K.red} />
      ))}
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1380, textAlign: "center", fontFamily: heavy, fontSize: 110, color: K.lime, textTransform: "uppercase" }}>cuello de botella</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div style={{ fontFamily: heavy, fontSize: 64, color: K.white, textTransform: "uppercase" }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: K.yellow }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
