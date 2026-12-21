// EdayCopy Digital · "¿Sabías que…?" El cohete (2026-12-21). Absurd-comedy format asked by the user:
// "when X happens you should do Y… and NOT Z", where Z is ridiculous but its figures are true (NASA).
// It is a perfect loop: the last sentence ("lo recomendable es mandarla…") is finished by the first
// one ("¡Directo a la Luna…!"), so there is no end hold and the contact stays on screen during the close.
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans } from "../fonts";
import voice from "../voiceover-eday-cohete.json";
import { heavy } from "../estilos/tipo";
import { Smoke, Sparks, Stage, Toy, V3 } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Center, Copier3D, INK, Letters, M, OFFICE, outline, OWNER, pop, TECH } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const RATE = 1.2;
const YEL = "#FFD400";
const CY = "#00AEEF";
const MG = "#EC008C";
const RED = "#E3262B";
const BOSS = { shirt: "#2E3440", hair: "#8A8A8A", skin: "#E7B58C", tie: "#E3262B" } as const;
const lab = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.1 });
const hv = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: heavy, fontSize: size, color, lineHeight: 0.95, textTransform: "uppercase", ...outline(Math.round(size / 13)) });
const ease = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) });
const miles = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ".");

// ---------- Timing from the voice ----------
type VW = { w: string; start: number; end: number };
const WORDS = voice.words as VW[][];
const bare = (w: string) => w.replace(/[¿?¡!.,:;…]/g, "").toLowerCase();
const shotsOf = (i: number, list: [React.FC, string?, SerieShot["t"]?][]): SerieShot[] => {
  const ws = WORDS[i];
  const total = voice.seconds[i] as number;
  const times = [0];
  let j = 1;
  for (const [, m] of list.slice(1)) {
    while (j < ws.length && bare(ws[j].w) !== m) j++;
    if (!ws[j]) throw new Error(`Escena ${i + 1}: no encuentro «${m}»`);
    times.push(ws[j].start);
    j++;
  }
  // The template stretches the last step by 90 frames; give them to its last shot (they are trimmed).
  times.push(total + (i === WORDS.length - 1 ? (90 / 30) * RATE : 0));
  return list.map(([C, , t], k) => ({ C, w: times[k + 1] - times[k], t: t ?? "cut" }));
};
// Frame of a word, counted from the word that opens the shot (`from`).
const at = (i: number, word: string, from?: string, nth = 0) => {
  const ws = WORDS[i];
  const t0 = from ? ws.find((x, k) => k > 0 && bare(x.w) === from)?.start ?? 0 : 0;
  const hits = ws.filter((x) => x.start >= t0 && bare(x.w) === word);
  if (!hits.length) throw new Error(`Escena ${i + 1}: no encuentro «${word}»`);
  return Math.max(0, Math.round(((hits[Math.min(nth, hits.length - 1)].start - t0) / RATE) * 30));
};

