// TanoSoft · ¡TANIX ha llegado! Launch of the brand mascot (user's master prompt, 2026-12-10).
// STYLE E · 16-bit videogame. TANIX is never redrawn: every pose is a pixel-exact cut-out of the
// user's sheet (public/tanix/pose-NN.png, scaled by whole numbers with image-rendering: pixelated).
// Movement comes from breathing, bounces, entrances and pose changes; PixelFX (patch-gg/pixelfx)
// adds the sparks, warps, confetti and chests around him, never on him. Other brands are shown only
// by their colours and written name (user's choice). The final reveal uses the user's own photo.
import React, { useLayoutEffect, useRef, useState } from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { AbsoluteFill, continueRender, delayRender, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as chestOpen from "pixelfx/fx/pickups/chest-open";
import * as coinCollect from "pixelfx/fx/ui/coin-collect";
import * as confetti from "pixelfx/fx/ui/confetti";
import * as confused from "pixelfx/fx/status/confused";
import * as exclamation from "pixelfx/fx/ui/exclamation";
import * as poof from "pixelfx/fx/spawn/poof";
import * as powerStar from "pixelfx/fx/pickups/power-star";
import * as warpIn from "pixelfx/fx/scifi/warp-in";
import { CommentBubble } from "../../efectos/efectos";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import voice from "../../voiceover-tanosoft-tanix.json";
import { FlatBadge } from "../../estilos/tipo";
import { clamp, pop, TanoMark } from "../gitgithub";
import { LogoAnim } from "./funcionesVida";
import { makeSerieVideo } from "./SerieTemplate";

const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const WINE = "#7B1E33";
const WINE_D = "#3A0C18";
const PINK = "#FF5C9A";
const INK = "#07060A";
const WHITE = "#FFFFFF";

// Natural size of each cut-out pose (from the user's sheet).
const SIZE: Record<number, [number, number]> = {
  1: [157, 343], 2: [196, 315], 3: [161, 317], 4: [208, 324], 5: [200, 315], 6: [214, 304], 7: [145, 291], 8: [150, 302],
  9: [183, 282], 10: [178, 282], 11: [172, 283], 12: [204, 308], 13: [158, 276], 14: [145, 262], 15: [218, 292], 16: [196, 264],
  17: [188, 330], 18: [317, 322], 19: [220, 311], 20: [247, 322], 21: [224, 324], 22: [210, 322], 23: [178, 325],
};
const P = {
  standing: 1, point: 2, arms: 3, thumbs: 4, laptop: 5, explain: 6, laugh: 7, think: 8, shock: 9, angry: 10, think2: 11, idea: 12,
  wink: 13, gamer: 14, cheer: 15, zen: 16, peek: 17, shrug: 18, sign: 19, hi: 20, scratch: 21, coffee: 22, cool: 23,
} as const;

// TANIX in one pose. x = centre, y = feet line. Whole-number scale keeps every pixel square.
const Tanix: React.FC<{ p: number; x: number; y: number; s?: number; at?: number; enter?: "drop" | "pop" | "left" | "right" | "none"; talk?: boolean; shadow?: boolean }> = ({ p, x, y, s = 3, at = 0, enter = "pop", talk = true, shadow = true }) => {
  const f = useCurrentFrame();
  const [w, h] = SIZE[p];
  const t = f - at;
  const e = interpolate(t, [0, 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.8)) });
  const dx = enter === "left" ? (1 - e) * -900 : enter === "right" ? (1 - e) * 900 : 0;
  const dy = enter === "drop" ? (1 - interpolate(t, [0, 12], [0, 1], { ...clamp, easing: Easing.out(Easing.bounce) })) * -1400 : 0;
  const sc = enter === "pop" ? e : 1;
  const breathe = Math.round(Math.sin(f / 11) * 2) * s;
  const bob = talk ? Math.round(Math.abs(Math.sin(f / 3.2)) * 2) * s : 0;
  return (
    <div style={{ position: "absolute", left: x - (w * s) / 2 + dx, top: y - h * s + dy - breathe - bob, width: w * s, height: h * s, opacity: t < 0 ? 0 : 1, scale: String(sc), transformOrigin: "50% 100%" }}>
      {shadow ? <div style={{ position: "absolute", left: (w * s) / 2 - w * s * 0.35, bottom: -14 + breathe + bob, width: w * s * 0.7, height: 22, background: "rgba(0,0,0,0.45)", borderRadius: "50%" }} /> : null}
      <Img src={staticFile(`tanix/pose-${String(p).padStart(2, "0")}.png`)} style={{ width: "100%", height: "100%", imageRendering: "pixelated" }} />
    </div>
  );
};

