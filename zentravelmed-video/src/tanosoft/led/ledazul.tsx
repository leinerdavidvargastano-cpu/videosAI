// TanoSoft · "El LED azul": red and green were easy, blue was almost impossible.
// 3D toy characters (three.js) and ~20 hard-cut shots on the marathon template.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { serif } from "../../fonts";
import { makeMarathonVideo, Shot } from "../../marathon/MarathonTemplate";
import voice from "../../voiceover-tanosoft-led.json";
import { Centered, clamp, Pill, pop, T, TANO_BRAND, TanoOutro } from "../gitgithub";
import {
  Bulb,
  Confetti,
  Factory,
  lerp3,
  Led3D,
  Medal,
  orbit,
  Reactor,
  RoundTable,
  ramp,
  SakuraTree,
  Smoke,
  Sparks,
  Stage,
  Tower,
  Toy,
  TV,
  V3,
} from "./kit3d";

const RED = "#EF4444";
const GREEN = "#22C55E";
const BLUE = "#3B82F6";

// Cast
const NAKAMURA = { coat: true, shirt: "#2B6CB0", glasses: true, hair: "#151515", skin: "#E8B98F" } as const;
const AKASAKI = { coat: true, shirt: T.wine, glasses: true, hair: "#D5D5D5", skin: "#E8B98F" } as const;
const AMANO = { coat: true, shirt: T.rose, hair: "#222222", skin: "#E8B98F" } as const;
const SCI = [
  { coat: true, shirt: T.wine, hair: "#5A3A2A", skin: "#E7B58C" },
  { coat: true, shirt: T.rose, hair: "#1E140D", skin: "#C98B5E" },
  { coat: true, shirt: "#2E3440", hair: "#B07A3A", skin: "#F1C9A5" },
] as const;
const EXEC = { shirt: "#2E3440", tie: T.wine, hair: "#3A3A3A" } as const;

const Flash: React.FC<{ at: number; color?: string; len?: number }> = ({ at, color = "#FFFFFF", len = 8 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: color, opacity: interpolate(f, [at, at + 1, at + len], [0, 0.85, 0], clamp), pointerEvents: "none" }} />;
};

const Stamp: React.FC<{ at: number; color: string; top: number; children: React.ReactNode }> = ({ at, color, top, children }) => {
  const f = useCurrentFrame();
  return (
    <Centered top={top}>
      <div
        style={{
          fontFamily: serif,
          fontWeight: 900,
          fontSize: 110,
          color,
          border: `12px solid ${color}`,
          borderRadius: 26,
          padding: "6px 36px",
          background: "rgba(31,10,16,0.85)",
          rotate: "-8deg",
          opacity: f >= at ? 1 : 0,
          scale: String(interpolate(f, [at, at + 7], [2.6, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5) })),
        }}
      >
        {children}
      </div>
    </Centered>
  );
};

const BigYear: React.FC<{ year: string | number; top?: number; at?: number }> = ({ year, top = 330, at = 0 }) => {
  const f = useCurrentFrame();
  return (
    <Centered top={top}>
      <div
        style={{
          fontFamily: serif,
          fontWeight: 900,
          fontSize: 230,
          color: T.beige,
          textShadow: `0 0 40px ${BLUE}, 0 12px 30px rgba(0,0,0,0.6)`,
          opacity: f >= at ? 1 : 0,
          scale: String(interpolate(f, [at, at + 8], [2.8, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.9, 0.5) })),
        }}
      >
        {year}
      </div>
    </Centered>
  );
};

const PillRow: React.FC<{ top: number; items: { t: string; at: number; bg?: string; color?: string; blink?: boolean }[] }> = ({ top, items }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 20 }}>
      {items.map((it) => (
        <span key={it.t} style={{ opacity: it.blink && f % 14 < 5 ? 0.35 : 1 }}>
          <Pill bg={it.bg ?? "rgba(255,255,255,0.14)"} color={it.color} size={50} p={pop(f, it.at)}>
            {it.t}
          </Pill>
        </span>
      ))}
    </div>
  );
};

