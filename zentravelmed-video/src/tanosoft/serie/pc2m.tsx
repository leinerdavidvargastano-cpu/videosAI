// TanoSoft · "Arma un PC de cerca de 2 millones" — STYLE D (fotos reales animadas) + 3D, 2026-12-02.
// From the user's master prompt (prompts/README.md, approved with «Sí, hazlo»). Real photos of the exact parts
// (Gigabyte product shots, store photos of the Ryzen 5 5600GT box, Kingston RAM and NV3, Unitec PSU and case)
// live in public/pc2m/ (outside the public repo) with a credit on screen. The 3D board uses the real Gigabyte
// photo as its texture, so the 3D CPU, RAM and SSD land on the real sockets. Hologram line characters (not toys)
// point at the parts. Watermark "TANOSOFT" top-right at ~70% over every scene and transition.
import React, { useEffect, useMemo, useState } from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, continueRender, delayRender, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { sans } from "../../fonts";
import voice from "../../voiceover-tanosoft-pc2m.json";
import { TanoMark } from "../gitgithub";
import { Stage, V3 } from "../led/kit3d";
import { CommentBubble, FovRig, Label3D, vertigo } from "../../efectos/efectos";
import { code, heavy } from "../../estilos/tipo";
import { makeSerieVideo } from "./SerieTemplate";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const back = Easing.bezier(0.3, 1.6, 0.5, 1);
export const CYAN = "#5BE7FF";
export const ORANGE = "#FF7A1A";
export const INK = "#070B14";
export const GOLD = "#F3CF6A";
// Voice seconds → frames inside a shot (the series speed is 1.2, so one second of voice = 25 frames).
const r = (sec: number) => Math.round(sec * 25);
export const k = (f: number, a: number, d = 12, e = out) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: e });
const pic = (n: string) => staticFile(`pc2m/${n}`);

// ---------- Look: dark tech studio ----------
export const TechBg: React.FC<{ hue?: string; children?: React.ReactNode }> = ({ hue = "#0F2440", children }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 38%, ${hue} 0%, #0A1222 45%, ${INK} 100%)`, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          backgroundImage: "linear-gradient(rgba(91,231,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(91,231,255,0.07) 1px, transparent 1px)",
          backgroundSize: "90px 90px",
          backgroundPosition: `0px ${(f * 0.8) % 90}px`,
          maskImage: "radial-gradient(70% 60% at 50% 45%, #000 30%, transparent 100%)",
        }}
      />
      <div style={{ position: "absolute", left: 0, right: 0, top: ((f * 9) % 2300) - 200, height: 140, background: "linear-gradient(180deg, transparent, rgba(91,231,255,0.06), transparent)" }} />
      {children}
    </AbsoluteFill>
  );
};

export const Title: React.FC<{ top: number; children: React.ReactNode; size?: number; color?: string; at?: number; left?: number }> = ({ top, children, size = 110, color = "#FFFFFF", at = 0, left }) => {
  const f = useCurrentFrame();
  const p = k(f, at, 10);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: left ?? 0,
        right: left === undefined ? 0 : undefined,
        textAlign: left === undefined ? "center" : "left",
        fontFamily: heavy,
        fontSize: size,
        color,
        lineHeight: 1,
        textTransform: "uppercase",
        letterSpacing: 1,
        opacity: p,
        translate: `0 ${(1 - p) * 40}px`,
        textShadow: "0 6px 30px rgba(0,0,0,0.6)",
      }}
    >
      {children}
    </div>
  );
};
export const Spec: React.FC<{ top: number; children: React.ReactNode; at?: number; color?: string; size?: number }> = ({ top, children, at = 0, color = CYAN, size = 44 }) => {
  const f = useCurrentFrame();
  const p = k(f, at, 8);
  const shown = typeof children === "string" ? children.slice(0, Math.max(0, Math.floor((f - at) * 1.6))) : children;
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: size, color, opacity: p, letterSpacing: 2, textShadow: `0 0 18px ${color}66` }}>
      {shown}
    </div>
  );
};

// Price with the store under it; slams in with a digital-zoom punch.
const Price: React.FC<{ x?: number; y: number; value: string; store: string; at: number; size?: number }> = ({ x = 540, y, value, store, at, size = 120 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = interpolate(f, [at, at + 5, at + 10], [1.7, 0.94, 1], clamp);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(s), display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ fontFamily: heavy, fontSize: size, color: GOLD, lineHeight: 1, textShadow: "0 0 40px rgba(243,207,106,0.45), 0 8px 24px rgba(0,0,0,0.6)" }}>{value}</div>
      <div style={{ fontFamily: code, fontWeight: 800, fontSize: 34, color: "#C9D6E8", letterSpacing: 2 }}>{store.toUpperCase()}</div>
      <Sequence from={0} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/impact_1.wav")} volume={0.22} />
      </Sequence>
    </div>
  );
};

// A real product photo on a white studio plate inside a HUD frame (corner brackets, cyan edge).
export const PhotoCard: React.FC<{ src: string; x: number; y: number; w: number; h: number; at?: number; from?: "left" | "right" | "bottom" | "top"; rot?: number; plate?: string; fit?: "contain" | "cover"; zoom?: number; pos?: string }> = ({
  src,
  x,
  y,
  w,
  h,
  at = 0,
  from = "bottom",
  rot = 0,
  plate = "#FFFFFF",
  fit = "contain",
  zoom = 1,
  pos = "50% 50%",
}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = k(f, at, 14, back);
  const d = (1 - p) * 1300;
  const dx = from === "left" ? -d : from === "right" ? d : 0;
  const dy = from === "bottom" ? d : from === "top" ? -d : 0;
  const float = Math.sin((f - at) / 22) * 6;
  const br = (c: React.CSSProperties) => <div style={{ position: "absolute", width: 46, height: 46, borderColor: CYAN, borderStyle: "solid", borderWidth: 0, ...c }} />;
  return (
    <div style={{ position: "absolute", left: x - w / 2 + dx, top: y - h / 2 + dy + float, width: w, height: h, rotate: `${rot * p}deg` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 22, background: plate, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.55), 0 0 0 2px rgba(91,231,255,0.35)" }}>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: fit, objectPosition: pos, scale: String(zoom + (f - at) * 0.0008) }} />
      </div>
      {br({ left: -14, top: -14, borderLeftWidth: 5, borderTopWidth: 5 })}
      {br({ right: -14, top: -14, borderRightWidth: 5, borderTopWidth: 5 })}
      {br({ left: -14, bottom: -14, borderLeftWidth: 5, borderBottomWidth: 5 })}
      {br({ right: -14, bottom: -14, borderRightWidth: 5, borderBottomWidth: 5 })}
    </div>
  );
};

export const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 34, bottom: 36, fontFamily: sans, fontWeight: 600, fontSize: 22, color: "rgba(255,255,255,0.75)", textShadow: "0 2px 6px #000" }}>Foto: {text}</div>
);

// Hand-drawn marker that boils (redrawn every 3 frames with a little jitter): circle or arrow.
export const Doodle: React.FC<{ kind: "circle" | "arrow"; x: number; y: number; w?: number; h?: number; to?: [number, number]; at: number; color?: string; label?: string; labelPos?: [number, number] }> = ({ kind, x, y, w = 300, h = 200, to, at, color = GOLD, label, labelPos }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 10], [0, 1], clamp);
  if (p <= 0) return null;
  const j = (s: string) => (random(`${s}${Math.floor(f / 3)}`) - 0.5) * 6;
  const d =
    kind === "arrow" && to
      ? `M ${x + j("a")} ${y + j("b")} Q ${(x + to[0]) / 2 + 70 + j("c")} ${(y + to[1]) / 2 - 90} ${to[0] + j("d")} ${to[1] + j("e")}`
      : "";
  const ang = to ? Math.atan2(to[1] - ((y + to[1]) / 2 - 90), to[0] - ((x + to[0]) / 2 + 70)) : 0;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible", filter: `drop-shadow(0 0 10px ${color}88)` }}>
        {kind === "circle" ? (
          <ellipse cx={x + w / 2 + j("x")} cy={y + h / 2 + j("y")} rx={w / 2} ry={h / 2} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${p} 1` }} transform={`rotate(-6 ${x + w / 2} ${y + h / 2})`} />
        ) : (
          <>
            <path d={d} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${p} 1` }} />
            {p > 0.95 && to ? (
              <path d={`M ${to[0]} ${to[1]} l ${-34 * Math.cos(ang - 0.5)} ${-34 * Math.sin(ang - 0.5)} M ${to[0]} ${to[1]} l ${-34 * Math.cos(ang + 0.5)} ${-34 * Math.sin(ang + 0.5)}`} stroke={color} strokeWidth={10} strokeLinecap="round" />
            ) : null}
          </>
        )}
      </svg>
      {label ? (
        <div style={{ position: "absolute", left: labelPos?.[0] ?? x, top: labelPos?.[1] ?? y + h + 10, fontFamily: code, fontWeight: 800, fontSize: 44, color, opacity: p, textShadow: "0 3px 10px rgba(0,0,0,0.85)", whiteSpace: "nowrap" }}>{label}</div>
      ) : null}
    </>
  );
};

