// EdayCopy Digital · shared pieces for the list videos of 2026-12-09 (qué tóner, 5 errores de todos, 5 malos hábitos):
// timing from the ElevenLabs word stamps, chips, ✗/✓ stamps, digital zoom, the comment question, the close, and a few
// 3D props (a cup of tinto, a power strip, a thick book). Sound effects are placed after the render by Real SFX: each
// video lists its moments (`cue`) and exports them through the composition's defaultProps.cues.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import { orbit, Smoke, Sparks, Toy, V3 } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot, SerieStep } from "../tanosoft/serie/SerieTemplate";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, Escribenos, INK, OWNER, TECH } from "./insumos";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
export const RED = "#FF3B30";
export const GREEN = "#16A34A";
export const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
export const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({
  fontFamily: serif,
  fontWeight: 800,
  fontSize: size,
  color,
  lineHeight: 1,
  WebkitTextStroke: `${Math.round(size / 13)}px ${INK}`,
  paintOrder: "stroke fill",
});
export const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
export const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
export { INK, CMYK };

// ---------- Timing from the voice ----------
type VW = { w: string; start: number; end: number };
export type VoiceJson = { seconds: (number | null)[]; words?: VW[][]; voiceId?: string };
export const bare = (w: string) => w.replace(/[¿?¡!.,:;…]/g, "").toLowerCase();
export const timing = (voice: VoiceJson, rate: number) => {
  const W = (voice.words ?? []) as VW[][];
  const sec = (i: number) => voice.seconds[i] as number;
  const startsAt = (i: number, marks: string[]) => {
    const ws = W[i];
    const times = [0];
    let j = 1;
    for (const m of marks) {
      while (j < ws.length && bare(ws[j].w) !== bare(m)) j++;
      times.push(ws[j]?.start ?? sec(i));
      j++;
    }
    return times;
  };
  const shotsOf = (i: number, cs: React.FC[], marks: string[] = []): SerieShot[] => {
    const t = [...startsAt(i, marks), sec(i)];
    return cs.map((C, k) => ({ C, w: Math.max(0.4, t[k + 1] - t[k]) }));
  };
  // Frames from the start of the shot (t0 = the shot's start in voice seconds) to `word`.
  const at = (i: number, word: string, t0 = 0) => {
    const w = W[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === bare(word));
    return Math.max(0, Math.round((((w?.start ?? t0) - t0) / rate) * 30));
  };
  return { W, sec, startsAt, shotsOf, at };
};