// ---------- 3D props ----------
const B: React.FC<{ p: V3; s: V3; c: string; r?: V3 }> = ({ p, s, c, r = [0, 0, 0] }) => (
  <mesh position={p} rotation={r}>
    <boxGeometry args={s} />
    <M c={c} r={0.75} />
  </mesh>
);
const Cyl: React.FC<{ y: number; h: number; a: number; b: number; c: string }> = ({ y, h, a, b, c }) => (
  <mesh position={[0, y, 0]}>
    <cylinderGeometry args={[a, b, h, 36]} />
    <M c={c} r={0.4} />
  </mesh>
);
const Flame: React.FC<{ power: number }> = ({ power }) => {
  const f = useCurrentFrame();
  if (power <= 0) return null;
  const L = power * (2.2 + 0.35 * Math.sin(f * 2.1) + 0.2 * Math.sin(f * 3.7));
  return (
    <group>
      {[
        { c: "#FF5A1F", r: 0.62, l: 1, o: 0.85 },
        { c: "#FFB020", r: 0.44, l: 0.75, o: 0.95 },
        { c: "#FFF6C8", r: 0.25, l: 0.5, o: 1 },
      ].map((x) => (
        <mesh key={x.c} position={[0, (-L * x.l) / 2, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[x.r, L * x.l, 24]} />
          <meshBasicMaterial color={x.c} transparent opacity={x.o} />
        </mesh>
      ))}
    </group>
  );
};
// Toy Saturn V: 8 units tall, base at y = 0, the copier tied on its nose.
const H = 8;
const Rocket: React.FC<{ position?: V3; rotation?: V3; scale?: number; power?: number; copier?: boolean }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, power = 0, copier = true }) => (
  <group position={position} rotation={rotation} scale={scale}>
    <Flame power={power} />
    {[0, 1, 2, 3].map((k) => (
      <group key={k} rotation={[0, (k * Math.PI) / 2 + 0.6, 0]}>
        <mesh position={[0.32, 0.1, 0]}>
          <coneGeometry args={[0.2, 0.42, 20]} />
          <M c="#5B626D" m={0.5} r={0.35} />
        </mesh>
        <B p={[0.72, 0.6, 0]} s={[0.5, 0.6, 0.06]} c="#D7DBE1" r={[0, 0, -0.35]} />
      </group>
    ))}
    <Cyl y={1.6} h={2.7} a={0.6} b={0.6} c="#F4F5F7" />
    <Cyl y={4.1} h={2.1} a={0.6} b={0.6} c="#F4F5F7" />
    <Cyl y={3.0} h={0.22} a={0.61} b={0.61} c="#1B1B1F" />
    <Cyl y={5.4} h={0.5} a={0.42} b={0.6} c="#E3E6EA" />
    <Cyl y={6.3} h={1.3} a={0.42} b={0.42} c="#F4F5F7" />
    <Cyl y={7.4} h={0.9} a={0.26} b={0.42} c="#C9CED6" />
    <Cyl y={7.9} h={0.12} a={0.5} b={0.4} c="#8C96A3" />
    {[0, 1, 2, 3].map((k) => (
      <group key={k} rotation={[0, (k * Math.PI) / 2 + 0.35, 0]}>
        <B p={[0, 0.85, 0.52]} s={[0.4, 1.1, 0.2]} c="#1B1B1F" />
        <B p={[0, 4.75, 0.52]} s={[0.4, 0.6, 0.2]} c="#1B1B1F" />
      </group>
    ))}
    {["#FFD400", "#1E50A2", "#E3262B"].map((c, k) => (
      <B key={c} p={[0, 2.45 - k * 0.17, 0.6]} s={[0.36, 0.17, 0.05]} c={c} />
    ))}
    {copier ? (
      <group position={[0, H - 0.04, 0]}>
        <Copier3D scale={0.95} alert jam />
        {/* the rope */}
        <B p={[-0.3, 0.72, 0]} s={[0.09, 1.52, 1.24]} c="#C98B3C" />
        <B p={[0.22, 0.72, 0]} s={[0.09, 1.52, 1.24]} c="#C98B3C" />
      </group>
    ) : null}
  </group>
);
const Ball: React.FC<{ p: V3; r: number; s?: V3; c: string }> = ({ p, r, s = [1, 1, 1], c }) => (
  <mesh position={p} scale={s}>
    <sphereGeometry args={[r, 24, 18]} />
    <M c={c} r={0.8} />
  </mesh>
);
const Elephant: React.FC<{ position?: V3; scale?: number; phase?: number; c?: string }> = ({ position = [0, 0, 0], scale = 1, phase = 0, c = "#8E98A8" }) => {
  const f = useCurrentFrame() + phase;
  const ear = Math.sin(f / 4) * 0.25;
  return (
    <group position={position} scale={scale}>
      <Ball p={[0, 0.85, -0.2]} r={0.6} s={[1.15, 0.85, 1.25]} c={c} />
      {[[-0.4, 0.3], [0.4, 0.3], [-0.4, -0.65], [0.4, -0.65]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.25, z]}>
          <cylinderGeometry args={[0.18, 0.2, 0.5, 16]} />
          <M c={c} r={0.8} />
        </mesh>
      ))}
      <Ball p={[0, 1.05, 0.62]} r={0.42} c={c} />
      {([-1, 1] as const).map((k) => (
        <group key={k}>
          <group position={[k * 0.38, 1.1, 0.55]} rotation={[0, k * (-0.3 + ear), 0]}>
            <Ball p={[k * 0.24, 0, 0]} r={0.34} s={[1, 1.15, 0.2]} c="#A9B2C0" />
          </group>
          <Ball p={[k * 0.17, 1.16, 1.0]} r={0.05} c="#111111" />
          <mesh position={[k * 0.2, 0.82, 1.02]} rotation={[1.2, 0, 0]}>
            <coneGeometry args={[0.05, 0.3, 12]} />
            <M c="#FFFDF2" />
          </mesh>
        </group>
      ))}
      {[0, 1, 2, 3, 4].map((k) => (
        <Ball key={k} p={[Math.sin(f / 7) * 0.03 * k, 0.9 - k * 0.13, 1.03 + k * 0.03]} r={0.13 - k * 0.012} c={c} />
      ))}
    </group>
  );
};
// Office room. `hole` leaves the ceiling broken.
const Office: React.FC<{ ceiling?: boolean; hole?: boolean }> = ({ ceiling, hole }) => (
  <group>
    <B p={[0, 2, -2.6]} s={[9, 4, 0.1]} c="#CDE7F3" />
    <B p={[-3.2, 2, 0]} s={[0.1, 4, 5.2]} c="#B9DBEB" />
    <B p={[3.2, 2, 0]} s={[0.1, 4, 5.2]} c="#B9DBEB" />
    <B p={[-1.5, 2.3, -2.52]} s={[1.5, 1.1, 0.06]} c="#FFFFFF" />
    <B p={[-1.5, 2.3, -2.48]} s={[1.36, 0.96, 0.06]} c="#6FB0E6" />
    <B p={[1.6, 2.4, -2.5]} s={[0.9, 0.9, 0.06]} c={YEL} />
    <B p={[1.6, 2.4, -2.46]} s={[0.7, 0.7, 0.06]} c="#FFFFFF" />
    {ceiling && !hole ? <B p={[0, 4.05, -0.6]} s={[6.5, 0.15, 4]} c="#F2F6F8" /> : null}
    {hole ? (
      <>
        <B p={[-2.4, 4.05, -0.6]} s={[1.8, 0.2, 4]} c="#F2F6F8" />
        <B p={[2.4, 4.05, -0.6]} s={[1.8, 0.2, 4]} c="#F2F6F8" />
        {[-1.3, -0.9, 0.95, 1.35].map((x, k) => (
          <B key={x} p={[x, 4.0, -1.2 + k * 0.4]} s={[0.6, 0.18, 0.9]} c="#E1E8EC" r={[0.2, k * 0.6, x < 0 ? -0.5 : 0.5]} />
        ))}
      </>
    ) : null}
  </group>
);
const Debris: React.FC<{ origin: V3; count?: number; g?: number; v?: number }> = ({ origin, count = 26, g = 0.006, v = 0.13 }) => {
  const f = useCurrentFrame() + 5;
  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const a = random(`da${i}`) * Math.PI * 2;
        const u = v * (0.6 + random(`dv${i}`));
        const p: V3 = [origin[0] + Math.cos(a) * u * f * 0.8, Math.max(0.1, origin[1] + u * 1.3 * f - (g * f * f) / 2), origin[2] + Math.sin(a) * u * f * 0.8];
        return <B key={i} p={p} s={[0.18 + random(`ds${i}`) * 0.4, 0.1, 0.2 + random(`dt${i}`) * 0.25]} c={["#C4553B", "#E8E1D6", "#9AA3AD", "#D9774F"][i % 4]} r={[f * 0.2 + i, f * 0.13, i]} />;
      })}
    </group>
  );
};
const Building: React.FC<{ position?: V3; floors: number; w?: number; fh?: number; c?: string }> = ({ position = [0, 0, 0], floors, w = 3.6, fh = 0.75, c = "#E9C9A0" }) => (
  <group position={position}>
    <B p={[0, (floors * fh) / 2, 0]} s={[w, floors * fh, 2.4]} c={c} />
    {Array.from({ length: floors * 4 }, (_, k) => (
      <B key={k} p={[-w / 2 + ((k % 4) + 0.5) * (w / 4), (Math.floor(k / 4) + 0.5) * fh, 1.2]} s={[w * 0.16, fh * 0.55, 0.05]} c={k % 5 === 0 ? "#FFE28A" : "#5E9CC8"} />
    ))}
  </group>
);

