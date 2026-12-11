// EdayCopy Digital · Publicidad Ricoh C125 MF (2026-12-11), desde el prompt del usuario.
// Sin mascota (el usuario la quitó). Fotos oficiales de Ricoh en public/maquinas/c125, fuera del repo.
// Efectos: foto real con barrido de luz, giro por los 4 ángulos (tornamesa), mezcla CMYK, 4 funciones
// en cortes con hoja que sale / se duplica / barrido de escáner / fax, contador 0→26, hoja que voltea en 3D,
// íconos de conexión sobre la foto trasera, globo de comentario, alimentador que voltea hojas, pila de 250,
// toma que se aleja (compacta), comentarios y tarjeta de contacto.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-c125.json";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { INK, outline, Text3D } from "./insumos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.2;
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const img = (f: string) => staticFile(`maquinas/c125/${f}`);
const pop = (f: number, at: number, d = 10) => interpolate(f, [at, at + d], [0, 1], { ...clamp, easing: back });
const RAINBOW = "linear-gradient(180deg, #E5412D 0%, #F2A900 22%, #FFD400 38%, #1E9E5A 58%, #1B6FD1 78%, #8E44AD 100%)";
const INSTAGRAM = "@edaycopy";

// ---------- Shot lengths from the voice ----------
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
const shotsOf = (i: number, cs: React.FC[], marks: string[], cutIn: number[] = []): SerieShot[] => {
  const w = cutsAt(i, marks);
  return cs.map((C, k) => ({ C, w: w[k], ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const wordIn = (i: number, word: string, shotStartWord?: string) => {
  const ws = WORDS[i];
  const t0 = shotStartWord ? ws.find((x) => bare(x.w) === shotStartWord.toLowerCase())?.start ?? 0 : 0;
  const w = ws.find((x) => x.start >= t0 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? 0) - t0) / RATE) * 30));
};

