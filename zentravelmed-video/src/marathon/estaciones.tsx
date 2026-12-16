// Zen Travel Medellín · «¿Por qué en Colombia no hay estaciones?» (2026-12-16). Tema sorpresa.
// Prompt maestro de retención: gancho de pregunta → bucle (al final, calendario de estaciones para viajar)
// → el mito de la distancia al sol → la inclinación de la Tierra (demostración 3D) → Colombia en la cintura
// del planeta → la prueba de la duración del día → promesa a mitad (nieve en Colombia) → invierno = lluvias
// → recompensa cumplida (la altura) → giro (las estaciones se viajan) → calendario para captura →
// pregunta de comentarios + seguir + contacto.
// STYLE A · juguetes 3D: globo terráqueo 3D con los continentes reales (world-atlas pintado en un canvas),
// sol que alumbra, órbita, montaña con pisos térmicos, muñequitos; fotos reales de Wikimedia encima.
import React, { useMemo } from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { geoEquirectangular, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import * as THREE from "three";
import { Logo } from "../components/Logo";
import { sans, serif } from "../fonts";
import voice from "../voiceover-zen-estaciones.json";
import { pop } from "../tanosoft/gitgithub";
import { Confetti, orbit, Sparks, Toy, V3 } from "../tanosoft/led/kit3d";
import { GiftBox, World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo } from "../tanosoft/serie/SerieTemplate";
import type { SerieShot } from "../tanosoft/serie/SerieTemplate";
import { ZEN, ZenContact } from "./brand";

const RATE = 1.2;
const DIR = "zen-estaciones";
const TILT = (23.44 * Math.PI) / 180;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = "#0B2E1A";
const SNOW = "#EAF4FF";
const SUN = "#FFC93C";

// ---------- Voice timing ----------
type VW = { w: string; start: number; end: number };
const WORDS = voice.words as VW[][];
const bare = (w: string) => w.replace(/[¿?¡!.,:;…]/g, "").toLowerCase();
const cutsAt = (i: number, marks: string[]) => {
  const ws = WORDS[i];
  const total = voice.seconds[i] as number;
  const times = [0];
  let j = 1;
  for (const m of marks) {
    while (j < ws.length && bare(ws[j].w) !== m.toLowerCase()) j++;
    times.push(ws[j]?.start ?? total);
    j++;
  }
  times.push(total);
  return times.slice(1).map((t, k) => Math.max(0.4, t - times[k]));
};
const shotsOf = (i: number, cs: React.FC[], marks: string[], extra = 0): SerieShot[] => {
  const w = cutsAt(i, marks);
  w[w.length - 1] += extra;
  return cs.map((C, k) => ({ C, w: w[k] }));
};
// Frame, inside the shot that starts at word `from` (n-th match; "" = start of the scene), where `w` is said.
const wordAt = (i: number, from: string, w: string, nth = 1) => {
  const ws = WORDS[i];
  let a = -1;
  if (from) {
    let c = 0;
    a = ws.findIndex((x) => bare(x.w) === from.toLowerCase() && ++c === nth);
  }
  const b = ws.findIndex((x, k) => k > a && bare(x.w) === w.toLowerCase());
  if (b < 0) return 0;
  return Math.round(((ws[b].start - (a >= 0 ? ws[a].start : 0)) / RATE) * 30);
};

// ---------- Text ----------
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1.02, ...outline(Math.round(size / 12)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.1, ...outline(Math.max(5, Math.round(size / 8))) });
const Center: React.FC<{ top: number; at?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, at = 0, children, style }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", opacity: Math.min(1, p * 1.5), scale: String(0.7 + 0.3 * p), ...style }}>{children}</div>;
};
const Chip: React.FC<{ x: number; y: number; at?: number; bg?: string; color?: string; size?: number; rot?: number; children: React.ReactNode }> = ({ x, y, at = 0, bg = "#FFFFFF", color = INK, size = 50, rot = -2, children }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(p), whiteSpace: "nowrap", fontFamily: sans, fontWeight: 800, fontSize: size, color, background: bg, border: `5px solid ${INK}`, borderRadius: 16, padding: "8px 26px", boxShadow: "0 12px 24px rgba(0,0,0,0.3)" }}>
      {children}
    </div>
  );
};

// ---------- Credits + photos ----------
const CRED: Record<string, string> = {
  otono: "Ed Yourdon · CC BY-SA 2.0 · Wikimedia Commons",
  otono2: "David Joyce · CC BY-SA 2.0 · Wikimedia Commons",
  cerezos: "Manish Prabhune · CC BY-SA 4.0 · Wikimedia Commons",
  cerezos2: "Koujigenba · CC BY-SA 3.0 · Wikimedia Commons",
  esqui: "Pepe Robles · Dominio público · Wikimedia Commons",
  aurora: "El Coleccionista de Instantes · CC BY-SA 2.0 · Wikimedia Commons",
  cartagena2: "Martin St-Amant · CC BY-SA 3.0 · Wikimedia Commons",
  medellin: "Yairlm.27 · CC BY-SA 3.0 · Wikimedia Commons",
  bogota: "Felipe Restrepo Acosta · CC BY-SA 3.0 · Wikimedia Commons",
  ruiz: "Luis Alejandro Bernal Romero · CC BY-SA 2.0 · Wikimedia Commons",
  cocora: "Bernard Gagnon · CC BY-SA 4.0 · Wikimedia Commons",
  madrid: "Javier Pérez Montes · CC BY-SA 4.0 · Wikimedia Commons",
  madrid2: "Snooze123 · CC BY-SA 3.0 · Wikimedia Commons",
};
const CreditText: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 30, right: 30, bottom: 104, fontFamily: sans, fontWeight: 600, fontSize: 21, color: "rgba(255,255,255,0.92)", textShadow: "0 2px 6px #000" }}>📷 {text}</div>
);
const Credit: React.FC<{ k: string | string[] }> = ({ k }) => (
  <CreditText text={(Array.isArray(k) ? k : [k]).map((x) => CRED[x] ?? "Wikimedia Commons").filter((v, i, a) => a.indexOf(v) === i).join("  ·  ")} />
);

