// TanoSoft · Intel explicado: ¿qué significan los números y las letras? (2026-12-10).
// Built from the user's master prompt. STYLE A (3D toys) + real photos (public/intel/, out of the repo):
// a real i7-12700K (Eric Gaba, CC BY-SA 4.0), the LGA1700 socket (Jacek Halicki, CC BY-SA 4.0),
// the i9-13900K die shot with labels (JmsDoug and Fritzchens Fritz, CC0), a Core Ultra 7 258V inside a
// laptop (LaptopMedia, CC BY 3.0), a "Core i5 8th Gen" sticker (TechExpert2020, CC BY-SA 4.0) and an
// Intel chip on a board (Мой Компьютер, CC BY 3.0). The named models are drawn as 3D chips with their
// exact names, never with a photo of another model.
// Colour code for the parts of a name, kept all video: range blue, generation/series yellow, model
// white, suffix red. The surprise: Core Ultra 5 245K has 14 cores and 14 threads (no Hyper-Threading).
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CommentBubble } from "../../efectos/efectos";
import { sans } from "../../fonts";
import voice from "../../voiceover-tanosoft-intel.json";
import { code, FlatBadge, heavy, K } from "../../estilos/tipo";
import { clamp, pop, TanoMark } from "../gitgithub";
import { Confetti, Stage, Toy } from "../led/kit3d";
import { GiftOpen } from "./apis";
import { LogoAnim } from "./funcionesVida";
import { makeSerieVideo } from "./SerieTemplate";

const BLUE = "#2E8BFF"; // range (i3/i5/i7/i9, Core, Ultra)
const YEL = "#FFD23F"; // generation / series
const RED = "#FF4D4D"; // suffix letter
const INK = "#0A0E16";
const GOLD = "#F3CF6A";
const ease = Easing.bezier(0.6, 0, 0.3, 1);
const DEV = { shirt: "#2B7FD4", hair: "#1B1B1F", skin: "#E7B58C", glasses: true } as const;
const SELLER = { shirt: "#7B1E33", hair: "#3A2414", skin: "#D9A07A", tie: "#1B1B1F" } as const;

const img = (f: string) => staticFile(`intel/${f}`);
const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 30, top: 1430, fontFamily: sans, fontWeight: 600, fontSize: 22, color: "rgba(255,255,255,0.8)", textShadow: "0 2px 6px #000" }}>📷 {text}</div>
);
const T: React.FC<{ y: number; size?: number; color?: string; at?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ y, size = 110, color = K.white, at = 0, children, style }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 8);
  return (
    <div style={{ position: "absolute", left: 30, right: 30, top: y, textAlign: "center", fontFamily: heavy, fontSize: size, lineHeight: 1.0, color, textTransform: "uppercase", textShadow: "0 8px 30px rgba(0,0,0,0.75)", opacity: p, scale: String(1.35 - 0.35 * p), ...style }}>
      {children}
    </div>
  );
};
const Sfx: React.FC<{ src: string; at: number; vol?: number }> = ({ src, at, vol = 0.4 }) => (
  <Sequence from={at} durationInFrames={30} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
const Bg: React.FC<{ tint?: string; children?: React.ReactNode }> = ({ tint = "#0F3A7A", children }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${tint} 0%, #05070D 72%)` }}>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.14 }}>
      <defs>
        <pattern id="trz" width="120" height="120" patternUnits="userSpaceOnUse">
          <path d="M0 60 H50 L70 40 H120 M60 0 V30 M60 90 V120" fill="none" stroke="#7FB8FF" strokeWidth="2" />
          <circle cx="50" cy="60" r="5" fill="#7FB8FF" />
        </pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#trz)" />
    </svg>
    {children}
  </AbsoluteFill>
);
// Photo on a dark background with a slow push-in.
const Foto: React.FC<{ src: string; fit?: "cover" | "contain"; from?: number; to?: number; x?: number; y?: number; dur?: number; dim?: number; credit?: string }> = ({ src, fit = "cover", from = 1.02, to = 1.15, x = 50, y = 50, dur = 90, dim = 0, credit }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#05070D", overflow: "hidden" }}>
      <Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: `${x}% ${y}%`, scale: String(interpolate(f, [0, dur], [from, to], clamp)), transformOrigin: `${x}% ${y}%` }} />
      {dim ? <AbsoluteFill style={{ background: `rgba(5,7,13,${dim})` }} /> : null}
      {credit ? <Credit text={credit} /> : null}
    </AbsoluteFill>
  );
};