const flicker = (f: number, a: number, b: number) => (f >= a && f < b ? (random(`fl${Math.floor(f / 2)}`) > 0.5 ? 0.75 : 0.05) : 0.05);
const faceCenter = (x: number, z: number) => Math.atan2(-x, -z);

// ---------- Shots ----------
// 1. Hook: the blue LED refuses to light; sparks and smoke.
const BlueFails: React.FC = () => {
  const f = useCurrentFrame();
  const cam = lerp3([0.7, 1.9, 6.6], [0.4, 1.7, 5.4], ramp(f, 0, 75));
  return (
    <AbsoluteFill>
      <Stage cam={cam} look={[-0.4, 1.2, 0]}>
        <Led3D color={BLUE} on={flicker(f, 4, 40)} scale={1.2} />
        <Sparks origin={[0, 2.0, 0]} start={14} loop={20} count={12} seed="bf" />
        <Smoke origin={[0, 1.9, 0]} start={18} size={0.25} />
        <Toy position={[-1.05, 0, 0.5]} rotY={0.8} {...SCI[0]} mood="shock" anim="point" />
      </Stage>
      <Centered top={350}>
        <Pill bg={T.red} rotate={-4} p={pop(f, 16)}>
          💥 ¡No prende!
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

// 2. Red ✓, green ✓, blue ✗.
const LedLineup: React.FC = () => {
  const f = useCurrentFrame();
  const blue = f < 20 ? 0 : f < 34 ? flicker(f, 20, 34) : 0;
  return (
    <AbsoluteFill>
      <Stage cam={orbit(-0.3 + f * 0.007, 7.2, 2.0)} look={[0, 1.1, 0]}>
        <Led3D color={RED} on={ramp(f, 2, 6)} position={[-1.15, 0, 0]} scale={0.9} />
        <Led3D color={GREEN} on={ramp(f, 10, 14)} position={[0, 0, 0]} scale={0.9} />
        <Led3D color={BLUE} on={blue} position={[1.15, 0, 0]} scale={0.9} />
        <Sparks origin={[1.15, 1.6, 0]} start={34} count={20} seed="ll" speed={0.08} />
        <Smoke origin={[1.15, 1.5, 0]} start={36} size={0.2} />
      </Stage>
      <PillRow
        top={350}
        items={[
          { t: "🔴 ✅", at: 2 },
          { t: "🟢 ✅", at: 10 },
          { t: "🔵 ❌", at: 34, bg: T.red },
        ]}
      />
    </AbsoluteFill>
  );
};

// 3. Scientists around a table, shaking their heads at the dead blue LED.
const ScientistsSad: React.FC = () => {
  const f = useCurrentFrame();
  const seats = [0.75, -0.75, Math.PI];
  return (
    <Stage cam={orbit(0.25 + f * 0.006, 7.4, 5.0)} look={[0, 0.7, 0]}>
      <RoundTable />
      <Led3D color={BLUE} on={0} position={[0, 0.84, 0]} scale={0.45} />
      {seats.map((a, i) => {
        const x = Math.sin(a) * 1.6;
        const z = Math.cos(a) * 1.6;
        return <Toy key={i} position={[x, 0, z]} rotY={faceCenter(x, z)} {...SCI[i]} mood="sad" anim="shake" phase={i * 7} />;
      })}
    </Stage>
  );
};

// 4. Almost thirty years go by (and the scientist's hair turns grey).
const Years: React.FC = () => {
  const f = useCurrentFrame();
  const year = Math.round(interpolate(f, [0, 42], [1962, 1992], clamp));
  const hair = new THREE.Color("#3A2618").lerp(new THREE.Color("#E0E0E0"), ramp(f, 4, 42)).getStyle();
  return (
    <AbsoluteFill>
      <Stage cam={[0, 1.5, 4.4]} look={[0, 1.05, 0]}>
        <Toy position={[0.2, 0, 0]} rotY={-0.25} {...SCI[2]} hair={hair} mood="sad" anim="shrug" />
        <Led3D color={BLUE} on={0} position={[-1.0, 0, 0.3]} scale={0.6} />
      </Stage>
      {Array.from({ length: 8 }, (_, i) => {
        const t = Math.max(0, f - i * 5);
        const dir = i % 2 ? 1 : -1;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 460 + dir * t * (9 + random(`pg${i}`) * 6),
              top: 420 - t * 4 + t * t * 0.15,
              width: 150,
              height: 170,
              background: "#FBF6EE",
              borderTop: `34px solid ${T.red}`,
              borderRadius: 12,
              rotate: `${dir * t * 7}deg`,
              opacity: t === 0 ? 0 : interpolate(t, [0, 30], [1, 0], clamp),
              boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
            }}
          />
        );
      })}
      <Centered top={330}>
        <div style={{ fontFamily: serif, fontWeight: 900, fontSize: 210, color: T.beige, textShadow: "0 12px 30px rgba(0,0,0,0.6)" }}>{year}</div>
      </Centered>
    </AbsoluteFill>
  );
};