// Full-screen real photo with a slow drone-like push.
const PhotoBG: React.FC<{ k: string; pos?: string; zoom?: [number, number]; pan?: number; dark?: number }> = ({ k, pos = "50% 50%", zoom = [1.04, 1.16], pan = 0, dark = 0.45 }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 200], zoom, clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#111" }}>
      <Img src={staticFile(`${DIR}/${k}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, scale: String(s), translate: `${interpolate(f, [0, 200], [0, pan], clamp)}px 0px` }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,${dark}) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 62%, rgba(0,0,0,${dark + 0.15}) 100%)` }} />
      <Credit k={k} />
    </AbsoluteFill>
  );
};
// Printed photo that drops in (white border, shadow, slight tilt).
const Print: React.FC<{ k: string; x: number; y: number; w: number; h: number; rot?: number; at?: number; pos?: string }> = ({ k, x, y, w, h, rot = 0, at = 0, pos = "50% 50%" }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 14);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot + (1 - p) * 12}deg`, scale: String(0.4 + 0.6 * p), opacity: Math.min(1, p * 2), background: "#FFFFFF", padding: 16, boxShadow: "0 24px 50px rgba(0,0,0,0.4)" }}>
      <Img src={staticFile(`${DIR}/${k}.jpg`)} style={{ width: w, height: h, objectFit: "cover", objectPosition: pos, display: "block" }} />
    </div>
  );
};
// Falling snow over anything.
const Snow: React.FC<{ n?: number }> = ({ n = 70 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const sz = 6 + random(`sz${i}`) * 12;
        const y = ((random(`sy${i}`) * 2100 + f * (3 + random(`sv${i}`) * 4)) % 2100) - 100;
        const x = random(`sx${i}`) * 1080 + Math.sin(f / 20 + i) * 20;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: sz, height: sz, borderRadius: "50%", background: "#FFFFFF", opacity: 0.85 }} />;
      })}
    </AbsoluteFill>
  );
};
const Rain: React.FC<{ n?: number }> = ({ n = 90 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const y = ((random(`ry${i}`) * 2200 + f * (34 + random(`rv${i}`) * 14)) % 2200) - 150;
        const x = random(`rx${i}`) * 1180 - 50 - y * 0.12;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 4, height: 70, borderRadius: 2, background: "rgba(220,235,255,0.7)", rotate: "7deg" }} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- 3D: the Earth with real continents ----------
const topo = world as unknown as Topology;
const FEATS = (feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>).features;
const useEarth = () =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 2048;
    c.height = 1024;
    const g = c.getContext("2d") as CanvasRenderingContext2D;
    g.fillStyle = "#2D7DD2";
    g.fillRect(0, 0, 2048, 1024);
    const path = geoPath(geoEquirectangular().scale(2048 / (2 * Math.PI)).translate([1024, 512]), g);
    for (const ft of FEATS) {
      g.beginPath();
      path(ft);
      const n = ft.properties.name;
      g.fillStyle = n === "Colombia" ? "#FFD23F" : n === "Antarctica" || n === "Greenland" ? "#F4F8FF" : "#6CC16A";
      g.fill();
      g.strokeStyle = "rgba(20,60,30,0.35)";
      g.lineWidth = 1.5;
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
// spin = 0 puts longitude −90° toward the camera (+z); Colombia (−74°) faces the camera at spin ≈ −0.28.
const COL_SPIN = -0.28;
const Globe: React.FC<{ position?: V3; r?: number; tilt?: number; spin?: number; axis?: boolean; equator?: number; northGlow?: number }> = ({ position = [0, 0, 0], r = 1, tilt = TILT, spin = 0, axis = true, equator = 0, northGlow = 0 }) => {
  const tex = useEarth();
  return (
    <group position={position} rotation={[0, 0, -tilt]}>
      <group rotation={[0, spin, 0]}>
        <mesh>
          <sphereGeometry args={[r, 64, 48]} />
          <meshStandardMaterial map={tex} roughness={0.85} />
        </mesh>
      </group>
      {axis ? (
        <mesh>
          <cylinderGeometry args={[0.025 * r, 0.025 * r, r * 2.9, 10]} />
          <meshStandardMaterial color="#E23B3B" />
        </mesh>
      ) : null}
      {equator > 0 ? (
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[r * 1.012, 0.03 * r, 10, 120]} />
          <meshBasicMaterial color="#FFE14D" transparent opacity={equator} />
        </mesh>
      ) : null}
      {northGlow > 0 ? (
        <mesh position={[0, r * 0.75, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[r * 0.68, 0.04 * r, 10, 80]} />
          <meshBasicMaterial color="#FF7A3C" transparent opacity={northGlow} />
        </mesh>
      ) : null}
    </group>
  );
};
const Sun3D: React.FC<{ position?: V3; r?: number; light?: number }> = ({ position = [0, 0, 0], r = 1.1, light = 5 }) => {
  const f = useCurrentFrame();
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[r, 40, 30]} />
        <meshBasicMaterial color="#FFD95A" />
      </mesh>
      {[1.12, 1.24].map((k, i) => (
        <mesh key={i} scale={k + Math.sin(f / 6 + i) * 0.03}>
          <sphereGeometry args={[r, 30, 20]} />
          <meshBasicMaterial color={i ? "#FF9F1C" : "#FFC93C"} transparent opacity={i ? 0.35 : 0.6} depthWrite={false} />
        </mesh>
      ))}
      <pointLight intensity={light} decay={0} color="#FFF4DA" />
    </group>
  );
};
// Orbit ring (top view, flat on the xz plane).
const Ring: React.FC<{ R: number; color?: string }> = ({ R, color = "#FFFFFF" }) => (
  <mesh rotation-x={Math.PI / 2}>
    <torusGeometry args={[R, 0.025, 8, 160]} />
    <meshBasicMaterial color={color} transparent opacity={0.45} />
  </mesh>
);

// Mountain with the "pisos térmicos": warm, temperate, cold, páramo, snow.
const BANDS = [
  { c: "#E8A23A", h: 0.9 },
  { c: "#58B04A", h: 1.0 },
  { c: "#2F7D46", h: 1.0 },
  { c: "#8C9A5A", h: 0.8 },
  { c: SNOW, h: 0.9 },
];
const MT_H = BANDS.reduce((a, b) => a + b.h, 0);
const MT_R = 3.1;
const rAt = (y: number) => MT_R * (1 - y / (MT_H + 0.25));
const Mountain: React.FC<{ grow?: number }> = ({ grow = 1 }) => {
  let y0 = 0;
  return (
    <group scale={[1, Math.max(0.01, grow), 1]}>
      {BANDS.map((b, i) => {
        const y = y0;
        y0 += b.h;
        return (
          <mesh key={i} position={[0, y + b.h / 2, 0]}>
            <cylinderGeometry args={[rAt(y + b.h), rAt(y), b.h, 7, 1]} />
            <meshStandardMaterial color={b.c} roughness={0.9} flatShading />
          </mesh>
        );
      })}
    </group>
  );
};

// ---------- Characters ----------
const ANA = { shirt: "#FF6B4A", hair: "#3A2618", skin: "#C98B5E" } as const;
const LUIS = { shirt: "#2B6CB0", hair: "#1B1B1F", skin: "#E7B58C" } as const;

// ============ Shots ============
// 0 · Gancho
const HookTitle: React.FC = () => (
  <AbsoluteFill>
    <PhotoBG k="otono" pos="50% 60%" dark={0.6} />
    <Center top={440} at={0}>
      <div style={{ ...big(112) }}>¿Por qué en</div>
      <div style={{ ...big(138, ZEN.lime) }}>Colombia</div>
      <div style={{ ...big(112) }}>no hay estaciones?</div>
    </Center>
  </AbsoluteFill>
);
const HookCollage: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#1E2F4A 0%,#3A5F86 100%)" }}>
    <Print k="madrid" x={330} y={520} w={480} h={380} rot={-5} at={0} pos="50% 40%" />
    <Chip x={330} y={760} at={2} size={56} bg={SNOW} rot={-4}>❄️ invierno</Chip>
    <Print k="otono2" x={760} y={780} w={460} h={340} rot={4} at={wordAt(0, "invierno", "otoño") - 3} />
    <Chip x={760} y={990} at={wordAt(0, "invierno", "otoño") - 1} size={56} bg="#FFB347" rot={3}>🍂 otoño</Chip>
    <Print k="cerezos2" x={400} y={1110} w={480} h={340} rot={-2} at={wordAt(0, "invierno", "primavera") - 3} />
    <Chip x={400} y={1320} at={wordAt(0, "invierno", "primavera") - 1} size={56} bg="#FFC7DA" rot={-3}>🌸 primavera</Chip>
    <Snow n={30} />
    <Credit k={["madrid", "otono2", "cerezos2"]} />
  </AbsoluteFill>
);
const HookPeliculas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(0.2 + f * 0.006, 5.2, 1.7)} look={[0, 1.75, 0]}>
        <Toy position={[0, 0, 0]} rotY={0.1} scale={1.35} {...ANA} mood="shock" anim="shrug" />
        <Sun3D position={[2.4, 3.6, -2.5]} r={0.7} light={1.5} />
      </World>
      <Center top={440} at={2}>
        <div style={{ ...label(70) }}>¿como en las películas?</div>
      </Center>
      <Chip x={540} y={1270} at={8} size={60} bg={ZEN.lime}>en Colombia: ☀️ 🌧️ ☀️ 🌧️</Chip>
    </AbsoluteFill>
  );
};

// 1 · Bucle
const Explico: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="azul" floor={null} cam={[0, 0.2, 5.4]} look={[0, 0.1, 0]}>
        <Globe spin={COL_SPIN + f * 0.02} equator={0} />
      </World>
      <Center top={440}>
        <div style={{ ...label(74) }}>te lo explico fácil 👇</div>
      </Center>
    </AbsoluteFill>
  );
};
const BucleCal: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(f * 0.015, 7.2, 2.4)} look={[0, 1.6, 0]}>
        <GiftBox position={[0, 0, 0]} scale={1.3} wiggle />
        <Sparks origin={[0, 1.4, 0]} loop={18} count={10} color="#FFFFFF" seed="bc" speed={0.04} />
      </World>
      <Center top={440} at={2}>
        <div style={{ ...label(62) }}>al final:</div>
        <div style={{ ...big(96, ZEN.lime) }}>tu calendario</div>
        <div style={{ ...label(56) }}>para vivir cada estación 🗓️</div>
      </Center>
    </AbsoluteFill>
  );
};

// 2 · El mito
const Mito: React.FC = () => {
  const f = useCurrentFrame();
  const near = interpolate(f, [10, 70], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <World env="noche" floor={null} ambient={0.35} cam={[0, 0.8, 12]} look={[0, -0.6, 0]}>
        <Sun3D position={[-1.5, -0.4, 0]} r={1.1} />
        <Globe position={[2.6 - near * 0.9, -0.4, 0]} r={0.55} spin={f * 0.03} />
      </World>
      <Center top={440} at={2}>
        <div style={{ ...label(66) }}>¿es por la distancia</div>
        <div style={{ ...big(110, SUN) }}>al sol?</div>
      </Center>
      <Chip x={540} y={1260} at={30} size={58} bg="#FFFFFF" rot={2}>más cerca = más calor… ¿seguro? 🤔</Chip>
    </AbsoluteFill>
  );
};
const Enero: React.FC = () => {
  const f = useCurrentFrame();
  // Elliptical orbit (exaggerated); January = closest point, at the bottom (toward the camera).
  const a = interpolate(f, [0, 60], [Math.PI * 0.9, Math.PI / 2], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const pos: V3 = [Math.cos(a) * 2.1, 0, Math.sin(a) * 3.4];
  return (
    <AbsoluteFill>
      <World env="noche" floor={null} ambient={0.3} cam={[0, 10, 7.5]} look={[0, 0, 0.6]}>
        <Sun3D position={[0, 0, 1.3]} r={0.8} />
        <group scale={[2.1, 1, 3.4]}>
          <Ring R={1} />
        </group>
        <Globe position={pos} r={0.6} spin={f * 0.05} />
      </World>
      <Chip x={540} y={1300} at={wordAt(2, "pero", "enero") - 4} size={64} bg={ZEN.lime} rot={-3}>ENERO</Chip>
      <Center top={440} at={wordAt(2, "pero", "cerca") - 4}>
        <div style={{ ...label(64) }}>la Tierra, más cerca del sol 📍</div>
      </Center>
    </AbsoluteFill>
  );
};
const Europa: React.FC = () => (
  <AbsoluteFill>
    <PhotoBG k="madrid2" pos="50% 50%" />
    <Snow />
    <Center top={440} at={2}>
      <div style={{ ...label(60) }}>enero en Europa:</div>
      <div style={{ ...big(120, SNOW) }}>pleno invierno</div>
    </Center>
    <Chip x={540} y={1220} at={14} size={54} bg="#FF5A4E" color="#FFFFFF" rot={-4}>❌ no es la distancia</Chip>
  </AbsoluteFill>
);

// 3 · La inclinación
const Tilt: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [6, 40], [0, TILT], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  const deg = Math.round((t * 180) / Math.PI);
  return (
    <AbsoluteFill>
      <World env="noche" floor={null} ambient={0.9} cam={[0, 0.3, 5.6]} look={[0, 0, 0]}>
        <Globe tilt={t} spin={COL_SPIN + f * 0.03} />
        <mesh>
          <cylinderGeometry args={[0.012, 0.012, 3.4, 6]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.5} />
        </mesh>
      </World>
      <Center top={440} at={0}>
        <div style={{ ...label(66) }}>la Tierra está</div>
        <div style={{ ...big(120, ZEN.lime) }}>inclinada</div>
      </Center>
      <div style={{ position: "absolute", left: 700, top: 760, ...big(110, "#FF8A65"), opacity: interpolate(f, [8, 16], [0, 1], clamp) }}>{deg}°</div>
    </AbsoluteFill>
  );
};
const OrbitShot: React.FC = () => {
  const f = useCurrentFrame();
  const sw = wordAt(3, "y", "otros");
  // Start with Earth on the left (north tilted toward the sun = northern summer), move half an orbit.
  const a = interpolate(f, [0, sw + 10], [Math.PI, 2 * Math.PI], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const pos: V3 = [Math.cos(a) * 2.5, 0, Math.sin(a) * 3.3];
  const southPhase = f > sw;
  return (
    <AbsoluteFill>
      <World env="noche" floor={null} ambient={0.22} cam={[0, 3.4, 10.5]} look={[0, -0.2, 0]}>
        <Sun3D r={0.7} />
        <group scale={[2.5, 1, 3.3]}>
          <Ring R={1} />
        </group>
        <Globe position={pos} r={0.8} spin={f * 0.06} />
      </World>
      <Center top={440} at={southPhase ? sw : wordAt(3, "y", "norte") - 3} style={{ ...label(66, southPhase ? "#7FD1FF" : "#FFB86B") }}>
        {southPhase ? "unos meses mira el SUR ☀️" : "unos meses el NORTE mira al sol ☀️"}
      </Center>
    </AbsoluteFill>
  );
};

// 4 · El norte
const Verano: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(-0.3 + f * 0.01, 5.0, 1.8)} look={[0, 1.75, 0]}>
        <Toy position={[0, 0, 0]} scale={1.3} {...LUIS} mood="happy" anim="jump" />
        <Sun3D position={[-2.2, 3.8, -3]} r={0.8} light={1.2} />
      </World>
      <Center top={440} at={wordAt(4, "", "verano") - 6}>
        <div style={{ ...big(130, "#FF7A3C") }}>VERANO ☀️</div>
      </Center>
      <Chip x={540} y={1240} at={wordAt(4, "", "largos") - 4} size={58} bg="#FFFFFF">días largos y calientes</Chip>
    </AbsoluteFill>
  );
};
const Invierno: React.FC = () => (
  <AbsoluteFill>
    <PhotoBG k="madrid" pos="50% 35%" />
    <Snow n={110} />
    <Chip x={540} y={420} at={0} size={58} bg="#FFFFFF" rot={2}>6 meses después…</Chip>
    <Center top={1080} at={wordAt(4, "seis", "invierno") - 6}>
      <div style={{ ...big(130, SNOW) }}>INVIERNO ❄️</div>
    </Center>
    <Chip x={540} y={1300} at={wordAt(4, "seis", "cortos") - 4} size={54} bg="#BFE3FF">días cortos y fríos</Chip>
  </AbsoluteFill>
);

// 5 · Colombia
const Cintura: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 40], [7.5, 3.6], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  return (
    <AbsoluteFill>
      <World env="azul" floor={null} cam={[0.1, 0.1, z]} look={[0, 0.05, 0]}>
        <Globe tilt={0} spin={COL_SPIN} axis={false} equator={interpolate(f, [wordAt(5, "", "ecuador") - 8, wordAt(5, "", "ecuador")], [0, 1], clamp)} />
      </World>
      <Center top={440} at={wordAt(5, "", "cintura") - 6}>
        <div style={{ ...label(66) }}>Colombia está en la</div>
        <div style={{ ...big(120, ZEN.lime) }}>cintura del planeta</div>
      </Center>
      <Chip x={540} y={1270} at={wordAt(5, "", "ecuador") - 2} size={56} bg="#FFE14D">línea del ecuador</Chip>
    </AbsoluteFill>
  );
};
const SolIgual: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.PI + f * 0.035;
  const pos: V3 = [Math.cos(a) * 2.5, 0, Math.sin(a) * 3.3];
  return (
    <AbsoluteFill>
      <World env="noche" floor={null} ambient={0.25} cam={[0, 3.4, 10.5]} look={[0, -0.2, 0]}>
        <Sun3D r={0.7} />
        <group scale={[2.5, 1, 3.3]}>
          <Ring R={1} />
        </group>
        <Globe position={pos} r={0.8} spin={f * 0.06} equator={1} />
      </World>
      <Center top={440} at={2}>
        <div style={{ ...label(64) }}>el sol pega casi igual</div>
        <div style={{ ...big(116, SUN) }}>todo el año</div>
      </Center>
    </AbsoluteFill>
  );
};

// 6 · La prueba: day length
const DayBar: React.FC<{ y: number; at: number; city: string; long: number; short: number; color: string }> = ({ y, at, city, long, short, color }) => {
  const f = useCurrentFrame();
  const row = (h: number, k: number, txt: string, icon: string) => {
    const g = interpolate(f, [at + k * 14, at + k * 14 + 22], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 18 }}>
        <div style={{ fontSize: 54, width: 70 }}>{icon}</div>
        <div style={{ position: "relative", width: 640, height: 74, background: "#1B2A4A", borderRadius: 14, border: `5px solid ${INK}`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(h / 24) * 100 * g}%`, background: color }} />
          <div style={{ position: "absolute", right: 16, top: 8, fontFamily: sans, fontWeight: 800, fontSize: 44, color: "#FFFFFF" }}>{txt}</div>
        </div>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", left: 90, top: y, opacity: pop(f, at) }}>
      <div style={{ ...label(64) }}>{city}</div>
      {row(long, 0, `${Math.floor(long)} h ${Math.round((long % 1) * 60)} min`, "☀️")}
      {row(short, 1, `${Math.floor(short)} h ${Math.round((short % 1) * 60)} min`, "🌙")}
    </div>
  );
};
const Prueba: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="atardecer" floor={null} cam={[0, 0.2, 5.4]} look={[0, 0.8, 0]}>
        <Globe spin={-1.4 + f * 0.02} />
      </World>
      <Center top={440} at={0}>
        <div style={{ ...big(130, ZEN.lime) }}>la prueba</div>
        <div style={{ ...label(56) }}>¿cuánto dura el día? ⏱️</div>
      </Center>
    </AbsoluteFill>
  );
};
const Madrid: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#2A3F6B 0%,#4E6FA8 100%)" }}>
    <Print k="madrid2" x={540} y={470} w={760} h={420} rot={-3} at={0} />
    <DayBar y={760} at={wordAt(6, "en", "largo") - 4} city="Madrid" long={15.07} short={9.28} color="#FF9F43" />
    <Chip x={540} y={1300} at={wordAt(6, "en", "nueve")} size={56} bg="#FF5A4E" color="#FFFFFF" rot={-2}>¡casi 6 horas de diferencia!</Chip>
    <Credit k="madrid2" />
  </AbsoluteFill>
);
const Bogota: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg,#1F5B3A 0%,#3E8E5B 100%)" }}>
    <Print k="bogota" x={540} y={470} w={760} h={420} rot={2} at={0} />
    <DayBar y={760} at={6} city="Bogotá" long={12.4} short={11.85} color={ZEN.lime} />
    <Chip x={540} y={1300} at={wordAt(6, "en", "media", 2) - 2} size={56} bg={ZEN.lime} rot={2}>¡apenas media hora!</Chip>
    <Credit k="bogota" />
  </AbsoluteFill>
);