// ---------- 3D chip (CSS 3D: PCB with thickness, silver lid with the exact model printed) ----------
const Chip: React.FC<{ brand?: string; name: string; x: number; y: number; size?: number; rx?: number; ry?: number; rz?: number; dull?: boolean; glow?: string }> = ({ brand = "CORE", name, x, y, size = 380, rx = 35, ry = 0, rz = 0, dull, glow }) => {
  const lid = size * 0.78;
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, perspective: 1400 }}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)` }}>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <div key={k} style={{ position: "absolute", inset: 0, borderRadius: size * 0.04, background: k === 5 ? "#1D6B4A" : "#11402C", transform: `translateZ(${k * 2}px)`, boxShadow: k === 0 ? `0 ${size * 0.12}px ${size * 0.15}px rgba(0,0,0,0.6)${glow ? `, 0 0 80px ${glow}` : ""}` : undefined }} />
        ))}
        {/* gold corner triangle */}
        <div style={{ position: "absolute", left: size * 0.04, bottom: size * 0.04, width: 0, height: 0, borderLeft: `${size * 0.06}px solid #E8B43A`, borderTop: `${size * 0.06}px solid transparent`, transform: "translateZ(12px)" }} />
        <div style={{ position: "absolute", left: (size - lid) / 2, top: (size - lid) / 2, width: lid, height: lid, borderRadius: size * 0.05, background: dull ? "linear-gradient(135deg, #8E8E86, #6E6E68)" : "linear-gradient(135deg, #E9ECEF 0%, #B9C0C7 55%, #DDE2E6 100%)", transform: "translateZ(26px)", boxShadow: "inset 0 0 0 3px rgba(0,0,0,0.12)", padding: lid * 0.1, display: "flex", flexDirection: "column", justifyContent: "center", gap: lid * 0.02 }}>
          <div style={{ fontFamily: code, fontWeight: 800, fontSize: lid * 0.085, color: "#2A2F36" }}>intel® {brand}</div>
          <div style={{ fontFamily: code, fontWeight: 800, fontSize: lid * (name.length > 12 ? 0.075 : 0.1), color: "#1B1F24", whiteSpace: "nowrap" }}>{name}</div>
          <div style={{ fontFamily: code, fontSize: lid * 0.06, color: "#555B63" }}>SRXXX · V1234</div>
        </div>
        {dull ? <div style={{ position: "absolute", inset: 0, transform: "translateZ(28px)", background: "radial-gradient(circle at 30% 30%, rgba(160,140,110,0.5), transparent 40%), radial-gradient(circle at 75% 70%, rgba(160,140,110,0.45), transparent 35%)", borderRadius: size * 0.04 }} /> : null}
      </div>
    </div>
  );
};
const Spin: React.FC<{ name: string; brand?: string; x: number; y: number; size?: number; at?: number; speed?: number; phase?: number }> = ({ name, brand, x, y, size, at = 0, speed = 2.2, phase = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return (
    <div style={{ opacity: p, scale: String(0.4 + 0.6 * p) }}>
      <Chip name={name} brand={brand} x={x} y={y} size={size} rx={40 + Math.sin((f + phase) / 14) * 10} ry={Math.sin((f + phase) / 20) * 35} rz={(f + phase) * speed * 0.2} />
    </div>
  );
};

// ---------- 1 · Hook ----------
const HookFoto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #123A7A 0%, #03050A 70%)" }}>
      <Img src={img("i7-12700k-top.jpg")} style={{ position: "absolute", left: 140, top: 430, width: 800, rotate: `${interpolate(f, [0, 60], [-6, 2], clamp)}deg`, scale: String(interpolate(f, [0, 60], [1.0, 1.12], clamp)), boxShadow: "0 40px 90px rgba(0,0,0,0.7)" }} />
      <T y={240} size={150} color={K.white} at={0}>¿Y LA F?</T>
      <Credit text="Intel Core i7-12700K · Eric Gaba, CC BY-SA 4.0, Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const HookChips: React.FC = () => {
  const f = useCurrentFrame();
  const letters = [
    { t: "F", x: 230, y: 420, at: 4 },
    { t: "K", x: 820, y: 520, at: 10 },
    { t: "U", x: 220, y: 1170, at: 16 },
    { t: "HX", x: 840, y: 1240, at: 22 },
  ];
  return (
    <Bg>
      <Spin name="i5-12400F" x={330} y={620} size={330} at={0} />
      <Spin name="i7-14700K" x={760} y={760} size={330} at={3} phase={20} />
      <Spin name="i5-1235U" x={330} y={1040} size={330} at={6} phase={40} />
      <Spin name="265H" brand="CORE ULTRA 7" x={760} y={1150} size={330} at={9} phase={60} />
      {letters.map((l) => {
        const p = interpolate(f, [l.at, l.at + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2)) });
        return (
          <div key={l.t} style={{ position: "absolute", left: l.x, top: l.y, translate: "-50% -50%", fontFamily: heavy, fontSize: 220 * p, color: RED, WebkitTextStroke: `8px ${INK}`, paintOrder: "stroke fill", textShadow: "0 10px 30px rgba(0,0,0,0.7)" }}>
            {l.t}
          </div>
        );
      })}
    </Bg>
  );
};
const IntelExplicado: React.FC = () => (
  <AbsoluteFill style={{ background: "#0068B5" }}>
    <T y={560} size={210} at={0} style={{ textShadow: "none" }}>INTEL</T>
    <T y={790} size={170} color={YEL} at={5} style={{ textShadow: "none" }}>EXPLICADO</T>
    <T y={1010} size={66} at={12} style={{ textShadow: "none", fontFamily: sans, fontWeight: 800 }}>aprende a leer sus procesadores</T>
  </AbsoluteFill>
);

// ---------- 2 · Curiosity: 14 cores, 14 threads ----------
const Catorce: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg tint="#3A1460">
      <div style={{ position: "absolute", left: 190, top: 460, width: 700, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
        {Array.from({ length: 14 }, (_, i) => {
          const on = f > 4 + i * 2;
          return <div key={i} style={{ height: 130, background: on ? BLUE : "#1C2333", boxShadow: on ? `0 0 30px ${BLUE}` : undefined, border: "3px solid #2D3A55" }} />;
        })}
      </div>
      <T y={1110} size={110} at={20}>14 núcleos</T>
      <T y={1240} size={110} color={YEL} at={30}>¿14 hilos?</T>
    </Bg>
  );
};

