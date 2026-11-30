// TanoSoft · "Logotipo, imagotipo, isotipo e isologo" — STYLE B (papel recortado), 2026-11-30.
// Four types; the surprise is the THIRD (the giant brands erase their own name: Starbucks 2011,
// Mastercard 2019, and the Nike check cost 35 dollars). The running example is an invented coffee
// brand, "Tintico", shown in its four versions. Gift: the four types in one image. Next: RAM.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import voice from "../../voiceover-tanosoft-logos.json";
import { serif } from "../../fonts";
import { arrowPath, checkPath, circlePath, crossPath, Desk, Doodle, Emoji, hand, Hand, marker, Note, NoteBadge, P, Paper, PaperNumber, Stamp, Sticker, stopIn, Strip, Tape, useStop } from "../../estilos/papel";
import { T, TanoMark } from "../gitgithub";
import { makeSerieVideo, SerieShot } from "./SerieTemplate";
import { Laptop } from "./procesador";
import { TanoBugPapel, WineDesk } from "./transistor";

const s = (sec: number) => Math.round(sec * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- Shot lengths from the voice ----------
// Each shot starts on a word of the voice: the weights are the time between those words.
type VW = { w: string; start: number; end: number };
const WORDS = voice.words as VW[][];
const bare = (w: string) => w.replace(/[¿?¡!.,:;…]/g, "");
const cutsAt = (i: number, marks: string[]) => {
  const ws = WORDS[i];
  const total = voice.seconds[i] as number;
  const times = [0];
  let j = 1;
  for (const m of marks) {
    while (j < ws.length && bare(ws[j].w) !== m) j++;
    times.push(ws[j]?.start ?? total);
    j++;
  }
  times.push(total);
  return times.slice(1).map((t, k) => Math.max(0.4, t - times[k]));
};
const shotsOf = (i: number, cs: React.FC[], marks: string[]): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k] }));
};

// ---------- The invented brand: Tintico ----------
const COFFEE = "#5A3420";
const CUP = "#B5482A";
const CREAM = "#F6E7CF";

// Paper cup of coffee with stop-motion steam. With `word`, the name is printed on the cup (isologo).
const Cup: React.FC<{ w?: number; word?: boolean; steam?: boolean }> = ({ w = 300, word = false, steam = true }) => {
  const st = useStop();
  const wob = (k: number) => Math.sin(st / 5 + k * 2) * 5;
  return (
    <svg width={w} height={(w * 210) / 220} viewBox="0 -10 220 210" style={{ overflow: "visible" }}>
      {steam
        ? [80, 105, 130].map((x, k) => (
            <path key={x} d={`M ${x} 66 q ${-12 + wob(k)} -15 0 -28 q ${12 - wob(k)} -14 0 -28`} fill="none" stroke={P.ink} strokeWidth={6} strokeLinecap="round" opacity={0.75} />
          ))
        : null}
      <path d="M 166 96 Q 206 92 202 124 Q 198 152 158 150" fill="none" stroke={P.ink} strokeWidth={18} strokeLinecap="round" />
      <path d="M 166 96 Q 206 92 202 124 Q 198 152 158 150" fill="none" stroke={CUP} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={105} cy={186} rx={92} ry={13} fill={CREAM} stroke={P.ink} strokeWidth={5} />
      <path d="M 38 78 H 172 L 160 164 Q 157 180 140 180 H 70 Q 53 180 50 164 Z" fill={CUP} stroke={P.ink} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={105} cy={78} rx={67} ry={10} fill={COFFEE} stroke={P.ink} strokeWidth={5} />
      {word ? (
        <>
          <rect x={46} y={110} width={118} height={40} fill={CREAM} stroke={P.ink} strokeWidth={4} />
          <text x={105} y={140} textAnchor="middle" fontFamily={serif} fontWeight={800} fontSize={29} fill={COFFEE}>
            Tintico
          </text>
        </>
      ) : null}
    </svg>
  );
};
const Word: React.FC<{ size?: number; color?: string }> = ({ size = 160, color = COFFEE }) => (
  <div style={{ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, letterSpacing: -size * 0.02 }}>Tintico</div>
);
const Imago: React.FC<{ size?: number }> = ({ size = 1 }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18 * size }}>
    <Cup w={170 * size} />
    <Word size={110 * size} />
  </div>
);
type Kind = "logo" | "iso" | "imago" | "isologo";
const Variant: React.FC<{ k: Kind; s?: number }> = ({ k, s: z = 1 }) =>
  k === "logo" ? <Word size={96 * z} /> : k === "iso" ? <Cup w={170 * z} /> : k === "imago" ? <Imago size={0.62 * z} /> : <Cup w={200 * z} word />;