// ---------- Space ----------
const Stars: React.FC<{ speed?: number; bg?: string }> = ({ speed = 0, bg = "linear-gradient(180deg, #05060F 0%, #141B3C 100%)" }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: bg }}>
      {Array.from({ length: 110 }, (_, i) => {
        const z = 0.4 + random(`z${i}`);
        return <div key={i} style={{ position: "absolute", left: random(`x${i}`) * 1080, top: ((random(`y${i}`) * 2100 + f * speed * z) % 2100) - 100, width: 4 * z, height: 4 * z + speed * z * 1.6, borderRadius: 4, background: "#FFFFFF", opacity: 0.35 + 0.6 * z * Math.abs(Math.sin(f / 14 + i)) + (speed ? 0.2 : 0) }} />;
      })}
    </AbsoluteFill>
  );
};
const Earth: React.FC<{ x: number; y: number; d: number }> = ({ x, y, d }) => (
  <svg viewBox="0 0 200 200" style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d, filter: "drop-shadow(0 0 30px rgba(90,170,255,0.7))" }}>
    <defs><clipPath id="tierra"><circle cx={100} cy={100} r={98} /></clipPath></defs>
    <circle cx={100} cy={100} r={98} fill="#2B7FD9" />
    <g clipPath="url(#tierra)">
      <path d="M40 18 L92 12 L104 34 L84 52 L74 74 L60 66 L36 48 Z" fill="#3FAE5A" />
      <path d="M78 82 L106 84 L128 106 L116 136 L98 176 L88 150 L76 112 Z" fill="#3FAE5A" />
      <path d="M150 50 L200 44 L200 120 L166 118 L146 86 Z" fill="#3FAE5A" />
      <path d="M10 92 Q60 78 110 94 T210 88" stroke="#FFFFFF" strokeWidth={9} fill="none" opacity={0.65} />
      <path d="M-10 140 Q50 128 90 142 T200 138" stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.55} />
      <circle cx={62} cy={62} r={130} fill="none" stroke="#04102A" strokeWidth={40} opacity={0.25} />
    </g>
  </svg>
);
const MoonGround: React.FC<{ c?: string }> = ({ c = "#B9BCC6" }) => (
  <group>
    <mesh position={[0, -30, -4]}>
      <sphereGeometry args={[30.27, 128, 96]} />
      <M c={c} r={1} />
    </mesh>
    {[[-1.9, 0.4, 0.6], [2.1, -0.9, 0.8], [-2.6, -3, 0.9], [1.4, 1.6, 0.4], [0.4, -4.5, 1.1], [3, -4, 0.7], [-0.8, 2, 0.35]].map(([x, z, r]) => {
      const y = Math.sqrt(30.27 ** 2 - x * x - (z + 4) ** 2) - 30;
      return (
        <group key={`${x}${z}`} position={[x, y + 0.02, z]} rotation={[-Math.PI / 2 + (z + 4) / 30, 0, 0]}>
          <mesh>
            <torusGeometry args={[r, 0.07, 10, 40]} />
            <M c="#D5D8E0" r={1} />
          </mesh>
          <mesh>
            <circleGeometry args={[r, 40]} />
            <M c="#8A8E9B" r={1} />
          </mesh>
        </group>
      );
    })}
  </group>
);
const Space: React.FC<{ cam: V3; look: V3; ambient?: number; children: React.ReactNode }> = ({ cam, look, ambient = 1, children }) => (
  <Stage cam={cam} look={look} floor={null} ambient={ambient}>{children}</Stage>
);
const Shake: React.FC<{ k?: number; children: React.ReactNode }> = ({ k = 10, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ translate: `${Math.sin(f * 2.7) * k}px ${Math.cos(f * 3.3) * k}px`, scale: "1.04" }}>{children}</AbsoluteFill>;
};
const Cross: React.FC<{ x: number; y: number; d: number; at0: number; th?: number }> = ({ x, y, d, at0, th = 12 }) => {
  const f = useCurrentFrame();
  if (f < at0) return null;
  const a = ease(f, at0, at0 + 5);
  const b = ease(f, at0 + 4, at0 + 9);
  return (
    <svg viewBox="0 0 100 100" style={{ position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d }}>
      {[INK, RED].map((c, k) => (
        <g key={c} stroke={c} strokeWidth={k ? th : th * 1.5} strokeLinecap="round">
          <line x1={10} y1={10} x2={10 + 80 * a} y2={10 + 80 * a} />
          {b > 0 ? <line x1={90} y1={10} x2={90 - 80 * b} y2={10 + 80 * b} /> : null}
        </g>
      ))}
    </svg>
  );
};
// Close view of the copier's little screen.
const Screen: React.FC<{ y: number; s?: number; blink?: boolean }> = ({ y, s = 1, blink = true }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", scale: String(s), width: 820, background: "#2A2F3A", borderRadius: 44, padding: 40, border: `8px solid ${INK}`, boxShadow: "0 24px 0 rgba(0,0,0,0.35)" }}>
      <div style={{ background: "#FFF3F2", borderRadius: 18, height: 430, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, border: `10px solid ${blink && Math.floor(f / 7) % 2 ? RED : "#F3B4B1"}` }}>
        <div style={{ fontSize: 130, lineHeight: 1 }}>⚠️</div>
        <div style={lab(80, RED)}>Papel atascado</div>
        <div style={lab(38, "#6A7180")}>Abra la tapa y retire la hoja</div>
      </div>
    </div>
  );
};

// ---------- 0. Hook ----------
const Atraviesa: React.FC = () => {
  const f = useCurrentFrame();
  const y = -1.0 + 0.055 * f + 0.0022 * f * f;
  return (
    <Shake k={9}>
      <World env="calle" cam={[2.6, 6.6 + f * 0.03, 9.6]} look={[0, 4.7 + f * 0.035, 0]}>
        <Building floors={4} w={4.4} fh={0.85} />
        <B p={[-1.6, 3.5, 0]} s={[1.4, 0.2, 2.6]} c="#B24A34" r={[0, 0, -0.25]} />
        <B p={[1.6, 3.5, 0]} s={[1.4, 0.2, 2.6]} c="#B24A34" r={[0, 0, 0.25]} />
        <Rocket position={[0, y, 0]} scale={0.72} power={1.2} />
        <Debris origin={[0, 3.4, 0.3]} count={34} />
        <Smoke origin={[0, 3.3, 0.6]} start={-40} count={12} loop={40} color="#F1F1F1" size={0.4} />
      </World>
      <Letters text="¡A la Luna!" y={300} size={170} color={YEL} at={-20} />
    </Shake>
  );
};
const Hueco: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Shake k={5}>
      <World env="calle" cam={[0, 1.7, 8.2]} look={[0, 2.35, 0]} floor="#9DB6C6" ambient={1.4}>
        <Office hole />
        <Toy {...OWNER} position={[-1.5, 0, 0.6]} rotY={0.5} mood="shock" anim="shake" />
        <Toy {...OFFICE} position={[1.5, 0, 0.6]} rotY={-0.5} mood="shock" anim="shake" phase={9} />
        <Rocket position={[0, 3.4 + f * 0.16, -0.8]} scale={0.7} power={1.6} copier={false} />
        <Debris origin={[0, 4, 0]} count={18} v={0.05} g={0.012} />
        <Smoke origin={[0, 0.2, -0.6]} start={-40} count={12} loop={36} color="#E9E9E9" size={0.45} />
      </World>
      <Letters text="el techo" y={310} size={150} color="#FFFFFF" at={at(0, "techo", "atravesando") - 3} />
    </Shake>
  );
};
const makeSabias = (i: number): React.FC => {
  const Sabias: React.FC = () => {
    const f = useCurrentFrame();
    const err = at(i, "muestra", "porque");
    return (
      <>
        <World env="calle" cam={[ease(f, 0, 90, -1.2, 0.3), 2.1, ease(f, 0, 110, 7.6, 6.2)]} look={[0, 1.5, 0]} floor="#9DB6C6" ambient={1.4}>
          <Office ceiling />
          <Copier3D position={[0.5, 0, 0]} rotY={-0.2} scale={1.15} alert={f >= err} jam={f >= err} shake={f >= err ? 1 : 0} />
          <Toy {...OWNER} position={[-1.25, 0, 0.7]} rotY={0.7} mood={f >= err ? "shock" : "happy"} anim={f >= err ? "shake" : "idle"} />
          {f >= err ? <Smoke origin={[0.5, 1.6, 0]} start={err} count={6} loop={40} color="#6F7682" size={0.2} /> : null}
        </World>
        <Letters text="¿Sabías" y={250} size={170} color={YEL} at={at(i, "sabías", "porque") - 3} />
        <Letters text="que…?" y={410} size={170} color="#FFFFFF" at={at(i, "que", "porque") - 2} />
        {f >= err ? <div style={{ position: "absolute", left: 640, top: 1240, translate: "-50% -50%", scale: String(pop(f, err)), background: RED, border: `7px solid ${INK}`, borderRadius: 22, padding: "10px 40px", ...hv(100), rotate: "-4deg" }}>¡Error!</div> : null}
      </>
    );
  };
  return Sabias;
};
const SabiasInicio = makeSabias(0);
const SabiasFinal = makeSabias(6);
const Llamar: React.FC = () => {
  const f = useCurrentFrame();
  const t = at(0, "llamar", "lo");
  return (
    <>
      <World env="menta" cam={[0.6, 1.8, 6.4]} look={[0, 1.35, 0]}>
        <Toy {...TECH} position={[0.9 + ease(f, 0, 14, 3, 0), 0, 0.4]} rotY={-0.25} anim="wave" scale={1.25} />
        <Copier3D position={[-0.85, 0, -0.3]} rotY={0.35} />
      </World>
      <Letters text="llamar a" y={260} size={140} at={t - 2} />
      <Letters text="un técnico" y={400} size={150} color={YEL} at={at(0, "técnico", "lo") - 6} />
      <div style={{ position: "absolute", left: 300, top: 640, fontSize: 170, translate: "-50% -50%", scale: String(pop(f, t)), rotate: `${Math.sin(f * 1.6) * 12}deg` }}>📞</div>
    </>
  );
};