const PxText: React.FC<{ y: number; size?: number; color?: string; at?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, size = 96, color = WHITE, at = 0, children, style }) => {
  const f = useCurrentFrame();
  // Letters snap in by steps, like a videogame text box.
  const p = Math.floor(interpolate(f - at, [0, 8], [0, 4], clamp)) / 4;
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: y, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: size, lineHeight: 1.05, color, textTransform: "uppercase", textShadow: `6px 6px 0 ${INK}`, opacity: p > 0 ? 1 : 0, scale: String(0.7 + 0.3 * p), ...style }}>
      {children}
    </div>
  );
};
const Sfx: React.FC<{ src: string; at: number; vol?: number }> = ({ src, at, vol = 0.35 }) => (
  <Sequence from={at} durationInFrames={30} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);

// Pixel-circuit background in wine, black and pink, with blinking pixels.
const PixelBg: React.FC<{ tint?: string; children?: React.ReactNode }> = ({ tint = WINE, children }) => {
  const f = useCurrentFrame();
  const dots = Array.from({ length: 26 }, (_, i) => ({ x: (i * 197) % 1040, y: (i * 331) % 1800, on: Math.floor(f / 6 + i * 3) % 7 < 2 }));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, ${tint} 0%, ${WINE_D} 48%, ${INK} 92%)`, overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.25 }} shapeRendering="crispEdges">
        <defs>
          <pattern id="pxc" width="120" height="120" patternUnits="userSpaceOnUse">
            <path d="M0 60 H48 V24 H120 M72 120 V84 H120" fill="none" stroke={PINK} strokeWidth="6" />
            <rect x="42" y="54" width="12" height="12" fill={PINK} />
            <rect x="66" y="78" width="12" height="12" fill={PINK} />
          </pattern>
        </defs>
        <rect width={1080} height={1920} fill="url(#pxc)" />
      </svg>
      {dots.map((d, i) => (
        <div key={i} style={{ position: "absolute", left: d.x, top: d.y, width: 18, height: 18, background: i % 3 ? PINK : WHITE, opacity: d.on ? 0.8 : 0.08 }} />
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 380, background: `repeating-linear-gradient(90deg, ${WINE_D} 0 60px, #2A0812 60px 120px)`, borderTop: `12px solid ${PINK}` }} />
      {children}
    </AbsoluteFill>
  );
};
const FLOOR = 1540;

// ---------- 1 · Hook: brands known by their colours ----------
const BRANDS = [
  { n: "McDonald's", c: ["#DA291C", "#FFC72C"] },
  { n: "Adidas", c: ["#000000", "#FFFFFF"] },
  { n: "Apple", c: ["#A2AAAD", "#1D1D1F"] },
];
const Marcas: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(2, Math.floor(f / 20));
  const b = BRANDS[k];
  const local = f - k * 20;
  return (
    <AbsoluteFill style={{ background: INK }}>
      <div style={{ position: "absolute", left: 240, top: 560, width: 600, height: 600, display: "grid", gridTemplateColumns: "1fr 1fr", border: "12px solid #222", opacity: local < 2 ? 0 : 1, scale: String(interpolate(local, [0, 6], [1.25, 1], clamp)) }}>
        <div style={{ background: b.c[0] }} />
        <div style={{ background: b.c[1] }} />
      </div>
      <PxText y={1220} size={84} at={k * 20 + 4}>{b.n}</PxText>
      <PxText y={300} size={64} color={PINK}>¿la reconoces?</PxText>
      <Sfx src="sfx/pop_1.wav" at={k * 20} />
    </AbsoluteFill>
  );
};
const Entrada: React.FC = () => (
    <PixelBg>
      <PixelFx fx={warpIn} x={540} y={FLOOR} scale={6} at={0} opts={{ palette: ["#1a0610", "#3A0C18", WINE, "#B0284F", PINK, "#FFB3D0", "#FFE3EE", WHITE] }} />
      <Tanix p={P.point} x={540} y={FLOOR} s={3} at={18} enter="drop" />
      <PxText y={230} size={84} at={24}>sin leer</PxText>
      <PxText y={330} size={84} color={PINK} at={30}>el nombre</PxText>
      <Sfx src="sfx/riser_1.wav" at={0} vol={0.25} />
      <Sfx src="sfx/impact_1.wav" at={28} vol={0.3} />
    </PixelBg>
);