// ---------- Hologram character (line figure with a visor, not a toy) ----------
type Pose = "idle" | "point" | "present" | "wave";
export const Holo: React.FC<{ x: number; y: number; s?: number; pose?: Pose; dir?: 1 | -1; at?: number }> = ({ x, y, s = 1, pose = "idle", dir = 1, at = 0 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const t = f - at;
  const scan = interpolate(t, [0, 14], [0, 1], clamp);
  const bob = Math.sin(t / 10) * 4;
  const flick = t < 14 ? (Math.floor(t / 2) % 2 ? 0.5 : 1) : 0.92 + Math.sin(t / 3) * 0.04;
  const arm = (side: 1 | -1) => {
    let a = side === 1 ? 14 : -14;
    if (pose === "point" && side === 1) a = -112 + Math.sin(t / 8) * 4;
    if (pose === "present") a = side * 62;
    if (pose === "wave" && side === 1) a = -140 + Math.sin(t / 4) * 22;
    const rad = ((90 + a) * Math.PI) / 180;
    return `M ${side * 34} -150 L ${side * 34 + Math.cos(rad) * 120 * side} ${-150 + Math.sin(rad) * 120}`;
  };
  return (
    <div style={{ position: "absolute", left: x, top: y + bob, scale: String(s), transform: `scaleX(${dir})`, opacity: flick, clipPath: `inset(${(1 - scan) * 100}% 0 0 0)` }}>
      <svg width={360} height={460} viewBox="-180 -420 360 460" style={{ position: "absolute", left: -180, top: -420, overflow: "visible", filter: `drop-shadow(0 0 12px ${CYAN})` }}>
        <g fill="rgba(91,231,255,0.10)" stroke={CYAN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
          <rect x={-46} y={-300} width={92} height={74} rx={26} />
          <path d="M -30 -268 L 30 -268" stroke="#E9FDFF" strokeWidth={9} />
          <path d="M 0 -226 L 0 -206" />
          <path d="M -44 -200 L 44 -200 L 30 -70 L -30 -70 Z" />
          <path d={arm(1)} fill="none" />
          <path d={arm(-1)} fill="none" />
          <path d={`M -18 -70 L ${-26 + Math.sin(t / 9) * 3} 20`} fill="none" />
          <path d={`M 18 -70 L ${26 - Math.sin(t / 9) * 3} 20`} fill="none" />
        </g>
        <ellipse cx={0} cy={28} rx={90} ry={14} fill="rgba(91,231,255,0.25)" />
      </svg>
    </div>
  );
};

// ---------- 3D: textures, parts and the whole PC ----------
// Textures are cached per file; the frame is released only after React has drawn the textured mesh
// (two animation frames after the state change), otherwise the still is taken with the board missing.
const texCache = new Map<string, Promise<THREE.Texture | null>>();
const loadTex = (src: string) => {
  if (!texCache.has(src)) {
    texCache.set(
      src,
      new Promise((res) =>
        new THREE.TextureLoader().load(
          src,
          (t) => {
            t.colorSpace = THREE.SRGBColorSpace;
            t.anisotropy = 8;
            res(t);
          },
          undefined,
          () => res(null),
        ),
      ),
    );
  }
  return texCache.get(src) as Promise<THREE.Texture | null>;
};
const useTex = (src: string) => {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const [h] = useState(() => delayRender(`textura ${src}`));
  const advance = useThree((st) => st.advance);
  useEffect(() => {
    let live = true;
    loadTex(src).then((t) => {
      if (!live) return;
      if (t) setTex(t);
      else continueRender(h);
    });
    return () => {
      live = false;
    };
  }, [src, h]);
  useEffect(() => {
    // Remotion's canvas only repaints on frame changes: paint once more now that the photo is in.
    if (tex)
      requestAnimationFrame(() => {
        advance(performance.now());
        requestAnimationFrame(() => continueRender(h));
      });
  }, [tex, h, advance]);
  return tex;
};
const useCanvasTex = (draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, w = 512, h = 512, key = "") =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d") as CanvasRenderingContext2D, w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

export const Mt: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number; o?: number }> = ({ c, r: rough = 0.55, m = 0, e, ei = 0, o }) => (
  <meshStandardMaterial color={c} roughness={rough} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} transparent={o !== undefined} opacity={o ?? 1} />
);

// Board: the real Gigabyte A520M K V2 photo as a texture. Size from the real board (244 mm tall).
// Positions are fractions of the photo measured on a grid: socket (0.57, 0.35), RAM slots x 0.825/0.866,
// M.2 (0.57, 0.70) next to the "80" standoff.
const BW = 2.4;
const BH = 2.71;
export const onBoard = (nx: number, ny: number): [number, number] => [(nx - 0.5) * BW, (0.5 - ny) * BH];
const SOCKET = onBoard(0.57, 0.35);
export const SLOT_A = onBoard(0.825, 0.35);
export const SLOT_B = onBoard(0.866, 0.35);
const M2 = onBoard(0.57, 0.7);
export const BoardPhoto: React.FC = () => {
  const tex = useTex(pic("board2.png"));
  return (
    <group>
      <mesh position={[0, 0, -0.025]}>
        <boxGeometry args={[BW * 0.985, BH * 0.985, 0.04]} />
        <Mt c="#111317" />
      </mesh>
      {tex ? (
        <mesh>
          <planeGeometry args={[BW, BH]} />
          <meshBasicMaterial map={tex} transparent toneMapped={false} />
        </mesh>
      ) : null}
    </group>
  );
};

// Ryzen 5 5600GT: green substrate, nickel lid with its printed name, gold pins underneath.
const Cpu3D: React.FC<{ position?: V3; rotation?: V3; scale?: number }> = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) => {
  const lid = useCanvasTex(
    (g, w, h) => {
      const grd = g.createLinearGradient(0, 0, w, h);
      grd.addColorStop(0, "#D9DDE2");
      grd.addColorStop(0.5, "#B7BDC4");
      grd.addColorStop(1, "#DADFE4");
      g.fillStyle = grd;
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#3A3F46";
      g.font = "700 40px sans-serif";
      g.fillText("AMD Ryzen 5 5600GT", 46, 120);
      g.font = "800 92px sans-serif";
      g.fillText("RYZEN", 120, 290);
      g.font = "500 30px monospace";
      g.fillText("100-000001488", 60, 400);
      g.fillText("AM4  2024", 60, 444);
    },
    512,
    512,
    "lid",
  );
  // AM4 is a PGA chip: a grid of gold pins on the green substrate, with an empty square in the middle.
  const pins = useCanvasTex(
    (g, w, h) => {
      g.fillStyle = "#2F6B47";
      g.fillRect(0, 0, w, h);
      const n = 34;
      const step = w / (n + 2);
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          if (i > 12 && i < 21 && j > 12 && j < 21) continue;
          g.fillStyle = (i + j) % 2 ? "#D9B45A" : "#BF9840";
          g.beginPath();
          g.arc(step * (i + 1.5), step * (j + 1.5), step * 0.28, 0, Math.PI * 2);
          g.fill();
        }
    },
    512,
    512,
    "pins",
  );
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh>
        <boxGeometry args={[0.444, 0.444, 0.02]} />
        <Mt c="#2F6B47" r={0.5} />
      </mesh>
      <mesh position={[0, 0, -0.011]}>
        <planeGeometry args={[0.42, 0.42]} />
        <meshStandardMaterial map={pins} metalness={0.5} roughness={0.5} side={THREE.BackSide} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[0.37, 0.37, 0.04]} />
        <Mt c="#C4C9CF" m={0.85} r={0.28} />
      </mesh>
      <mesh position={[0, 0, 0.0505]}>
        <planeGeometry args={[0.37, 0.37]} />
        <meshStandardMaterial map={lid} metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[-0.2, -0.2, 0.011]}>
        <boxGeometry args={[0.03, 0.03, 0.002]} />
        <Mt c="#E8B43A" m={0.9} r={0.2} />
      </mesh>
    </group>
  );
};