// ---------- Building blocks ----------
// Official product photo on a light background (white studio photo blended with multiply), with a light sweep.
const Product: React.FC<{ src?: string; x?: number; y?: number; w?: number; sweepAt?: number; push?: [number, number] }> = ({ src = "c125_mf_straight_angle.jpg", x = 540, y = 1050, w = 980, sweepAt, push = [1, 1.06] }) => {
  const f = useCurrentFrame();
  const sw = sweepAt === undefined ? -1 : interpolate(f, [sweepAt, sweepAt + 22], [-0.4, 1.4], clamp);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.375, width: w, height: w * 0.75, scale: String(interpolate(f, [0, 120], push, clamp)) }}>
      <Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: "contain", mixBlendMode: "multiply", filter: "brightness(1.07) contrast(1.06)", WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 72%, transparent 100%)" }} />
      {sw > -0.4 ? (
        <div style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", background: `linear-gradient(105deg, rgba(255,255,255,0) ${(sw - 0.15) * 100}%, rgba(255,255,255,0.95) ${sw * 100}%, rgba(255,255,255,0) ${(sw + 0.15) * 100}%)` }} />
      ) : null}
    </div>
  );
};
// A real photo as a tilted card over a blurred copy of itself, with a slow push-in.
const PhotoCard: React.FC<{ src: string; y?: number; w?: number; h?: number; bg?: string }> = ({ src, y = 1000, w = 940, h = 940, bg = "#111" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: bg }}>
      <Img src={img(src)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(30px) brightness(0.5)", scale: "1.2" }} />
      <div style={{ position: "absolute", left: 540, top: y, translate: "-50% -50%", width: w, height: h, borderRadius: 36, overflow: "hidden", border: "10px solid #FFFFFF", boxShadow: "0 30px 80px rgba(0,0,0,0.6)", scale: String(0.6 + 0.4 * p), rotate: `${interpolate(f, [0, 90], [-4, 1], clamp)}deg`, background: "#FFFFFF" }}>
        <Img src={img(src)} style={{ width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(f, [0, 120], [1.0, 1.14], clamp)) }} />
      </div>
    </AbsoluteFill>
  );
};
const Callout: React.FC<{ text: string; x: number; y: number; tx: number; ty: number; at: number; color?: string }> = ({ text, x, y, tx, ty, at, color = CMYK.y }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, 9);
  const line = interpolate(f, [at, at + 8], [0, 1], clamp);
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={tx} y1={ty} x2={tx + (x - tx) * line} y2={ty + (y - ty) * line} stroke={color} strokeWidth={6} />
        <circle cx={tx} cy={ty} r={14 * p} fill={color} stroke={INK} strokeWidth={4} />
      </svg>
      <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p), background: color, ...label(48, INK), padding: "10px 24px", borderRadius: 16, border: `5px solid ${INK}`, whiteSpace: "nowrap" }}>{text}</div>
    </>
  );
};
const Counter: React.FC<{ from: number; to: number; at: number; dur?: number; size?: number; color?: string; top: number }> = ({ from, to, at, dur = 24, size = 260, color = "#FFFFFF", top }) => {
  const f = useCurrentFrame();
  const v = Math.round(interpolate(f, [at, at + dur], [from, to], { ...clamp, easing: Easing.out(Easing.cubic) }));
  const kick = interpolate(f, [at + dur, at + dur + 4, at + dur + 10], [1, 1.12, 1], clamp);
  return <Center top={top} style={{ ...big(size, color), scale: String(kick) }}>{v}</Center>;
};
// A printed color sheet (chart + photo block), as on the client's poster.
const ColorSheet: React.FC<{ w?: number; style?: React.CSSProperties }> = ({ w = 420, style }) => (
  <div style={{ width: w, height: w * 1.3, background: "#FFFFFF", border: `5px solid ${INK}`, borderRadius: 8, padding: w * 0.07, boxShadow: "0 16px 30px rgba(0,0,0,0.3)", ...style }}>
    <div style={{ height: "34%", borderRadius: 6, background: "linear-gradient(160deg, #FF9A3C 0%, #E5412D 35%, #1B6FD1 70%, #0B2E5C 100%)" }} />
    <div style={{ display: "flex", alignItems: "flex-end", gap: w * 0.03, height: "30%", marginTop: "6%" }}>
      {[0.5, 0.8, 0.35, 0.95, 0.65].map((h, k) => (
        <div key={k} style={{ flex: 1, height: `${h * 100}%`, background: [CMYK.c, CMYK.m, CMYK.y, "#1E9E5A", "#1B6FD1"][k], borderRadius: 4 }} />
      ))}
    </div>
    {[0.9, 0.75, 0.82].map((x, k) => (
      <div key={k} style={{ width: `${x * 100}%`, height: w * 0.03, background: "#C9CED6", borderRadius: 4, marginTop: w * 0.035 }} />
    ))}
  </div>
);

// ---------- 0. Hook ----------
const MasQueImprimir: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#0B1222" }}>
      <Img src={img("feature_scene_c125_mf.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(interpolate(f, [0, 120], [1.18, 1.0], clamp)) }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,10,25,0.85) 0%, rgba(5,10,25,0) 45%, rgba(5,10,25,0) 70%, rgba(5,10,25,0.6) 100%)" }} />
      <Center top={190} style={big(118)}>¿una impresora</Center>
      <Center top={330} style={{ ...big(118, CMYK.y), scale: String(interpolate(f, [0, 6, 12], [1.25, 0.95, 1], clamp)) }}>que hace más</Center>
      <Center top={470} style={big(118)}>que imprimir?</Center>
    </AbsoluteFill>
  );
};
const Revelar: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #DDE6F2 100%)" }}>
      {[CMYK.c, CMYK.m, CMYK.y].map((c, k) => (
        <div key={k} style={{ position: "absolute", left: 540 + Math.cos(k * 2.1 + f * 0.02) * 330, top: 1150 + Math.sin(k * 2.1 + f * 0.02) * 200, width: 600, height: 600, translate: "-50% -50%", borderRadius: "50%", background: c, opacity: 0.22 * pop(f, k * 3, 12), filter: "blur(40px)" }} />
      ))}
      <Product y={1080} w={1250} sweepAt={8} push={[1.1, 1]} />
      <Center top={180} style={{ ...label(58, "#E5412D"), letterSpacing: 8 }}>RICOH</Center>
      <Text3D text="C125 MF" y={240} size={190} color="#FFFFFF" side="#0B3B7A" at={1} enter="flip" />
      <Center top={500} style={{ ...label(52, INK), opacity: interpolate(f, [10, 18], [0, 1], clamp), letterSpacing: 2 }}>MULTIFUNCIONAL A COLOR 4 EN 1</Center>
    </AbsoluteFill>
  );
};
const QueHaceSola: React.FC = () => {
  const f = useCurrentFrame();
  const q = interpolate(f, [0, 10], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "#05070C" }}>
      <Img src={img("c125_mf_left_angle_adf_open.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.35) saturate(0.6)", scale: String(interpolate(f, [0, 150], [1.3, 1.5], clamp)) }} />
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", fontFamily: serif, fontWeight: 900, fontSize: 620, lineHeight: 1, backgroundImage: RAINBOW, WebkitBackgroundClip: "text", color: "transparent", WebkitTextStroke: `14px ${INK}`, scale: String(q), rotate: `${Math.sin(f / 8) * 6}deg` }}>?</div>
      <Text3D text="¿qué hace sola?" y={260} size={120} color="#FFFFFF" at={wordIn(0, "solita", "y") - 6} enter="swing" />
    </AbsoluteFill>
  );
};

