// TanoSoft: Windows vs Linux (user's request, 2026-12-14).
// TANIX method: a vet's site works on Windows, the logo vanishes on the Linux server (Logo.png vs logo.png) →
// plastilina houses (furnished vs build-it-yourself) → where each one lives → paths, commands, uppercase →
// the error shown side by side + the file-name rule → which one to learn (WSL) → 1991 + the Canberra penguin →
// command cheat sheet → challenge. Brands appear only as names and colours, never logos.
import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPixel } from "@remotion/google-fonts/PixelifySans";
import { loadFont as loadJetBrains } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadFredoka } from "@remotion/google-fonts/Fredoka";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as confetti from "pixelfx/fx/ui/confetti";
import * as sunburst from "pixelfx/fx/holy/sunburst";
import { sans } from "../../fonts";
import { PixelFx } from "../../marathon/paseo/pixel";
import boca from "../../boca-tanosoft-windows-linux.json";
import { clamp, TanoMark } from "../gitgithub";

const L = { subsets: ["latin", "latin-ext"] as ("latin" | "latin-ext")[] };
const mono = loadJetBrains("normal", { weights: ["500"], ...L }).fontFamily;
const px = loadPixel("normal", { weights: ["700"], ...L }).fontFamily;
const clay = loadFredoka("normal", { weights: ["700"], ...L }).fontFamily;

const INK = "#07060A";
const WINE = "#7B1E33";
const YEL = "#FFC72C";
const RED = "#E8262B";
const GREEN = "#2FBF5B";
const WIN = "#0078D4"; // Windows blue
const LNX = "#F5A800"; // Linux (penguin) yellow-orange
const PAPER = "#F7F3EA";
const FPS = 30;
const VOICE_END = Math.round(boca.seconds * FPS);
const END_HOLD = 120;
export const WINDOWS_LINUX_TOTAL = VOICE_END + END_HOLD;
const openAt = (f: number) => boca.open[f] ?? 0;
const cue = (() => {
  let last = 0;
  return (start: string) => {
    const i = boca.words.findIndex((w, k) => k >= last && w.w.startsWith(start));
    if (i < 0) throw new Error(`cue no encontrada: ${start}`);
    last = i + 1;
    return Math.round(boca.words[i].start * FPS);
  };
})();

const T = {
  hkO: cue("o"), dif: cue("diferencia"), escoger: cue("escoger"), brinda: cue("brinda"), nadie: cue("nadie"), pagina0: cue("página"), letra: cue("letra."), regalo: cue("regalo"), chuleta0: cue("chuleta"),
  le: cue("Le"), windows0: cue("Windows"), probe: cue("probé"), publique: cue("publiqué"), escribio: cue("escribió"), perrito: cue("perrito"),
  servidor: cue("servidor"), linux0: cue("Linux"), pinguino0: cue("pingüino"), pico0: cue("picó"), final: cue("final"),
  mira: cue("Mira"), windows1: cue("Windows"), pagas: cue("pagas"), linux1: cue("Linux"), piezas: cue("piezas"), paredes: cue("paredes"),
  donde: cue("¿Dónde"), oficina: cue("oficina"), android: cue("Android"), quinientos: cue("quinientos"), nueve: cue("nueve"),
  si: cue("Si"), sigue: cue("sigue"),
  tres: cue("Tres"), rutas: cue("rutas"), invertida: cue("invertida"), linuxR: cue("Linux"), comandos: cue("comandos"), dir: cue("dir"), ls: cue("ls"), limpiar: cue("limpiar"), cls: cue("cls"), clear: cue("clear"), mayus: cue("mayúsculas"),
  mira2: cue("Mira"), logo: cue("Logo"), archivo: cue("archivo"), winDice: cue("Windows"), linDice: cue("Linux"), existe: cue("existe"), por: cue("Por"),
  lo: cue("Lo"), nombres: cue("nombres"), cambie: cue("Cambié"), aparecio: cue("apareció"),
  la: cue("La"), foto: cue("foto"), ahora: cue("Ahora"),
  qY: cue("¿Y"), uno: cue("Uno"), gratis: cue("gratis"), codigo: cue("código"), cambiarlo: cue("cambiarlo"), dosB: cue("Dos"), revive: cue("revive"), w11: cue("11"), tresB: cue("Tres"), escritorio: cue("escritorio"), actualizar: cue("actualizar"), cuatro: cue("cuatro"), termB: cue("terminal"), servB: cue("servidores"),
  entonces: cue("Entonces"), juegos: cue("juegos"), servidores: cue("servidores"), dos: cue("dos"), wsl: cue("WSL"),
  yP: cue("¿Y"), mil: cue("mil"), linus: cue("Linus"), pasatiempo: cue("pasatiempo"), zoo: cue("zoológico"), pico: cue("picó"), pinguinitis: cue("pingüinitis"), tux: cue("Tux"),
  tanosoft: cue("TanoSoft"), medida: cue("medida"),
  te: cue("Te"), chuleta: cue("chuleta"),
  reto: cue("Tu"), gatoA: cue("Gato"), gatoB: cue("gato"), siNo: cue("sí"),
  proximo: cue("próximo"), terminal: cue("terminal"), sigue2: cue("Sigue"),
};

const POSES: [number, number][] = [
  [0, 11], [T.escoger, 12], [T.brinda, 13], [T.pagina0, 9], [T.regalo, 22], [T.le, 5], [T.probe, 13], [T.escribio, 9], [T.servidor, 6], [T.final, 11],
  [T.mira, 12], [T.donde, 5], [T.si, 18], [T.tres, 12], [T.mira2, 6], [T.lo, 5], [T.aparecio, 15], [T.la, 21],
  [T.qY, 11], [T.gratis, 15], [T.revive, 13], [T.tresB, 18], [T.cuatro, 12], [T.entonces, 6], [T.dos, 13], [T.yP, 11], [T.pico, 9], [T.tux, 7], [T.tanosoft, 17], [T.te, 22], [T.reto, 2],
  [T.proximo, 6], [T.sigue2, 4], [VOICE_END, 21],
];
const poseFor = (f: number) => {
  let cur = { from: 0, pose: 11 };
  for (const [from, pose] of POSES) if (f >= from - 3) cur = { from: from - 3, pose };
  return cur;
};
const Tanix: React.FC<{ f: number; x: number; y: number; s?: number }> = ({ f, x, y, s = 1.4 }) => {
  const cur = poseFor(f);
  const t = f - cur.from;
  const pp = Math.exp(-t / 5) * Math.cos(t * 0.8);
  const o = openAt(f);
  const bob = -o * 14 + Math.sin(f / 14) * 3;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0 }}>
      <div style={{ position: "absolute", left: -55 * s, top: -8 * s, width: 110 * s, height: 14 * s, borderRadius: "50%", background: "rgba(0,0,0,0.35)" }} />
      <Img src={staticFile(`tanix/v2/pose-${String(cur.pose).padStart(2, "0")}.png`)} style={{ position: "absolute", bottom: -bob, left: 0, translate: "-50% 0", scale: `${s * (1 - 0.1 * pp)} ${s * (1 + 0.1 * pp)}`, transformOrigin: "50% 100%", rotate: `${Math.sin(f / 11) * 1.5 + o * 1.5}deg`, imageRendering: "pixelated" }} />
    </div>
  );
};

const pop = (f: number, at: number, len = 10) => interpolate(f, [at, at + len], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.7)) });
const vis = (p: number) => (p > 0.02 ? 1 : 0);

