// TanoSoft · "Las funciones: escribe una vez, úsalo siempre" — STYLE C (tipografía en movimiento),
// 2026-12-03. Programming series. The hook and the thumbnail are a real photo of a blender
// (Unsplash). Running analogy: a function is a blender (ingredients in = parameters, switch on =
// call, juice out = return). Three pieces; the surprise is the THIRD (forget return → undefined).
// The console panels are screenshots of the code really running in the browser.
// Gift: one image with the same function written the 3 ways. Next: the first internet message.
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import voice from "../../voiceover-tanosoft-funciones.json";
import { sans } from "../../fonts";
import { code, CounterNumber, Flat, FlatBadge, heavy, Icon, K, Label, Slam, Stretch } from "../../estilos/tipo";
import { TanoMark } from "../gitgithub";
import { makeSerieVideo, SerieShot } from "./SerieTemplate";

const s = (sec: number) => Math.round(sec * 30);
// voice seconds (inside a shot) → video frames
const v = (sec: number) => Math.round((sec / 1.2) * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pic = (f: string) => staticFile(`funciones/${f}`);
const GRAY = "#8A8F98";

// ---------- Shot lengths from the voice ----------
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
const shotsOf = (i: number, cs: React.FC[], marks: string[], enter: SerieShot["t"], inner: SerieShot["t"][] = []): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k], t: k === 0 ? enter : inner[k - 1] ?? "cut" }));
};

const Sfx: React.FC<{ at: number; src: string; vol?: number; dur?: number }> = ({ at, src, vol = 0.3, dur = 24 }) => (
  <Sequence from={at} durationInFrames={dur} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);

