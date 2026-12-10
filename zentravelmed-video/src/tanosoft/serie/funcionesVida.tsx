// TanoSoft · Las funciones en la vida cotidiana: café, ascensor y supermercado (2026-12-09).
// Built from the user's own prompt. STYLE D: real photos (CC0 / public domain, in public/funciones-vida/,
// kept out of the repo) with 2D and 3D animation on top: a 3D customer at the café counter, a 3D coffee
// machine, the lit "5" on real elevator buttons, products sliding over a real supermarket scanner.
// Three everyday examples; the surprise is the 2nd (the elevator: you use it without knowing how it works).
// The code shown was run for real (node: sumar(10, 20) → 30, sumar(5, 7) → 12).
// Gift: the console trick (F12 → Console → sumar). Closes teasing POO with the cookie mold.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CommentBubble } from "../../efectos/efectos";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-funciones-vida.json";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { Confetti, Stage, Toy } from "../led/kit3d";
import { GiftOpen } from "./apis";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const GOLD = "#F3CF6A";
const CYAN = "#22D3EE";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1.02, ...outline(Math.round(size / 13)) });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", ...style }}>{children}</div>
);
const ease = Easing.bezier(0.6, 0, 0.3, 1);
const CLIENT = { shirt: "#E4572E", hair: "#2A1B12", skin: "#D9A07A" } as const;
const DEV = { shirt: "#2B7FD4", hair: "#1B1B1F", skin: "#E7B58C", glasses: true } as const;