// 5. Red + green + ? = no white light.
const RgbMix: React.FC = () => {
  const f = useCurrentFrame();
  const spots: { c: string; p: V3; on: number }[] = [
    { c: RED, p: [-0.6, 0.02, 0.35], on: ramp(f, 2, 8) },
    { c: GREEN, p: [0.6, 0.025, 0.35], on: ramp(f, 8, 14) },
  ];
  return (
    <AbsoluteFill>
      <Stage cam={[0, 6.4, 4.4]} look={[0, 0, 0.1]} floor="#1F0A10" ambient={0.6}>
        {spots.map((s) => (
          <group key={s.c}>
            <mesh position={s.p} rotation-x={-Math.PI / 2}>
              <circleGeometry args={[1.05, 48]} />
              <meshBasicMaterial color={s.c} transparent opacity={0.85 * s.on} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
            <mesh position={[s.p[0], 2.3, s.p[2]]}>
              <coneGeometry args={[1.05, 4.6, 32, 1, true]} />
              <meshBasicMaterial color={s.c} transparent opacity={0.1 * s.on} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.03, -0.65]} rotation-x={-Math.PI / 2}>
          <ringGeometry args={[0.98, 1.06, 64]} />
          <meshBasicMaterial color={BLUE} transparent opacity={f % 14 < 7 ? 0.95 : 0.2} />
        </mesh>
        <Toy position={[0, 0, 0.2]} {...SCI[1]} mood="sad" anim="shrug" scale={0.8} />
      </Stage>
      <PillRow
        top={350}
        items={[
          { t: "🔴 + 🟢 +", at: 2 },
          { t: "🔵 ?", at: 10, bg: BLUE, blink: true },
          { t: "= ⚪", at: 16 },
        ]}
      />
    </AbsoluteFill>
  );
};

// Screens and bulbs: off without blue (2) / on with blue (payoff).
const Devices: React.FC<{ on: boolean }> = ({ on }) => {
  const f = useCurrentFrame();
  const lit = on ? ramp(f, 3, 9) : 0;
  const screen = on ? new THREE.Color(BLUE).lerp(new THREE.Color("#F5F7FF"), (Math.sin(f / 6) + 1) / 2).getStyle() : BLUE;
  const cam = lerp3([0, 1.9, 7.4], [0, 1.7, 6.6], ramp(f, 0, 60));
  return (
    <AbsoluteFill>
      <Stage cam={cam} look={[0, 1.25, 0]} ambient={on ? 1 : 0.55}>
        <TV position={[-0.85, 0, -0.3]} on={lit} screen={screen} />
        <Bulb position={[1.05, 2.25, -0.2]} on={lit} />
        <Toy position={[0.25, 0, 0.9]} rotY={-0.3} {...NAKAMURA} mood={on ? "happy" : "sad"} anim={on ? "jump" : "shrug"} scale={0.85} />
      </Stage>
      <PillRow
        top={350}
        items={[
          { t: on ? "📺 ✅" : "📺 ❌", at: 4, bg: on ? GREEN : T.red },
          { t: on ? "💡 ✅" : "💡 ❌", at: 9, bg: on ? GREEN : T.red },
        ]}
      />
    </AbsoluteFill>
  );
};
const DarkDevices: React.FC = () => <Devices on={false} />;
const LitDevices: React.FC = () => <Devices on />;

// 6. Giant companies (low angle, tilting up).
const TOWERS: { p: V3; w: number; h: number; d: number; c: string }[] = [
  { p: [-2.6, 0, -3.2], w: 1.4, h: 5.5, d: 1.2, c: "#5A4A52" },
  { p: [-1.0, 0, -4.4], w: 1.3, h: 7.5, d: 1.2, c: "#6B5A63" },
  { p: [0.6, 0, -3.6], w: 1.5, h: 6.4, d: 1.3, c: "#4A3A42" },
  { p: [2.3, 0, -4.6], w: 1.4, h: 8.0, d: 1.2, c: "#5E4E57" },
  { p: [3.4, 0, -2.8], w: 1.1, h: 4.6, d: 1.0, c: "#6B5A63" },
  { p: [-3.8, 0, -4.8], w: 1.4, h: 6.8, d: 1.2, c: "#4A3A42" },
];
const BigCompanies: React.FC = () => {
  const f = useCurrentFrame();
  const look = lerp3([0, 1.1, -2], [0, 2.5, -3], ramp(f, 0, 70));
  return (
    <AbsoluteFill>
      <Stage cam={[0, 1.0, 8.0]} look={look}>
        {TOWERS.map((t, i) => (
          <Tower key={i} position={t.p} w={t.w} h={t.h} d={t.d} color={t.c} lit={T.beige} litAmount={0.55} seed={`t${i}`} />
        ))}
        {[-0.9, 0, 0.9].map((x, i) => (
          <Toy key={x} position={[x, 0, 0.6]} {...EXEC} mood="happy" anim="walk" phase={i * 5} scale={0.9} />
        ))}
      </Stage>
      <PillRow top={350} items={[{ t: "🏢 🏢 🏢", at: 4 }]} />
    </AbsoluteFill>
  );
};

// 7. …and they failed: boom.
const LabBoom: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f >= 8 && f < 30 ? Math.sin(f * 3) * 0.1 * (1 - (f - 8) / 22) : 0;
  return (
    <AbsoluteFill>
      <Stage cam={[shake, 2.3 + shake, 6.6]} look={[0, 1.0, 0]}>
        <RoundTable />
        <Led3D color={BLUE} on={f >= 6 && f < 10 ? 1 : 0} position={[0, 0.84, 0]} scale={0.45} />
        <Sparks origin={[0, 1.5, 0]} start={8} count={30} seed="boom" speed={0.12} />
        <Smoke origin={[0, 1.2, 0]} start={8} count={10} loop={50} size={0.38} color="#6E6268" />
        <Toy position={[-1.15, 0, 0.6]} rotY={0.7} {...EXEC} mood="shock" anim="shake" />
        <Toy position={[1.15, 0, 0.6]} rotY={-0.7} {...SCI[0]} mood="shock" anim="shake" phase={5} />
      </Stage>
      <Flash at={8} />
      <Stamp at={14} color={T.red} top={360}>
        FRACASO
      </Stamp>
    </AbsoluteFill>
  );
};