// ---------- Pieces ----------
const Photo: React.FC<{ src: string; pos?: string; z0?: number; z1?: number; dy?: number; dur?: number; dim?: number }> = ({ src, pos = "50% 50%", z0 = 1.0, z1 = 1.15, dy = 0, dur = 80, dim = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(z0 + (z1 - z0) * p), translate: `0px ${dy * p}px`, filter: `brightness(${1 - dim})` }} />
    </AbsoluteFill>
  );
};
const Credit: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <div style={{ position: "absolute", left: 40, top: 1370, fontFamily: sans, fontWeight: 700, fontSize: 26, color: dark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.85)", textShadow: dark ? undefined : "0 2px 6px rgba(0,0,0,0.7)" }}>{children}</div>
);
// Black band behind a giant word (for words over a photo).
const Band: React.FC<{ y: number; size: number; color?: string; bg?: string; at?: number; rot?: number; children: React.ReactNode }> = ({ y, size, color = K.white, bg = K.black, at = 0, rot = 0, children }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", rotate: `${rot}deg`, background: bg, padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, clipPath: `inset(0 ${100 - p * 100}% 0 0)`, fontFamily: heavy, fontSize: size, lineHeight: 1, color, textTransform: "uppercase", whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

// Coloured code. Each line is a list of [text, colour]. `at` + `cps` type it character by character.
type Tok = [string, string?];
const C_KW = K.pink;
const C_FN = K.sky;
const C_STR = K.lime;
const C_NUM = K.orange;
const C_COM = GRAY;
const TCode: React.FC<{ lines: Tok[][]; x?: number; y: number; size?: number; at?: number; cps?: number; color?: string; mark?: { line: number; from: number; to: number; at: number; color?: string }[] }> = ({ lines, x = 80, y, size = 56, at = 0, cps = 0, color = K.white, mark = [] }) => {
  const f = useCurrentFrame();
  let left = cps ? Math.max(0, (f - at) * cps) : 1e9;
  const cw = size * 0.6;
  return (
    <div style={{ position: "absolute", left: x, top: y, fontFamily: code, fontWeight: 500, fontSize: size, lineHeight: 1.45, whiteSpace: "pre", color, fontVariantLigatures: "none" }}>
      {lines.map((ln, i) => {
        const len = ln.reduce((a, [t]) => a + t.length, 0);
        let shown = Math.min(len, Math.floor(left));
        left -= len;
        const typing = cps > 0 && shown > 0 && shown < len;
        return (
          <div key={i} style={{ position: "relative", minHeight: size * 1.45 }}>
            {mark
              .filter((m) => m.line === i && f >= m.at)
              .map((m, k) => (
                <div key={k} style={{ position: "absolute", left: m.from * cw - 8, top: size * 0.12, width: (m.to - m.from) * cw + 16, height: size * 1.22, background: m.color ?? K.yellow, opacity: 0.9, clipPath: `inset(0 ${100 - interpolate(f, [m.at, m.at + 6], [0, 100], clamp)}% 0 0)` }} />
              ))}
            <span style={{ position: "relative" }}>
              {ln.map(([t, c], k) => {
                const part = t.slice(0, Math.max(0, shown));
                shown -= t.length;
                return (
                  <span key={k} style={{ color: c ?? color }}>
                    {part}
                  </span>
                );
              })}
              {typing ? <span style={{ background: K.yellow, color: K.yellow }}>_</span> : null}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// A blender drawn with lines. `fill` 0–1 is how full the jar is; `on` spins the blades and shakes it.
const Blender: React.FC<{ x: number; y: number; h?: number; color?: string; fill?: number; juice?: string; on?: boolean; off?: boolean }> = ({ x, y, h = 620, color = K.black, fill = 0, juice = K.orange, on, off }) => {
  const f = useCurrentFrame();
  const shake = on ? Math.sin(f * 2.7) * 5 : 0;
  const ang = on ? f * 47 : 20;
  const lvl = 185 - fill * 140;
  return (
    <svg width={h * (200 / 300)} height={h} viewBox="0 0 200 300" style={{ position: "absolute", left: x + shake, top: y, translate: "-50% -50%", overflow: "visible" }}>
      <defs>
        <clipPath id="jar">
          <path d="M50 42 L150 42 L136 188 L64 188 Z" />
        </clipPath>
      </defs>
      <rect x={0} y={lvl} width={200} height={200} fill={juice} clipPath="url(#jar)" opacity={fill > 0 ? 1 : 0} />
      <g fill="none" stroke={color} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 42 L150 42 L136 188 L64 188 Z" />
        <path d="M150 62 Q178 66 174 110 Q170 150 142 152" />
        <rect x={44} y={24} width={112} height={18} rx={6} />
        <rect x={56} y={188} width={88} height={78} rx={10} />
        <g transform={`translate(100 174) rotate(${ang})`}>
          <path d="M-26 0 H26 M0 -6 V6" />
        </g>
      </g>
      <circle cx={100} cy={228} r={13} fill={on ? K.lime : off ? "#555" : K.red} stroke={color} strokeWidth={6} />
    </svg>
  );
};
// A drinking glass; `fill` 0–1.
const Glass: React.FC<{ x: number; y: number; h?: number; fill?: number; color?: string; juice?: string }> = ({ x, y, h = 300, fill = 0, color = K.black, juice = K.orange }) => (
  <svg width={h * 0.8} height={h} viewBox="0 0 80 100" style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", overflow: "visible" }}>
    <defs>
      <clipPath id="glass">
        <path d="M10 8 L70 8 L63 96 L17 96 Z" />
      </clipPath>
    </defs>
    <rect x={0} y={96 - fill * 80} width={80} height={100} fill={juice} clipPath="url(#glass)" />
    <path d="M10 8 L70 8 L63 96 L17 96 Z" fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" />
  </svg>
);

// Screenshot of the browser console (the code really ran). `rows` reveals rows one by one.
const CONSOLE_ROWS = [43, 85, 127, 169, 211, 253, 297, 339];
const Consola: React.FC<{ file: string; h: number; w: number; x?: number; y: number; reveal?: number[] }> = ({ file, h, w, x = 540, y, reveal }) => {
  const f = useCurrentFrame();
  const sc = w / 582;
  let bottom = h;
  if (reveal) {
    const n = reveal.filter((r) => f >= r).length;
    bottom = n >= reveal.length ? h : CONSOLE_ROWS[n];
  }
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% 0%", width: w, height: h * sc, boxShadow: "0 24px 50px rgba(0,0,0,0.45)" }}>
      <Img src={pic(`consola-${file}.png`)} style={{ width: w, height: h * sc, display: "block", clipPath: `inset(0 0 ${(h - bottom) * sc}px 0)` }} />
    </div>
  );
};

// ---------- 1. Hook ----------
const FotoCopias: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("licuadora-mango.jpg")} pos="50% 55%" z0={1.02} z1={1.14} dur={60} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 35%)" }} />
    <Band y={540} size={120} at={2}>
      ¿copias y pegas
    </Band>
    <Band y={680} size={120} color={K.black} bg={K.yellow} at={s(0.6)}>
      el mismo código?
    </Band>
    <Credit>Foto: Andrea Niosi · Unsplash</Credit>
  </AbsoluteFill>
);
const SNIP = 'console.log("Hola, " + nombre);';
const Apilado: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(12, Math.floor(f / 3) + 1);
  const press = Math.floor(f / 3) % 2 === 0 && n < 12;
  return (
    <Flat bg={K.black}>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 70, top: 230 + i * 92, fontFamily: code, fontSize: 40, color: i % 2 ? "#5d6470" : "#9aa3b0", whiteSpace: "nowrap" }}>
          {SNIP}
        </div>
      ))}
      <div style={{ position: "absolute", left: 540, top: 760, translate: "-50% -50%", display: "flex", gap: 22, alignItems: "center" }}>
        {["Ctrl", "V"].map((k) => (
          <div key={k} style={{ background: K.white, color: K.black, fontFamily: sans, fontWeight: 800, fontSize: 90, padding: "18px 40px", borderRadius: 16, boxShadow: press ? `0 2px 0 ${GRAY}` : `0 14px 0 ${GRAY}`, translate: press ? "0 12px" : "0 0" }}>
            {k}
          </div>
        ))}
      </div>
      <Slam y={1080} size={140} color={K.yellow} at={s(0.6)}>
        otra vez
      </Slam>
      {Array.from({ length: 5 }, (_, i) => (
        <Sfx key={i} at={i * 6} src="sfx/click_1.wav" vol={0.25} dur={8} />
      ))}
    </Flat>
  );
};
const UnaVez: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 960, background: K.yellow }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, height: 960, background: K.blue, clipPath: `inset(0 ${100 - interpolate(f, [s(1.2), s(1.45)], [0, 100], clamp)}% 0 0)` }} />
      <Label y={330} size={56} color={K.black}>
        escríbelo
      </Label>
      <Slam y={560} size={260} color={K.black} at={4}>
        una vez
      </Slam>
      <Label y={1110} size={56} color={K.white} at={s(1.4)}>
        y úsalo
      </Label>
      <Slam y={1290} size={230} color={K.white} at={s(1.6)} from="stretch">
        siempre
      </Slam>
    </AbsoluteFill>
  );
};
const Funciones: React.FC = () => (
  <Flat bg={K.red}>
    <Label y={520} size={70} color={K.black}>
      <span style={{ fontFamily: code, fontWeight: 800 }}>function</span>
    </Label>
    <Stretch y={760} size={200} color={K.white}>
      funciones
    </Stretch>
    <Sfx at={0} src="sfx/impact_1.wav" vol={0.35} />
  </Flat>
);
const RegaloHint: React.FC = () => (
  <Flat bg={K.wine}>
    <Icon name="gift" y={560} size={320} color={K.yellow} bob />
    <Slam y={880} size={120} color={K.white} at={4}>
      un resumen
    </Slam>
    <Label y={1030} size={58} color={K.yellow} at={s(0.8)}>
      en una sola imagen, al final
    </Label>
  </Flat>
);