// 7 · Promesa a mitad
const Porque: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="rosa" cam={orbit(0.3 + f * 0.01, 4.8, 1.7)} look={[0, 1.75, 0]}>
        <Toy position={[0, 0, 0]} scale={1.35} {...ANA} mood="shock" anim="shake" />
      </World>
      <Center top={440} at={2}>
        <div style={{ ...label(62) }}>¿y por qué aquí decimos</div>
        <div style={{ ...big(104, "#FFFFFF") }}>«invierno» y «verano»?</div>
      </Center>
    </AbsoluteFill>
  );
};
const Promesa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(f * 0.015, 7.2, 2.4)} look={[0, 1.6, 0]}>
        <GiftBox position={[0, 0, 0]} scale={1.4} wiggle />
        <Sparks origin={[0, 1.5, 0]} loop={16} count={12} color={SNOW} seed="pr" speed={0.04} />
      </World>
      <Snow n={40} />
      <Center top={440} at={wordAt(7, "quédate", "nieve") - 8}>
        <div style={{ ...label(60) }}>en Colombia sí puedes</div>
        <div style={{ ...big(120, SNOW) }}>ver nieve ❄️</div>
      </Center>
      <Chip x={540} y={1260} at={wordAt(7, "quédate", "cómo") - 4} size={58} bg={ZEN.lime} rot={-3}>ya te digo cómo 👀</Chip>
    </AbsoluteFill>
  );
};