// ---------- 2D ----------
export const Dark: React.FC<{ children: React.ReactNode; tint?: string }> = ({ children, tint = "#1F2937" }) => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, ${tint} 0%, #0B0F17 78%)` }}>{children}</AbsoluteFill>
);
export const Chip: React.FC<{ text: string; x: number; y: number; a: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ text, x, y, a, bg = "#FFFFFF", fg = INK, size = 48, rot = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: bg, borderRadius: 999, padding: "12px 30px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", whiteSpace: "nowrap", ...label(size, fg) }}>
      {text}
    </div>
  );
};
// Title of a list item at the top (the template parks the "n/5" number at the top right).
export const Titulo: React.FC<{ t: string; sub?: string; color?: string; a?: number; top?: number }> = ({ t, sub, color = "#FFFFFF", a = 0, top = 290 }) => {
  const f = useCurrentFrame();
  return (
    <>
      <Center top={top} style={{ ...big(t.length > 12 ? 62 : 84, color), scale: String(pop(f, a, 12)), padding: "0 110px" }}>{t}</Center>
      {sub ? <Center top={top + (t.length > 12 ? 82 : 105)} style={{ ...big(sub.length > 24 ? 46 : 54, CMYK.y), opacity: pop(f, a + 6, 10) }}>{sub}</Center> : null}
    </>
  );
};
// Rubber stamp: ✗ (red) or ✓ (green), slammed in at frame `a`.
export const Sello: React.FC<{ ok?: boolean; text: string; x?: number; y?: number; a: number; rot?: number; size?: number }> = ({ ok, text, x = 540, y = 1180, a, rot = -8, size = 70 }) => {
  const f = useCurrentFrame();
  if (f < a) return null;
  const s = interpolate(f, [a, a + 6], [2.4, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.5) });
  const c = ok ? GREEN : RED;
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(s), opacity: interpolate(f, [a, a + 3], [0, 1], clamp), border: `10px solid ${c}`, borderRadius: 24, padding: "10px 34px", background: "rgba(255,255,255,0.92)", whiteSpace: "nowrap", ...label(size, c), boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}>
      {ok ? "✓" : "✗"} {text}
    </div>
  );
};
// Digital zoom (efectos.md #4): a quick punch-in on a beat, then a slow drift.
export const Punch: React.FC<{ a: number; amount?: number; children: React.ReactNode; origin?: string }> = ({ a, amount = 0.14, children, origin = "50% 45%" }) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [a, a + 5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const drift = interpolate(f, [a + 5, a + 90], [0, 0.04], clamp);
  return <AbsoluteFill style={{ scale: String(1 + amount * k + drift), transformOrigin: origin }}>{children}</AbsoluteFill>;
};
// Hand-drawn marker (doodle boil, efectos.md #9): the stroke wobbles a little every 4 frames.
export const Garabato: React.FC<{ kind: "circle" | "cross" | "arrow"; x: number; y: number; w?: number; h?: number; a: number; color?: string }> = ({ kind, x, y, w = 300, h = 200, a, color = CMYK.y }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 10], [0, 1], clamp);
  if (p <= 0) return null;
  const j = (s: string) => (random(`${s}${Math.floor(f / 4)}`) - 0.5) * 8;
  const d =
    kind === "circle"
      ? `M ${x + w / 2 + j("a")} ${y + j("b")} C ${x + w + 20 + j("c")} ${y + j("d")}, ${x + w + 10} ${y + h + j("e")}, ${x + w / 2} ${y + h + j("f")} C ${x - 20 + j("g")} ${y + h}, ${x - 10} ${y + j("h")}, ${x + w / 2 + 30} ${y - 10 + j("i")}`
      : kind === "cross"
        ? `M ${x + j("a")} ${y + j("b")} L ${x + w + j("c")} ${y + h + j("d")} M ${x + w + j("e")} ${y + j("f")} L ${x + j("g")} ${y + h + j("h")}`
        : `M ${x + j("a")} ${y + j("b")} Q ${x + w / 2 + j("c")} ${y - 80} ${x + w + j("d")} ${y + h + j("e")} M ${x + w - 50} ${y + h - 30} L ${x + w} ${y + h} L ${x + w - 10} ${y + h - 60}`;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke={color} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{ strokeDasharray: `${p} 1` }} />
    </svg>
  );
};
// A sheet of paper (2D) with text lines; `stain` draws a grey blotch, `photo` fills it with an image block.
export const Hoja: React.FC<{ x: number; y: number; w?: number; rot?: number; a?: number; stain?: boolean; photo?: boolean; cover?: string }> = ({ x, y, w = 260, rot = 0, a = 0, stain, photo, cover }) => {
  const f = useCurrentFrame();
  const h = w * 1.3;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: "#FFFFFF", borderRadius: 10, boxShadow: "0 14px 30px rgba(0,0,0,0.4)", overflow: "hidden" }}>
      {photo ? (
        <div style={{ position: "absolute", inset: w * 0.08, background: "linear-gradient(160deg, #1E3A8A 0%, #0F766E 45%, #111827 100%)", borderRadius: 6 }} />
      ) : (
        Array.from({ length: 7 }, (_, k) => (
          <div key={k} style={{ position: "absolute", left: w * 0.12, top: w * 0.14 + k * w * 0.14, width: w * (k % 3 === 2 ? 0.5 : 0.76), height: w * 0.045, background: "#2A2E36", borderRadius: 4 }} />
        ))
      )}
      {stain ? <div style={{ position: "absolute", left: w * 0.45, top: h * 0.42, width: w * 0.36, height: w * 0.28, background: "#6B7280", borderRadius: "48% 52% 40% 60%", opacity: 0.8 }} /> : null}
      {cover ? <div style={{ position: "absolute", right: 8, bottom: 6, ...label(w * 0.11, cover === "5 %" ? GREEN : RED) }}>{cover}</div> : null}
    </div>
  );
};

