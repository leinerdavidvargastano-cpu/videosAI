// TanoSoft · "React: el secreto detrás de las interfaces interactivas" — STYLE B (papel recortado,
// stop-motion a 12 fps), 2026-12-03. Programming series. The hook and the thumbnail are a real photo
// of a paper web page (the user's image). The counter button is the REAL one: screenshots of the gift
// code running with React in the browser (Clics: 0 → 3). Gift: the useState counter, held 3 s+.
// Next video: las funciones (every React component is a JavaScript function).
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import voice from "../../voiceover-tanosoft-react.json";
import { arrowPath, circlePath, crossPath, Desk, Doodle, Emoji, hand, Hand, jit, marker, Note, P, Paper, PaperNumber, Stamp, Sticker, stopIn, Strip, Tape, useStop } from "../../estilos/papel";
import { mono, T, TanoMark } from "../gitgithub";
import { sans } from "../../fonts";
import { makeSerieVideo, SerieShot } from "./SerieTemplate";
import { TanoBugPapel, WineDesk } from "./transistor";

const s = (sec: number) => Math.round(sec * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pic = (f: string) => staticFile(`react/${f}`);
const REACT_DARK = "#20232A";

// "Gift at the end" sticky note, up in the top-right corner (free space in every shot of this video).
const BadgeArriba: React.FC = () => {
  const f = useCurrentFrame();
  const st = useStop();
  return (
    <div style={{ position: "absolute", right: 36, top: 92, width: 150, padding: "10px 6px", background: P.note, rotate: `${6 + jit("nb", st, 2) + (f % 90 < 15 ? Math.sin(f) * 6 : 0)}deg`, filter: "drop-shadow(5px 8px 5px rgba(0,0,0,0.3))", textAlign: "center", pointerEvents: "none" }}>
      <div style={{ fontSize: 54 }}>🎁</div>
      <div style={{ fontFamily: hand, fontSize: 34, color: P.ink, lineHeight: 1 }}>al final</div>
    </div>
  );
};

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
// Inside a scene the shots change with hard cuts; the scene itself enters with its own transition.
const shotsOf = (i: number, cs: React.FC[], marks: string[], enter: SerieShot["t"], inner: SerieShot["t"][] = []): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k], t: k === 0 ? enter : inner[k - 1] ?? "cut" }));
};

// ---------- Sounds placed inside a shot ----------
const Sfx: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.3 }) => (
  <Sequence from={at} durationInFrames={24} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);

// ---------- Environments ----------
// Wooden desk (hook), café table (explanation), cork (components), dark studio, beige sheet (gift).
const Madera: React.FC<{ children?: React.ReactNode; tone?: string }> = ({ children, tone = "#A8754A" }) => (
  <AbsoluteFill
    style={{
      background: `repeating-linear-gradient(92deg, rgba(60,30,10,0.10) 0px, rgba(60,30,10,0.10) 3px, transparent 3px, transparent 26px), repeating-linear-gradient(88deg, rgba(255,230,190,0.08) 0px, rgba(255,230,190,0.08) 9px, transparent 9px, transparent 71px), ${tone}`,
    }}
  >
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.30) 100%)" }} />
    {children}
  </AbsoluteFill>
);
const Cafe: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <Madera tone="#5E3B25">
    {/* coffee-cup rings left on the table */}
    <div style={{ position: "absolute", left: 820, top: 1320, width: 210, height: 210, borderRadius: "50%", border: "10px solid rgba(40,20,10,0.25)" }} />
    <div style={{ position: "absolute", left: -60, top: 230, width: 180, height: 180, borderRadius: "50%", border: "8px solid rgba(40,20,10,0.22)" }} />
    {children}
  </Madera>
);
const Estudio: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(rgba(97,218,251,0.07) 2px, transparent 2.5px) 0 0 / 28px 28px, #14161D` }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 38%, rgba(97,218,251,0.18) 0%, rgba(0,0,0,0) 60%)" }} />
    {children}
  </AbsoluteFill>
);

// ---------- Props ----------
const ReactLogo: React.FC<{ size: number; spin?: boolean }> = ({ size, spin }) => {
  const st = useStop();
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: REACT_DARK, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Img src={pic("react-logo.svg")} style={{ width: size * 0.78, height: size * 0.78 * (20.46 / 23), rotate: spin ? `${st * 3}deg` : undefined }} />
    </div>
  );
};

const Photo: React.FC<{ src: string; pos?: string; z0?: number; z1?: number; dx?: number; dy?: number; dur?: number; dim?: number }> = ({ src, pos = "50% 50%", z0 = 1.0, z1 = 1.15, dx = 0, dy = 0, dur = 80, dim = 0 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(z0 + (z1 - z0) * p), translate: `${dx * p}px ${dy * p}px`, filter: `brightness(${1 - dim})` }} />
    </AbsoluteFill>
  );
};