const Title: React.FC<{ f: number; at: number; text: string; top: number; size?: number; color?: string; font?: string }> = ({ f, at, text, top, size = 80, color = "#FFFFFF", font = px }) => {
  const p = pop(f, at, 8);
  return <div style={{ position: "absolute", left: 50, right: 50, top, textAlign: "center", fontFamily: font, fontSize: size, lineHeight: 1.05, color, textShadow: `6px 6px 0 ${INK}`, scale: String(p), opacity: vis(p) }}>{text}</div>;
};

const Subtitulos: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS;
  const ws = boca.words;
  const i = ws.findIndex((w) => t >= w.start - 0.05 && t < w.end + 0.25);
  if (i < 0) return null;
  const g0 = Math.floor(i / 4) * 4;
  return (
    <div style={{ position: "absolute", left: 60, right: 60, top: 1610, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 58, lineHeight: 1.15, color: "#FFFFFF", textShadow: `4px 4px 0 ${INK}, -2px -2px 0 ${INK}, 0 0 14px ${INK}` }}>
      {ws.slice(g0, g0 + 4).filter((w) => w.w).map((w, k) => <span key={k} style={{ color: ws.indexOf(w) === i ? YEL : "#FFFFFF" }}>{w.w} </span>)}
    </div>
  );
};

const Sfx: React.FC<{ at: number; src: string; volume?: number }> = ({ at, src, volume = 0.3 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={90} layout="none">
    <Audio src={staticFile(`sfx/${src}`)} volume={volume} />
  </Sequence>
);

const Bg: React.FC<{ f: number; tone: string }> = ({ f, tone }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 28%, ${tone} 0%, #06070B 80%)`, overflow: "hidden" }}>
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.04) 2px, transparent 2px)", backgroundSize: "60px 60px", translate: `0 ${(f * 0.7) % 60}px` }} />
  </AbsoluteFill>
);

// the vet's website
const Site: React.FC<{ w: number; broken?: boolean; realDog?: boolean }> = ({ w, broken, realDog }) => {
  const k = w / 900;
  return (
    <div style={{ width: w, background: "#FFFFFF", border: `${8 * k}px solid ${INK}`, borderRadius: 20 * k, overflow: "hidden", boxShadow: `${12 * k}px ${12 * k}px 0 rgba(0,0,0,0.4)` }}>
      <div style={{ height: 54 * k, background: "#DDD", display: "flex", alignItems: "center", paddingLeft: 20 * k, gap: 12 * k }}>
        {[RED, YEL, GREEN].map((c) => <div key={c} style={{ width: 20 * k, height: 20 * k, borderRadius: 10 * k, background: c }} />)}
        <div style={{ fontFamily: mono, fontSize: 24 * k, color: "#555", marginLeft: 16 * k }}>patitas-vet.com</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 26 * k, padding: `${30 * k}px ${36 * k}px`, background: "#E9F6F1" }}>
        <div style={{ width: 150 * k, height: 150 * k, borderRadius: 24 * k, border: broken ? `${5 * k}px dashed #999` : `${5 * k}px solid ${INK}`, background: broken ? "#F3F3F3" : "#FFD9A0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: (broken ? 60 : 100) * k }}>{broken ? "🖼️❌" : realDog ? "🐕" : "🐶"}</div>
        <div>
          <div style={{ fontFamily: clay, fontSize: 64 * k, color: "#167A5B", lineHeight: 1 }}>Patitas</div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34 * k, color: "#333" }}>Veterinaria</div>
        </div>
      </div>
      <div style={{ padding: `${24 * k}px ${36 * k}px ${30 * k}px` }}>
        {["Consultas", "Vacunas", "Peluquería"].map((t) => <div key={t} style={{ fontFamily: sans, fontWeight: 700, fontSize: 32 * k, color: "#333", padding: `${10 * k}px 0`, borderBottom: `${2 * k}px solid #EEE` }}>🐾 {t}</div>)}
        <div style={{ marginTop: 20 * k, display: "inline-block", padding: `${14 * k}px ${30 * k}px`, background: "#167A5B", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 30 * k, borderRadius: 12 * k }}>Pedir cita</div>
      </div>
    </div>
  );
};

const Term: React.FC<{ x: number; y: number; w: number; h: number; title: string; color: string; children?: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, h, title, color, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "#0C0C10", border: `6px solid ${INK}`, borderRadius: 14, overflow: "hidden", boxShadow: `10px 10px 0 ${INK}`, ...style }}>
    <div style={{ height: 50, background: color, fontFamily: px, fontSize: 30, color: INK, display: "flex", alignItems: "center", paddingLeft: 18 }}>{title}</div>
    <div style={{ padding: "16px 20px", fontFamily: mono, fontSize: 34, color: "#EDEAF5", lineHeight: 1.4, whiteSpace: "pre", fontVariantLigatures: "none" }}>{children}</div>
  </div>
);
const typed = (f: number, at: number, text: string, speed = 2) => text.slice(0, Math.max(0, Math.floor((f - at) / speed)));

