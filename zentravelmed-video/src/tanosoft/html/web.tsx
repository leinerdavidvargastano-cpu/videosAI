// 2D web pieces for "HTML, CSS y JavaScript": a small web page that can go from the browser's
// plain default look (HTML only) to fully styled (CSS), code cards, and little interactions (JS).
import React from "react";
import { interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import { clamp, mono, pop, T } from "../gitgithub";

export type Look = { color: number; font: number; size: number; layout: number }; // 0 = plain HTML, 1 = styled
export const PLAIN: Look = { color: 0, font: 0, size: 0, layout: 0 };
export const STYLED: Look = { color: 1, font: 1, size: 1, layout: 1 };

export type Theme = { bg: string; header: string; headerText: string; text: string; button: string; buttonText: string; img: string };
export const THEMES: Theme[] = [
  { bg: "#F6EBDD", header: T.wine, headerText: "#FFFFFF", text: T.ink, button: T.rose, buttonText: "#FFFFFF", img: "linear-gradient(160deg, #F6B8C8 0%, #C4506A 100%)" },
  { bg: "#16121A", header: "#16121A", headerText: "#E8C48A", text: "#F3EADC", button: "#E8C48A", buttonText: "#16121A", img: "linear-gradient(160deg, #3A3340 0%, #7B1E33 100%)" },
  { bg: "#EAF4F0", header: "#3E7C6B", headerText: "#FFFFFF", text: "#1E3A32", button: "#3E7C6B", buttonText: "#FFFFFF", img: "linear-gradient(160deg, #F3CF6A 0%, #E07A3A 100%)" },
];

const TIMES = "'Times New Roman', Times, serif";
const lerp = (t: number, a: number, b: number) => a + (b - a) * t;
const col = (t: number, a: string, b: string) => interpolateColors(Math.min(1, Math.max(0, t)), [0, 1], [a, b]);

// The page: a small bakery site (title, photo, text, link, "Comprar" button).
export const WebPage: React.FC<{
  look?: Look;
  theme?: Theme;
  width: number;
  wide?: boolean;
  show?: [number, number, number, number]; // frames at which title / photo / text / button appear
  pressAt?: number;
  buttonLabel?: string;
}> = ({ look = STYLED, theme = THEMES[0], width, wide, show, pressAt, buttonLabel = "Comprar" }) => {
  const f = useCurrentFrame();
  const { color: c, font: ft, size: s, layout: l } = look;
  const vis = (i: number) => (show ? pop(f, show[i], 10) : 1);
  const fancy = ft > 0.5;
  const fontPop = 1 + Math.max(0, 0.12 - Math.abs(ft - 0.5)) * 1.2;
  const pad = lerp(l, 24, 34);
  const inner = width - pad * 2;
  const press = pressAt === undefined ? 0 : interpolate(f, [pressAt, pressAt + 3, pressAt + 9], [0, 1, 0], clamp);
  const title = (
    <div
      style={{
        opacity: vis(0),
        background: col(c, "rgba(255,255,255,0)", theme.header),
        color: col(c, "#000000", theme.headerText),
        fontFamily: fancy ? serif : TIMES,
        fontWeight: fancy ? 800 : 700,
        fontSize: lerp(s, 60, wide ? 64 : 72) * fontPop,
        padding: `${lerp(l, 10, 34)}px ${pad}px ${lerp(l, 6, 30)}px`,
        textAlign: l > 0.5 ? "center" : "left",
        lineHeight: 1.05,
      }}
    >
      Pastelería Dulce
    </div>
  );
  const photo = (w: number) => (
    <div
      style={{
        opacity: vis(1),
        width: lerp(l, 320, w),
        height: lerp(s, 230, wide ? 300 : 330),
        borderRadius: lerp(l, 0, 30),
        background: theme.img,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: lerp(s, 120, 180),
        boxShadow: l > 0.5 ? "0 18px 34px rgba(0,0,0,0.22)" : undefined,
        marginLeft: l > 0.5 || wide ? 0 : 0,
        alignSelf: l > 0.5 ? "center" : "flex-start",
      }}
    >
      🧁
    </div>
  );
  const text = (
    <div style={{ opacity: vis(2), textAlign: l > 0.5 && !wide ? "center" : "left" }}>
      <div style={{ fontFamily: fancy ? sans : TIMES, fontSize: lerp(s, 36, 38) * fontPop, color: col(c, "#000000", theme.text), lineHeight: 1.25 }}>Ponqués hechos en casa, todos los días.</div>
      <div style={{ fontFamily: fancy ? sans : TIMES, fontSize: lerp(s, 32, 30), marginTop: 10, color: col(c, "#0000EE", theme.button), textDecoration: c > 0.5 ? "none" : "underline", fontWeight: c > 0.5 ? 700 : 400 }}>
        Ver el menú
      </div>
    </div>
  );
  const button = (
    <div
      style={{
        opacity: vis(3),
        alignSelf: l > 0.5 ? "stretch" : "flex-start",
        background: col(c, "#EFEFEF", theme.button),
        color: col(c, "#000000", theme.buttonText),
        border: `2px solid ${col(c, "#767676", theme.button)}`,
        borderRadius: lerp(l, 3, 999),
        fontFamily: fancy ? sans : "Arial, sans-serif",
        fontWeight: fancy ? 700 : 400,
        fontSize: lerp(s, 34, 42) * fontPop,
        padding: `${lerp(s, 6, 26)}px ${lerp(s, 14, 40)}px`,
        textAlign: "center",
        scale: String(1 - press * 0.07),
        boxShadow: c > 0.5 ? "0 12px 26px rgba(0,0,0,0.2)" : undefined,
      }}
    >
      {buttonLabel}
    </div>
  );
  return (
    <div style={{ width, minHeight: "100%", background: col(c, "#FFFFFF", theme.bg), display: "flex", flexDirection: "column" }}>
      {title}
      {wide ? (
        <div style={{ display: "flex", gap: 34, padding: `${pad}px`, alignItems: "center" }}>
          {photo(inner * 0.46)}
          <div style={{ display: "flex", flexDirection: "column", gap: 24, flex: 1 }}>
            {text}
            {button}
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: lerp(l, 16, 28), padding: `${lerp(l, 12, 30)}px ${pad}px` }}>
          {photo(inner)}
          {text}
          {button}
        </div>
      )}
    </div>
  );
};