// A web page cut out of paper: browser bar on top, the content inside.
const Browser: React.FC<{ w: number; h: number; url?: string; children?: React.ReactNode; reload?: boolean }> = ({ w, h, url = "mitienda.com", children, reload }) => (
  <div style={{ width: w, height: h, background: "#FFFFFF", border: `6px solid ${P.ink}`, boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
    <div style={{ height: 64, background: "#E9E4DA", borderBottom: `5px solid ${P.ink}`, display: "flex", alignItems: "center", gap: 12, padding: "0 18px", flexShrink: 0 }}>
      {[P.red, P.yellow, P.green].map((c) => (
        <div key={c} style={{ width: 20, height: 20, borderRadius: "50%", background: c, border: `3px solid ${P.ink}` }} />
      ))}
      {reload ? <div style={{ fontFamily: marker, fontSize: 40, color: P.ink, marginLeft: 8 }}>⟳</div> : null}
      <div style={{ flex: 1, height: 36, background: "#FFFFFF", border: `3px solid ${P.ink}`, borderRadius: 18, fontFamily: hand, fontSize: 30, color: "#555", display: "flex", alignItems: "center", paddingLeft: 16 }}>{url}</div>
    </div>
    <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>{children}</div>
  </div>
);

const Btn: React.FC<{ text: string; bg?: string; size?: number; pressed?: boolean }> = ({ text, bg = T.wine, size = 52, pressed }) => (
  <div style={{ background: bg, color: "#FFFFFF", fontFamily: marker, fontSize: size, padding: "10px 34px 14px", border: `5px solid ${P.ink}`, borderRadius: 14, scale: pressed ? "0.9" : "1", boxShadow: pressed ? "none" : `0 8px 0 ${P.ink}`, translate: pressed ? "0 8px" : "0 0", whiteSpace: "nowrap" }}>
    {text}
  </div>
);

const Cart: React.FC<{ n: number; size?: number; bump?: boolean }> = ({ n, size = 120, bump }) => (
  <div style={{ position: "relative", fontSize: size, lineHeight: 1 }}>
    🛒
    <div style={{ position: "absolute", right: -size * 0.12, top: -size * 0.12, minWidth: size * 0.46, height: size * 0.46, borderRadius: size * 0.23, background: P.red, color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: size * 0.3, display: "flex", alignItems: "center", justifyContent: "center", border: `4px solid #FFFFFF`, scale: bump ? "1.35" : "1" }}>{n}</div>
  </div>
);

// Product card: the same component with different props.
const Producto: React.FC<{ e: string; name: string; price: string; w?: number; bg?: string }> = ({ e, name, price, w = 280, bg = "#FFFFFF" }) => (
  <div style={{ width: w, background: bg, border: `5px solid ${P.ink}`, padding: 16, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
    <div style={{ width: "100%", height: w * 0.55, background: "#DCEBF5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: w * 0.36 }}>{e}</div>
    <div style={{ fontFamily: marker, fontSize: w * 0.15, color: P.ink, lineHeight: 1.1 }}>{name}</div>
    <div style={{ fontFamily: hand, fontSize: w * 0.16, color: T.wine, lineHeight: 1 }}>{price}</div>
  </div>
);

// The REAL button: screenshots of the gift code running in the browser. `clicks` are the frames of
// each click; the number shown is how many clicks already happened.
const RealButton: React.FC<{ clicks: number[]; w?: number; start?: number }> = ({ clicks, w = 620, start = 0 }) => {
  const f = useCurrentFrame();
  const n = Math.min(3, start + clicks.filter((c) => f >= c).length);
  const pressed = clicks.some((c) => f >= c - 2 && f < c + 2);
  return (
    <div style={{ position: "relative", width: w, height: (w * 254) / 584 }}>
      <Img src={pic(`clics-${n}.png`)} style={{ width: w, height: (w * 254) / 584, scale: pressed ? "0.95" : "1", display: "block" }} />
      {clicks.map((c) => (
        <Sfx key={c} at={c} src="sfx/click_1.wav" vol={0.45} />
      ))}
    </div>
  );
};
// Paper hand (the pointing finger) that taps at each click frame.
const Tapper: React.FC<{ x: number; y: number; clicks: number[]; at?: number; size?: number }> = ({ x, y, clicks, at = 0, size = 170 }) => {
  const f = useCurrentFrame();
  const down = clicks.some((c) => f >= c - 3 && f < c + 2);
  if (f < at) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y + (down ? -34 : 0), translate: "-50% 0%", fontSize: size, lineHeight: 1, rotate: "-12deg", filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(8px 12px 6px rgba(0,0,0,0.35))" }}>
      👆
    </div>
  );
};

// ---------- The gift code, with indentation and colours ----------
const K = T.wine; // keywords
const F = P.blue; // functions
const S = P.green; // strings
const J = "#C8372A"; // JSX tag
const A = "#7B4FB8"; // attribute
const N = "#D9822B"; // numbers
type Tok = [string, string?];
const CODE: Tok[][] = [
  [["import", K], [" { "], ["useState", F], [" } "], ["from", K], [" "], ["'react'", S], [";"]],
  [],
  [["function", K], [" "], ["Contador", F], ["() {"]],
  [["  "], ["const", K], [" [numero, "], ["setNumero", F], ["] = "], ["useState", F], ["("], ["0", N], [");"]],
  [],
  [["  "], ["return", K], [" ("]],
  [["    <"], ["button", J], [" "], ["onClick", A], ["={() => "], ["setNumero", F], ["(numero + "], ["1", N], [")}>"]],
  [["      Clics: {numero}"]],
  [["    </"], ["button", J], [">"]],
  [["  );"]],
  [["}"]],
  [],
  [["export", K], [" "], ["default", K], [" Contador;"]],
];
const CodeLines: React.FC<{ lines: Tok[][]; size: number; at?: number; per?: number; mark?: number[]; markAt?: number; num?: boolean }> = ({ lines, size, at = 0, per = 5, mark = [], markAt = 0, num = true }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ fontFamily: mono, fontSize: size, lineHeight: 1.42, color: P.ink, whiteSpace: "pre" }}>
      {lines.map((ln, i) => {
        const show = f >= at + i * per;
        const hl = mark.includes(i) && f >= markAt;
        return (
          <div key={i} style={{ display: "flex", opacity: show ? 1 : 0, background: hl ? "rgba(255,210,63,0.75)" : undefined, marginLeft: -8, paddingLeft: 8 }}>
            {num ? <span style={{ width: size * 1.5, color: "#A99B88", flexShrink: 0 }}>{i + 1}</span> : null}
            <span>
              {ln.length === 0 ? " " : ln.map(([t, c], k) => (
                <span key={k} style={{ color: c ?? P.ink, fontWeight: c ? 700 : 400 }}>
                  {t}
                </span>
              ))}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// Red pin for the cork board.
const Pin: React.FC<{ x: number; y: number; color?: string }> = ({ x, y, color = P.red }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 38, height: 38, translate: "-50% -50%", borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, #fff 0 12%, ${color} 14%)`, filter: "drop-shadow(4px 8px 3px rgba(0,0,0,0.4))" }} />
);

// ---------- 1. Hook ----------
const FotoReal: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("papel-web.jpg")} pos="48% 50%" z0={1.0} z1={1.22} dx={-40} dy={-60} dur={80} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%)" }} />
    <Strip x={540} y={330} at={s(0.6)} size={74} rot={-3}>
      ¿cómo cambia?
    </Strip>
  </AbsoluteFill>
);
const Comprar: React.FC = () => {
  const f = useCurrentFrame();
  const click = s(1.0);
  const done = f >= click + 2;
  return (
    <Madera>
      <Sticker x={540} y={800} seed="cm" rot={-2}>
        <Browser w={880} h={940}>
          <div style={{ padding: 30, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
            <div style={{ alignSelf: "stretch", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontFamily: marker, fontSize: 52, color: T.wine }}>Mi tienda</div>
              <Cart n={done ? 1 : 0} size={110} bump={f >= click + 2 && f < click + 8} />
            </div>
            <Producto e="👟" name="Tenis" price="$120.000" w={420} />
            <Btn text="COMPRAR" size={62} pressed={f >= click - 2 && f < click + 4} />
          </div>
        </Browser>
      </Sticker>
      <Tapper x={700} y={1080} clicks={[click]} at={s(0.3)} />
      {done ? (
        <Hand x={260} y={260} at={click + 4} size={64} color="#FFFFFF" font="hand" rot={-4}>
          ¡cambió al instante!
        </Hand>
      ) : null}
      <Sfx at={click} src="sfx/click_1.wav" vol={0.5} />
      <Sfx at={click + 2} src="sfx/pop_1.wav" vol={0.4} />
    </Madera>
  );
};
const SinRecargar: React.FC = () => (
  <Madera tone="#8E6242">
    <Sticker x={540} y={700} seed="sr" rot={3}>
      <div style={{ width: 420, height: 420, borderRadius: "50%", background: "#FFFFFF", border: `8px solid ${P.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: marker, fontSize: 300, color: P.ink, lineHeight: 1 }}>⟳</div>
    </Sticker>
    <Doodle d={crossPath(540, 700, 2.6)} at={s(0.3)} color={P.red} width={22} />
    <Strip x={540} y={1110} at={s(0.5)} size={70} rot={-2} bg={P.yellow}>
      sin recargar la página
    </Strip>
  </Madera>
);
// Paper bits flying away from the middle, in stop-motion steps.
const Bits: React.FC<{ at?: number }> = ({ at = 0 }) => {
  const st = useStop();
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = Math.min(1, (st - Math.floor((at * 12) / 30) * 2.5) / 30);
  return (
    <>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + 0.3;
        const r = 120 + k * 520;
        const c = [P.red, P.yellow, P.blue, P.green, "#FFFFFF", "#61DAFB"][i % 6];
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * r, top: 760 + Math.sin(a) * r * 1.1, width: 60, height: 40, background: c, rotate: `${i * 47 + st * 6}deg`, filter: "drop-shadow(4px 6px 3px rgba(0,0,0,0.35))", opacity: 1 - k * 0.3 }} />;
      })}
    </>
  );
};
const QueEsReact: React.FC = () => (
  <Desk name="noche">
    <Bits at={0} />
    <Sticker x={540} y={760} seed="qr" scale={1}>
      <ReactLogo size={420} spin />
    </Sticker>
    <Strip x={540} y={330} at={s(0.2)} size={110} rot={-3}>
      ¿QUÉ ES REACT?
    </Strip>
    <Sfx at={2} src="sfx/pop_2.wav" vol={0.35} />
  </Desk>
);
const RegaloHint: React.FC = () => (
  <Madera>
    <Paper x={540} y={420} w={760} h={560} rot={-3} seed="rh" pad={40} bg={T.beige}>
      <div style={{ fontFamily: mono, fontSize: 40, color: P.ink, lineHeight: 1.5, filter: "blur(7px)" }}>
        {"import { useState }…\nfunction Contador() {\n  const [numero, …\n  return ( <button…"}
      </div>
    </Paper>
    <Emoji e="🎁" x={540} y={640} at={s(0.3)} size={230} seed="rh2" bob={6} />
    <Note x={540} y={1050} at={s(0.6)} rot={2} size={62} w={720}>
      al final: el código de tu primer contador
    </Note>
  </Madera>
);

// ---------- 2. The explanation (café table) ----------
const Biblioteca: React.FC = () => (
  <Cafe>
    <Emoji e="☕" x={860} y={1250} size={170} seed="bb0" rot={8} />
    <Sticker x={540} y={560} seed="bb">
      <ReactLogo size={360} />
    </Sticker>
    <Note x={540} y={850} at={s(0.3)} rot={-2} size={66} w={760} bg="#FFFFFF">
      biblioteca de JavaScript
    </Note>
    <Hand x={300} y={1180} at={s(1.0)} size={58} color="#F6E7CF" font="hand" rot={-5}>
      no es un lenguaje
    </Hand>
  </Cafe>
);
const Desarmada: React.FC = () => {
  const cards: { label: string; x: number; y: number; r: number; w: number; h: number; art: React.ReactNode }[] = [
    { label: "encabezado", x: 490, y: 290, r: -3, w: 740, h: 170, art: <div style={{ fontFamily: marker, fontSize: 50, color: T.wine }}>Mi tienda 🛒</div> },
    { label: "menú", x: 270, y: 520, r: 5, w: 400, h: 230, art: <div style={{ fontFamily: hand, fontSize: 44, lineHeight: 1.1 }}>Inicio · Ropa · Ayuda</div> },
    { label: "botón", x: 790, y: 520, r: -6, w: 360, h: 230, art: <Btn text="Comprar" size={44} /> },
    { label: "imagen", x: 300, y: 860, r: -4, w: 420, h: 300, art: <div style={{ fontSize: 130 }}>🏞️</div> },
    { label: "productos", x: 780, y: 880, r: 4, w: 400, h: 330, art: <div style={{ fontSize: 90 }}>👕🧢</div> },
  ];
  return (
    <Cafe>
      {cards.map((c, i) => (
        <Paper key={c.label} x={c.x} y={c.y - c.h / 2} w={c.w} h={c.h} rot={c.r} at={i * 4} seed={`ds${i}`} pad={14} tape={i % 2 === 0}>
          <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
            {c.art}
            <div style={{ fontFamily: marker, fontSize: 30, color: "#FFFFFF", background: P.ink, padding: "2px 12px" }}>{c.label}</div>
          </div>
        </Paper>
      ))}
      <Hand x={540} y={1250} at={s(0.9)} size={84} color={P.yellow}>
        componentes
      </Hand>
      <Sfx at={0} src="sfx/swipe_1.wav" vol={0.25} />
    </Cafe>
  );
};
// Puzzle piece: square with a knob on the right and one at the bottom.
const piecePath = (sz: number, right: boolean, bottom: boolean) => {
  const k = sz * 0.17;
  const m = sz / 2;
  return [
    `M 0 0 H ${sz}`,
    right ? `V ${m - k} a ${k} ${k} 0 1 1 0 ${2 * k} V ${sz}` : `V ${sz}`,
    bottom ? `H ${m + k} a ${k} ${k} 0 1 1 ${-2 * k} 0 H 0` : `H 0`,
    "Z",
  ].join(" ");
};
const Rompecabezas: React.FC = () => {
  const st = useStop();
  const join = interpolate(st, [5, 40], [1, 0], clamp);
  const sz = 330;
  const pieces = [
    { c: P.red, label: "menú", gx: 0, gy: 0, ox: -160, oy: -180, r: -14 },
    { c: P.blue, label: "botón", gx: 1, gy: 0, ox: 170, oy: -150, r: 12 },
    { c: P.green, label: "productos", gx: 0, gy: 1, ox: -150, oy: 200, r: 10 },
    { c: P.yellow, label: "carrito", gx: 1, gy: 1, ox: 180, oy: 170, r: -9 },
  ];
  const fitted = join === 0;
  return (
    <Cafe>
      {[...pieces].reverse().map((p) => (
        <div key={p.label} style={{ position: "absolute", left: 540 - sz + p.gx * sz + p.ox * join, top: 760 - sz + p.gy * sz + p.oy * join, rotate: `${p.r * join}deg`, filter: "drop-shadow(8px 12px 6px rgba(0,0,0,0.35))" }}>
          <svg width={sz * 1.2} height={sz * 1.2} style={{ overflow: "visible" }}>
            <path d={piecePath(sz, p.gx === 0, p.gy === 0)} fill={p.c} stroke={P.ink} strokeWidth={5} />
            <text x={sz / 2} y={sz / 2 + 16} textAnchor="middle" fontFamily={marker} fontSize={44} fill={p.c === P.yellow ? P.ink : "#FFFFFF"}>
              {p.label}
            </text>
          </svg>
        </div>
      ))}
      <Note x={520} y={240} rot={-2} size={60} w={700}>
        tu página = un rompecabezas
      </Note>
      {fitted ? <Stamp x={800} y={1210} at={s(1.45)} text="¡encaja!" color={P.yellow} size={70} rot={-8} /> : null}
      <Sfx at={s(1.4)} src="sfx/pop_3.wav" vol={0.35} />
    </Cafe>
  );
};
const Armada: React.FC = () => (
  <Cafe>
    <Sticker x={540} y={600} seed="ar" rot={-2}>
      <Browser w={760} h={700}>
        <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ background: P.red, color: "#FFFFFF", fontFamily: marker, fontSize: 34, padding: "8px 16px" }}>Inicio · Ropa · Ayuda</div>
          <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
            <Producto e="👕" name="Camiseta" price="$45.000" w={220} />
            <Producto e="🧢" name="Gorra" price="$30.000" w={220} />
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 30, alignItems: "center" }}>
            <Btn text="Comprar" size={40} bg={P.blue} />
            <Cart n={2} size={80} />
          </div>
        </div>
      </Browser>
    </Sticker>
    <Strip x={540} y={1080} at={s(0.5)} size={62} rot={-2} bg="#FFFFFF">
      REACT =
    </Strip>
    <Strip x={540} y={1200} at={s(0.8)} size={58} rot={2} bg={P.yellow}>
      COMPONENTES REUTILIZABLES
    </Strip>
  </Cafe>
);

// ---------- 3. Components (cork board) ----------
const Etiqueta: React.FC<{ x: number; y: number; text: string; at?: number; rot?: number }> = ({ x, y, text, at = 0, rot = -3 }) => (
  <Strip x={x} y={y} at={at} size={46} rot={rot} bg={P.ink} color="#61DAFB">
    {text}
  </Strip>
);
const CompBoton: React.FC = () => (
  <Desk name="corcho">
    <Paper x={540} y={420} w={640} h={420} rot={-2} seed="cb" pad={30} tape={false}>
      <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Btn text="Comprar" size={80} />
      </div>
    </Paper>
    <Pin x={540} y={440} />
    <Etiqueta x={540} y={950} text="<Boton />" at={s(0.4)} />
    <Hand x={540} y={1130} at={s(0.8)} size={70} color="#FFFFFF" font="hand">
      un componente
    </Hand>
  </Desk>
);
const CompTarjetaMenu: React.FC = () => (
  <Desk name="corcho">
    <Paper x={300} y={330} w={420} h={560} rot={-4} seed="ct" pad={20} tape={false}>
      <Producto e="👕" name="Camiseta" price="$45.000" w={380} />
    </Paper>
    <Pin x={300} y={350} />
    <Etiqueta x={300} y={960} text="<Tarjeta />" at={s(0.3)} rot={-4} />
    <Paper x={780} y={420} w={420} h={430} rot={5} seed="cm2" at={s(0.7)} pad={26} tape={false}>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {["Inicio", "Ropa", "Ayuda"].map((m) => (
          <div key={m} style={{ fontFamily: marker, fontSize: 46, color: "#FFFFFF", background: P.red, padding: "6px 18px" }}>
            {m}
          </div>
        ))}
      </div>
    </Paper>
    <Pin x={780} y={440} color={P.blue} />
    <Etiqueta x={780} y={940} text="<Menu />" at={s(1.1)} rot={4} />
  </Desk>
);
// A rubber stamp prints the SAME card three times; only the data changes.
const Sello: React.FC = () => {
  const f = useCurrentFrame();
  const hits = [s(0.4), s(1.2), s(2.0)];
  const items = [
    { e: "👕", n: "Camiseta", p: "$45.000", x: 220 },
    { e: "🧢", n: "Gorra", p: "$30.000", x: 540 },
    { e: "👟", n: "Tenis", p: "$120.000", x: 860 },
  ];
  const cur = hits.filter((h) => f >= h).length;
  const nextX = items[Math.min(cur, 2)].x;
  const lift = hits.some((h) => f >= h - 4 && f < h) ? 0 : 1;
  return (
    <Desk name="corcho">
      {items.map((it, i) =>
        f >= hits[i] ? (
          <div key={it.n} style={{ position: "absolute", left: it.x, top: 760, translate: "-50% -50%", rotate: `${(i - 1) * 3}deg`, filter: "drop-shadow(6px 10px 6px rgba(0,0,0,0.3))" }}>
            <Producto e={it.e} name={it.n} price={it.p} w={290} />
          </div>
        ) : null,
      )}
      {cur < 3 || f < hits[2] + 8 ? (
        <div style={{ position: "absolute", left: cur < 3 ? nextX : items[2].x, top: 380 + (lift ? -120 : 0), translate: "-50% 0%", display: "flex", flexDirection: "column", alignItems: "center", filter: "drop-shadow(8px 14px 8px rgba(0,0,0,0.4))" }}>
          <div style={{ width: 90, height: 150, background: "#8B5A2B", borderRadius: "40px 40px 10px 10px", border: `5px solid ${P.ink}` }} />
          <div style={{ width: 300, height: 70, background: P.ink, borderRadius: 10, color: "#61DAFB", fontFamily: mono, fontSize: 34, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{"<Tarjeta />"}</div>
        </div>
      ) : null}
      <Hand x={540} y={1180} at={hits[2] + 6} size={70} color={P.yellow}>
        el mismo componente
      </Hand>
      {hits.map((h) => (
        <Sfx key={h} at={h} src="sfx/impact_1.wav" vol={0.25} />
      ))}
    </Desk>
  );
};
const UnaPieza: React.FC = () => (
  <Desk name="corcho">
    <Paper x={540} y={320} w={520} h={400} rot={3} seed="up" pad={20}>
      <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width={300} height={300} style={{ overflow: "visible" }}>
          <path d={piecePath(240, true, true)} transform="translate(20 20)" fill={P.blue} stroke={P.ink} strokeWidth={6} />
        </svg>
      </div>
    </Paper>
    <Strip x={540} y={900} at={s(0.2)} size={62} rot={-2}>
      UN COMPONENTE =
    </Strip>
    <Strip x={540} y={1030} at={s(0.5)} size={56} rot={2} bg={P.yellow}>
      UNA PIEZA DE TU INTERFAZ
    </Strip>
  </Desk>
);

// ---------- Follow (mid-video) ----------
const Hilo: React.FC = () => {
  const f = useCurrentFrame();
  const press = s(1.6);
  const on = f >= press;
  return (
    <Desk name="menta">
      <Emoji e="🧶" x={220} y={330} size={190} seed="hl" rot={-10} />
      <Doodle d="M 280 380 C 520 300, 300 650, 560 620 S 760 820, 620 930" at={s(0.1)} color={P.red} width={9} dur={14} />
      <Paper x={540} y={940} w={760} h={360} rot={-2} seed="hl2" pad={34}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <TanoMark size={110} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: marker, fontSize: 64, color: P.ink, lineHeight: 1 }}>TanoSoft</div>
            <div style={{ fontFamily: hand, fontSize: 46, color: T.wine }}>falta lo mejor</div>
          </div>
        </div>
        <div style={{ marginTop: 26, background: on ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 60, textAlign: "center", padding: "12px 0", scale: f >= press - 2 && f < press + 3 ? "0.94" : "1" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Tapper x={760} y={1180} clicks={[press]} at={s(0.6)} />
      <Sfx at={press} src="sfx/click_1.wav" vol={0.5} />
      <Sfx at={press + 2} src="sfx/notify_1.wav" vol={0.3} />
    </Desk>
  );
};

// ---------- 4. Props and State ----------
const PropsSobre: React.FC = () => (
  <Desk name="cuadricula">
    <Sticker x={540} y={330} seed="ps" rot={-4}>
      <div style={{ width: 300, height: 190, background: "#F1E3D3", border: `5px solid ${P.ink}`, position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 18, boxSizing: "border-box" }}>
        <svg width={300} height={110} style={{ position: "absolute", left: -5, top: -5 }}>
          <path d="M 0 0 L 150 100 L 300 0" fill="none" stroke={P.ink} strokeWidth={5} />
        </svg>
        <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 44, color: T.wine }}>props</div>
      </div>
    </Sticker>
    <Doodle d={arrowPath(420, 450, 280, 640, -40)} at={s(0.4)} color={P.ink} width={9} />
    <Doodle d={arrowPath(660, 450, 800, 640, 40)} at={s(0.5)} color={P.ink} width={9} />
    <Paper x={270} y={660} w={380} h={500} rot={-3} seed="pa" at={s(0.6)} pad={14} tape={false}>
      <Producto e="🧢" name="Gorra" price="$30.000" w={350} />
    </Paper>
    <Paper x={810} y={660} w={380} h={500} rot={3} seed="pb" at={s(0.75)} pad={14} tape={false}>
      <Producto e="👟" name="Tenis" price="$120.000" w={350} />
    </Paper>
    <Strip x={540} y={1260} at={s(1.6)} size={64} rot={-2} bg={P.yellow}>
      PROPS = INFORMACIÓN
    </Strip>
  </Desk>
);
const StateNota: React.FC = () => {
  const st = useStop();
  const n = 1 + (Math.floor(st / 12) % 3);
  return (
    <Desk name="cuadricula">
      <Note x={540} y={250} rot={-2} size={62} w={700}>
        la memoria del componente
      </Note>
      <Sticker x={540} y={720} seed="sn">
        <div style={{ width: 340, height: 340, background: "#FFFFFF", border: `8px solid ${P.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 240, color: T.wine }}>{n}</div>
      </Sticker>
      <Strip x={540} y={1160} at={s(0.3)} size={60} rot={2} bg={P.red} color="#FFFFFF">
        STATE = DATOS QUE CAMBIAN
      </Strip>
    </Desk>
  );
};
const Vitrina: React.FC = () => (
  <Desk name="azul">
    <Sticker x={540} y={700} seed="vt" rot={1}>
      <Browser w={960} h={760} url="mitienda.com/ropa">
        <div style={{ padding: 22, display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { e: "👕", n: "Camiseta", p: "$45.000" },
            { e: "🧢", n: "Gorra", p: "$30.000" },
            { e: "👟", n: "Tenis", p: "$120.000" },
          ].map((it) => (
            <Producto key={it.n} e={it.e} name={it.n} price={it.p} w={280} />
          ))}
        </div>
        <div style={{ position: "absolute", bottom: 30, left: 0, right: 0, textAlign: "center", fontFamily: mono, fontSize: 32, fontWeight: 700, color: P.blue }}>{"<Tarjeta nombre=… precio=… />"}</div>
      </Browser>
    </Sticker>
    <Hand x={540} y={1200} at={s(0.6)} size={66} color="#FFFFFF" font="hand">
      un componente, tres productos
    </Hand>
  </Desk>
);
const Carrito: React.FC = () => {
  const f = useCurrentFrame();
  const clicks = [s(0.6), s(1.3)];
  const n = 1 + clicks.filter((c) => f >= c + 1).length;
  const bump = clicks.some((c) => f >= c + 1 && f < c + 6);
  return (
    <Desk name="rosa">
      <Sticker x={540} y={640} seed="cr">
        <div style={{ width: 860, background: "#FFFFFF", border: `6px solid ${P.ink}`, padding: 30, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 30 }}>
          <Producto e="🧢" name="Gorra" price="$30.000" w={300} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
            <Cart n={n} size={130} bump={bump} />
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 90, color: P.ink, width: 80, textAlign: "center" }}>{n}</div>
              <Btn text="+" size={80} bg={P.green} pressed={clicks.some((c) => f >= c - 2 && f < c + 3)} />
            </div>
          </div>
        </div>
      </Sticker>
      <Tapper x={810} y={930} clicks={clicks} at={s(0.2)} />
      {clicks.map((c) => (
        <React.Fragment key={c}>
          <Sfx at={c} src="sfx/click_1.wav" vol={0.45} />
          <Sfx at={c + 1} src="sfx/pop_1.wav" vol={0.3} />
        </React.Fragment>
      ))}
      <Hand x={540} y={1250} at={s(1.9)} size={70} color={P.ink}>
        el carrito se actualiza
      </Hand>
    </Desk>
  );
};

// ---------- 5. The surprising moment (dark studio) ----------
const Interesante: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("escritorio.jpg")} pos="50% 40%" z0={1.05} z1={1.25} dur={50} dim={0.1} />
    <Stamp x={540} y={1180} at={s(0.4)} text="LO INTERESANTE" color={P.yellow} size={84} rot={-6} />
  </AbsoluteFill>
);
const ClicReal: React.FC = () => {
  const clicks = [s(0.4), s(1.0), s(1.6)];
  return (
    <Estudio>
      <Note x={540} y={260} rot={-2} size={56} w={640} bg="#FFFFFF">
        el contador real, en el navegador
      </Note>
      <div style={{ position: "absolute", left: 540, top: 720, translate: "-50% -50%" }}>
        <RealButton clicks={clicks} w={720} />
      </div>
      <Tapper x={820} y={880} clicks={clicks} at={0} />
      <Hand x={540} y={1210} at={s(0.5)} size={70} color="#61DAFB" font="hand">
        cada clic cambia el estado
      </Hand>
    </Estudio>
  );
};
const SPLIT: Tok[][] = [CODE[3].slice(1), CODE[6].map(([t, c], i) => [i === 0 ? "<" : t, c] as Tok), CODE[7].map(([t]) => [t.replace(/^ {4}/, "")] as Tok), CODE[8].map(([t, c], i) => [i === 0 ? "</" : t, c] as Tok)];
const Dividida: React.FC = () => {
  const f = useCurrentFrame();
  const clicks = [s(1.2), s(2.0), s(2.8)];
  return (
    <Estudio>
      {/* top: the code */}
      <div style={{ position: "absolute", left: 40, right: 40, top: 230, height: 520, background: T.beige, padding: "34px 30px", boxSizing: "border-box", rotate: "-1deg", filter: "drop-shadow(8px 14px 8px rgba(0,0,0,0.5))" }}>
        <div style={{ fontFamily: hand, fontSize: 44, color: T.wine, marginBottom: 14 }}>el código</div>
        <CodeLines lines={SPLIT} size={33} num={false} mark={[0, 1]} markAt={s(0.5)} per={0} />
        <Tape x={500} y={-16} rot={-3} w={200} />
      </div>
      {/* bottom: the page */}
      <div style={{ position: "absolute", left: 40, right: 40, top: 830, height: 520, background: "#FFFFFF", boxSizing: "border-box", rotate: "1deg", filter: "drop-shadow(8px 14px 8px rgba(0,0,0,0.5))", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 28 }}>
        <div style={{ fontFamily: hand, fontSize: 44, color: T.wine, marginBottom: 20 }}>la pantalla</div>
        <RealButton clicks={clicks} w={560} />
      </div>
      <Tapper x={790} y={1150} clicks={clicks} at={s(0.8)} size={150} />
      <div style={{ position: "absolute", left: 650, top: 770, rotate: "-4deg", background: "#61DAFB", color: REACT_DARK, fontFamily: marker, fontSize: 40, padding: "6px 20px", filter: "drop-shadow(6px 8px 5px rgba(0,0,0,0.4))", opacity: stopIn(f, s(1.3), 4) }}>
        vuelve a renderizar
      </div>
      <Doodle d="M 600 740 Q 560 790 600 840" at={s(1.3)} color="#61DAFB" width={8} />
    </Estudio>
  );
};
const Regla: React.FC = () => (
  <Estudio>
    <Strip x={540} y={420} at={0} size={70} rot={-3} bg={P.yellow}>
      CAMBIAS EL ESTADO
    </Strip>
    <Doodle d="M 540 520 V 700 M 490 650 L 540 700 L 590 650" at={s(0.4)} color="#FFFFFF" width={14} />
    <Sticker x={540} y={800} at={s(0.5)} seed="rg">
      <ReactLogo size={180} spin />
    </Sticker>
    <Strip x={540} y={1020} at={s(0.8)} size={54} rot={2} bg="#FFFFFF">
      REACT ACTUALIZA LA INTERFAZ
    </Strip>
    <Hand x={540} y={1200} at={s(1.6)} size={64} color="#61DAFB" font="hand">
      interfaces que responden a ti
    </Hand>
  </Estudio>
);

// ---------- 6. Gift (beige sheet on a desk) ----------
const RegaloAbre: React.FC = () => {
  const f = useCurrentFrame();
  const open = stopIn(f, s(0.3), 6);
  return (
    <Madera tone="#9C6B43">
      <div style={{ position: "absolute", left: 540, top: 700, translate: "-50% -50%", filter: "drop-shadow(8px 14px 8px rgba(0,0,0,0.3))" }}>
        <svg width={700} height={480} viewBox="0 0 350 240" style={{ overflow: "visible" }}>
          <rect x={0} y={40} width={350} height={200} fill={T.beige} />
          <path d={`M0 40 L175 ${40 + 120 * (1 - 2 * open)} L350 40 Z`} fill="#DCC6A6" stroke={P.ink} strokeWidth={4} />
          <path d="M0 240 L175 130 L350 240" fill="none" stroke={P.ink} strokeWidth={4} />
        </svg>
      </div>
      <Emoji e="🎁" x={540} y={560 - open * 160} at={s(0.4)} size={200} seed="ra" />
      <Hand x={540} y={1160} at={s(0.2)} size={100} color="#FFFFFF">
        tu regalo
      </Hand>
    </Madera>
  );
};
const Codigo: React.FC = () => {
  const f = useCurrentFrame();
  const typeAt = 4;
  const per = 6;
  const clicks = [s(3.4), s(4.0), s(4.6)];
  return (
    <Madera tone="#9C6B43">
      <div style={{ position: "absolute", left: 30, right: 30, top: 200, height: 780, background: T.beige, padding: "30px 26px", boxSizing: "border-box", rotate: "-0.6deg", filter: "drop-shadow(10px 16px 10px rgba(0,0,0,0.4))" }}>
        <div style={{ fontFamily: marker, fontSize: 44, color: T.wine, marginBottom: 10 }}>Contador.jsx</div>
        <CodeLines lines={CODE} size={31} at={typeAt} per={per} />
        <Tape x={510} y={-16} rot={-3} w={220} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1150, translate: "-50% -50%", opacity: f >= s(2.8) ? 1 : 0, rotate: "1.5deg", background: "#FFFFFF", padding: 16, filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.35))" }}>
        <RealButton clicks={clicks} w={480} />
      </div>
      <Tapper x={700} y={1240} clicks={clicks} at={s(3.0)} size={140} />
      <Note x={880} y={1010} at={s(5.2)} rot={8} size={44} w={260}>
        guárdalo 📌
      </Note>
      <Sequence from={typeAt} durationInFrames={CODE.length * per} layout="none">
        <Audio src={staticFile("sfx/typing_1.wav")} volume={0.25} />
      </Sequence>
    </Madera>
  );
};

// ---------- 7. Sale and closing ----------
const Plataformas: React.FC = () => {
  const f = useCurrentFrame();
  const fold = stopIn(f, 0, 10);
  const apps: { t: string; e: string; c: string }[] = [
    { t: "Tienda virtual", e: "🛍️", c: P.blue },
    { t: "Panel administrativo", e: "📊", c: P.green },
    { t: "App empresarial", e: "🏢", c: T.wine },
  ];
  return (
    <Desk name="kraft">
      {/* the loose paper cards fold together… */}
      {[P.red, P.yellow, P.blue, P.green].map((c, i) => (
        <div key={c} style={{ position: "absolute", left: 540 + (i - 1.5) * 200 * (1 - fold), top: 300 + (i % 2) * 60 * (1 - fold), width: 170, height: 120, translate: "-50% -50%", background: c, border: `4px solid ${P.ink}`, rotate: `${(i - 1.5) * 20 * (1 - fold)}deg`, scale: String(1 - fold * 0.5), opacity: 1 - fold }} />
      ))}
      {/* …into real platforms */}
      {apps.map((a, i) => (
        <Paper key={a.t} x={540} y={300 + i * 330} w={820} h={280} rot={i % 2 ? 2 : -2} at={s(0.6) + i * 9} seed={`pl${i}`} pad={22} tape={i === 0}>
          <div style={{ display: "flex", alignItems: "center", gap: 26, height: "100%" }}>
            <div style={{ width: 200, height: 200, background: a.c, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, border: `5px solid ${P.ink}` }}>{a.e}</div>
            <div style={{ fontFamily: marker, fontSize: 54, color: P.ink, lineHeight: 1.05 }}>{a.t}</div>
          </div>
        </Paper>
      ))}
      <Hand x={800} y={1310} at={s(2.4)} size={48} color={P.ink} font="hand" rot={-3}>
        (ejemplos)
      </Hand>
    </Desk>
  );
};
const ATuMedida: React.FC = () => (
  <Desk name="verde">
    {/* tailor's tape measure across the desk */}
    <div style={{ position: "absolute", left: -40, right: -40, top: 520, height: 110, rotate: "-8deg", background: P.yellow, borderTop: `4px solid ${P.ink}`, borderBottom: `4px solid ${P.ink}`, display: "flex", filter: "drop-shadow(6px 10px 6px rgba(0,0,0,0.35))" }}>
      {Array.from({ length: 23 }, (_, i) => (
        <div key={i} style={{ flex: 1, borderLeft: `3px solid ${P.ink}`, fontFamily: hand, fontSize: 34, color: P.ink, paddingLeft: 6 }}>{i}</div>
      ))}
    </div>
    <Strip x={540} y={860} at={s(0.3)} size={74} rot={-2} bg="#FFFFFF">
      SOFTWARE A TU MEDIDA
    </Strip>
    <Note x={540} y={1020} at={s(0.8)} rot={3} size={58} w={720}>
      pensado para tu negocio
    </Note>
  </Desk>
);
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  const st = useStop();
  const press = s(1.8);
  return (
    <WineDesk>
      <Paper x={540} y={330} w={800} h={700} rot={-2} seed="sg" pad={40}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, justifyContent: "center" }}>
          <TanoMark size={150} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: marker, fontSize: 80, color: P.ink, lineHeight: 1 }}>TanoSoft</div>
            <div style={{ fontFamily: hand, fontSize: 50, color: T.wine }}>Software a tu medida</div>
          </div>
        </div>
        <div style={{ fontFamily: hand, fontSize: 62, textAlign: "center", marginTop: 46, lineHeight: 1.05 }}>programación que transforma tus ideas</div>
        <div style={{ marginTop: 40, background: f >= press ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 70, textAlign: "center", padding: "18px 0", rotate: `${jit("sgb", st, 1)}deg` }}>{f >= press ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Tapper x={720} y={1080} clicks={[press]} at={s(0.8)} />
      <Sfx at={press} src="sfx/click_1.wav" vol={0.5} />
    </WineDesk>
  );
};
const Proximo: React.FC = () => (
  <Desk name="noche">
    <Note x={540} y={250} rot={-3} size={62} w={620}>
      en el próximo video
    </Note>
    <Strip x={540} y={500} at={s(0.4)} size={110} rot={-2} bg={P.yellow}>
      LAS FUNCIONES
    </Strip>
    <Paper x={540} y={700} w={860} h={250} rot={2} seed="px" at={s(1.2)} pad={30} bg={T.beige}>
      <div style={{ fontFamily: mono, fontSize: 52, fontWeight: 700, whiteSpace: "nowrap" }}>
        <span style={{ color: K }}>function</span> <span style={{ color: F }}>Contador</span>
        <span style={{ color: P.ink }}>() {"{"}</span>
      </div>
    </Paper>
    <Doodle d={circlePath(265, 768, 150, 58)} at={s(1.8)} color={P.red} width={10} />
    <Hand x={540} y={1170} at={s(2.2)} size={62} color="#FFFFFF" font="hand">
      cada componente es una función
    </Hand>
  </Desk>
);
const Cierre: React.FC = () => (
  <WineDesk>
    <Sticker x={540} y={520} seed="ci">
      <TanoMark size={280} />
    </Sticker>
    <Strip x={540} y={830} at={s(0.2)} size={96} rot={-2} bg="#FFFFFF" color={T.wine}>
      TANOSOFT
    </Strip>
    <Strip x={540} y={980} at={s(0.4)} size={52} rot={2} bg={T.beige} color={P.ink}>
      TECNOLOGÍA Y PROGRAMACIÓN
    </Strip>
    <Strip x={540} y={1110} at={s(0.6)} size={56} rot={-1} bg={P.yellow} color={P.ink}>
      SOFTWARE A TU MEDIDA
    </Strip>
  </WineDesk>
);