// ---------- 2 · Curiosity ----------
const Guino: React.FC = () => (
  <PixelBg tint="#5A1430">
    <Tanix p={P.wink} x={540} y={FLOOR} s={3} enter="pop" />
    <PixelFx fx={exclamation} x={800} y={640} scale={5} at={4} />
    <PxText y={250} size={72} at={2}>al final:</PxText>
    <PxText y={340} size={72} color={PINK} at={6}>¿de dónde salió mi cara?</PxText>
  </PixelBg>
);

// ---------- 3 · The secret: repetition ----------
const Repetir: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(24, Math.floor(f / 3));
  return (
    <PixelBg tint="#4A1028">
      <div style={{ position: "absolute", left: 60, right: 60, top: 230, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 14 }}>
        {Array.from({ length: 24 }, (_, i) => {
          const b = BRANDS[i % 3];
          return (
            <div key={i} style={{ height: 130, display: "grid", gridTemplateColumns: "1fr 1fr", border: `5px solid ${INK}`, opacity: i < n ? 1 : 0 }}>
              <div style={{ background: b.c[0] }} />
              <div style={{ background: b.c[1] }} />
            </div>
          );
        })}
      </div>
      <PxText y={900} size={72} at={10} style={{ right: 360 }}>una y otra vez</PxText>
      <Tanix p={P.explain} x={800} y={FLOOR} s={2} enter="right" />
    </PixelBg>
  );
};
const Cerebro: React.FC = () => {
  const f = useCurrentFrame();
  // A pixel brain: the cells of the pattern light up one by one.
  const cells = [
    "..XXXX.XXX..", ".XXXXXXXXXX.", "XXXXXXXXXXXX", "XXXXXXXXXXXX", "XXXXXXXXXXXX", ".XXXXXXXXXX.", "..XXX..XXX..",
  ];
  let k = 0;
  return (
    <PixelBg tint="#3A1A4A">
      <div style={{ position: "absolute", left: 180, top: 300 }}>
        {cells.map((row, r) => (
          <div key={r} style={{ display: "flex" }}>
            {row.split("").map((c, i) => {
              const idx = k++;
              const lit = c === "X" && f > 6 + ((idx * 7) % 40);
              return <div key={i} style={{ width: 60, height: 60, background: c === "X" ? (lit ? (idx % 3 === 0 ? "#FFC72C" : PINK) : "#5B2A3C") : "transparent", border: c === "X" ? `3px solid ${INK}` : undefined }} />;
            })}
          </div>
        ))}
      </div>
      <PxText y={790} size={72} at={6}>tu cerebro</PxText>
      <PxText y={880} size={72} color={PINK} at={10}>guarda el patrón</PxText>
      <Tanix p={P.think2} x={840} y={FLOOR} s={2} enter="right" />
    </PixelBg>
  );
};
const Idea: React.FC = () => (
  <PixelBg tint="#6A4A10">
    <Tanix p={P.idea} x={540} y={FLOOR} s={3} enter="pop" />
    <PixelFx fx={powerStar} x={780} y={560} scale={5} at={2} />
    <PxText y={230} size={72} at={2}>lo reconoces</PxText>
    <PxText y={320} size={72} color="#FFC72C" at={6}>antes de leerlo</PxText>
  </PixelBg>
);