// Wraith Stealth (comes in the 5600GT box): round black fan on a black shroud.
const Cooler3D: React.FC<{ position?: V3; spin?: number }> = ({ position = [0, 0, 0], spin = 0 }) => (
  <group position={position}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.5, 0.52, 0.22, 40]} />
      <Mt c="#1A1C20" r={0.6} />
    </mesh>
    <group position={[0, 0, 0.115]} rotation={[0, 0, spin]}>
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} rotation={[0, 0, (i / 7) * Math.PI * 2]} position={[0, 0, 0]}>
          <boxGeometry args={[0.08, 0.42, 0.01]} />
          <Mt c="#2A2D33" r={0.5} />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[0.12, 0.12, 0.02, 24]} />
        <Mt c="#C5371C" e="#FF5A2A" ei={0.4} />
      </mesh>
    </group>
  </group>
);

// Kingston DDR4 8 GB: green PCB, black chips, gold edge; it stands in the slot (long side along y).
export const Ram3D: React.FC<{ position?: V3; rotation?: V3 }> = ({ position = [0, 0, 0], rotation = [0, 0, 0] }) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <boxGeometry args={[0.02, 1.48, 0.34]} />
      <Mt c="#1F7A45" r={0.5} />
    </mesh>
    {[-0.52, -0.26, 0.06, 0.32, 0.58].map((y) => (
      <mesh key={y} position={[0.016, y, 0.03]}>
        <boxGeometry args={[0.014, 0.2, 0.13]} />
        <Mt c="#16171A" r={0.4} />
      </mesh>
    ))}
    <mesh position={[0.012, 0.18, -0.08]}>
      <boxGeometry args={[0.004, 0.5, 0.09]} />
      <Mt c="#F2F2F2" />
    </mesh>
    <mesh position={[0, 0, -0.16]}>
      <boxGeometry args={[0.024, 1.4, 0.04]} />
      <Mt c="#E2B53E" m={0.9} r={0.25} />
    </mesh>
  </group>
);

// Kingston NV3 M.2 2280: blue PCB with the white-blue label, flat on the board.
const Ssd3D: React.FC<{ position?: V3; rotation?: V3 }> = ({ position = [0, 0, 0], rotation = [0, 0, 0] }) => {
  const label = useCanvasTex(
    (g, w, h) => {
      g.fillStyle = "#1E57B4";
      g.fillRect(0, 0, w, h);
      g.fillStyle = "#FFFFFF";
      g.fillRect(24, 18, w - 110, h - 36);
      g.fillStyle = "#1B3E86";
      g.font = "800 56px sans-serif";
      g.fillText("Kingston", 50, 92);
      g.font = "800 64px sans-serif";
      g.fillText("NV3", 50, 176);
      g.font = "800 58px sans-serif";
      g.fillText("500GB", w - 330, 92);
      g.font = "600 30px sans-serif";
      g.fillText("PCIe 4.0 NVMe M.2", 200, 172);
      g.fillStyle = "#E0B84A";
      for (let i = 0; i < 18; i++) g.fillRect(w - 70, 22 + i * 12, 46, 7);
    },
    1024,
    256,
    "nv3",
  );
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[0.89, 0.244, 0.012]} />
        <Mt c="#1E57B4" r={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.0065]}>
        <planeGeometry args={[0.89, 0.244]} />
        <meshStandardMaterial map={label} roughness={0.5} />
      </mesh>
    </group>
  );
};

// Unitec 550 W: black box, round fan grille, yellow warning sticker.
const Psu3D: React.FC<{ position?: V3; rotation?: V3 }> = ({ position = [0, 0, 0], rotation = [0, 0, 0] }) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <boxGeometry args={[1.67, 0.95, 1.55]} />
      <Mt c="#24272C" r={0.45} m={0.35} />
    </mesh>
    <mesh position={[0, -0.476, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.52, 0.03, 8, 40]} />
      <Mt c="#3A3E45" m={0.6} />
    </mesh>
    <mesh position={[0.3, 0.1, 0.776]}>
      <planeGeometry args={[0.55, 0.3]} />
      <Mt c="#9AA0A8" m={0.5} r={0.35} />
    </mesh>
  </group>
);

// Unitec 6613 micro-ATX: 36 × 17 × 31 cm. Front (mesh V) at +x, back with the I/O at −x, the open side at +z.
const CASE = { d: 3.4, h: 4.0, w: 1.9 };
const Case3D: React.FC<{ side?: number; sideOffset?: number }> = ({ side = 0, sideOffset = 0 }) => {
  const { d, h, w } = CASE;
  const wall = (pos: V3, size: V3, c = "#15171B") => (
    <mesh position={pos}>
      <boxGeometry args={size} />
      <Mt c={c} r={0.5} m={0.3} />
    </mesh>
  );
  return (
    <group>
      {wall([0, 0, -w / 2], [d, h, 0.03], "#0F1114")}
      {wall([0, h / 2, 0], [d, 0.04, w])}
      {wall([0, -h / 2, 0], [d, 0.04, w])}
      {wall([-d / 2, 0, 0], [0.04, h, w])}
      {wall([d / 2 + 0.06, 0, 0], [0.12, h, w], "#1B1E23")}
      {/* front V mesh */}
      <mesh position={[d / 2 + 0.125, -0.3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.7, 2.6]} />
        <Mt c="#0B0C0E" r={0.9} />
      </mesh>
      <mesh position={[d / 2 + 0.126, 1.35, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.6, 0.5]} />
        <Mt c="#2B2F36" r={0.4} m={0.4} />
      </mesh>
      {/* removable side panel */}
      {side > 0 ? (
        <mesh position={[0, 0, w / 2 + 0.02 + sideOffset]}>
          <boxGeometry args={[d, h, 0.03]} />
          <Mt c="#1A1D22" r={0.5} m={0.3} o={side} />
        </mesh>
      ) : null}
    </group>
  );
};

// The whole PC. t = 0 assembled, t = 1 exploded (every part flies out towards the camera at its own depth).
const BOARD_POS: V3 = [-CASE.d / 2 + 0.05 + BW / 2, -CASE.h / 2 + 0.1 + BH / 2, -CASE.w / 2 + 0.05];
const Pc3D: React.FC<{ t: number; side?: number; fanSpin?: number }> = ({ t, side = 0, fanSpin = 0 }) => {
  const e = (a: V3, scale = 1.6): V3 => [a[0] * t * scale, a[1] * t * scale, a[2] * t * scale];
  const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const bx = BOARD_POS;
  const at = (p: [number, number], z: number): V3 => [bx[0] + p[0], bx[1] + p[1], bx[2] + z];
  return (
    <group>
      <Case3D side={side} />
      <group position={add(bx, e([0.0, 0.0, 1.0]))} rotation={[0, t * 0.35, 0]}>
        <BoardPhoto />
      </group>
      <Cpu3D position={add(at(SOCKET, 0.03), e([0.6, 1.3, 2.4]))} rotation={[t * 1.1, t * 0.6, 0]} scale={1 + t * 0.6} />
      <Cooler3D position={add(at(SOCKET, 0.2), e([1.5, 1.1, 3.0]))} spin={fanSpin} />
      <Ram3D position={add(at(SLOT_A, 0.19), e([1.6, 0.4, 2.0]))} rotation={[0, t * 0.9, t * 0.3]} />
      <Ram3D position={add(at(SLOT_B, 0.19), e([2.1, -0.2, 2.6]))} rotation={[0, t * 1.2, -t * 0.2]} />
      <Ssd3D position={add(at(M2, 0.02), e([0.2, -1.6, 2.4]))} rotation={[t * 0.8, 0, t * 0.4]} />
      <Psu3D position={add([-CASE.d / 2 + 0.88, CASE.h / 2 - 0.52, 0], e([-2.2, 0.5, 1.6]))} rotation={[t * 0.4, t * 0.5, 0]} />
    </group>
  );
};

