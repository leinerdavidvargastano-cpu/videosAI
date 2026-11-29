// 2D phone for "Frontend y backend": the app screen (what you see and touch) and,
// flipped around, the machinery behind it (gears, cables, the database).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import { clamp, pop, T } from "../gitgithub";

export const PHONE_W = 470;
export const PHONE_H = 930;

const Face: React.FC<{ back?: boolean; children: React.ReactNode }> = ({ back, children }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      borderRadius: 74,
      background: "#141016",
      padding: 16,
      boxSizing: "border-box",
      backfaceVisibility: "hidden",
      WebkitBackfaceVisibility: "hidden",
      transform: back ? "rotateY(180deg)" : undefined,
      boxShadow: "0 40px 80px rgba(0,0,0,0.55), inset 0 0 0 3px #3A3340",
    }}
  >
    <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 58, overflow: "hidden", background: back ? "#16121A" : "#FBF6EE" }}>{children}</div>
  </div>
);

// A phone that can turn around (`turn` 0 = screen, 1 = back) and tilt a little.
export const Phone: React.FC<{ x?: number; top?: number; scale?: number; turn?: number; tilt?: number; front: React.ReactNode; back?: React.ReactNode }> = ({
  x = 540,
  top = 420,
  scale = 1,
  turn = 0,
  tilt = 0,
  front,
  back,
}) => (
  <div style={{ position: "absolute", left: x - PHONE_W / 2, top, width: PHONE_W, height: PHONE_H, perspective: 2400, scale: String(scale), transformOrigin: "50% 0%" }}>
    <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateY(${turn * 180 + tilt}deg) rotateX(${tilt * 0.25}deg)` }}>
      <Face>{front}</Face>
      {back ? <Face back>{back}</Face> : null}
    </div>
  </div>
);

const appear = (f: number, at: number | undefined) => (at === undefined ? 1 : pop(f, at, 10));
const rise = (p: number): React.CSSProperties => ({ opacity: p, translate: `0px ${(1 - p) * 60}px` });

// The food-ordering app. Pass `build` to make each block fly in at its own frame.
export const ShopScreen: React.FC<{ build?: [number, number, number, number]; pressAt?: number; loading?: boolean; done?: number }> = ({ build, pressAt, loading, done }) => {
  const f = useCurrentFrame();
  const [a, b, c, d] = build ?? [undefined, undefined, undefined, undefined];
  const press = pressAt === undefined ? 0 : interpolate(f, [pressAt, pressAt + 3, pressAt + 9], [0, 1, 0], clamp);
  const ripple = pressAt === undefined ? -1 : f - pressAt;
  const pulse = 0.55 + 0.25 * Math.sin(f / 5);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: sans }}>
      <div style={{ ...rise(appear(f, a)), background: T.wine, padding: "64px 34px 26px", color: "#FFFFFF" }}>
        <div style={{ fontSize: 24, opacity: 0.75, fontWeight: 500 }}>Hola, ¿qué vas a comer hoy?</div>
        <div style={{ fontSize: 46, fontWeight: 700, marginTop: 4 }}>Pedir comida</div>
      </div>
      <div
        style={{
          ...rise(appear(f, b)),
          margin: "30px 30px 0",
          height: 330,
          borderRadius: 34,
          background: loading ? `rgba(0,0,0,${0.08 * pulse + 0.05})` : `linear-gradient(160deg, #F3CF6A 0%, #E07A3A 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 200,
        }}
      >
        {loading ? null : "🍔"}
      </div>
      <div style={{ ...rise(appear(f, c)), padding: "26px 36px 0" }}>
        {loading ? (
          <>
            <div style={{ height: 34, width: "80%", borderRadius: 12, background: `rgba(0,0,0,${0.1 * pulse})` }} />
            <div style={{ height: 26, width: "55%", borderRadius: 10, background: `rgba(0,0,0,${0.08 * pulse})`, marginTop: 16 }} />
          </>
        ) : (
          <>
            <div style={{ fontSize: 40, fontWeight: 700, color: T.ink }}>Hamburguesa de la casa</div>
            <div style={{ fontSize: 28, color: "#7A6A6E", marginTop: 6 }}>Con papas y gaseosa</div>
          </>
        )}
      </div>
      <div style={{ ...rise(appear(f, d)), position: "absolute", left: 30, right: 30, bottom: 50 }}>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            background: loading ? "#B9A9AD" : done !== undefined && f >= done ? T.green : T.rose,
            color: "#FFFFFF",
            fontSize: 46,
            fontWeight: 700,
            textAlign: "center",
            padding: "30px 0",
            borderRadius: 999,
            scale: String(1 - press * 0.07),
            boxShadow: `0 ${14 - press * 10}px 30px rgba(123,30,51,0.35)`,
          }}
        >
          {loading ? "Cargando…" : done !== undefined && f >= done ? "Pedido listo ✓" : "Comprar"}
          {ripple >= 0 && ripple < 18 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 40 + ripple * 34,
                height: 40 + ripple * 34,
                translate: "-50% -50%",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.35)",
                opacity: 1 - ripple / 18,
              }}
            />
          ) : null}
        </div>
      </div>
      {loading ? (
        <div style={{ position: "absolute", left: "50%", top: 300, width: 120, height: 120, translate: "-50% 0px", borderRadius: "50%", border: "14px solid rgba(123,30,51,0.18)", borderTopColor: T.wine, rotate: `${f * 14}deg` }} />
      ) : null}
    </div>
  );
};