// 8. A small company in Japan; Shuji Nakamura waves.
const SmallCompany: React.FC = () => {
  const f = useCurrentFrame();
  const cam = lerp3([0, 2.8, 10.5], [0, 1.7, 6.2], ramp(f, 0, 70));
  return (
    <AbsoluteFill>
      <Stage cam={cam} look={[0, 1.1, -0.3]}>
        <Factory position={[0, 0, -1.3]} />
        <Smoke origin={[0.65, 2.15, -1.6]} start={0} size={0.18} color="#B8AEB3" />
        <SakuraTree position={[-2.1, 0, -0.9]} scale={1.2} />
        <SakuraTree position={[2.2, 0, -1.1]} />
        <Toy position={[0, 0, 0.9]} {...NAKAMURA} mood="happy" anim="wave" />
      </Stage>
      <Centered top={340}>
        <Pill bg={T.beige} color={T.ink} size={48} p={pop(f, 6)}>
          🗾 Pequeña empresa en Japón
        </Pill>
      </Centered>
      <Centered top={450}>
        <Pill bg={BLUE} size={48} p={pop(f, 18)}>
          👨‍🔬 Shuji Nakamura
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

// 9. He fixes his own machine by hand.
const Repair: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={orbit(0.45 - f * 0.009, 5.8, 2.0)} look={[-0.1, 1.0, 0]}>
        <Reactor position={[0.5, 0, 0]} shake={0.3} glowAmount={0.15} />
        <Toy position={[-0.75, 0, 0.6]} rotY={1.0} {...NAKAMURA} mood="happy" anim="work" wrench />
        <Sparks origin={[-0.05, 0.95, 0.55]} loop={14} count={10} seed="rp" />
      </Stage>
      <Centered top={350}>
        <Pill bg={T.beige} color={T.ink} size={50} p={pop(f, 4)}>
          🔧 Su propia máquina
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

// 10. Day after day: the sun and the moon spin over the workshop.
const DayNight: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / 8;
  const sunY = Math.sin(a);
  const day = interpolate(sunY, [-0.3, 0.3], [0, 1], clamp);
  const sky = new THREE.Color("#1A0B20").lerp(new THREE.Color("#E9B98E"), day).getStyle();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${sky} 0%, rgba(31,10,16,0.9) 75%)` }} />
      <Stage cam={[0, 1.8, 6.2]} look={[0, 1.4, -0.5]} ambient={0.45 + 0.6 * day}>
        <Factory position={[0, 0, -0.6]} nightLight={1 - day} />
        <Toy position={[-0.95, 0, 0.7]} rotY={0.6} {...NAKAMURA} mood="happy" anim="work" wrench scale={0.8} />
        <mesh position={[Math.cos(a) * 2.0, 1.6 + sunY * 2.2, -3]}>
          <sphereGeometry args={[0.45, 24, 16]} />
          <meshBasicMaterial color="#FFC94A" />
        </mesh>
        <mesh position={[-Math.cos(a) * 2.0, 1.6 - sunY * 2.2, -3]}>
          <sphereGeometry args={[0.32, 24, 16]} />
          <meshBasicMaterial color="#F3EADC" />
        </mesh>
      </Stage>
      <Centered top={350}>
        <Pill bg="rgba(31,10,16,0.8)" size={50} p={pop(f, 2)}>
          ☀️ 🌙 Día tras día
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

// 11. The boss: "stop!"
const Boss: React.FC = () => {
  const f = useCurrentFrame();
  const cam = lerp3([0.4, 1.4, 3.5], [0.25, 1.35, 2.9], ramp(f, 0, 45));
  return (
    <AbsoluteFill>
      <Stage cam={cam} look={[0, 1.15, 0]}>
        <Toy rotY={-0.15} shirt="#3F4A55" tie={T.red} hair="#9A9A9A" skin="#E8B98F" mood="angry" anim="point" />
        <Reactor position={[1.8, 0, -2]} glowAmount={0.1} />
      </Stage>
      <div style={{ position: "absolute", top: 360, left: 90, opacity: pop(f, 3), scale: String(0.4 + 0.6 * pop(f, 3)) }}>
        <div style={{ background: "#FBF6EE", color: T.ink, fontFamily: serif, fontWeight: 900, fontSize: 84, padding: "18px 40px", borderRadius: "50px 50px 50px 8px", boxShadow: "0 16px 34px rgba(0,0,0,0.4)" }}>✋ ¡Para ya!</div>
      </div>
      <div style={{ position: "absolute", top: 520, right: 150, fontSize: 110, opacity: pop(f, 10), rotate: `${Math.sin(f / 2) * 10}deg` }}>💢</div>
    </AbsoluteFill>
  );
};

// 12. He ignores it and keeps working.
const Ignore: React.FC = () => {
  const f = useCurrentFrame();
  const turned = f >= 16;
  return (
    <AbsoluteFill>
      <Stage cam={[0.5, 1.9, 6.2]} look={[-0.3, 1.1, 0]}>
        <Reactor position={[0, 0, -0.9]} shake={turned ? 0.3 : 0} glowAmount={0.2} />
        <Toy position={[0, 0, 0.55]} rotY={interpolate(f, [4, 16], [0, Math.PI], clamp)} {...NAKAMURA} mood="happy" anim={turned ? "work" : "shrug"} wrench />
        {turned ? <Sparks origin={[0, 1.1, -0.25]} start={16} loop={14} count={10} seed="ig" /> : null}
        <Toy position={[-1.1, 0, 1.3]} rotY={0.6} shirt="#3F4A55" tie={T.red} hair="#9A9A9A" skin="#E8B98F" mood="angry" anim="point" scale={0.8} />
      </Stage>
      <Centered top={350}>
        <Pill bg={T.beige} color={T.ink} p={pop(f, 18)}>
          😎 Ni caso
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

// 13. 1993: the machine starts glowing blue.
const Year1993: React.FC = () => {
  const f = useCurrentFrame();
  const cam = lerp3([0, 1.6, 4.3], [0, 1.3, 2.9], ramp(f, 0, 45));
  return (
    <AbsoluteFill>
      <Stage cam={cam} look={[0, 1.15, 0]} ambient={0.6}>
        <Reactor glow={BLUE} glowAmount={ramp(f, 0, 30)} shake={0.6} />
      </Stage>
      <BigYear year={1993} at={2} />
    </AbsoluteFill>
  );
};

// 14. The first bright blue LED: blue floods everything, he jumps.
const BlueOn: React.FC = () => {
  const f = useCurrentFrame();
  const on = interpolate(f, [4, 8, 12], [0, 1.4, 1], clamp);
  return (
    <AbsoluteFill>
      <Stage cam={orbit(0.3 - f * 0.01, 6.4, 2.0)} look={[-0.3, 1.3, 0]} ambient={0.55}>
        <Led3D color={BLUE} on={on} scale={1.3} />
        <Toy position={[-1.2, 0, 0.7]} rotY={0.6} {...NAKAMURA} mood="happy" anim={f > 8 ? "jump" : "idle"} />
        {f > 8 ? <Confetti /> : null}
      </Stage>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${BLUE} 0%, transparent 70%)`, opacity: interpolate(f, [4, 8, 22], [0, 0.75, 0], clamp), pointerEvents: "none" }} />
      <Centered top={350}>
        <Pill bg={BLUE} p={pop(f, 10)}>
          🔵 ¡Por fin!
        </Pill>
      </Centered>
    </AbsoluteFill>
  );
};

