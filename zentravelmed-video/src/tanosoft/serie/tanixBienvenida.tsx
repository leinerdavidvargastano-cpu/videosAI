// TanoSoft: welcome video for the website tanosoft.onrender.com (user's request, 2026-12-11).
// Horizontal 16:9. TANIX (poses of the user's sheet, public/tanix/v2) presents what TanoSoft does: services,
// process, plans (no prices), real projects (no client names) and the contact form. Facts taken from the site.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import * as sunburst from "pixelfx/fx/holy/sunburst";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-bienvenida.json";
import { clamp } from "../gitgithub";

const mono = loadJetBrains("normal", { weights: ["500"], subsets: ["latin", "latin-ext"] }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], subsets: ["latin", "latin-ext"] }).fontFamily;
const WINE = "#7B1E33";
const PINK = "#FF5C9A";
const CYAN = "#3CE0FF";
const INK = "#07060A";
const YEL = "#FFC72C";
const GREEN = "#3CF08A";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const TANIX_BIENVENIDA_TOTAL = VOICE_END + END_HOLD;
const openAt = (f: number) => boca.open[f] ?? 0;
const wordIdx = (start: string, from = 0) => boca.words.findIndex((w, k) => k >= from && w.w.startsWith(start));
const cue = (() => {
  let last = 0;
  return (start: string) => {
    const i = wordIdx(start, last);
    if (i < 0) return 0;
    last = i + 1;
    return Math.round(boca.words[i].start * FPS);
  };
})();

const T = {
  hola: cue("¡Hola"),
  tano0: cue("TanoSoft"),
  tu: cue("¿Tu"),
  o: cue("o"),
  aqui: cue("Aquí"),
  creamos: cue("Creamos"),
  celular: cue("celular"),
  hacemos: cue("Hacemos"),
  tiendas: cue("tiendas"),
  frente: cue("frente"),
  motor: cue("motor"),
  bases: cue("bases"),
  autom: cue("automatizaciones"),
  mant: cue("mantenimiento"),
  como: cue("¿Cómo"),
  escuchamos: cue("escuchamos"),
  definimos: cue("definimos"),
  disenamos: cue("diseñamos"),
  programamos: cue("programamos"),
  entregamos: cue("entregamos"),
  planes: cue("Y"),
  teoria: cue("Y"),
  foto: cue("fotocopiadoras"),
  viajes: cue("viajes"),
  asistencia: cue("asistencia"),
  cada: cue("Cada"),
  porque: cue("Porque"),
  software: cue("software"),
  desarrollamos: cue("Desarrollamos"),
  listo: cue("¿Listo"),
  formulario: cue("formulario"),
  espero: cue("¡Te"),
};

const POSES: [number, number][] = [
  [0, 6], [T.tu, 11], [T.aqui, 12], [T.creamos, 5], [T.hacemos, 2], [T.frente, 6], [T.bases, 5], [T.autom, 13],
  [T.mant, 4], [T.como, 8], [T.escuchamos, 6], [T.planes, 2], [T.teoria, 13], [T.cada, 15], [T.porque, 3],
  [T.software, 17], [T.desarrollamos, 4], [T.listo, 18], [T.espero, 21], [VOICE_END + 20, 6],
];

const poseFor = (f: number) => {
  let cur = { from: 0, pose: 5 };
  for (const [from, pose] of POSES) if (f >= from - 3) cur = { from: from - 3, pose };
  return cur;
};