// ---------- 4 · The TanoSoft story ----------
const MundoTano: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <PixelBg>
      <div style={{ position: "absolute", left: 540, top: 620, translate: "-50% -50%", padding: 40, background: WHITE, border: `12px solid ${INK}`, boxShadow: `0 0 ${60 + glow * 60}px ${PINK}`, scale: String(pop(f, 0)) }}>
        <TanoMark size={300} />
      </div>
      <Tanix p={P.peek} x={170} y={FLOOR} s={3} at={14} enter="left" />
      <PxText y={1000} size={72} at={6}>nos hicimos</PxText>
      <PxText y={1090} size={72} color={PINK} at={10}>una pregunta</PxText>
    </PixelBg>
  );
};
const Pregunta: React.FC = () => (
  <PixelBg tint="#4A1028">
    <Tanix p={P.scratch} x={540} y={FLOOR} s={3} enter="pop" />
    <PixelFx fx={confused} x={620} y={420} scale={6} at={0} />
    <PxText y={190} size={70} at={2}>¿y si tuviéramos</PxText>
    <PxText y={280} size={70} color={PINK} at={6}>un personaje?</PxText>
  </PixelBg>
);
const Pasiones: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    { t: "TECNOLOGÍA", icon: "▣", at: 4 },
    { t: "PROGRAMAR", icon: "</>", at: 18 },
    { t: "INVENTAR", icon: "✦", at: 32 },
  ];
  return (
    <PixelBg tint="#3A1A4A">
      {items.map((it, i) => (
        <div key={it.t} style={{ position: "absolute", left: 60, right: 60, top: 220 + i * 170, height: 140, display: "flex", alignItems: "center", gap: 30, background: INK, border: `8px solid ${i === 1 ? PINK : WHITE}`, padding: "0 30px", opacity: f > it.at ? 1 : 0, translate: `${interpolate(f, [it.at, it.at + 8], [-600, 0], clamp)}px 0` }}>
          <div style={{ fontFamily: px, fontWeight: 700, fontSize: 70, color: PINK, width: 150, textAlign: "center" }}>{it.icon}</div>
          <div style={{ fontFamily: px, fontWeight: 700, fontSize: 72, color: WHITE }}>{it.t}</div>
        </div>
      ))}
      <Tanix p={P.laptop} x={540} y={FLOOR} s={2} enter="right" />
    </PixelBg>
  );
};

// ---------- Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const at = 40;
  const on = f > at;
  return (
    <PixelBg tint="#5A1430">
      <Tanix p={P.thumbs} x={540} y={FLOOR} s={3} enter="pop" />
      <div style={{ position: "absolute", left: 540, top: 330, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 18, background: on ? WINE : WHITE, border: `8px solid ${INK}`, padding: "18px 40px", boxShadow: `8px 8px 0 ${INK}`, scale: String(interpolate(f, [at - 4, at, at + 6], [1, 0.9, 1], clamp)) }}>
        <TanoMark size={70} />
        <div style={{ fontFamily: px, fontWeight: 700, fontSize: 66, color: on ? WHITE : INK }}>{on ? "SIGUIENDO ✓" : "SEGUIR"}</div>
      </div>
      {on ? <PixelFx fx={coinCollect} x={600} y={520} scale={5} at={at} /> : null}
      <Sfx src="sfx/click_1.wav" at={at} />
    </PixelBg>
  );
};

