// TanoSoft · Git y GitHub: los dos aliados de todo programador — prompt maestro del usuario (2026-12-03).
// STYLE A (juguetes 3D) + real photos (Unsplash, the user's GitKraken capture and team photo) + a terminal
// whose output was copied from real git commands (git 2.56, Windows). Programming series.
// Gift: the 4 commands (init, add, commit, push) with the real error push gives without a remote.
// Next video (curiosity series): the first internet message, which crashed on the second letter.
import React from "react";
import * as THREE from "three";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-git.json";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { Desk } from "../html/casa";
import { Confetti, orbit, Sparks, Toy, V3 } from "../led/kit3d";
import { Label3D } from "../../efectos/efectos";
import { GiftOpen } from "./apis";
import { GiftBox, Sky, Tag, World } from "./escenarios";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const GOLD = "#F3CF6A";
const OK = "#3FB950";
const BAD = "#F85149";
const pic = (n: string) => staticFile("git/" + n);
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
// frames from a time in voice seconds, relative to the voice second where the shot starts
const v = (sec: number, from = 0) => Math.max(0, Math.round((sec - from) * 25));

const DEV = { shirt: T.wine, hair: "#2A1B12", skin: "#E7B58C", glasses: true } as const;
const DEV2 = { shirt: "#2B6CB0", hair: "#151515", skin: "#C98B5E" } as const;
const DEV3 = { shirt: "#E07A3A", hair: "#6B3A1E", skin: "#F1C9A5" } as const;
const DEV4 = { shirt: T.beige, hair: "#3A2618", skin: "#D9A07A", glasses: true } as const;

const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number; o?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0, o }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} transparent={o !== undefined} opacity={o ?? 1} />
);

// ---------- shared 2D pieces ----------
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 28, bottom: 34, fontFamily: sans, fontWeight: 600, fontSize: 22, color: "rgba(255,255,255,0.8)", textShadow: "0 1px 4px #000" }}>{text}</div>
);
const Photo: React.FC<{ src: string; pos?: string; z0?: number; z1?: number; dx?: number; dy?: number; dur?: number; dim?: number; tint?: string }> = ({ src, pos = "50% 50%", z0 = 1.05, z1 = 1.18, dx = 0, dy = 0, dur = 90, dim = 0, tint }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(z0 + (z1 - z0) * p), translate: `${dx * p}px ${dy * p}px`, filter: `brightness(${1 - dim})` }} />
      {tint ? <AbsoluteFill style={{ background: tint, mixBlendMode: "multiply" }} /> : null}
    </AbsoluteFill>
  );
};
const GitLogo: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => <Img src={pic("git-icon.png")} style={{ width: size, height: size, ...style }} />;
// GitHub mark: black on transparent; inverted to white on dark backgrounds (allowed colours: black or white).
const HubMark: React.FC<{ size: number; white?: boolean; style?: React.CSSProperties }> = ({ size, white, style }) => (
  <Img src={pic("github-mark.png")} style={{ width: size, height: size, filter: white ? "invert(1)" : undefined, ...style }} />
);
const Kicker: React.FC<{ top: number; text: string; at?: number; color?: string; size?: number }> = ({ top, text, at = 0, color = "#FFFFFF", size = 54 }) => {
  const f = useCurrentFrame();
  return <Center top={top} style={{ fontFamily: sans, fontWeight: 800, fontSize: size, color, ...outline(7), opacity: pop(f, at), scale: String(0.85 + 0.15 * pop(f, at)) }}>{text}</Center>;
};