const Tanix: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 3 }) => {
  const cur = poseFor(f);
  const t = f - cur.from;
  const pop = Math.exp(-t / 5) * Math.cos(t * 0.8);
  const o = openAt(f);
  const bob = -o * 16 + Math.sin(f / 14) * 3;
  const tilt = Math.sin(f / 11) * 1.5 + o * 1.5;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: "absolute", left: -55 * s, top: -8 * s, width: 110 * s, height: 14 * s, borderRadius: "50%", background: "rgba(0,0,0,0.4)" }} />
      <Img
        src={staticFile(`tanix/v2/pose-${String(cur.pose).padStart(2, "0")}.png`)}
        style={{ position: "absolute", bottom: -bob, left: 0, translate: "-50% 0", scale: `${s * (1 - 0.1 * pop)} ${s * (1 + 0.1 * pop)}`, transformOrigin: "50% 100%", rotate: `${tilt}deg`, imageRendering: "pixelated", filter: "drop-shadow(0 0 18px rgba(60,224,255,0.25))" }}
      />
    </div>
  );
};

// ---- building blocks ----
const pop = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });

const Foto: React.FC<{ src: string; dark?: number; blur?: number; zoom?: [number, number]; f: number; at: number }> = ({ src, dark = 0.45, blur = 0, zoom = [1.08, 1.18], f, at }) => (
  <AbsoluteFill style={{ overflow: "hidden", background: INK }}>
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(f - at, [0, 120], zoom, clamp)), filter: `blur(${blur}px)` }} />
    <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,6,10,${dark}) 0%, rgba(7,6,10,${dark * 0.6}) 45%, rgba(7,6,10,${Math.min(0.92, dark + 0.35)}) 100%)` }} />
  </AbsoluteFill>
);

const Holo: React.FC<{ f: number; bottom?: string }> = ({ f, bottom = "#0B2A3A" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 35%, ${bottom} 0%, #05070D 75%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(60,224,255,0.07) 2px, transparent 2px), linear-gradient(90deg, rgba(60,224,255,0.07) 2px, transparent 2px)", backgroundSize: "48px 48px", translate: `0 ${(f * 1.5) % 48}px` }} />
    <AbsoluteFill style={{ background: "repeating-linear-gradient(180deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 6px)" }} />
  </AbsoluteFill>
);


// hologram panel (thin cyan frame with corner ticks, translucent)
const Panel: React.FC<{ f: number; at: number; x: number; y: number; w: number; h: number; color?: string; children?: React.ReactNode; tilt?: number }> = ({ f, at, x, y, w, h, color = CYAN, children, tilt = 0 }) => {
  const p = pop(f, at, 10);
  const flick = Math.floor(f / 3) % 17 === 0 ? 0.75 : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, scale: `${p} ${Math.min(1, p * 1.2)}`, opacity: (p > 0.02 ? 1 : 0) * flick, rotate: `${tilt}deg`, background: "rgba(10,30,45,0.72)", border: `4px solid ${color}`, boxShadow: `0 0 28px ${color}66, inset 0 0 40px ${color}22` }}>
      {children}
    </div>
  );
};


const Subtitulos: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const ws = boca.words;
  const i = ws.findIndex((w) => t >= w.start - 0.05 && t < w.end + 0.25);
  if (i < 0) return null;
  const g0 = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 300, right: 300, top: 965, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 50, lineHeight: 1.15, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}, -2px -2px 0 ${INK}` }}>
      {ws.slice(g0, g0 + 4).map((w, k) => (
        <span key={k} style={{ color: g0 + k === i ? YEL : "#FFFFFF" }}>{w.w} </span>
      ))}
    </div>
  );
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.3 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

// ---- drawings (16:9: TANIX on one side, the content on the other) ----
const L = 760; // left edge of the content when TANIX stands on the left

const Big: React.FC<{ f: number; at: number; text: string; x?: number; y: number; size?: number; color?: string; w?: number }> = ({ f, at, text, x = L, y, size = 84, color = "#FFFFFF", w = 1100 }) => {
  const p = pop(f, at, 8);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, fontFamily: px, fontWeight: 700, fontSize: size, lineHeight: 1.05, color, textShadow: `6px 6px 0 ${INK}`, scale: String(p), transformOrigin: "0 50%", opacity: p > 0.02 ? 1 : 0 }}>{text}</div>
  );
};