// A 3D view inside the tech studio. Lights: warm key (orange), cyan rim, soft fill.
export const Studio: React.FC<{ cam: V3; look: V3; fov?: number; hue?: string; children: React.ReactNode; floorY?: number }> = ({ cam, look, fov = 40, hue, children, floorY }) => (
  <TechBg hue={hue}>
    <Stage cam={cam} look={look} fov={fov} floor={null} ambient={0.75}>
      <pointLight position={[4, 5, 6]} intensity={40} color="#FFB27A" distance={30} />
      <pointLight position={[-5, 2, -2]} intensity={50} color={CYAN} distance={30} />
      <pointLight position={[0, -3, 6]} intensity={14} color="#9FB8FF" distance={20} />
      {floorY !== undefined ? (
        <mesh rotation-x={-Math.PI / 2} position={[0, floorY, 0]}>
          <circleGeometry args={[12, 64]} />
          <meshStandardMaterial color="#0A0F18" roughness={0.55} metalness={0.25} />
        </mesh>
      ) : null}
      {children}
    </Stage>
  </TechBg>
);

// ---------- 1 · Hook ----------
// Hook: a real, well-lit PC photo (Christian Wiediger, Unsplash licence) grabs attention while the price lands.
// It is a reference photo, not this build, so on «eso cuesta este PC completo» the 6 real parts of the
// build fly in over it and the photo goes dark: the price is always tied to the real parts.
const HERO = "pc-hero.jpg";
const PARTS: [string, string][] = [
  ["cpu-caja-chip.jpg", "$670.000"],
  ["board2.png", "$357.000"],
  ["ram-modulo.jpg", "$400.000"],
  ["ssd-nv3.png", "$340.000"],
  ["fuente.jpg", "$195.415"],
  ["gabinete-lado.jpg", "$89.500"],
];
const HeroPhoto: React.FC<{ f: number; dim?: number; blur?: number }> = ({ f, dim = 0, blur = 0 }) => (
  <AbsoluteFill style={{ background: "#02060E", overflow: "hidden" }}>
    <Img
      src={pic(HERO)}
      style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "55% 50%", scale: String(0.94 + f * 0.0012), translate: `0 ${150 - f * 0.3}px`, filter: `brightness(${1 - dim * 0.6}) blur(${blur}px) saturate(1.15)` }}
    />
    {/* glint sweeping across the glass */}
    <div style={{ position: "absolute", top: -400, bottom: -400, width: 260, left: interpolate(f % 150, [0, 60], [-400, 1300], clamp), rotate: "18deg", background: "linear-gradient(90deg, transparent, rgba(190,240,255,0.16), transparent)", mixBlendMode: "screen" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,6,14,0.85) 0%, rgba(2,6,14,0) 34%, rgba(2,6,14,0) 62%, rgba(2,6,14,0.8) 100%)" }} />
  </AbsoluteFill>
);
const Explota: React.FC = () => {
  const f = useCurrentFrame();
  const swap = 2 + r(2.4); // «eso cuesta…»
  const d = interpolate(f, [swap, swap + 10], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <HeroPhoto f={f} dim={d} blur={d * 10} />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: interpolate(f, [0, 5], [0.7, 0], clamp) }} />
      <Title top={250} size={94} at={0}>¿PC por 2 millones?</Title>
      <div style={{ position: "absolute", top: 360, left: 0, right: 0, textAlign: "center", fontFamily: heavy, fontSize: 180, color: GOLD, lineHeight: 1, scale: String(interpolate(f, [4, 10, 16], [1.9, 0.95, 1], clamp)), opacity: f < 4 ? 0 : 1, textShadow: "0 0 50px rgba(243,207,106,0.5), 0 8px 30px rgba(0,0,0,0.8)" }}>
        $2.051.915
      </div>
      {/* the real parts of this build */}
      {PARTS.map(([src, price], i) => {
        const at = swap + 2 + i * 4;
        if (f < at) return null;
        const p = k(f, at, 12, back);
        const col = i % 3;
        const row = Math.floor(i / 3);
        return (
          <div key={src} style={{ position: "absolute", left: 75 + col * 320, top: 640 + row * 320, width: 290, height: 290, scale: String(p), rotate: `${(random(`hp${i}`) - 0.5) * 8}deg` }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 20, background: "#FFFFFF", overflow: "hidden", boxShadow: `0 20px 50px rgba(0,0,0,0.6), 0 0 0 3px ${CYAN}55` }}>
              <Img src={pic(src)} style={{ width: "100%", height: "100%", objectFit: "contain", padding: 14, boxSizing: "border-box" }} />
            </div>
            <div style={{ position: "absolute", left: "50%", bottom: -22, translate: "-50% 0", background: INK, color: GOLD, fontFamily: code, fontWeight: 800, fontSize: 30, padding: "4px 14px", borderRadius: 10, whiteSpace: "nowrap", border: `2px solid ${GOLD}66` }}>{price}</div>
          </div>
        );
      })}
      <Title top={1300} size={86} color={CYAN} at={r(3.9)}>¡Vamos a armarla!</Title>
      {d < 1 ? <Credit text="referencia, Christian Wiediger (Unsplash)" /> : null}
      <Sequence durationInFrames={30} layout="none">
        <Audio src={staticFile("sfx/subdrop_1.wav")} volume={0.5} />
      </Sequence>
      <Sequence from={swap} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/whoosh_1.wav")} volume={0.35} />
      </Sequence>
    </AbsoluteFill>
  );
};
const Millones: React.FC = () => {
  const f = useCurrentFrame();
  const strike = (at: number) => interpolate(f, [at, at + 8], [0, 100], clamp);
  return (
    <TechBg hue="#3A1420">
      <div style={{ position: "absolute", top: 430, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 70 }}>
        {["4", "5"].map((n, i) => (
          <div key={n} style={{ position: "relative", fontFamily: heavy, fontSize: 330, color: "#FFFFFF", opacity: k(f, r(1.4 + i * 0.6), 8), lineHeight: 1 }}>
            {n}
            <div style={{ position: "absolute", left: -20, top: "52%", height: 26, width: `${strike(r(2.6) + i * 4)}%`, background: "#FF3B3B", rotate: "-12deg", boxShadow: "0 0 20px #FF3B3B" }} />
          </div>
        ))}
      </div>
      <Title top={800} size={120} at={r(2.4)}>millones</Title>
      <Spec top={960} at={r(2.9)} color="#FF8A8A">¿de verdad hacen falta?</Spec>
      <Holo x={540} y={1360} s={0.9} pose="present" at={2} />
    </TechBg>
  );
};
const PromesaLista: React.FC = () => {
  const f = useCurrentFrame();
  const blur = interpolate(f, [0, 40], [18, 9], clamp);
  return (
    <TechBg hue="#14304A">
      <div style={{ position: "absolute", left: 140, top: 420, width: 800, height: 760, filter: `blur(${blur}px)`, opacity: 0.85, scale: String(0.9 + k(f, 0, 20) * 0.1) }}>
        <ListaCard />
      </div>
      <Title top={300} size={96} at={r(0.2)}>Al final</Title>
      <Spec top={410} at={r(0.8)} size={46} color={GOLD}>la lista con tienda y precio</Spec>
      <Doodle kind="arrow" x={820} y={330} to={[760, 560]} at={r(2.6)} color={CYAN} />
    </TechBg>
  );
};