// Terminal window. Commands type in, the output (copied from real runs) appears after "Enter".
type TLine = { cmd?: string; out?: string[]; at: number; outColor?: string; branch?: string };
const Terminal: React.FC<{ lines: TLine[]; branch?: string; top?: number; height?: number; label?: string }> = ({ lines, branch = "master", top = 470, height = 760, label }) => {
  const f = useCurrentFrame();
  const typed = (txt: string, at: number) => txt.slice(0, Math.max(0, Math.min(txt.length, Math.floor((f - at) / 0.6))));
  return (
    <AbsoluteFill style={{ background: "radial-gradient(120% 80% at 50% 30%, #1A2333 0%, #0A0E14 70%)" }}>
      {label ? <Kicker top={top - 130} text={label} color={GOLD} size={56} /> : null}
      <div style={{ position: "absolute", left: 50, right: 50, top, height, background: "#0D1117", borderRadius: 18, border: "2px solid #30363D", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", overflow: "hidden" }}>
        <div style={{ height: 56, background: "#161B22", display: "flex", alignItems: "center", gap: 12, padding: "0 22px", borderBottom: "1px solid #30363D" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
          ))}
          <div style={{ marginLeft: 18, fontFamily: sans, fontWeight: 600, fontSize: 26, color: "#8B949E" }}>Terminal — mi-app</div>
        </div>
        <div style={{ padding: "26px 30px", fontFamily: mono, fontSize: 36, lineHeight: 1.45, color: "#E6EDF3" }}>
          {lines.map((l, i) =>
            f < l.at ? null : (
              <div key={i} style={{ marginBottom: 10 }}>
                {l.cmd !== undefined ? (
                  <div style={{ whiteSpace: "pre-wrap" }}>
                    <span style={{ color: "#7EE787" }}>~/mi-app</span> <span style={{ color: "#D2A8FF" }}>({l.branch ?? branch})</span> <span style={{ color: "#8B949E" }}>$</span> <span>{typed(l.cmd, l.at)}</span>
                    {f - l.at < l.cmd.length * 0.6 + 4 && Math.floor(f / 8) % 2 ? <span style={{ background: "#E6EDF3" }}> </span> : null}
                  </div>
                ) : null}
                {l.out && f >= l.at + (l.cmd ? l.cmd.length * 0.6 + 4 : 0)
                  ? l.out.map((o, j) => (
                      <div key={j} style={{ color: l.outColor ?? "#C9D1D9", whiteSpace: "pre-wrap" }}>
                        {o}
                      </div>
                    ))
                  : null}
              </div>
            ),
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Code editor (dark, VS Code-like). `changed` marks a line with the green gutter of a modified line.
const CODE = ["function saludar(nombre) {", '  return "Hola, " + nombre;', "}", "", "function despedir(nombre) {", '  return "Chao, " + nombre;', "}"];
const Editor: React.FC<{ lines: string[]; changed?: number; errors?: number[]; top?: number; shake?: number }> = ({ lines, changed, errors = [], top = 440, shake = 0 }) => {
  const f = useCurrentFrame();
  const sx = shake ? Math.sin(f * 2.3) * shake : 0;
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top, height: 900, background: "#1E1E1E", borderRadius: 16, overflow: "hidden", boxShadow: "0 40px 90px rgba(0,0,0,0.55)", translate: `${sx}px 0` }}>
      <div style={{ height: 58, background: "#252526", display: "flex", alignItems: "flex-end" }}>
        <div style={{ background: "#1E1E1E", color: "#FFFFFF", fontFamily: sans, fontSize: 26, padding: "12px 28px", borderTop: `3px solid ${T.rose}` }}>app.js</div>
      </div>
      <div style={{ padding: "20px 0", fontFamily: mono, fontSize: 36, lineHeight: 1.6 }}>
        {lines.map((l, i) => {
          const err = errors.includes(i);
          return (
            <div key={i} style={{ display: "flex", background: err ? "rgba(248,81,73,0.18)" : "transparent" }}>
              <div style={{ width: 8, background: i === changed ? OK : err ? BAD : "transparent" }} />
              <div style={{ width: 70, textAlign: "right", paddingRight: 22, color: "#6E7681" }}>{i + 1}</div>
              <div style={{ color: err ? "#FFA198" : "#D4D4D4", whiteSpace: "pre", textDecoration: err ? `wavy underline ${BAD}` : undefined }}>{l}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- 3D props ----------
const TimeMachine3D: React.FC<{ position?: V3; spin?: number }> = ({ position = [0, 0, 0], spin = 0 }) => (
  <group position={position}>
    <mesh position={[0, 0.55, 0]}>
      <boxGeometry args={[1.1, 1.1, 0.8]} />
      <M c={T.wine} r={0.4} m={0.2} />
    </mesh>
    <mesh position={[0, 0.7, 0.41]}>
      <circleGeometry args={[0.32, 40]} />
      <M c={T.beige} />
    </mesh>
    <mesh position={[0, 0.7, 0.42]} rotation={[0, 0, -spin]}>
      <boxGeometry args={[0.05, 0.26, 0.01]} />
      <M c={INK} />
    </mesh>
    <mesh position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, spin * 0.5]}>
      <torusGeometry args={[0.55, 0.05, 12, 48]} />
      <meshBasicMaterial color={GOLD} />
    </mesh>
    <mesh position={[0.62, 0.55, 0.2]} rotation={[0, 0, -0.5 + Math.sin(spin) * 0.3]}>
      <cylinderGeometry args={[0.03, 0.03, 0.5, 10]} />
      <M c="#9AA3AB" m={0.6} />
    </mesh>
    <mesh position={[0.74, 0.78, 0.2]}>
      <sphereGeometry args={[0.07, 16, 16]} />
      <M c={BAD} />
    </mesh>
  </group>
);
const Crate3D: React.FC<{ position?: V3; scale?: number }> = ({ position = [0, 0, 0], scale = 1 }) => (
  <group position={position} scale={scale}>
    <mesh>
      <boxGeometry args={[0.6, 0.45, 0.45]} />
      <M c={T.sand} r={0.8} />
    </mesh>
    <mesh position={[0, 0, 0.228]}>
      <planeGeometry args={[0.36, 0.2]} />
      <meshBasicMaterial color={T.wine} />
    </mesh>
  </group>
);
const Cloud3D: React.FC<{ position?: V3; scale?: number; glow?: number }> = ({ position = [0, 0, 0], scale = 1, glow = 0.15 }) => (
  <group position={position} scale={scale}>
    {[
      [0, 0, 0, 0.7],
      [-0.75, -0.15, 0, 0.5],
      [0.75, -0.12, 0, 0.55],
      [-0.35, 0.35, 0, 0.5],
      [0.35, 0.3, 0.05, 0.55],
    ].map(([x, y, z, r], i) => (
      <mesh key={i} position={[x, y, z]}>
        <sphereGeometry args={[r, 32, 32]} />
        <M c="#FFFFFF" r={0.9} e="#9FD8FF" ei={glow} />
      </mesh>
    ))}
  </group>
);
// Signpost at a fork in the road: main goes on, the new branch turns off.
const Signpost3D: React.FC<{ position?: V3 }> = ({ position = [0, 0, 0] }) => (
  <group position={position}>
    <mesh position={[0, 0.9, 0]}>
      <cylinderGeometry args={[0.05, 0.05, 1.8, 12]} />
      <M c="#6B4A32" />
    </mesh>
    <mesh position={[-0.35, 1.55, 0]} rotation={[0, 0, 0.12]}>
      <boxGeometry args={[0.9, 0.24, 0.04]} />
      <M c={T.beige} />
    </mesh>
    <mesh position={[0.4, 1.2, 0]} rotation={[0, 0, -0.18]}>
      <boxGeometry args={[1.0, 0.24, 0.04]} />
      <M c={T.rose} />
    </mesh>
  </group>
);
const Road: React.FC = () => (
  <group>
    <mesh position={[0, 0.01, -1]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[0.9, 8]} />
      <M c="#CDB28A" r={1} />
    </mesh>
    <mesh position={[1.6, 0.012, -1.6]} rotation={[-Math.PI / 2, 0, -0.8]}>
      <planeGeometry args={[0.8, 4.4]} />
      <M c="#E8A0B4" r={1} />
    </mesh>
  </group>
);

// Thin glowing line between two points (a person and the cloud).
const Beam: React.FC<{ from: V3; to: V3; opacity?: number }> = ({ from, to, opacity = 1 }) => {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const dir = b.clone().sub(a);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  return (
    <mesh position={mid.toArray() as V3} quaternion={q}>
      <cylinderGeometry args={[0.03, 0.03, dir.length(), 8]} />
      <meshBasicMaterial color={GOLD} transparent opacity={opacity} />
    </mesh>
  );
};

// ======================================================================
// 1 · The problem
// ======================================================================
const FotoNoche: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("noche.jpg")} pos="30% 50%" z0={1.08} z1={1.22} dx={-30} dur={75} dim={-0.45} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.5) 100%)" }} />
    <Credit text="Foto: @afgprogrammer / Unsplash" />
  </AbsoluteFill>
);
const Trabaja: React.FC = () => {
  const f = useCurrentFrame();
  const mins = 47 + Math.floor(f / 3);
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.4, 1.7, 3.6]} look={[0, 1.1, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen="#1E6F4A" />
        <Toy position={[0.75, 0, 0.35]} rotY={-0.5} {...DEV} anim="work" />
      </World>
      <Tag x={540} y={560} text={`2:${String(mins % 60).padStart(2, "0")} a. m.`} bg="#FFFFFF" color={INK} size={58} at={2} />
    </AbsoluteFill>
  );
};
const Errores: React.FC = () => {
  const f = useCurrentFrame();
  const S = 4.4;
  const bad = f >= v(4.6, S);
  const nErr = bad ? Math.min(37, Math.floor((f - v(4.6, S)) * 1.4)) : 0;
  const errs = bad ? [0, 1, 2, 4, 5, 6].slice(0, Math.min(6, Math.floor((f - v(4.6, S)) / 3) + 1)) : [];
  const lines = bad ? ["function saludar(nombre {", '  return "Hola, " + nombre', "}}", "", "function despedir(nombre) {", "  return Chao, + nombre;", "}"] : CODE;
  return (
    <AbsoluteFill style={{ background: bad ? "#2A0A0E" : "#10141B" }}>
      <Editor lines={lines} errors={errs} top={420} shake={bad && f - v(4.6, S) < 14 ? 10 : 0} />
      {bad ? (
        <div style={{ position: "absolute", left: 40, right: 40, top: 1150, height: 140, background: "#3B0D12", borderRadius: 14, border: `3px solid ${BAD}`, display: "flex", alignItems: "center", padding: "0 34px", gap: 20, fontFamily: mono, fontSize: 40, color: "#FFA198" }}>
          <span style={{ fontSize: 56 }}>✖</span> {nErr} errores · la app no arranca
        </div>
      ) : null}
      {bad ? <Kicker top={300} text="¡se dañó todo!" color={BAD} size={76} /> : null}
    </AbsoluteFill>
  );
};
const Sorpresa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.9, 1.5, 2.4]} look={[0.3, 1.2, 0]} ambient={0.9}>
        <Desk position={[-0.3, 0, -0.3]} screen={Math.floor(f / 4) % 2 ? "#EF4444" : "#7F1D1D"} />
        <Toy position={[0.75, 0, 0.35]} rotY={-0.4} {...DEV} mood="shock" anim="shake" />
        <Sparks origin={[-0.3, 1.3, -0.1]} start={2} count={16} color="#FF8A2A" seed="gs" />
      </World>
    </AbsoluteFill>
  );
};
// Rewind: the broken code goes back to the version that worked.
const Rebobinar: React.FC = () => {
  const f = useCurrentFrame();
  const back = f > 22;
  const lines = back ? CODE : ["function saludar(nombre {", '  return "Hola, " + nombre', "}}", "", "function despedir(nombre) {", "  return Chao, + nombre;", "}"];
  return (
    <AbsoluteFill style={{ background: back ? "#0E1A14" : "#2A0A0E" }}>
      <div style={{ position: "absolute", inset: 0, filter: !back && f > 6 ? `hue-rotate(${f * 12}deg)` : undefined }}>
        <Editor lines={lines} errors={back ? [] : [0, 1, 2, 5]} top={760} />
      </div>
      {!back && f > 6
        ? Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: 0, right: 0, top: ((i * 330 + f * 60) % 1920) - 40, height: 26, background: "rgba(255,255,255,0.18)" }} />
          ))
        : null}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1250, textAlign: "center", fontSize: 110, opacity: back ? 0 : 1, color: "#FFFFFF" }}>⏪</div>
      <Center top={410} style={{ ...big(88), opacity: pop(f, 0) }}>¿Y SI PUDIERAS</Center>
      <Center top={515} style={{ ...big(104, GOLD), opacity: pop(f, 6) }}>VOLVER ATRÁS?</Center>
      {back ? <Tag x={540} y={735} text="✓ versión que funcionaba" bg={OK} color="#FFFFFF" size={48} /> : null}
    </AbsoluteFill>
  );
};
const RegaloPromesa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.4 + f * 0.01, 4.4, 2.0)} look={[0, 0.8, 0]}>
        <GiftBox wiggle scale={1.1} />
        <Sparks origin={[0, 1.4, 0]} loop={16} count={12} color={GOLD} seed="gr" speed={0.04} />
      </World>
      <Tag x={540} y={600} text="Al final: 4 comandos" at={6} bg={T.wine} color="#FFFFFF" size={60} />
    </AbsoluteFill>
  );
};