export const TanoReact = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-react",
  rate: 1.2,
  listOf: 1, // no numbered list
  giftStep: 6,
  music: "music/uplift.mp3",
  cycle: ["page", "drop", "tear", "wipe", "iris", "flip"],
  Num: PaperNumber,
  Badge: BadgeArriba,
  brand: { Bug: TanoBugPapel, highlight: P.yellow, captionBox: "rgba(30,26,22,0.85)", base: P.kraft },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [FotoReal, Comprar, SinRecargar, QueEsReact, RegaloHint], ["actualizar", "sin", "La", "Y"], "cut", ["drop", "cut", "zoom", "cut"]) },
    { name: "La explicación", shots: shotsOf(1, [Biblioteca, Desarmada, Rompecabezas, Armada], ["construir", "Imagínate", "cada"], "tear", ["cut", "drop", "cut"]) },
    { name: "Componentes", shots: shotsOf(2, [CompBoton, CompTarjetaMenu, Sello, UnaPieza], ["otro", "Después", "sin"], "page", ["cut", "drop", "cut"]) },
    { name: "Seguir", shots: [{ C: Hilo, t: "drop" }] },
    { name: "Props y State", shots: shotsOf(4, [PropsSobre, StateNota, Vitrina, Carrito], ["manejar", "Por", "y"], "wipe", ["cut", "slide", "cut"]) },
    { name: "El momento", shots: shotsOf(5, [Interesante, ClicReal, Dividida, Regla], ["cuando", "React", "Así"], "iris", ["cut", "drop", "cut"]) },
    { name: "Regalo", hold: 90, shots: [{ C: RegaloAbre, w: 60, t: "flip" }, { C: Codigo, w: 218, t: "cut" }] },
    // frames: voice ends ≈ 502, then 3 s of air
    {
      name: "Venta y cierre",
      shots: [
        { C: Plataformas, w: 140, t: "tear" },
        { C: ATuMedida, w: 120, t: "cut" },
        { C: Siguenos, w: 112, t: "drop" },
        { C: Proximo, w: 133, t: "page" },
        { C: Cierre, w: 91, t: "cut" },
      ],
    },
  ],
});