// ---------- 1. Hook ----------
const NAMES = ["logotipo", "isotipo", "imagotipo", "isologo"];
// word times of the hook (frames from the step start) so each strip lands on its word
const hookAt = (k: number) => Math.round(((WORDS[0].find((x) => bare(x.w).toLowerCase() === NAMES[k])?.start ?? k) / 1.2) * 30) + 2;
const CuatroPalabras: React.FC = () => (
  <Desk name="corcho">
    {NAMES.map((n, k) => (
      <Strip key={n} x={k % 2 ? 690 : 390} y={430 + k * 220} at={hookAt(k)} size={96} rot={k % 2 ? 3 : -4} bg={[P.yellow, "#FFFFFF", P.note, "#FFFFFF"][k]} seed={`cp${k}`}>
        ¿{n}?
      </Strip>
    ))}
  </Desk>
);
const NoSonLoMismo: React.FC = () => (
  <Desk name="rojo">
    <Hand x={540} y={330} size={100} color="#FFFFFF">
      NO SON LO MISMO
    </Hand>
    {(["logo", "iso", "imago", "isologo"] as Kind[]).map((k, i) => (
      <Paper key={k} x={i % 2 ? 790 : 290} y={470 + Math.floor(i / 2) * 430} w={440} h={360} rot={i % 2 ? 3 : -3} at={3 + i * 3} seed={`ns${i}`} pad={20}>
        <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Variant k={k} s={i === 2 ? 0.95 : 1} />
        </div>
      </Paper>
    ))}
    <Hand x={540} y={685} at={s(0.9)} size={150} color={P.yellow}>
      ≠
    </Hand>
    <Hand x={540} y={1115} at={s(1.1)} size={150} color={P.yellow}>
      ≠
    </Hand>
  </Desk>
);
const TodosLogo: React.FC = () => (
  <Desk name="cuadricula">
    {(["logo", "iso", "imago", "isologo"] as Kind[]).map((k, i) => (
      <React.Fragment key={k}>
        <Sticker x={i % 2 ? 790 : 290} y={520 + Math.floor(i / 2) * 420} seed={`tl${i}`} rot={i % 2 ? 4 : -4} at={i * 2}>
          <Variant k={k} s={0.9} />
        </Sticker>
        <Note x={i % 2 ? 840 : 340} y={640 + Math.floor(i / 2) * 420} at={s(0.4) + i * 5} rot={i % 2 ? -6 : 5} size={58} w={200}>
          ¿logo?
        </Note>
      </React.Fragment>
    ))}
    <Emoji e="🤷" x={540} y={300} at={s(1.6)} size={170} seed="tl" />
  </Desk>
);

// ---------- 2. Promise ----------
const Tintico: React.FC = () => (
  <Desk name="kraft">
    <Sticker x={540} y={600} seed="tin" rot={-3}>
      <Cup w={440} />
    </Sticker>
    <Hand x={540} y={980} at={s(0.5)} size={150} color={COFFEE}>
      <span style={{ fontFamily: serif, fontWeight: 800 }}>Tintico</span>
    </Hand>
    <Note x={760} y={1130} at={s(1.2)} rot={4} size={56} w={460}>
      marca inventada ☕
    </Note>
  </Desk>
);
const RegaloFinal: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🎁" x={540} y={560} size={300} seed="rf" bob={8} />
    <Hand x={540} y={860} at={s(0.2)} size={110} color="#FFFFFF">
      AL FINAL
    </Hand>
    <Note x={540} y={1000} at={s(0.8)} rot={-3} size={58} w={720}>
      una imagen para escoger el tuyo
    </Note>
  </Desk>
);