// A desktop browser window (address bar + page).
export const Browser: React.FC<{ x?: number; top: number; w: number; h: number; url?: string; tilt?: number; children: React.ReactNode }> = ({ x = 540, top, w, h, url = "pasteleriadulce.com", tilt = 0, children }) => (
  <div style={{ position: "absolute", left: x - w / 2, top, width: w, height: h, perspective: 2400 }}>
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 26,
        overflow: "hidden",
        background: "#FFFFFF",
        boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
        transform: `rotateY(${tilt}deg) rotateX(${tilt * 0.3}deg)`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ height: 64, background: "#2A2430", display: "flex", alignItems: "center", gap: 12, padding: "0 22px", flexShrink: 0 }}>
        {["#C4506A", "#E8C48A", "#8C969F"].map((c) => (
          <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
        ))}
        <div style={{ flex: 1, marginLeft: 14, height: 38, borderRadius: 19, background: "#3A3340", color: "#D8CFD2", fontFamily: sans, fontSize: 22, display: "flex", alignItems: "center", padding: "0 20px" }}>{url}</div>
      </div>
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>{children}</div>
    </div>
  </div>
);

// ---------- Code card ----------
const paint = (line: string) => {
  // tiny highlighter: tags, attributes / CSS properties, strings
  const parts: { t: string; c: string }[] = [];
  const re = /(<\/?[a-z0-9]+|\/?>)|("[^"]*"|'[^']*')|([a-z-]+(?=:)|[a-zA-Z]+(?=\())|(#[0-9A-Fa-f]{6}|\d+px)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push({ t: line.slice(last, m.index), c: "#F3EADC" });
    parts.push({ t: m[0], c: m[1] ? "#F08AA0" : m[2] ? "#A8D8A0" : m[3] ? "#E8C48A" : "#9CC8FF" });
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push({ t: line.slice(last), c: "#F3EADC" });
  return parts;
};