// 8 · Lluvias
const Lluvia: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="calle" cam={orbit(-0.2 + f * 0.008, 5.0, 1.7)} look={[0, 1.75, 0]}>
        <Toy position={[0, 0, 0]} scale={1.35} {...LUIS} mood="sad" anim="idle" />
        <group position={[0.42, 2.25, 0]}>
          <mesh>
            <coneGeometry args={[1.0, 0.45, 16, 1, true]} />
            <meshStandardMaterial color="#E23B6B" side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, -0.6, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.3, 6]} />
            <meshStandardMaterial color="#333" />
          </mesh>
        </group>
      </World>
      <Rain />
      <Chip x={540} y={470} at={wordAt(8, "", "invierno") - 2} size={60} bg="#7FC8FF" rot={-2}>«invierno» = lluvias ☔</Chip>
      <Chip x={540} y={590} at={wordAt(8, "", "verano") - 2} size={60} bg="#FFD23F" rot={2}>«verano» = temporada seca ☀️</Chip>
    </AbsoluteFill>
  );
};
const MESES = ["E", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const CalLluvias: React.FC = () => {
  const f = useCurrentFrame();
  const a1 = wordAt(8, "en", "marzo") - 4;
  const a2 = wordAt(8, "en", "septiembre") - 4;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg,#2B5D8A 0%,#5D93C2 100%)" }}>
      <Center top={440} at={0}>
        <div style={{ ...label(60) }}>región andina:</div>
        <div style={{ ...big(78, "#BFE3FF"), whiteSpace: "nowrap" }}>2 temporadas de lluvia</div>
      </Center>
      <div style={{ position: "absolute", left: 90, top: 720, width: 900, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 20 }}>
        {MESES.map((m, i) => {
          const wet = (i >= 2 && i <= 4) || (i >= 8 && i <= 10);
          const on = wet ? pop(f, (i <= 4 ? a1 : a2) + (i % 3) * 4) : 0;
          return (
            <div key={i} style={{ height: 230, borderRadius: 20, border: `6px solid ${INK}`, background: on > 0.5 ? "#1F6FB8" : "#F4EBDD", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 20px rgba(0,0,0,0.25)" }}>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: on > 0.5 ? "#FFFFFF" : INK }}>{m}</div>
              <div style={{ fontSize: 66, scale: String(wet ? on : 1) }}>{wet ? "🌧️" : "☀️"}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// 9 · Lo prometido: altitude
const Altimetro: React.FC<{ m: number; at: number }> = ({ m, at }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + 20], [0, m], clamp));
  return (
    <div style={{ position: "absolute", left: 40, top: 230, opacity: pop(f, at), background: "rgba(11,46,26,0.85)", border: "5px solid #FFFFFF", borderRadius: 18, padding: "10px 22px", textAlign: "center" }}>
      <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 28, color: "#FFFFFF" }}>altura ⛰️</div>
      <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 58, color: ZEN.lime }}>{v.toLocaleString("es-CO")} m</div>
    </div>
  );
};
const Abre: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 22], [0, 1], clamp);
  const grow = interpolate(f, [26, 60], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  return (
    <AbsoluteFill>
      <World env="azul" cam={orbit(0.2 + f * 0.01, 9.5, 3.0)} look={[0, 2.1, 0]}>
        {grow < 0.05 ? <GiftBox position={[0, 0, 2]} scale={1.3} open={o} /> : null}
        <Mountain grow={grow} />
        {grow > 0.9 ? <Confetti count={30} area={5} top={6} /> : null}
      </World>
      <Center top={440} at={0}>
        <div style={{ ...label(58) }}>en Colombia el clima depende</div>
        <div style={{ ...big(126, ZEN.lime) }}>de la altura</div>
      </Center>
    </AbsoluteFill>
  );
};
const Piso: React.FC<{ k: string; m: number; title: string; sub: string; color: string; pos?: string; snow?: boolean }> = ({ k, m, title, sub, color, pos, snow }) => (
  <AbsoluteFill>
    <PhotoBG k={k} pos={pos} />
    {snow ? <Snow n={50} /> : null}
    <Altimetro m={m} at={2} />
    <Center top={1040} at={4}>
      <div style={{ ...big(112, color) }}>{title}</div>
      <div style={{ ...label(54) }}>{sub}</div>
    </Center>
  </AbsoluteFill>
);
const Cartagena: React.FC = () => <Piso k="cartagena2" m={0} title="Cartagena" sub="calor todo el año 🌡️" color="#FFB347" />;
const Medellin: React.FC = () => <Piso k="medellin" m={1500} title="Medellín" sub="la eterna primavera 🌸" color={ZEN.lime} />;
const BogotaFria: React.FC = () => <Piso k="bogota" m={2600} title="Bogotá" sub="fría 🧥" color="#BFE3FF" />;
const Nevado: React.FC = () => <Piso k="ruiz" m={5300} title="los nevados" sub="nieve todo el año ❄️" color={SNOW} pos="50% 30%" snow />;