// ---------- 3 · Ranges ----------
const Escalera: React.FC = () => {
  const f = useCurrentFrame();
  const steps = [
    { n: "i3", t: "entrada" },
    { n: "i5", t: "media" },
    { n: "i7", t: "alta" },
    { n: "i9", t: "la más potente" },
  ];
  return (
    <Bg>
      {steps.map((s, i) => {
        const p = pop(f, 4 + i * 12);
        const h = 220 + i * 230;
        return (
          <div key={s.n} style={{ position: "absolute", left: 40 + i * 255, width: 240, bottom: 420, height: h, background: `linear-gradient(180deg, ${BLUE} 0%, #0B2E66 100%)`, opacity: p, translate: `0 ${(1 - p) * 300}px`, border: "4px solid #9CC6FF" }}>
            <div style={{ position: "absolute", top: -150, left: 0, right: 0, textAlign: "center", fontFamily: heavy, fontSize: 130, color: K.white, textShadow: "0 8px 20px rgba(0,0,0,0.6)" }}>{s.n}</div>
            <div style={{ position: "absolute", top: 20, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 34, color: K.white }}>{s.t}</div>
          </div>
        );
      })}
      <T y={200} size={100} at={0}>la gama</T>
    </Bg>
  );
};
const NombresNuevos: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    ["i5", "Core 5", "Core Ultra 5"],
    ["i7", "Core 7", "Core Ultra 7"],
    ["i9", "Core 9", "Core Ultra 9"],
  ];
  return (
    <Bg tint="#0B4C7A">
      <T y={220} size={90} at={0}>los nombres nuevos</T>
      {rows.map((r, i) => (
        <div key={r[0]} style={{ position: "absolute", left: 60, right: 60, top: 470 + i * 270, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {r.map((t, k) => {
            const p = pop(f, 6 + k * 10 + i * 3);
            return (
              <React.Fragment key={t}>
                {k > 0 ? <div style={{ fontFamily: heavy, fontSize: 60, color: "#6B7A99", opacity: p }}>→</div> : null}
                <div style={{ fontFamily: heavy, fontSize: k === 0 ? 100 : 62, color: k === 2 ? YEL : BLUE, background: "#0B1220", border: `4px solid ${k === 2 ? YEL : BLUE}`, padding: "12px 20px", opacity: p, whiteSpace: "nowrap" }}>{t}</div>
              </React.Fragment>
            );
          })}
        </div>
      ))}
    </Bg>
  );
};
const ViejoNuevo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg tint="#2B2B2B">
      <Chip name="i7 · gen. vieja" x={290} y={820} size={400} rx={30} ry={14} rz={-8} dull />
      <Chip name="i5 · gen. nueva" x={790} y={820} size={400} rx={30} ry={-14} rz={8} glow={`${BLUE}AA`} />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", fontFamily: heavy, fontSize: 110, color: K.white, opacity: pop(f, 10) }}>VS</div>
      <T y={330} size={90} at={4}>no siempre gana</T>
      <T y={430} size={90} color={YEL} at={8}>el número más alto</T>
      <T y={1110} size={70} color={YEL} at={20}>la generación cuenta</T>
    </Bg>
  );
};