export const CodeCard: React.FC<{ x?: number; top: number; w: number; lines: string[]; start?: number; speed?: number; size?: number; file?: string; glow?: number[] }> = ({
  x = 540,
  top,
  w,
  lines,
  start = 0,
  speed = 1.6,
  size = 40,
  file,
  glow = [],
}) => {
  const f = useCurrentFrame();
  let budget = Math.max(0, (f - start) * speed);
  const caretOn = Math.floor(f / 8) % 2 === 0;
  let caretPlaced = false;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top, width: w, borderRadius: 26, background: "#1A1420", boxShadow: "0 30px 70px rgba(0,0,0,0.5)", overflow: "hidden", fontFamily: mono }}>
      {file ? (
        <div style={{ background: "#2A2430", color: "#D8CFD2", fontSize: 24, padding: "14px 26px", fontFamily: sans, fontWeight: 700 }}>{file}</div>
      ) : null}
      <div style={{ padding: "24px 28px" }}>
        {lines.map((ln, i) => {
          const take = Math.min(ln.length, Math.floor(budget));
          budget -= ln.length + 2;
          const shown = ln.slice(0, Math.max(0, take));
          const caret = !caretPlaced && take < ln.length;
          if (caret) caretPlaced = true;
          let used = 0;
          return (
            <div key={i} style={{ fontSize: size, lineHeight: 1.45, whiteSpace: "pre", minHeight: size * 1.45, background: glow.includes(i) ? "rgba(232,196,138,0.14)" : undefined, borderRadius: 8 }}>
              {paint(ln).map((p, k) => {
                const piece = shown.slice(used, used + p.t.length);
                used += p.t.length;
                return (
                  <span key={k} style={{ color: p.c }}>
                    {piece}
                  </span>
                );
              })}
              {caret && caretOn ? <span style={{ color: T.beige }}>▍</span> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- Little JavaScript interactions (phone screens) ----------
export const MenuScreen: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const open = interpolate(f, [at, at + 8], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <WebPage width={438} />
      <div style={{ position: "absolute", top: 34, right: 26, width: 66, height: 56, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 6, boxSizing: "border-box" }}>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              height: 7,
              borderRadius: 4,
              background: "#FFFFFF",
              rotate: i === 1 ? "0deg" : `${(i === 0 ? 45 : -45) * open}deg`,
              translate: `0px ${(i === 0 ? 19 : i === 2 ? -19 : 0) * open}px`,
              opacity: i === 1 ? 1 - open : 1,
            }}
          />
        ))}
      </div>
      <div style={{ position: "absolute", top: 130, bottom: 0, right: 0, width: 330, background: T.wine, translate: `${(1 - open) * 340}px 0px`, padding: "40px 34px", boxSizing: "border-box", boxShadow: "-20px 0 40px rgba(0,0,0,0.3)" }}>
        {["Inicio", "Ponqués", "Tortas", "Contacto"].map((t, i) => (
          <div key={t} style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", padding: "18px 0", borderBottom: "2px solid rgba(255,255,255,0.15)", opacity: pop(f, at + 6 + i * 3, 8) }}>
            {t}
          </div>
        ))}
      </div>
    </div>
  );
};