// 10 · El giro
const SeViajan: React.FC = () => (
  <AbsoluteFill>
    <PhotoBG k="cocora" pos="50% 50%" dark={0.55} />
    <Center top={440} at={0}>
      <div style={{ ...label(60) }}>en Colombia las estaciones</div>
      <div style={{ ...label(60) }}>no se esperan…</div>
    </Center>
    <Center top={660} at={wordAt(10, "", "viajan") - 4}>
      <div style={{ ...big(170, ZEN.lime), rotate: "-3deg" }}>¡se viajan!</div>
    </Center>
  </AbsoluteFill>
);
const Sube: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [4, 200], [0.02, 0.86], clamp);
  const y = t * MT_H;
  const r = rAt(y) + 0.05;
  const ang = 0.35;
  return (
    <AbsoluteFill>
      <World env="azul" cam={[0.6, 2.8, 10]} look={[0, 2.2, 0]}>
        <Mountain />
        <Toy position={[Math.sin(ang) * r, y, Math.cos(ang) * r]} rotY={Math.PI + ang} scale={0.5} {...ANA} anim="walk" mood="happy" />
      </World>
      {t > 0.7 ? <Snow n={40} /> : null}
      <Center top={440} at={0}>
        <div style={{ ...label(62) }}>subes la montaña y pasas</div>
        <div style={{ ...big(110, "#FFFFFF") }}>
          <span style={{ color: "#FFB347" }}>☀️ verano</span> → <span style={{ color: SNOW }}>❄️</span>
        </div>
      </Center>
    </AbsoluteFill>
  );
};