// ---------- 1. The rocket ----------
const Amarrar: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 70], [-0.5, 0.45], clamp);
  return (
    <>
      <World env="calle" cam={[Math.sin(a) * 7, 8.9, Math.cos(a) * 7]} look={[0, 8.1, 0]} floor={null}>
        <Rocket />
        <Toy {...OWNER} position={[1.35, 7.35, 0.4]} rotY={-1.2} anim="work" mood="happy" scale={0.95} />
        <B p={[1.4, 7.25, 0.3]} s={[1.3, 0.14, 1.2]} c="#E07A2F" />
        {[0, 1, 2, 3, 4, 5].map((k) => <B key={k} p={[1.4, 6.6 - k * 1.2, 0]} s={[1.2, 0.08, 0.08]} c="#E07A2F" r={[0, 0, k % 2 ? 0.7 : -0.7]} />)}
        <B p={[0.85, 3.6, 0]} s={[0.1, 7.2, 0.1]} c="#C5641F" />
        <B p={[1.95, 3.6, 0]} s={[0.1, 7.2, 0.1]} c="#C5641F" />
      </World>
      <Letters text="y no…" y={260} size={170} color={YEL} at={1} />
      <Cross x={540} y={860} d={620} at0={at(1, "saturno v") + 8} />
    </>
  );
};
const Alto: React.FC = () => {
  const f = useCurrentFrame();
  const n = at(1, "110", "el");
  const y = interpolate(f, [0, n, n + 26], [1.2, 4, 5.7], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const d = interpolate(f, [0, n, n + 26], [5, 8.5, 15.5], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const k = ease(f, n, n + 24);
  return (
    <>
      <World env="atardecer" cam={[1, y, d]} look={[0.3, y - 0.1, 0]} ambient={1}>
        <Rocket />
        <Toy {...OWNER} position={[1.25, 0, 0.6]} scale={0.32} mood="shock" />
        <B p={[-1.5, (9.4 * k) / 2, 0]} s={[0.08, 9.4 * k + 0.01, 0.08]} c={YEL} />
        {Array.from({ length: 12 }, (_, j) => (j <= 11 * k && f >= n ? <B key={j} p={[-1.4, (j * 9.4) / 11, 0]} s={[0.3, 0.06, 0.06]} c={YEL} /> : null))}
      </World>
      {f < n - 4 ? <Letters text="Saturno V" y={270} size={160} at={0} /> : null}
      {f >= n ? <Center top={200} style={{ ...hv(200, YEL), scale: String(pop(f, n)) }}>{Math.round(110 * k)} m</Center> : null}
    </>
  );
};
const Pisos: React.FC = () => {
  const f = useCurrentFrame();
  const n = at(1, "36", "como");
  const fl = Math.round(ease(f, 0, n + 8, 4, 36));
  return (
    <>
      <World env="azul" cam={[0.4, 5.6, 15.6]} look={[0, 5.5, 0]}>
        <Building position={[-1.7, 0, 0]} floors={fl} fh={8.6 / 36} w={2.3} c="#E9A15A" />
        <Rocket position={[1.5, 0, 0]} />
      </World>
      <Center top={190} style={hv(160, "#FFFFFF")}>{fl} pisos</Center>
    </>
  );
};
const Elefantes400: React.FC = () => {
  const f = useCurrentFrame();
  const o = at(1, "o", "y");
  const q = at(1, "400", "y");
  const n = Math.round(ease(f, o - 10, q + 16, 0, 400));
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${MG} 0%, #FF7AB8 100%)` }}>
      <div style={{ position: "absolute", left: 40, top: 480, width: 1000, display: "grid", gridTemplateColumns: "repeat(20, 50px)", gridAutoRows: "43px", opacity: f >= o - 2 ? 1 : 0 }}>
        {Array.from({ length: n }, (_, k) => <span key={k} style={{ fontSize: 40, lineHeight: "43px", textAlign: "center" }}>🐘</span>)}
      </div>
      {f < o - 2 ? (
        <>
          <Center top={560} style={{ ...hv(300, YEL), scale: String(1 + 0.03 * Math.sin(f / 2)) }}>{miles(ease(f, 0, 24, 0, 2800))}</Center>
          <Center top={880} style={hv(130)}>toneladas</Center>
        </>
      ) : (
        <Center top={220} style={hv(170, YEL)}>{n} elefantes</Center>
      )}
    </AbsoluteFill>
  );
};
const TorreElefantes: React.FC = () => {
  const f = useCurrentFrame();
  const t = at(1, "fotocopiadora", "con");
  const drop = interpolate(f, [0, t], [5, 0], { ...clamp, easing: Easing.bounce });
  const w = Math.sin(f / 5) * 0.03;
  return (
    <>
      <World env="menta" cam={[3.4, 3.4, 9.4]} look={[0, 2.95, 0]}>
        <group rotation={[0, 0, w]}>
          <Elephant position={[0, 0, 0]} scale={1.3} />
          <Elephant position={[0, 1.72, 0]} scale={1.05} phase={8} c="#7F8CA3" />
          <Elephant position={[0, 3.12, 0]} scale={0.85} phase={15} c="#9BA0AE" />
          <Copier3D position={[0, 4.25 + drop, -0.15]} scale={0.75} rotY={-0.2} alert jam />
        </group>
      </World>
      <Letters text="y encima…" y={250} size={140} color={YEL} at={0} />
    </>
  );
};

// ---------- 2. Take-off ----------
const Combustible: React.FC = () => {
  const f = useCurrentFrame();
  const n = at(2, "13");
  const secs = Math.max(0, (f - n) / 30);
  return (
    <Shake k={8}>
      <World env="atardecer" cam={[1.6, 1.9, 6.2]} look={[0, 1.7, 0]} ambient={1}>
        <Rocket position={[0, 1.9, 0]} scale={1.2} power={1.1} copier={false} />
        {[-1.6, -0.8, 0, 0.8, 1.6].map((x, k) => <Smoke key={x} origin={[x, 0, 0.5]} start={-60} count={6} loop={34} color={k % 2 ? "#FFE3BF" : "#F4F1EC"} size={0.5} seed={`c${k}`} />)}
      </World>
      <Center top={190} style={{ ...hv(170, YEL), scale: String(pop(f, n)) }}>13 toneladas</Center>
      <Center top={380} style={{ ...hv(84), opacity: f >= at(2, "segundo") - 4 ? 1 : 0 }}>por segundo</Center>
      <div style={{ position: "absolute", left: 540, top: 1200, translate: "-50% -50%", background: INK, borderRadius: 24, padding: "14px 40px", whiteSpace: "nowrap", opacity: f >= n ? 1 : 0, ...lab(66) }}>⛽ van {Math.floor(secs * 13)} t quemadas</div>
    </Shake>
  );
};
const Velocidad: React.FC = () => {
  const f = useCurrentFrame();
  const n = at(2, "40000", "y");
  return (
    <Shake k={6}>
      <Stars speed={26} bg="linear-gradient(180deg, #0A1030 0%, #2C5FA8 100%)" />
      <Space cam={[0, 0.4, 9.5]} look={[0, 0, 0]}>
        <group rotation={[0, 0, -0.42]} position={[0.1, -0.6, 0]}>
          <Rocket position={[0, -4.0, 0]} scale={0.72} power={1.8} />
          {/* the boss did not let go */}
          <group position={[1.15, -0.1, 0.3]} rotation={[0, 0, 0.9 + Math.sin(f / 2) * 0.2]}>
            <Toy {...BOSS} mood="shock" anim="shake" scale={0.95} position={[0, -1.1, 0]} />
          </group>
        </group>
      </Space>
      <Center top={180} style={{ ...hv(200, YEL) }}>{miles(ease(f, 0, n + 14, 1200, 39000))}</Center>
      <Center top={380} style={hv(90)}>km/h</Center>
    </Shake>
  );
};
const Mensajito: React.FC = () => {
  const f = useCurrentFrame();
  const m = at(2, "mensajito", "todo");
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${CY} 0%, #0A5E86 100%)` }}>
      <Center top={230} style={hv(110)}>todo esto…</Center>
      <Center top={360} style={{ ...hv(96, YEL), opacity: f >= at(2, "leer", "todo") - 3 ? 1 : 0 }}>para no leer esto</Center>
      <Screen y={880} s={f < m ? 0.12 + 0.03 * Math.sin(f / 4) : ease(f, m, m + 12, 0.15, 1.08)} />
    </AbsoluteFill>
  );
};