// ---------- 2 · Processor ----------
const CpuFoto: React.FC = () => {
  const f = useCurrentFrame();
  const end = r(6.1);
  const z = interpolate(f, [end - 12, end + 6], [1, 3.4], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <TechBg hue="#3A2414">
      <AbsoluteFill style={{ scale: String(z), transformOrigin: "50% 42%" }}>
        <PhotoCard src={pic("cpu-caja-chip.jpg")} x={540} y={870} w={640} h={680} at={0} from="bottom" />
      </AbsoluteFill>
      <Title top={280} size={78} at={r(0.9)} color={ORANGE}>el cerebro</Title>
      <Title top={370} size={104} at={r(2.2)}>Ryzen 5 5600GT</Title>
      <Holo x={150} y={1330} s={0.75} pose="point" at={r(1.0)} />
      <Price x={760} y={1250} value="$670.000" store="Mercado Libre" at={r(4.4)} size={100} />
      <Credit text="publicación de tienda (Amazon)" />
    </TechBg>
  );
};
const Cpu3DSpin: React.FC = () => {
  const f = useCurrentFrame();
  const rotY = interpolate(f, [0, 150], [-0.9, 0.5], clamp);
  const flip = interpolate(f, [r(3.6), r(4.4)], [0, Math.PI], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Studio cam={[0, 0.25, 2.9]} look={[0, 0.08, 0]} fov={32} hue="#2A1A10">
        <group rotation={[-0.5 + Math.sin(f / 40) * 0.05, rotY, 0]}>
          <group rotation={[0, flip, 0]}>
            <Cpu3D scale={1.45} />
          </group>
          {f > r(0.2) ? <Label3D text="6 núcleos" position={[-0.2, 0.48, 0.15]} scale={0.075} bg={ORANGE} color="#FFFFFF" /> : null}
          {f > r(1.0) ? <Label3D text="12 hilos" position={[0.2, 0.36, 0.15]} scale={0.075} bg="#FFFFFF" color={INK} /> : null}
          {f > r(2.0) ? <Label3D text="gráficos" position={[0.02, 0.62, 0.15]} scale={0.075} bg={CYAN} color={INK} /> : null}
        </group>
      </Studio>
      {/* no graphics card needed */}
      <div style={{ position: "absolute", left: 300, top: 1110, width: 480, height: 190, opacity: k(f, r(4.2), 8) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 18, border: `6px solid #C9D6E8`, background: "rgba(10,16,28,0.7)" }}>
          {[0, 1].map((i) => (
            <div key={i} style={{ position: "absolute", left: 90 + i * 170, top: 40, width: 110, height: 110, borderRadius: 55, border: "6px solid #C9D6E8" }} />
          ))}
        </div>
        <div style={{ position: "absolute", left: -20, top: 90, width: interpolate(f, [r(4.7), r(5.1)], [0, 520], clamp), height: 22, background: "#FF3B3B", rotate: "-14deg", boxShadow: "0 0 20px #FF3B3B" }} />
      </div>
      <Spec top={1320} at={r(4.4)} color="#FF8A8A">sin tarjeta de video</Spec>
    </AbsoluteFill>
  );
};
const Disipador: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#3A2414">
      <PhotoCard src={pic("cpu-caja-disipador.jpg")} x={540} y={800} w={820} h={820} at={0} from="right" />
      <Doodle kind="circle" x={150} y={760} w={420} h={360} at={r(1.4)} label="disipador incluido" labelPos={[150, 1180]} />
      <Title top={290} size={92} at={r(0.4)}>Y en la caja…</Title>
      <Sequence from={r(1.4)} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/pop_2.wav")} volume={0.4} />
      </Sequence>
      <Credit text="Buyn (tienda)" />
      {f > 0 ? null : null}
    </TechBg>
  );
};