// ---------- 4 · The numbers, read like an address ----------
type Piece = { t: string; c: string; lab: string };
const Partes: React.FC<{ pieces: Piece[]; title: string; sign?: string }> = ({ pieces, title, sign }) => {
  const f = useCurrentFrame();
  const split = interpolate(f, [14, 30], [0, 1], { ...clamp, easing: ease });
  return (
    <Bg tint="#0E2A55">
      {sign ? (
        <div style={{ position: "absolute", left: 140, right: 140, top: 230, background: "#0E6B3A", border: "8px solid #FFFFFF", borderRadius: 18, padding: "20px 10px", textAlign: "center", fontFamily: heavy, fontSize: 82, color: K.white, opacity: pop(f, 0), boxShadow: "0 20px 50px rgba(0,0,0,0.5)" }}>{sign}</div>
      ) : (
        <T y={250} size={90} at={0}>{title}</T>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", gap: 30 * split }}>
        {pieces.map((p, i) => {
          const lab = pop(f, 26 + i * 8);
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", translate: `0 ${split * (i % 2 ? 60 : -60)}px` }}>
              <div style={{ fontFamily: heavy, fontSize: 150, color: p.c, WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke fill" }}>{p.t}</div>
              <div style={{ marginTop: 10, fontFamily: sans, fontWeight: 800, fontSize: 36, color: INK, background: p.c, padding: "6px 14px", opacity: lab, whiteSpace: "nowrap" }}>{p.lab}</div>
            </div>
          );
        })}
      </div>
      <Sfx src="sfx/pop_1.wav" at={26} vol={0.3} />
    </Bg>
  );
};
const Direccion: React.FC = () => (
  <Partes
    title=""
    sign="Calle 14 # 600 K"
    pieces={[
      { t: "i5", c: BLUE, lab: "gama" },
      { t: "14", c: YEL, lab: "generación" },
      { t: "600", c: K.white, lab: "modelo" },
      { t: "K", c: RED, lab: "letra" },
    ]}
  />
);
const Doce: React.FC = () => (
  <Partes
    title="otro ejemplo"
    pieces={[
      { t: "i5", c: BLUE, lab: "gama" },
      { t: "12", c: YEL, lab: "generación" },
      { t: "400", c: K.white, lab: "modelo" },
      { t: "F", c: RED, lab: "letra" },
    ]}
  />
);
const UltraSerie: React.FC = () => {
  const f = useCurrentFrame();
  const lit = f > 16;
  return (
    <Bg tint="#1E2F66">
      <T y={220} size={90} at={0}>en los core ultra</T>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: heavy, fontSize: 120, color: K.white }}>
        <span style={{ color: BLUE }}>Ultra 7 </span>
        <span style={{ color: lit ? YEL : K.white, textShadow: lit ? `0 0 40px ${YEL}` : undefined }}>2</span>
        <span>65</span>
        <span style={{ color: RED }}>K</span>
      </div>
      <T y={760} size={100} color={YEL} at={18}>2 = serie 2</T>
      <div style={{ position: "absolute", left: 140, right: 140, top: 990, display: "flex", justifyContent: "space-between" }}>
        {["serie 1", "serie 2", "serie 3"].map((s, i) => (
          <div key={s} style={{ fontFamily: heavy, fontSize: 56, color: i === 2 ? INK : K.white, background: i === 2 ? YEL : "#1C2A4A", padding: "10px 22px", opacity: pop(f, 30 + i * 6) }}>{s}</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1110, textAlign: "center", fontFamily: sans, fontSize: 32, color: "#9CB3D9", opacity: pop(f, 44) }}>la serie 3 salió en 2026</div>
    </Bg>
  );
};

// ---------- 5 · Desktop letters ----------
const LetraCard: React.FC<{ l: string; title: string; name: string; children?: React.ReactNode; tint: string }> = ({ l, title, name, children, tint }) => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [4, 14], [-500, 0], { ...clamp, easing: Easing.out(Easing.bounce) });
  return (
    <Bg tint={tint}>
      <Chip name={name} x={540} y={760} size={440} rx={38} ry={Math.sin(f / 18) * 12} rz={-6} />
      <div style={{ position: "absolute", left: 540, top: 420 + drop, translate: "-50% 0", fontFamily: heavy, fontSize: 230, color: RED, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill" }}>{l}</div>
      <T y={1110} size={84} at={10}>{title}</T>
      {children}
      <Sfx src="sfx/impact_1.wav" at={12} vol={0.25} />
    </Bg>
  );
};
const LetraK: React.FC = () => <LetraCard l="K" name="i5-14600K" title="se puede acelerar" tint="#5A1A1A" />;
const LetraF: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <LetraCard l="F" name="i5-12400F" title="sin gráficos integrados" tint="#1A1A1A">
      <div style={{ position: "absolute", left: 300, top: 1240, width: 480, height: 150, background: "#000", border: "10px solid #333", opacity: pop(f, 24), display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 30, color: "#666" }}>sin señal</div>
    </LetraCard>
  );
};
const LetraKFT: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg tint="#1E3355">
      <Chip name="i7-14700KF" x={290} y={700} size={380} rx={36} ry={10} rz={-6} />
      <Chip name="i5-14500T" x={790} y={700} size={380} rx={36} ry={-10} rz={6} />
      <div style={{ position: "absolute", left: 290, top: 960, translate: "-50% 0", fontFamily: heavy, fontSize: 150, color: RED, opacity: pop(f, 4) }}>KF</div>
      <div style={{ position: "absolute", left: 790, top: 960, translate: "-50% 0", fontFamily: heavy, fontSize: 150, color: RED, opacity: pop(f, 30) }}>T</div>
      <div style={{ position: "absolute", left: 290, top: 1150, translate: "-50% 0", fontFamily: sans, fontWeight: 800, fontSize: 38, color: K.white, textAlign: "center", width: 440, opacity: pop(f, 10) }}>K + F: las dos cosas</div>
      <div style={{ position: "absolute", left: 790, top: 1150, translate: "-50% 0", fontFamily: sans, fontWeight: 800, fontSize: 38, color: K.white, textAlign: "center", width: 440, opacity: pop(f, 34) }}>gasta menos energía</div>
    </Bg>
  );
};
const SinLetra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg tint="#22324F">
      <Chip name="i5-14400" x={540} y={760} size={440} rx={38} ry={Math.sin(f / 18) * 12} rz={4} />
      <T y={1110} size={90} at={6}>sin letra:</T>
      <T y={1210} size={90} color={YEL} at={10}>el modelo normal</T>
    </Bg>
  );
};

// ---------- Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const at = 70;
  const on = f > at;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #1B2C4E 0%, #0B1220 100%)" }}>
      <Stage cam={[0, 1.4, 5.2]} look={[0, 1.0, 0]} floor="#24324F">
        <Toy position={[-0.9, 0, 0]} rotY={0.5} {...DEV} mood="happy" anim={on ? "jump" : "point"} />
        <Toy position={[0.9, 0, 0]} rotY={-0.5} {...SELLER} mood="shock" anim="shrug" />
        {on ? <Confetti count={24} area={2.6} top={3.6} /> : null}
      </Stage>
      <T y={260} size={80} at={2}>más que el vendedor</T>
      <div style={{ position: "absolute", left: 540, top: 1260, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 18, background: on ? K.wine : "#FFFFFF", border: `6px solid ${INK}`, padding: "20px 44px", opacity: pop(f, 16), scale: String(interpolate(f, [at - 4, at, at + 6], [1, 0.9, 1], clamp)) }}>
        <TanoMark size={70} />
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: on ? "#FFFFFF" : INK, whiteSpace: "nowrap" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
      <Sfx src="sfx/click_1.wav" at={at} />
    </AbsoluteFill>
  );
};