// ======================================================================
// 2 · Git appears
// ======================================================================
const GitEntra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 1.6, 4.6]} look={[0, 1.65, 0]}>
        <Toy position={[0, 0, 0]} {...DEV} anim="jump" />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", gap: 30, alignItems: "center", opacity: pop(f, 4), scale: String(0.6 + 0.4 * pop(f, 4)) }}>
        <GitLogo size={190} />
        <div style={{ ...big(170) }}>Git</div>
      </div>
    </AbsoluteFill>
  );
};
const MaquinaTiempo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(0.5 - f * 0.006, 4.8, 2.0)} look={[0, 1.45, 0]}>
        <TimeMachine3D position={[-0.5, 0, 0]} spin={f * 0.15} />
        <Toy position={[0.75, 0, 0.3]} rotY={-0.6} {...DEV} anim="point" />
        <Sparks origin={[-0.5, 1.2, 0]} loop={14} count={10} color={GOLD} seed="mt" speed={0.03} />
      </World>
      <Center top={400} style={{ ...big(110), opacity: pop(f, 2) }}>GIT =</Center>
      <Center top={520} style={{ ...big(66, GOLD), whiteSpace: "nowrap", opacity: pop(f, 8) }}>CONTROL DE VERSIONES</Center>
    </AbsoluteFill>
  );
};
const Historial: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("gitkraken.jpg")} pos="48% 20%" z0={1.0} z1={1.12} dy={-160} dur={70} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 34%)" }} />
    <Kicker top={410} text="cada cambio, registrado" color="#FFFFFF" size={64} />
    <Credit text="Captura: GitKraken (repositorio de Electron)" />
  </AbsoluteFill>
);
const PIX = "'Courier New', monospace";
const Partida: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, 30], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#120B2E" }}>
      {Array.from({ length: 40 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: i * 48, height: 2, background: "rgba(255,255,255,0.04)" }} />
      ))}
      <div style={{ position: "absolute", left: 110, right: 110, top: 640, height: 420, border: "8px solid #FFFFFF", background: "#22165A", boxShadow: "0 0 0 8px #120B2E, 0 0 0 16px #8E7CF0" }}>
        <Center top={70} style={{ fontFamily: PIX, fontWeight: 900, fontSize: 60, color: "#FFFFFF", letterSpacing: 4 }}>{p < 1 ? "GUARDANDO…" : "PARTIDA GUARDADA"}</Center>
        <div style={{ position: "absolute", left: 80, right: 80, top: 210, height: 60, border: "6px solid #FFFFFF" }}>
          <div style={{ width: `${p * 100}%`, height: "100%", background: p < 1 ? GOLD : OK }} />
        </div>
        {p >= 1 ? <Center top={300} style={{ fontFamily: PIX, fontWeight: 900, fontSize: 72, color: OK }}>✓</Center> : null}
      </div>
      <Kicker top={420} text="como en un videojuego" color={GOLD} size={64} />
    </AbsoluteFill>
  );
};
const SLOTS = [
  { n: "PARTIDA 3", d: "hoy · 10:42", t: "con el error" },
  { n: "PARTIDA 2", d: "ayer · 18:05", t: "todo funcionaba" },
  { n: "PARTIDA 1", d: "lunes · 09:10", t: "el comienzo" },
];
const Cargar: React.FC = () => {
  const f = useCurrentFrame();
  const sel = f < 14 ? 0 : 1;
  return (
    <AbsoluteFill style={{ background: "#120B2E" }}>
      <Center top={420} style={{ fontFamily: PIX, fontWeight: 900, fontSize: 70, color: "#FFFFFF", letterSpacing: 6 }}>CARGAR PARTIDA</Center>
      {SLOTS.map((s, i) => (
        <div key={i} style={{ position: "absolute", left: 90, right: 90, top: 590 + i * 230, height: 190, border: `6px solid ${i === sel ? GOLD : "#5B4FA8"}`, background: i === sel ? "#2E2275" : "#1A1245", display: "flex", alignItems: "center", gap: 30, padding: "0 30px" }}>
          <div style={{ fontFamily: PIX, fontSize: 60, color: i === sel ? GOLD : "transparent" }}>▶</div>
          <div>
            <div style={{ fontFamily: PIX, fontWeight: 900, fontSize: 52, color: "#FFFFFF" }}>{s.n}</div>
            <div style={{ fontFamily: PIX, fontWeight: 700, fontSize: 34, color: i === 0 ? "#FF9A92" : "#BFB6F5" }}>
              {s.d} · {s.t}
            </div>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
// Timeline of saved versions: the newest is broken, the marker goes back to the one that worked.
const LineaTiempo: React.FC = () => {
  const f = useCurrentFrame();
  const xs = [170, 400, 630, 860];
  const at = interpolate(f, [12, 30], [3, 2], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const mx = interpolate(at, [2, 3], [xs[2], xs[3]]);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #2A1030 0%, ${T.bg2} 100%)` }}>
      <Kicker top={420} text="versiones anteriores" color="#FFFFFF" size={66} />
      <div style={{ position: "absolute", left: 170, width: 690, top: 896, height: 10, background: T.sand, borderRadius: 5 }} />
      {xs.map((x, i) => (
        <div key={i} style={{ position: "absolute", left: x, top: 900, translate: "-50% -50%", opacity: pop(f, i * 2) }}>
          <div style={{ width: 70, height: 70, borderRadius: 35, background: i === 3 ? BAD : T.beige, border: `8px solid ${INK}` }} />
          <div style={{ position: "absolute", top: 90, left: "50%", translate: "-50% 0", fontFamily: sans, fontWeight: 800, fontSize: 44, color: "#FFFFFF" }}>v{i + 1}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: mx, top: 760, translate: "-50% -50%", fontSize: 80, color: GOLD }}>▼</div>
      {f > 30 ? <Tag x={xs[2]} y={720} text="✓ esta sí funciona" bg={OK} color="#FFFFFF" size={44} /> : null}
    </AbsoluteFill>
  );
};
const Recuperado: React.FC = () => (
  <AbsoluteFill>
    <World env="menta" cam={[0.3, 1.7, 4.0]} look={[0, 1.15, 0]}>
      <Desk position={[-0.3, 0, -0.3]} screen="#22C55E" />
      <Toy position={[0.8, 0, 0.35]} rotY={-0.4} {...DEV} anim="jump" />
      <Confetti count={26} area={2} top={3.5} />
    </World>
    <Tag x={540} y={560} text="¡recuperado!" bg={OK} color="#FFFFFF" size={64} at={2} />
  </AbsoluteFill>
);

// ======================================================================
// 3 · How it works (real commands, real output)
// ======================================================================
const FotoPortatil: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("portatil.jpg")} pos="40% 50%" z0={1.05} z1={1.18} dx={40} dur={40} />
    <Credit text="Foto: @ricaros / Unsplash" />
  </AbsoluteFill>
);
const EditorCambio: React.FC = () => {
  const f = useCurrentFrame();
  const add = "  // nuevo saludo";
  const n = Math.max(0, Math.min(add.length, Math.floor((f - 4) / 1.1)));
  const lines = [CODE[0], add.slice(0, n) || " ", CODE[1], CODE[2]];
  return (
    <AbsoluteFill style={{ background: "#10141B" }}>
      <Kicker top={300} text="modificas tu código" color={GOLD} size={64} />
      <Editor lines={lines} changed={1} top={440} />
    </AbsoluteFill>
  );
};
const TermAdd: React.FC = () => (
  <Terminal
    label="git add = preparar"
    lines={[
      { cmd: "git add .", at: 2 },
      { cmd: "git status --short", at: 14, out: ["A  README.md", "A  app.js"], outColor: "#7EE787" },
    ]}
  />
);
const Preparar3D: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 26], [-1.2, 0.2], clamp);
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0, 1.6, 4.4]} look={[0, 0.9, 0]}>
        <Toy position={[x, 0, 0.2]} rotY={Math.PI / 2} {...DEV} anim="carry" />
        <Crate3D position={[x + 0.45, 0.95, 0.3]} scale={0.8} />
        <mesh position={[1.1, 0.05, 0]}>
          <cylinderGeometry args={[0.7, 0.7, 0.1, 40]} />
          <M c={T.wine} />
        </mesh>
      </World>
      <Tag x={760} y={760} text="listo para guardar" bg="#FFFFFF" color={INK} size={46} at={6} />
    </AbsoluteFill>
  );
};
const TermCommit: React.FC = () => (
  <Terminal
    label="git commit = guardar"
    lines={[
      { cmd: 'git commit -m "Primera versión"', at: 3, out: ["[master (root-commit) fd83d97] Primera versión", " 2 files changed, 4 insertions(+)", " create mode 100644 README.md", " create mode 100644 app.js"] },
    ]}
  />
);
const PuntoGuardado: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(80% 60% at 50% 50%, #3A1626 0%, ${T.bg} 100%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 896, height: 10, background: T.sand }} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", scale: String(pop(f, 4)), width: 150, height: 150, borderRadius: 75, background: GOLD, border: `12px solid ${INK}`, boxShadow: `0 0 60px ${GOLD}` }} />
      <Center top={1020} style={{ fontFamily: mono, fontWeight: 700, fontSize: 46, color: "#FFFFFF", opacity: pop(f, 8) }}>fd83d97 · Primera versión</Center>
      <Kicker top={560} text="1 commit = 1 punto guardado" color="#FFFFFF" size={60} at={2} />
    </AbsoluteFill>
  );
};
const Bifurcacion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={orbit(0.12 + f * 0.003, 6.4, 2.6)} look={[0.1, 1.1, -0.8]}>
        <Road />
        <Signpost3D position={[-0.7, 0, -0.4]} />
        <Label3D text="master" position={[-1.05, 1.58, -0.38]} scale={0.3} bg={T.beige} color={INK} />
        <Label3D text="nueva-funcion" position={[0.4, 1.23, -0.38]} scale={0.3} bg={T.rose} color="#FFFFFF" />
        <Toy position={[0, 0, interpolate(f, [0, 60], [1.6, 0.6], clamp)]} rotY={Math.PI} {...DEV} anim="walk" />
      </World>
      <Kicker top={420} text="¿otra función? una rama" color={INK} size={62} />
    </AbsoluteFill>
  );
};
const TermBranch: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Terminal
      label="git branch = crear una rama"
      lines={[
        { cmd: "git branch nueva-funcion", at: 2 },
        { cmd: "git switch nueva-funcion", at: 18, out: ["Switched to branch 'nueva-funcion'"] },
        ...(f > 40 ? [{ cmd: "", at: 41, branch: "nueva-funcion" }] : []),
      ]}
    />
  );
};
// Branch diagram: master stays as it was, the new branch grows on its own.
const Ramas: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [4, 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #1F0A10 0%, #3A111C 100%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={540 - 260} y1={1360} x2={540 - 260} y2={560} stroke={T.beige} strokeWidth={16} strokeLinecap="round" />
        <path d={`M ${280} 1120 C ${280} 980, ${760} 1000, ${760} ${880}`} stroke={T.rose} strokeWidth={16} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - g)} strokeLinecap="round" />
        <line x1={760} y1={880} x2={760} y2={880 - 300 * Math.max(0, g - 0.6) / 0.4} stroke={T.rose} strokeWidth={16} strokeLinecap="round" />
        {[1300, 1120, 900, 680].map((y, i) => (
          <circle key={i} cx={280} cy={y} r={34} fill={T.beige} stroke={INK} strokeWidth={8} />
        ))}
        {g > 0.7 ? <circle cx={760} cy={880} r={34} fill={T.rose} stroke={INK} strokeWidth={8} /> : null}
        {g > 0.95 ? <circle cx={760} cy={620} r={34} fill={T.rose} stroke={INK} strokeWidth={8} /> : null}
      </svg>
      <div style={{ position: "absolute", left: 120, top: 470, fontFamily: mono, fontWeight: 800, fontSize: 44, color: T.beige }}>master</div>
      <div style={{ position: "absolute", left: 600, top: 470, fontFamily: mono, fontWeight: 800, fontSize: 44, color: T.rose, opacity: g }}>nueva-funcion</div>
      <Tag x={280} y={1250} text="intacta ✓" bg={OK} color="#FFFFFF" size={44} at={34} />
    </AbsoluteFill>
  );
};