// ---------- 3. Type 1: logotipo ----------
const TypeTitle: React.FC<{ name: string; bg?: string; y?: number }> = ({ name, bg = "#FFFFFF", y = 420 }) => (
  <Strip x={540} y={y} at={s(0.9)} size={100} rot={-3} bg={bg}>
    {name}
  </Strip>
);
const LogotipoTitulo: React.FC = () => (
  <Desk name="cuadricula">
    <TypeTitle name="LOGOTIPO" bg={P.yellow} />
    <Paper x={540} y={620} w={860} rot={-2} at={s(1.0)} seed="lt" pad={50}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Word size={210} />
      </div>
    </Paper>
    <Hand x={540} y={1120} at={s(1.6)} size={100} color={P.red}>
      SOLO LETRAS
    </Hand>
  </Desk>
);
const Griego: React.FC = () => (
  <Desk name="azul">
    <Emoji e="🏛️" x={540} y={420} size={200} seed="gr" />
    <Hand x={540} y={720} at={4} size={190} color="#FFFFFF" font="hand">
      logos
    </Hand>
    <Doodle d={arrowPath(540, 830, 540, 960, 30)} at={s(0.6)} color={P.yellow} width={12} />
    <Strip x={540} y={1060} at={s(0.8)} size={96} rot={-2} bg={P.yellow}>
      = PALABRA
    </Strip>
    <Note x={820} y={480} at={s(0.3)} rot={8} size={46} w={260}>
      en griego
    </Note>
  </Desk>
);
const CocaGoogle: React.FC = () => (
  <Desk name="menta">
    <Paper x={300} y={460} w={440} rot={-4} seed="cc" pad={40}>
      <div style={{ fontFamily: hand, fontSize: 92, textAlign: "center", color: P.red, lineHeight: 1.1 }}>Coca-Cola</div>
    </Paper>
    <Paper x={780} y={620} w={440} rot={4} at={s(0.5)} seed="gg" pad={40}>
      <div style={{ fontFamily: hand, fontSize: 92, textAlign: "center", color: P.blue, lineHeight: 1.1 }}>Google</div>
    </Paper>
    <Doodle d={checkPath(300, 900, 1.3)} at={s(1.1)} color={P.green} width={16} />
    <Doodle d={checkPath(780, 1000, 1.3)} at={s(1.3)} color={P.green} width={16} />
    <Strip x={540} y={1210} at={s(1.5)} size={70} rot={-2}>
      el nombre escrito
    </Strip>
  </Desk>
);
const NadaMas: React.FC = () => (
  <Desk name="kraft">
    <Paper x={540} y={380} w={840} rot={2} seed="nm" pad={44}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Word size={190} />
      </div>
    </Paper>
    <Sticker x={540} y={940} seed="nmc" rot={-6} at={s(0.4)}>
      <Cup w={240} steam={false} />
    </Sticker>
    <Doodle d={crossPath(540, 940, 1.9)} at={s(0.8)} color={P.red} width={18} />
    <Hand x={540} y={1240} at={s(1.0)} size={96} color="#FFFFFF">
      Y NADA MÁS
    </Hand>
  </Desk>
);