// ---------- 2. What it is: a blender ----------
const FotoFresas: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("licuadora-fresas.jpg")} pos="58% 50%" z0={1.0} z1={1.12} dur={90} dim={0.1} />
    <Band y={520} size={110} at={4}>
      una función
    </Band>
    <Band y={650} size={110} color={K.black} bg={K.yellow} at={s(0.8)}>
      = una licuadora
    </Band>
    <Credit>Foto: CGXL MEDIA · Unsplash</Credit>
  </AbsoluteFill>
);
const Maquina: React.FC = () => {
  const f = useCurrentFrame();
  const press = s(0.5);
  const on = f >= press && f < s(1.6);
  const fill = interpolate(f, [4, 18], [0, 0.55], clamp) * (f < s(1.6) ? 1 : interpolate(f, [s(1.6), s(2.1)], [1, 0.1], clamp));
  const drops = [0, 5, 10];
  return (
    <Flat bg={K.sky}>
      {drops.map((d, i) => {
        const yy = interpolate(f, [d, d + 10], [140, 520], clamp);
        return f < d + 11 ? <div key={i} style={{ position: "absolute", left: 300 + i * 40, top: yy, width: 60, height: 60, borderRadius: "50%", background: [K.orange, K.red, K.lime][i], border: `5px solid ${K.black}` }} /> : null;
      })}
      <Blender x={360} y={720} h={640} fill={fill} on={on} />
      <Glass x={820} y={900} h={280} fill={interpolate(f, [s(1.6), s(2.1)], [0, 0.85], clamp)} />
      <Label x={360} y={300} size={58} color={K.black} at={2}>
        entra algo
      </Label>
      <Label x={360} y={1120} size={58} color={K.black} at={press}>
        la prendes
      </Label>
      <Label x={820} y={1120} size={58} color={K.black} at={s(1.6)}>
        sale un jugo
      </Label>
      <Sfx at={press} src="sfx/riser_1.wav" vol={0.25} dur={30} />
      <Sfx at={s(1.7)} src="sfx/pop_2.wav" vol={0.35} />
    </Flat>
  );
};
const BANDS = [
  { t: "el nombre", c: K.yellow, ink: K.black },
  { t: "lo que entra", c: K.green, ink: K.white },
  { t: "lo que sale", c: K.purple, ink: K.white },
];
const TresPiezas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg={K.black}>
      {BANDS.map((b, i) => {
        const at = i * 5;
        const p = interpolate(f, [at, at + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <div key={b.t} style={{ position: "absolute", left: 0, right: 0, top: 240 + i * 370, height: 350, background: b.c, clipPath: `inset(0 ${100 - p * 100}% 0 0)`, display: "flex", alignItems: "center", paddingLeft: 60, gap: 40 }}>
            <div style={{ fontFamily: heavy, fontSize: 200, color: b.ink, lineHeight: 1, opacity: 0.35 }}>{i + 1}</div>
            <div style={{ fontFamily: heavy, fontSize: 110, color: b.ink, textTransform: "uppercase", lineHeight: 1 }}>{b.t}</div>
          </div>
        );
      })}
      {f >= s(1.2) ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={600} cy={1165} rx={470} ry={150} fill="none" stroke={K.yellow} strokeWidth={12} strokeDasharray={3000} strokeDashoffset={interpolate(f, [s(1.2), s(1.6)], [3000, 0], clamp)} />
        </svg>
      ) : null}
      <Label y={1395} size={50} color={K.yellow} at={s(1.5)}>
        la que más se olvida
      </Label>
    </Flat>
  );
};