// ---------- 3D props ----------
const M: React.FC<{ c: string; r?: number; m?: number; e?: string; ei?: number }> = ({ c, r = 0.6, m = 0, e, ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={r} metalness={m} emissive={e ?? "#000000"} emissiveIntensity={ei} />
);
// A cup of tinto. `tip` 0..1 tips it over towards +x.
export const Cup3D: React.FC<{ position?: V3; tip?: number; scale?: number }> = ({ position = [0, 0, 0], tip = 0, scale = 1 }) => (
  <group position={position} rotation={[0, 0, -tip * 1.4]} scale={scale}>
    <mesh position={[0, 0.16, 0]}>
      <cylinderGeometry args={[0.14, 0.11, 0.32, 24]} />
      <M c="#FFFFFF" r={0.3} />
    </mesh>
    <mesh position={[0, 0.3, 0]}>
      <cylinderGeometry args={[0.125, 0.125, 0.01, 24]} />
      <M c="#4A2511" r={0.2} />
    </mesh>
    <mesh position={[0.16, 0.17, 0]} rotation={[0, 0, Math.PI / 2]}>
      <torusGeometry args={[0.07, 0.02, 10, 20]} />
      <M c="#FFFFFF" r={0.3} />
    </mesh>
  </group>
);
// Brown puddle that grows with `amount` (0..1).
export const Spill3D: React.FC<{ position?: V3; amount: number }> = ({ position = [0, 0, 0], amount }) =>
  amount > 0 ? (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} scale={[amount, amount * 0.8, 1]}>
      <circleGeometry args={[0.45, 28]} />
      <M c="#4A2511" r={0.1} />
    </mesh>
  ) : null;
// Power strip with `plugs` plugs in it (cables run back).
export const Strip3D: React.FC<{ position?: V3; plugs?: number; glow?: number }> = ({ position = [0, 0, 0], plugs = 5, glow = 0 }) => (
  <group position={position}>
    <mesh position={[0, 0.06, 0]}>
      <boxGeometry args={[1.3, 0.12, 0.3]} />
      <M c="#F3F4F6" r={0.4} />
    </mesh>
    <mesh position={[-0.55, 0.13, 0.08]}>
      <boxGeometry args={[0.1, 0.02, 0.08]} />
      <M c={RED} e={RED} ei={0.4 + glow} />
    </mesh>
    {Array.from({ length: plugs }, (_, k) => {
      const x = -0.35 + k * 0.2;
      const c = ["#1F2937", "#F59E0B", "#111827", "#2563EB", "#1F2937", "#DC2626"][k % 6];
      return (
        <group key={k}>
          <mesh position={[x, 0.2, 0]}>
            <boxGeometry args={[0.13, 0.16, 0.16]} />
            <M c={c} />
          </mesh>
          <mesh position={[x, 0.2, -0.6]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.1, 8]} />
            <M c={c} />
          </mesh>
        </group>
      );
    })}
  </group>
);
// A thick book lying open-face-down on the glass.
export const Book3D: React.FC<{ position?: V3; rotY?: number; press?: number }> = ({ position = [0, 0, 0], rotY = 0, press = 0 }) => (
  <group position={[position[0], position[1] - press * 0.05, position[2]]} rotation={[0, rotY, 0]}>
    <mesh position={[0, 0.16, 0]}>
      <boxGeometry args={[0.9, 0.3, 0.65]} />
      <M c="#FDF6E3" r={0.9} />
    </mesh>
    <mesh position={[0, 0.32, 0]}>
      <boxGeometry args={[0.94, 0.04, 0.69]} />
      <M c="#9B1C1C" />
    </mesh>
    <mesh position={[0, 0.0, 0]}>
      <boxGeometry args={[0.94, 0.04, 0.69]} />
      <M c="#9B1C1C" />
    </mesh>
  </group>
);

// A copier in a room with a person next to it: the default 3D shot of these videos.
export const Escena: React.FC<{
  env?: "azul" | "rosa" | "menta" | "arena" | "noche" | "lila";
  speed?: number;
  copier?: Partial<React.ComponentProps<typeof Copier3D>>;
  person?: Partial<React.ComponentProps<typeof Toy>> | null;
  smoke?: boolean;
  sparks?: boolean;
  children?: React.ReactNode;
  radius?: number;
  height?: number;
  look?: V3;
}> = ({ env = "azul", speed = 0.01, copier, person = { ...OWNER }, smoke, sparks, children, radius = 4.6, height = 2.4, look = [0, 0.9, 0] }) => {
  const f = useCurrentFrame();
  return (
    <World env={env} cam={orbit(0.35 + f * speed, radius, height, look)} look={look}>
      <Copier3D position={[0.35, 0, 0]} {...copier} />
      {person ? <Toy position={[-1.05, 0, 0.45]} rotY={0.6} shirt={OWNER.shirt} {...person} /> : null}
      {smoke ? <Smoke origin={[0.35, 1.5, 0]} count={14} /> : null}
      {sparks ? <Sparks origin={[0.9, 0.9, 0.3]} count={18} /> : null}
      {children}
    </World>
  );
};