// ---------- 4. Type 2: imagotipo ----------
const ImagoTitulo: React.FC = () => (
  <Desk name="verde">
    <TypeTitle name="IMAGOTIPO" bg={P.note} />
    <Paper x={540} y={620} w={940} rot={-1} at={s(1.0)} seed="it" pad={36}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Imago size={1.1} />
      </div>
    </Paper>
    <Hand x={280} y={1080} at={s(1.6)} size={88} color={P.yellow}>
      dibujo
    </Hand>
    <Hand x={540} y={1080} at={s(1.9)} size={88} color="#FFFFFF">
      +
    </Hand>
    <Hand x={780} y={1080} at={s(2.2)} size={88} color={P.yellow}>
      letras
    </Hand>
  </Desk>
);
const Separar: React.FC = () => {
  const f = useCurrentFrame();
  const st = useStop();
  const apart = interpolate(st, [s(0.6), s(1.6)], [0, 1], clamp);
  const cutY = interpolate(st, [0, s(0.6)], [300, 1100], clamp);
  return (
    <Desk name="cuadricula">
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={455} y1={280} x2={455} y2={1120} stroke={P.ink} strokeWidth={6} strokeDasharray="22 18" opacity={1 - apart} />
      </svg>
      <Sticker x={300 - apart * 60} y={620 + apart * -60} seed="sp1" rot={-apart * 8}>
        <Cup w={300} />
      </Sticker>
      <Sticker x={720 + apart * 40} y={640 + apart * 260} seed="sp2" rot={apart * 6}>
        <Word size={150} />
      </Sticker>
      <Emoji e="✂️" x={455} y={cutY} size={130} seed="sc" rot={90} />
      {f > s(2.0) ? <Stamp x={260} y={1000} at={s(2.0)} text="SOLO ✓" color={P.green} size={60} rot={-8} /> : null}
      {f > s(2.4) ? <Stamp x={760} y={1150} at={s(2.4)} text="SOLAS ✓" color={P.green} size={60} rot={6} /> : null}
    </Desk>
  );
};
const Puma: React.FC = () => (
  <Desk name="rojo">
    <Emoji e="🐆" x={340} y={620} size={300} seed="pu" />
    <Hand x={780} y={640} at={s(0.4)} size={130} color="#FFFFFF">
      Puma
    </Hand>
    <Hand x={560} y={640} at={s(0.3)} size={110} color={P.yellow}>
      +
    </Hand>
    <Note x={540} y={950} at={s(0.8)} rot={-3} size={56} w={640}>
      el gato y el nombre, cada uno por su lado
    </Note>
  </Desk>
);

// ---------- 5. Follow ----------
const SigueGuarda: React.FC = () => {
  const f = useCurrentFrame();
  const on = f >= s(1.4);
  return (
    <Desk name="corcho">
      <Paper x={540} y={420} w={720} rot={-2} seed="sg" pad={34}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, justifyContent: "center" }}>
          <TanoMark size={100} />
          <div style={{ fontFamily: marker, fontSize: 64 }}>TanoSoft</div>
        </div>
        <div style={{ marginTop: 26, background: on ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 60, textAlign: "center", padding: "12px 0", scale: f > s(1.1) && !on ? "0.94" : "1" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Emoji e="👆" x={720} y={860} at={s(0.6)} size={150} seed="sg2" />
      <Emoji e="🔖" x={300} y={1080} at={s(1.9)} size={170} seed="sg3" />
      <Hand x={640} y={1090} at={s(2.0)} size={86} color="#FFFFFF" font="hand">
        y guárdalo
      </Hand>
    </Desk>
  );
};