export const LikeScreen: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const liked = f >= at;
  const beat = interpolate(f, [at, at + 4, at + 10], [1, 1.5, 1], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", fontFamily: sans }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "70px 26px 18px" }}>
        <div style={{ width: 64, height: 64, borderRadius: 32, background: THEMES[0].img }} />
        <div style={{ fontWeight: 700, fontSize: 32, color: T.ink }}>pasteleriadulce</div>
      </div>
      <div style={{ height: 438, background: THEMES[2].img, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 220 }}>🍰</div>
      <div style={{ position: "relative", padding: "22px 26px", display: "flex", alignItems: "center", gap: 18 }}>
        <svg width={74} height={66} viewBox="0 0 24 22" style={{ scale: String(beat) }}>
          <path d="M12 21s-8.5-5.3-10.6-10.1C-0.2 6.8 2.5 2 6.6 2c2.4 0 4.1 1.4 5.4 3.2C13.3 3.4 15 2 17.4 2c4.1 0 6.8 4.8 5.2 8.9C20.5 15.7 12 21 12 21z" fill={liked ? T.rose : "none"} stroke={liked ? T.rose : T.ink} strokeWidth={1.8} />
        </svg>
        <div style={{ fontWeight: 700, fontSize: 32, color: T.ink }}>{liked ? "128 me gusta" : "127 me gusta"}</div>
        {liked
          ? Array.from({ length: 8 }, (_, i) => {
              const t = Math.min(1, (f - at) / 14);
              const a = (i / 8) * Math.PI * 2;
              return <div key={i} style={{ position: "absolute", left: 26 + 37 + Math.cos(a) * 70 * t - 7, top: 22 + 33 + Math.sin(a) * 70 * t - 7, width: 14, height: 14, borderRadius: 7, background: i % 2 ? T.rose : "#E8C48A", opacity: 1 - t }} />;
            })
          : null}
      </div>
    </div>
  );
};

export const FormScreen: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const sent = f >= at + 4;
  const press = interpolate(f, [at, at + 3, at + 9], [0, 1, 0], clamp);
  const field = (label: string, value: string, from: number) => (
    <div style={{ marginTop: 26 }}>
      <div style={{ fontSize: 28, color: "#7A6A6E", fontWeight: 700 }}>{label}</div>
      <div style={{ marginTop: 8, border: `3px solid ${T.sand}`, borderRadius: 18, padding: "18px 20px", fontSize: 34, color: T.ink, minHeight: 44 }}>{value.slice(0, Math.max(0, Math.floor((f - from) * 1.2)))}</div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: THEMES[0].bg, fontFamily: sans, padding: "80px 30px 0", boxSizing: "border-box" }}>
      <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 54, color: T.wine }}>Haz tu pedido</div>
      {field("Nombre", "Laura Gómez", -10)}
      {field("Correo", "laura@correo.com", 2)}
      {field("Pedido", "Torta de chocolate", 12)}
      <div
        style={{
          marginTop: 40,
          background: sent ? T.green : T.rose,
          color: "#FFFFFF",
          fontWeight: 700,
          fontSize: 42,
          textAlign: "center",
          padding: "26px 0",
          borderRadius: 999,
          scale: String(1 - press * 0.07),
        }}
      >
        {sent ? "Enviado ✓" : "Enviar"}
      </div>
    </div>
  );
};

// Shopping cart icon with a badge that pops when something is added.
export const Cart: React.FC<{ x: number; top: number; at: number }> = ({ x, top, at }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 10);
  const bump = interpolate(f, [at, at + 4, at + 10], [1, 1.25, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top, width: 110, height: 110, borderRadius: 55, background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 62, boxShadow: "0 14px 30px rgba(0,0,0,0.35)", scale: String(bump) }}>
      🛒
      <div style={{ position: "absolute", right: -6, top: -6, width: 50, height: 50, borderRadius: 25, background: T.green, color: "#FFFFFF", fontFamily: sans, fontWeight: 700, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center", opacity: p, scale: String(0.4 + 0.6 * p) }}>
        1
      </div>
    </div>
  );
};