// 15. The Nobel medal.
const NobelMedal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={[0, 1.6, 4.4]} look={[0, 1.6, 0]} floor={null}>
        <Medal position={[0, 1.4, 0]} spin={f * 0.09} scale={1.45} />
        <Confetti />
      </Stage>
      <Centered top={350}>
        <Pill bg={T.beige} color={T.ink} size={48} p={pop(f, 2)}>
          🏅 Premio Nobel de Física
        </Pill>
      </Centered>
      <BigYear year={2014} top={1110} at={8} />
    </AbsoluteFill>
  );
};

// 16. Akasaki, Nakamura and Amano share the prize.
const Podium: React.FC = () => {
  const f = useCurrentFrame();
  const people = [
    { x: -0.95, who: AKASAKI, name: "Akasaki", at: 4 },
    { x: 0, who: NAKAMURA, name: "Nakamura", at: 8 },
    { x: 0.95, who: AMANO, name: "Amano", at: 12 },
  ];
  return (
    <AbsoluteFill>
      <Stage cam={[0, 2.0, 7.4]} look={[0, 1.3, 0]}>
        <mesh position={[0, 0.175, 0]}>
          <boxGeometry args={[3.4, 0.35, 1.2]} />
          <meshStandardMaterial color={T.beige} roughness={0.6} />
        </mesh>
        {people.map((p, i) => (
          <group key={p.name}>
            <Toy position={[p.x, 0.35, 0]} {...p.who} mood="happy" anim={i === 1 ? "jump" : "wave"} phase={i * 6} scale={0.9} />
            <mesh position={[p.x, 0.35 + 0.72, 0.3]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 0.03, 24]} />
              <meshStandardMaterial color="#E2B33C" metalness={0.5} roughness={0.3} emissive="#5A3E00" emissiveIntensity={0.4} />
            </mesh>
          </group>
        ))}
        <Confetti />
      </Stage>
      {people.map((p) => (
        <div key={p.name} style={{ position: "absolute", top: 560, left: 540 + (p.x / 1.5) * 540 - 150, width: 300, display: "flex", justifyContent: "center" }}>
          <Pill bg={p.name === "Nakamura" ? BLUE : T.wine} size={36} p={pop(f, p.at)}>
            {p.name}
          </Pill>
        </div>
      ))}
    </AbsoluteFill>
  );
};