// A fingertip that slides in and taps at frame `at` (x/y in video pixels).
export const Finger: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [at - 14, at - 2], [0, 1], { ...clamp });
  const press = interpolate(f, [at - 2, at + 2, at + 9], [0, 1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: x + (1 - inP) * 260 - 40,
        top: y + (1 - inP) * 340 - 10 + press * 12,
        fontSize: 150,
        opacity: inP,
        scale: String(1 - press * 0.12),
        rotate: "-18deg",
        filter: "drop-shadow(0 18px 20px rgba(0,0,0,0.45))",
      }}
    >
      👆
    </div>
  );
};

// ---------- The back side: what runs behind the screen ----------
const gearPath = (r: number, teeth: number) => {
  const depth = r * 0.2;
  const step = (Math.PI * 2) / teeth;
  const pts: string[] = [];
  for (let k = 0; k < teeth; k++) {
    const a = k * step;
    const p = (ang: number, rr: number) => `${(Math.cos(ang) * rr).toFixed(2)},${(Math.sin(ang) * rr).toFixed(2)}`;
    pts.push(p(a, r - depth), p(a + step * 0.12, r), p(a + step * 0.45, r), p(a + step * 0.57, r - depth));
  }
  return `M${pts.join("L")}Z`;
};

export const Gear: React.FC<{ cx: number; cy: number; r: number; teeth: number; rot: number; color: string }> = ({ cx, cy, r, teeth, rot, color }) => (
  <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
    <path d={gearPath(r, teeth)} fill={color} />
    <circle r={r * 0.32} fill="#16121A" />
    <circle r={r * 0.14} fill={color} />
  </g>
);

// A database: the classic stack of disks.
export const DbStack: React.FC<{ cx: number; cy: number; w: number; color: string; lit?: number }> = ({ cx, cy, w, color, lit = 0 }) => {
  const h = w * 0.28;
  const ry = w * 0.14;
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(0 ${i * h})`}>
          <path d={`M${-w / 2},0 v${h * 0.8} a${w / 2},${ry} 0 0 0 ${w},0 v${-h * 0.8}`} fill={color} />
          <ellipse cx={0} cy={0} rx={w / 2} ry={ry} fill={i === 0 ? "#F3EADC" : color} stroke="#16121A" strokeWidth={4} />
          <circle cx={w * 0.32} cy={h * 0.55} r={w * 0.035} fill={lit > 0.5 && i === 1 ? T.green : "#16121A"} />
        </g>
      ))}
    </g>
  );
};

export const BackScreen: React.FC = () => {
  const f = useCurrentFrame();
  const W = PHONE_W - 32;
  const H = PHONE_H - 32;
  const dot = (k: number) => ((f * 6 + k * 120) % 360) / 360;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
      {/* circuit lines */}
      {[180, 420, 640].map((y, i) => (
        <g key={y}>
          <path d={`M30 ${y} H${W - 30}`} stroke="rgba(233,216,190,0.18)" strokeWidth={6} />
          <circle cx={30 + dot(i) * (W - 60)} cy={y} r={9} fill={i === 1 ? T.green : T.sand} />
        </g>
      ))}
      <Gear cx={150} cy={210} r={95} teeth={12} rot={f * 3} color={T.sand} />
      <Gear cx={292} cy={300} r={62} teeth={9} rot={-f * 4.6 + 10} color={T.rose} />
      <Gear cx={330} cy={150} r={44} teeth={8} rot={f * 6} color={T.beige} />
      <DbStack cx={W / 2} cy={560} w={210} color={T.wine} lit={Math.floor(f / 8) % 2} />
      {/* a small server */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${W / 2 - 150} ${H - 190 + i * 44})`}>
          <rect width={300} height={36} rx={8} fill="#2A2430" stroke="#3A3340" strokeWidth={3} />
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={30 + k * 26} cy={18} r={7} fill={(Math.floor(f / 5) + i + k) % 3 === 0 ? T.green : "#4A4250"} />
          ))}
          <rect x={150} y={12} width={120} height={12} rx={6} fill="#3A3340" />
        </g>
      ))}
    </svg>
  );
};

// Big word at the top of a shot (no pill, no box): "Frontend", "Backend"…
export const Label: React.FC<{ text: string; at?: number; top?: number; color?: string; size?: number; out?: number }> = ({ text, at = 0, top = 250, color = T.beige, size = 128, out }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 10);
  const gone = out === undefined ? 0 : interpolate(f, [out, out + 5], [0, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        textAlign: "center",
        fontFamily: serif,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1,
        color,
        WebkitTextStroke: "4px #1F0A10",
        paintOrder: "stroke fill",
        textShadow: "0 14px 34px rgba(0,0,0,0.55)",
        opacity: p * (1 - gone),
        scale: String(0.6 + 0.4 * p),
        translate: `0px ${gone * -40}px`,
      }}
    >
      {text}
    </div>
  );
};