// 11 · Calendario (regalo)
const CAL = [
  { k: "cerezos", e: "🌸", t: "Cerezos en Japón", m: "finales de marzo y abril", c: "#FFC7DA" },
  { k: "esqui", e: "⛷️", t: "Esquí en Argentina", m: "julio a septiembre", c: "#BFE3FF" },
  { k: "otono2", e: "🍂", t: "Otoño en Nueva York", m: "octubre y noviembre", c: "#FFB347" },
  { k: "aurora", e: "🌌", t: "Auroras en Noruega", m: "septiembre a marzo", c: "#8CF5B0" },
];
const CalTitle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(f * 0.02, 7.2, 2.4)} look={[0, 1.6, 0]}>
        <GiftBox position={[0, 0, 0]} scale={1.3} open={interpolate(f, [2, 18], [0, 1], clamp)} />
        <Confetti count={30} area={4} top={5} />
      </World>
      <Center top={440} at={2}>
        <div style={{ ...label(62) }}>aquí está</div>
        <div style={{ ...big(120, ZEN.lime) }}>tu calendario 🗓️</div>
      </Center>
    </AbsoluteFill>
  );
};
const CalItem: React.FC<{ n: number }> = ({ n }) => {
  const c = CAL[n];
  return (
    <AbsoluteFill>
      <PhotoBG k={c.k} pos="50% 50%" />
      {n === 1 ? <Snow n={40} /> : null}
      <Center top={440} at={0}>
        <div style={{ ...big(104, c.c) }}>
          {c.e} {c.t}
        </div>
      </Center>
      <Chip x={540} y={1270} at={8} size={66} bg={c.c} rot={-3}>
        🗓️ {c.m}
      </Chip>
    </AbsoluteFill>
  );
};
const Cal0: React.FC = () => <CalItem n={0} />;
const Cal1: React.FC = () => <CalItem n={1} />;
const Cal2: React.FC = () => <CalItem n={2} />;
const Cal3: React.FC = () => <CalItem n={3} />;
const Captura: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.greenDark} 0%, ${ZEN.green} 100%)` }}>
      <Center top={270} at={0}>
        <div style={{ ...big(72, ZEN.lime), whiteSpace: "nowrap" }}>Calendario de estaciones</div>
      </Center>
      <div style={{ position: "absolute", left: 50, right: 50, top: 400, display: "flex", flexDirection: "column", gap: 22 }}>
        {CAL.map((c, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, background: "#FFFFFF", borderRadius: 22, border: `5px solid ${INK}`, padding: 14, opacity: pop(f, 4 + i * 6), boxShadow: "0 10px 20px rgba(0,0,0,0.3)" }}>
            <Img src={staticFile(`${DIR}/${c.k}.jpg`)} style={{ width: 210, height: 170, objectFit: "cover", borderRadius: 14 }} />
            <div>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 46, color: INK }}>
                {c.e} {c.t}
              </div>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#2F7D46" }}>{c.m}</div>
            </div>
          </div>
        ))}
      </div>
      <Chip x={540} y={1330} at={wordAt(11, "auroras", "tómale") - 4} size={64} bg={ZEN.lime} rot={-3}>📸 ¡tómale captura!</Chip>
      <Credit k={CAL.map((c) => c.k)} />
    </AbsoluteFill>
  );
};

// 12 · Pregunta
const Pregunta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.2 + f * 0.008, 4.8, 1.7)} look={[0, 1.75, 0]}>
        <Toy position={[0, 0, 0]} scale={1.35} {...LUIS} mood="happy" anim="point" />
      </World>
      <Center top={440} at={2}>
        <div style={{ ...label(60) }}>si pudieras vivir</div>
        <div style={{ ...big(116, ZEN.lime) }}>UNA sola estación…</div>
        <div style={{ ...label(60) }}>¿cuál escogerías?</div>
      </Center>
    </AbsoluteFill>
  );
};
const Opciones: React.FC = () => {
  const f = useCurrentFrame();
  const opts = [
    { k: "madrid", t: "❄️ nieve" },
    { k: "cerezos2", t: "🌸 cerezos" },
    { k: "otono2", t: "🍂 otoño" },
    { k: "aurora", t: "🌌 auroras" },
  ];
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, #1E3A5F 0%, #3B6EA5 100%)` }}>
      <div style={{ position: "absolute", left: 50, right: 50, top: 260, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
        {opts.map((o, i) => {
          const p = pop(f, i * 5);
          const hi = Math.floor(f / 18) % 4 === i;
          return (
            <div key={i} style={{ position: "relative", height: 470, borderRadius: 26, overflow: "hidden", border: `7px solid ${hi ? ZEN.lime : "#FFFFFF"}`, scale: String(p * (hi ? 1.03 : 1)), boxShadow: "0 14px 30px rgba(0,0,0,0.4)" }}>
              <Img src={staticFile(`${DIR}/${o.k}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 18, textAlign: "center", ...label(58) }}>{o.t}</div>
            </div>
          );
        })}
      </div>
      <Chip x={540} y={1310} at={wordAt(12, "nieve", "comentarios") - 6} size={58} bg={ZEN.lime}>te leo en los comentarios 👇</Chip>
      <Credit k={opts.map((o) => o.k)} />
    </AbsoluteFill>
  );
};

// 13 · Cierre
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" floor={null} cam={[0, 0.3, 5.6]} look={[0, 0.9, 0]}>
        <Globe spin={COL_SPIN + f * 0.03} />
      </World>
      <Center top={440} at={0}>
        <div style={{ ...big(130, "#FFFFFF") }}>¡síguenos!</div>
        <div style={{ ...label(54) }}>más curiosidades del mundo 🌍</div>
      </Center>
    </AbsoluteFill>
  );
};
const Contacto: React.FC = () => (
  <AbsoluteFill style={{ background: `linear-gradient(180deg, ${ZEN.greenDark} 0%, ${ZEN.green} 100%)` }}>
    <ZenContact />
  </AbsoluteFill>
);

// Corner mark.
const ZenBug: React.FC = () => (
  <div style={{ position: "absolute", left: 40, top: 110, display: "flex", alignItems: "center", gap: 14, pointerEvents: "none" }}>
    <div style={{ borderRadius: "50%", border: `4px solid ${INK}` }}>
      <Logo size={66} />
    </div>
    <div style={{ ...label(34) }}>Zen Travel Medellín</div>
  </div>
);

export const ZenEstaciones = makeSerieVideo({
  voice,
  voiceFolder: "zen-estaciones",
  rate: RATE,
  listOf: 1,
  giftStep: 11,
  music: "music/uplift.mp3",
  brand: { Bug: ZenBug, highlight: ZEN.lime, captionBox: "rgba(11,46,26,0.82)", base: ZEN.greenDark },
  steps: [
    { name: "Gancho", shots: shotsOf(0, [HookTitle, HookCollage, HookPeliculas], ["invierno", "como"]) },
    { name: "Bucle", shots: shotsOf(1, [Explico, BucleCal], ["quédate"]) },
    { name: "El mito", shots: shotsOf(2, [Mito, Enero, Europa], ["pero", "justo"]) },
    { name: "La inclinación", shots: shotsOf(3, [Tilt, OrbitShot], ["y"]) },
    { name: "El norte", shots: shotsOf(4, [Verano, Invierno], ["seis"]) },
    { name: "Colombia", shots: shotsOf(5, [Cintura, SolIgual], ["ahí"]) },
    { name: "El día", shots: shotsOf(6, [Prueba, Madrid, Bogota], ["en", "en"]) },
    { name: "Promesa", shots: shotsOf(7, [Porque, Promesa], ["quédate"]) },
    { name: "Lluvias", shots: shotsOf(8, [Lluvia, CalLluvias], ["en"]) },
    { name: "Lo prometido", shots: shotsOf(9, [Abre, Cartagena, Medellin, BogotaFria, Nevado], ["cartagena", "medellín", "bogotá", "y"]) },
    { name: "El giro", shots: shotsOf(10, [SeViajan, Sube], ["subes"]) },
    { name: "Calendario", hold: 90, shots: shotsOf(11, [CalTitle, Cal0, Cal1, Cal2, Cal3, Captura], ["cerezos", "esquí", "otoño", "auroras", "tómale"], 3) },
    { name: "Pregunta", shots: shotsOf(12, [Pregunta, Opciones], ["nieve"]) },
    { name: "Cierre", shots: shotsOf(13, [Siguenos, Contacto], ["y"], 3) },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniZenEstaciones: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(`${DIR}/otono.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.7) 100%)" }} />
    <div style={{ position: "absolute", top: 260, left: 30, right: 30, textAlign: "center" }}>
      <div style={{ ...big(112) }}>¿Por qué en</div>
      <div style={{ ...big(150, ZEN.lime) }}>Colombia</div>
      <div style={{ ...big(112) }}>no hay estaciones?</div>
      <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 30, fontSize: 90 }}>❄️ 🍂 🌸 ☀️</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <div style={{ borderRadius: "50%", border: `5px solid ${INK}` }}>
        <Logo size={92} />
      </div>
      <div style={{ ...big(60) }}>Zen Travel Medellín</div>
    </div>
  </AbsoluteFill>
);