// ---------- 3. One: the name ----------
const ElNombre: React.FC = () => (
  <Flat bg={K.yellow}>
    <Slam y={760} size={210} color={K.black} at={8}>
      el nombre
    </Slam>
  </Flat>
);
const L_SALUDAR: Tok[][] = [
  [["function", C_KW], [" "], ["saludar", C_FN], ["() {"]],
  [["  "], ["// lo que hace", C_COM]],
  [["}"]],
];
const CodigoNombre: React.FC = () => {
  const f = useCurrentFrame();
  const tags = [
    { t: "palabra clave", x: 245, at: v(0.8), c: C_KW },
    { t: "el nombre", x: 570, at: v(2.7), c: C_FN },
    { t: "llaves", x: 860, at: v(3.9), c: K.yellow },
  ];
  return (
    <Flat bg="#16181E">
      <TCode lines={L_SALUDAR} x={90} y={580} size={64} at={4} cps={1.1} />
      {tags.map((g) =>
        f >= g.at ? (
          <React.Fragment key={g.t}>
            <div style={{ position: "absolute", left: g.x, top: 505, width: 4, height: 60, background: g.c, translate: "-50% 0" }} />
            <div style={{ position: "absolute", left: g.x, top: 470, translate: "-50% -50%", fontFamily: sans, fontWeight: 800, fontSize: 40, color: g.c, whiteSpace: "nowrap" }}>{g.t}</div>
          </React.Fragment>
        ) : null,
      )}
      <Slam y={1060} size={110} color={K.white} at={v(3.9)}>
        lo que hace,
      </Slam>
      <Slam y={1190} size={110} color={K.yellow} at={v(4.3)}>
        entre llaves
      </Slam>
      <Sequence from={4} durationInFrames={40} layout="none">
        <Audio src={staticFile("sfx/typing_1.wav")} volume={0.25} />
      </Sequence>
    </Flat>
  );
};
const NoEjecuta: React.FC = () => (
  <Flat bg={K.red}>
    <Label y={360} size={60} color={K.black}>
      ojo
    </Label>
    <Slam y={600} size={170} color={K.white}>
      escribirla
    </Slam>
    <Slam y={790} size={200} color={K.black} at={6}>
      ≠
    </Slam>
    <Slam y={980} size={170} color={K.white} at={s(0.8)} from="stretch">
      ejecutarla
    </Slam>
  </Flat>
);
const Apagada: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg="#2A2D33">
      <Blender x={540} y={680} h={640} color={GRAY} off />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 690 + i * 46, top: 430 - i * 56 - ((f / 2) % 20), fontFamily: heavy, fontSize: 70 + i * 18, color: GRAY, opacity: f > i * 6 ? 1 : 0 }}>
          z
        </div>
      ))}
      <Slam y={1150} size={140} color={K.white} at={s(0.5)}>
        no hace nada
      </Slam>
    </Flat>
  );
};
const Llamala: React.FC = () => {
  const f = useCurrentFrame();
  const call = v(1.2);
  const on = f >= call;
  return (
    <Flat bg={K.green}>
      <Label y={300} size={60} color={K.white}>
        la llamas por su nombre
      </Label>
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% -50%", fontFamily: code, fontWeight: 800, fontSize: 150, color: K.white, whiteSpace: "nowrap" }}>
        <span style={{ color: K.black }}>saludar</span>
        <span style={{ color: on ? K.yellow : K.white, display: "inline-block", scale: on && f < call + 8 ? "1.3" : "1" }}>()</span>
      </div>
      <Blender x={540} y={990} h={560} fill={on ? 0.6 : 0} juice={K.yellow} on={on} />
      <Label x={830} y={760} size={52} color={K.yellow} at={call}>
        ¡ahora sí!
      </Label>
      <Sfx at={call} src="sfx/riser_2.wav" vol={0.25} dur={30} />
    </Flat>
  );
};

// ---------- 4. Two: the parameters ----------
const L_PARAM: Tok[][] = [
  [["function", C_KW], [" "], ["saludar", C_FN], ["("], ["nombre", K.yellow], [") {"]],
  [["  "], ["return", C_KW], [" "], ['"Hola, "', C_STR], [" + "], ["nombre", K.yellow], [";"]],
  [["}"]],
];
const Parametros: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg={K.purple}>
      <Slam y={520} size={120} color={K.white} at={8}>
        los parámetros
      </Slam>
      <TCode lines={L_PARAM} x={56} y={620} size={50} mark={[{ line: 0, from: 17, to: 23, at: s(0.9), color: "rgba(0,0,0,0.45)" }]} />
      <Label x={656} y={910} size={56} color={K.yellow} at={s(1.0)}>
        ↑ lo que le echas
      </Label>
      <Glass x={540} y={1150} h={180} fill={interpolate(f, [s(1.2), s(2.2)], [0, 0.7], clamp)} color={K.white} juice={K.yellow} />
    </Flat>
  );
};
const ConsolaSaludar: React.FC = () => (
  <Flat bg={K.blue}>
    <Label y={300} size={56} color={K.white}>
      la misma función
    </Label>
    <Consola file="saludar" h={255} w={960} y={420} reveal={[0, v(2.9), v(3.6), v(3.8), v(4.2)]} />
    <Label y={1000} size={44} color="rgba(255,255,255,0.8)" at={s(0.5)}>
      corriendo de verdad en el navegador
    </Label>
    <Sfx at={v(2.9)} src="sfx/pop_1.wav" vol={0.3} />
    <Sfx at={v(3.8)} src="sfx/pop_1.wav" vol={0.3} />
  </Flat>
);
const MilUsos: React.FC = () => (
  <Flat bg={K.orange}>
    <Slam y={560} size={150} color={K.white} outline={K.black}>
      una función
    </Slam>
    <Stretch y={880} size={210} color={K.black} at={3}>
      mil usos
    </Stretch>
  </Flat>
);