// ---------- 6 · Laptop letters ----------
const Laptop: React.FC<{ x: number; y: number; w: number; thick: number; color: string; letter: string; label: string; at: number; rgb?: boolean }> = ({ x, y, w, thick, color, letter, label, at, rgb }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  const h = w * 0.62;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, opacity: p, translate: `0 ${(1 - p) * 200}px` }}>
      <div style={{ height: h, background: "#0B0F18", border: `10px solid ${color}`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: rgb ? "0 0 40px #FF2D95, 0 0 80px #00E5FF55" : undefined }}>
        <div style={{ fontFamily: heavy, fontSize: w * 0.3, color: RED }}>{letter}</div>
      </div>
      <div style={{ height: thick, background: color, borderRadius: "0 0 18px 18px", marginLeft: -20, marginRight: -20 }} />
      <div style={{ marginTop: 14, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 34, color: K.white }}>{label}</div>
    </div>
  );
};
const Portatiles: React.FC = () => (
  <Bg tint="#123A5E">
    <T y={200} size={90} at={0}>en portátiles</T>
    <Laptop x={540} y={360} w={520} thick={16} color="#C9CED6" letter="U" label="gasta poco · i5-1235U" at={6} />
    <Laptop x={290} y={860} w={420} thick={28} color="#6B7280" letter="H" label="más potencia · i7-13620H" at={30} />
    <Laptop x={790} y={860} w={420} thick={40} color="#1F2937" letter="HX" label="muy potentes · i9-14900HX" at={52} rgb />
  </Bg>
);
const LetraP: React.FC = () => {
  const f = useCurrentFrame();
  const pos = interpolate(f, [6, 30], [0, 0.5], { ...clamp, easing: ease });
  return (
    <Bg tint="#1C3A5A">
      <T y={260} size={220} color={RED} at={0}>P</T>
      <div style={{ position: "absolute", left: 120, right: 120, top: 760, height: 30, background: `linear-gradient(90deg, #22C55E, ${YEL}, ${RED})` }} />
      <div style={{ position: "absolute", left: 120 + 840 * pos - 30, top: 730, width: 60, height: 90, background: K.white, border: `6px solid ${INK}` }} />
      <div style={{ position: "absolute", left: 100, top: 850, fontFamily: sans, fontWeight: 800, fontSize: 38, color: "#22C55E" }}>batería</div>
      <div style={{ position: "absolute", right: 100, top: 850, fontFamily: sans, fontWeight: 800, fontSize: 38, color: RED }}>potencia</div>
      <T y={1000} size={80} at={20}>un punto medio</T>
      <T y={1100} size={52} color="#9CB3D9" at={26} style={{ fontFamily: sans, fontWeight: 800, textTransform: "none" }}>en algunas generaciones</T>
    </Bg>
  );
};
const UltraLaptop: React.FC = () => (
  <AbsoluteFill>
    <Foto src="u7-258v.png" from={1.05} to={1.25} x={60} y={50} dur={70} dim={0.15} credit="Core Ultra 7 258V dentro de un portátil · LaptopMedia, CC BY 3.0, Wikimedia Commons" />
    <T y={240} size={80} at={4}>el chip, soldado</T>
    <T y={340} size={80} color={YEL} at={8}>a la placa del portátil</T>
    <T y={1180} size={60} at={14} style={{ fontFamily: sans, fontWeight: 800, textTransform: "none" }}>Core Ultra 7 155H · 265H</T>
  </AbsoluteFill>
);
const Viejos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: "sepia(0.85) contrast(1.05)" }}>
        <Foto src="sticker-i5.jpg" from={1.0} to={1.12} dur={90} dim={0.35} />
      </AbsoluteFill>
      <T y={230} size={90} at={0}>modelos viejos</T>
      <div style={{ position: "absolute", left: 90, right: 90, top: 1060, display: "flex", justifyContent: "space-between" }}>
        {[
          { l: "Y", t: "consumo muy bajo", at: 10 },
          { l: "G7", t: "nivel de gráficos", at: 36 },
        ].map((x) => (
          <div key={x.l} style={{ width: 420, textAlign: "center", background: "rgba(10,14,22,0.85)", padding: "18px 10px", border: `4px solid ${RED}`, opacity: pop(f, x.at) }}>
            <div style={{ fontFamily: heavy, fontSize: 140, color: RED, lineHeight: 1 }}>{x.l}</div>
            <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 36, color: K.white }}>{x.t}</div>
          </div>
        ))}
      </div>
      <Credit text="Calcomanía Core i5 8.ª generación · TechExpert2020, CC BY-SA 4.0, Wikimedia Commons" />
    </AbsoluteFill>
  );
};