// ---------- 3 · Board ----------
const BoardFoto: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#122238">
      <div style={{ position: "absolute", left: 120, top: 380, width: 840, height: 950, scale: String(0.94 + k(f, 0, 16) * 0.06 + f * 0.0006), opacity: k(f, 0, 10) }}>
        <Img src={pic("board2.png")} style={{ width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.7))" }} />
      </div>
      <Title top={230} size={100} at={r(1.0)}>Gigabyte</Title>
      <Spec top={350} at={r(1.8)} size={60} color="#FFFFFF">A520M K V2</Spec>
      <Holo x={940} y={1340} s={0.7} pose="point" dir={-1} at={r(0.6)} />
      <Price x={420} y={1280} value="$357.000" store="argentOS.tech" at={r(2.6)} size={104} />
      <Credit text="Gigabyte" />
    </TechBg>
  );
};
// Frame break: the camera sits over the real board; the 3D Ryzen drops from above the frame into the socket.
const Socket: React.FC = () => {
  const f = useCurrentFrame();
  const land = r(1.4);
  const p = interpolate(f, [0, land], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const cpuPos: V3 = [SOCKET[0], SOCKET[1] + (1 - p) * 1.4, 0.03 + (1 - p) * 1.2];
  const cam: V3 = [SOCKET[0] + 0.05, SOCKET[1] - 0.9, 1.5];
  const flash = interpolate(f, [land, land + 2, land + 8], [0, 0.7, 0], clamp);
  return (
    <AbsoluteFill>
      <Studio cam={cam} look={[SOCKET[0], SOCKET[1], 0]} fov={40} hue="#122238">
        <BoardPhoto />
        <Cpu3D position={cpuPos} rotation={[(1 - p) * 0.9, 0, (1 - p) * 0.7]} scale={0.85} />
      </Studio>
      {/* frame drawn over the scene; the CPU crosses its top edge as it falls */}
      <div style={{ position: "absolute", left: 70, top: 360, width: 940, height: 980, border: `6px solid ${CYAN}`, borderRadius: 26, boxShadow: `0 0 30px ${CYAN}66`, clipPath: p < 0.55 ? "polygon(0 0, 30% 0, 30% 2%, 70% 2%, 70% 0, 100% 0, 100% 100%, 0 100%)" : undefined }} />
      <AbsoluteFill style={{ background: CYAN, opacity: flash, mixBlendMode: "screen" }} />
      <Title top={230} size={110} at={land} color={CYAN}>Socket AM4</Title>
      <Spec top={1260} at={land + 10} color="#FFFFFF" size={46}>aquí se une todo</Spec>
      <Sequence from={land} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/click_1.wav")} volume={0.6} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------- 4 · RAM ----------
const RamFoto: React.FC = () => (
  <TechBg hue="#0F3324">
    <PhotoCard src={pic("ram-blister.jpg")} x={300} y={770} w={380} h={540} at={0} from="left" rot={-4} />
    <PhotoCard src={pic("ram-modulo.jpg")} x={760} y={760} w={440} h={280} at={r(0.6)} from="right" rot={3} />
    <Title top={260} size={150} at={r(0.9)} color="#7CF2B0">16 GB</Title>
    <Spec top={420} at={r(2.3)} size={50} color="#FFFFFF">2 × 8 GB  DDR4</Spec>
    <Spec top={1070} at={r(4.0)} size={56}>3200 MHz</Spec>
    <Price x={540} y={1250} value="$400.000" store="Mips Colombia" at={r(5.0)} size={92} />
    <Credit text="tiendas PCH Connect y Visão VIP" />
  </TechBg>
);
// Two RAM-stick characters (PCB body, LED visor, line legs) walk in, jump, and the 3D sticks click into the slots.
const RamBot: React.FC<{ x: number; y: number; t: number; jump: number; seed: string }> = ({ x, y, t, jump, seed }) => {
  const step = Math.sin(t / 3 + random(seed) * 3);
  const hop = Math.sin(Math.min(1, jump) * Math.PI) * 260;
  return (
    <div style={{ position: "absolute", left: x, top: y - hop, rotate: `${jump * 180}deg`, opacity: jump >= 1 ? 0 : 1 }}>
      <svg width={150} height={420} viewBox="0 0 150 420" style={{ position: "absolute", left: -75, top: -380, overflow: "visible", filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.5))" }}>
        <rect x={20} y={0} width={110} height={300} rx={8} fill="#1F7A45" stroke="#0E3F22" strokeWidth={4} />
        {[30, 90, 150, 210].map((yy) => (
          <rect key={yy} x={40} y={yy + 10} width={70} height={44} rx={3} fill="#15171A" />
        ))}
        <rect x={20} y={286} width={110} height={14} fill="#E2B53E" />
        <rect x={36} y={14} width={78} height={10} rx={5} fill={CYAN} opacity={Math.floor(t / 20) % 6 === 0 ? 0.2 : 1} />
        <path d={`M 55 300 L ${55 - step * 14} 380 M 95 300 L ${95 + step * 14} 380`} stroke={CYAN} strokeWidth={8} strokeLinecap="round" />
      </svg>
    </div>
  );
};
const RamSlots: React.FC = () => {
  const f = useCurrentFrame();
  const jumpAt = r(1.6);
  const j = interpolate(f, [jumpAt, jumpAt + 16], [0, 1], clamp);
  const drop = interpolate(f, [jumpAt + 14, jumpAt + 26], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const walk = interpolate(f, [0, jumpAt], [0, 1], clamp);
  const slotZ = (d: number): V3 => [0, 0, 0.19 + (1 - d) * 1.6];
  const glow = k(f, r(2.6), 10);
  return (
    <AbsoluteFill>
      <Studio cam={[SLOT_A[0] - 1.1, SLOT_A[1] - 1.6, 2.4]} look={[SLOT_A[0] - 0.2, SLOT_A[1], 0]} fov={42} hue="#0F3324">
        <BoardPhoto />
        <Ram3D position={[SLOT_A[0], SLOT_A[1], slotZ(drop)[2]]} />
        <Ram3D position={[SLOT_B[0], SLOT_B[1], slotZ(interpolate(f, [jumpAt + 18, jumpAt + 30], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }))[2]]} />
        {glow > 0 ? (
          <>
            <mesh position={[SLOT_A[0], SLOT_A[1], 0.4]}>
              <boxGeometry args={[0.03, 1.5 * glow, 0.01]} />
              <Mt c={CYAN} e={CYAN} ei={2} />
            </mesh>
            <mesh position={[SLOT_B[0], SLOT_B[1], 0.4]}>
              <boxGeometry args={[0.03, 1.5 * glow, 0.01]} />
              <Mt c={CYAN} e={CYAN} ei={2} />
            </mesh>
          </>
        ) : null}
      </Studio>
      <RamBot x={interpolate(walk, [0, 1], [-120, 330])} y={1300} t={f} jump={j} seed="a" />
      <RamBot x={interpolate(walk, [0, 1], [-320, 520])} y={1300} t={f + 7} jump={interpolate(f, [jumpAt + 4, jumpAt + 20], [0, 1], clamp)} seed="b" />
      <Title top={250} size={96} at={r(0.1)}>2 ranuras</Title>
      <Spec top={360} at={r(0.9)} size={50} color="#FFFFFF">quedan llenas</Spec>
      <Spec top={1180} at={r(2.6)} size={60}>doble canal</Spec>
      <Sequence from={jumpAt + 26} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/click_1.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={jumpAt + 30} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/click_1.wav")} volume={0.55} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const press = interpolate(f, [r(2.6), r(2.8), r(3.1)], [1, 0.9, 1], clamp);
  return (
    <TechBg hue="#1D1440">
      <div style={{ position: "absolute", inset: 0, filter: "blur(14px)", opacity: 0.45 }}>
        <Img src={pic("board2.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <CommentBubble text="¿y el disco dónde va?" user="tú" y={560} at={2} color={CYAN} />
      <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", scale: String(k(f, r(2.0), 10, back) * press), background: "#FE2C55", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 64, padding: "22px 70px", borderRadius: 20, boxShadow: "0 20px 50px rgba(254,44,85,0.45)" }}>
        Seguir
      </div>
      <Spec top={1120} at={r(3.3)} size={56} color={GOLD}>faltan 3 piezas</Spec>
      <Sequence from={r(2.6)} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/notify_1.wav")} volume={0.45} />
      </Sequence>
    </TechBg>
  );
};

// ---------- 5 · SSD ----------
const SsdFoto: React.FC = () => (
  <TechBg hue="#10264A">
    <PhotoCard src={pic("ssd-caja.jpg")} x={300} y={760} w={440} h={560} at={0} from="left" rot={-3} />
    <PhotoCard src={pic("ssd-nv3.png")} x={760} y={800} w={440} h={440} at={r(2.7)} from="right" rot={4} />
    <Title top={250} size={110} at={r(2.9)}>Kingston NV3</Title>
    <Spec top={380} at={r(4.4)} size={52} color="#FFFFFF">500 GB  M.2  NVMe</Spec>
    <Price x={540} y={1250} value="$340.000" store="Mips Colombia" at={r(5.6)} size={100} />
    <Credit text="tiendas Dynaquest y AAA Wave" />
  </TechBg>
);
const SsdInstala: React.FC = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [0, 22], [0, 1], { ...clamp, easing: out });
  const down = interpolate(f, [26, 38], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const tilt = (1 - down) * 0.38;
  const half = 0.445;
  // the right end goes into the connector; the board's angle (tilt) lifts the left end
  const pos: V3 = [M2[0] + (1 - slide) * 2.4 + half * (1 - Math.cos(tilt)), M2[1], 0.02 + Math.sin(tilt) * half];
  const screw = interpolate(f, [40, 52], [0, 1], clamp);
  const bar = (label: string, w: number, color: string, y: number, at: number) => (
    <div style={{ position: "absolute", left: 120, top: y, width: 840, opacity: k(f, at, 8) }}>
      <div style={{ fontFamily: code, fontWeight: 800, fontSize: 38, color: "#FFFFFF", marginBottom: 10 }}>{label}</div>
      <div style={{ height: 34, borderRadius: 17, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
        <div style={{ width: `${w * interpolate(f, [at, at + 20], [0, 1], { ...clamp, easing: out })}%`, height: "100%", background: color, boxShadow: `0 0 20px ${color}` }} />
      </div>
    </div>
  );
  return (
    <AbsoluteFill>
      <Studio cam={[M2[0] + 0.2, M2[1] - 1.9, 2.5]} look={[M2[0], M2[1] - 0.45, 0]} fov={40} hue="#10264A">
        <BoardPhoto />
        <group position={pos} rotation={[0, -tilt, 0]}>
          <Ssd3D />
          {f > 14 ? <Label3D text="NV3" position={[0, 0.25, 0.08]} scale={0.1} bg={CYAN} color={INK} /> : null}
        </group>
        {screw > 0 ? (
          <mesh position={[M2[0] - half, M2[1], 0.03 + (1 - screw) * 0.5]} rotation={[Math.PI / 2, screw * 8, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.03, 16]} />
            <Mt c="#C9CED3" m={0.9} r={0.2} />
          </mesh>
        ) : null}
      </Studio>
      <Title top={240} size={92} at={4}>Ranura M.2</Title>
      <div style={{ position: "absolute", left: 0, right: 0, top: 960, height: 460, background: "linear-gradient(180deg, rgba(7,11,20,0) 0%, rgba(7,11,20,0.9) 22%, rgba(7,11,20,0.9) 80%, rgba(7,11,20,0) 100%)" }} />
      {bar("PCIe 4.0: su tope", 100, "rgba(255,255,255,0.35)", 1060, r(0.6))}
      {bar("PCIe 3.0: esta placa", 62, CYAN, 1180, r(4.3))}
      <Spec top={1310} at={r(5.8)} size={46} color={GOLD}>funciona igual</Spec>
      <Sequence from={22} durationInFrames={14} layout="none">
        <Audio src={staticFile("sfx/swipe_1.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={40} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/click_1.wav")} volume={0.45} />
      </Sequence>
    </AbsoluteFill>
  );
};

// ---------- 6 · PSU and case ----------
// Pull-back reveal: from the 80 PLUS seal on the box out to the whole box, then the PSU itself.
const Fuente: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, r(3.4)], [4.2, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const swap = k(f, r(4.2), 10);
  return (
    <TechBg hue="#2A2410">
      <div style={{ position: "absolute", left: 90, top: 330, width: 900, height: 900, borderRadius: 26, overflow: "hidden", background: "#FFFFFF", boxShadow: "0 40px 80px rgba(0,0,0,0.55), 0 0 0 2px rgba(91,231,255,0.35)" }}>
        <Img src={pic("fuente-caja.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", scale: String(s), transformOrigin: "80% 27%", opacity: 1 - swap }} />
        <Img src={pic("fuente.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", opacity: swap, scale: String(1 + (f - r(4.2)) * 0.0008) }} />
      </div>
      <Title top={220} size={110} at={r(1.1)}>Fuente 550 W</Title>
      <Spec top={1260} at={r(4.2)} size={44} color="#FFFFFF">anunciada como 80 Plus Bronze</Spec>
      <Price x={540} y={1360} value="$195.415" store="Mercado Libre" at={r(5.4)} size={92} />
      <Credit text="The Mark (tienda)" />
    </TechBg>
  );
};
const Gabinete: React.FC = () => (
  <TechBg hue="#1B1E26">
    <PhotoCard src={pic("gabinete-lado.jpg")} x={540} y={840} w={520} h={810} at={0} from="bottom" />
    <Title top={220} size={104} at={r(0.9)}>Gabinete 6613</Title>
    <Spec top={340} at={r(1.9)} size={50} color="#FFFFFF">Unitec  micro ATX</Spec>
    <Holo x={140} y={1320} s={0.7} pose="present" at={r(0.4)} />
    <Price x={760} y={1300} value="$89.500" store="Mercado Libre" at={r(3.6)} size={100} />
    <Credit text="publicación de Mercado Libre" />
  </TechBg>
);
const Vacio: React.FC = () => {
  const f = useCurrentFrame();
  const x = (at: number) => (
    <svg width={90} height={90} viewBox="0 0 90 90" style={{ opacity: k(f, at, 6) }}>
      <path d="M 15 15 L 75 75 M 75 15 L 15 75" stroke="#FF3B3B" strokeWidth={14} strokeLinecap="round" />
    </svg>
  );
  return (
    <TechBg hue="#1B1E26">
      <PhotoCard src={pic("gabinete-abierto.jpg")} x={540} y={780} w={860} h={870} at={0} from="right" />
      <Doodle kind="circle" x={560} y={420} w={380} h={640} at={r(0.9)} color={GOLD} />
      <Title top={230} size={110} at={r(0.2)} color={GOLD}>Viene vacío</Title>
      <div style={{ position: "absolute", left: 120, top: 1250, display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          ["sin fuente", r(2.0)],
          ["sin ventiladores", r(3.0)],
        ].map(([t, at]) => (
          <div key={t as string} style={{ display: "flex", alignItems: "center", gap: 20, fontFamily: code, fontWeight: 800, fontSize: 46, color: "#FFFFFF", opacity: k(f, at as number, 6) }}>
            {x(at as number)}
            {t}
          </div>
        ))}
      </div>
      <Credit text="publicación de Mercado Libre" />
    </TechBg>
  );
};

// ---------- 7 · Result ----------
const Arma: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 70], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const side = interpolate(f, [80, 110], [0, 0.55], clamp);
  const vStart = 120;
  const v = vertigo(Math.max(0, f - vStart), 9, 17, 90, 5.2);
  const ang = 0.7 - f * 0.003;
  const cam: V3 = [Math.sin(ang) * v.d, 0.8, Math.cos(ang) * v.d];
  const tags = [
    ["estudiar", r(4.4), 560],
    ["trabajar", r(5.2), 650],
    ["programar", r(5.9), 740],
  ] as const;
  return (
    <AbsoluteFill>
      <Studio cam={cam} look={[0, 0.2, 0]} fov={v.fov} hue="#1A2B4A" floorY={-2.05}>
        <FovRig fov={f >= vStart ? v.fov : 40} />
        <Pc3D t={t} side={side} fanSpin={f * 0.3} />
      </Studio>
      <Title top={1180} size={84} at={r(2.4)} color={GOLD}>cerca de 2 millones</Title>
      {tags.map(([t2, at, y]) => (
        <div key={t2} style={{ position: "absolute", left: 60, top: y, fontFamily: code, fontWeight: 800, fontSize: 50, color: "#FFFFFF", opacity: k(f, at, 8), translate: `${(1 - k(f, at, 8)) * -80}px 0`, textShadow: "0 4px 16px #000" }}>
          {t2}
        </div>
      ))}
      <Sequence from={66} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/impact_1.wav")} volume={0.35} />
      </Sequence>
    </AbsoluteFill>
  );
};

const ROWS: [string, string, string, string][] = [
  ["Procesador", "Ryzen 5 5600GT", "Mercado Libre", "$670.000"],
  ["Board", "Gigabyte A520M K V2", "argentOS.tech", "$357.000"],
  ["RAM", "2 × Kingston 8 GB 3200", "Mips Colombia", "$400.000"],
  ["SSD", "Kingston NV3 500 GB", "Mips Colombia", "$340.000"],
  ["Fuente", "Unitec 550 W", "Mercado Libre", "$195.415"],
  ["Gabinete", "Unitec 6613", "Mercado Libre", "$89.500"],
];
// The list: also the gift (a still for a screenshot) — `print` reveals the rows one by one.
const ListaCard: React.FC<{ print?: number; note?: boolean }> = ({ print = 1, note = true }) => (
  <div style={{ width: 800, background: "#F7F9FC", borderRadius: 26, padding: "34px 38px 30px", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", fontFamily: sans, color: INK }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
      <TanoMark size={64} />
      <div style={{ fontFamily: heavy, fontSize: 52, lineHeight: 1 }}>PC cerca de 2 millones</div>
    </div>
    {ROWS.map((row, i) => (
      <div key={row[0]} style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", padding: "12px 0", borderTop: "2px dashed #C9D3E0", opacity: print * ROWS.length > i ? 1 : 0 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 34 }}>{row[1]}</div>
          <div style={{ fontWeight: 600, fontSize: 24, color: "#5B6B80" }}>
            {row[0]} — {row[2]}
          </div>
        </div>
        <div style={{ fontFamily: code, fontWeight: 800, fontSize: 38 }}>{row[3]}</div>
      </div>
    ))}
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: `4px solid ${INK}`, paddingTop: 14, marginTop: 6, opacity: print >= 1 ? 1 : 0 }}>
      <div style={{ fontFamily: heavy, fontSize: 52 }}>TOTAL</div>
      <div style={{ fontFamily: code, fontWeight: 800, fontSize: 58, color: "#C0392B" }}>$2.051.915</div>
    </div>
    {note ? (
      <div style={{ marginTop: 10, fontSize: 24, fontWeight: 600, color: "#5B6B80", opacity: print >= 1 ? 1 : 0 }}>
        Precios de diciembre de 2026. Sin monitor, teclado, mouse ni Windows.
      </div>
    ) : null}
  </div>
);
const Recibo: React.FC = () => {
  const f = useCurrentFrame();
  const print = interpolate(f, [4, 60], [0, 1], clamp);
  return (
    <TechBg hue="#14304A">
      <div style={{ position: "absolute", left: 110, top: 250, translate: `0 ${(1 - k(f, 0, 14)) * 300}px` }}>
        <ListaCard print={print} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: 46, color: "#FF8A8A", opacity: k(f, r(1.2), 8) }}>se pasa por $51.915</div>
      {Array.from({ length: 6 }, (_, i) => (
        <Sequence key={i} from={4 + i * 9} durationInFrames={8} layout="none">
          <Audio src={staticFile("sfx/typing_1.wav")} volume={0.25} />
        </Sequence>
      ))}
    </TechBg>
  );
};

// ---------- Gift ----------
const Regalo: React.FC = () => {
  const f = useCurrentFrame();
  const shutter = interpolate(f, [r(2.6), r(2.6) + 3, r(2.6) + 10], [0, 0.9, 0], clamp);
  const stamp = interpolate(f, [r(4.2), r(4.2) + 6], [2.4, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <TechBg hue="#14304A">
      <div style={{ position: "absolute", left: 140, top: 200 }}>
        <ListaCard />
      </div>
      {f > r(4.2) ? (
        <div style={{ position: "absolute", left: 540, top: 1250, translate: "-50% -50%", scale: String(stamp), rotate: "-6deg", border: "8px solid #E5412D", borderRadius: 18, padding: "14px 30px", color: "#E5412D", fontFamily: heavy, fontSize: 58, lineHeight: 1.05, textAlign: "center", background: "rgba(255,255,255,0.92)" }}>
          ¿Trae la BIOS
          <br />
          actualizada?
        </div>
      ) : null}
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: shutter }} />
      <Sequence from={r(2.6)} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/click_1.wav")} volume={0.6} />
      </Sequence>
      <Sequence from={r(4.2) + 5} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/impact_1.wav")} volume={0.4} />
      </Sequence>
    </TechBg>
  );
};

// ---------- Sale: PC parts → parts of a program made to measure ----------
const TILES = ["cpu-caja-chip.jpg", "board2.png", "ram-modulo.jpg", "ssd-nv3.png", "fuente.jpg", "gabinete-lado.jpg"];
const MODULES = ["Ventas", "Inventario", "Clientes", "Citas", "Facturas", "Reportes"];
const Piezas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#1D1440">
      {TILES.map((t, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const p = k(f, i * 4, 12, back);
        return (
          <div key={t} style={{ position: "absolute", left: 170 + col * 390, top: 380 + row * 300, width: 350, height: 260, borderRadius: 18, background: "#FFFFFF", overflow: "hidden", scale: String(p), rotate: `${(random(`pz${i}`) - 0.5) * 10 * (1 - p)}deg`, boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}>
            <Img src={pic(t)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        );
      })}
      <Title top={250} size={92} at={r(1.0)}>Cada pieza</Title>
      <Spec top={350} at={r(2.4)} size={48} color={GOLD}>para lo que vas a hacer</Spec>
    </TechBg>
  );
};
const ALaMedida: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#1D1440">
      <div style={{ position: "absolute", left: 110, top: 420, width: 860, height: 720, borderRadius: 26, background: "#0E1526", border: "2px solid rgba(91,231,255,0.4)", boxShadow: "0 40px 90px rgba(0,0,0,0.6)", overflow: "hidden", scale: String(0.9 + k(f, 0, 14) * 0.1) }}>
        <div style={{ height: 70, background: "#172238", display: "flex", alignItems: "center", gap: 14, padding: "0 24px" }}>
          {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
            <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />
          ))}
          <div style={{ marginLeft: 20, fontFamily: code, fontWeight: 800, fontSize: 30, color: "#C9D6E8" }}>tu-negocio.app</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, padding: 28 }}>
          {MODULES.map((m, i) => {
            const p = k(f, 6 + i * 5, 10, back);
            return (
              <div key={m} style={{ height: 170, borderRadius: 18, background: i % 3 === 0 ? "#1E3A5F" : i % 3 === 1 ? "#2A1F4A" : "#173A33", padding: 22, scale: String(p), opacity: p > 0 ? 1 : 0 }}>
                <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: "#FFFFFF" }}>{m}</div>
                <div style={{ marginTop: 16, height: 12, width: `${50 + random(`m${i}`) * 40}%`, borderRadius: 6, background: "rgba(255,255,255,0.25)" }} />
                <div style={{ marginTop: 12, height: 12, width: `${30 + random(`n${i}`) * 40}%`, borderRadius: 6, background: "rgba(255,255,255,0.15)" }} />
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 190, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: k(f, r(1.8), 10) }}>
        <TanoMark size={110} />
        <div style={{ fontFamily: heavy, fontSize: 110, color: "#FFFFFF", lineHeight: 1 }}>TanoSoft</div>
      </div>
      <Spec top={1200} at={r(3.0)} size={56} color={GOLD}>software a la medida</Spec>
    </TechBg>
  );
};