const Logo: React.FC<{ x: number; y: number; w: number; f: number; at: number }> = ({ x, y, w, f, at }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, scale: String(pop(f, at, 12)) }}>
    <Img src={staticFile("logo-tanosoft.png")} style={{ width: "100%", display: "block" }} />
  </div>
);

const Browser: React.FC<{ x: number; y: number; w: number; h: number; url?: string; children?: React.ReactNode; border?: string }> = ({ x, y, w, h, url, children, border = INK }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#FFFFFF", border: `6px solid ${border}`, boxShadow: `10px 10px 0 ${INK}`, overflow: "hidden" }}>
    <div style={{ height: 44, background: "#E6E8EE", display: "flex", alignItems: "center", gap: 10, padding: "0 14px", borderBottom: `4px solid ${INK}` }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: "50%", background: c }} />)}
      {url ? <div style={{ marginLeft: 12, flex: 1, height: 28, background: "#FFFFFF", borderRadius: 6, fontFamily: mono, fontSize: 20, lineHeight: "28px", paddingLeft: 12, color: "#333" }}>{url}</div> : null}
    </div>
    {children}
  </div>
);

// a small sample site: header, hero, three cards
const Site: React.FC<{ f: number; at: number; narrow?: boolean }> = ({ f, at, narrow }) => (
  <div style={{ padding: narrow ? 12 : 20 }}>
    <div style={{ height: narrow ? 30 : 46, background: WINE, marginBottom: 14, opacity: pop(f, at, 6) }} />
    <div style={{ height: narrow ? 120 : 170, background: "linear-gradient(135deg, #1F0A10, #7B1E33)", marginBottom: 14, display: "flex", alignItems: "center", paddingLeft: 20, fontFamily: px, fontSize: narrow ? 26 : 44, color: "#FFFFFF", opacity: pop(f, at + 6, 6) }}>Tu negocio</div>
    <div style={{ display: "flex", flexDirection: narrow ? "column" : "row", gap: 12 }}>
      {[0, 1, 2].map((k) => <div key={k} style={{ flex: 1, height: narrow ? 70 : 150, background: ["#E9D8BE", "#F6D6DE", "#D6EEF6"][k], border: `3px solid ${INK}`, opacity: pop(f, at + 12 + k * 4, 6) }} />)}
    </div>
  </div>
);

const Card: React.FC<{ f: number; at: number; x: number; y: number; w: number; h: number; title: string; sub: string; color: string; active?: boolean }> = ({ f, at, x, y, w, h, title, sub, color, active = true }) => (
  <Panel f={f} at={at} x={x} y={y} w={w} h={h} color={active ? color : "#3A4250"}>
    <div style={{ padding: "20px 26px" }}>
      <div style={{ fontFamily: px, fontWeight: 700, fontSize: 46, color: active ? color : "#8A93A3" }}>{title}</div>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 30, color: "#FFFFFF", marginTop: 8, lineHeight: 1.25 }}>{sub}</div>
    </div>
  </Panel>
);