// 17. A city lit with blue and white LEDs.
const LightCity: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 40);
  const cam = lerp3([0, 1.0, 7.2], [0, 2.6, 8.2], t);
  const look = lerp3([0, 1.3, -2], [0, 2.8, -3.5], t);
  const lits = ["#9CC8FF", "#FFFFFF", BLUE];
  return (
    <AbsoluteFill>
      <Stage cam={cam} look={look} floor="#1A0A12" ambient={0.5}>
        {TOWERS.map((tw, i) => (
          <Tower key={i} position={tw.p} w={tw.w} h={tw.h} d={tw.d} color="#2A1A22" lit={lits[i % 3]} litAmount={0.2 + 0.7 * ramp(f, 2, 24)} seed={`c${i}`} />
        ))}
        {[-0.9, 0, 0.9].map((x, i) => (
          <Toy key={x} position={[x, 0, 0.8]} {...(i === 1 ? NAKAMURA : SCI[i])} mood="happy" anim="jump" phase={i * 4} scale={0.85} />
        ))}
      </Stage>
    </AbsoluteFill>
  );
};

const scene = (C: React.FC, weight = 1): Shot => ({ kind: "scene", C, weight });

export const TanoLedAzul = makeMarathonVideo({
  voice,
  voiceFolder: "tanosoft-led",
  label: "La historia del LED azul",
  rate: 1.2,
  brand: TANO_BRAND,
  steps: [
    { name: "Gancho", shots: [scene(BlueFails, 1.5), scene(LedLineup, 1.1), scene(ScientistsSad, 0.8), scene(Years, 1.0)] },
    { name: "Luz blanca", shots: [scene(RgbMix), scene(DarkDevices)] },
    { name: "Empresas", shots: [scene(BigCompanies, 1.3), scene(LabBoom, 0.9)] },
    { name: "Nakamura", shots: [scene(SmallCompany, 1.4), scene(Repair), scene(DayNight, 0.7)] },
    { name: "Jefe", shots: [scene(Boss), scene(Ignore)] },
    { name: "Éxito", shots: [scene(Year1993, 0.55), scene(BlueOn, 1.0), scene(NobelMedal, 0.8), scene(Podium, 1.0)] },
    { name: "Cierre", shots: [scene(LitDevices, 0.6), scene(LightCity, 0.6), scene(TanoOutro, 3.7)] },
  ],
});