// ---------- Follow ----------
const SeguirShot: React.FC = () => {
  const f = useCurrentFrame();
  const press = v(2.2);
  const on = f >= press;
  return (
    <Flat bg={K.lime}>
      <Slam y={500} size={110} color={K.black} from="left">
        ¿cuántas líneas
      </Slam>
      <Slam y={630} size={100} color={K.black} at={4} from="right">
        te ahorrarías?
      </Slam>
      <div style={{ position: "absolute", left: 540, top: 880, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 28, background: on ? K.black : K.white, padding: "30px 60px", scale: f >= press - 3 && f < press ? "0.92" : "1" }}>
        <TanoMark size={110} />
        <div style={{ fontFamily: heavy, fontSize: 110, color: on ? K.yellow : K.black, textTransform: "uppercase" }}>{on ? "siguiendo" : "seguir"}</div>
      </div>
      <Icon name="hand" x={780} y={1080} size={200} color={K.black} at={s(0.8)} />
      <Label y={1300} size={56} color={K.black} at={v(3.2)}>
        falta la pieza que más falla
      </Label>
      <Sfx at={press} src="sfx/click_1.wav" vol={0.5} />
      <Sfx at={press + 2} src="sfx/notify_1.wav" vol={0.3} />
    </Flat>
  );
};

// ---------- 5. Three: return (surprise) ----------
const Return: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg={K.black}>
      <Slam y={560} size={230} color={K.pink} font="code" at={8}>
        return
      </Slam>
      <Label y={770} size={64} color={K.white} at={s(0.9)}>
        el jugo que sale
      </Label>
      <Glass x={540} y={1060} h={330} fill={interpolate(f, [s(1.0), s(2.2)], [0, 0.85], clamp)} color={K.white} />
    </Flat>
  );
};
const L_SUMAR: Tok[][] = [
  [["function", C_KW], [" "], ["sumar", C_FN], ["(a, b) {"]],
  [["  "], ["return", C_KW], [" a + b;"]],
  [["}"]],
];
const Devuelve: React.FC = () => {
  const f = useCurrentFrame();
  const out = s(1.2);
  return (
    <Flat bg="#16181E">
      <TCode lines={L_SUMAR} x={110} y={330} size={64} mark={[{ line: 1, from: 2, to: 8, at: 4, color: "rgba(255,122,168,0.3)" }]} />
      <div style={{ position: "absolute", left: 110, top: 760, fontFamily: code, fontWeight: 800, fontSize: 80, color: K.white, whiteSpace: "nowrap" }}>
        <span style={{ color: C_FN }}>sumar</span>(<span style={{ color: C_NUM }}>2</span>, <span style={{ color: C_NUM }}>3</span>)
      </div>
      {f >= out ? (
        <>
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path d="M 400 520 C 640 600, 700 700, 640 760" fill="none" stroke={K.yellow} strokeWidth={8} strokeDasharray={600} strokeDashoffset={interpolate(f, [out - 6, out], [600, 0], clamp)} strokeLinecap="round" />
          </svg>
          <Slam x={840} y={810} size={200} color={K.yellow} at={out}>
            5
          </Slam>
        </>
      ) : null}
      <Label y={1080} size={58} color={K.white} at={out + 6}>
        vuelve a quien la llamó
      </Label>
      <Sfx at={out} src="sfx/pop_3.wav" vol={0.4} />
    </Flat>
  );
};
const L_SIN: Tok[][] = [
  [["function", C_KW], [" "], ["sumar", C_FN], ["(a, b) {"]],
  [["  a + b;"]],
  [["}"]],
];
const SinReturn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg={K.red}>
      <Slam y={480} size={120} color={K.white}>
        si se te olvida
      </Slam>
      <div style={{ position: "absolute", left: 80, right: 80, top: 580, height: 330, background: "#16181E" }} />
      <TCode lines={L_SIN} x={120} y={610} size={60} />
      <div style={{ position: "absolute", left: 450, top: 712, fontFamily: code, fontSize: 48, color: GRAY, opacity: f < s(0.6) ? 1 : 0.35, textDecoration: f >= s(0.6) ? "line-through" : "none", textDecorationThickness: 6, textDecorationColor: K.red }}>
        ← return
      </div>
      <Slam y={1080} size={130} color={K.black} at={v(2.3)}>
        ningún error
      </Slam>
      <Label y={1220} size={54} color={K.white} at={v(2.6)}>
        el programa sigue como si nada
      </Label>
    </Flat>
  );
};
const ConSin: React.FC = () => {
  const f = useCurrentFrame();
  const und = v(0.8);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 800, background: K.green }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, height: 1120, background: K.black }} />
      <Slam y={300} size={110} color={K.white}>
        con return
      </Slam>
      <Consola file="con" h={171} w={760} x={500} y={420} />
      <Slam y={950} size={110} color={K.red} at={6}>
        sin return
      </Slam>
      <Consola file="sin" h={171} w={760} x={500} y={1060} />
      {f >= und ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={276} cy={1199} rx={112} ry={40} fill="none" stroke={K.yellow} strokeWidth={9} strokeDasharray={1400} strokeDashoffset={interpolate(f, [und, und + 10], [1400, 0], clamp)} />
        </svg>
      ) : null}
      <Sfx at={und} src="sfx/glitch_1.wav" vol={0.25} />
    </AbsoluteFill>
  );
};
const VasoVacio: React.FC = () => (
  <Flat bg="#16181E">
    <Glass x={540} y={560} h={360} fill={0} color={K.white} />
    <Label y={830} size={58} color={GRAY}>
      aquí no hay nada
    </Label>
    <Slam y={1010} size={120} color={K.white} at={3}>
      sin return =
    </Slam>
    <Slam y={1150} size={120} color={K.yellow} font="code" at={8}>
      undefined
    </Slam>
  </Flat>
);