type Shot = { from: number; draw: (f: number) => React.ReactNode };
const SHOTS: Shot[] = [
  {
    from: 0, // hook: Windows or Linux?
    draw: (f) => {
      const k = pop(f, 0, 12);
      return (
        <>
          <AbsoluteFill style={{ background: `linear-gradient(90deg, ${WIN} 50%, ${LNX} 50%)` }} />
          <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.08) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.08) 2px, transparent 2px)", backgroundSize: "60px 60px", translate: `0 ${(f * 0.7) % 60}px` }} />
          <div style={{ position: "absolute", left: 0, width: 540, top: 260, textAlign: "center", fontFamily: clay, fontSize: 130, color: "#FFFFFF", textShadow: `7px 7px 0 ${INK}`, translate: `${(1 - k) * -500}px 0` }}>Windows</div>
          <div style={{ position: "absolute", left: 540, width: 540, top: 260, textAlign: "center", fontFamily: clay, fontSize: 130, color: INK, textShadow: "5px 5px 0 #FFFFFF", translate: `${(1 - k) * 500}px 0` }}>Linux</div>
          <div style={{ position: "absolute", left: 250, top: 520, fontSize: 230, scale: String(pop(f, 4)), rotate: `${Math.sin(f / 9) * 4}deg` }}>🪟</div>
          <div style={{ position: "absolute", left: 700, top: 520, fontSize: 230, scale: String(pop(f, 8)), rotate: `${Math.sin(f / 7) * 8}deg` }}>🐧</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: px, fontSize: 200, color: YEL, textShadow: `8px 8px 0 ${INK}`, scale: String(pop(f, T.hkO)), opacity: vis(pop(f, T.hkO)) }}>¿?</div>
          <Tanix f={f} x={540} y={1560} s={1.1} />
        </>
      );
    },
  },
  {
    from: T.dif - 3, // the difference: three things that change
    draw: (f) => (
      <>
        <Bg f={f} tone="#14243A" />
        <Title f={f} at={T.dif} top={110} size={76} text="¿LA DIFERENCIA?" />
        {[["C:\\fotos", "/home/fotos"], ["dir", "ls"], ["Logo = logo", "Logo ≠ logo"]].map(([w, l], i) => {
          const p = pop(f, T.dif + 2 + i * 4, 6);
          return (
            <div key={i} style={{ position: "absolute", left: 50, right: 50, top: 300 + i * 260, display: "flex", gap: 30, scale: String(p), opacity: vis(p) }}>
              <div style={{ flex: 1, padding: "34px 0", background: WIN, border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, textAlign: "center", fontFamily: mono, fontSize: 54, color: "#FFFFFF" }}>{w}</div>
              <div style={{ flex: 1, padding: "34px 0", background: LNX, border: `6px solid ${INK}`, boxShadow: `8px 8px 0 ${INK}`, textAlign: "center", fontFamily: mono, fontSize: 54, color: INK }}>{l}</div>
            </div>
          );
        })}
      </>
    ),
  },
  {
    from: T.escoger - 3, // which one to choose: a seesaw
    draw: (f) => {
      const tilt = Math.sin((f - T.escoger) / 9) * 12;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFE9B0 0%, #F7C96B 100%)" }} />
          <Title f={f} at={T.escoger} top={110} size={80} color={INK} text="¿CUÁL ESCOJO?" font={clay} />
          <div style={{ position: "absolute", left: 90, top: 760, width: 900, height: 26, background: INK, borderRadius: 13, rotate: `${tilt}deg` }}>
            <div style={{ position: "absolute", left: 0, top: -230, width: 230, height: 220, background: WIN, border: `7px solid ${INK}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: clay, fontSize: 52, color: "#FFFFFF", rotate: `${-tilt}deg` }}>Windows</div>
            <div style={{ position: "absolute", right: 0, top: -230, width: 230, height: 220, background: LNX, border: `7px solid ${INK}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: clay, fontSize: 60, color: INK, rotate: `${-tilt}deg` }}>Linux</div>
          </div>
          <div style={{ position: "absolute", left: 470, top: 786, width: 0, height: 0, borderLeft: "70px solid transparent", borderRight: "70px solid transparent", borderBottom: `150px solid ${WINE}` }} />
          <Tanix f={f} x={540} y={1560} s={1.1} />
        </>
      );
    },
  },
  {
    from: T.brinda - 3, // what Linux gives you: a gift box
    draw: (f) => {
      const open = f >= T.nadie;
      return (
        <>
          <Bg f={f} tone="#3A2A00" />
          <Title f={f} at={T.brinda} top={110} size={64} color={LNX} text="¿QUÉ TE BRINDA LINUX?" />
          <div style={{ position: "absolute", left: 340, top: 560, width: 400, height: 340, background: LNX, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}` }}>
            <div style={{ position: "absolute", left: 170, top: 0, width: 44, height: "100%", background: WINE }} />
          </div>
          <div style={{ position: "absolute", left: 310, top: 470, width: 460, height: 100, background: LNX, border: `8px solid ${INK}`, translate: open ? `0 ${-Math.min(240, (f - T.nadie) * 24)}px` : "0 0", rotate: open ? "-14deg" : `${Math.sin(f) * 3}deg` }}>
            <div style={{ position: "absolute", left: 186, top: 0, width: 44, height: "100%", background: WINE }} />
          </div>
          {open ? <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: px, fontSize: 200, color: YEL, textShadow: `8px 8px 0 ${INK}`, scale: String(pop(f, T.nadie + 4)) }}>?</div> : null}
          {open ? <Title f={f} at={T.nadie + 4} top={1010} size={56} text="LO QUE CASI NADIE TE CUENTA" /> : null}
        </>
      );
    },
  },
  {
    from: T.pagina0 - 3, // one letter took down a site + gift at the end
    draw: (f) => {
      const gift = f >= T.regalo - 3;
      return gift ? (
        <>
          <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
          <PixelFx fx={confetti} x={540} y={300} scale={8} at={T.regalo} />
          <div style={{ position: "absolute", left: 150, top: 330, width: 780, height: 820, background: PAPER, border: `8px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}`, rotate: "-3deg", padding: 40, boxSizing: "border-box", filter: "blur(9px)" }}>
            {["dir   ·  ls", "cls   ·  clear", "cd    ·  cd", "copy  ·  cp", "del   ·  rm", "type  ·  cat"].map((t) => <div key={t} style={{ fontFamily: mono, fontSize: 56, color: INK, marginBottom: 40 }}>{t}</div>)}
          </div>
          <Title f={f} at={T.regalo} top={110} size={70} color={YEL} text="🎁 CHULETA DE COMANDOS" />
          <Title f={f} at={T.chuleta0} top={1220} size={80} text="AL FINAL" />
        </>
      ) : (
        <>
          <Bg f={f} tone="#3A0A10" />
          <div style={{ position: "absolute", left: 90, top: 200, rotate: "-2deg" }}><Site w={900} broken={f >= T.pagina0 + 12} /></div>
          {f >= T.letra ? (
            <div style={{ position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", scale: String(pop(f, T.letra)) }}>
              <span style={{ fontFamily: mono, fontSize: 240, color: RED, textShadow: `8px 8px 0 ${INK}` }}>L</span>
              <span style={{ fontFamily: px, fontSize: 120, color: "#FFFFFF", margin: "0 30px" }}>≠</span>
              <span style={{ fontFamily: mono, fontSize: 240, color: GREEN, textShadow: `8px 8px 0 ${INK}` }}>l</span>
            </div>
          ) : null}
          <Title f={f} at={T.pagina0 + 12} top={90} size={64} color={RED} text="¿Y EL LOGO?" />
        </>
      );
    },
  },
  {
    from: T.le - 3, // made on Windows, published, the owner writes
    draw: (f) => (
      <>
        <Bg f={f} tone="#0B2A4A" />
        <div style={{ position: "absolute", left: 70, top: 200, width: 940, height: 640, background: "#1B1B22", border: `10px solid ${INK}`, borderRadius: 20, padding: 18, boxSizing: "border-box" }}>
          <div style={{ width: "100%", height: "100%", background: "linear-gradient(160deg, #3C8DE0, #0B4FA0)", position: "relative", overflow: "hidden", borderRadius: 6 }}>
            <div style={{ position: "absolute", left: 70, top: 40, scale: "0.78", transformOrigin: "0 0" }}><Site w={900} /></div>
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 44, background: "rgba(10,20,40,0.85)", fontFamily: sans, fontWeight: 700, fontSize: 24, color: "#FFFFFF", display: "flex", alignItems: "center", paddingLeft: 16 }}>Windows</div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 20, top: 850, width: 1040, height: 30, background: "#2A2A33", borderRadius: "0 0 30px 30px", border: `6px solid ${INK}` }} />
        {f >= T.probe ? <div style={{ position: "absolute", left: 820, top: 240, fontSize: 120, color: GREEN, scale: String(pop(f, T.probe)) }}>✔</div> : null}
        {f >= T.publique && f < T.escribio ? <div style={{ position: "absolute", left: 470, top: 960, fontSize: 130, translate: `0 ${-(f - T.publique) * 8}px` }}>🚀</div> : null}
        {f >= T.escribio ? (
          <div style={{ position: "absolute", left: 160, top: 960, width: 760, padding: "26px 32px", background: "#DCF8C6", border: `7px solid ${INK}`, borderRadius: 36, boxShadow: `10px 10px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 52, color: INK, scale: String(pop(f, T.escribio)) }}>
            <div style={{ fontSize: 30, color: "#167A5B" }}>Dueña de Patitas</div>
            Oye, ¿y el perrito del logo? 🐶
          </div>
        ) : null}
        <Title f={f} at={T.le} top={90} size={56} text="PÁGINA PARA UNA VETERINARIA" />
        <Tanix f={f} x={900} y={1560} s={0.95} />
      </>
    ),
  },
  {
    from: T.servidor - 3, // the Linux server + the penguin teaser
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A2A00" />
        <div style={{ position: "absolute", left: 300, top: 220, width: 480, height: 720, background: "#22242C", border: `8px solid ${INK}`, borderRadius: 16, boxShadow: `12px 12px 0 ${INK}` }}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ margin: "20px 24px", height: 90, background: "#30333D", border: `4px solid ${INK}`, borderRadius: 8, display: "flex", alignItems: "center", gap: 14, paddingLeft: 20 }}>
              {[0, 1, 2].map((j) => <div key={j} style={{ width: 18, height: 18, borderRadius: 9, background: (Math.floor(f / 6) + i + j) % 3 ? GREEN : "#114422" }} />)}
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 980, textAlign: "center", fontFamily: clay, fontSize: 130, color: LNX, textShadow: `7px 7px 0 ${INK}`, scale: String(pop(f, T.linux0)), opacity: vis(pop(f, T.linux0)) }}>Linux</div>
        {f >= T.pinguino0 ? <div style={{ position: "absolute", left: 720, top: 640, fontSize: 200, scale: String(pop(f, T.pinguino0)), rotate: `${Math.sin(f / 5) * 8}deg` }}>🐧</div> : null}
        {f >= T.pico0 ? <div style={{ position: "absolute", left: 120, top: 640, fontSize: 160, scale: String(pop(f, T.pico0)) }}>☝️💥</div> : null}
        <Title f={f} at={T.servidor} top={90} size={60} text="EL SERVIDOR DE INTERNET" />
        <Title f={f} at={T.final} top={1160} size={52} color={YEL} text="LA HISTORIA DEL PINGÜINO: AL FINAL" />
      </>
    ),
  },
  {
    from: T.mira - 3, // clay houses
    draw: (f) => {
      const built = Math.floor(interpolate(f, [T.piezas, T.piezas + 30], [0, 9], clamp));
      const wall = f >= T.paredes ? ["#7FD36B", "#FF8FB1", "#6BC5FF"][Math.floor((f - T.paredes) / 10) % 3] : LNX;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #BFE3F2 0%, #8EC07C 70%)" }} />
          <Title f={f} at={T.mira} top={90} size={58} text="DOS CASAS DE PLASTILINA" />
          {/* Windows: furnished */}
          <div style={{ position: "absolute", left: 50, top: 400, width: 460, opacity: vis(pop(f, T.windows1)), scale: String(pop(f, T.windows1)) }}>
            <div style={{ width: 0, height: 0, borderLeft: "230px solid transparent", borderRight: "230px solid transparent", borderBottom: `180px solid #2B5FA8` }} />
            <div style={{ width: 460, height: 380, background: WIN, border: `8px solid ${INK}`, borderRadius: 24, boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 10, fontSize: 90, boxShadow: "inset -16px -16px 0 rgba(0,0,0,0.2)" }}>🛋️📺🛏️🖼️</div>
            <div style={{ fontFamily: clay, fontSize: 64, color: WIN, textAlign: "center", marginTop: 10, textShadow: "3px 3px 0 #FFFFFF" }}>Windows</div>
            {f >= T.pagas ? <div style={{ position: "absolute", left: 300, top: 120, padding: "6px 20px", background: YEL, border: `5px solid ${INK}`, fontFamily: px, fontSize: 48, rotate: "8deg", scale: String(pop(f, T.pagas)) }}>$ PAGO</div> : null}
          </div>
          {/* Linux: built from pieces */}
          <div style={{ position: "absolute", left: 570, top: 400, width: 460, opacity: vis(pop(f, T.linux1)), scale: String(pop(f, T.linux1)) }}>
            <div style={{ width: 0, height: 0, borderLeft: "230px solid transparent", borderRight: "230px solid transparent", borderBottom: `180px solid ${INK}`, opacity: built >= 9 ? 1 : 0.15 }} />
            <div style={{ width: 460, height: 380, display: "flex", flexWrap: "wrap", border: `8px dashed ${INK}`, boxSizing: "border-box" }}>
              {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ width: 148, height: 121, background: wall, border: `4px solid ${INK}`, borderRadius: 14, boxSizing: "border-box", opacity: i < built ? 1 : 0, translate: `0 ${i < built ? 0 : -60}px` }} />)}
            </div>
            <div style={{ fontFamily: clay, fontSize: 64, color: INK, textAlign: "center", marginTop: 10, textShadow: `3px 3px 0 ${LNX}` }}>Linux</div>
            {f >= T.linux1 + 20 ? <div style={{ position: "absolute", left: 260, top: 120, padding: "6px 20px", background: GREEN, border: `5px solid ${INK}`, fontFamily: px, fontSize: 48, color: "#FFFFFF", rotate: "-8deg", scale: String(pop(f, T.linux1 + 20)) }}>GRATIS</div> : null}
          </div>
          {f >= T.paredes ? <Title f={f} at={T.paredes} top={1180} size={56} color={INK} text="¡HASTA LAS PAREDES!" /> : null}
        </>
      );
    },
  },
  {
    from: T.donde - 3, // where each one lives
    draw: (f) => {
      const cards: [number, string, string, string, string][] = [
        [T.oficina, "🏫", "Oficina y colegio", "Windows", WIN],
        [T.android, "📱", "Android por dentro", "Linux", LNX],
        [T.quinientos, "🖥️", "500 de 500 supercomputadores", "Linux", LNX],
        [T.nueve, "🌐", "9 de cada 10 páginas web", "familia de Linux", LNX],
      ];
      return (
        <>
          <Bg f={f} tone="#14243A" />
          <Title f={f} at={T.donde} top={90} size={66} text="¿DÓNDE VIVE CADA UNO?" />
          {cards.map(([at, e, label, os, c], i) => (
            <div key={label} style={{ position: "absolute", left: 50, top: 220 + i * 280, width: 980, height: 250, background: PAPER, border: `6px solid ${INK}`, borderLeft: `28px solid ${c}`, boxShadow: `10px 10px 0 ${INK}`, display: "flex", alignItems: "center", gap: 30, padding: "0 30px", boxSizing: "border-box", scale: String(pop(f, at)), opacity: vis(pop(f, at)) }}>
              <div style={{ fontSize: 120 }}>{e}</div>
              <div>
                <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 44, color: INK }}>{label}</div>
                <div style={{ fontFamily: px, fontSize: 52, color: c === LNX ? "#B06F00" : WIN, marginTop: 6 }}>→ {os}</div>
              </div>
            </div>
          ))}
        </>
      );
    },
  },
  {
    from: T.si - 3, // follow
    draw: (f) => {
      const done = f >= T.sigue + 8;
      return (
        <>
          <Bg f={f} tone="#3A1220" />
          <div style={{ position: "absolute", left: 190, top: 380, width: 700, height: 170, borderRadius: 90, background: done ? "#2A2A33" : YEL, color: done ? "#FFFFFF" : INK, border: `8px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, fontFamily: px, fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center", scale: String(pop(f, T.si) * (f >= T.sigue && f < T.sigue + 8 ? 0.93 : 1)) }}>{done ? "SIGUIENDO ✔" : "SEGUIR"}</div>
          <Title f={f} at={T.si} top={200} size={62} text="LO QUE PASA DETRÁS" />
          <Tanix f={f} x={540} y={1480} s={1.9} />
        </>
      );
    },
  },
  {
    from: T.tres - 3, // paths and commands
    draw: (f) => {
      const cmdPhase = f >= T.comandos - 3;
      const cleared = f >= T.clear + 6;
      return (
        <>
          <Bg f={f} tone="#1A1430" />
          <Title f={f} at={T.tres} top={90} size={60} text={cmdPhase ? "2. LOS COMANDOS" : "1. LAS RUTAS"} />
          {!cmdPhase ? (
            <>
              <div style={{ position: "absolute", left: 50, top: 300, width: 980, padding: "30px", background: "#0C0C10", border: `8px solid ${WIN}`, borderRadius: 16, fontFamily: mono, fontSize: 64, color: "#FFFFFF", boxSizing: "border-box", scale: String(pop(f, T.rutas)), opacity: vis(pop(f, T.rutas)) }}>
                <div style={{ fontFamily: px, fontSize: 34, color: WIN }}>WINDOWS</div>
                C:<span style={{ color: f >= T.invertida ? YEL : "#FFF", fontSize: f >= T.invertida ? 90 : 64 }}>\</span>Users<span style={{ color: f >= T.invertida ? YEL : "#FFF", fontSize: f >= T.invertida ? 90 : 64 }}>\</span>ana
              </div>
              <div style={{ position: "absolute", left: 50, top: 640, width: 980, padding: "30px", background: "#0C0C10", border: `8px solid ${LNX}`, borderRadius: 16, fontFamily: mono, fontSize: 64, color: "#FFFFFF", boxSizing: "border-box", scale: String(pop(f, T.linuxR)), opacity: vis(pop(f, T.linuxR)) }}>
                <div style={{ fontFamily: px, fontSize: 34, color: LNX }}>LINUX</div>
                <span style={{ color: YEL, fontSize: 90 }}>/</span>home<span style={{ color: YEL, fontSize: 90 }}>/</span>ana
              </div>
              {f >= T.invertida ? <div style={{ position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", fontFamily: mono, fontSize: 90, color: YEL }}>\ <span style={{ fontFamily: px, fontSize: 50, color: "#FFF" }}>vs</span> /</div> : null}
            </>
          ) : (
            <>
              <Term x={40} y={230} w={490} h={700} title="WINDOWS" color={WIN}>
                {!cleared || f < T.cls ? <>{"> " + typed(f, T.dir, "dir")}{f >= T.dir + 10 && !(f >= T.cls + 8) ? "\n fotos\n logo.png\n index.html" : ""}</> : null}
                {f >= T.cls ? `\n> ${typed(f, T.cls, "cls")}` : ""}
              </Term>
              <Term x={550} y={230} w={490} h={700} title="LINUX" color={LNX}>
                {!cleared ? <>{"$ " + typed(f, T.ls, "ls")}{f >= T.ls + 8 ? "\nfotos\nlogo.png\nindex.html" : ""}</> : null}
                {f >= T.clear && !cleared ? `\n$ ${typed(f, T.clear, "clear")}` : ""}
                {cleared ? "$ _" : ""}
              </Term>
              {f >= T.mayus ? (
                <div style={{ position: "absolute", left: 0, right: 0, top: 980, textAlign: "center", scale: String(pop(f, T.mayus)) }}>
                  <div style={{ fontFamily: px, fontSize: 60, color: RED, textShadow: `6px 6px 0 ${INK}` }}>3. LAS MAYÚSCULAS</div>
                  <div style={{ fontFamily: mono, fontSize: 150, color: "#FFFFFF" }}>A ≠ a</div>
                </div>
              ) : null}
            </>
          )}
        </>
      );
    },
  },
  {
    from: T.mira2 - 3, // the error, side by side
    draw: (f) => (
      <>
        <Bg f={f} tone="#20183A" />
        <div style={{ position: "absolute", left: 40, top: 100, width: 1000, padding: "18px 24px", background: "#14121C", border: `6px solid ${INK}`, borderRadius: 14, boxShadow: `10px 10px 0 ${INK}`, boxSizing: "border-box" }}>
          <div style={{ fontFamily: mono, fontSize: 22, color: "#8A8799" }}>index.html</div>
          <div style={{ fontFamily: mono, fontSize: 44, color: "#EDEAF5" }}>&lt;img src="<span style={{ color: RED, background: f >= T.logo ? "rgba(232,38,43,0.25)" : "transparent" }}>L</span>ogo.png"&gt;</div>
        </div>
        {f >= T.archivo ? (
          <div style={{ position: "absolute", left: 40, top: 270, width: 1000, padding: "18px 24px", background: PAPER, border: `6px solid ${INK}`, borderRadius: 14, boxSizing: "border-box", scale: String(pop(f, T.archivo)) }}>
            <div style={{ fontFamily: px, fontSize: 28, color: "#777" }}>📁 CARPETA DEL PROYECTO</div>
            <div style={{ fontFamily: mono, fontSize: 44, color: INK }}>🖼️ <span style={{ color: GREEN, background: "rgba(47,191,91,0.2)" }}>l</span>ogo.png</div>
          </div>
        ) : null}
        {[[T.winDice, "WINDOWS", WIN, "«da igual, es el mismo»", false], [T.linDice, "LINUX", LNX, "«ese archivo no existe»", true]].map(([at, os, c, say, broken], i) => (
          <div key={os as string} style={{ position: "absolute", left: 40 + i * 510, top: 500, width: 490, scale: String(pop(f, at as number)), opacity: vis(pop(f, at as number)) }}>
            <div style={{ padding: "8px 0", background: c as string, border: `6px solid ${INK}`, fontFamily: px, fontSize: 40, textAlign: "center", color: INK }}>{os as string}</div>
            <div style={{ marginTop: 16 }}><Site w={490} broken={broken as boolean} /></div>
            <div style={{ marginTop: 18, fontFamily: sans, fontWeight: 800, fontSize: 36, color: "#FFFFFF", textAlign: "center" }}>{say as string}</div>
            <div style={{ fontFamily: px, fontSize: 70, color: broken ? RED : GREEN, textAlign: "center" }}>{broken ? (f >= T.existe ? "✘ 404" : "") : "✔"}</div>
          </div>
        ))}
        {f >= T.por ? <Title f={f} at={T.por} top={1340} size={52} color={YEL} text="EN MI PC SÍ, EN INTERNET NO" /> : null}
      </>
    ),
  },
  {
    from: T.lo - 3, // the rule + the fix
    draw: (f) => {
      const fixed = f >= T.aparecio - 3;
      return (
        <>
          <Bg f={f} tone={fixed ? "#0A2A18" : "#1A1430"} />
          <Title f={f} at={T.lo} top={90} size={62} color={YEL} text="MI REGLA DE NOMBRES" />
          <div style={{ position: "absolute", left: 60, top: 210, width: 960, padding: "26px 34px", background: PAPER, border: `7px solid ${INK}`, boxShadow: `12px 12px 0 ${INK}`, boxSizing: "border-box", scale: String(pop(f, T.nombres)), opacity: vis(pop(f, T.nombres)) }}>
            {["✔ todo en minúscula", "✔ sin espacios", "✔ sin tildes"].map((t, i) => <div key={t} style={{ fontFamily: sans, fontWeight: 800, fontSize: 50, color: INK, opacity: f >= T.nombres + i * 20 ? 1 : 0 }}>{t}</div>)}
            <div style={{ marginTop: 20, fontFamily: mono, fontSize: 40, color: RED }}>✘ Foto Perro Café.JPG</div>
            <div style={{ fontFamily: mono, fontSize: 40, color: GREEN }}>✔ foto-perro-cafe.jpg</div>
          </div>
          <div style={{ position: "absolute", left: 140, top: 760, opacity: f >= T.cambie ? 1 : 0, scale: "0.89", transformOrigin: "0 0" }}><Site w={900} broken={!fixed} /></div>
          {fixed ? <PixelFx fx={confetti} x={300} y={900} scale={6} at={T.aparecio} /> : null}
        </>
      );
    },
  },
  {
    from: T.la - 3, // the real dog becomes the logo
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#E9F6F1" }} />
        <div style={{ position: "absolute", left: 300, top: 200, width: 480, padding: "26px 26px 80px", background: "#FFFFFF", border: `6px solid ${INK}`, rotate: `${interpolate(f, [T.foto, T.ahora], [-8, 0], clamp)}deg`, boxShadow: `14px 14px 0 rgba(0,0,0,0.25)`, scale: String(pop(f, T.foto)) }}>
          <div style={{ height: 400, background: "#FFD9A0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 280 }}>🐕</div>
        </div>
        {f >= T.ahora ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 900, textAlign: "center", fontFamily: mono, fontSize: 100, color: "#167A5B", scale: String(pop(f, T.ahora)) }}>logo.png</div>
        ) : null}
        <Title f={f} at={T.ahora + 15} top={1060} size={56} color={WINE} text="EN MINÚSCULA ✔" />
        <Tanix f={f} x={540} y={1570} s={1.0} />
      </>
    ),
  },
  {
    from: T.qY - 3, // what Linux gives you: 1 free and open
    draw: (f) => (
      <>
        <Bg f={f} tone="#123A22" />
        <Title f={f} at={T.qY} top={90} size={58} color={LNX} text="LO QUE TE BRINDA LINUX" />
        <div style={{ position: "absolute", left: 60, top: 230, fontFamily: px, fontSize: 150, color: YEL, textShadow: `6px 6px 0 ${INK}`, scale: String(pop(f, T.uno)) }}>1</div>
        <div style={{ position: "absolute", left: 220, top: 260, padding: "20px 40px", background: GREEN, border: `7px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, fontFamily: px, fontSize: 110, color: INK, rotate: "-4deg", scale: String(pop(f, T.gratis)), opacity: vis(pop(f, T.gratis)) }}>$0 GRATIS</div>
        {f >= T.codigo ? (
          <Term x={80} y={560} w={920} h={520} title="kernel/main.c  🔓" color={LNX} style={{ scale: String(pop(f, T.codigo)) }}>
            {typed(f, T.codigo + 4, "int main(void) {\n  arrancar();\n  // ¡puedes leerlo\n  //  y cambiarlo!\n}", 1)}
          </Term>
        ) : null}
        {f >= T.cambiarlo ? <div style={{ position: "absolute", left: 760, top: 900, fontSize: 150, scale: String(pop(f, T.cambiarlo)), rotate: `${Math.sin(f / 4) * 10}deg` }}>✏️</div> : null}
      </>
    ),
  },
  {
    from: T.dosB - 3, // 2 revives old computers
    draw: (f) => {
      const on = f >= T.w11 + 24;
      return (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #5B4A3A 0%, #2A211A 100%)" }} />
          <div style={{ position: "absolute", left: 60, top: 140, fontFamily: px, fontSize: 150, color: YEL, textShadow: `6px 6px 0 ${INK}` }}>2</div>
          <Title f={f} at={T.revive} top={180} size={60} text="REVIVE PCS VIEJOS" />
          <div style={{ position: "absolute", left: 200, top: 420, width: 680, height: 520, background: "#CFC6B0", border: `10px solid ${INK}`, borderRadius: 30, padding: 40, boxSizing: "border-box", rotate: on ? "0deg" : "-1deg" }}>
            <div style={{ width: "100%", height: "100%", background: on ? "linear-gradient(160deg, #F5A800, #C86B00)" : "#1A1A1A", border: `6px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 60, color: on ? INK : "#555", flexDirection: "column", gap: 10 }}>
              {on ? <><span style={{ fontSize: 140 }}>🐧</span>¡ENCENDIÓ!</> : f >= T.w11 ? <span style={{ color: RED, fontFamily: sans, fontWeight: 800, fontSize: 44, textAlign: "center", padding: 20, whiteSpace: "pre-line" }}>Windows 11:{"\n"}este equipo no cumple{"\n"}los requisitos ✘</span> : "zzz"}
            </div>
          </div>
          <div style={{ position: "absolute", left: 320, top: 940, width: 440, height: 70, background: "#B5AC96", border: `8px solid ${INK}` }} />
          {!on ? <div style={{ position: "absolute", left: 760, top: 380, fontSize: 90, opacity: 0.8 }}>🕸️</div> : null}
          {on ? <PixelFx fx={sunburst} x={540} y={680} scale={4} at={T.w11 + 24} opts={{ palette: ["#3a2a00", "#7a5200", LNX, "#ffd36b", "#fff6d8", "#ffffff"] }} /> : null}
        </>
      );
    },
  },
  {
    from: T.tresB - 3, // 3 you are in charge
    draw: (f) => {
      const themes = [["#2E3440", "#88C0D0"], ["#3B0A45", "#FF79C6"], ["#0F3D2E", "#7FD36B"], ["#F7F3EA", "#E8262B"]];
      const [bg, ac] = themes[Math.floor(Math.max(0, f - T.escritorio) / 9) % 4];
      return (
        <>
          <Bg f={f} tone="#2A1A3A" />
          <div style={{ position: "absolute", left: 60, top: 140, fontFamily: px, fontSize: 150, color: YEL, textShadow: `6px 6px 0 ${INK}` }}>3</div>
          <Title f={f} at={T.tresB} top={180} size={76} text="TÚ MANDAS" />
          <div style={{ position: "absolute", left: 80, top: 400, width: 920, height: 620, background: bg, border: `8px solid ${INK}`, borderRadius: 16, boxShadow: `12px 12px 0 ${INK}`, overflow: "hidden" }}>
            <div style={{ height: 56, background: ac, display: "flex", alignItems: "center", gap: 20, paddingLeft: 20, fontSize: 36 }}>🐧 📁 🌐 🎵</div>
            {["📁", "🖼️", "🎮", "📝"].map((ic, i) => <div key={i} style={{ position: "absolute", left: 60 + (i % 2) * 160, top: 120 + Math.floor(i / 2) * 170, width: 120, height: 120, background: ac, border: `5px solid ${INK}`, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }}>{ic}</div>)}
          </div>
          {f >= T.actualizar ? (
            <div style={{ position: "absolute", left: 140, top: 1080, width: 800, padding: "24px 30px", background: PAPER, border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}`, fontFamily: sans, fontWeight: 800, fontSize: 44, color: INK, scale: String(pop(f, T.actualizar)) }}>
              ¿Actualizar ahora? <span style={{ color: GREEN }}>[Sí]</span> <span style={{ color: RED }}>[Luego]</span>
            </div>
          ) : null}
        </>
      );
    },
  },
  {
    from: T.cuatro - 3, // 4 the terminal, same as the servers
    draw: (f) => (
      <>
        <Bg f={f} tone="#0B2A1A" />
        <div style={{ position: "absolute", left: 60, top: 140, fontFamily: px, fontSize: 150, color: YEL, textShadow: `6px 6px 0 ${INK}` }}>4</div>
        <Title f={f} at={T.cuatro} top={180} size={66} text="LA TERMINAL" />
        <Term x={80} y={400} w={560} h={360} title="TU PC" color={LNX} style={{ scale: String(pop(f, T.termB)) }}>
          {"$ " + typed(f, T.termB + 4, "ls", 3)}{f >= T.termB + 14 ? "\nindex.html" : ""}
        </Term>
        {f >= T.servB ? (
          <>
            <div style={{ position: "absolute", left: 640, top: 560, width: 120, height: 10, background: GREEN, scale: `${pop(f, T.servB)} 1`, transformOrigin: "0 50%" }} />
            {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 780, top: 420 + i * 120, width: 240, height: 100, background: "#22242C", border: `6px solid ${INK}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 12, paddingLeft: 18, scale: String(pop(f, T.servB + i * 4)) }}>{[0, 1, 2].map((j) => <div key={j} style={{ width: 18, height: 18, borderRadius: 9, background: (Math.floor(f / 6) + i + j) % 3 ? GREEN : "#114422" }} />)}</div>)}
            <Title f={f} at={T.servB} top={900} size={52} color={GREEN} text="¡LA MISMA DE LOS SERVIDORES!" />
          </>
        ) : null}
        <Tanix f={f} x={540} y={1560} s={1.0} />
      </>
    ),
  },
  {
    from: T.entonces - 3, // which one to learn + WSL
    draw: (f) => {
      const wsl = f >= T.wsl - 6;
      return (
        <>
          <Bg f={f} tone="#14243A" />
          <Title f={f} at={T.entonces} top={90} size={66} text="¿CUÁL APRENDER?" />
          {!wsl ? (
            <>
              {[[T.juegos, "Windows", WIN, ["🎮 juegos", "📊 Excel", "🗂️ oficina"]], [T.servidores, "Linux", LNX, ["🖥️ servidores", "💻 programar", "🌐 páginas web"]]].map(([at, os, c, items], i) => (
                <div key={os as string} style={{ position: "absolute", left: 50 + i * 500, top: 230, width: 480, height: 640, background: PAPER, border: `6px solid ${INK}`, borderTop: `40px solid ${c}`, boxShadow: `10px 10px 0 ${INK}`, padding: 30, boxSizing: "border-box", scale: String(pop(f, at as number)), opacity: vis(pop(f, at as number)) }}>
                  <div style={{ fontFamily: clay, fontSize: 70, color: INK }}>{os as string}</div>
                  {(items as string[]).map((t) => <div key={t} style={{ fontFamily: sans, fontWeight: 800, fontSize: 46, color: "#333", marginTop: 30 }}>{t}</div>)}
                </div>
              ))}
              {f >= T.dos ? <Title f={f} at={T.dos} top={950} size={110} color={YEL} text="¡LOS DOS!" /> : null}
            </>
          ) : (
            <>
              <div style={{ position: "absolute", left: 60, top: 240, width: 960, height: 760, background: "linear-gradient(160deg, #3C8DE0, #0B4FA0)", border: `8px solid ${INK}`, borderRadius: 16, boxShadow: `12px 12px 0 ${INK}` }}>
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 50, background: "rgba(10,20,40,0.85)", fontFamily: sans, fontWeight: 700, fontSize: 26, color: "#FFFFFF", display: "flex", alignItems: "center", paddingLeft: 16 }}>Windows</div>
              </div>
              <Term x={140} y={330} w={800} h={480} title="LINUX (WSL)" color={LNX} style={{ scale: String(pop(f, T.wsl)) }}>
                {"$ " + typed(f, T.wsl + 6, "ls")}{f >= T.wsl + 14 ? "\nfotos  logo.png  index.html" : ""}{f >= T.wsl + 20 ? "\n$ _" : ""}
              </Term>
              <Title f={f} at={T.wsl} top={1060} size={56} color={YEL} text="LINUX DENTRO DE WINDOWS" />
            </>
          )}
        </>
      );
    },
  },
  {
    from: T.yP - 3, // 1991 + the penguin
    draw: (f) => {
      const zoo = f >= T.zoo - 3;
      return zoo ? (
        <>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, #A7D8F0 0%, #E6F4FA 55%, #5BA3C7 55%, #2F7EA8 100%)" }} />
          <Title f={f} at={T.zoo} top={100} size={58} color={INK} text="ZOOLÓGICO EN AUSTRALIA" />
          <div style={{ position: "absolute", left: 560, top: 520, fontSize: 300, rotate: `${f >= T.pico ? Math.sin(f) * 10 : 0}deg` }}>🐧</div>
          <div style={{ position: "absolute", left: 200, top: 560, fontSize: 220, translate: `${f >= T.pico ? 40 : 0}px 0` }}>☝️</div>
          {f >= T.pico ? <div style={{ position: "absolute", left: 360, top: 480, fontSize: 140, scale: String(pop(f, T.pico)) }}>💥</div> : null}
          {f >= T.pinguinitis ? <Title f={f} at={T.pinguinitis} top={1050} size={84} color={YEL} text="«PINGÜINITIS»" /> : null}
          {f >= T.tux ? <Title f={f} at={T.tux} top={1200} size={110} color={LNX} text="TUX 🐧" font={clay} /> : null}
        </>
      ) : (
        <>
          <AbsoluteFill style={{ background: "#000" }} />
          <div style={{ position: "absolute", left: 60, top: 160, fontFamily: mono, fontSize: 90, color: "#33FF66" }}>1991</div>
          <div style={{ position: "absolute", left: 60, top: 320, width: 960, fontFamily: mono, fontSize: 40, color: "#33FF66", lineHeight: 1.5, whiteSpace: "pre-wrap" }}>
            {f >= T.linus ? `De: Linus Torvalds\n21 años · Helsinki, Finlandia\n\n` : ""}
            {f >= T.pasatiempo - 20 ? typed(f, T.pasatiempo - 20, "«Es solo un pasatiempo,\n no será grande.»", 1) : ""}
            {Math.floor(f / 8) % 2 ? "█" : ""}
          </div>
          {f >= T.pasatiempo + 30 ? <div style={{ position: "absolute", left: 60, right: 60, top: 1000, textAlign: "center", fontFamily: px, fontSize: 60, color: YEL, scale: String(pop(f, T.pasatiempo + 30)) }}>(SPOILER: SÍ FUE GRANDE)</div> : null}
        </>
      );
    },
  },
  {
    from: T.tanosoft - 3, // sale
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, ${WINE} 0%, #3A0F1C 100%)` }} />
        <PixelFx fx={sunburst} x={540} y={560} scale={9} at={T.tanosoft} opts={{ palette: ["#3a0c18", WINE, "#a8344f", "#ffb3cf", YEL, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 560, translate: "-50% -50%", scale: String(pop(f, T.tanosoft, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 24, border: `10px solid ${INK}`, boxShadow: `14px 14px 0 ${INK}` }}>
            <TanoMark size={240} />
          </div>
        </div>
        <Title f={f} at={T.tanosoft} top={150} size={54} text="PROBADO DONDE VA A VIVIR" />
        <Title f={f} at={T.medida} top={860} size={84} color={YEL} text="SOFTWARE A TU MEDIDA" />
        <Title f={f} at={T.medida + 8} top={980} size={50} text="tanosoft.onrender.com" font={sans} />
        <Tanix f={f} x={540} y={1560} s={1.3} />
      </>
    ),
  },
  {
    from: T.te - 3, // gift: 6 commands
    draw: (f) => {
      const rows: [string, string, string][] = [
        ["ver archivos", "dir", "ls"],
        ["entrar a carpeta", "cd", "cd"],
        ["limpiar pantalla", "cls", "clear"],
        ["copiar", "copy", "cp"],
        ["borrar", "del", "rm"],
        ["crear carpeta", "mkdir", "mkdir"],
      ];
      return (
        <>
          <AbsoluteFill style={{ background: "#121018" }} />
          <Title f={f} at={T.te} top={90} size={60} color={YEL} text="CHULETA DE COMANDOS" />
          <div style={{ position: "absolute", left: 40, top: 210, width: 1000, background: PAPER, border: `6px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}` }}>
            <div style={{ display: "flex", fontFamily: px, fontSize: 38 }}>
              <div style={{ flex: 1.3, padding: 18 }} />
              <div style={{ flex: 1, padding: 18, background: WIN, color: "#FFFFFF", textAlign: "center" }}>WINDOWS</div>
              <div style={{ flex: 1, padding: 18, background: LNX, color: INK, textAlign: "center" }}>LINUX</div>
            </div>
            {rows.map(([what, w, l], i) => (
              <div key={what} style={{ display: "flex", alignItems: "center", borderTop: `3px solid ${INK}`, opacity: pop(f, T.chuleta + i * 5), height: 150 }}>
                <div style={{ flex: 1.3, padding: "0 20px", fontFamily: sans, fontWeight: 800, fontSize: 38, color: INK }}>{what}</div>
                <div style={{ flex: 1, textAlign: "center", fontFamily: mono, fontSize: 52, color: WIN }}>{w}</div>
                <div style={{ flex: 1, textAlign: "center", fontFamily: mono, fontSize: 52, color: "#B06F00" }}>{l}</div>
              </div>
            ))}
          </div>
        </>
      );
    },
  },
  {
    from: T.reto - 3, // challenge
    draw: (f) => (
      <>
        <Bg f={f} tone="#20183A" />
        <Title f={f} at={T.reto} top={100} size={80} color={YEL} text="TU RETO" />
        {f >= T.gatoA ? <div style={{ position: "absolute", left: 60, top: 260, width: 960, padding: "24px 30px", background: PAPER, border: `6px solid ${INK}`, boxSizing: "border-box", fontFamily: mono, fontSize: 54, color: INK, scale: String(pop(f, T.gatoA)) }}>📁 🐱 <span style={{ color: RED }}>G</span>ato.<span style={{ color: RED }}>JPG</span></div> : null}
        {f >= T.gatoB ? <div style={{ position: "absolute", left: 60, top: 430, width: 960, padding: "24px 30px", background: "#14121C", border: `6px solid ${INK}`, boxSizing: "border-box", fontFamily: mono, fontSize: 44, color: "#EDEAF5", scale: String(pop(f, T.gatoB)) }}>&lt;img src="<span style={{ color: GREEN }}>gato.jpg</span>"&gt;</div> : null}
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", fontFamily: px, fontSize: 60, color: LNX, opacity: f >= T.siNo - 20 ? 1 : 0 }}>EN LINUX, ¿SE VE?</div>
        {[["SÍ", GREEN], ["NO", RED]].map(([t, c], i) => (
          <div key={t} style={{ position: "absolute", left: 140 + i * 440, top: 780, width: 360, height: 200, background: c, border: `8px solid ${INK}`, borderRadius: 30, boxShadow: `12px 12px 0 ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: px, fontSize: 110, color: "#FFFFFF", scale: String(pop(f, T.siNo + i * 6)), opacity: vis(pop(f, T.siNo + i * 6)) }}>{t}</div>
        ))}
        <Tanix f={f} x={540} y={1560} s={1.0} />
      </>
    ),
  },
  {
    from: T.proximo - 3, // next: the terminal
    draw: (f) => (
      <>
        <AbsoluteFill style={{ background: "#000" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 180, textAlign: "center", fontFamily: px, fontSize: 52, color: "#777" }}>PRÓXIMO VIDEO</div>
        <div style={{ position: "absolute", left: 80, top: 420, fontFamily: mono, fontSize: 120, color: "#33FF66" }}>$ {typed(f, T.terminal, "terminal", 3)}{Math.floor(f / 8) % 2 ? "█" : ""}</div>
        <Title f={f} at={T.terminal + 20} top={760} size={56} color={YEL} text="LA PANTALLA NEGRA, SIN MIEDO" />
        <Tanix f={f} x={540} y={1570} s={1.0} />
      </>
    ),
  },
  {
    from: VOICE_END,
    draw: (f) => (
      <>
        <Bg f={f} tone="#3A1220" />
        <PixelFx fx={sunburst} x={540} y={660} scale={9} at={VOICE_END} opts={{ palette: ["#3a0c18", WINE, "#a8344f", "#ffb3cf", YEL, "#fff6d8", "#ffffff"] }} />
        <div style={{ position: "absolute", left: 540, top: 660, translate: "-50% -50%", scale: String(pop(f, VOICE_END, 14)) }}>
          <div style={{ background: "#FFFFFF", padding: 26, border: `12px solid ${INK}`, boxShadow: `16px 16px 0 ${INK}` }}>
            <TanoMark size={260} />
          </div>
        </div>
        <Title f={f} at={VOICE_END + 10} top={170} size={66} text="¿GATO SE VE: SÍ O NO?" />
        <Title f={f} at={VOICE_END + 16} top={960} size={60} color={YEL} text="TE LEO EN COMENTARIOS" />
        <PixelFx fx={confetti} x={540} y={800} scale={7} at={VOICE_END + 4} />
        <Tanix f={f} x={540} y={1580} s={1.1} />
      </>
    ),
  },
];

const CUTS = SHOTS.map((s) => s.from).filter((x) => x > 0);

// cut: the screen splits into a blue half and a yellow half that slide past each other
const SplitCut: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const t = f - at;
  if (t < -5 || t > 5) return null;
  const c = interpolate(t, [-5, 0, 5], [-1, 0, 1]);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: c * 1920, width: 540, height: 1920, background: WIN }} />
      <div style={{ position: "absolute", left: 540, top: -c * 1920, width: 540, height: 1920, background: LNX }} />
    </AbsoluteFill>
  );
};

export const WindowsLinux: React.FC = () => {
  const f = useCurrentFrame();
  let shot = SHOTS[0];
  for (const s of SHOTS) if (f >= s.from) shot = s;
  return (
    <AbsoluteFill style={{ background: INK }}>
      {shot.draw(f)}
      {CUTS.map((c) => <SplitCut key={c} f={f} at={c} />)}
      <Subtitulos f={f} />
      <div style={{ position: "absolute", right: 36, top: 40, opacity: 0.75 }}>
        <TanoMark size={70} />
      </div>
      <Audio src={staticFile("voiceover/tanosoft-windows-linux/voz.wav")} />
      <Audio src={staticFile("music/circuit.mp3")} volume={(fr) => interpolate(fr, [0, 20, WINDOWS_LINUX_TOTAL - 50, WINDOWS_LINUX_TOTAL], [0, 0.07, 0.07, 0], clamp)} />
      {CUTS.map((c) => <Sfx key={c} at={c - 3} src="whoosh_1.wav" volume={0.14} />)}
      <Sfx at={T.pagina0 + 12} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.nadie} src="pop_3.wav" volume={0.35} />
      <Sfx at={T.gratis} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.w11 + 24} src="riser_1.wav" volume={0.25} />
      <Sfx at={T.escribio} src="notify_1.wav" volume={0.4} />
      <Sfx at={T.pico0} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.pagas} src="pop_1.wav" volume={0.35} />
      <Sfx at={T.sigue} src="click_1.wav" volume={0.45} />
      <Sfx at={T.dir} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.ls} src="typing_1.wav" volume={0.3} />
      <Sfx at={T.existe} src="glitch_1.wav" volume={0.3} />
      <Sfx at={T.aparecio} src="riser_2.wav" volume={0.25} />
      <Sfx at={T.pico} src="impact_1.wav" volume={0.3} />
      <Sfx at={T.tux} src="pop_2.wav" volume={0.35} />
    </AbsoluteFill>
  );
};

export const MiniWindowsLinux: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: `linear-gradient(90deg, ${WIN} 50%, ${LNX} 50%)` }} />
    <div style={{ position: "absolute", left: 0, width: 540, top: 140, textAlign: "center", fontFamily: clay, fontSize: 120, color: "#FFFFFF", textShadow: `7px 7px 0 ${INK}` }}>Windows</div>
    <div style={{ position: "absolute", left: 540, width: 540, top: 140, textAlign: "center", fontFamily: clay, fontSize: 120, color: INK, textShadow: "5px 5px 0 #FFFFFF" }}>Linux</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: px, fontSize: 90, color: "#FFFFFF", textShadow: `6px 6px 0 ${INK}` }}>VS</div>
    <div style={{ position: "absolute", left: 90, top: 500, rotate: "-2deg" }}><Site w={900} broken /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1110, textAlign: "center", fontFamily: px, fontSize: 60, color: YEL, textShadow: `6px 6px 0 ${INK}` }}>¿CUÁL ESCOGER Y QUÉ TE BRINDA LINUX?</div>
    <Img src={staticFile("tanix/v2/pose-09.png")} style={{ position: "absolute", left: 540, bottom: 140, translate: "-50% 0", scale: "1.5", transformOrigin: "50% 100%", imageRendering: "pixelated" }} />
    <div style={{ position: "absolute", right: 36, top: 40 }}>
      <TanoMark size={90} />
    </div>
  </AbsoluteFill>
);