// ---------- 3. The Moon ----------
const TresDias: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: YEL, overflow: "hidden" }}>
      {Array.from({ length: 24 }, (_, k) => <div key={k} style={{ position: "absolute", left: 540, top: 800, width: 60, height: 1700, background: "#FFE566", transformOrigin: "50% 0%", rotate: `${k * 15 + f * 0.5}deg` }} />)}
      <Center top={560} style={{ ...hv(210), rotate: "-5deg", scale: String(1 + f * 0.003) }}>3 días<br />después…</Center>
    </AbsoluteFill>
  );
};
const Alunizaje: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, 26], [2.6, 0], { ...clamp, easing: Easing.out(Easing.quad) });
  const q = at(3, "adivina", "llega") - 3;
  return (
    <>
      <Stars />
      <Earth x={250} y={500} d={230} />
      <Space cam={[ease(f, 0, 60, 2, 0.6), 2.2, 7.2]} look={[0, 1.5, 0]} ambient={1.1}>
        <MoonGround />
        <Copier3D position={[0, y, 0]} scale={1.2} rotY={-0.25} alert jam />
        <group position={[0, y + 0.05, 0]}><Flame power={f < 26 ? 0.35 : 0} /></group>
        {f > 22 ? <Smoke origin={[0, 0, 0.8]} start={22} count={8} loop={40} color="#D9DBE2" size={0.25} /> : null}
        <group position={[-1.7, 0, 0.6]}>
          <B p={[0, 1, 0]} s={[0.05, 2, 0.05]} c="#EEEEEE" />
          <B p={[0.42, 1.7, 0]} s={[0.8, 0.5, 0.03]} c={CY} />
        </group>
      </Space>
      {f >= q ? <Letters text="¿adivina qué?" y={270} size={128} color={YEL} at={q} /> : null}
    </>
  );
};
const SigueAtascado: React.FC = () => {
  const f = useCurrentFrame();
  const s = at(3, "sigue", "el");
  return (
    <Shake k={f > s ? 6 : 0}>
      <Stars />
      <Space cam={[0.5, 2.1, ease(f, 0, 30, 6, 4.9)]} look={[0, 1.15, 0]} ambient={1.1}>
        <MoonGround />
        <Copier3D rotY={-0.45} scale={1.2} alert jam paper={0.5} shake={1.5} />
        <Sparks origin={[0.6, 1.2, 0.6]} loop={20} count={18} speed={0.08} />
      </Space>
      <Letters text="¡Sigue" y={260} size={180} at={s - 2} />
      <Letters text="atascado!" y={430} size={180} color={YEL} at={at(3, "atascado", "el") - 3} />
    </Shake>
  );
};
const Distancia: React.FC = () => {
  const f = useCurrentFrame();
  const n = at(3, "384000", "solo");
  const k = ease(f, 8, n + 34);
  return (
    <>
      <Stars />
      <Earth x={270} y={1130} d={380} />
      <div style={{ position: "absolute", left: 730, top: 520, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #F2F3F7, #A6AAB8)" }}>
        <div style={{ position: "absolute", left: 40, top: 60, width: 44, height: 44, borderRadius: 30, background: "#8F94A3" }} />
        <div style={{ position: "absolute", left: 110, top: 110, width: 58, height: 58, borderRadius: 30, background: "#8F94A3" }} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={400} y1={980} x2={400 + 350 * k} y2={980 - 310 * k} stroke={YEL} strokeWidth={12} strokeDasharray="30 20" />
      </svg>
      <div style={{ position: "absolute", left: 400 + 350 * k, top: 980 - 310 * k, translate: "-50% -50%", fontSize: 100 }}>🖨️</div>
      <Center top={190} style={hv(180, YEL)}>{miles(384000 * k)}</Center>
      <Center top={370} style={hv(90)}>kilómetros</Center>
    </>
  );
};
const Temperaturas: React.FC = () => {
  const f = useCurrentFrame();
  const n = at(3, "130", "con");
  const night = ease(f, n - 6, n + 4);
  const T0 = f < n - 4 ? ease(f, 0, 14, 0, 120) : ease(f, n - 4, n + 14, 120, -130);
  return (
    <>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #FF7A1F 0%, #FFC93C 100%)" }} />
      <AbsoluteFill style={{ opacity: night }}><Stars bg="linear-gradient(180deg, #02102E 0%, #1C5C9E 100%)" /></AbsoluteFill>
      <div style={{ position: "absolute", left: 860, top: 660 + night * -1000, translate: "-50% -50%", fontSize: 220, rotate: `${f * 2}deg` }}>☀️</div>
      <Space cam={[0, 1.9, 6.6]} look={[0, 1.35, 0]} ambient={night > 0.5 ? 0.75 : 1.2}>
        <MoonGround c={night > 0.5 ? "#A9C9EA" : "#E3B98A"} />
        <Copier3D position={[0, 0, 0]} scale={1.2} rotY={-0.2} body={night > 0.5 ? "#8CC8FF" : "#FFB08A"} alert jam shake={night > 0.5 ? 2.5 : 0} />
        {night < 0.5 ? <Smoke origin={[0, 1.6, 0]} start={-30} count={7} loop={40} color="#7A6A60" size={0.22} /> : null}
        {night > 0.5 ? [-0.7, -0.4, -0.1, 0.25, 0.6].map((x, k) => (
          <mesh key={x} position={[x, 1.3 - 0.12 * (k % 2), 0.72]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.07, 0.4 + 0.15 * (k % 2), 10]} />
            <M c="#DDF3FF" r={0.1} />
          </mesh>
        )) : null}
      </Space>
      <Center top={200} style={hv(240, night > 0.5 ? "#9BE0FF" : "#FFFFFF")}>{T0 < 0 ? "−" : ""}{Math.abs(Math.round(T0))} °C</Center>
      <Center top={440} style={hv(100, YEL)}>{night > 0.5 ? "de noche" : "de día"}</Center>
    </>
  );
};
const NiUno: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 60], [-3.4, 3.4]);
  return (
    <>
      <Stars />
      <Earth x={840} y={560} d={130} />
      <Space cam={[0, 2.6, ease(f, 0, 50, 8, 12)]} look={[0, 1.6, 0]} ambient={1}>
        <MoonGround />
        <Copier3D scale={0.9} rotY={-0.3} alert jam />
        <group position={[x, 0.45 + Math.abs(Math.sin(f / 5)) * 0.35, 1.6]} rotation={[0, 0, -f / 5]}>
          {[0, 0.8, 1.6, 2.4].map((r) => (
            <mesh key={r} rotation={[r, r * 1.3, 0]}>
              <torusGeometry args={[0.36, 0.035, 8, 24]} />
              <M c="#B98B4E" r={1} />
            </mesh>
          ))}
        </group>
      </Space>
      <Letters text="0 técnicos" y={290} size={160} color={YEL} at={at(3, "solo", "ni") - 4} />
    </>
  );
};