// ---------- 6. The bridge: React ----------
const ContadorReact: React.FC = () => (
  <Flat bg="#20232A">
    <Label y={470} size={56} color="#61DAFB">
      el contador del video pasado
    </Label>
    <div style={{ position: "absolute", left: 540, top: 800, translate: "-50% -50%", background: "#FFFFFF", padding: 18, rotate: "-2deg", boxShadow: "0 24px 50px rgba(0,0,0,0.5)" }}>
      <Img src={staticFile("react/clics-3.png")} style={{ width: 640, display: "block" }} />
    </div>
    <Slam y={1180} size={120} color={K.white} at={s(0.7)}>
      ¿y este?
    </Slam>
  </Flat>
);
const EraFuncion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg={K.sky}>
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% -50%", fontFamily: code, fontWeight: 800, fontSize: 72, color: K.black, whiteSpace: "nowrap" }}>
        <span style={{ color: K.wine }}>function</span> Contador() {"{"}
      </div>
      {f >= s(0.4) ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={259} cy={522} rx={200} ry={70} fill="none" stroke={K.red} strokeWidth={10} strokeDasharray={1500} strokeDashoffset={interpolate(f, [s(0.4), s(0.75)], [1500, 0], clamp)} />
        </svg>
      ) : null}
      <Slam y={820} size={150} color={K.black} at={s(0.5)}>
        era una
      </Slam>
      <Slam y={990} size={170} color={K.white} at={s(0.8)} outline={K.black}>
        función
      </Slam>
    </Flat>
  );
};
const Flechita: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg="#16181E">
      <Label y={360} size={56} color={GRAY}>
        el botón
      </Label>
      <TCode lines={[[["onClick", K.purple], ["={"], ["() =>", K.yellow], [" "], ["setNumero", C_FN], ["(numero + "], ["1", C_NUM], [")}"]]]} x={64} y={470} size={40} mark={[{ line: 0, from: 9, to: 14, at: 4, color: "rgba(255,210,63,0.25)" }]} />
      {f >= 8 ? (
        <Label x={460} y={640} size={52} color={K.yellow}>
          ↑ la flechita
        </Label>
      ) : null}
      <Slam y={900} size={140} color={K.white} at={s(0.8)}>
        también es
      </Slam>
      <Slam y={1060} size={150} color={K.yellow} at={s(1.1)}>
        una función
      </Slam>
    </Flat>
  );
};

// ---------- 7. Gift: the 3 ways ----------
const TuRegalo: React.FC = () => (
  <Flat bg={K.yellow}>
    <Icon name="gift" y={600} size={340} color={K.black} />
    <Slam y={950} size={170} color={K.black} at={4}>
      tu regalo
    </Slam>
    <Sfx at={2} src="sfx/notify_2.wav" vol={0.3} />
  </Flat>
);
const FORMAS: { t: string; c: string; lines: Tok[][] }[] = [
  {
    t: "1 · declaración",
    c: K.sky,
    lines: [
      [["function", C_KW], [" "], ["sumar", C_FN], ["(a, b) {"]],
      [["  "], ["return", C_KW], [" a + b;"]],
      [["}"]],
    ],
  },
  {
    t: "2 · expresión",
    c: K.lime,
    lines: [
      [["const", C_KW], [" "], ["sumar", C_FN], [" = "], ["function", C_KW], [" (a, b) {"]],
      [["  "], ["return", C_KW], [" a + b;"]],
      [["};"]],
    ],
  },
  {
    t: "3 · flecha",
    c: K.orange,
    lines: [[["const", C_KW], [" "], ["sumar", C_FN], [" = (a, b) "], ["=>", K.yellow], [" a + b;"]]],
  },
];
const TresFormas: React.FC = () => {
  const f = useCurrentFrame();
  let y = 330;
  return (
    <Flat bg="#1D1F27">
      <div style={{ position: "absolute", left: 60, top: 190, fontFamily: heavy, fontSize: 76, color: K.white, textTransform: "uppercase", lineHeight: 1 }}>
        3 formas, <span style={{ color: K.yellow }}>mismo resultado</span>
      </div>
      {FORMAS.map((fm, i) => {
        const top = y;
        y += 70 + fm.lines.length * 52 + 30;
        return (
          <div key={fm.t} style={{ position: "absolute", left: 50, right: 50, top, borderTop: `6px solid ${fm.c}`, opacity: f >= 4 + i * 8 ? 1 : 0 }}>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: fm.c, marginTop: 10 }}>{fm.t}</div>
            <TCode lines={fm.lines} x={10} y={66} size={36} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 50, top: y + 6, fontFamily: sans, fontWeight: 700, fontSize: 34, color: GRAY, opacity: f >= 30 ? 1 : 0 }}>cada una por separado · probadas en el navegador:</div>
      {f >= 30 ? <Consola file="formas" h={339} w={560} x={330} y={y + 60} /> : null}
      <div style={{ position: "absolute", left: 640, top: y + 120, width: 380, fontFamily: heavy, fontSize: 84, color: K.yellow, textTransform: "uppercase", lineHeight: 1, opacity: f >= 40 ? 1 : 0, textAlign: "center" }}>
        las tres
        <br />
        dan 5
      </div>
    </Flat>
  );
};