// ---------- 6. Type 3: isotipo (the surprise) ----------
const IsoTitulo: React.FC = () => (
  <Desk name="noche">
    <TypeTitle name="ISOTIPO" bg={P.yellow} />
    <Sticker x={540} y={800} seed="iso" at={s(1.0)} rot={-3}>
      <Cup w={480} />
    </Sticker>
    <Hand x={540} y={1210} at={s(1.6)} size={96} color="#FFFFFF">
      SOLO EL DIBUJO
    </Hand>
  </Desk>
);
const SinLetra: React.FC = () => {
  const st = useStop();
  return (
    <Desk name="kraft">
      <Sticker x={540} y={520} seed="sl" rot={2}>
        <Cup w={380} />
      </Sticker>
      {"Tintico".split("").map((ch, k) => {
        const t = Math.max(0, st - 10 - k * 1.5);
        const y = 900 + t * t * 0.9;
        return (
          <div key={k} style={{ position: "absolute", left: 250 + k * 92, top: Math.min(y, 1240), translate: "-50% -50%", rotate: `${t * (k % 2 ? 4 : -5)}deg`, fontFamily: serif, fontWeight: 800, fontSize: 130, color: COFFEE, opacity: interpolate(y, [1150, 1240], [1, 0], clamp) }}>
            {ch}
          </div>
        );
      })}
      <Hand x={540} y={1240} at={s(0.3)} size={96} color="#FFFFFF">
        SIN UNA LETRA
      </Hand>
    </Desk>
  );
};
const Curioso: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🤯" x={540} y={560} size={330} seed="cu" />
    <Stamp x={540} y={930} at={s(0.5)} text="¡BORRAN SU NOMBRE!" color={P.red} size={72} rot={-5} />
    <Hand x={540} y={1140} at={s(1.3)} size={92} color="#FFFFFF" font="hand">
      ...y a propósito
    </Hand>
  </Desk>
);
const QuitaNombre: React.FC<{ e: string; name: string; year: string; desk: "verde" | "azul"; rot: number }> = ({ e, name, year, desk, rot }) => (
  <Desk name={desk}>
    <Emoji e={e} x={540} y={520} size={300} seed={name} rot={rot} />
    <Strip x={540} y={880} at={4} size={90} rot={-2}>
      {name}
    </Strip>
    <Doodle d={`M 200 ${890} L 880 ${870}`} at={s(0.5)} color={P.red} width={20} />
    <Stamp x={540} y={1130} at={s(0.8)} text={year} color={P.yellow} size={120} rot={-8} />
  </Desk>
);
const Starbucks: React.FC = () => <QuitaNombre e="🧜‍♀️" name="Starbucks Coffee" year="2011" desk="verde" rot={-4} />;
const Mastercard: React.FC = () => <QuitaNombre e="💳" name="Mastercard" year="2019" desk="azul" rot={5} />;
const Reconocen: React.FC = () => (
  <Desk name="menta">
    <Sticker x={540} y={640} seed="rc" rot={-2}>
      <Cup w={360} />
    </Sticker>
    {[
      [200, 380],
      [880, 420],
      [160, 820],
      [900, 860],
      [300, 1060],
      [790, 1080],
    ].map(([x, y], k) => (
      <Emoji key={k} e="👀" x={x} y={y} at={3 + k * 3} size={110} seed={`ey${k}`} />
    ))}
    <Strip x={540} y={1240} at={s(1.0)} size={80} rot={-2} bg={P.yellow}>
      el dibujo basta
    </Strip>
  </Desk>
);
const Chulito: React.FC = () => (
  <Desk name="cuadricula">
    <Hand x={540} y={330} size={90} font="hand">
      el chulito de Nike
    </Hand>
    <Doodle d="M 220 640 Q 330 860 470 800 Q 690 700 900 520" at={2} color={P.ink} width={34} dur={8} />
    <Stamp x={700} y={960} at={s(1.3)} text="35 dólares" color={P.red} size={100} rot={-8} />
    <Note x={330} y={1100} at={s(2.0)} rot={-4} size={46} w={520}>
      1971: lo diseñó una estudiante, Carolyn Davidson
    </Note>
  </Desk>
);