// ---------- 4. Punchline ----------
const LunaFeliz: React.FC = () => {
  const f = useCurrentFrame();
  const g = at(4, "fotocopiadora");
  const grab = ease(f, 6, g);
  return (
    <>
      <Stars />
      <Space cam={[0, 0.2, 8.4]} look={[0, 0.2, 0]} ambient={1.1}>
        <group rotation={[0, 0, Math.sin(f / 6) * 0.06]} position={[0, -0.1, 0]}>
          <mesh><sphereGeometry args={[1.75, 48, 36]} /><M c="#D3D6DF" r={1} /></mesh>
          {[[-1.0, 0.95, 1.05, 0.25], [1.05, 0.8, 1.1, 0.2], [0.3, 1.35, 1.05, 0.16]].map(([x, y, z, r]) => (
            <Ball key={x} p={[x, y, z]} r={r} c="#A9ADBA" />
          ))}
          {([-1, 1] as const).map((k) => (
            <group key={k}>
              <Ball p={[k * 0.5, 0.4, 1.63]} r={0.17} c="#15151B" />
              <mesh position={[k * 0.5 + 0.06, 0.47, 1.78]}><sphereGeometry args={[0.05, 12, 8]} /><meshBasicMaterial color="#FFFFFF" /></mesh>
              <Ball p={[k * 0.9, 0.08, 1.45]} r={0.2} s={[1, 0.6, 0.4]} c="#F28B9B" />
              <Ball p={[k * interpolate(grab, [0, 1], [2.1, 0.78]), -0.72, 2.2]} r={0.28} c="#E4E6EC" />
            </group>
          ))}
          <mesh position={[0, 0.12, 1.72]} rotation={[0, 0, Math.PI]}><torusGeometry args={[0.24, 0.05, 10, 24, Math.PI]} /><M c="#3A0D14" /></mesh>
          <Copier3D position={[0, -1.35 - (1 - grab) * 3, 1.75]} scale={0.75} />
        </group>
      </Space>
      <Center top={210} style={hv(120, YEL)}>la Luna: feliz</Center>
      <div style={{ position: "absolute", left: 220, top: 480, fontSize: 110, translate: `0px ${Math.sin(f / 5) * 20}px` }}>💛</div>
      <div style={{ position: "absolute", left: 800, top: 440, fontSize: 90, translate: `0px ${Math.cos(f / 5) * 20}px` }}>💛</div>
    </>
  );
};
const SinCopias: React.FC = () => (
  <>
    <World env="lila" cam={[0, 1.8, 6]} look={[0, 1.25, 0]}>
      <Toy {...OWNER} position={[-0.62, 0, 0.3]} rotY={0.3} mood="sad" anim="shrug" scale={1.2} />
      <mesh rotation-x={-Math.PI / 2} position={[0.95, 0.02, 0]}><planeGeometry args={[1.6, 1.3]} /><meshBasicMaterial color="#6A5A95" transparent opacity={0.45} /></mesh>
    </World>
    <div style={{ position: "absolute", left: 625, top: 800, width: 290, height: 330, border: "10px dashed #FFFFFF", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", ...hv(170) }}>?</div>
    <Center top={230} style={hv(130, YEL)}>tú: sin copias</Center>
  </>
);
const SinTecho: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <World env="boveda" cam={[0, 2, 7.4]} look={[0, 1.95, 0]} floor="#7D94A3" ambient={1}>
        <Office hole />
        <Toy {...BOSS} position={[0, 0.15, -0.2]} mood="angry" anim="idle" scale={1.2} />
        <B p={[0, 0.55, 0.7]} s={[2.4, 1.0, 0.8]} c="#A66A3A" />
        <B p={[0.75, 1.2, 0.7]} s={[0.6, 0.4, 0.05]} c="#2A2F3A" />
      </World>
      {Array.from({ length: 60 }, (_, k) => <div key={k} style={{ position: "absolute", left: 300 + random(`lx${k}`) * 480, top: 330 + ((random(`ly${k}`) * 900 + f * 34) % 900), width: 5, height: 46, borderRadius: 4, background: "#BFE6FF", opacity: 0.8 }} />)}
      <Center top={210} style={hv(112, YEL)}>tu jefe: sin techo</Center>
    </>
  );
};