// ---------- 7 · What else to check ----------
// Real labelled die shot of an i9-13900K: P-cores, E-cores and cache.
const ChipAbierto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#05070D" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, height: 800, overflow: "hidden" }}>
        <Img src={img("die-13900k.jpg")} style={{ position: "absolute", height: 800, left: interpolate(f, [0, 110], [0, -720], clamp), top: 0 }} />
      </div>
      <T y={240} size={90} at={0}>por dentro</T>
      <T y={340} size={56} color={YEL} at={6} style={{ fontFamily: sans, fontWeight: 800, textTransform: "none" }}>núcleos que trabajan · hilos que reparten tareas</T>
      <Credit text="Chip del i9-13900K con sus partes · JmsDoug y Fritzchens Fritz, CC0, Wikimedia Commons" />
    </AbsoluteFill>
  );
};
const Revelacion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg tint="#3A1460">
      <Spin name="245K" brand="CORE ULTRA 5" x={540} y={640} size={440} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, display: "flex", justifyContent: "center", gap: 40 }}>
        {[
          { n: "14", t: "núcleos", c: BLUE },
          { n: "14", t: "hilos", c: YEL },
        ].map((x, i) => (
          <div key={x.t} style={{ textAlign: "center", opacity: pop(f, 6 + i * 8) }}>
            <div style={{ fontFamily: heavy, fontSize: 190, color: x.c, lineHeight: 1 }}>{x.n}</div>
            <div style={{ fontFamily: heavy, fontSize: 60, color: K.white }}>{x.t}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", opacity: pop(f, 30) }}>
        <span style={{ position: "relative", fontFamily: heavy, fontSize: 70, color: K.white }}>
          Hyper-Threading
          <span style={{ position: "absolute", left: -10, right: -10, top: "50%", height: 12, background: RED, scale: `${interpolate(f, [36, 46], [0, 1], clamp)} 1`, transformOrigin: "left" }} />
        </span>
      </div>
      <Sfx src="sfx/riser_1.wav" at={0} vol={0.25} />
    </Bg>
  );
};
const MasCosas: React.FC = () => {
  const f = useCurrentFrame();
  const items = ["GHz", "caché", "gráficos", "socket"];
  return (
    <Bg tint="#0E3A5A">
      <T y={240} size={84} at={0}>no compares</T>
      <T y={340} size={84} color={YEL} at={4}>un solo número</T>
      <div style={{ position: "absolute", left: 110, right: 110, top: 560, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 34 }}>
        {items.map((t, i) => (
          <div key={t} style={{ height: 250, background: "#0B1220", border: `5px solid ${BLUE}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 84, color: K.white, opacity: pop(f, 8 + i * 9), scale: String(0.8 + 0.2 * pop(f, 8 + i * 9)) }}>{t}</div>
        ))}
      </div>
    </Bg>
  );
};
const Socket: React.FC = () => {
  const f = useCurrentFrame();
  const fall = interpolate(f, [16, 34], [-500, 0], { ...clamp, easing: Easing.in(Easing.quad) });
  const bounce = f > 34 ? Math.sin((f - 34) / 2) * Math.max(0, 30 - (f - 34)) : 0;
  return (
    <AbsoluteFill>
      <Foto src="lga1700.jpg" from={1.0} to={1.08} x={50} y={40} dur={90} dim={0.35} credit="Socket LGA1700 · Jacek Halicki, CC BY-SA 4.0, Wikimedia Commons" />
      <div style={{ position: "absolute", left: 60, top: 230, fontFamily: heavy, fontSize: 64, color: YEL, background: "rgba(5,7,13,0.8)", padding: "6px 20px" }}>LGA1700 · generación 12 a 14</div>
      <div style={{ translate: `0 ${fall - bounce}px`, opacity: f > 14 ? 1 : 0 }}>
        <Chip name="265K" brand="CORE ULTRA 7" x={540} y={760} size={420} rx={30} rz={8} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 1080, fontFamily: heavy, fontSize: 64, color: K.white, background: "rgba(5,7,13,0.8)", padding: "6px 20px", opacity: pop(f, 36) }}>Ultra serie 2 · LGA1851</div>
      {f > 38 ? (
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <circle cx={540} cy={760} r={300} fill="none" stroke={RED} strokeWidth={26} />
          <line x1={330} y1={550} x2={750} y2={970} stroke={RED} strokeWidth={26} />
        </svg>
      ) : null}
      <Sfx src="sfx/glitch_1.wav" at={38} vol={0.3} />
    </AbsoluteFill>
  );
};

// ---------- 8 · Candidates (not a ranking) ----------
const Estante: React.FC<{ title: string; color: string; chips: { n: string; b?: string; g: string }[] }> = ({ title, color, chips }) => {
  const f = useCurrentFrame();
  return (
    <Bg tint="#14243F">
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: heavy, fontSize: 110, color: INK, background: color, padding: "6px 0", opacity: pop(f, 0) }}>{title}</div>
      {chips.map((c, i) => {
        const n = chips.length;
        const x = n === 2 ? 290 + i * 500 : 200 + i * 340;
        return (
          <div key={c.n} style={{ opacity: pop(f, 6 + i * 8) }}>
            <Chip name={c.n} brand={c.b} x={x} y={720} size={n === 2 ? 400 : 310} rx={34} ry={Math.sin((f + i * 20) / 18) * 10} />
            <div style={{ position: "absolute", left: x, top: 950, translate: "-50% 0", fontFamily: sans, fontWeight: 800, fontSize: 34, color: INK, background: YEL, padding: "4px 14px", whiteSpace: "nowrap" }}>{c.g}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 80, right: 80, top: 1060, height: 26, background: "#6B4A2B", boxShadow: "0 16px 30px rgba(0,0,0,0.5)" }} />
      <T y={1170} size={56} color="#9CB3D9" at={20} style={{ fontFamily: sans, fontWeight: 800, textTransform: "none" }}>candidatos para comparar, no un ranking</T>
    </Bg>
  );
};
const Economicos: React.FC = () => <Estante title="ECONÓMICOS" color="#22C55E" chips={[{ n: "i3-12100", g: "generación 12" }, { n: "i5-12400F", g: "generación 12" }]} />;
const Medios: React.FC = () => (
  <Estante title="GAMA MEDIA" color={YEL} chips={[{ n: "i5-14400F", g: "gen. 14" }, { n: "i5-14600K", g: "gen. 14" }, { n: "245K", b: "CORE ULTRA 5", g: "Ultra serie 2" }]} />
);
const Altos: React.FC = () => (
  <Estante title="GAMA ALTA" color={RED} chips={[{ n: "i7-14700K", g: "gen. 14" }, { n: "265K", b: "CORE ULTRA 7", g: "Ultra serie 2" }, { n: "i9-14900K", g: "gen. 14" }]} />
);

// ---------- 9 · Profiles ----------
const PERFILES = [
  { t: "estudiar", c: "i3 o i5", shirt: "#22C55E", x: -1.65 },
  { t: "jugar barato", c: "i5 + buena gráfica", shirt: "#F59E0B", x: -0.55 },
  { t: "jugar y todo", c: "i5 o i7", shirt: "#EF4444", x: 0.55 },
  { t: "editar", c: "i7, i9 o Ultra", shirt: "#8B5CF6", x: 1.65 },
];
const Perfiles: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #13203F 0%, #070B16 100%)" }}>
      <Stage cam={[0, 1.8, 10.5]} look={[0, 1.2, 0]} floor="#1B2A4A">
        {PERFILES.map((p, i) => (
          <Toy key={p.t} position={[p.x, 0, 0]} shirt={p.shirt} hair="#1B1B1F" mood="happy" anim={f > 8 + i * 14 ? (i === 3 ? "work" : "wave") : "idle"} phase={i * 7} scale={0.72} />
        ))}
      </Stage>
      <div style={{ position: "absolute", left: 60, right: 60, top: 500, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {PERFILES.map((p, i) => (
          <div key={p.t} style={{ textAlign: "center", opacity: pop(f, 6 + i * 14) }}>
            <div style={{ fontFamily: heavy, fontSize: 46, color: K.white, textTransform: "uppercase" }}>{p.t}</div>
            <div style={{ marginTop: 10, fontFamily: sans, fontWeight: 800, fontSize: 30, color: INK, background: p.shirt, padding: "6px 8px" }}>{p.c}</div>
          </div>
        ))}
      </div>
      <T y={1180} size={70} color={YEL} at={60}>según lo que haces</T>
    </AbsoluteFill>
  );
};

// ---------- 10 · Gift: the BIOS tip ----------
const Bios: React.FC = () => {
  const f = useCurrentFrame();
  const bar = interpolate(f, [20, 70], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#0A2A6B" }}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 220, border: "4px solid #9CC6FF", padding: 30, fontFamily: code, color: "#E5F0FF" }}>
        <div style={{ fontSize: 40, fontWeight: 800, color: K.white, background: "#1D4ED8", padding: "6px 14px" }}>BIOS · Herramientas</div>
        <div style={{ marginTop: 30, fontSize: 38 }}>Procesador: Intel Core de 13.ª o 14.ª generación (escritorio)</div>
        <div style={{ marginTop: 30, fontSize: 46, fontWeight: 800, color: INK, background: YEL, padding: "10px 16px", display: "inline-block" }}>▶ Actualizar BIOS</div>
        <div style={{ marginTop: 40, height: 34, border: "3px solid #9CC6FF" }}>
          <div style={{ width: `${bar * 100}%`, height: "100%", background: "#22C55E" }} />
        </div>
        <div style={{ marginTop: 18, fontSize: 34 }}>{bar < 1 ? "Actualizando…" : "Listo ✓ con el parche de Intel"}</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 900, fontFamily: sans, fontWeight: 800, fontSize: 44, color: K.white, lineHeight: 1.3 }}>
        1. Busca el modelo de tu placa<br />2. Baja la BIOS más nueva de la página del fabricante<br />3. Sigue su guía para instalarla
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 36, color: YEL }}>📸 tómale pantallazo · TanoSoft</div>
    </AbsoluteFill>
  );
};

// ---------- 11 · Sales ----------
const Negocio: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A0E18 0%, #120509 100%)" }}>
      <Stage cam={[0, 1.3, 4.6]} look={[0, 1.0, 0]} floor="#3A1422">
        <Toy position={[-0.8, 0, 0]} rotY={0.4} shirt="#F59E0B" hair="#2A1B12" mood="happy" anim="wave" />
      </Stage>
      <div style={{ position: "absolute", left: 560, top: 560, width: 420, height: 700, borderRadius: 50, background: "#111", padding: 14, opacity: pop(f, 6) }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 38, background: "#F1F5F9", overflow: "hidden" }}>
          <div style={{ background: K.wine, padding: "44px 24px 20px", color: "#FFFFFF", fontFamily: sans }}>
            <div style={{ fontWeight: 800, fontSize: 36 }}>Mi negocio</div>
            <div style={{ fontSize: 24, opacity: 0.85 }}>hecho a la medida</div>
          </div>
          {["Pedidos", "Clientes", "Inventario", "Reportes"].map((t, i) => (
            <div key={t} style={{ margin: "16px 16px 0", padding: "16px 18px", background: "#FFFFFF", fontFamily: sans, fontWeight: 700, fontSize: 30, color: "#0F172A", opacity: pop(f, 14 + i * 5) }}>{t}</div>
          ))}
        </div>
      </div>
      <T y={230} size={80} at={0}>como trabaja</T>
      <T y={330} size={80} color={GOLD} at={4}>tu negocio</T>
    </AbsoluteFill>
  );
};

// ---------- 12 · Close: the audience picks the next topic ----------
const TEMAS = [
  { t: "AMD Ryzen", c: RED },
  { t: "Tarjetas gráficas", c: "#22C55E" },
  { t: "Memorias RAM", c: "#8B5CF6" },
  { t: "Placas madre", c: "#F59E0B" },
  { t: "Armar un PC", c: BLUE },
];
const Votacion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg tint="#1B2A55">
      <T y={190} size={84} at={0}>¿qué quieres aprender</T>
      <T y={285} size={84} color={YEL} at={4}>en el próximo video?</T>
      {TEMAS.map((x, i) => {
        const p = pop(f, 10 + i * 6);
        const votes = Math.floor(interpolate(f, [20, 110], [0, [38, 52, 21, 17, 64][i]], clamp));
        return (
          <div key={x.t} style={{ position: "absolute", left: 90, right: 90, top: 470 + i * 150, height: 120, display: "flex", alignItems: "center", background: "#0B1220", border: `5px solid ${x.c}`, opacity: p, translate: `${(1 - p) * -400}px 0` }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${votes}%`, background: `${x.c}44` }} />
            <div style={{ position: "relative", marginLeft: 30, fontFamily: heavy, fontSize: 56, color: K.white, flex: 1 }}>{x.t}</div>
            <div style={{ position: "relative", marginRight: 30, fontFamily: code, fontWeight: 800, fontSize: 44, color: x.c }}>💬 {votes}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1240, textAlign: "center", fontFamily: sans, fontSize: 28, color: "#9CB3D9" }}>ejemplo · los votos reales van en los comentarios</div>
    </Bg>
  );
};
const Comentarios: React.FC = () => (
  <Bg tint="#123A5E">
    <CommentBubble text="¡Tarjetas gráficas! 🎮" user="juanpa.pc" y={420} at={4} color="#22C55E" tilt={-3} width={700} />
    <CommentBubble text="Armar un PC desde cero, por fa" user="vale_tech" y={680} at={16} color={BLUE} tilt={2} width={820} />
    <CommentBubble text="Ryzen vs Intel parte 2 🔥" user="kevin.gamer" y={940} at={28} color={RED} tilt={-2} width={720} />
  </Bg>
);
const Outro: React.FC = () => <LogoAnim tagline={false} />;

// ---------- Watermark (required by the prompt): TANOSOFT, top-right, ~70 %, above everything ----------
const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 38, top: 60, fontFamily: heavy, fontSize: 44, letterSpacing: 4, color: "#FFFFFF", opacity: 0.7, textShadow: "0 2px 10px rgba(0,0,0,0.7)", pointerEvents: "none" }}>TANOSOFT</div>
);