// ======================================================================
// Follow
// ======================================================================
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > v(1.6);
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0, 1.5, 4.6]} look={[0, 1.3, 0]}>
        <Toy position={[0, 0, 0]} {...DEV} anim={on ? "jump" : "point"} />
        <Cloud3D position={[1.6, 3.0 - Math.min(1, f / 60) * 0.5, -1.5]} scale={0.7} />
      </World>
      <div style={{ position: "absolute", left: 540, top: 520, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 22, background: on ? T.wine : "#FFFFFF", padding: "22px 50px", borderRadius: 24, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", scale: f > v(1.4) && f < v(1.6) ? "0.92" : "1" }}>
        <TanoMark size={90} />
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 70, color: on ? "#FFFFFF" : INK, whiteSpace: "nowrap" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
    </AbsoluteFill>
  );
};

// ======================================================================
// 4 · GitHub
// ======================================================================
const Solo: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={[0, 1.5, 4.6]} look={[0, 1.0, 0]}>
      <Toy position={[0, 0, 0]} {...DEV} anim="shrug" />
      <Crate3D position={[0.75, 0.23, 0.3]} />
      <Toy position={[-2.6, 0, -3]} {...DEV2} anim="wave" scale={0.8} />
      <Toy position={[2.7, 0, -3.2]} {...DEV3} anim="idle" scale={0.8} />
    </World>
    <Tag x={540} y={560} text="¿y cómo lo comparto?" bg="#FFFFFF" color={INK} size={56} at={4} />
  </AbsoluteFill>
);
const ALaNube: React.FC = () => {
  const f = useCurrentFrame();
  const up = interpolate(f, [6, 40], [0.23, 2.6], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0, 1.8, 5.6]} look={[0, 1.8, 0]}>
        <Toy position={[-0.6, 0, 0.3]} {...DEV} anim="point" />
        <Crate3D position={[0.3, up, 0.3]} />
        <Cloud3D position={[0.3, 3.4, -0.5]} scale={1.3} glow={0.15 + Math.max(0, up - 2.2)} />
      </World>
    </AbsoluteFill>
  );
};
const GitHubLogo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(90% 60% at 50% 40%, #1F2937 0%, #0D1117 75%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", alignItems: "center", gap: 34, opacity: pop(f, 2), scale: String(0.6 + 0.4 * pop(f, 2)) }}>
        <HubMark size={190} white />
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 150, color: "#FFFFFF" }}>GitHub</div>
      </div>
      <Center top={830} style={{ ...big(64, GOLD), opacity: pop(f, 14) }}>= COLABORACIÓN Y</Center>
      <Center top={910} style={{ ...big(64, GOLD), opacity: pop(f, 18) }}>REPOSITORIOS EN LÍNEA</Center>
    </AbsoluteFill>
  );
};
// Recreation of a repository page (invented name), in GitHub's dark theme.
const RepoPage: React.FC<{ scroll?: number; label?: string }> = ({ scroll = 0, label }) => {
  const f = useCurrentFrame();
  const y = -scroll * interpolate(f, [0, 30], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const row = (icon: string, name: string, msg: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 26px", borderTop: "1px solid #30363D", fontFamily: sans, fontSize: 32 }}>
      <span style={{ color: "#8B949E" }}>{icon}</span>
      <span style={{ color: "#E6EDF3", width: 260 }}>{name}</span>
      <span style={{ color: "#8B949E" }}>{msg}</span>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "#0D1117", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400 + y }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "0 50px" }}>
          <HubMark size={64} white />
          <div style={{ fontFamily: sans, fontSize: 44, color: "#58A6FF" }}>tanosoft</div>
          <div style={{ fontFamily: sans, fontSize: 44, color: "#8B949E" }}>/</div>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 44, color: "#58A6FF" }}>mi-app</div>
          <div style={{ fontFamily: sans, fontSize: 26, color: "#8B949E", border: "1px solid #30363D", borderRadius: 20, padding: "4px 14px" }}>Public</div>
        </div>
        <div style={{ display: "flex", gap: 40, padding: "30px 50px 0", fontFamily: sans, fontSize: 32, color: "#E6EDF3", borderBottom: "1px solid #30363D" }}>
          {["Code", "Issues", "Pull requests", "Actions"].map((t, i) => (
            <div key={t} style={{ paddingBottom: 18, borderBottom: i === 0 ? "4px solid #F78166" : "4px solid transparent" }}>{t}</div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 20, padding: "34px 50px", fontFamily: sans, fontSize: 30, color: "#E6EDF3" }}>
          <div style={{ border: "1px solid #30363D", borderRadius: 10, padding: "10px 20px", background: "#21262D" }}>⑂ master ▾</div>
          <div style={{ color: "#8B949E", padding: "10px 0" }}>2 branches</div>
        </div>
        <div style={{ margin: "0 50px", border: "1px solid #30363D", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "22px 26px", background: "#161B22", fontFamily: sans, fontSize: 30, color: "#E6EDF3" }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: T.rose }} />
            <b>Ana Dev</b> <span style={{ color: "#8B949E" }}>Primera versión</span> <span style={{ marginLeft: "auto", fontFamily: mono, color: "#8B949E" }}>fd83d97</span>
          </div>
          {row("📄", "README.md", "Primera versión")}
          {row("📄", "app.js", "Primera versión")}
        </div>
        <div style={{ margin: "40px 50px", border: "1px solid #30363D", borderRadius: 12, padding: "30px", fontFamily: sans, color: "#E6EDF3" }}>
          <div style={{ fontSize: 30, color: "#8B949E" }}>README.md</div>
          <div style={{ fontSize: 60, fontWeight: 700, marginTop: 14 }}>Mi app</div>
        </div>
      </div>
      {label ? <Kicker top={1260} text={label} color="#FFFFFF" size={54} /> : null}
      <div style={{ position: "absolute", right: 40, bottom: 34, fontFamily: sans, fontWeight: 600, fontSize: 24, color: "rgba(255,255,255,0.6)" }}>recreación</div>
    </AbsoluteFill>
  );
};
const Repo1: React.FC = () => <RepoPage label="tu repositorio, en línea" />;
const Repo2: React.FC = () => <RepoPage scroll={120} label="el historial viaja con él" />;
const Equipo: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("equipo.jpg")} pos="50% 50%" z0={1.05} z1={1.2} dur={60} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 30%)" }} />
    <Kicker top={410} text="colaborar en equipo" color="#FFFFFF" size={66} />
  </AbsoluteFill>
);
const Revision: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0D1117" }}>
      <div style={{ position: "absolute", left: 50, right: 50, top: 420, border: "1px solid #30363D", borderRadius: 14, overflow: "hidden", fontFamily: mono, fontSize: 32 }}>
        <div style={{ background: "#161B22", padding: "20px 26px", fontFamily: sans, fontSize: 32, color: "#E6EDF3" }}>
          Pull request · <span style={{ color: T.rose }}>nueva-funcion</span> → master
        </div>
        <div style={{ padding: "10px 0" }}>
          <div style={{ background: "rgba(248,81,73,0.15)", color: "#FFA198", padding: "6px 26px" }}>-  return "Hola, " + nombre;</div>
          <div style={{ background: "rgba(63,185,80,0.15)", color: "#7EE787", padding: "6px 26px" }}>+  return "¡Hola, " + nombre + "!";</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", rotate: "-8deg", scale: String(interpolate(f, [6, 12], [2.2, 1], clamp)), opacity: f > 6 ? 1 : 0, border: `10px solid ${OK}`, color: OK, borderRadius: 18, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 90 }}>
        APROBADO ✓
      </div>
      <Kicker top={1180} text="revisar cambios" color="#FFFFFF" size={60} />
    </AbsoluteFill>
  );
};
const Conectados: React.FC = () => {
  const f = useCurrentFrame();
  const spots: V3[] = [
    [-1.8, 0, 0.8],
    [1.8, 0, 0.8],
    [0, 0, 1.9],
  ];
  const people = [DEV2, DEV3, DEV4];
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.2 + f * 0.006, 6.5, 3.6)} look={[0, 1.4, 0]} ambient={0.95}>
        <Cloud3D position={[0, 3.1, -0.4]} scale={1.1} glow={0.4} />
        {spots.map((p, i) => (
          <group key={i}>
            <Toy position={p} rotY={Math.atan2(-p[0], -p[2])} {...people[i]} anim="work" phase={i * 7} />
            <Beam from={[p[0], 1.35, p[2]]} to={[0, 2.8, -0.4]} opacity={0.5 + 0.5 * Math.abs(Math.sin(f / 6 + i))} />
          </group>
        ))}
      </World>
      <Kicker top={1250} text="organizar el desarrollo" color="#FFFFFF" size={60} />
    </AbsoluteFill>
  );
};