// ---------- 5. The useful bit ----------
const Gratis: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <World env="arena" cam={[0, 1.8, 5.6]} look={[0, 1.4, 0]}>
        <Toy {...TECH} anim="wave" scale={1.35} />
      </World>
      <Letters text="mejor haz esto" y={260} size={115} at={0} />
      <div style={{ position: "absolute", left: 540, top: 410, translate: "-50% -50%", scale: String(pop(f, at(5, "gratis") - 3)), background: "#1FB57A", border: `7px solid ${INK}`, borderRadius: 24, padding: "8px 44px", ...hv(110) }}>¡gratis!</div>
    </>
  );
};
const Foto: React.FC = () => {
  const f = useCurrentFrame();
  const s = at(5, "error", "tómale");
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${CY}, #0A6F9C)` }}>
      <Screen y={880} s={0.85} blink={false} />
      <div style={{ position: "absolute", left: 540, top: ease(f, 0, 14, 2000, 860), translate: "-50% -50%", width: 800, height: 780, border: `34px solid ${INK}`, borderRadius: 70 }}>
        <div style={{ position: "absolute", left: "50%", bottom: 12, translate: "-50% 0", width: 84, height: 84, borderRadius: 60, background: "#FFFFFF", border: `10px solid ${INK}`, scale: f >= s && f < s + 5 ? "0.8" : "1" }} />
      </div>
      <Center top={200} style={hv(130)}>1. foto al error</Center>
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(f, [s, s + 2, s + 10], [0, 0.9, 0], clamp) }} />
    </AbsoluteFill>
  );
};
const Codigo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #7C4DFF, #4A23B8)" }}>
      <Center top={200} style={hv(120)}>2. anota el código</Center>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", rotate: "-4deg", width: 660, height: 560, background: "#FFF27A", boxShadow: "0 30px 50px rgba(0,0,0,0.35)", padding: 60, scale: String(pop(f, 0)) }}>
        <div style={lab(60, "#6A5A10")}>Error de la máquina:</div>
        <div style={{ ...lab(150, INK), marginTop: 60, whiteSpace: "nowrap" }}>{"SC 542".slice(0, Math.max(0, Math.floor((f - 3) / 1.8)))}</div>
      </div>
      <div style={{ position: "absolute", left: ease(f, 3, 16, 280, 800), top: 860 + Math.sin(f) * 12, fontSize: 200, translate: "0 -50%", rotate: "90deg" }}>✏️</div>
    </AbsoluteFill>
  );
};
const NoMetas: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(5, "cuchillo", "y");
  const b = at(5, "destornillador", "y");
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FF8A5C, #E3262B)" }}>
      <Center top={200} style={hv(120)}>3. no metas nada</Center>
      {f >= a - 14 ? <div style={{ position: "absolute", left: 300, top: 800, translate: "-50% -50%", fontSize: 330, scale: String(pop(f, a - 14)) }}>🔪</div> : null}
      {f >= b - 8 ? <div style={{ position: "absolute", left: 780, top: 800, translate: "-50% -50%", fontSize: 330, scale: String(pop(f, b - 8)) }}>🪛</div> : null}
      <Cross x={300} y={800} d={440} th={7} at0={a + 2} />
      <Cross x={780} y={800} d={440} th={7} at0={b + 5} />
    </AbsoluteFill>
  );
};
const Llega: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      <World env="menta" cam={[0.4, 1.9, 6.3]} look={[0, 1.4, 0]}>
        <Copier3D position={[-0.85, 0, -0.2]} rotY={0.3} scale={1.1} />
        <Toy {...TECH} position={[0.85 + ease(f, 0, 20, 2.5, 0), 0, 0.4]} rotY={-0.3} anim={f < 20 ? "walk" : "wave"} scale={1.2} />
      </World>
      <Center top={210} style={{ ...hv(96), lineHeight: 1.2 }}>llega sabiendo<br /><span style={{ color: YEL }}>qué buscar</span></Center>
    </>
  );
};