// ---------- 1. Presentation ----------
const ANGULOS = ["c125_mf_straight.jpg", "c125_mf_right_angle.jpg", "c125_mf_backside.jpg", "c125_mf_left_angle.jpg", "c125_mf_straight_angle.jpg"];
const Tornamesa: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.min(ANGULOS.length - 1, Math.floor(f / 11));
  const local = f - k * 11;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, #FFFFFF 0%, #E4EAF2 70%, #C9D4E3 100%)" }}>
      <div style={{ position: "absolute", left: 140, right: 140, top: 1330, height: 70, borderRadius: "50%", background: "radial-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0) 70%)" }} />
      <div style={{ position: "absolute", inset: 0, translate: `${interpolate(local, [0, 4], [k ? 60 : 0, 0], clamp)}px 0px` }}>
        <Product src={ANGULOS[k]} y={1000} w={1250} push={[1, 1]} />
      </div>
      <Center top={200} style={{ ...label(58, "#E5412D"), letterSpacing: 8 }}>RICOH</Center>
      <Center top={270} style={big(150, INK === "#14141C" ? "#FFFFFF" : "#FFFFFF")}>C125 MF</Center>
    </AbsoluteFill>
  );
};
const LaserColor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#FFFFFF" }}>
      {[CMYK.c, CMYK.m, CMYK.y, "#1A1A1A"].map((c, k) => {
        const p = pop(f, k * 3, 12);
        return <div key={k} style={{ position: "absolute", left: 540 + Math.cos(k * 1.57 + 0.6) * 280, top: 1050 + Math.sin(k * 1.57 + 0.6) * 280, width: 820 * p, height: 820 * p, translate: "-50% -50%", borderRadius: "50%", background: c, opacity: 0.8, mixBlendMode: "multiply" }} />;
      })}
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", width: 760, height: 760, borderRadius: 40, background: "#FFFFFF", border: `8px solid ${INK}`, overflow: "hidden", scale: String(pop(f, 6, 12)) }}>
        <Img src={img("c125_mf_right_angle.jpg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      <Text3D text="láser" y={190} size={150} color="#FFFFFF" side={INK} at={wordIn(1, "láser", "una") - 6} enter="drop" />
      <Text3D text="a color" y={360} size={150} color={CMYK.y} side="#4A3300" at={wordIn(1, "color", "una") - 4} enter="swing" />
    </AbsoluteFill>
  );
};
const OficinaNegocio: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <PhotoCard src="c125_mf_right_angle_feature.jpg" y={1050} w={960} h={760} />
      <Text3D text="trabajo diario" y={220} size={120} color="#FFFFFF" at={0} enter="flip" />
      {["oficina", "negocio"].map((t, k) => (
        <div key={t} style={{ position: "absolute", left: k ? 600 : 110, top: 1520, scale: String(pop(f, wordIn(1, t, "hecha"), 9)), background: k ? CMYK.m : CMYK.c, border: `6px solid ${INK}`, borderRadius: 18, padding: "12px 28px", ...label(56) }}>
          {k ? "🏪 negocio" : "🏢 oficina"}
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 2. Four functions ----------
const FUNCS = [
  { t: "IMPRIME", e: "🖨️", c: CMYK.c, w: "imprime" },
  { t: "COPIA", e: "📑", c: CMYK.m, w: "copia" },
  { t: "ESCANEA", e: "🔍", c: CMYK.y, w: "escanea" },
  { t: "FAX", e: "📠", c: "#1E9E5A", w: "envía" },
];
const Cuatro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #22355C 0%, #0A1020 85%)" }}>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", fontFamily: sans, fontWeight: 900, fontSize: 760, lineHeight: 1, backgroundImage: RAINBOW, WebkitBackgroundClip: "text", color: "transparent", WebkitTextStroke: `16px #FFFFFF`, scale: String(pop(f, 2, 12)) }}>4</div>
      <Center top={1260} style={big(110)}>funciones</Center>
      <Center top={1400} style={{ ...big(90, CMYK.y), opacity: interpolate(f, [wordIn(2, "un") - 4, wordIn(2, "un") + 4], [0, 1], clamp) }}>en un solo equipo</Center>
    </AbsoluteFill>
  );
};
const FuncTag: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame();
  const x = FUNCS[k];
  return (
    <>
      <div style={{ position: "absolute", left: 540, top: 250, translate: "-50% -50%", scale: String(pop(f, 0, 9)), background: x.c, border: `8px solid ${INK}`, borderRadius: 28, padding: "14px 40px", boxShadow: `0 12px 0 ${INK}`, display: "flex", gap: 24, alignItems: "center" }}>
        <span style={{ fontSize: 90 }}>{x.e}</span>
        <span style={label(100, k === 2 ? INK : "#FFFFFF")}>{x.t}</span>
      </div>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
        {FUNCS.map((_, j) => (
          <div key={j} style={{ width: 60, height: 14, borderRadius: 7, background: j <= k ? FUNCS[j].c : "rgba(255,255,255,0.35)" }} />
        ))}
      </div>
    </>
  );
};
const Imprime: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [2, 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #DDF3FB 0%, #FFFFFF 100%)" }}>
      <Product src="c125_mf_straight.jpg" y={960} w={1200} push={[1.05, 1]} />
      <div style={{ position: "absolute", left: 540, top: 1150 + out * 420, translate: "-50% -50%", rotate: `${-8 + out * 14}deg`, scale: String(0.5 + out * 0.5) }}>
        <ColorSheet w={360} />
      </div>
      <FuncTag k={0} />
    </AbsoluteFill>
  );
};
const Copia: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [6, 20], [0, 1], { ...clamp, easing: back });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FDE7F3 0%, #FFFFFF 100%)" }}>
      <div style={{ position: "absolute", left: 540 - 250 * p, top: 1050, translate: "-50% -50%", rotate: `${-6 * p}deg` }}>
        <ColorSheet w={400} />
      </div>
      <div style={{ position: "absolute", left: 540 + 250 * p, top: 1050, translate: "-50% -50%", rotate: `${6 * p}deg`, opacity: p }}>
        <ColorSheet w={400} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1600, translate: "-50% -50%", ...big(110, CMYK.m), scale: String(pop(f, 14, 10)) }}>= copia</div>
      <FuncTag k={1} />
    </AbsoluteFill>
  );
};
const Escanea: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [2, 24], [600, 1500], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill style={{ background: "#0B0F1A" }}>
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", filter: "grayscale(1) brightness(0.6)" }}>
        <ColorSheet w={620} />
      </div>
      <div style={{ position: "absolute", left: 540, top: 1050, translate: "-50% -50%", clipPath: `inset(0 0 ${Math.max(0, 1500 - y) / 9.3}% 0)` }}>
        <ColorSheet w={620} />
      </div>
      <div style={{ position: "absolute", left: 80, right: 80, top: y, height: 14, background: "#7CFFB2", boxShadow: "0 0 50px 16px rgba(124,255,178,0.7)" }} />
      <FuncTag k={2} />
    </AbsoluteFill>
  );
};
const Fax: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="c125_mf_control_panel_close_up_feature.jpg" y={1080} w={980} h={820} />
    <FuncTag k={3} />
  </AbsoluteFill>
);