// ---------- 8. Sale ----------
const TAREAS = ["facturar", "sacar cuentas", "recordatorios"];
const Tareas: React.FC = () => {
  const f = useCurrentFrame();
  const done = f >= s(1.8);
  return (
    <Flat bg={K.green}>
      <Label y={280} size={56} color={K.white}>
        las tareas de cada día
      </Label>
      {TAREAS.map((t, i) => {
        const at = 4 + i * 8;
        const p = interpolate(f, [at, at + 14], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
        return f >= at && p < 1 ? (
          <div key={t} style={{ position: "absolute", left: interpolate(p, [0, 1], [i % 2 ? 900 : 180, 540]), top: interpolate(p, [0, 1], [400 + i * 110, 820]), translate: "-50% -50%", scale: String(1 - p * 0.6), fontFamily: heavy, fontSize: 80, color: K.black, textTransform: "uppercase", whiteSpace: "nowrap" }}>
            {t}
          </div>
        ) : null;
      })}
      <Icon name="braces" y={860} size={340} color={K.white} width={8} />
      <Label y={1080} size={54} color={K.white} at={4}>
        una función
      </Label>
      {done ? <Icon name="check" y={1250} size={200} color={K.yellow} width={14} /> : null}
      <Sfx at={s(1.8)} src="sfx/pop_2.wav" vol={0.35} />
    </Flat>
  );
};
const MarcaMedida: React.FC = () => (
  <Flat bg={K.wine}>
    <div style={{ position: "absolute", left: 540, top: 440, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 30 }}>
      <TanoMark size={170} />
      <div style={{ fontFamily: heavy, fontSize: 150, color: K.white, textTransform: "uppercase" }}>TanoSoft</div>
    </div>
    <Slam y={760} size={140} color={K.white} at={s(0.5)} from="stretch">
      software
    </Slam>
    <Slam y={940} size={160} color={K.yellow} at={s(1.6)}>
      a tu medida
    </Slam>
  </Flat>
);
const SaleSolo: React.FC = () => {
  const f = useCurrentFrame();
  const day = Math.floor(f / 8) % 2;
  return (
    <Flat bg={K.blue}>
      <Icon name={day ? "moon" : "sun"} y={500} size={300} color={K.yellow} />
      <Slam y={820} size={120} color={K.white}>
        lo de todos los días
      </Slam>
      <Slam y={980} size={170} color={K.yellow} at={s(0.7)}>
        sale solo
      </Slam>
    </Flat>
  );
};

// ---------- 9. Next video + follow ----------
const Proximo: React.FC = () => (
  <Flat bg={K.black}>
    <Label y={330} size={58} color={GRAY}>
      en el próximo video
    </Label>
    <Icon name="tv" y={620} size={300} color={K.white} at={4} />
    <Slam y={900} size={200} color={K.yellow} at={s(0.8)}>
      1969
    </Slam>
    <Label y={1080} size={60} color={K.white} at={s(1.3)}>
      el primer mensaje de internet
    </Label>
  </Flat>
);
const PANTALLA = "#0B1A0E";
const VERDE = "#4BF07A";
const Login: React.FC = () => {
  const f = useCurrentFrame();
  const L = v(1.2);
  const O = L + 9;
  const crash = v(3.0);
  const typed = (f >= L ? "L" : "") + (f >= O ? "O" : "");
  const dead = f >= crash;
  const glitch = f >= crash && f < crash + 10;
  return (
    <Flat bg="#111">
      <div style={{ position: "absolute", left: 90, right: 90, top: 320, height: 760, background: dead && !glitch ? "#050505" : PANTALLA, borderRadius: 40, border: "16px solid #333", overflow: "hidden", translate: glitch ? `${Math.sin(f * 9) * 18}px 0` : "0 0" }}>
        {!dead || glitch ? (
          <div style={{ position: "absolute", left: 60, top: 80, fontFamily: code, fontWeight: 800, fontSize: 110, color: VERDE, textShadow: `0 0 18px ${VERDE}` }}>
            {"> "}
            {typed}
            <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0 }}>█</span>
          </div>
        ) : null}
        {!dead ? (
          <div style={{ position: "absolute", left: 60, top: 330, fontFamily: code, fontSize: 46, color: "rgba(75,240,122,0.55)" }}>iba a decir: LOGIN</div>
        ) : null}
        <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.25) 0 3px, transparent 3px 7px)" }} />
      </div>
      {dead && !glitch ? (
        <Slam y={1210} size={150} color={K.red}>
          se cayó
        </Slam>
      ) : null}
      {[L, O].map((t) => (
        <Sfx key={t} at={t} src="sfx/click_1.wav" vol={0.4} dur={8} />
      ))}
      <Sfx at={crash} src="sfx/glitch_1.wav" vol={0.4} />
    </Flat>
  );
};
const FinalSigue: React.FC = () => {
  const f = useCurrentFrame();
  const on = f >= s(1.4);
  return (
    <Flat bg={K.wine}>
      <div style={{ position: "absolute", left: 540, top: 470, translate: "-50% -50%", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <TanoMark size={220} />
        <div style={{ fontFamily: heavy, fontSize: 160, color: K.white, textTransform: "uppercase", lineHeight: 1 }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 46, color: K.white, whiteSpace: "nowrap", letterSpacing: 2 }}>TECNOLOGÍA Y PROGRAMACIÓN</div>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 56, color: K.yellow, whiteSpace: "nowrap" }}>Software a tu medida</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 1010, translate: "-50% -50%", background: on ? K.black : K.white, padding: "26px 80px", fontFamily: heavy, fontSize: 110, color: on ? K.yellow : K.black, textTransform: "uppercase" }}>{on ? "siguiendo" : "seguir"}</div>
      <Icon name="hand" x={760} y={1220} size={200} color={K.white} at={s(0.6)} />
      <Sfx at={s(1.4)} src="sfx/click_1.wav" vol={0.5} />
    </Flat>
  );
};