// ---------- Real photo with a slow push-in (Ken Burns) ----------
const Photo: React.FC<{ src: string; from?: number; to?: number; x?: number; y?: number; dur?: number; dim?: number; blur?: number }> = ({ src, from = 1.05, to = 1.18, x = 50, y = 50, dur = 90, dim = 0, blur = 0 }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [from, to], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <Img src={staticFile(`funciones-vida/${src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${x}% ${y}%`, scale: String(s), transformOrigin: `${x}% ${y}%`, filter: blur ? `blur(${blur}px)` : undefined }} />
      {dim ? <AbsoluteFill style={{ background: `rgba(10,8,20,${dim})` }} /> : null}
    </AbsoluteFill>
  );
};
// Tech sweep: thin cyan lines that cross the frame at the start of a shot (the prompt's "efectos tecnológicos").
const Sweep: React.FC<{ at?: number }> = ({ at = 0 }) => {
  const f = useCurrentFrame() - at;
  if (f < 0 || f > 14) return null;
  const p = f / 14;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 0, right: 0, top: `${(p * 140 - 20 + i * 6) % 120}%`, height: 3 + (i % 3) * 2, background: CYAN, opacity: 0.55 - i * 0.06, boxShadow: `0 0 18px ${CYAN}` }} />
      ))}
    </AbsoluteFill>
  );
};
const Tag: React.FC<{ text: string; top: number; at?: number; color?: string }> = ({ text, top, at = 6, color = GOLD }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return (
    <Center top={top} style={{ opacity: p, scale: String(0.7 + 0.3 * p) }}>
      <span style={{ ...big(78, color) }}>{text}</span>
    </Center>
  );
};
// Code with simple colours (keywords purple, names blue, numbers orange).
const KW = new Set(["function", "return", "const"]);
const Code: React.FC<{ lines: string[]; size?: number; chars?: number }> = ({ lines, size = 46, chars = 9999 }) => {
  let left = chars;
  return (
    <div style={{ fontFamily: mono, fontSize: size, lineHeight: 1.5, color: "#E5E7EB", whiteSpace: "pre" }}>
      {lines.map((ln, i) => {
        const shown = ln.slice(0, Math.max(0, left));
        left -= ln.length;
        return (
          <div key={i}>
            {shown.split(/(\b\w+\b)/).map((tok, k) => (
              <span key={k} style={{ color: KW.has(tok) ? "#C084FC" : /^\d+$/.test(tok) ? "#FDBA74" : tok === "sumar" || tok === "hacerCafe" || tok === "subir" ? "#60A5FA" : undefined }}>
                {tok}
              </span>
            ))}
            {shown.length < ln.length && shown.length > 0 ? <span style={{ background: "#E5E7EB" }}>&nbsp;</span> : null}
            {ln === "" ? " " : null}
          </div>
        );
      })}
    </div>
  );
};
const CodeCard: React.FC<{ top: number; children: React.ReactNode; at?: number }> = ({ top, children, at = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top, borderRadius: 24, background: "#0B1020", border: "3px solid #2A3A66", padding: "30px 36px", boxShadow: "0 30px 60px rgba(0,0,0,0.45)", opacity: pop(f, at) }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
        {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
          <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
        ))}
      </div>
      {children}
    </div>
  );
};
// The browser console, drawn the way Chrome shows it (">" for what you type, "<·" for what comes back).
// The values were checked by running the same code (node and the browser).
const Consola: React.FC<{ rows: { q: string; a: string }[]; at?: number; every?: number; top?: number }> = ({ rows, at = 0, every = 16, top = 900 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top, borderRadius: 18, background: "#202124", border: "2px solid #3C4043", overflow: "hidden", boxShadow: "0 30px 60px rgba(0,0,0,0.45)" }}>
      <div style={{ padding: "16px 28px", borderBottom: "2px solid #3C4043", fontFamily: sans, fontWeight: 700, fontSize: 32, color: "#8AB4F8" }}>Consola</div>
      <div style={{ padding: "14px 28px", fontFamily: mono, fontSize: 46, lineHeight: 1.6 }}>
        {rows.map((r, i) => {
          const t = f - at - i * every;
          return (
            <div key={i}>
              {t >= 0 ? (
                <div style={{ color: "#E8EAED" }}>
                  <span style={{ color: "#8AB4F8" }}>{">"} </span>
                  {r.q.slice(0, Math.floor(t * 1.4))}
                </div>
              ) : null}
              {t >= r.q.length / 1.4 + 4 ? (
                <div style={{ color: "#C58AF9" }}>
                  <span style={{ color: "#9AA0A6" }}>{"<·"} </span>
                  {r.a}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ---------- 1 · Hook ----------
const GanchoCafe: React.FC = () => (
  <AbsoluteFill>
    <Photo src="barista.jpg" from={1.02} to={1.2} x={70} y={55} dur={70} />
    <Tag text="preparar un café" top={300} at={4} />
  </AbsoluteFill>
);
const GanchoAscensor: React.FC = () => (
  <AbsoluteFill>
    <Photo src="ascensor-botones.jpg" from={1.15} to={1.45} x={20} y={80} dur={60} />
    <Sweep />
    <Tag text="usar un ascensor" top={300} at={3} />
  </AbsoluteFill>
);
const GanchoSuper: React.FC = () => (
  <AbsoluteFill>
    <Photo src="escaner.jpg" from={1.1} to={1.3} x={45} y={60} dur={60} />
    <Sweep />
    <Tag text="pagar en el supermercado" top={300} at={3} />
  </AbsoluteFill>
);
const TodasPartes: React.FC = () => {
  const f = useCurrentFrame();
  const tiles = ["barista.jpg", "ascensor-botones.jpg", "escaner.jpg"];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #1E2A55 0%, #0A0F22 75%)" }}>
      {tiles.map((t, i) => {
        const p = pop(f, 2 + i * 4);
        return (
          <div key={t} style={{ position: "absolute", left: 90 + i * 310, top: 420 + (i % 2) * 60, width: 280, height: 380, borderRadius: 22, overflow: "hidden", border: `5px solid ${CYAN}`, boxShadow: `0 0 40px ${CYAN}66`, opacity: p, rotate: `${(i - 1) * 5}deg`, scale: String(0.6 + 0.4 * p) }}>
            <Img src={staticFile(`funciones-vida/${t}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
      <Center top={960} style={{ ...big(88), opacity: pop(f, 14) }}>¡Las funciones están</Center>
      <Center top={1060} style={{ ...big(88, GOLD), opacity: pop(f, 18) }}>en todas partes!</Center>
    </AbsoluteFill>
  );
};

// ---------- 2 · The café ----------
const Pedido: React.FC = () => {
  return (
    <AbsoluteFill>
      <Photo src="barista.jpg" from={1.25} to={1.32} x={40} y={40} dur={70} dim={0.15} />
      <Stage cam={[0, 1.3, 4.2]} look={[0, 1.0, 0]} floor={null}>
        <Toy position={[-0.55, -0.35, 0.6]} rotY={0.7} {...CLIENT} mood="happy" anim="wave" />
      </Stage>
      <CommentBubble text="Un café, por favor ☕" user="cliente" y={420} at={6} color="#E4572E" width={720} />
    </AbsoluteFill>
  );
};
// 3D coffee machine: beans, water and milk drop in; a steaming cup slides out.
const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.5, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);
const Maquina: React.FC = () => {
  const f = useCurrentFrame();
  const drop = (start: number) => interpolate(f, [start, start + 14], [3.2, 1.75], { ...clamp, easing: Easing.in(Easing.quad) });
  const gone = (start: number) => (f > start + 14 ? 0 : 1);
  const cupX = interpolate(f, [44, 60], [0, 0.9], { ...clamp, easing: ease });
  const shake = f > 30 && f < 44 ? Math.sin(f * 2.2) * 0.02 : 0;
  return (
    <AbsoluteFill>
      <Photo src="barista.jpg" from={1.3} to={1.3} x={50} y={50} blur={18} dim={0.35} />
      <Stage cam={[0, 1.6, 4.6]} look={[0, 1.3, 0]} floor={null}>
        <group position={[shake, 0, 0]}>
          <mesh position={[0, 1.2, 0]}>
            <boxGeometry args={[1.3, 1.2, 0.8]} />
            <M c="#C9CED6" m={0.6} r={0.25} />
          </mesh>
          <mesh position={[0, 1.88, 0]}>
            <cylinderGeometry args={[0.32, 0.2, 0.25, 24]} />
            <M c="#2A2A2E" />
          </mesh>
          <mesh position={[0, 1.2, 0.41]}>
            <planeGeometry args={[0.7, 0.3]} />
            <meshStandardMaterial color="#0B1020" emissive={CYAN} emissiveIntensity={f > 30 ? 0.5 : 0.1} />
          </mesh>
          <mesh position={[0, 0.55, 0.1]}>
            <boxGeometry args={[1.3, 0.1, 0.9]} />
            <M c="#3A3A40" />
          </mesh>
        </group>
        {[
          { s: 6, c: "#5B3A1E", x: -0.08 },
          { s: 14, c: "#7EC8F0", x: 0.06 },
          { s: 22, c: "#F7F3E8", x: 0 },
        ].map((it, i) =>
          gone(it.s) ? (
            <mesh key={i} position={[it.x, drop(it.s), 0]} rotation={[f * 0.1, f * 0.13, 0]}>
              {i === 0 ? <sphereGeometry args={[0.12, 12, 12]} /> : <boxGeometry args={[0.18, 0.22, 0.18]} />}
              <M c={it.c} />
            </mesh>
          ) : null,
        )}
        <group position={[cupX, 0.62, 0.35]}>
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.17, 0.13, 0.32, 24]} />
            <M c="#FFFFFF" />
          </mesh>
          <mesh position={[0, 0.315, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.01, 24]} />
            <M c="#6B3E1F" />
          </mesh>
          {f > 50
            ? [0, 1, 2].map((k) => {
                const t = ((f - 50 + k * 8) % 24) / 24;
                return (
                  <mesh key={k} position={[(k - 1) * 0.06, 0.4 + t * 0.5, 0]}>
                    <sphereGeometry args={[0.04 + t * 0.05, 8, 8]} />
                    <meshStandardMaterial color="#FFFFFF" transparent opacity={0.6 * (1 - t)} />
                  </mesh>
                );
              })
            : null}
        </group>
      </Stage>
      <Center top={1400} style={{ display: "flex", justifyContent: "center", gap: 18 }}>
        {["café", "agua", "leche"].map((t, i) => (
          <span key={t} style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", background: "rgba(0,0,0,0.5)", borderRadius: 16, padding: "8px 20px", opacity: pop(f, 6 + i * 8) }}>
            {t}
          </span>
        ))}
        <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: INK, background: GOLD, borderRadius: 16, padding: "8px 20px", opacity: pop(f, 50) }}>→ ☕</span>
      </Center>
    </AbsoluteFill>
  );
};
const Pasos: React.FC = () => {
  const f = useCurrentFrame();
  const steps = ["1. moler", "2. echar el agua", "3. servir"];
  return (
    <AbsoluteFill>
      <Photo src="barista.jpg" from={1.4} to={1.55} x={80} y={65} dur={70} dim={0.45} />
      <div style={{ position: "absolute", left: 120, right: 120, top: 520, display: "flex", flexDirection: "column", gap: 26 }}>
        {steps.map((s, i) => {
          const p = pop(f, 4 + i * 10);
          return (
            <div key={s} style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: INK, background: "#FFFFFF", borderRadius: 22, padding: "22px 34px", borderLeft: `14px solid ${CYAN}`, opacity: p, translate: `${(1 - p) * 200}px 0` }}>
              {s}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
const FuncionTarea: React.FC = () => {
  const f = useCurrentFrame();
  const lines = ["function hacerCafe() {", "  moler();", "  echarAgua();", "  servir();", "}"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #3B2414 0%, #1A0F08 100%)" }}>
      <Sweep />
      <Center top={330} style={{ ...big(84, GOLD), opacity: pop(f, 2) }}>FUNCIÓN =</Center>
      <Center top={430} style={{ ...big(84), opacity: pop(f, 6) }}>TAREA ESPECÍFICA</Center>
      <CodeCard top={640} at={10}>
        <Code lines={lines} chars={Math.floor(Math.max(0, f - 14) * 2.2)} />
      </CodeCard>
    </AbsoluteFill>
  );
};

// ---------- 3 · The elevator (the surprise) ----------
// Button "5" sits at the bottom-left of the real panel photo (row 5-9).
const Boton5: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 40], [1.0, 1.7], { ...clamp, easing: ease });
  const press = f > 34;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <div style={{ position: "absolute", inset: 0, scale: String(z), transformOrigin: "37% 30%" }}>
        <Img src={staticFile("funciones-vida/ascensor-botones.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "12% 50%" }} />
        {press ? (
          <div style={{ position: "absolute", left: "37%", top: "30%", width: 220, height: 220, translate: "-50% -50%", borderRadius: "50%", border: `10px solid ${GOLD}`, boxShadow: `0 0 60px 20px ${GOLD}AA, inset 0 0 30px ${GOLD}` }} />
        ) : null}
      </div>
      {/* a cartoon finger comes in and presses */}
      <div style={{ position: "absolute", left: 340, top: interpolate(f, [16, 34, 40], [1950, 640, 670], clamp), width: 120, height: 1300, borderRadius: 60, background: "#E7B58C", border: `6px solid ${INK}`, opacity: f > 44 ? 0 : 1 }} />
      {press ? (
        <div style={{ position: "absolute", left: 400, top: 576, translate: "-50% -50%", ...big(170, GOLD), opacity: pop(f, 36) }}>5</div>
      ) : null}
      <Tag text="piso 5" top={1000} at={40} />
    </AbsoluteFill>
  );
};
const LoQueNoVes: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [10, 60], [1450, 620], { ...clamp, easing: ease });
  const turn = f * 0.12;
  return (
    <AbsoluteFill style={{ background: "#0D1426" }}>
      {/* shaft drawn as a blueprint: what you never see */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1F2C4D" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width={1080} height={1920} fill="url(#grid)" />
        <rect x={340} y={300} width={400} height={1400} fill="none" stroke={CYAN} strokeWidth={6} />
        <circle cx={540} cy={360} r={60} fill="none" stroke={GOLD} strokeWidth={8} />
        <line x1={540} y1={360} x2={540 + Math.cos(turn) * 60} y2={360 + Math.sin(turn) * 60} stroke={GOLD} strokeWidth={8} />
        <line x1={480} y1={360} x2={480} y2={y} stroke="#9CA3AF" strokeWidth={5} />
        <line x1={600} y1={360} x2={600} y2={y} stroke="#9CA3AF" strokeWidth={5} />
        <rect x={400} y={y} width={280} height={300} rx={14} fill="#1E3A8A" stroke={CYAN} strokeWidth={5} />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <g key={k}>
            <line x1={740} y1={1700 - k * 230} x2={790} y2={1700 - k * 230} stroke={CYAN} strokeWidth={4} />
            <text x={805} y={1712 - k * 230} fill={CYAN} fontFamily={mono} fontSize={40}>
              {k}
            </text>
          </g>
        ))}
        <text x={180} y={372} fill={GOLD} fontFamily={sans} fontWeight={700} fontSize={34}>
          motor
        </text>
        <text x={160} y={900} fill="#9CA3AF" fontFamily={sans} fontWeight={700} fontSize={34}>
          cables
        </text>
      </svg>
      <Center top={180} style={{ ...big(70), opacity: pop(f, 4) }}>lo que no ves</Center>
    </AbsoluteFill>
  );
};
const Llamar: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo src="ascensor-adentro.jpg" from={1.0} to={1.12} x={50} y={50} dur={70} dim={0.55} />
      <Sweep />
      <Center top={440} style={{ ...big(70, GOLD), opacity: pop(f, 2) }}>LLAMAR UNA FUNCIÓN</Center>
      <Center top={530} style={{ ...big(70), opacity: pop(f, 6) }}>= PEDIR UNA TAREA</Center>
      <CodeCard top={720} at={12}>
        <Code lines={["subir(5);"]} size={70} chars={Math.floor(Math.max(0, f - 16) * 0.8)} />
      </CodeCard>
      <Center top={1020} style={{ ...big(56), opacity: pop(f, 34) }}>
        la usas sin abrirla
      </Center>
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const at = 60;
  const on = f > at;
  return (
    <AbsoluteFill>
      <Photo src="escaner.jpg" from={1.3} to={1.3} x={50} y={50} blur={16} dim={0.4} />
      <Stage cam={[0, 1.4, 4.4]} look={[0, 1.1, 0]} floor={null}>
        <Toy position={[0, -0.2, 0]} {...DEV} mood="happy" anim={on ? "jump" : "wave"} />
        {on ? <Confetti count={24} area={2.2} top={3.4} /> : null}
      </Stage>
      <Center top={360} style={{ ...big(66), opacity: pop(f, 2) }}>el 3.º lo ves</Center>
      <Center top={450} style={{ ...big(66, GOLD), opacity: pop(f, 6) }}>cada vez que haces mercado</Center>
      <div style={{ position: "absolute", left: 540, top: 1260, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 18, background: on ? T.wine : "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 26, padding: "20px 44px", opacity: pop(f, 20), scale: String(interpolate(f, [at - 4, at, at + 6], [1, 0.9, 1], clamp)) }}>
        <TanoMark size={70} />
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 64, color: on ? "#FFFFFF" : INK, whiteSpace: "nowrap" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4 · The supermarket ----------
const PRODUCTS = [
  { name: "Arroz", price: 4, color: "#F4F4F2" },
  { name: "Leche", price: 3, color: "#7EC8F0" },
  { name: "Pan", price: 2, color: "#E8B04A" },
  { name: "Huevos", price: 6, color: "#F39BB2" },
];
const Caja: React.FC = () => {
  const f = useCurrentFrame();
  let total = 0;
  return (
    <AbsoluteFill>
      <Photo src="escaner.jpg" from={1.05} to={1.15} x={50} y={45} dur={90} />
      {PRODUCTS.map((p, i) => {
        const start = 8 + i * 14;
        const x = interpolate(f, [start, start + 16], [-260, 1300], clamp);
        const scanned = f > start + 8;
        if (scanned) total += p.price;
        return (
          <div key={p.name} style={{ position: "absolute", left: x, top: 1160, width: 230, height: 150, borderRadius: 18, background: p.color, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 800, fontSize: 42, color: INK }}>
            {p.name}
          </div>
        );
      })}
      {/* red scan line under the real scanner */}
      <div style={{ position: "absolute", left: 300, right: 300, top: 1140, height: 6, background: "#FF2D2D", boxShadow: "0 0 24px 8px #FF2D2DAA", opacity: f % 14 < 7 ? 1 : 0.4 }} />
      <div style={{ position: "absolute", left: 220, right: 220, top: 330, borderRadius: 20, background: "#0A0F1E", border: "4px solid #1F2C4D", padding: "20px 34px", fontFamily: mono, fontSize: 64, color: "#5EEAD4", textAlign: "right" }}>
        TOTAL ${total}.000
      </div>
    </AbsoluteFill>
  );
};
const CodigoSumar: React.FC = () => {
  const f = useCurrentFrame();
  const lines = ["function sumar(a, b) {", "  return a + b;", "}"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0F2A24 0%, #07130F 100%)" }}>
      <Sweep />
      <Center top={330} style={{ ...big(70), opacity: pop(f, 2) }}>en código se ve así</Center>
      <CodeCard top={560} at={6}>
        <Code lines={lines} size={52} chars={Math.floor(Math.max(0, f - 6) * 3)} />
      </CodeCard>
      <div style={{ position: "absolute", left: 150, top: 920, display: "flex", gap: 24, opacity: pop(f, 30) }}>
        <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: INK, background: "#FDBA74", borderRadius: 14, padding: "8px 18px" }}>a, b = lo que entra</span>
        <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 40, color: INK, background: "#86EFAC", borderRadius: 14, padding: "8px 18px" }}>return = lo que sale</span>
      </div>
    </AbsoluteFill>
  );
};
const ConsolaSumar: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#121316" }}>
      <Center top={360} style={{ ...big(70), opacity: pop(f, 2) }}>le pasas 10 y 20…</Center>
      <Consola rows={[{ q: "sumar(10, 20)", a: "30" }]} at={8} top={600} />
      <Center top={960} style={{ ...big(120, GOLD), opacity: pop(f, 30), scale: String(0.6 + 0.4 * pop(f, 30)) }}>30</Center>
    </AbsoluteFill>
  );
};
const EntradaSalida: React.FC = () => {
  const f = useCurrentFrame();
  const parts = [
    { t: "ENTRADAS", s: "10 y 20", c: "#FDBA74" },
    { t: "PROCESO", s: "a + b", c: CYAN },
    { t: "RESULTADO", s: "30", c: "#86EFAC" },
  ];
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1C2C4A 0%, #0A0F22 80%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        {parts.map((p, i) => {
          const o = pop(f, 2 + i * 7);
          return (
            <React.Fragment key={p.t}>
              {i > 0 ? <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 70, color: "#FFFFFF", opacity: o }}>↓</div> : null}
              <div style={{ width: 720, borderRadius: 24, border: `6px solid ${p.c}`, background: "rgba(255,255,255,0.06)", padding: "20px 30px", textAlign: "center", opacity: o, scale: String(0.8 + 0.2 * o) }}>
                <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 56, color: p.c }}>{p.t}</div>
                <div style={{ fontFamily: mono, fontSize: 50, color: "#FFFFFF" }}>{p.s}</div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 5 · Why they matter ----------
const Programador: React.FC = () => (
  <AbsoluteFill>
    <Photo src="programador.jpg" from={1.05} to={1.2} x={40} y={50} dur={80} />
    <Tag text="organizar el código" top={330} at={6} />
  </AbsoluteFill>
);
const EnTodasPartes: React.FC = () => {
  const f = useCurrentFrame();
  const tasks = ["Carrito", "Pago", "Factura", "Reporte"];
  const glow = f > 34;
  return (
    <AbsoluteFill style={{ background: "#0B1020" }}>
      <div style={{ position: "absolute", left: 70, right: 70, top: 420, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
        {tasks.map((t, i) => {
          const o = pop(f, 2 + i * 5);
          return (
            <div key={t} style={{ height: 330, borderRadius: 24, background: "#131A33", border: "3px solid #2A3A66", padding: 26, opacity: o }}>
              <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 46, color: "#FFFFFF" }}>{t}</div>
              <div style={{ marginTop: 40, fontFamily: mono, fontSize: 40, borderRadius: 14, padding: "14px 18px", background: glow ? GOLD : "#1F2C4D", color: glow ? INK : "#93C5FD", boxShadow: glow ? `0 0 40px ${GOLD}` : undefined }}>sumar(…)</div>
            </div>
          );
        })}
      </div>
      <Center top={1080} style={{ ...big(80, GOLD), opacity: pop(f, 40) }}>UNA VEZ,</Center>
      <Center top={1175} style={{ ...big(80), opacity: pop(f, 44) }}>EN TODAS PARTES</Center>
    </AbsoluteFill>
  );
};
const Arreglo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo src="programador.jpg" from={1.4} to={1.55} x={40} y={45} dur={70} dim={0.55} />
      <Stage cam={[0, 1.4, 4.2]} look={[0, 1.1, 0]} floor={null}>
        <Toy position={[0.55, -0.3, 0.3]} rotY={-0.5} {...DEV} mood="happy" anim="work" />
      </Stage>
      <Center top={360} style={{ ...big(66), opacity: pop(f, 4) }}>cambias la función…</Center>
      <Center top={450} style={{ ...big(66, GOLD), opacity: pop(f, 20) }}>y se arregla en todas partes</Center>
    </AbsoluteFill>
  );
};

// ---------- 6 · Gift: the console trick (one still image, held) ----------
const Truco: React.FC = () => {
  const f = useCurrentFrame();
  const steps = [
    { n: "1", t: "Presiona F12 en tu computador" },
    { n: "2", t: "Abre la pestaña Consola" },
    { n: "3", t: "Escribe la función y llámala" },
  ];
  return (
    <AbsoluteFill style={{ background: "#0F1222" }}>
      <Center top={250} style={{ ...big(72, GOLD) }}>Tu primera función</Center>
      <div style={{ position: "absolute", left: 80, right: 80, top: 380, display: "flex", flexDirection: "column", gap: 16 }}>
        {steps.map((s, i) => (
          <div key={s.n} style={{ display: "flex", alignItems: "center", gap: 22, opacity: pop(f, 2 + i * 6) }}>
            <div style={{ width: 70, height: 70, borderRadius: 35, background: CYAN, color: INK, fontFamily: sans, fontWeight: 800, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{s.n}</div>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 46, color: "#FFFFFF" }}>{s.t}</div>
          </div>
        ))}
      </div>
      <Consola
        rows={[
          { q: "function sumar(a,b){return a+b;}", a: "undefined" },
          { q: "sumar(5, 7)", a: "12" },
        ]}
        at={20}
        every={40}
        top={760}
      />
      <Center top={1250} style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", opacity: pop(f, 90) }}>📸 tómale pantallazo</Center>
    </AbsoluteFill>
  );
};

// ---------- 7 · Sales ----------
const APPS = [
  { title: "Asistencia", sub: "Iglesia", c: "#2563EB" },
  { title: "Inventario", sub: "Tienda", c: "#16A34A" },
  { title: "Órdenes", sub: "Taller", c: "#DC2626" },
];
const Programas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #F6E7D2 0%, #E9D8BE 100%)" }}>
      <Center top={300} style={{ ...big(70), opacity: pop(f, 2) }}>programas completos</Center>
      {APPS.map((a, i) => {
        const p = pop(f, 6 + i * 6);
        return (
          <div key={a.title} style={{ position: "absolute", left: 90 + i * 310, top: 520 + (i % 2) * 70, width: 280, height: 560, borderRadius: 40, background: "#111", padding: 12, opacity: p, rotate: `${(i - 1) * 6}deg`, translate: `0 ${(1 - p) * 300}px` }}>
            <div style={{ width: "100%", height: "100%", borderRadius: 30, background: "#F1F5F9", overflow: "hidden" }}>
              <div style={{ background: a.c, padding: "40px 20px 20px", color: "#FFFFFF", fontFamily: sans }}>
                <div style={{ fontWeight: 800, fontSize: 34 }}>{a.title}</div>
                <div style={{ fontSize: 24, opacity: 0.85 }}>{a.sub}</div>
              </div>
              {[0, 1, 2, 3].map((k) => (
                <div key={k} style={{ margin: "14px 14px 0", height: 60, borderRadius: 12, background: "#FFFFFF", display: "flex", alignItems: "center", gap: 10, padding: "0 14px" }}>
                  <div style={{ width: 16, height: 16, borderRadius: 8, background: a.c }} />
                  <div style={{ height: 10, width: 120 - k * 18, borderRadius: 5, background: "#E2E8F0" }} />
                </div>
              ))}
            </div>
          </div>
        );
      })}
      <Center top={1200} style={{ ...big(64, GOLD), opacity: pop(f, 28) }}>hechos a la medida</Center>
    </AbsoluteFill>
  );
};
// Animated logo (the prompt asks for a professional logo animation): the mark spins in, the full logo
// plate slides up, a light sweep crosses it.
export const LogoAnim: React.FC<{ tagline?: boolean }> = ({ tagline = true }) => {
  const f = useCurrentFrame();
  const spin = interpolate(f, [0, 18], [-180, 0], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const s = interpolate(f, [0, 18], [0.2, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const plate = interpolate(f, [14, 30], [0, 1], { ...clamp, easing: ease });
  const sweep = interpolate(f, [30, 50], [-40, 140], clamp);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, ${T.bg2} 0%, ${T.bg} 75%)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", justifyContent: "center", rotate: `${spin}deg`, scale: String(s) }}>
        <TanoMark size={220} />
      </div>
      <div style={{ position: "absolute", left: 190, right: 190, top: 680, height: 420, borderRadius: 40, background: "#FFFFFF", overflow: "hidden", opacity: plate, translate: `0 ${(1 - plate) * 120}px`, boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
        <Img src={staticFile("logo-tanosoft.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: `${sweep}%`, width: "18%", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)", rotate: "15deg" }} />
      </div>
      {tagline ? <Center top={1160} style={{ ...big(64, GOLD), opacity: pop(f, 34) }}>software a tu medida</Center> : null}
      <Center top={1260} style={{ fontFamily: sans, fontWeight: 700, fontSize: 46, color: "#FFFFFF", opacity: pop(f, 40) }}>tanosoft.onrender.com</Center>
    </AbsoluteFill>
  );
};

// ---------- 8 · Comments + next ----------
// Teaser for the next video (POO): one mold ("class") stamps out three different objects.
const COOKIES = [
  { name: "galleta1", color: "#E4572E", sabor: "fresa" },
  { name: "galleta2", color: "#8A5A2A", sabor: "chocolate" },
  { name: "galleta3", color: "#F3CF6A", sabor: "vainilla" },
];
export const Proximo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #13203F 0%, #0B1533 100%)" }}>
      <Center top={250} style={{ fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF" }}>En el próximo video</Center>
      <div style={{ position: "absolute", left: 140, right: 140, top: 380, borderRadius: 26, background: "#0A0F1E", border: "4px solid #2A3A66", padding: "34px 40px", fontFamily: "Consolas, monospace", fontSize: 44, lineHeight: 1.45, color: "#E5E7EB", opacity: pop(f, 4) }}>
        <span style={{ color: "#C084FC" }}>class</span> <span style={{ color: "#60A5FA" }}>Galleta</span> {"{"}
        <br />
        &nbsp;&nbsp;sabor
        <br />
        {"}"}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", gap: 46 }}>
        {COOKIES.map((c, i) => {
          const p = pop(f, 22 + i * 9);
          return (
            <div key={c.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: p, translate: `0 ${(1 - p) * -160}px` }}>
              <div style={{ width: 210, height: 210, borderRadius: "50%", background: c.color, border: "8px solid rgba(0,0,0,0.25)", boxShadow: "0 18px 40px rgba(0,0,0,0.4)", position: "relative" }}>
                {[[60, 60], [130, 80], [90, 140], [140, 150]].map(([x, y], k) => (
                  <div key={k} style={{ position: "absolute", left: x, top: y, width: 22, height: 22, borderRadius: "50%", background: "rgba(40,20,10,0.55)" }} />
                ))}
              </div>
              <div style={{ fontFamily: "Consolas, monospace", fontSize: 34, color: "#FFFFFF" }}>{c.sabor}</div>
            </div>
          );
        })}
      </div>
      <Center top={1150} style={{ ...big(78, GOLD), opacity: pop(f, 52) }}>programación orientada</Center>
      <Center top={1245} style={{ ...big(78, GOLD), opacity: pop(f, 56) }}>a objetos</Center>
    </AbsoluteFill>
  );
};

const Comentarios: React.FC = () => (
  <AbsoluteFill>
    <Photo src="barista.jpg" from={1.2} to={1.3} x={60} y={50} dur={90} dim={0.4} blur={10} />
    <CommentBubble text="El microondas ⏱️" user="andrea.dev" y={380} at={6} color="#F59E0B" tilt={-3} width={720} />
    <CommentBubble text="La lavadora: lavar, enjuagar, centrifugar" user="juancho_23" y={640} at={18} color="#16A34A" tilt={2} width={860} />
    <CommentBubble text="¡El cajero automático!" user="mafe.codes" y={920} at={30} color="#EC4899" tilt={-2} width={760} />
  </AbsoluteFill>
);
const Outro: React.FC = () => <LogoAnim tagline={false} />;

export const TanoFuncionesVida = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-funciones-vida",
  rate: 1.2,
  listOf: 3,
  giftStep: 6,
  music: "music/tech.mp3",
  cycle: ["cut", "whip", "zoom", "push", "flash", "slide", "whip", "iris", "cut", "zoom", "wipe", "push"],
  steps: [
    { name: "Gancho", shots: [{ C: GanchoCafe, w: 1.6 }, { C: GanchoAscensor, w: 1.4, t: "whip" }, { C: GanchoSuper, w: 1.4, t: "whip" }, { C: TodasPartes, w: 2.2 }] },
    { name: "1 · El café", n: 1, shots: [{ C: Pedido, w: 3.4 }, { C: Pasos, w: 3.6 }, { C: Maquina, w: 3.2 }, { C: FuncionTarea, w: 4.6 }] },
    { name: "2 · El ascensor", n: 2, shots: [{ C: Boton5, w: 3.6 }, { C: LoQueNoVes, w: 4.0 }, { C: Llamar, w: 4.8 }] },
    { name: "Seguir", shots: [{ C: Seguir, w: 1 }] },
    { name: "3 · El supermercado", n: 3, shots: [{ C: Caja, w: 6.2 }, { C: CodigoSumar, w: 4.6 }, { C: ConsolaSumar, w: 2.6 }, { C: EntradaSalida, w: 1.8 }] },
    { name: "Por qué importan", shots: [{ C: Programador, w: 3.2 }, { C: EnTodasPartes, w: 4.0 }, { C: Arreglo, w: 3.6 }] },
    { name: "Regalo", hold: 100, shots: [{ C: GiftOpen, w: 0.8 }, { C: Truco, w: 10 }] },
    { name: "Venta", shots: [{ C: Programas, w: 4.2 }, { C: LogoAnim, w: 3.6 }] },
    { name: "Comentarios y próximo", shots: [{ C: Comentarios, w: 4.2 }, { C: Proximo, w: 4.4 }, { C: Outro, w: 2.6 }] },
  ],
});

// ---------- Thumbnail (also frame 0): real barista photo ----------
export const MiniFuncionesVida: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile("funciones-vida/barista.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 50%" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,8,20,0.7) 0%, rgba(10,8,20,0) 45%, rgba(10,8,20,0) 70%, rgba(10,8,20,0.75) 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ ...big(130) }}>¿Un café es</div>
      <div style={{ ...big(130, GOLD) }}>una función?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1540, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={92} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.0 }}>
        <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: "#FFFFFF", ...outline(7) }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: GOLD, ...outline(6) }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