// ---------- 3. Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const tap = wordIn(3, "sigue") + 8;
  const pressed = f > tap + 4;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #12306B 0%, #071433 100%)" }}>
      <div style={{ position: "absolute", left: 540, top: 640, translate: "-50% -50%", width: 760, padding: "50px 0 60px", borderRadius: 48, background: "#FFFFFF", border: `8px solid ${INK}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, scale: String(pop(f, 0, 12)) }}>
        <EdayLogo width={360} />
        <div style={label(46, INK)}>Tecnología y soluciones para tu negocio</div>
        <div style={{ background: pressed ? "#E3E6EB" : CMYK.m, color: pressed ? INK : "#FFFFFF", ...label(64, pressed ? INK : "#FFFFFF"), padding: "20px 80px", borderRadius: 24, scale: String(interpolate(f, [tap, tap + 3, tap + 8], [1, 0.9, 1], clamp)) }}>
          {pressed ? "Siguiendo ✓" : "Seguir"}
        </div>
      </div>
      <div style={{ position: "absolute", left: 600, top: interpolate(f, [0, tap], [1500, 830], { ...clamp, easing: Easing.out(Easing.cubic) }), fontSize: 130, rotate: "-20deg" }}>👆</div>
      <Center top={1130} style={big(86, CMYK.y)}>conoce cada máquina</Center>
      <Center top={1240} style={big(86)}>antes de escogerla</Center>
    </AbsoluteFill>
  );
};

// ---------- 4. Features ----------
const Velocidad: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#101A33" }}>
      {Array.from({ length: 10 }, (_, k) => {
        const t = (f * 2.2 + k * 23) % 230;
        return (
          <div key={k} style={{ position: "absolute", left: -260 + t * 7, top: 1050 + ((k * 137) % 520), rotate: `${t * 2}deg`, opacity: 0.9 }}>
            <ColorSheet w={150} />
          </div>
        );
      })}
      <Center top={260} style={{ ...label(60, "#BFE0FF"), letterSpacing: 4 }}>HASTA</Center>
      <Counter from={0} to={26} at={wordIn(4, "veintiséis") - 6} dur={20} top={340} size={360} color={CMYK.y} />
      <Center top={720} style={big(84)}>páginas por minuto</Center>
    </AbsoluteFill>
  );
};
const DobleCara: React.FC = () => {
  const f = useCurrentFrame();
  const r = interpolate(f, [8, 36], [0, 180], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #E6F7EE 0%, #FFFFFF 100%)", perspective: 1600 }}>
      <div style={{ position: "absolute", left: 540, top: 1080, width: 560, height: 730, translate: "-50% -50%", transformStyle: "preserve-3d", transform: `rotateY(${r}deg) rotateX(8deg)` }}>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden" }}>
          <ColorSheet w={560} />
          <div style={{ position: "absolute", right: 24, bottom: 24, ...big(90, INK) }}>1</div>
        </div>
        <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
          <ColorSheet w={560} />
          <div style={{ position: "absolute", right: 24, bottom: 24, ...big(90, INK) }}>2</div>
        </div>
      </div>
      <Text3D text="por las dos caras" y={220} size={110} color="#FFFFFF" side="#0A4A2A" at={0} enter="swing" />
      <Center top={1530} style={{ ...big(70, INK), opacity: interpolate(f, [36, 44], [0, 1], clamp) }}>sin voltear la hoja</Center>
    </AbsoluteFill>
  );
};
const CONEX = [
  { t: "Wi-Fi", e: "📶", w: "wi-fi", c: CMYK.c },
  { t: "Ethernet", e: "🔌", w: "cable", c: CMYK.m },
  { t: "USB", e: "🔗", w: "usb", c: CMYK.y },
];
const Conexion: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #E2E8F1 100%)" }}>
      <Product src="c125_mf_backside.jpg" y={1120} w={1150} push={[1, 1.08]} />
      <Center top={180} style={big(110, "#FFFFFF")}>se conecta por</Center>
      {CONEX.map((x, k) => (
        <div key={x.t} style={{ position: "absolute", left: 540, top: 430 + k * 150, translate: "-50% 0", scale: String(pop(f, wordIn(4, x.w, "se"), 9)), background: x.c, border: `6px solid ${INK}`, borderRadius: 22, padding: "10px 36px", display: "flex", gap: 20, alignItems: "center", boxShadow: `0 10px 0 ${INK}` }}>
          <span style={{ fontSize: 64 }}>{x.e}</span>
          <span style={label(66, k === 2 ? INK : "#FFFFFF")}>{x.t}</span>
        </div>
      ))}
    </AbsoluteFill>
  );
};
const Pantalla: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="c125_mf_straight_top_control_panel_close_up.jpg" y={1060} w={980} h={880} />
    <Text3D text="pantalla táctil" y={180} size={120} color="#FFFFFF" at={0} enter="flip" />
    <Callout text={'4,3" a color'} x={540} y={1640} tx={540} ty={1250} at={wordIn(4, "cuatro", "tiene")} />
  </AbsoluteFill>
);

// ---------- 5. What it does by itself (the open question from the hook) ----------
const LoQueHaceSola: React.FC = () => (
  <AbsoluteFill style={{ background: "#1C1430" }}>
    <Img src={img("c125_mf_left_angle_adf_open.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "blur(18px) brightness(0.45)" }} />
    <CommentBubble text="¿y qué era lo que hacía sola? 🤔" user="papeleria_belen" y={760} at={1} width={860} />
  </AbsoluteFill>
);
const Alimentador: React.FC = () => {
  const f = useCurrentFrame();
  const cycle = 16;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFF8D6 0%, #FFFFFF 100%)", perspective: 1400 }}>
      <Product src="c125_mf_left_angle.jpg" y={1180} w={1200} push={[1.0, 1.12]} />
      {[0, 1, 2].map((k) => {
        const t = ((f + k * (cycle / 3)) % cycle) / cycle;
        return (
          <div key={k} style={{ position: "absolute", left: 540 + (t - 0.5) * 260, top: 860 - Math.sin(t * Math.PI) * 120, translate: "-50% -50%", transform: `rotateY(${t * 180}deg)`, opacity: 0.95 }}>
            <ColorSheet w={240} />
          </div>
        );
      })}
      <Center top={160} style={{ ...label(56, INK), letterSpacing: 2 }}>ALIMENTADOR AUTOMÁTICO</Center>
      <Center top={250} style={{ ...big(110, CMYK.m), scale: String(pop(f, wordIn(5, "copia", "le") - 4, 10)) }}>copia y escanea</Center>
      <Center top={390} style={{ ...big(90, INK), scale: String(pop(f, wordIn(5, "ambos", "le") - 4, 10)) }}>las 2 caras, sola</Center>
    </AbsoluteFill>
  );
};
const Bandeja: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [4, 40], [0, 250], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #DDEBFF 0%, #FFFFFF 100%)" }}>
      {Array.from({ length: Math.ceil(n / 10) }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 240 + ((k * 7) % 5) - 2, top: 1600 - k * 26, width: 600, height: 22, background: "#FFFFFF", border: `3px solid ${INK}`, borderRadius: 3, boxShadow: "0 4px 0 rgba(0,0,0,0.08)" }} />
      ))}
      <Center top={220} style={big(300, CMYK.c)}>{n}</Center>
      <Center top={540} style={big(90, INK)}>hojas en la bandeja</Center>
    </AbsoluteFill>
  );
};
const Compacta: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 40], [2.2, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#0B1222" }}>
      <Img src={img("feature_scene_c125_mf.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", scale: String(z) }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(5,10,25,0.75) 0%, rgba(5,10,25,0) 40%)" }} />
      <Text3D text="diseño compacto" y={220} size={120} color="#FFFFFF" at={wordIn(5, "diseño", "todo") - 4} enter="drop" />
    </AbsoluteFill>
  );
};

// ---------- 6. Close ----------
const ParaTuNegocio: React.FC = () => (
  <AbsoluteFill>
    <PhotoCard src="feature_scene_c125_mf.jpg" y={1060} w={960} h={1100} />
    <Text3D text="¿para tu oficina" y={170} size={110} color="#FFFFFF" at={0} enter="swing" />
    <Text3D text="o tu negocio?" y={300} size={110} color={CMYK.y} side="#4A3300" at={wordIn(6, "negocio") - 4} enter="flip" />
  </AbsoluteFill>
);
const Opcion: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, #FFFFFF 0%, #DCE5F0 75%)" }}>
    <Product src="c125_mf_straight_angle.jpg" y={1050} w={1250} sweepAt={6} push={[1, 1.08]} />
    <Center top={470} style={{ ...label(58, "#E5412D"), letterSpacing: 8 }}>RICOH C125 MF</Center>
    <Text3D text="excelente opción" y={240} size={120} color="#FFFFFF" side="#0B3B7A" at={wordIn(6, "excelente", "esta") - 6} enter="swing" />
  </AbsoluteFill>
);
const TeAyudamos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #FFFFFF 0%, #E3E9F1 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 200, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 10)) }}>
        <EdayLogo width={440} />
      </div>
      <Center top={620} style={big(70, INK)}>te ayudamos a encontrar</Center>
      <Center top={720} style={big(76, CMYK.m)}>el equipo que necesitas</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 940, display: "flex", justifyContent: "center", gap: 18 }}>
        {[CMYK.c, CMYK.m, CMYK.y, "#1A1A1A"].map((c, k) => (
          <div key={k} style={{ width: 150, height: 20, borderRadius: 10, background: c, scale: `${pop(f, 8 + k * 3, 8)} 1` }} />
        ))}
      </div>
      <Product src="c125_mf_right_angle.jpg" y={1300} w={900} push={[0.95, 1.02]} />
      <Center top={1040} style={{ ...label(56, INK), letterSpacing: 3, opacity: interpolate(f, [16, 24], [0, 1], clamp) }}>SOLUCIONES PARA TU NEGOCIO</Center>
    </AbsoluteFill>
  );
};
const Final: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #0D1B3D 0%, #050A18 100%)" }}>
    <Center top={260} style={big(110)}>¿y tú, para qué</Center>
    <Center top={390} style={big(110, CMYK.y)}>la usarías?</Center>
    <CommentBubble text="para la oficina, sacar facturas a color 🧾" user="contadora_itagui" y={720} at={10} width={860} tilt={-2} />
    <CommentBubble text="en el colegio, para las guías 📚" user="profe_bello" y={1000} at={24} width={760} tilt={2} />
    <CommentBubble text="¡papelería! copias y escaneos todo el día" user="papeleria_laureles" y={1280} at={38} width={900} tilt={-1} />
  </AbsoluteFill>
);
// Contact card over everything for the last ~3.3 s (after the last word).
const CONTACT_LEN = 100;
const Contacto: React.FC = () => {
  const f = useCurrentFrame();
  const c = interpolate(f, [0, 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0D1B3D 0%, #050A18 100%)", opacity: c }}>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${(1 - c) * 200}px` }}>
        <div style={{ position: "absolute", left: 540, top: 360, translate: "-50% -50%", background: "#FFFFFF", borderRadius: 40, padding: "36px 60px" }}>
          <EdayLogo width={400} />
        </div>
        <Center top={640} style={big(96)}>¡Contáctanos y</Center>
        <Center top={750} style={big(96, CMYK.y)}>solicita información!</Center>
        <div style={{ position: "absolute", left: 0, right: 0, top: 960, display: "flex", flexDirection: "column", alignItems: "center", gap: 34 }}>
          <div style={{ background: "#25D366", borderRadius: 30, padding: "18px 48px", ...label(64), boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
          <div style={{ background: "linear-gradient(90deg, #F58529, #DD2A7B, #8134AF)", borderRadius: 30, padding: "18px 48px", ...label(64), boxShadow: "0 12px 0 #5B1F7A" }}>Instagram {INSTAGRAM}</div>
          <div style={label(44, "#BFD0EA")}>{EDAY_CONTACT.web}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-c125",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  music: "music/tech.mp3",
  Badge: () => null,
  brand: {
    // Logo como marca de agua todo el video (arriba a la derecha).
    Bug: () => (
      <div style={{ position: "absolute", right: 30, top: 40, opacity: 0.85, pointerEvents: "none", background: "rgba(255,255,255,0.92)", borderRadius: 16, padding: "6px 10px" }}>
        <EdayLogo width={100} />
      </div>
    ),
    highlight: CMYK.y,
    captionBox: "rgba(10,16,34,0.82)",
    base: INK,
  },
  cycle: ["cut", "whip", "zoom", "flash", "slide", "cut", "iris", "whip"],
  steps: [
    { name: "Gancho", shots: shotsOf(0, [MasQueImprimir, Revelar, QueHaceSola], ["entonces", "y"], [1]) },
    { name: "Presentación", shots: shotsOf(1, [Tornamesa, LaserColor, OficinaNegocio], ["una", "hecha"]) },
    { name: "Cuatro funciones", shots: shotsOf(2, [Cuatro, Imprime, Copia, Escanea, Fax], ["imprime", "copia", "escanea", "envía"], [2, 3, 4]) },
    { name: "Seguir", shots: [{ C: Seguir }] },
    { name: "Características", shots: shotsOf(4, [Velocidad, DobleCara, Conexion, Pantalla], ["y", "se", "tiene"]) },
    { name: "Lo que hace solita", shots: shotsOf(5, [LoQueHaceSola, Alimentador, Bandeja, Compacta], ["le", "además", "todo"]) },
    { name: "Cierre", shots: shotsOf(6, [ParaTuNegocio, Opcion, TeAyudamos, Final], ["esta", "en", "y"]) },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  { at: 0, file: "encendido", vol: 0.4 },
  { at: wordFrame(0, "entonces"), file: "riser", vol: 0.35 },
  { at: wordFrame(0, "conocer"), file: "golpe", vol: 0.5 },
  { at: wordFrame(0, "solita"), file: "latido", vol: 0.5 },
  { at: wordFrame(1, "ricoh"), file: "camara", vol: 0.45 },
  { at: wordFrame(1, "color"), file: "sello", vol: 0.45 },
  { at: wordFrame(2, "cuatro"), file: "golpe", vol: 0.5 },
  { at: wordFrame(2, "imprime"), file: "papel", vol: 0.55 },
  { at: wordFrame(2, "copia"), file: "papel", vol: 0.5 },
  { at: wordFrame(2, "escanea"), file: "escaner", vol: 0.3, dur: 40 },
  { at: wordFrame(2, "fax"), file: "telefono", vol: 0.35, dur: 40 },
  { at: Base.starts[3] + 10, file: "tap", vol: 0.7 },
  { at: wordFrame(4, "veintiséis"), file: "zoom", vol: 0.45 },
  { at: wordFrame(4, "caras"), file: "papel", vol: 0.5 },
  { at: wordFrame(4, "wi-fi"), file: "tap", vol: 0.6 },
  { at: wordFrame(4, "cable"), file: "tap", vol: 0.6 },
  { at: wordFrame(4, "usb"), file: "tap", vol: 0.6 },
  { at: wordFrame(4, "pantalla"), file: "camara", vol: 0.4 },
  { at: Base.starts[5] + 3, file: "burbuja", vol: 0.6 },
  { at: wordFrame(5, "montón"), file: "papel", vol: 0.5 },
  { at: wordFrame(5, "escanea"), file: "escaner", vol: 0.3, dur: 45 },
  { at: wordFrame(5, "doscientas"), file: "monedas", vol: 0.3 },
  { at: wordFrame(5, "compacto"), file: "golpe", vol: 0.45 },
  { at: wordFrame(6, "excelente"), file: "sello", vol: 0.45 },
  { at: wordFrame(6, "edaycopy"), file: "riser", vol: 0.3 },
  { at: wordFrame(6, "y", 10) + 12, file: "burbuja", vol: 0.5 },
  { at: Base.total - CONTACT_LEN + 6, file: "whatsapp", vol: 0.6 },
];

export const EdayC125 = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      <Sequence from={Base.total - CONTACT_LEN} durationInFrames={CONTACT_LEN} name="Contacto">
        <Contacto />
      </Sequence>
      {SFX.map((x, k) => (
        <Sequence key={k} from={Math.max(0, x.at)} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};