export const TanoFunciones = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-funciones",
  rate: 1.2,
  listOf: 3,
  giftStep: 7,
  music: "music/funky.mp3",
  cycle: ["cut", "zoom", "flash", "whip", "iris", "flip"],
  Num: CounterNumber,
  Badge: FlatBadge,
  steps: [
    { name: "Gancho", shots: shotsOf(0, [FotoCopias, Apilado, UnaVez, Funciones, RegaloHint], ["una", "Hay", "las", "Al"], "cut", ["cut", "zoom", "flash", "cut"]) },
    { name: "Qué es", shots: shotsOf(1, [FotoFresas, Maquina, TresPiezas], ["prendes", "Son"], "whip", ["cut", "zoom"]) },
    { name: "1 El nombre", n: 1, shots: shotsOf(2, [ElNombre, CodigoNombre, NoEjecuta, Apagada, Llamala], ["Escribes", "Ojo", "Como", "llamas"], "flash", ["cut", "zoom", "cut", "flash"]) },
    { name: "2 Los parámetros", n: 2, shots: shotsOf(3, [Parametros, ConsolaSaludar, MilUsos], ["Con", "o"], "whip", ["cut", "zoom"]) },
    { name: "Seguir", shots: [{ C: SeguirShot, t: "iris" }] },
    { name: "3 Return", n: 3, shots: shotsOf(5, [Return, Devuelve, SinReturn, ConSin, VasoVacio], ["Le", "Y", "responde", "aquí"], "zoom", ["cut", "flash", "cut", "cut"]) },
    { name: "El puente", shots: shotsOf(6, [ContadorReact, EraFuncion, Flechita], ["Ese", "Y"], "whip", ["cut", "zoom"]) },
    { name: "Regalo", hold: 90, shots: [{ C: TuRegalo, w: 36, t: "flip" }, { C: TresFormas, w: 268, t: "cut" }] },
    { name: "Venta", shots: shotsOf(8, [Tareas, MarcaMedida, SaleSolo], ["Así", "para"], "iris", ["cut", "zoom"]) },
    // frames: Iban ≈ 120, Sigue ≈ 258, then the 3 s of air
    {
      name: "Próximo y cierre",
      shots: [
        { C: Proximo, w: 120, t: "flash" },
        { C: Login, w: 138, t: "cut" },
        { C: FinalSigue, w: 144, t: "zoom" },
      ],
    },
  ],
});

// ---------- Thumbnail (also frame 0): the real blender photo + «DEJA DE COPIAR Y PEGAR» ----------
export const MiniFunciones: React.FC = () => (
  <AbsoluteFill>
    <Img src={pic("licuadora-mango.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 55%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0) 75%, rgba(0,0,0,0.55) 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, fontFamily: heavy, textTransform: "uppercase", lineHeight: 1 }}>
      <div style={{ background: K.black, color: K.white, fontSize: 150, padding: "8px 40px 14px", rotate: "-2deg" }}>deja de</div>
      <div style={{ background: K.yellow, color: K.black, fontSize: 210, padding: "8px 44px 16px", rotate: "1deg" }}>copiar</div>
      <div style={{ background: K.black, color: K.white, fontSize: 150, padding: "8px 40px 14px", rotate: "-1deg" }}>y pegar</div>
    </div>
    <div style={{ position: "absolute", left: 540, top: 1230, translate: "-50% -50%", background: "#16181E", padding: "14px 34px", fontFamily: code, fontWeight: 800, fontSize: 64, color: K.white, whiteSpace: "nowrap", rotate: "-3deg", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
      <span style={{ color: C_KW }}>function</span> <span style={{ color: C_FN }}>tuCodigo</span>()
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1580, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div style={{ fontFamily: heavy, fontSize: 64, color: K.white, textTransform: "uppercase", textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: K.yellow, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