const Serie = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-intel",
  rate: 1.2,
  listOf: 1,
  giftStep: 10,
  music: "music/tech.mp3",
  cycle: ["cube", "whip", "flash", "push", "zoom", "iris", "slide", "cut", "flip", "whip", "wipe", "clock"],
  Badge: FlatBadge,
  steps: [
    { name: "Gancho", shots: [{ C: HookFoto, w: 2.2 }, { C: HookChips, w: 3.6, t: "flash" }, { C: IntelExplicado, w: 2.4 }] },
    { name: "Curiosidad", shots: [{ C: Catorce, w: 1 }] },
    { name: "Gamas", shots: [{ C: Escalera, w: 6.8 }, { C: NombresNuevos, w: 5.4 }, { C: ViejoNuevo, w: 4.4 }] },
    { name: "Los números", shots: [{ C: Direccion, w: 7.8 }, { C: Doce, w: 3.8 }, { C: UltraSerie, w: 6.2 }] },
    { name: "Letras de escritorio", shots: [{ C: LetraK, w: 3.2 }, { C: LetraF, w: 4.2 }, { C: LetraKFT, w: 4.6 }, { C: SinLetra, w: 2.2 }] },
    { name: "Seguir", shots: [{ C: Seguir, w: 1 }] },
    { name: "Letras de portátil", shots: [{ C: Portatiles, w: 6.4 }, { C: LetraP, w: 3.8 }, { C: UltraLaptop, w: 3.4 }, { C: Viejos, w: 5.6 }] },
    { name: "Qué más mirar", shots: [{ C: ChipAbierto, w: 4.2 }, { C: Revelacion, w: 7.6 }, { C: MasCosas, w: 5.2 }, { C: Socket, w: 5.8 }] },
    { name: "Candidatos", shots: [{ C: Economicos, w: 4.4 }, { C: Medios, w: 6.8 }, { C: Altos, w: 6.8 }] },
    { name: "Perfiles", shots: [{ C: Perfiles, w: 1 }] },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: 0.9 }, { C: Bios, w: 7 }] },
    { name: "Venta", shots: [{ C: Negocio, w: 3.6 }, { C: LogoAnim, w: 2.6 }] },
    { name: "Cierre", shots: [{ C: Votacion, w: 6 }, { C: Comentarios, w: 3.4 }, { C: Outro, w: 3.4 }] },
  ],
});