// ======================================================================
// 5 · The difference (split screen)
// ======================================================================
const Ojo: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f < 12 ? Math.sin(f * 3) * 12 : 0;
  return (
    <AbsoluteFill>
      <Sky env="rosa" />
      <Center top={760} style={{ ...big(260, "#FFFFFF"), translate: `${shake}px 0`, scale: String(interpolate(f, [0, 6], [2, 1], clamp)) }}>¡OJO!</Center>
    </AbsoluteFill>
  );
};
const Split: React.FC<{ side: "git" | "hub" }> = ({ side }) => {
  const f = useCurrentFrame();
  const left = side === "git";
  const panel = (on: boolean): React.CSSProperties => ({ position: "absolute", top: 380, height: 1000, width: 470, borderRadius: 26, opacity: on ? 1 : 0.35, scale: on ? "1.03" : "0.97", transition: "none", overflow: "hidden" });
  return (
    <AbsoluteFill style={{ background: "#14141A" }}>
      {/* Git: versions on your own computer */}
      <div style={{ ...panel(left), left: 40, background: "linear-gradient(180deg, #3A111C 0%, #1F0A10 100%)", border: `4px solid ${left ? GOLD : "#3A3A44"}` }}>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 50 }}>
          <GitLogo size={130} />
        </div>
        <Center top={210} style={{ ...big(80) }}>Git</Center>
        <div style={{ position: "absolute", left: 85, top: 360, width: 300, height: 190, background: "#0D1117", border: "10px solid #9AA3AB", borderRadius: 12 }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 40 + i * 85, top: 70, width: 44, height: 44, borderRadius: 22, background: i < 1 + Math.floor(f / 18) % 3 ? T.beige : "#30363D", border: `5px solid ${INK}` }} />
          ))}
        </div>
        <div style={{ position: "absolute", left: 55, top: 550, width: 360, height: 22, background: "#9AA3AB", borderRadius: 6 }} />
        <Center top={640} style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>controla las</Center>
        <Center top={690} style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: GOLD }}>versiones</Center>
        <Center top={800} style={{ fontFamily: sans, fontWeight: 600, fontSize: 32, color: "#CDB28A" }}>en tu computador</Center>
      </div>
      {/* GitHub: the repository online, people working together */}
      <div style={{ ...panel(!left), right: 40, background: "linear-gradient(180deg, #1F2937 0%, #0D1117 100%)", border: `4px solid ${!left ? GOLD : "#3A3A44"}` }}>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 50 }}>
          <HubMark size={130} white />
        </div>
        <Center top={210} style={{ ...big(80) }}>GitHub</Center>
        <div style={{ position: "absolute", left: 95, top: 380, width: 280, height: 130, borderRadius: 70, background: "#FFFFFF", boxShadow: "0 0 40px rgba(160,216,255,0.6)" }} />
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ position: "absolute", left: 70 + i * 120, top: 560, width: 84, height: 84, borderRadius: 42, background: [T.rose, "#2B6CB0", "#E07A3A"][i], border: "6px solid #FFFFFF", translate: `0 ${Math.sin(f / 7 + i) * 8}px` }} />
        ))}
        <Center top={700} style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>aloja proyectos</Center>
        <Center top={750} style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: GOLD }}>y colabora</Center>
        <Center top={860} style={{ fontFamily: sans, fontWeight: 600, fontSize: 32, color: "#9FB8D0" }}>en internet</Center>
      </div>
    </AbsoluteFill>
  );
};
const SplitGit: React.FC = () => <Split side="git" />;
const SplitHub: React.FC = () => <Split side="hub" />;
// GitHub uses Git: the same commits travel up with git push.
const UsaGit: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0D1117 0%, #1F0A10 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", justifyContent: "center", alignItems: "center", gap: 24 }}>
        <HubMark size={110} white />
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 76, color: "#FFFFFF" }}>usa</div>
        <GitLogo size={110} />
      </div>
      <div style={{ position: "absolute", left: 140, right: 140, top: 580, height: 220, borderRadius: 110, background: "#FFFFFF", opacity: 0.95, boxShadow: "0 0 60px rgba(160,216,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
        <HubMark size={110} />
        <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 40, color: "#0D1117" }}>tanosoft/mi-app</div>
      </div>
      <div style={{ position: "absolute", left: 340, top: 1120, width: 400, height: 240, background: "#0D1117", border: "12px solid #9AA3AB", borderRadius: 14 }} />
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 18) % 54) / 54;
        return <div key={i} style={{ position: "absolute", left: 540, top: interpolate(t, [0, 1], [1200, 700]), translate: "-50% -50%", width: 54, height: 54, borderRadius: 27, background: T.beige, border: `7px solid ${INK}`, opacity: Math.sin(t * Math.PI) }} />;
      })}
      <div style={{ position: "absolute", left: 600, top: 920, fontFamily: mono, fontWeight: 800, fontSize: 44, color: GOLD }}>git push</div>
    </AbsoluteFill>
  );
};
const Distinto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: T.beige }}>
      <Center top={620} style={{ ...big(200, T.wine), opacity: pop(f, 0) }}>GIT</Center>
      <Center top={830} style={{ ...big(200, BAD), scale: String(interpolate(f, [3, 9], [2.4, 1], clamp)), opacity: f > 3 ? 1 : 0 }}>≠</Center>
      <Center top={1040} style={{ ...big(170, INK), opacity: pop(f, 6) }}>GITHUB</Center>
    </AbsoluteFill>
  );
};