// ---------- The comment question ----------
export const Pregunta: React.FC<{ q1: string; q2: string; options: string[]; typed: string; aType: number; aBottom: number }> = ({ q1, q2, options, typed, aType, aBottom }) => {
  const f = useCurrentFrame();
  const txt = Array.from(typed).slice(0, Math.max(0, Math.floor((f - aType) / 2))).join("");
  const cols = options.length > 3 ? 2 : 1;
  return (
    <Dark tint="#2B1B3D">
      <Center top={250} style={{ ...big(64), scale: String(pop(f, 0, 12)) }}>💬 {q1}</Center>
      <Center top={345} style={{ ...big(74, CMYK.y), scale: String(pop(f, 4, 12)) }}>{q2}</Center>
      {options.map((d, k) => {
        const x = cols === 2 ? (k % 2 ? 790 : 290) : 540;
        const y = cols === 2 ? 560 + Math.floor(k / 2) * 140 : 540 + k * 120;
        return (
          <div key={k} style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(pop(f, 8 + k * 4, 9)), background: "#FFFFFF", borderRadius: 20, width: cols === 2 ? 420 : 560, padding: "20px 0", textAlign: "center", ...label(44, INK), boxShadow: "0 10px 26px rgba(0,0,0,0.4)" }}>
            {d}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 90, right: 90, top: 950, scale: String(pop(f, aType - 6, 10)), background: "#FFFFFF", borderRadius: 34, padding: "24px 34px", boxShadow: "0 14px 34px rgba(0,0,0,0.45)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 32, background: CMYK.c, ...label(34), display: "flex", alignItems: "center", justifyContent: "center" }}>tú</div>
          <div style={label(34, "#7A7F8C")}>Escribe un comentario…</div>
        </div>
        <div style={{ ...label(52, INK), minHeight: 64, marginTop: 12 }}>
          {txt}
          <span style={{ opacity: f % 16 < 8 ? 1 : 0 }}>|</span>
        </div>
      </div>
      <Center top={1240} style={{ ...big(58, CMYK.m), opacity: pop(f, aBottom, 8) }}>👇 en los comentarios</Center>
    </Dark>
  );
};

// ---------- Close ----------
export const Venta: React.FC<{ l1: string; l2: string; a2?: number }> = ({ l1, l2, a2 = 10 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(0.4 + f * 0.012, 5.4, 2.6, [0, 1.7, 0])} look={[0, 1.7, 0]}>
        <Copier3D position={[0.5, 0, 0]} />
        <Toy position={[-1.1, 0, 0.5]} rotY={0.6} {...TECH} anim="work" />
      </World>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <EdayLogo width={300} />
      </div>
      <Center top={470} style={{ ...big(66), opacity: pop(f, 6, 8) }}>{l1}</Center>
      <Center top={560} style={{ ...big(62, CMYK.y), opacity: pop(f, a2, 8) }}>{l2}</Center>
    </AbsoluteFill>
  );
};
export { Escribenos, EDAY_CONTACT, EdayLogo };

// ---------- The video ----------
export const makeLista = (o: { voice: VoiceJson; folder: string; rate: number; listOf: number; giftStep: number; steps: SerieStep[]; music?: string }) =>
  makeSerieVideo({
    voice: o.voice as never,
    voiceFolder: o.folder,
    rate: o.rate,
    listOf: o.listOf,
    giftStep: o.giftStep,
    music: o.music ?? "music/warm.wav",
    Badge: () => null,
    brand: {
      Bug: () => (
        <div style={{ position: "absolute", left: 36, top: 100, pointerEvents: "none", opacity: 0.92 }}>
          <EdayLogo width={130} />
        </div>
      ),
      highlight: CMYK.y,
      captionBox: "rgba(20,20,28,0.82)",
      base: INK,
    },
    cycle: ["whip", "zoom", "slide", "push", "flash", "whip", "cube", "zoom"],
    steps: o.steps,
  });
// A list of sound moments, in seconds of the finished video, for Real SFX.
export type Cue = { t: number; type: string; from?: string };
export const wordTime = (starts: number[], W: VW[][], rate: number) => (i: number, word: string, after = 0) => {
  const w = W[i].find((x) => x.start >= after - 0.01 && bare(x.w) === bare(word));
  return (starts[i] + 2 + ((w?.start ?? 0) / rate) * 30) / 30;
};