const Video: React.FC = () => (
  <AbsoluteFill>
    <Serie.Component />
    <Watermark />
  </AbsoluteFill>
);
export const TanoIntel = { Component: Video, total: Serie.total };

// ---------- Thumbnail (also frame 0): the real i7-12700K with the letters flying out ----------
export const MiniIntel: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #0F4C9A 0%, #03050A 75%)" }}>
    <Img src={img("i7-12700k-top.jpg")} style={{ position: "absolute", left: 210, top: 700, width: 660, rotate: "-6deg", boxShadow: "0 40px 90px rgba(0,0,0,0.7)" }} />
    {[
      { t: "F", x: 150, y: 780 },
      { t: "K", x: 930, y: 900 },
      { t: "U", x: 170, y: 1280 },
      { t: "HX", x: 900, y: 1380 },
    ].map((l) => (
      <div key={l.t} style={{ position: "absolute", left: l.x, top: l.y, translate: "-50% -50%", fontFamily: heavy, fontSize: 190, color: RED, WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke fill" }}>{l.t}</div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: heavy, lineHeight: 0.95, textShadow: "0 10px 40px rgba(0,0,0,0.85)" }}>
      <div style={{ fontSize: 150, color: "#FFFFFF" }}>¿QUÉ SIGNIFICA</div>
      <div style={{ fontSize: 210, color: YEL }}>LA F?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1560, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: heavy, fontSize: 70, color: "#FFFFFF" }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: GOLD }}>Software a tu medida</div>
      </div>
    </div>
    <Watermark />
  </AbsoluteFill>
);