// ---------- 7. Type 4: isologo ----------
const IsologoTitulo: React.FC = () => (
  <Desk name="azul">
    <TypeTitle name="ISOLOGO" bg={P.note} />
    <Sticker x={540} y={820} seed="il" at={s(1.0)} rot={2}>
      <Cup w={500} word />
    </Sticker>
    <Hand x={540} y={1230} at={s(1.8)} size={96} color="#FFFFFF">
      FUNDIDOS
    </Hand>
  </Desk>
);
const JAG = "polygon(0 0, 52% 0, 47% 12%, 54% 25%, 46% 38%, 55% 50%, 46% 63%, 54% 76%, 47% 88%, 52% 100%, 0 100%)";
const JAG_R = "polygon(52% 0, 100% 0, 100% 100%, 52% 100%, 47% 88%, 54% 76%, 46% 63%, 55% 50%, 46% 38%, 54% 25%, 47% 12%)";
const SeRompe: React.FC = () => {
  const st = useStop();
  const a = interpolate(st, [s(0.7), s(1.3)], [0, 1], clamp);
  const half = (clip: string, dir: number) => (
    <div style={{ position: "absolute", left: 540 + dir * a * 110, top: 640 + a * 60, translate: "-50% -50%", rotate: `${dir * a * 14}deg`, clipPath: clip, filter: "drop-shadow(8px 12px 6px rgba(0,0,0,0.35))" }}>
      <div style={{ background: "#FFFFFF", padding: 30 }}>
        <Cup w={460} word steam={false} />
      </div>
    </div>
  );
  return (
    <Desk name="noche">
      {half(JAG, -1)}
      {half(JAG_R, 1)}
      <Emoji e="✂️" x={540} y={interpolate(st, [0, s(0.7)], [260, 900], clamp)} size={130} seed="sr" rot={90} />
      <Stamp x={540} y={1150} at={s(1.3)} text="¡SE ROMPE!" color={P.red} size={110} rot={-6} />
    </Desk>
  );
};
const Hamburguesa: React.FC = () => (
  <Desk name="menta">
    <Sticker x={540} y={640} seed="bk" rot={-3}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ width: 560, height: 170, background: "#E9A24A", borderRadius: "280px 280px 30px 30px", border: `7px solid ${P.ink}`, boxSizing: "border-box" }} />
        <div style={{ fontFamily: marker, fontSize: 92, color: P.red, background: CREAM, padding: "0 30px", margin: "10px 0", border: `6px solid ${P.ink}` }}>NOMBRE</div>
        <div style={{ width: 540, height: 100, background: "#E9A24A", borderRadius: "20px 20px 70px 70px", border: `7px solid ${P.ink}`, boxSizing: "border-box" }} />
      </div>
    </Sticker>
    <Doodle d={circlePath(540, 640, 300, 90)} at={s(1.0)} color={P.red} width={12} />
    <Strip x={540} y={1060} at={s(0.4)} size={84} rot={-2}>
      como Burger King
    </Strip>
    <Note x={760} y={1180} at={s(1.6)} rot={4} size={48} w={460}>
      el nombre entre los panes
    </Note>
  </Desk>
);