// ---- the shots ----
type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // hello + welcome to TanoSoft
    draw: (f) => (
      <>
        <Foto src="react-next/web.jpg" f={f} at={0} dark={0.6} />
        <Big f={f} at={0} y={150} size={92} text="¡BIENVENIDO A" />
        <Logo f={f} at={T.tano0 - 6} x={L} y={300} w={560} />
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.tu - 3, // the question
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <Big f={f} at={T.tu} y={190} size={76} text="¿TU NEGOCIO TODAVÍA" />
        <Big f={f} at={T.tu + 8} y={280} size={76} color={YEL} text="NO ESTÁ EN INTERNET?" />
        {f >= T.o ? <Big f={f} at={T.o} y={470} size={76} text="¿O TIENES UNA IDEA" /> : null}
        {f >= T.o ? <Big f={f} at={T.o + 8} y={560} size={76} color={PINK} text="QUE NADIE HA CONSTRUIDO?" /> : null}
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.aqui - 3,
    draw: (f) => (
      <>
        <Foto src="react-next/manos.jpg" f={f} at={T.aqui} dark={0.6} />
        <PixelFx fx={sunburst} x={420} y={430} scale={7} at={T.aqui} opts={{ palette: ["#3a0c18", WINE, "#c0365a", PINK, "#ffb3cf", "#fff0f6", "#ffffff"] }} />
        <Big f={f} at={T.aqui} y={300} size={110} text="AQUÍ LA HACEMOS" />
        <Big f={f} at={T.aqui + 8} y={430} size={130} color={YEL} text="REALIDAD" />
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.creamos - 3, // responsive web pages
    draw: (f) => (
      <>
        <Holo f={f} />
        <Big f={f} at={T.creamos} y={90} size={64} text="PÁGINAS WEB MODERNAS Y RÁPIDAS" w={1150} />
        <Browser x={L} y={220} w={820} h={560} url="tunegocio.com">
          <Site f={f} at={T.creamos + 6} />
        </Browser>
        <div style={{ position: "absolute", left: 1620, top: 400, width: 250, height: 470, background: "#111", border: `8px solid ${INK}`, borderRadius: 34, boxShadow: `10px 10px 0 ${INK}`, overflow: "hidden", padding: "26px 8px", scale: String(pop(f, T.celular, 10)), opacity: f >= T.celular ? 1 : 0 }}>
          <div style={{ background: "#FFFFFF", height: "100%", borderRadius: 14, overflow: "hidden" }}><Site f={f} at={T.celular} narrow /></div>
        </div>
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.hacemos - 3, // web pages + online stores
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <Big f={f} at={T.hacemos} y={90} size={64} color={YEL} text="LO QUE CONSTRUIMOS" />
        <Card f={f} at={T.hacemos + 6} x={L} y={220} w={1080} h={260} color={PINK} title="Páginas web" sub="corporativas, de presentación, landing pages y para pequeños negocios" />
        <Card f={f} at={T.tiendas} x={L} y={520} w={1080} h={260} color={YEL} title="Tiendas en línea" sub="para mostrar tus productos y vender por internet" />
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.frente - 3, // frontend vs backend
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "linear-gradient(90deg, #0B2A3A 0%, #0B2A3A 50%, #0D1117 50%)" }} />
        <div style={{ position: "absolute", left: 0, top: 70, width: 960, textAlign: "center", fontFamily: px, fontSize: 60, color: CYAN, textShadow: `5px 5px 0 ${INK}` }}>FRONTEND</div>
        <div style={{ position: "absolute", left: 960, top: 70, width: 960, textAlign: "center", fontFamily: px, fontSize: 60, color: GREEN, textShadow: `5px 5px 0 ${INK}` }}>BACKEND</div>
        <div style={{ position: "absolute", left: 0, top: 150, width: 960, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#FFFFFF" }}>lo que ven tus clientes</div>
        <div style={{ position: "absolute", left: 960, top: 150, width: 960, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 34, color: "#FFFFFF", opacity: f >= T.motor ? 1 : 0 }}>el motor que trabaja por detrás</div>
        <Browser x={170} y={240} w={620} h={420} url="tutienda.com"><Site f={f} at={T.frente} /></Browser>
        <div style={{ position: "absolute", left: 1090, top: 250, fontFamily: mono, fontSize: 32, lineHeight: 1.5, color: "#D6E6FF", whiteSpace: "pre", opacity: f >= T.motor ? 1 : 0 }}>
          {["POST /pedidos", "→ validar usuario", "→ guardar pedido", "→ calcular total", "← 201 creado"].map((l, i) => (
            <div key={l} style={{ color: i === 4 ? GREEN : i === 0 ? YEL : "#D6E6FF", opacity: f >= T.motor + i * 5 ? 1 : 0 }}>{l}</div>
          ))}
        </div>
        <Tanix f={f} x={960} y={1010} s={1.9} />
      </>
    ),
  },
  {
    from: T.bases - 3, // SQL databases
    draw: (f) => (
      <>
        <Holo f={f} bottom="#0A2A16" />
        <Big f={f} at={T.bases} y={90} size={70} color={GREEN} text="BASES DE DATOS" />
        <Panel f={f} at={T.bases + 4} x={L} y={210} w={1080} h={110} color={GREEN}>
          <div style={{ padding: "26px 30px", fontFamily: mono, fontSize: 40, color: GREEN }}>SELECT * FROM clientes;</div>
        </Panel>
        <div style={{ position: "absolute", left: L, top: 350, width: 1080, fontFamily: mono, fontSize: 32, color: "#FFFFFF" }}>
          {[["id", "nombre", "ciudad", "compras"], ["1", "Ana", "Medellín", "12"], ["2", "Luis", "Bogotá", "7"], ["3", "Sara", "Cali", "21"], ["4", "Pedro", "Cartagena", "4"]].map((r, i) => (
            <div key={i} style={{ display: "flex", borderBottom: "3px solid rgba(60,240,138,0.4)", background: i === 0 ? "rgba(60,240,138,0.2)" : "transparent", opacity: f >= T.bases + 10 + i * 5 ? 1 : 0, padding: "12px 0" }}>
              {r.map((c, k) => <div key={k} style={{ flex: k === 1 ? 2 : 1.4, paddingLeft: 20, color: i === 0 ? GREEN : "#FFFFFF" }}>{c}</div>)}
            </div>
          ))}
        </div>
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.autom - 3, // n8n automation flow (same steps as the site)
    draw: (f) => {
      const nodes = ["Inicio", "Filtro", "Datos", "Enviar"];
      const dot = ((f - T.autom) % 60) / 60;
      return (
        <>
          <Holo f={f} bottom="#1A1030" />
          <Big f={f} at={T.autom} y={90} size={64} color={PINK} text="AUTOMATIZACIÓN CON n8n" />
          <Big f={f} at={T.autom + 30} y={180} size={40} text="las tareas repetitivas se hacen solas" />
          <div style={{ position: "absolute", left: L + 40, top: 520, width: 1000, height: 10, background: "rgba(255,92,154,0.35)" }} />
          <div style={{ position: "absolute", left: L + 40 + dot * 1000 - 14, top: 510, width: 30, height: 30, borderRadius: "50%", background: YEL, boxShadow: `0 0 20px ${YEL}`, opacity: f >= T.autom + 30 ? 1 : 0 }} />
          {nodes.map((n, i) => (
            <Panel key={n} f={f} at={T.autom + 8 + i * 6} x={L + i * 300} y={440} w={230} h={170} color={[CYAN, YEL, GREEN, PINK][i]}>
              <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 44, color: "#FFFFFF" }}>{n}</div>
            </Panel>
          ))}
          <Tanix f={f} x={420} y={1000} s={2.4} />
        </>
      );
    },
  },
  {
    from: T.mant - 3, // maintenance
    draw: (f) => (
      <>
        <Foto src="react-next/codigo.jpg" f={f} at={T.mant} dark={0.7} />
        <Big f={f} at={T.mant} y={110} size={70} color={YEL} text="MANTENIMIENTO" />
        {[["Errores corregidos", T.mant + 10], ["Sitio actualizado", T.mant + 20], ["Funcionando", T.mant + 30]].map(([t, at], i) => (
          <div key={t as string} style={{ position: "absolute", left: L, top: 280 + i * 150, display: "flex", alignItems: "center", gap: 26, opacity: f >= (at as number) ? 1 : 0, scale: String(pop(f, at as number)) , transformOrigin: "0 50%" }}>
            <div style={{ width: 80, height: 80, background: GREEN, border: `6px solid ${INK}`, position: "relative" }}>
              <div style={{ position: "absolute", left: 16, top: 6, width: 22, height: 44, borderRight: `10px solid ${INK}`, borderBottom: `10px solid ${INK}`, rotate: "40deg" }} />
            </div>
            <div style={{ fontFamily: px, fontSize: 60, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>{t}</div>
          </div>
        ))}
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.como - 3, // how we work: 5 steps
    draw: (f) => {
      const steps: [string, number][] = [["Escuchamos tu idea", T.escuchamos], ["Definimos el alcance", T.definimos], ["Diseñamos", T.disenamos], ["Programamos", T.programamos], ["Entregamos", T.entregamos]];
      const prog = interpolate(f, [T.escuchamos, T.entregamos + 20], [0, 1], clamp);
      return (
        <>
          <Holo f={f} />
          <Big f={f} at={T.como} y={90} size={70} color={CYAN} text="¿CÓMO TRABAJAMOS?" />
          <div style={{ position: "absolute", left: L, top: 230, width: 1080, height: 22, background: "#1C2530", border: `4px solid ${INK}` }}>
            <div style={{ width: `${prog * 100}%`, height: "100%", background: GREEN }} />
          </div>
          {steps.map(([t, at], i) => (
            <div key={t} style={{ position: "absolute", left: L, top: 300 + i * 110, display: "flex", alignItems: "center", gap: 24, opacity: f >= at - 3 ? 1 : 0.18 }}>
              <div style={{ width: 80, height: 80, background: f >= at - 3 ? [CYAN, YEL, PINK, GREEN, "#FFFFFF"][i] : "#3A4250", border: `6px solid ${INK}`, fontFamily: px, fontSize: 48, color: INK, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
              <div style={{ fontFamily: px, fontSize: 56, color: "#FFFFFF", textShadow: `5px 5px 0 ${INK}` }}>{t}</div>
            </div>
          ))}
          <Tanix f={f} x={420} y={1000} s={2.4} />
        </>
      );
    },
  },
  {
    from: T.planes - 3, // three plans (no prices: they can change on the site)
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A2208" />
        <Big f={f} at={T.planes} y={90} size={70} color={YEL} text="TRES PLANES PARA EMPEZAR" />
        {[["Básico", "para empezar tu presencia digital", CYAN], ["Estándar", "una presencia más completa", YEL], ["Avanzado", "funciones a la medida", PINK]].map(([t, d, c], i) => (
          <Card key={t} f={f} at={T.planes + 12 + i * 8} x={L + i * 370} y={240} w={340} h={460} color={c} title={t} sub={d} />
        ))}
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.teoria - 3, // real projects (no client names)
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <Big f={f} at={T.teoria} y={80} size={70} color={GREEN} text="NO ES SOLO TEORÍA" />
        {[["Empresa de fotocopiadoras", "página web", T.foto, CYAN], ["Agencia de viajes", "página web", T.viajes, YEL], ["Sistema de asistencia", "estadísticas y mapa", T.asistencia, PINK]].map(([t, d, at, c], i) => (
          <Panel key={t as string} f={f} at={at as number} x={L + i * 370} y={210} w={340} h={520} color={c as string}>
            <div style={{ margin: 16, height: 230, background: "#FFFFFF", border: `4px solid ${INK}`, overflow: "hidden" }}>
              {i < 2 ? <Site f={f} at={at as number} narrow /> : (
                <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: "100%", padding: 16 }}>
                  {[40, 70, 55, 90, 65].map((h, k) => <div key={k} style={{ flex: 1, height: `${h * interpolate(f, [(at as number) + 4, (at as number) + 20], [0, 1], clamp)}%`, background: WINE }} />)}
                </div>
              )}
            </div>
            <div style={{ padding: "0 20px", fontFamily: px, fontSize: 38, color: c as string, lineHeight: 1.1 }}>{t}</div>
            <div style={{ padding: "8px 20px", fontFamily: sans, fontWeight: 700, fontSize: 28, color: "#FFFFFF" }}>{d}</div>
          </Panel>
        ))}
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.cada - 3,
    draw: (f) => (
      <>
        <Foto src="react-next/laptop.jpg" f={f} at={T.cada} dark={0.6} />
        <Big f={f} at={T.cada} x={L + 90} y={260} size={86} text="CADA PROYECTO RESOLVIÓ" />
        <Big f={f} at={T.cada + 8} x={L + 90} y={370} size={100} color={YEL} text="UNA NECESIDAD REAL" />
        <PixelFx fx={confetti} x={420} y={400} scale={6} at={T.cada} />
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.porque - 3, // not templates: custom software
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <div style={{ position: "absolute", left: L, top: 160, width: 520, height: 380, background: "#E6E8EE", border: `6px solid ${INK}`, opacity: pop(f, T.porque) }}>
          {[0, 1, 2, 3].map((k) => <div key={k} style={{ margin: 22, height: 54, background: "#C3C8D4" }} />)}
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 54, color: "#6A7080" }}>PLANTILLA</div>
          {f >= T.porque + 30 ? <div style={{ position: "absolute", left: -30, top: 170, width: 580, height: 26, background: "#FF4A4A", rotate: "-18deg", scale: `${interpolate(f, [T.porque + 30, T.porque + 38], [0, 1], clamp)} 1`, transformOrigin: "0 50%" }} /> : null}
        </div>
        {f >= T.software - 3 ? <Big f={f} at={T.software - 3} x={L} y={590} size={80} color={YEL} text="SOFTWARE A LA MEDIDA" /> : null}
        {f >= T.software - 3 ? <Big f={f} at={T.software + 6} x={L} y={690} size={56} text="DE TU NEGOCIO" /> : null}
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.desarrollamos - 3, // the slogan of the site + logo
    draw: (f) => (
      <>
        <Foto src="react-next/web.jpg" f={f} at={T.desarrollamos} dark={0.7} blur={3} />
        <PixelFx fx={sunburst} x={1250} y={380} scale={8} at={T.desarrollamos} opts={{ palette: ["#3a0c18", WINE, "#c0365a", PINK, "#ffb3cf", "#fff0f6", "#ffffff"] }} />
        <Logo f={f} at={T.desarrollamos} x={980} y={120} w={540} />
        <Big f={f} at={T.desarrollamos + 10} x={L} y={720} size={56} text="DESARROLLAMOS SOLUCIONES," w={1150} />
        <Big f={f} at={T.desarrollamos + 30} x={L} y={800} size={56} color={YEL} text="CONSTRUIMOS FUTURO" w={1150} />
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: T.listo - 3, // contact: the form on this page
    draw: (f) => (
      <>
        <Holo f={f} bottom="#0A2A3A" />
        <Big f={f} at={T.listo} y={80} size={72} color={YEL} text="¿LISTO PARA EMPEZAR?" />
        <Panel f={f} at={T.formulario - 6} x={L} y={210} w={720} h={560} color={CYAN}>
          <div style={{ padding: 30, fontFamily: px, fontSize: 44, color: CYAN }}>Cuéntanos tu idea</div>
          {["Nombre", "Correo", "Tu idea"].map((l, i) => (
            <div key={l} style={{ margin: "0 30px 22px", height: i === 2 ? 140 : 70, border: "4px solid rgba(255,255,255,0.6)", fontFamily: sans, fontWeight: 700, fontSize: 30, color: "#8FA3B8", padding: "16px 18px", opacity: pop(f, T.formulario + i * 5, 6) }}>{l}</div>
          ))}
          <div style={{ margin: "0 30px", width: 240, height: 70, background: f >= T.espero ? GREEN : WINE, border: `5px solid ${INK}`, fontFamily: px, fontSize: 40, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>Enviar</div>
        </Panel>
        <div style={{ position: "absolute", left: 1540, top: 360 + Math.abs(Math.sin(f / 6)) * 30, fontFamily: px, fontSize: 52, color: YEL, textAlign: "center", width: 320, opacity: f >= T.formulario ? 1 : 0 }}>
          aquí en la página
          <svg width={120} height={170} viewBox="0 0 120 170" style={{ display: "block", margin: "16px auto 0" }}>
            <path d="M60 0 V130 M20 95 L60 140 L100 95" fill="none" stroke={YEL} strokeWidth={18} strokeLinecap="square" />
          </svg>
        </div>
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
  {
    from: VOICE_END, // logo + TANIX
    draw: (f) => (
      <>
        <Holo f={f} bottom="#2A0A18" />
        <PixelFx fx={sunburst} x={1250} y={420} scale={9} at={VOICE_END} opts={{ palette: ["#3a0c18", WINE, "#c0365a", PINK, "#ffb3cf", "#fff0f6", "#ffffff"] }} />
        <Logo f={f} at={VOICE_END} x={960} y={130} w={580} />
        <Big f={f} at={VOICE_END + 12} x={L} y={790} size={60} color={YEL} text="tanosoft.onrender.com" w={1150} />
        <PixelFx fx={confetti} x={420} y={420} scale={6} at={VOICE_END + 4} />
        <Tanix f={f} x={420} y={1000} s={2.4} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

const Glitch: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -1 || t > 4) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 6 }, (_, i) => {
        const r = ((i * 7919 + (t + 3) * 104729) % 1000) / 1000;
        return <div key={i} style={{ position: "absolute", left: r * 200 - 100, top: r * 1060, width: 2200, height: 10 + r * 40, background: i % 3 === 0 ? PINK : i % 3 === 1 ? CYAN : INK, opacity: 0.7, mixBlendMode: i % 3 === 2 ? "normal" : "screen" }} />;
      })}
    </AbsoluteFill>
  );
};

export const TanixBienvenida: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <Glitch key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <Img src={staticFile("logo-tanosoft-icono.png")} style={{ position: "absolute", right: 34, top: 30, width: 86, opacity: 0.85 }} />
      <Audio src={staticFile("voiceover/tanosoft-bienvenida/voz.wav")} />
      <Audio src={staticFile("music/funky.mp3")} volume={(fr) => interpolate(fr, [0, 20, TANIX_BIENVENIDA_TOTAL - 50, TANIX_BIENVENIDA_TOTAL], [0, 0.1, 0.1, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 2} src="whoosh_1.wav" volume={0.15} />)}
      <Sfx at={T.tano0 - 6} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.aqui} src="riser_1.wav" volume={0.22} />
      <Sfx at={T.cada} src="pop_2.wav" volume={0.35} />
      <Sfx at={T.formulario} src="notify_1.wav" volume={0.35} />
    </AbsoluteFill>
  );
};

// First frame (cover/poster on the site): TANIX waving + welcome + real logo.
export const MiniTanixBienvenida: React.FC = () => (
  <AbsoluteFill style={{ background: INK }}>
    <Img src={staticFile("react-next/web.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.4)" }} />
    <div style={{ position: "absolute", left: L, top: 150, fontFamily: px, fontWeight: 700, fontSize: 92, color: "#FFFFFF", textShadow: `6px 6px 0 ${INK}` }}>¡BIENVENIDO A</div>
    <div style={{ position: "absolute", left: L, top: 300, width: 560, background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}>
      <Img src={staticFile("logo-tanosoft.png")} style={{ width: "100%", display: "block" }} />
    </div>
    <Img src={staticFile("tanix/v2/pose-06.png")} style={{ position: "absolute", left: 420, top: 1000, translate: "-50% -100%", scale: "2.4", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <Img src={staticFile("logo-tanosoft-icono.png")} style={{ position: "absolute", right: 34, top: 30, width: 86 }} />
  </AbsoluteFill>
);