// ---------- Thumbnail (also frame 0): the real paper photo, the React logo, «¿QUÉ ES REACT?» ----------
export const MiniReact: React.FC = () => (
  <AbsoluteFill>
    <Img src={pic("papel-web.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "48% 50%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,22,29,0.55) 0%, rgba(20,22,29,0) 40%, rgba(20,22,29,0) 70%, rgba(20,22,29,0.55) 100%)" }} />
    <div style={{ position: "absolute", top: 330, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ background: "#FFFFFF", fontFamily: marker, fontSize: 130, color: P.ink, padding: "0 44px 14px", lineHeight: 1.15, rotate: "-3deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.35))" }}>¿QUÉ ES</div>
      <div style={{ background: P.yellow, fontFamily: marker, fontSize: 170, color: P.ink, padding: "0 44px 18px", lineHeight: 1.15, rotate: "2deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.35))" }}>REACT?</div>
    </div>
    <div style={{ position: "absolute", left: 270, top: 1150, translate: "-50% -50%", rotate: "-8deg", filter: "drop-shadow(6px 0 0 #fff) drop-shadow(-6px 0 0 #fff) drop-shadow(0 6px 0 #fff) drop-shadow(0 -6px 0 #fff) drop-shadow(10px 14px 8px rgba(0,0,0,0.4))" }}>
      <ReactLogo size={300} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1580, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <div style={{ filter: "drop-shadow(4px 0 0 #fff) drop-shadow(-4px 0 0 #fff) drop-shadow(0 4px 0 #fff) drop-shadow(0 -4px 0 #fff)" }}>
        <TanoMark size={92} />
      </div>
      <div style={{ background: "#FFFFFF", padding: "6px 22px 10px", rotate: "-2deg", lineHeight: 1 }}>
        <div style={{ fontFamily: marker, fontSize: 50, color: T.wine }}>TanoSoft</div>
        <div style={{ fontFamily: hand, fontSize: 38, color: P.ink }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