// ---------- 6. Close ----------
const Marca: React.FC = () => (
  <>
    <World env="azul" cam={[0, 1.9, 6.4]} look={[0, 1.95, 0]}>
      <Toy {...TECH} position={[-0.95, 0, 0.3]} anim="wave" scale={1.15} />
      <Toy {...TECH} position={[0.95, 0, 0.3]} anim="point" scale={1.15} phase={12} hair="#5A3420" skin="#E7B58C" />
    </World>
    <div style={{ position: "absolute", left: 540, top: 440, translate: "-50% -50%", background: "#FFFFFF", borderRadius: 36, padding: "26px 44px", boxShadow: "0 20px 40px rgba(0,0,0,0.25)" }}><EdayLogo width={400} /></div>
  </>
);
const Reparada: React.FC = () => {
  const f = useCurrentFrame();
  const c = at(6, "cohete", "reparamos");
  const t = at(6, "techo", "reparamos");
  return (
    <>
      <World env="calle" cam={[0, 2.1, 8.4]} look={[0, 2.05, 0]} floor="#9DB6C6" ambient={1.4}>
        <Office ceiling />
        <Copier3D position={[0.1, 0, -0.2]} scale={1.15} rotY={-0.25} paper={(f % 26) / 26} />
        <Toy {...TECH} position={[1.5, 0, 0.7]} rotY={-0.4} anim="wave" />
        <Toy {...OWNER} position={[-1.45, 0, 0.7]} rotY={0.4} anim="jump" />
      </World>
      <div style={{ position: "absolute", left: 540, top: 270, translate: "-50% -50%", whiteSpace: "nowrap", scale: String(pop(f, c - 6)), ...hv(110) }}>sin cohete ✅</div>
      <div style={{ position: "absolute", left: 540, top: 410, translate: "-50% -50%", whiteSpace: "nowrap", scale: String(pop(f, t - 6)), ...hv(104, YEL) }}>techo completo ✅</div>
    </>
  );
};
const CREW = [{ ...OWNER, x: -1.5 }, { ...OFFICE, x: -0.5 }, { ...BOSS, x: 0.5 }, { shirt: "#1FB57A", hair: "#111111", skin: "#8A5A3A", x: 1.5 }];
const AQuien: React.FC = () => {
  const f = useCurrentFrame();
  const q = at(6, "quién", "cuéntame");
  const who = Math.floor(f / 11) % 4;
  return (
    <>
      <World env="atardecer" cam={[0, 2.2, 8.2]} look={[0, 2.3, 0]} ambient={1.05}>
        <Rocket position={[0, 0, -1.4]} scale={0.5} copier={false} />
        {CREW.map(({ x, ...p }, k) => (
          <Toy key={x} {...p} position={[x, 0, 0.9]} scale={0.95} anim={who === k ? "jump" : "idle"} mood={who === k ? "shock" : "happy"} phase={k * 7} />
        ))}
      </World>
      <Letters text="¿a quién" y={250} size={150} color={YEL} at={q - 3} />
      <Letters text="mandarías?" y={400} size={150} at={at(6, "mandarías", "cuéntame") - 5} />
    </>
  );
};
const Sigueme: React.FC = () => {
  const f = useCurrentFrame();
  const tap = 22;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #FF5DB0 0%, ${MG} 70%)` }}>
      <div style={{ position: "absolute", left: 540, top: 440, translate: "-50% -50%", background: "#FFFFFF", borderRadius: 36, padding: "26px 44px" }}><EdayLogo width={380} /></div>
      <div style={{ position: "absolute", left: 540, top: 780, translate: "-50% -50%", background: f < tap ? CY : "#FFFFFF", color: f < tap ? "#FFFFFF" : INK, border: `7px solid ${INK}`, borderRadius: 30, padding: "20px 90px", fontFamily: heavy, fontSize: 110, scale: f >= tap && f < tap + 4 ? "0.92" : "1" }}>{f < tap ? "SEGUIR" : "SIGUIENDO"}</div>
      <div style={{ position: "absolute", left: 740, top: ease(f, 4, tap, 1500, 820), fontSize: 150, rotate: "-15deg" }}>👆</div>
      <Center top={1010} style={{ ...hv(82, YEL), lineHeight: 1.2 }}>datos que<br />nadie pidió</Center>
    </AbsoluteFill>
  );
};
// Last shot: the copier is tied to the rocket inside the office… and the video starts again.
const Mandarla: React.FC = () => {
  const f = useCurrentFrame();
  const m = at(6, "mandarla", "lo");
  return (
    <Shake k={f > m ? 9 : 2}>
      <World env="calle" cam={[0, 1.9, 7.4 - f * 0.012]} look={[0, 2.0, 0]} floor="#9DB6C6" ambient={1.4}>
        <Office ceiling />
        <Rocket position={[0, 0.25, -0.6]} scale={0.38} power={f > m ? 1.3 : 0} />
        <Toy {...OWNER} position={[-1.35, 0, 0.7]} rotY={0.4} anim="wave" mood="happy" />
        <Toy {...BOSS} position={[1.35, 0, 0.7]} rotY={-0.4} anim="shake" mood="shock" />
        {f > m ? <Smoke origin={[0, 0, 0.2]} start={m} count={14} loop={26} color="#F1F1F1" size={0.4} /> : null}
      </World>
      <Letters text="mandarla…" y={290} size={160} color={YEL} at={m - 3} />
    </Shake>
  );
};

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-cohete",
  rate: RATE,
  listOf: 1,
  giftStep: 1,
  music: "music/funky.mp3",
  Badge: () => null,
  brand: {
    Bug: () => (
      <div style={{ position: "absolute", right: 30, top: 40, opacity: 0.9, background: "#FFFFFF", borderRadius: 16, padding: "6px 10px" }}><EdayLogo width={100} /></div>
    ),
    highlight: YEL,
    captionBox: "rgba(12,12,22,0.82)",
    base: INK,
  },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [[Atraviesa], [Hueco, "atravesando", "cut"], [SabiasInicio, "porque", "flash"], [Llamar, "lo", "slide"]]) },
    { name: "El cohete", shots: shotsOf(1, [[Amarrar, undefined, "zoom"], [Alto, "el", "whip"], [Pisos, "como", "cut"], [Elefantes400, "y", "flash"], [TorreElefantes, "con", "push"]]) },
    { name: "Despegue", shots: shotsOf(2, [[Combustible, undefined, "flash"], [Velocidad, "y", "whip"], [Mensajito, "todo", "cut"]]) },
    { name: "La Luna", shots: shotsOf(3, [[TresDias, undefined, "clock"], [Alunizaje, "llega", "iris"], [SigueAtascado, "el", "cut"], [Distancia, "solo", "zoom"], [Temperaturas, "con", "cut"], [NiUno, "ni", "flash"]]) },
    { name: "Remate", shots: shotsOf(4, [[LunaFeliz, undefined, "iris"], [SinCopias, "tú", "slide"], [SinTecho, "y", "cut"]]) },
    { name: "Truco", shots: shotsOf(5, [[Gratis, undefined, "flash"], [Foto, "tómale", "cut"], [Codigo, "anota", "slide"], [NoMetas, "y", "cut"], [Llega, "así", "push"]]) },
    { name: "Cierre", shots: shotsOf(6, [[Marca, undefined, "iris"], [Reparada, "reparamos", "cut"], [AQuien, "cuéntame", "whip"], [Sigueme, "y", "slide"], [SabiasFinal, "porque", "flash"], [Mandarla, "lo", "cut"]]) },
  ],
});

const wf = (i: number, w: string, nth = 0) => Base.starts[i] + 2 + at(i, w, undefined, nth);
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "golpe", vol: 0.7 },
  { at: 0, file: "chisporroteo", vol: 0.45, dur: 80 },
  { at: wf(0, "techo"), file: "golpe", vol: 0.5 },
  { at: wf(0, "muestra"), file: "alerta", vol: 0.35, dur: 40 },
  { at: wf(0, "llamar"), file: "telefono", vol: 0.35, dur: 40 },
  { at: wf(1, "110"), file: "riser", vol: 0.3, dur: 40 },
  { at: wf(1, "2800"), file: "sello", vol: 0.5 },
  { at: wf(1, "fotocopiadora"), file: "golpe", vol: 0.5 },
  { at: Base.starts[2], file: "chisporroteo", vol: 0.5, dur: 100 },
  { at: wf(2, "mensajito"), file: "burbuja", vol: 0.5 },
  { at: wf(2, "papel"), file: "alerta", vol: 0.35, dur: 40 },
  { at: wf(3, "llega") + 26, file: "polvo", vol: 0.5 },
  { at: wf(3, "sigue"), file: "alerta", vol: 0.4, dur: 40 },
  { at: wf(3, "384000"), file: "zoom", vol: 0.4 },
  { at: wf(3, "130"), file: "polvo", vol: 0.4 },
  { at: wf(4, "fotocopiadora"), file: "burbuja", vol: 0.5 },
  { at: wf(4, "jefe"), file: "golpe", vol: 0.5 },
  { at: wf(5, "gratis"), file: "monedas", vol: 0.35 },
  { at: wf(5, "error"), file: "camara", vol: 0.6 },
  { at: wf(5, "anota"), file: "lapiz", vol: 0.5, dur: 30 },
  { at: wf(5, "cuchillo"), file: "sello", vol: 0.45 },
  { at: wf(5, "destornillador"), file: "sello", vol: 0.45 },
  { at: wf(6, "fotocopiadora"), file: "papel", vol: 0.5 },
  { at: wf(6, "quién"), file: "burbuja", vol: 0.5 },
  { at: wf(6, "sígueme") + 14, file: "tap", vol: 0.7 },
  { at: wf(6, "muestra"), file: "alerta", vol: 0.35, dur: 40 },
  { at: wf(6, "mandarla"), file: "riser", vol: 0.5, dur: 40 },
];

const CONTACT_FROM = wf(6, "reparamos");
// The template adds 3 s of end hold; a loop must not have it.
const TOTAL = Base.total - 92;
export const EdayCohete = {
  total: TOTAL,
  starts: Base.starts,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Sequence from={CONTACT_FROM} layout="none" name="Contacto">
        <div style={{ position: "absolute", left: 540, top: 1650, translate: "-50% 0", background: "#25D366", border: `6px solid ${INK}`, borderRadius: 28, padding: "10px 34px", whiteSpace: "nowrap", ...lab(50, INK) }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
      </Sequence>
      {SFX.map((x, k) => (
        <Sequence key={k} from={Math.max(0, x.at)} durationInFrames={x.dur ?? 90} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};
