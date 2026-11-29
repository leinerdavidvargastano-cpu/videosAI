// TanoSoft · "Tu primer programa, paso a paso, sin instalar nada" (browser console + JavaScript).
// Practical tutorial in the series structure, plus the sales part: TanoSoft makes software
// "a tu medida" (a tailor measuring a shop, the team building an app for a client).
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-primer-programa.json";
import { Finger, Phone } from "../frontback/telefono";
import { CHEF } from "../frontback/restaurante";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { Desk, KID } from "../html/casa";
import { Confetti, lerp3, orbit, ramp, Smoke, Sparks, Toy, V3 } from "../led/kit3d";
import { GiftOpen } from "./apis";
import { GiftBox, Sky, Tag, World } from "./escenarios";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const JS_C = "#E8B020";

// ---------- Browser + console ----------
const Browser: React.FC<{ top?: number; h?: number; children?: React.ReactNode; panel?: number; tilt?: number }> = ({ top = 420, h = 960, children, panel = 0, tilt = 0 }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top, height: h, perspective: 2400 }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 26, overflow: "hidden", background: "#FFFFFF", boxShadow: "0 40px 80px rgba(0,0,0,0.35)", display: "flex", flexDirection: "column", transform: `rotateY(${tilt}deg)` }}>
      <div style={{ height: 62, background: "#2A2430", display: "flex", alignItems: "center", gap: 12, padding: "0 20px", flexShrink: 0 }}>
        {["#C4506A", "#E8C48A", "#8C969F"].map((c) => (
          <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />
        ))}
        <div style={{ flex: 1, marginLeft: 12, height: 38, borderRadius: 19, background: "#3A3340", color: "#D8CFD2", fontFamily: sans, fontSize: 24, display: "flex", alignItems: "center", padding: "0 18px" }}>cualquier página</div>
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: "#F4F1F5" }}>
        <div style={{ padding: 40, fontFamily: sans }}>
          <div style={{ height: 40, width: "55%", borderRadius: 10, background: "#DCD4DE" }} />
          <div style={{ height: 24, width: "85%", borderRadius: 8, background: "#E6E0E8", marginTop: 22 }} />
          <div style={{ height: 24, width: "70%", borderRadius: 8, background: "#E6E0E8", marginTop: 14 }} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${panel * 72}%`, background: "#1A1420", overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  </div>
);

const TABS = ["Elementos", "Consola", "Fuentes", "Red"];
const ConsoleTabs: React.FC<{ glow?: boolean }> = ({ glow }) => (
  <div style={{ display: "flex", gap: 30, padding: "16px 26px", borderBottom: "2px solid #2E2836", fontFamily: sans, fontSize: 30 }}>
    {TABS.map((t) => (
      <div key={t} style={{ color: t === "Consola" ? "#FFFFFF" : "#8A7F90", fontWeight: t === "Consola" ? 700 : 400, borderBottom: t === "Consola" ? `4px solid ${JS_C}` : "4px solid transparent", paddingBottom: 6, background: glow && t === "Consola" ? "rgba(232,176,32,0.25)" : undefined, borderRadius: 6, padding: "4px 10px 6px" }}>
        {t}
      </div>
    ))}
  </div>
);

const colorize = (s: string) => {
  const parts: { t: string; c: string }[] = [];
  const re = /("[^"]*"?)|(\b(?:let|console|log|prompt|alert)\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push({ t: s.slice(last, m.index), c: "#F3EADC" });
    parts.push({ t: m[0], c: m[1] ? "#A8D8A0" : "#9EC5E8" });
    last = m.index + m[0].length;
  }
  if (last < s.length) parts.push({ t: s.slice(last), c: "#F3EADC" });
  return parts.map((p, i) => (
    <span key={i} style={{ color: p.c }}>
      {p.t}
    </span>
  ));
};

type Done = { cmd: string; out?: string };
const Consola: React.FC<{ done?: Done[]; cmd?: string; from?: number; start?: number; speed?: number; enterAt?: number; out?: string; size?: number }> = ({
  done = [],
  cmd,
  from = 0,
  start = 0,
  speed = 0.9,
  enterAt,
  out,
  size = 40,
}) => {
  const f = useCurrentFrame();
  const shown = cmd ? cmd.slice(0, Math.min(cmd.length, from + Math.max(0, Math.floor((f - start) * speed)))) : "";
  const entered = enterAt !== undefined && f >= enterAt;
  const caret = Math.floor(f / 8) % 2 === 0;
  const line = (c: string) => (
    <div style={{ whiteSpace: "pre-wrap", wordBreak: "break-all" }}>
      <span style={{ color: "#9EC5E8" }}>&gt; </span>
      {colorize(c)}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <ConsoleTabs />
      <div style={{ padding: "20px 26px", fontFamily: mono, fontSize: size, lineHeight: 1.45 }}>
        {done.map((d, i) => (
          <div key={i}>
            {line(d.cmd)}
            {d.out ? <div style={{ color: "#A8D8A0", paddingLeft: 30 }}>{d.out}</div> : null}
          </div>
        ))}
        {cmd ? (
          <div>
            {line(shown)}
            {!entered && caret ? <span style={{ color: JS_C, marginLeft: 30 }}>▍</span> : null}
            {entered && out ? <div style={{ color: "#A8D8A0", paddingLeft: 30, opacity: pop(f, enterAt ?? 0, 8) }}>{out}</div> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
};

const KeyCap: React.FC<{ label: string; at: number; w?: number; sub?: string; env?: "azul" | "arena" | "menta" }> = ({ label, at, w = 420, sub, env = "azul" }) => {
  const f = useCurrentFrame();
  const press = interpolate(f, [at, at + 4, at + 12], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Sky env={env} />
      <div style={{ position: "absolute", left: 540 - w / 2, top: 660, width: w, height: 320, borderRadius: 40, background: "#F5F1EA", border: `10px solid ${INK}`, boxShadow: `0 ${30 - press * 24}px 0 ${INK}`, translate: `0px ${press * 24}px`, display: "flex", alignItems: "center", justifyContent: "center", ...big(130, INK), WebkitTextStroke: "0px", textShadow: "none" }}>{label}</div>
      {sub ? <div style={{ position: "absolute", top: 1070, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", ...outline(6), opacity: pop(f, 10) }}>{sub}</div> : null}
    </AbsoluteFill>
  );
};

// ---------- 1. Hook ----------
const KidTyping: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World env="lila" cam={lerp3([0.6, 1.8, 4.6], [0.3, 1.6, 3.8], ramp(f, 0, 53))} look={[0, 1.0, 0]}>
      <Desk position={[0, 0, -0.4]} screen="#1A1420" />
      <Toy position={[0, 0, 0.35]} rotY={Math.PI} {...KID} anim="work" />
    </World>
  );
};

const NoInstall: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <div style={{ position: "absolute", left: 190, right: 190, top: 640, background: "#FFFFFF", borderRadius: 30, padding: "40px 40px", boxShadow: "0 30px 60px rgba(0,0,0,0.3)", fontFamily: sans }}>
        <div style={{ fontSize: 40, fontWeight: 700, color: INK }}>Instalando…</div>
        <div style={{ marginTop: 26, height: 30, borderRadius: 15, background: "#EEE8F0", overflow: "hidden" }}>
          <div style={{ width: `${Math.min(100, f * 4)}%`, height: "100%", background: "#9A8F94" }} />
        </div>
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={240} y1={600} x2={240 + 600 * ramp(f, 6, 14)} y2={600 + 380 * ramp(f, 6, 14)} stroke="#EF4444" strokeWidth={46} strokeLinecap="round" />
        <line x1={840} y1={600} x2={840 - 600 * ramp(f, 12, 20)} y2={600 + 380 * ramp(f, 12, 20)} stroke="#EF4444" strokeWidth={46} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", ...big(100) }}>sin instalar nada</div>
    </AbsoluteFill>
  );
};

const JustBrowser: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={lerp3([0, 1.7, 5.4], [0, 1.4, 3.2], ramp(f, 0, 70))} look={[0, 1.15, -0.4]}>
        <Desk position={[0, 0, -0.4]} screen="#8EC3E8" />
      </World>
      <Tag x={540} y={560} text="Un computador con navegador" at={6} bg={INK} color="#F3CF6A" size={46} />
    </AbsoluteFill>
  );
};

const GiftCode: React.FC = () => (
  <World env="arena" cam={[0, 1.8, 4.4]} look={[0, 0.9, 0]}>
    <GiftBox wiggle scale={1.15} />
    <Sparks origin={[0, 1.4, 0]} loop={14} count={14} color="#FFFFFF" seed="gc" speed={0.05} />
  </World>
);

const BlurredCode: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <div style={{ position: "absolute", left: 80, right: 80, top: 600, background: "#1A1420", borderRadius: 26, padding: "40px 36px", fontFamily: mono, fontSize: 44, lineHeight: 1.6, color: "#F3EADC", filter: "blur(10px)" }}>
        <div>console.log("Hola, mundo")</div>
        <div>let nombre = prompt("¿Cómo te llamas?")</div>
        <div>alert("Hola, " + nombre)</div>
      </div>
      <div style={{ position: "absolute", top: 700, left: 0, right: 0, textAlign: "center", fontSize: 180, opacity: pop(f, 4), scale: String(0.5 + 0.5 * pop(f, 4)) }}>🔒</div>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", ...big(96, "#F3CF6A"), opacity: pop(f, 8) }}>al final</div>
    </AbsoluteFill>
  );
};

// ---------- Step 1: open the console ----------
const OpenBrowser: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <div style={{ position: "absolute", inset: 0, scale: String(0.4 + 0.6 * p), opacity: p }}>
        <Browser />
      </div>
      <Tag x={540} y={400} text="Chrome o Edge" at={10} bg="#2B6CB0" color="#FFFFFF" size={50} />
    </AbsoluteFill>
  );
};

const F12: React.FC = () => <KeyCap label="F12" at={10} sub="En Mac: Cmd + Opción + J" />;

const PanelOpens: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <Browser panel={interpolate(f, [0, 14], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 })}>
        <ConsoleTabs glow={f > 40} />
      </Browser>
      <Finger x={350} y={760} at={40} />
      <Tag x={330} y={690} text="Consola" at={36} bg={JS_C} color={INK} size={46} />
    </AbsoluteFill>
  );
};

// ---------- Step 2: console.log ----------
const HELLO = 'console.log("Hola, mundo")';
const Type: React.FC<{ cmd: string; from: number; speed?: number; done?: Done[]; env?: "arena" | "menta" | "azul" | "lila" | "rosa"; tilt?: number }> = ({ cmd, from, speed = 0.7, done, env = "arena", tilt = 0 }) => (
  <AbsoluteFill>
    <Sky env={env} />
    <Browser panel={1} tilt={tilt}>
      <Consola done={done} cmd={cmd} from={from} start={4} speed={speed} />
    </Browser>
  </AbsoluteFill>
);
const TypeHello1: React.FC = () => <Type cmd={HELLO} from={0} speed={0.25} />;
const TypeHello2: React.FC = () => <Type cmd={HELLO} from={12} speed={0.25} env="menta" tilt={-4} />;
const EnterKey: React.FC = () => <KeyCap label="Enter ⏎" at={8} w={560} env="arena" />;
const HelloOut: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <Browser panel={1}>
        <Consola cmd={HELLO} from={HELLO.length} enterAt={4} out="Hola, mundo" size={44} />
      </Browser>
      {f > 8
        ? Array.from({ length: 16 }, (_, i) => {
            const t = Math.min(1, (f - 8) / 26);
            const a = (i / 16) * Math.PI * 2;
            return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * 460 * t - 20, top: 900 + Math.sin(a) * 460 * t - 20, width: 40, height: 40, borderRadius: i % 2 ? 20 : 6, background: ["#F3CF6A", T.rose, "#8FD3B4", "#9EC5E8"][i % 4], opacity: 1 - t }} />;
          })
        : null}
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", ...big(80, "#F3CF6A"), opacity: pop(f, 14) }}>¡tu primera línea!</div>
    </AbsoluteFill>
  );
};

// ---------- Step 3: prompt ----------
const ASK = 'let nombre = prompt("¿Cómo te llamas?")';
const Asking: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.3, 1.6, 4.4]} look={[0, 1.2, 0]}>
        <Toy {...KID} anim="shrug" />
      </World>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 300 + i * 220, top: 520 - ((f * 2.5 + i * 50) % 150), ...big(120, i % 2 ? "#F3CF6A" : "#FFFFFF"), opacity: pop(f, 4 + i * 5) }}>
          ?
        </div>
      ))}
    </AbsoluteFill>
  );
};
const done1: Done[] = [{ cmd: HELLO, out: "Hola, mundo" }];
const TypeAsk1: React.FC = () => <Type cmd={ASK} from={0} speed={0.22} done={done1} env="azul" />;
const TypeAsk2: React.FC = () => <Type cmd={ASK} from={17} speed={0.32} done={done1} env="lila" tilt={4} />;

const Dialog: React.FC<{ children: React.ReactNode; at?: number }> = ({ children, at = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 10);
  return (
    <div style={{ position: "absolute", left: 120, right: 120, top: 640, background: "#FFFFFF", borderRadius: 22, padding: "34px 36px 26px", fontFamily: sans, boxShadow: "0 40px 80px rgba(0,0,0,0.45)", opacity: p, scale: String(0.7 + 0.3 * p) }}>
      <div style={{ fontSize: 30, color: "#6A5A60", fontWeight: 700 }}>Esta página dice</div>
      {children}
    </div>
  );
};
const PromptBox: React.FC = () => {
  const f = useCurrentFrame();
  const name = "Laura".slice(0, Math.max(0, Math.floor((f - 22) * 0.4)));
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <Browser panel={0.35} />
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />
      <Dialog at={2}>
        <div style={{ fontSize: 42, color: INK, marginTop: 10 }}>¿Cómo te llamas?</div>
        <div style={{ marginTop: 22, border: "4px solid #2B6CB0", borderRadius: 12, padding: "16px 20px", fontSize: 42, color: INK, minHeight: 50 }}>
          {name}
          <span style={{ color: "#2B6CB0" }}>{Math.floor(f / 8) % 2 ? "▍" : " "}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 16, marginTop: 26 }}>
          <div style={{ padding: "14px 30px", borderRadius: 999, background: "#2B6CB0", color: "#FFFFFF", fontSize: 32, fontWeight: 700 }}>Aceptar</div>
          <div style={{ padding: "14px 30px", borderRadius: 999, border: "3px solid #C9C2C6", color: "#2B6CB0", fontSize: 32, fontWeight: 700 }}>Cancelar</div>
        </div>
      </Dialog>
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const Progress: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", ...big(120) }}>¡Vas muy bien!</div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 780, height: 70, borderRadius: 35, background: "#FFFFFF", border: `6px solid ${INK}`, overflow: "hidden" }}>
        <div style={{ width: `${interpolate(f, [4, 30], [40, 75], clamp)}%`, height: "100%", background: `linear-gradient(90deg, ${JS_C}, ${T.rose})` }} />
      </div>
      <div style={{ position: "absolute", top: 880, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 46, color: "#FFFFFF", ...outline(6) }}>3 de 4 pasos</div>
    </AbsoluteFill>
  );
};
const FollowCard: React.FC = () => {
  const f = useCurrentFrame();
  const tap = 18;
  const done = f >= tap + 3;
  const press = interpolate(f, [tap, tap + 3, tap + 9], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <TanoMark size={220} />
      </div>
      <div style={{ position: "absolute", top: 780, left: 0, right: 0, textAlign: "center", ...big(100) }}>TanoSoft</div>
      <div style={{ position: "absolute", top: 900, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "26px 130px", borderRadius: 24, fontFamily: sans, fontWeight: 700, fontSize: 58, background: done ? "#FFFFFF" : T.wine, color: done ? INK : "#FFFFFF", border: `6px solid ${INK}`, scale: String(1 - press * 0.07) }}>{done ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
      <Finger x={560} y={965} at={tap} />
    </AbsoluteFill>
  );
};

// ---------- Step 4: alert ----------
const SAY = 'alert("Hola, " + nombre)';
const Waving: React.FC = () => (
  <World env="menta" cam={[0.2, 1.7, 4.6]} look={[0, 1.0, 0]}>
    <Desk position={[-0.4, 0, -0.3]} screen={JS_C} />
    <Toy position={[0.7, 0, 0.35]} rotY={-0.4} {...KID} anim="wave" />
  </World>
);
const done2: Done[] = [{ cmd: HELLO, out: "Hola, mundo" }, { cmd: ASK, out: '"Laura"' }];
const TypeSay1: React.FC = () => <Type cmd={SAY} from={0} speed={0.2} done={done2} env="arena" />;
const TypeSay2: React.FC = () => <Type cmd={SAY} from={13} speed={0.22} done={done2} env="rosa" tilt={-4} />;
const AlertBox: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <Browser panel={0.35} />
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.35)" }} />
      <Dialog at={4}>
        <div style={{ fontSize: 60, fontWeight: 700, color: INK, marginTop: 12 }}>Hola, Laura</div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 26 }}>
          <div style={{ padding: "14px 36px", borderRadius: 999, background: "#2B6CB0", color: "#FFFFFF", fontSize: 32, fontWeight: 700 }}>Aceptar</div>
        </div>
      </Dialog>
      {f > 10
        ? Array.from({ length: 14 }, (_, i) => {
            const t = Math.min(1, (f - 10) / 30);
            return <div key={i} style={{ position: "absolute", left: 540 + (random(`ax${i}`) - 0.5) * 900, top: 1300 - t * 900 - random(`ay${i}`) * 200, fontSize: 64, opacity: Math.max(0, 1 - t) }}>{i % 2 ? "🎉" : "⭐"}</div>;
          })
        : null}
    </AbsoluteFill>
  );
};

// ---------- Fact: JavaScript runs the buttons of the web ----------
const ScreenCity: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World env="noche" cam={orbit(-0.3 + f * 0.008, 7.6, 3.2, [0, 0, -1.4])} look={[0, 1.6, -1.6]} ambient={1.1}>
      {Array.from({ length: 9 }, (_, i) => {
        const x = -2.4 + (i % 5) * 1.2;
        const z = -1 - Math.floor(i / 5) * 1.6;
        const h = 1.6 + random(`sc${i}`) * 2.2;
        const on = (Math.floor(f / 6) + i) % 3 === 0;
        return (
          <group key={i} position={[x, 0, z]}>
            <mesh position={[0, h / 2, 0]}>
              <boxGeometry args={[0.9, h, 0.9]} />
              <meshStandardMaterial color="#5A4A80" />
            </mesh>
            <mesh position={[0, h * 0.6, 0.46]}>
              <planeGeometry args={[0.7, 0.4]} />
              <meshBasicMaterial color={on ? JS_C : T.rose} />
            </mesh>
          </group>
        );
      })}
    </World>
  );
};

const ButtonsWall: React.FC = () => {
  const f = useCurrentFrame();
  const labels = ["Comprar", "Me gusta", "Enviar", "Buscar", "Reproducir", "Pagar", "Seguir", "Reservar", "Descargar"];
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <div style={{ position: "absolute", left: 60, right: 60, top: 440, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
        {labels.map((l, i) => {
          const press = (Math.floor(f / 5) + i * 2) % 9 === 0;
          return (
            <div key={l} style={{ height: 230, background: "#FFFFFF", borderRadius: 20, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", opacity: pop(f, i * 3), scale: String(press ? 0.94 : 1) }}>
              <div style={{ padding: "14px 22px", borderRadius: 999, background: press ? JS_C : T.rose, color: "#FFFFFF", fontFamily: sans, fontWeight: 700, fontSize: 30 }}>{l}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- The gift: the full code ----------
const CodeSheet: React.FC = () => {
  const f = useCurrentFrame();
  const steps = [
    { n: "1", t: "Abre Chrome o Edge y presiona F12 (Mac: Cmd + Opción + J). Entra a Consola." },
    { n: "2", c: 'console.log("Hola, mundo")' },
    { n: "3", c: 'let nombre = prompt("¿Cómo te llamas?")' },
    { n: "4", c: 'alert("Hola, " + nombre)' },
  ];
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <div style={{ position: "absolute", left: 60, right: 60, top: 300, background: "#FFFFFF", borderRadius: 28, padding: "40px 40px 34px", boxShadow: "0 40px 80px rgba(0,0,0,0.3)", fontFamily: sans }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 66, color: T.wine }}>Tu primer programa</div>
        <div style={{ fontSize: 32, color: "#6A5A60", fontWeight: 700, marginTop: 6 }}>Escríbelo línea por línea y dale Enter</div>
        {steps.map((s, i) => (
          <div key={s.n} style={{ display: "flex", gap: 20, marginTop: 30, opacity: pop(f, 6 + i * 6), alignItems: "flex-start" }}>
            <div style={{ width: 64, height: 64, flexShrink: 0, borderRadius: 32, background: JS_C, color: INK, fontWeight: 700, fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center", border: `4px solid ${INK}` }}>{s.n}</div>
            {s.c ? (
              <div style={{ flex: 1, background: "#1A1420", borderRadius: 16, padding: "18px 22px", fontFamily: mono, fontSize: 34, lineHeight: 1.35, wordBreak: "break-all" }}>{colorize(s.c)}</div>
            ) : (
              <div style={{ flex: 1, fontSize: 36, color: INK, lineHeight: 1.3, paddingTop: 8 }}>{s.t}</div>
            )}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1130, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", ...outline(8), opacity: pop(f, 34) }}>📸 Hazle pantallazo</div>
    </AbsoluteFill>
  );
};

// ---------- Sales: software made to measure ----------
const TAILOR = { shirt: T.wine, hair: "#3A2618", skin: "#D9A07A", glasses: true } as const;
const SHOPKEEPER = { shirt: "#3E7C6B", hair: "#B07A3A", skin: "#F1C9A5" } as const;
const Tape: React.FC<{ len: number }> = ({ len }) => (
  <group rotation={[0.2, 0, 0]}>
    <mesh position={[0, 0.05, 0.05]}>
      <cylinderGeometry args={[0.09, 0.09, 0.08, 16]} />
      <meshStandardMaterial color="#F3CF6A" />
    </mesh>
    <mesh position={[0, 0.05, 0.05 + len / 2]} rotation={[Math.PI / 2, 0, 0]}>
      <boxGeometry args={[0.07, len, 0.005]} />
      <meshStandardMaterial color="#F3CF6A" />
    </mesh>
  </group>
);
const Tailor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0.4, 1.9, 5.6]} look={[0, 1.1, 0]}>
        {/* the client's shop: counter + shelves */}
        <mesh position={[0.7, 0.5, -0.4]}>
          <boxGeometry args={[1.6, 1.0, 0.6]} />
          <meshStandardMaterial color="#B07A4A" />
        </mesh>
        {[0.6, 1.2, 1.8].map((y) => (
          <mesh key={y} position={[0.7, y + 0.6, -1.2]}>
            <boxGeometry args={[1.8, 0.05, 0.4]} />
            <meshStandardMaterial color="#8A5A3A" />
          </mesh>
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} position={[0.05 + (i % 3) * 0.6 + (i % 2) * 0.1, 1.32 + Math.floor(i / 3) * 0.6, -1.2]}>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshStandardMaterial color={["#F3CF6A", T.rose, "#9EC5E8"][i % 3]} />
          </mesh>
        ))}
        <Toy position={[0.9, 0, -0.95]} {...SHOPKEEPER} anim="wave" />
        <Toy position={[-0.8, 0, 0.4]} rotY={1.1} {...TAILOR} anim="point" tool={<Tape len={interpolate(f, [8, 40], [0.1, 1.4], clamp)} />} />
      </World>
      <Tag x={540} y={560} text="Software a tu medida" at={10} bg={T.wine} color="#FFFFFF" size={56} />
    </AbsoluteFill>
  );
};

const AppScreen: React.FC<{ title: string; icon: string; rows: string[]; color: string }> = ({ title, icon, rows, color }) => (
  <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", fontFamily: sans }}>
    <div style={{ background: color, color: "#FFFFFF", padding: "70px 30px 26px", fontSize: 50, fontWeight: 700 }}>
      {icon} {title}
    </div>
    {rows.map((r) => (
      <div key={r} style={{ margin: "22px 26px 0", padding: "24px 24px", borderRadius: 18, background: "#F4F1F5", fontSize: 34, color: INK }}>{r}</div>
    ))}
  </div>
);
const ThreeApps: React.FC = () => {
  const f = useCurrentFrame();
  const apps = [
    { title: "Ventas", icon: "💰", rows: ["Hoy: 12 pedidos", "Factura #204", "Cliente nuevo"], color: T.wine },
    { title: "Inventario", icon: "📦", rows: ["Arroz: 40 bultos", "Aceite: 18 cajas", "Pedir más café"], color: "#3E7C6B" },
    { title: "Citas", icon: "📅", rows: ["9:00 Laura", "10:30 Andrés", "2:00 Sofía"], color: "#2B6CB0" },
  ];
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      {apps.map((a, i) => (
        <div key={a.title} style={{ position: "absolute", inset: 0, opacity: pop(f, 2 + i * 8), translate: `0px ${(1 - pop(f, 2 + i * 8)) * 300}px` }}>
          <Phone x={230 + i * 310} top={520 + (i % 2) * 80} scale={0.58} tilt={(i - 1) * 10} front={<AppScreen {...a} />} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

const TEAM = [
  { shirt: T.wine, hair: "#151515", skin: "#C98B5E", glasses: true },
  { shirt: "#2B6CB0", hair: "#B07A3A", skin: "#F1C9A5" },
  { shirt: "#E07A3A", hair: "#3A2618", skin: "#E7B58C" },
] as const;
const TeamBuilds: React.FC = () => {
  const f = useCurrentFrame();
  const blocks = [
    { y: 2.55, c: T.wine, at: 4 },
    { y: 2.1, c: "#9EC5E8", at: 12 },
    { y: 1.7, c: "#F3CF6A", at: 20 },
    { y: 1.3, c: T.rose, at: 28 },
  ];
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(-0.25 + f * 0.008, 6.4, 2.2)} look={[0, 1.6, 0]}>
        <mesh position={[0, 1.9, -0.5]}>
          <boxGeometry args={[1.5, 2.6, 0.15]} />
          <meshStandardMaterial color="#1B1B1F" />
        </mesh>
        {blocks.map((b) => (
          <mesh key={b.y} position={[0, b.y, -0.42]} scale={[ramp(f, b.at, b.at + 8), 1, 1]}>
            <planeGeometry args={[1.25, 0.3]} />
            <meshBasicMaterial color={b.c} />
          </mesh>
        ))}
        {TEAM.map((m, i) => (
          <Toy key={i} position={[-1.2 + i * 1.2, 0, 0.6]} rotY={Math.PI + (i - 1) * 0.4} {...m} anim="work" phase={i * 5} />
        ))}
      </World>
      <Tag x={540} y={500} text="Lo creamos por ti" at={6} bg={INK} color="#F3CF6A" size={52} />
    </AbsoluteFill>
  );
};

// ---------- Next video: algorithms explained with arepas ----------
export const Arepa: React.FC<{ position: V3; done: number }> = ({ position, done }) => (
  <group position={position}>
    <mesh>
      <cylinderGeometry args={[0.32, 0.32, 0.1, 32]} />
      <meshStandardMaterial color={new THREE.Color("#F0D9A8").lerp(new THREE.Color("#D9A066"), done)} roughness={0.9} />
    </mesh>
    {done > 0.5
      ? [-0.12, 0.05, 0.15].map((x, i) => (
          <mesh key={i} position={[x, 0.052, (i - 1) * 0.1]} rotation-x={-Math.PI / 2}>
            <circleGeometry args={[0.045, 10]} />
            <meshBasicMaterial color="#8A5A2A" />
          </mesh>
        ))
      : null}
  </group>
);
const ArepaKitchen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={[0.3, 2.3, 4.6]} look={[0, 1.0, 0]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[2.2, 0.9, 0.9]} />
          <meshStandardMaterial color="#B07A4A" />
        </mesh>
        <mesh position={[0, 0.93, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.06, 40]} />
          <meshStandardMaterial color="#1B1B1F" roughness={0.5} metalness={0.4} />
        </mesh>
        {[-0.38, 0.38].map((x, i) => (
          <Arepa key={x} position={[x, 1.01, 0.05 * i]} done={ramp(f, 20 + i * 20, 70 + i * 20)} />
        ))}
        <Smoke origin={[0, 1.05, 0]} size={0.12} count={6} loop={40} color="#F5F1EA" seed="ar" />
        <Toy position={[0, 0, -0.95]} {...CHEF} anim="work" />
      </World>
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 50, color: "#FFFFFF", ...outline(8), opacity: pop(f, 2) }}>En el próximo video</div>
      <div style={{ position: "absolute", top: 450, left: 0, right: 0, textAlign: "center", ...big(120, "#F3CF6A"), opacity: pop(f, 8) }}>¿Qué es un algoritmo?</div>
      <Tag x={540} y={1250} text="Receta = algoritmo" at={40} bg={T.wine} color="#FFFFFF" size={48} />
    </AbsoluteFill>
  );
};

const OutroMedida: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="rosa" cam={[0, 1.4, 6.4]} look={[0, 1.7, 0]}>
        {TEAM.map((m, i) => (
          <Toy key={i} position={[-1.0 + i * 1.0, 0, 0]} {...m} anim="jump" phase={i * 4} scale={0.85} />
        ))}
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", top: 360, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: pop(f, 2) }}>
        <TanoMark size={200} />
      </div>
      <div style={{ position: "absolute", top: 600, left: 0, right: 0, textAlign: "center", ...big(110), opacity: pop(f, 6) }}>TanoSoft</div>
      <div style={{ position: "absolute", top: 720, left: 0, right: 0, textAlign: "center", ...big(70, "#F3CF6A"), opacity: pop(f, 12) }}>Software a tu medida</div>
    </AbsoluteFill>
  );
};

export const TanoPrimerPrograma = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-primer-programa",
  rate: 1.2,
  listOf: 4,
  giftStep: 7,
  steps: [
    { name: "Gancho", shots: [{ C: KidTyping, w: 53 }, { C: NoInstall, w: 39 }, { C: JustBrowser, w: 72 }, { C: GiftCode, w: 48 }, { C: BlurredCode, w: 48 }] },
    { name: "Paso 1", n: 1, shots: [{ C: OpenBrowser, w: 98 }, { C: F12, w: 48 }, { C: PanelOpens, w: 108 }] },
    { name: "Paso 2", n: 2, shots: [{ C: TypeHello1, w: 89 }, { C: TypeHello2, w: 102 }, { C: EnterKey, w: 40 }, { C: HelloOut, w: 67 }] },
    { name: "Paso 3", n: 3, shots: [{ C: Asking, w: 80 }, { C: TypeAsk1, w: 78 }, { C: TypeAsk2, w: 78 }, { C: PromptBox, w: 66 }] },
    { name: "Seguir", shots: [{ C: Progress, w: 50 }, { C: FollowCard, w: 56 }] },
    { name: "Paso 4", n: 4, shots: [{ C: Waving, w: 62 }, { C: TypeSay1, w: 63 }, { C: TypeSay2, w: 63 }, { C: AlertBox, w: 78 }] },
    { name: "Dato", shots: [{ C: ScreenCity, w: 98 }, { C: ButtonsWall, w: 108 }] },
    { name: "Regalo", hold: 75, shots: [{ C: GiftOpen, w: 50 }, { C: CodeSheet, w: 203 }] },
    { name: "Venta", shots: [{ C: Tailor, w: 80 }, { C: ThreeApps, w: 60 }, { C: TeamBuilds, w: 58 }] },
    { name: "Próximo video", shots: [{ C: ArepaKitchen, w: 131 }, { C: OutroMedida, w: 121 }] },
  ],
});