// ---------- 8. Gift: the four in one image ----------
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
      <Emoji e="🖼️" x={540} y={560 - open * 160} at={s(0.4)} size={200} seed="so" />
      <Hand x={540} y={1160} at={s(0.2)} size={100}>
        TU REGALO
      </Hand>
    </Desk>
  );
};
const CELLS: { k: Kind; name: string; def: string; color: string }[] = [
  { k: "logo", name: "LOGOTIPO", def: "solo letras", color: P.red },
  { k: "iso", name: "ISOTIPO", def: "solo el dibujo", color: P.blue },
  { k: "imago", name: "IMAGOTIPO", def: "dibujo + letras, se separan", color: P.green },
  { k: "isologo", name: "ISOLOGO", def: "fundidos, no se separan", color: "#B5482A" },
];
const Hoja: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk name="kraft">
      <Paper x={540} y={200} w={1000} h={1170} rot={-1} seed="hoja" pad={34}>
        <div style={{ fontFamily: marker, fontSize: 64, color: T.wine, textAlign: "center", lineHeight: 1 }}>LOS 4 TIPOS DE LOGO</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 22 }}>
          {CELLS.map((c, i) => (
            <div key={c.k} style={{ border: `5px solid ${c.color}`, padding: "14px 10px", height: 360, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", opacity: f >= 4 + i * 5 ? 1 : 0 }}>
              <div style={{ height: 190, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Variant k={c.k} s={c.k === "imago" ? 0.72 : c.k === "logo" ? 0.85 : 0.88} />
              </div>
              <div style={{ fontFamily: marker, fontSize: 50, color: c.color, lineHeight: 1.1 }}>{c.name}</div>
              <div style={{ fontFamily: hand, fontSize: 50, color: P.ink, lineHeight: 1, textAlign: "center" }}>{c.def}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 22, background: P.note, padding: "14px 18px", fontFamily: hand, fontSize: 52, lineHeight: 1.05, color: P.ink, opacity: f >= 26 ? 1 : 0 }}>
          ¿Apenas empiezas? Un imagotipo: usas todo, o solo el dibujo donde no cabe el nombre (el ícono de una app).
        </div>
      </Paper>
      <Tape x={110} y={190} rot={-30} w={150} />
    </Desk>
  );
};

// ---------- 9. Sale ----------
const LaCara: React.FC = () => (
  <Desk name="kraft">
    <div style={{ position: "absolute", left: 140, top: 380, width: 800, filter: "drop-shadow(10px 16px 10px rgba(0,0,0,0.35))" }}>
      <div style={{ height: 110, background: `repeating-linear-gradient(90deg, ${P.red} 0 100px, #FFFFFF 100px 200px)`, border: `7px solid ${P.ink}`, borderRadius: "0 0 40px 40px" }} />
      <div style={{ background: CREAM, border: `7px solid ${P.ink}`, borderTop: "none", height: 520, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 30, boxSizing: "border-box" }}>
        <Imago size={0.95} />
        <div style={{ marginTop: 40, width: 220, height: 280, background: COFFEE, border: `7px solid ${P.ink}` }} />
      </div>
    </div>
    <Strip x={540} y={1180} at={s(0.6)} size={74} rot={-2} bg={P.yellow}>
      la cara de tu negocio
    </Strip>
  </Desk>
);
const PorDentro: React.FC = () => {
  const st = useStop();
  return (
    <Desk name="noche">
      <Sticker x={540} y={640} seed="pd" rot={-2}>
        <Laptop w={600} screen="#2E9B57">
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ fontSize: 130, rotate: `${st * 6}deg` }}>⚙️</div>
            <div style={{ fontSize: 90, rotate: `${-st * 8}deg`, marginTop: 60 }}>⚙️</div>
          </div>
        </Laptop>
      </Sticker>
      <Hand x={540} y={1010} at={s(0.3)} size={80} color="#FFFFFF" font="hand">
        lo que lo mueve por dentro
      </Hand>
      <Strip x={540} y={1180} at={s(0.9)} size={70} rot={-2}>
        un buen programa
      </Strip>
    </Desk>
  );
};
const ATuMedida: React.FC = () => (
  <WineDesk>
    <Sticker x={540} y={560} seed="tm" rot={2}>
      <TanoMark size={260} />
    </Sticker>
    <Hand x={540} y={900} at={s(0.4)} size={130} color="#FFFFFF">
      TanoSoft
    </Hand>
    <Strip x={540} y={1080} at={s(0.8)} size={74} bg={T.beige} color={T.wine}>
      software a tu medida
    </Strip>
  </WineDesk>
);

// ---------- 10. Next video + follow ----------
const Ram: React.FC = () => (
  <Desk name="azul">
    <Note x={540} y={250} rot={-3} size={60} w={600}>
      en el próximo video
    </Note>
    <Sticker x={540} y={640} seed="ram" rot={-6} at={4}>
      <div style={{ width: 820, height: 210, background: "#1F7A4D", border: `7px solid ${P.ink}`, position: "relative", boxSizing: "border-box" }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 40 + i * 128, top: 34, width: 100, height: 110, background: "#20232B", border: "4px solid #0E0F12" }} />
        ))}
        <div style={{ position: "absolute", left: 10, right: 10, bottom: -30, height: 30, background: `repeating-linear-gradient(90deg, #E7B83B 0 16px, transparent 16px 26px)` }} />
      </div>
    </Sticker>
    {["8", "16", "32"].map((n, i) => (
      <Stamp key={n} x={240 + i * 300} y={1000} at={s(1.6) + i * 6} text={`${n} GB`} color={[P.yellow, "#FFFFFF", P.yellow][i]} size={70} rot={i % 2 ? 6 : -6} />
    ))}
    <Strip x={540} y={1220} at={s(2.6)} size={70} rot={-2} bg={P.yellow}>
      ¿cuánta RAM necesitas?
    </Strip>
  </Desk>
);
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
        <div style={{ fontFamily: hand, fontSize: 60, textAlign: "center", marginTop: 40, lineHeight: 1.05 }}>tecnología explicada fácil</div>
        <div style={{ marginTop: 40, background: f > s(1.4) ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 66, textAlign: "center", padding: "16px 0" }}>{f > s(1.4) ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Emoji e="👆" x={720} y={1110} at={s(0.8)} size={160} seed="fs2" />
    </WineDesk>
  );
};