// ---------- Close: question, next video, follow ----------
const Cambiarias: React.FC = () => {
  const f = useCurrentFrame();
  const ang = 0.35 + f * 0.004;
  return (
    <AbsoluteFill>
      <Studio cam={[Math.sin(ang) * 10, 0.6, Math.cos(ang) * 10]} look={[0, 0, 0]} fov={40} hue="#2A1A10" floorY={-2.05}>
        <Pc3D t={0} side={0.22} fanSpin={f * 0.3} />
        <spotLight position={[0, 7, 3]} angle={0.5} penumbra={0.6} intensity={60} distance={20} color="#FFE2C0" />
      </Studio>
      <Title top={270} size={104} at={2}>¿Qué le</Title>
      <Title top={380} size={104} at={6} color={GOLD}>cambiarías?</Title>
      <CommentBubble text="Yo le cambiaría…" user="tú" y={1210} at={r(1.4)} color={ORANGE} width={720} />
    </AbsoluteFill>
  );
};
const Proximo: React.FC = () => {
  const f = useCurrentFrame();
  const typed = "LOGIN";
  const n = Math.min(2, Math.max(0, Math.floor((f - r(3.2)) / 8) + 1));
  const crash = f > r(6.6);
  const g = crash ? (random(`g${Math.floor(f / 2)}`) - 0.5) * 30 : 0;
  return (
    <TechBg hue="#101A10">
      <Title top={260} size={64} at={0} color="#C9D6E8">En el próximo video</Title>
      <Title top={350} size={92} at={r(2.0)}>el primer mensaje</Title>
      <Title top={450} size={92} at={r(2.6)} color={CYAN}>de internet</Title>
      <div style={{ position: "absolute", left: 120, top: 620, width: 840, height: 470, borderRadius: 22, background: "#050805", border: "3px solid #3BFF7A55", padding: 40, fontFamily: code, fontWeight: 800, fontSize: 120, color: "#5BFF8E", translate: `${g}px 0`, textShadow: "0 0 24px #5BFF8E" }}>
        <div style={{ fontSize: 34, color: "#5BFF8E99" }}>{"> 29-oct-1969"}</div>
        <div style={{ marginTop: 40, letterSpacing: 20 }}>
          {typed.slice(0, n)}
          <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0 }}>_</span>
        </div>
        {crash ? <div style={{ marginTop: 20, fontSize: 52, color: "#FF5A5A", textShadow: "0 0 20px #FF5A5A" }}>SISTEMA CAÍDO</div> : null}
      </div>
      {crash ? <AbsoluteFill style={{ background: "rgba(255,60,60,0.08)", mixBlendMode: "screen" }} /> : null}
      <Sequence from={r(3.2)} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/typing_1.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={r(6.6)} durationInFrames={20} layout="none">
        <Audio src={staticFile("sfx/glitch_1.wav")} volume={0.45} />
      </Sequence>
    </TechBg>
  );
};
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <TechBg hue="#1A2B4A">
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", scale: String(k(f, 0, 14, back)), rotate: `${Math.sin(f / 30) * 4}deg` }}>
        <TanoMark size={260} />
      </div>
      <Title top={860} size={130} at={6}>TanoSoft</Title>
      <Spec top={1010} at={12} size={52} color={GOLD}>software a tu medida</Spec>
      <div style={{ position: "absolute", left: 540, top: 1190, translate: "-50% -50%", scale: String(k(f, 18, 10, back)), background: "#FE2C55", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 56, padding: "18px 60px", borderRadius: 20 }}>Seguir</div>
    </TechBg>
  );
};