// ---------- 5 · Official presentation ----------
const Desbloqueado: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PixelBg tint="#8A2040">
      <PixelFx fx={confetti} x={540} y={900} scale={7} at={6} />
      <Tanix p={P.cheer} x={540} y={FLOOR} s={3} at={4} enter="drop" />
      <div style={{ position: "absolute", left: 60, right: 60, top: 180, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: 46, color: INK, background: "#FFC72C", padding: "10px 0", border: `6px solid ${INK}`, opacity: f > 2 ? 1 : 0 }}>¡NUEVO PERSONAJE DESBLOQUEADO!</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, textAlign: "center", fontFamily: px, fontWeight: 700, fontSize: 210, color: WHITE, textShadow: `10px 10px 0 ${WINE}, 18px 18px 0 ${INK}`, scale: String(interpolate(f, [8, 16], [2, 1], { ...clamp, easing: Easing.out(Easing.quad) })), opacity: f > 8 ? 1 : 0 }}>TANIX</div>
      <Sfx src="sfx/notify_1.wav" at={2} vol={0.4} />
    </PixelBg>
  );
};
// The 7 poses the prompt asks for, one after another, each change hidden by a pixel puff.
const POSES7 = [P.hi, P.laugh, P.point, P.explain, P.scratch, P.cheer, P.laptop];
const TEMAS = ["curiosidades", "tecnología", "programación", "y mucho más"];
const Carrusel: React.FC = () => {
  const f = useCurrentFrame();
  const step = 22;
  const k = Math.min(POSES7.length - 1, Math.floor(f / step));
  const tema = TEMAS[Math.min(TEMAS.length - 1, Math.floor(f / 40))];
  return (
    <PixelBg tint="#5A1430">
      <Tanix key={k} p={POSES7[k]} x={540} y={FLOOR} s={3} at={k * step} enter={k === 0 ? "pop" : "none"} />
      {POSES7.map((_, i) => (i > 0 ? <PixelFx key={i} fx={poof} x={540} y={FLOOR - 120} scale={6} at={i * step - 3} speed={3} /> : null))}
      <PxText key={tema} y={250} size={92} color={PINK} at={Math.floor(f / 40) * 40}>{tema}</PxText>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", gap: 14 }}>
        {POSES7.map((_, i) => (
          <div key={i} style={{ width: 40, height: 40, background: i <= k ? PINK : "#3A1A2A", border: `5px solid ${INK}` }} />
        ))}
      </div>
    </PixelBg>
  );
};