// ======================================================================
// 6 · Gift: the 4 commands (shown 3 s+ still for the screenshot)
// ======================================================================
const CMDS = [
  { c: "git init", d: "inicializar un repositorio" },
  { c: "git add", d: "preparar cambios" },
  { c: "git commit", d: "guardar una versión" },
  { c: "git push", d: "enviar cambios al repositorio remoto" },
];
const Comandos: React.FC = () => {
  const f = useCurrentFrame();
  const S = 1.4;
  const note = v(5.7, S);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${T.bg2} 0%, ${T.bg} 100%)` }}>
      <div style={{ position: "absolute", left: 50, right: 50, top: 300, height: 1090, background: T.beige, borderRadius: 28, boxShadow: "0 40px 90px rgba(0,0,0,0.5)", border: `6px solid ${GOLD}` }}>
        <Center top={40} style={{ ...big(78, T.wine) }}>4 comandos de Git</Center>
        {CMDS.map((m, i) => (
          <div key={i} style={{ position: "absolute", left: 50, right: 50, top: 170 + i * 150, display: "flex", alignItems: "center", gap: 24, opacity: pop(f, 4 + i * 8), translate: `${(1 - pop(f, 4 + i * 8)) * -60}px 0` }}>
            <div style={{ fontFamily: mono, fontWeight: 800, fontSize: 46, color: "#FFFFFF", background: T.wine, borderRadius: 12, padding: "10px 20px", whiteSpace: "nowrap" }}>{m.c}</div>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: INK, lineHeight: 1.15 }}>→ {m.d}</div>
          </div>
        ))}
        <div style={{ position: "absolute", left: 40, right: 40, top: 790, background: "#0D1117", borderRadius: 16, padding: "22px 26px", fontFamily: mono, fontSize: 30, lineHeight: 1.5, opacity: pop(f, note), translate: `0 ${(1 - pop(f, note)) * 40}px` }}>
          <div style={{ color: "#E6EDF3" }}>
            <span style={{ color: "#8B949E" }}>$</span> git push
          </div>
          <div style={{ color: "#FFA198" }}>fatal: No configured push destination.</div>
          <div style={{ color: "#7EE787", marginTop: 8 }}>
            <span style={{ color: "#8B949E" }}>$</span> git remote add origin &lt;url&gt;
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 226, textAlign: "center", fontFamily: sans, fontWeight: 800, fontSize: 40, color: GOLD, ...outline(6), opacity: pop(f, note + 10) }}>push necesita un repositorio remoto</div>
    </AbsoluteFill>
  );
};

// ======================================================================
// 7 · Sale and closing
// ======================================================================
const Presenta: React.FC = () => (
  <AbsoluteFill>
    <World env="arena" cam={[0.2, 1.6, 4.0]} look={[0, 1.15, 0]}>
      <Desk position={[-0.4, 0, -0.3]} screen="#2B6CB0" />
      <Toy position={[0.75, 0, 0.35]} rotY={-0.6} {...DEV} anim="point" />
    </World>
    <Tag x={540} y={560} text="¿tu negocio lo necesita?" bg="#FFFFFF" color={INK} size={54} at={4} />
  </AbsoluteFill>
);
const APPS = [
  { t: "Sistema", d: "inventario y ventas", c: "#2B6CB0" },
  { t: "Plataforma", d: "reservas en línea", c: T.wine },
  { t: "Aplicación", d: "pedidos desde el celular", c: "#E07A3A" },
];
const Apps: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F5EFE4" }}>
      {APPS.map((a, i) => {
        const p = pop(f, 2 + i * 16);
        return (
          <div key={i} style={{ position: "absolute", left: 90, right: 90, top: 400 + i * 310, height: 270, background: "#FFFFFF", borderRadius: 24, boxShadow: "0 20px 50px rgba(0,0,0,0.15)", opacity: p, translate: `${(1 - p) * (i % 2 ? 300 : -300)}px 0`, display: "flex", overflow: "hidden" }}>
            <div style={{ width: 26, background: a.c }} />
            <div style={{ padding: "44px 40px" }}>
              <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 74, color: INK }}>{a.t}</div>
              <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 40, color: "#5A4A44", marginTop: 10 }}>{a.d}</div>
            </div>
            <div style={{ marginLeft: "auto", marginRight: 40, alignSelf: "center", display: "flex", gap: 10 }}>
              {[0, 1, 2].map((k) => (
                <div key={k} style={{ width: 26, height: 60 + ((k * 37 + i * 19) % 70), background: a.c, opacity: 0.35 + k * 0.25, borderRadius: 6, alignSelf: "flex-end" }} />
              ))}
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", right: 40, bottom: 34, fontFamily: sans, fontWeight: 600, fontSize: 24, color: "#8A7A70" }}>ejemplos</div>
    </AbsoluteFill>
  );
};
const Marca: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={[0.3, 1.7, 4.2]} look={[0, 1.15, 0]}>
        <Desk position={[-0.3, 0, -0.3]} screen="#22C55E" />
        <Toy position={[0.8, 0, 0.35]} rotY={-0.4} {...DEV} anim="jump" />
        <Confetti count={24} area={2} top={3.5} />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 400, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: pop(f, 2) }}>
        <TanoMark size={110} />
        <div style={{ ...big(100) }}>TanoSoft</div>
      </div>
      <Center top={550} style={{ ...big(76, GOLD), opacity: pop(f, 8) }}>Software a tu medida</Center>
    </AbsoluteFill>
  );
};
const PrimerMensaje: React.FC = () => {
  const f = useCurrentFrame();
  const sent = "LOGIN".slice(0, Math.max(0, Math.min(5, Math.floor((f - 40) / 6))));
  const got = "LO".slice(0, Math.max(0, Math.min(2, Math.floor((f - 50) / 8))));
  const crash = f > 74;
  const on = f > 14;
  const screen = (label: string, text: string, color: string, left: number) => (
    <div style={{ position: "absolute", left, top: 900, width: 420 }}>
      <div style={{ height: 240, background: "#1B1F2A", border: "10px solid #9AA3AB", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontWeight: 700, fontSize: 96, color, letterSpacing: 8 }}>{text}</div>
      <div style={{ textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", marginTop: 14 }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <div style={{ position: "absolute", left: 540, top: 470, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 18, background: on ? T.wine : "#FFFFFF", padding: "16px 40px", borderRadius: 20, scale: f > 10 && f < 14 ? "0.92" : "1" }}>
        <TanoMark size={64} />
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 52, color: on ? "#FFFFFF" : INK, whiteSpace: "nowrap" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
      <Center top={590} style={{ fontFamily: sans, fontWeight: 700, fontSize: 48, color: "#FFFFFF", ...outline(6), opacity: pop(f, 18) }}>En el próximo video</Center>
      <Center top={670} style={{ ...big(84, GOLD), opacity: pop(f, 24) }}>el primer mensaje de internet</Center>
      {screen("envía", sent, "#22C55E", 50)}
      {screen("recibe", got, crash ? "#EF4444" : "#22C55E", 610)}
      <div style={{ position: "absolute", left: 470, top: 1015, width: 140, height: 10, background: crash ? "#EF4444" : "#9AA3AB" }} />
      {crash ? <div style={{ position: "absolute", left: 540, top: 1020, translate: "-50% -50%", ...big(120, "#EF4444") }}>✕</div> : null}
    </AbsoluteFill>
  );
};
const Cierre: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" cam={[0, 1.5, 6.0]} look={[0, 1.7, 0]}>
        <Toy position={[-0.9, 0, 0]} {...DEV} anim="wave" />
        <Toy position={[0.9, 0, 0]} {...DEV2} anim="jump" phase={4} />
        <Confetti count={30} area={2.4} top={4} />
      </World>
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: pop(f, 2) }}>
        <TanoMark size={170} />
      </div>
      <Center top={590} style={{ ...big(120), opacity: pop(f, 6) }}>TANOSOFT</Center>
      <Center top={730} style={{ ...big(54, T.beige), opacity: pop(f, 12) }}>TECNOLOGÍA Y PROGRAMACIÓN</Center>
      <Center top={810} style={{ ...big(70, GOLD), opacity: pop(f, 18) }}>SOFTWARE A TU MEDIDA</Center>
    </AbsoluteFill>
  );
};

// ======================================================================
const LAST = Math.ceil((16.16 / 1.2) * 30) + 6 + 90;
export const TanoGitDos = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-git",
  rate: 1.2,
  listOf: 1,
  giftStep: 6,
  music: "music/circuit.mp3",
  steps: [
    { name: "El problema", shots: [{ C: FotoNoche, w: 2.4 }, { C: Trabaja, w: 2.0, t: "cut" }, { C: Errores, w: 2.2, t: "flash" }, { C: Sorpresa, w: 1.4, t: "cut" }, { C: Rebobinar, w: 2.5, t: "whip" }, { C: RegaloPromesa, w: 3.26, t: "cut" }] },
    { name: "Aparece Git", shots: [{ C: GitEntra, w: 1.5, t: "zoom" }, { C: MaquinaTiempo, w: 2.2, t: "cut" }, { C: Historial, w: 2.3, t: "cut" }, { C: Partida, w: 1.8, t: "flash" }, { C: Cargar, w: 1.5, t: "cut" }, { C: LineaTiempo, w: 1.9, t: "cut" }, { C: Recuperado, w: 2.32, t: "zoom" }] },
    { name: "Cómo funciona", shots: [{ C: FotoPortatil, w: 1.2, t: "wipe" }, { C: EditorCambio, w: 1.4, t: "cut" }, { C: TermAdd, w: 1.9, t: "cut" }, { C: Preparar3D, w: 1.1, t: "cut" }, { C: TermCommit, w: 2.1, t: "cut" }, { C: PuntoGuardado, w: 1.3, t: "flash" }, { C: Bifurcacion, w: 2.4, t: "whip" }, { C: TermBranch, w: 2.1, t: "cut" }, { C: Ramas, w: 1.94, t: "cut" }] },
    { name: "Seguir", shots: [{ C: Seguir, t: "flip" }] },
    { name: "GitHub", shots: [{ C: Solo, w: 2.0, t: "iris" }, { C: ALaNube, w: 1.8, t: "cut" }, { C: GitHubLogo, w: 2.3, t: "flash" }, { C: Repo1, w: 1.8, t: "cut" }, { C: Repo2, w: 1.5, t: "cut" }, { C: Equipo, w: 1.9, t: "zoom" }, { C: Revision, w: 1.3, t: "cut" }, { C: Conectados, w: 2.2, t: "cut" }] },
    { name: "La diferencia", shots: [{ C: Ojo, w: 1.2, t: "cube" }, { C: SplitGit, w: 3.2, t: "cut" }, { C: SplitHub, w: 3.2, t: "cut" }, { C: UsaGit, w: 3.3, t: "whip" }, { C: Distinto, w: 1.42, t: "flash" }] },
    { name: "Regalo", hold: 90, shots: [{ C: GiftOpen, w: 1.4, t: "push" }, { C: Comandos, w: 12.84, t: "zoom" }] },
    {
      name: "Venta y cierre",
      shots: [
        { C: Presenta, w: 2 + 2.6 * 25, t: "clock" },
        { C: Apps, w: 80, t: "cut" },
        { C: Marca, w: 88, t: "slide" },
        { C: PrimerMensaje, w: 157, t: "cut" },
        { C: Cierre, w: LAST - (2 + 2.6 * 25 + 80 + 88 + 157), t: "iris" },
      ],
    },
  ],
});

// ---------- Thumbnail (also frame 0): real photo of a programmer at night ----------
export const MiniGitDos: React.FC = () => (
  <AbsoluteFill>
    <Img src={pic("noche.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% 50%", scale: "1.08", filter: "brightness(1.45) contrast(1.05)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,6,10,0.8) 0%, rgba(20,6,10,0) 30%, rgba(20,6,10,0.15) 46%, rgba(20,6,10,0.9) 72%, rgba(20,6,10,0.95) 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 800, display: "flex", justifyContent: "center", gap: 40, alignItems: "center" }}>
      <GitLogo size={130} />
      <HubMark size={130} white />
    </div>
    <Center top={960} style={{ ...big(170) }}>¿GIT O</Center>
    <Center top={1140} style={{ ...big(170, GOLD) }}>GITHUB?</Center>
    <Center top={1340} style={{ ...big(70, "#FFFFFF") }}>no son lo mismo</Center>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1560, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={86} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: "#FFFFFF", ...outline(7) }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: GOLD, ...outline(6) }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);