export const TanoLogos = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-logos",
  rate: 1.2,
  listOf: 4,
  giftStep: 7,
  music: "music/playful.wav",
  cycle: ["page", "drop", "tear", "slide", "page", "drop", "flip", "tear"],
  Num: PaperNumber,
  Badge: NoteBadge,
  brand: { Bug: TanoBugPapel, highlight: P.yellow, captionBox: "rgba(30,26,22,0.85)", base: P.kraft },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [CuatroPalabras, NoSonLoMismo, TodosLogo], ["No", "aunque"]) },
    { name: "Promesa", shots: shotsOf(1, [Tintico, RegaloFinal], ["y"]) },
    { name: "1 Logotipo", n: 1, shots: shotsOf(2, [LogotipoTitulo, Griego, CocaGoogle, NadaMas], ["Logos", "Como", "el"]) },
    { name: "2 Imagotipo", n: 2, shots: shotsOf(3, [ImagoTitulo, Separar, Puma], ["Se", "como"]) },
    { name: "Seguir", shots: [{ C: SigueGuarda }] },
    { name: "3 Isotipo", n: 3, shots: shotsOf(5, [IsoTitulo, SinLetra, Curioso, Starbucks, Mastercard, Reconocen, Chulito], ["sin", "Y", "Starbucks", "y", "Cuando", "Ah"]) },
    { name: "4 Isologo", n: 4, shots: shotsOf(6, [IsologoTitulo, SeRompe, Hamburguesa], ["Si", "Como"]) },
    { name: "Regalo", hold: 100, shots: [{ C: Sobre, w: 1.4 }, { C: Hoja, w: 7.5 }] },
    { name: "Venta", shots: shotsOf(8, [LaCara, PorDentro, ATuMedida], ["pero", "En"]) },
    { name: "Próximo video", shots: [{ C: Ram, w: 5.6 }, { C: FinalSigue, w: 4.6 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniLogos: React.FC = () => (
  <Desk name="noche">
    <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ background: "#FFFFFF", fontFamily: marker, fontSize: 88, color: P.ink, padding: "0 36px 10px", lineHeight: 1.2, whiteSpace: "nowrap", rotate: "-3deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>¿LOGO O ISOTIPO?</div>
      <div style={{ background: P.yellow, fontFamily: marker, fontSize: 84, color: P.ink, padding: "0 36px 12px", whiteSpace: "nowrap", rotate: "2deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>NO ES LO MISMO</div>
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, top: 600, background: "#FFFFFF", padding: 24, rotate: "-1.5deg", filter: "drop-shadow(10px 16px 10px rgba(0,0,0,0.4))", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      {CELLS.map((c) => (
        <div key={c.k} style={{ border: `5px solid ${c.color}`, height: 330, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <div style={{ height: 210, display: "flex", alignItems: "center" }}>
            <Variant k={c.k} s={c.k === "imago" ? 0.72 : 0.95} />
          </div>
          <div style={{ fontFamily: marker, fontSize: 50, color: c.color }}>{c.name}</div>
        </div>
      ))}
      <Tape x={440} y={-20} rot={-4} w={220} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={92} />
      <div style={{ background: "#FFFFFF", padding: "6px 22px 10px", rotate: "-2deg", lineHeight: 1 }}>
        <div style={{ fontFamily: marker, fontSize: 50, color: T.wine }}>TanoSoft</div>
        <div style={{ fontFamily: hand, fontSize: 38, color: P.ink }}>Software a tu medida</div>
      </div>
    </div>
  </Desk>
);