// ---------- 6 · Gift: colours + symbol, always the same ----------
const Cofre: React.FC = () => (
  <PixelBg tint="#6A4A10">
    <PixelFx fx={chestOpen} x={540} y={1100} scale={7} at={0} />
    <PxText y={300} size={84} color="#FFC72C" at={4}>consejo gratis</PxText>
    <PxText y={400} size={64} at={8}>para tu negocio</PxText>
    <Sfx src="sfx/notify_2.wav" at={8} vol={0.4} />
  </PixelBg>
);
const Tienda: React.FC = () => {
  const f = useCurrentFrame();
  const ok = f > 110;
  const random = ["#2E8BFF", "#22C55E", "#F59E0B"];
  const items = ["LETRERO", "REDES", "EMPAQUE"];
  return (
    <PixelBg tint="#2A1030">
      <PxText y={180} size={64} at={0}>{ok ? "siempre iguales" : "cada uno distinto"}</PxText>
      <div style={{ position: "absolute", left: 60, right: 60, top: 340, display: "flex", justifyContent: "space-between" }}>
        {items.map((t, i) => (
          <div key={t} style={{ width: 290, height: 340, background: ok ? WINE : random[i], border: `8px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, transition: "none" }}>
            {ok ? <TanoMark size={110} /> : <div style={{ width: 90, height: 90, background: WHITE, borderRadius: i === 1 ? "50%" : 0, rotate: `${i * 30}deg` }} />}
            <div style={{ fontFamily: px, fontWeight: 700, fontSize: 40, color: WHITE }}>{t}</div>
          </div>
        ))}
      </div>
      {ok ? <PixelFx fx={confetti} x={540} y={760} scale={6} at={110} /> : null}
      <div style={{ position: "absolute", left: 60, right: 60, top: 760, display: "flex", justifyContent: "center", gap: 16, opacity: ok ? 1 : 0 }}>
        {[WINE, WHITE, PINK].map((c) => (
          <div key={c} style={{ width: 110, height: 70, background: c, border: `6px solid ${INK}` }} />
        ))}
      </div>
      <Tanix p={P.coffee} x={540} y={FLOOR} s={2} enter="pop" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 270, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#FFC72C" }}>📸 tómale pantallazo</div>
      <Sfx src="sfx/pop_2.wav" at={110} />
    </PixelBg>
  );
};

// ---------- 7 · Sales ----------
const Venta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PixelBg tint="#5A1430">
      <Tanix p={P.sign} x={290} y={FLOOR} s={2} enter="left" />
      <div style={{ position: "absolute", left: 600, top: 520, width: 400, height: 720, background: INK, border: `10px solid ${WHITE}`, padding: 14, opacity: pop(f, 8), translate: `0 ${(1 - pop(f, 8)) * 300}px` }}>
        <div style={{ background: WINE, padding: "30px 20px", color: WHITE, fontFamily: px, fontWeight: 700, fontSize: 40 }}>TU NEGOCIO</div>
        {["Pedidos", "Clientes", "Inventario", "Reportes"].map((t, i) => (
          <div key={t} style={{ margin: "16px 6px 0", padding: "16px", background: i % 2 ? "#2A1A24" : "#1A1016", borderLeft: "none", border: `4px solid ${PINK}`, fontFamily: sans, fontWeight: 700, fontSize: 30, color: WHITE, opacity: pop(f, 14 + i * 5) }}>{t}</div>
        ))}
      </div>
      <PxText y={220} size={76} at={0}>a la medida</PxText>
      <PxText y={310} size={60} color={PINK} at={6}>con tu marca y tus colores</PxText>
    </PixelBg>
  );
};

// ---------- 8 · Curiosity solved: the founder's photo turns into pixels, then into TANIX ----------
const Pixelar: React.FC = () => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [handle] = useState(() => delayRender("foto"));
  useLayoutEffect(() => {
    const i = new Image();
    i.onload = () => {
      setImg(i);
      continueRender(handle);
    };
    i.src = staticFile("tanix/foto.jpg");
  }, [handle]);
  const cells = Math.round(interpolate(f, [30, 80], [600, 28], { ...clamp, easing: Easing.in(Easing.quad) }));
  useLayoutEffect(() => {
    const c = ref.current;
    if (!c || !img) return;
    c.width = cells;
    c.height = cells;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(img, 0, 0, cells, cells);
  }, [img, cells]);
  const toTanix = interpolate(f, [84, 96], [0, 1], clamp);
  return (
    <PixelBg tint="#3A1A4A">
      <canvas ref={ref} style={{ position: "absolute", left: 90, top: 330, width: 900, height: 900, imageRendering: "pixelated", border: `10px solid ${WHITE}`, opacity: 1 - toTanix }} />
      <div style={{ opacity: toTanix }}>
        <Tanix p={P.standing} x={540} y={1290} s={3} talk={false} shadow={false} enter="none" />
      </div>
      {f > 82 ? <PixelFx fx={poof} x={540} y={900} scale={9} at={82} /> : null}
      <PxText y={170} size={64} at={0}>inspirado en</PxText>
      <PxText y={250} size={64} color={PINK} at={6}>el fundador</PxText>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1250, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 34, color: WHITE, opacity: 1 - toTanix }}>fundador de TanoSoft</div>
      <Sfx src="sfx/glitch_1.wav" at={30} vol={0.25} />
    </PixelBg>
  );
};

// ---------- 9 · Close ----------
const Empieza: React.FC = () => (
  <PixelBg tint="#8A2040">
    <Tanix p={P.laugh} x={540} y={FLOOR} s={3} enter="pop" />
    <PxText y={220} size={80} at={2}>esto apenas</PxText>
    <PxText y={310} size={80} color={PINK} at={6}>empieza</PxText>
  </PixelBg>
);
const Comentarios: React.FC = () => (
  <PixelBg tint="#3A1A4A">
    <PxText y={170} size={64} at={0}>¿qué investigamos</PxText>
    <PxText y={250} size={64} color={PINK} at={4}>en el próximo video?</PxText>
    <CommentBubble text="¡Inteligencia artificial! 🤖" user="sofi.dev" y={450} at={8} color={PINK} tilt={-3} width={700} />
    <CommentBubble text="Cómo hacer una página web" user="andres_pc" y={690} at={20} color="#FFC72C" tilt={2} width={760} />
    <Tanix p={P.think} x={800} y={FLOOR} s={2} enter="right" />
  </PixelBg>
);
const Final: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PixelBg tint="#8A2040">
      <Img src={staticFile("tanix/retrato.png")} style={{ position: "absolute", left: 150, top: 470, width: 780, height: 780, border: `10px solid ${WHITE}`, boxShadow: `14px 14px 0 ${INK}`, imageRendering: "pixelated", scale: String(pop(f, 0)) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", opacity: pop(f, 8) }}>
        <div style={{ fontFamily: px, fontWeight: 700, fontSize: 130, color: WHITE, textShadow: `8px 8px 0 ${INK}` }}>TANIX</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: WHITE, marginTop: 6 }}>¡El nuevo compañero de tus</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 38, color: WHITE }}>descubrimientos tecnológicos!</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1290, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: pop(f, 16) }}>
        <TanoMark size={84} />
        <div>
          <div style={{ fontFamily: px, fontWeight: 700, fontSize: 64, color: WHITE }}>TANOSOFT</div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 30, color: "#FFC72C" }}>Tecnología, programación e innovación</div>
        </div>
      </div>
    </PixelBg>
  );
};
const Outro: React.FC = () => <LogoAnim tagline={false} />;

// ---------- Watermark: the TS logo, top-right, all video ----------
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 36, top: 54, opacity: 0.75, pointerEvents: "none" }}>
    <TanoMark size={70} />
  </div>
);

const Serie = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-tanix",
  rate: 1.2,
  listOf: 1,
  giftStep: 7,
  music: "music/funky.mp3",
  cycle: ["flash", "whip", "zoom", "cut", "slide", "flash", "push", "wipe", "zoom", "whip"],
  Badge: FlatBadge,
  steps: [
    { name: "Gancho", shots: [{ C: Marcas, w: 2.2 }, { C: Entrada, w: 3.4 }] },
    { name: "Curiosidad", shots: [{ C: Guino, w: 1 }] },
    { name: "El secreto", shots: [{ C: Repetir, w: 4 }, { C: Cerebro, w: 3.6 }, { C: Idea, w: 2.8 }] },
    { name: "Historia de TanoSoft", shots: [{ C: MundoTano, w: 3.6 }, { C: Pregunta, w: 2.8 }, { C: Pasiones, w: 4.2 }] },
    { name: "Seguir", shots: [{ C: Seguir, w: 1 }] },
    { name: "Presentación", shots: [{ C: Desbloqueado, w: 2.6 }, { C: Carrusel, w: 6.2 }] },
    { name: "Regalo", hold: 100, shots: [{ C: Cofre, w: 2 }, { C: Tienda, w: 8 }] },
    { name: "Venta", shots: [{ C: Venta, w: 1 }] },
    { name: "Curiosidad resuelta", shots: [{ C: Pixelar, w: 1 }] },
    { name: "Cierre", shots: [{ C: Empieza, w: 3 }, { C: Comentarios, w: 4.4 }, { C: Final, w: 4.6 }, { C: Outro, w: 2.4 }] },
  ],
});

const Video: React.FC = () => (
  <AbsoluteFill>
    <Serie.Component />
    <Watermark />
  </AbsoluteFill>
);
export const TanoTanix = { Component: Video, total: Serie.total };

// ---------- Thumbnail (also frame 0) ----------
export const MiniTanix: React.FC = () => (
  <PixelBg tint="#9A2448">
    <Img src={staticFile("tanix/retrato.png")} style={{ position: "absolute", left: 120, top: 560, width: 840, height: 840, border: `12px solid ${WHITE}`, boxShadow: `16px 16px 0 ${INK}` }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: px, fontWeight: 700, lineHeight: 0.95, textShadow: `10px 10px 0 ${INK}` }}>
      <div style={{ fontSize: 130, color: WHITE }}>¡LLEGÓ</div>
      <div style={{ fontSize: 190, color: "#FFC72C" }}>TANIX!</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: px, fontWeight: 700, fontSize: 70, color: WHITE }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: "#FFC72C" }}>Software a tu medida</div>
      </div>
    </div>
  </PixelBg>
);