// ---------- Watermark (required by the prompt): TANOSOFT, top-right, ~70 %, above everything ----------
export const Watermark: React.FC = () => (
  <div style={{ position: "absolute", right: 38, top: 120, fontFamily: heavy, fontSize: 44, letterSpacing: 4, color: "#FFFFFF", opacity: 0.7, textShadow: "0 2px 10px rgba(0,0,0,0.7)", pointerEvents: "none" }}>TANOSOFT</div>
);

const Serie = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-pc2m",
  rate: 1.2,
  listOf: 6,
  giftStep: 8,
  music: "music/tech.mp3",
  cycle: ["whip", "flash", "push", "slide", "cut", "wipe", "whip", "iris", "flash", "push"],
  steps: [
    { name: "Gancho", shots: [{ C: Explota, w: 5.1 }, { C: Millones, w: 3.7 }, { C: PromesaLista, w: 4.9 }] },
    { name: "Procesador", shots: [{ C: CpuFoto, w: 6.1 }, { C: Cpu3DSpin, w: 6.0, t: "zoom" }, { C: Disipador, w: 2.9 }] },
    { name: "Board", shots: [{ C: BoardFoto, w: 4.2 }, { C: Socket, w: 4.8 }] },
    { name: "RAM", shots: [{ C: RamFoto, w: 6.2 }, { C: RamSlots, w: 5.9 }] },
    { name: "Seguir", shots: [{ C: Seguir, w: 1 }] },
    { name: "SSD", shots: [{ C: SsdFoto, w: 7.4 }, { C: SsdInstala, w: 8.9 }] },
    { name: "Fuente y gabinete", shots: [{ C: Fuente, w: 6.9 }, { C: Gabinete, w: 5.5 }, { C: Vacio, w: 4.4 }] },
    { name: "Resultado", shots: [{ C: Arma, w: 9.5 }, { C: Recibo, w: 7.3 }] },
    { name: "Regalo", hold: 90, shots: [{ C: Regalo, w: 1 }] },
    { name: "Venta", shots: [{ C: Piezas, w: 4.1 }, { C: ALaMedida, w: 6.9 }] },
    { name: "Próximo video", shots: [{ C: Cambiarias, w: 3.5 }, { C: Proximo, w: 8.1 }, { C: Outro, w: 6.2 }] },
  ],
});

const Video: React.FC = () => (
  <AbsoluteFill>
    <Serie.Component />
    <Watermark />
  </AbsoluteFill>
);
export const TanoPc2m = { Component: Video, total: Serie.total };

// ---------- Thumbnail (also frame 0) ----------
export const MiniPc2m: React.FC = () => (
  <AbsoluteFill>
    <HeroPhoto f={0} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: heavy, lineHeight: 0.95, textShadow: "0 10px 40px rgba(0,0,0,0.85)" }}>
      <div style={{ fontSize: 150, color: "#FFFFFF" }}>¿PC POR</div>
      <div style={{ fontSize: 210, color: GOLD }}>2 MILLONES?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1330, textAlign: "center" }}>
      <span style={{ fontFamily: code, fontWeight: 800, fontSize: 52, color: CYAN, background: "rgba(2,6,14,0.82)", padding: "10px 26px", borderRadius: 12 }}>pieza por pieza, con precios</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: heavy, fontSize: 70, color: "#FFFFFF" }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: GOLD }}>Software a tu medida</div>
      </div>
    </div>
    <Credit text="referencia, Christian Wiediger (Unsplash)" />
    <Watermark />
  </AbsoluteFill>
);
