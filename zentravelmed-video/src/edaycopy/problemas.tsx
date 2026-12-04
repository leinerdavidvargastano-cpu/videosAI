// EdayCopy Digital · ¿Tu fotocopiadora está fallando? Descubre por qué (2026-12-04). From the user's master prompt;
// script approved ("hazlo"). Teaches the three origins of a failure: network/software (IP, drivers, print queue,
// scan to e-mail/folder), firmware (embedded software, never shown as a physical part; updates only as the
// manufacturer says, no procedures) and hardware (rollers, fuser, drum, sensors). No prices, no universal fixes.
// Real copier photos (Wikimedia Commons, unaltered) + 2D interfaces/diagrams + the 3D toy kit.
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans, serif } from "../fonts";
import voice from "../voiceover-eday-problemas.json";
import { orbit, Toy } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { makeSerieVideo, SerieShot } from "../tanosoft/serie/SerieTemplate";
import { CommentBubble } from "../efectos/efectos";
import { CMYK, EDAY_CONTACT, EdayLogo } from "./components/Copier";
import { Copier3D, Drum3D, INK, OWNER, outline, Sheet, Text3D } from "./insumos";
import { Credit, FotoBg } from "../estilos/fotos";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const back = Easing.bezier(0.3, 1.6, 0.5, 1);
const RATE = 1.15;
const RED = "#FF3B30";
const GREEN = "#22C55E";
const CYAN = "#3BD3FF";
const NAVY = "#071427";
const big = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: serif, fontWeight: 800, fontSize: size, color, lineHeight: 1, ...outline(Math.round(size / 13)) });
const label = (size: number, color = "#FFFFFF"): React.CSSProperties => ({ fontFamily: sans, fontWeight: 800, fontSize: size, color, lineHeight: 1.05 });
const mono = (size: number, color = CYAN): React.CSSProperties => ({ fontFamily: "monospace", fontWeight: 700, fontSize: size, color, lineHeight: 1.1 });
const Center: React.FC<{ top: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ top, children, style }) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", ...style }}>{children}</div>
);
const pop = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], { ...clamp, easing: back });
const ph = (n: string) => `eday-problemas/${n}.jpg`;

// ---------- Timing from the voice ----------
type VW = { w: string; start: number; end: number };
const WORDS = voice.words as VW[][];
const bare = (w: string) => w.replace(/[¿?¡!.,:;…]/g, "").toLowerCase();
const startsAt = (i: number, marks: string[]) => {
  const ws = WORDS[i];
  const times = [0];
  let j = 1;
  for (const m of marks) {
    while (j < ws.length && bare(ws[j].w) !== m.toLowerCase()) j++;
    times.push(ws[j]?.start ?? (voice.seconds[i] as number));
    j++;
  }
  return times;
};
const shotsOf = (i: number, cs: React.FC[], marks: string[], cutIn: number[] = []): SerieShot[] => {
  const t = [...startsAt(i, marks), voice.seconds[i] as number];
  return cs.map((C, k) => ({ C, w: Math.max(0.4, t[k + 1] - t[k]), ...(cutIn.includes(k) ? { t: "cut" as const } : {}) }));
};
const at = (i: number, word: string, t0 = 0) => {
  const w = WORDS[i].find((x) => x.start >= t0 - 0.01 && bare(x.w) === word.toLowerCase());
  return Math.max(0, Math.round((((w?.start ?? t0) - t0) / RATE) * 30));
};

const CR: Record<string, string> = {
  router: "Dinkun Chen · CC BY-SA 4.0",
  ricoh: "Dinkun Chen · CC BY-SA 4.0",
  konica: "Baron Maddock · CC BY 4.0",
  canon: "Baron Maddock · CC BY 4.0",
  xerox: "Baron Maddock · CC BY 4.0",
  kyocera: "Mr.ちゅらさん · CC BY-SA 4.0",
  sharp: "Solomon203 · CC BY-SA 4.0",
  tecnico: "B722N · CC BY-SA 4.0",
  tambor: "Raimond Spekking · CC BY-SA 4.0",
  rodillos: "Klosito · CC BY-SA 3.0",
};
const credit = (...ns: string[]) => `${ns.map((n) => CR[n]).join(" · ")} · Wikimedia Commons`;

// ---------- Building blocks ----------
const Chip: React.FC<{ text: string; x: number; y: number; a: number; bg?: string; fg?: string; size?: number; rot?: number }> = ({ text, x, y, a, bg = "#FFFFFF", fg = INK, size = 48, rot = 0 }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: bg, borderRadius: 999, padding: "12px 30px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)", whiteSpace: "nowrap", ...label(size, fg) }}>{text}</div>;
};
// Big headline on a dark band so it reads over any photo.
const Headline: React.FC<{ lines: string[]; top?: number; a?: number; color?: string; size?: number }> = ({ lines, top = 250, a = 0, color = CMYK.y, size = 84 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, scale: String(pop(f, a, 12)) }}>
      {lines.map((l, k) => (
        <div key={k} style={{ ...big(size, k === lines.length - 1 ? color : "#FFFFFF"), textAlign: "center" }}>{l}</div>
      ))}
    </div>
  );
};
// Dark "tech" background with a moving grid and glow.
const TechBg: React.FC<{ tint?: string }> = ({ tint = CYAN }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #0F2747 0%, ${NAVY} 75%)`, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${tint}22 2px, transparent 2px), linear-gradient(90deg, ${tint}22 2px, transparent 2px)`, backgroundSize: "90px 90px", backgroundPosition: `0 ${f * 1.5}px` }} />
    </AbsoluteFill>
  );
};
// Generic desktop window (no brand logos).
const Win: React.FC<{ x: number; y: number; w: number; title: string; a?: number; children: React.ReactNode; accent?: string; rot?: number }> = ({ x, y, w, title, a = 0, children, accent = "#2F6FEB", rot = 0 }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, translate: "-50% 0", rotate: `${rot}deg`, scale: String(pop(f, a, 9)), background: "#F4F6FA", borderRadius: 18, boxShadow: "0 24px 60px rgba(0,0,0,0.5)", overflow: "hidden", border: "2px solid #C9D2E0" }}>
      <div style={{ background: accent, padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={label(30)}>{title}</div>
        <div style={{ display: "flex", gap: 12 }}>{["—", "□", "✕"].map((c) => <div key={c} style={label(26)}>{c}</div>)}</div>
      </div>
      <div style={{ padding: 24 }}>{children}</div>
    </div>
  );
};
const Toast: React.FC<{ text: string; y: number; a: number; color?: string }> = ({ text, y, a, color = RED }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [a, a + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "absolute", left: 540, top: y, translate: `-50% ${(1 - p) * 60}px`, opacity: p, background: "#FFFFFF", borderLeft: `14px solid ${color}`, borderRadius: 16, padding: "18px 30px", boxShadow: "0 18px 40px rgba(0,0,0,0.45)", display: "flex", alignItems: "center", gap: 18, whiteSpace: "nowrap" }}>
      <div style={{ width: 52, height: 52, borderRadius: 26, background: color, ...label(38), display: "flex", alignItems: "center", justifyContent: "center" }}>!</div>
      <div style={label(42, INK)}>{text}</div>
    </div>
  );
};
// Flat copier icon (for diagrams).
const CopierIcon: React.FC<{ x: number; y: number; s?: number; bad?: boolean }> = ({ x, y, s = 1, bad }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-40} width={220} height={150} rx={14} fill="#E9EDF3" stroke="#8A94A6" strokeWidth={5} />
      <rect x={-120} y={-75} width={240} height={40} rx={10} fill="#C9D1DD" stroke="#8A94A6" strokeWidth={5} />
      <rect x={30} y={-25} width={60} height={34} rx={6} fill={bad ? (Math.floor(f / 6) % 2 ? RED : "#5A0E0A") : CYAN} />
      <rect x={-90} y={30} width={180} height={26} rx={6} fill="#B5BECC" />
      <rect x={-90} y={66} width={180} height={26} rx={6} fill="#B5BECC" />
    </g>
  );
};
const PcIcon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-80} width={220} height={150} rx={12} fill="#1E2A3D" stroke="#8A94A6" strokeWidth={5} />
    <rect x={-96} y={-66} width={192} height={122} rx={6} fill="#2F6FEB" />
    <rect x={-20} y={70} width={40} height={30} fill="#8A94A6" />
    <rect x={-70} y={98} width={140} height={14} rx={7} fill="#8A94A6" />
  </g>
);
const RouterIcon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-70, 0, 70].map((dx) => <rect key={dx} x={dx - 6} y={-110} width={12} height={80} rx={6} fill="#2B3445" />)}
      <rect x={-130} y={-40} width={260} height={80} rx={18} fill="#2B3445" stroke="#8A94A6" strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-80 + k * 40} cy={0} r={9} fill={Math.floor(f / 5 + k) % 3 ? GREEN : "#0E5A2A"} />)}
    </g>
  );
};

// ---------- Scene 1 · Hook ----------
const M0 = ["dejó", "ojo"];
// A print button clicked again and again; then "printer offline".
const Clics: React.FC = () => {
  const f = useCurrentFrame();
  const clicks = [6, 14, 22, 30];
  const pressed = clicks.some((c) => f >= c && f < c + 4);
  const last = clicks[clicks.length - 1];
  const cx = 700 + Math.sin(f / 5) * 6;
  return (
    <AbsoluteFill>
      <FotoBg src={ph("konica")} s0={1.5} s1={1.7} blur={10} dim={0.45} />
      <Win x={540} y={560} w={900} title="Imprimir documento" a={0}>
        <div style={label(40, INK)}>Impresora:</div>
        <div style={{ marginTop: 10, background: "#FFFFFF", border: "2px solid #C9D2E0", borderRadius: 10, padding: "14px 18px", ...label(38, INK) }}>🖨️ Fotocopiadora oficina</div>
        <div style={{ marginTop: 14, ...label(32, f > last ? RED : "#5B6475") }}>{f > last ? "● Sin conexión" : "● Enviando…"}</div>
        <div style={{ marginTop: 26, display: "flex", justifyContent: "flex-end" }}>
          <div style={{ background: "#2F6FEB", borderRadius: 12, padding: "16px 44px", scale: pressed ? "0.9" : "1", ...label(42) }}>Imprimir</div>
        </div>
      </Win>
      <div style={{ position: "absolute", left: cx, top: 935, fontSize: 90, scale: pressed ? "0.85" : "1" }}>👆</div>
      {clicks.map((c) => (f >= c && f < c + 10 ? <div key={c} style={{ position: "absolute", left: 765, top: 935, width: 30 + (f - c) * 10, height: 30 + (f - c) * 10, translate: "-50% -50%", borderRadius: "50%", border: "5px solid #FFFFFF", opacity: 1 - (f - c) / 10 }} /> : null))}
      <Toast text="IMPRESORA SIN CONEXIÓN" y={1180} a={last + 4} />
      <Credit text={credit("konica")} />
    </AbsoluteFill>
  );
};
const Confundido: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={orbit(0.5 - f * 0.01, 5.0, 2.2, [0, 0.8, 0])} look={[0, 0.9, 0]} ambient={1.1}>
        <Copier3D position={[0.4, 0, 0]} alert shake={0.4} />
        <Toy position={[-1.2, 0, 0.5]} rotY={0.6} {...OWNER} mood="shock" anim={f > 10 ? "shrug" : "shake"} />
        <spotLight position={[0, 4, 2]} angle={0.7} penumbra={0.5} intensity={30} distance={10} />
      </World>
      <Text3D text="¿TU FOTOCOPIADORA" y={250} size={86} color="#FFFFFF" at={0} enter="drop" />
      <Text3D text="FALLA" y={370} size={130} color={RED} at={4} enter="drop" />
      <Text3D text="Y NO SABES POR QUÉ?" y={520} size={80} color={CMYK.y} at={8} enter="drop" />
    </AbsoluteFill>
  );
};
const TresOrigenes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("canon")} s0={1.4} s1={1.55} dim={0.45} />
      <Center top={280} style={{ ...big(110, CMYK.y), scale: String(pop(f, 0, 10)) }}>¡OJO!</Center>
      <Center top={420} style={big(66)}>no todas las fallas tienen</Center>
      <Center top={500} style={big(66)}>el mismo origen</Center>
      <Chip text="🔌 RED Y SOFTWARE" x={540} y={760} a={at(0, "todas", startsAt(0, M0)[2]) - 2} bg={CMYK.c} fg="#FFFFFF" size={54} rot={-2} />
      <Chip text="💾 FIRMWARE" x={540} y={900} a={at(0, "fallas", startsAt(0, M0)[2]) - 2} bg={CMYK.m} fg="#FFFFFF" size={54} rot={2} />
      <Chip text="⚙️ HARDWARE" x={540} y={1040} a={at(0, "mismo", startsAt(0, M0)[2]) - 2} bg={CMYK.y} fg={INK} size={54} rot={-2} />
      <Credit text={credit("canon")} />
    </AbsoluteFill>
  );
};

// ---------- Scene 2 · IP and network ----------
const M1 = ["si", "los", "y"];
const T1 = startsAt(1, M1);
const Modem: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("router")} s0={1.6} s1={1.85} pos="50% 50%" dim={0.2} />
    <Headline lines={["CAMBIARON EL MÓDEM", "Y AHORA NO PUEDES", "IMPRIMIR 😩"]} top={260} a={4} size={80} color={RED} />
    <Credit text={credit("router")} />
  </AbsoluteFill>
);
// The network diagram: router on top, copier and computer below.
const R = { x: 540, y: 600 };
const C = { x: 290, y: 930 };
const P = { x: 790, y: 930 };
const Net: React.FC<{ ipOld: boolean; badLink?: number; packets?: number; children?: React.ReactNode; title: string; sub?: string; subColor?: string }> = ({ ipOld, badLink = 0, packets = 0, children, title, sub, subColor = CMYK.y }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TechBg />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={R.x} y1={R.y} x2={P.x} y2={P.y - 90} stroke={GREEN} strokeWidth={8} strokeDasharray="18 12" strokeDashoffset={-f * 2} />
        <line x1={R.x} y1={R.y} x2={C.x} y2={C.y - 90} stroke={badLink > 0 ? RED : GREEN} strokeWidth={8} strokeDasharray="18 12" strokeDashoffset={-f * 2} opacity={badLink > 0 ? 0.5 + 0.5 * Math.abs(Math.sin(f / 4)) : 1} />
        {badLink > 0 ? (
          <g transform={`translate(${(R.x + C.x) / 2} ${(R.y + C.y - 90) / 2}) scale(${badLink})`}>
            <circle r={52} fill={RED} />
            <path d="M -22 -22 L 22 22 M 22 -22 L -22 22" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
          </g>
        ) : null}
        {packets > 0
          ? [0, 1, 2].map((k) => {
              const t = ((f + k * 12) % 36) / 36;
              return <circle key={k} cx={P.x + (R.x - P.x) * t} cy={P.y - 90 + (R.y - (P.y - 90)) * t} r={12} fill={CMYK.y} />;
            })
          : null}
        <RouterIcon x={R.x} y={R.y} />
        <CopierIcon x={C.x} y={C.y} bad={badLink > 0} />
        <PcIcon x={P.x} y={P.y} />
      </svg>
      <div style={{ position: "absolute", left: C.x, top: C.y + 140, translate: "-50% 0", background: ipOld ? "#FFFFFF" : CMYK.y, borderRadius: 12, padding: "8px 18px", ...mono(36, INK) }}>IP {ipOld ? "192.168.1.25" : "192.168.0.103"}</div>
      <div style={{ position: "absolute", left: R.x, top: R.y + 60, translate: "-50% 0", ...label(34, "#CFE3FF") }}>módem / router</div>
      <div style={{ position: "absolute", left: P.x, top: P.y + 140, translate: "-50% 0", ...label(34, "#CFE3FF") }}>computador</div>
      <Center top={260} style={big(74)}>{title}</Center>
      {sub ? <Center top={350} style={big(70, subColor)}>{sub}</Center> : null}
      {children}
    </AbsoluteFill>
  );
};
const IpCambia: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T1[1];
  const flip = at(1, "cambiado", t0);
  return (
    <Net ipOld={f < flip} title="la dirección IP" sub={f < flip ? "era automática…" : "¡cambió! 🔄"}>
      <Chip text="IP automática (DHCP)" x={C.x + 40} y={C.y + 230} a={at(1, "automáticamente", t0) - 4} bg={CMYK.c} fg="#FFFFFF" size={36} />
    </Net>
  );
};
const PcBusca: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Net ipOld={false} packets={1} title="los computadores" sub="buscan la IP anterior 🔍">
      <div style={{ position: "absolute", left: P.x, top: P.y - 240, translate: "-50% 0", scale: String(pop(f, 6, 8)), background: "#FFFFFF", borderRadius: 14, padding: "10px 20px", ...mono(34, INK) }}>¿192.168.1.25?</div>
    </Net>
  );
};
const SinComunicacion: React.FC = () => {
  const f = useCurrentFrame();
  const sol = 26;
  return (
    <Net ipOld={false} badLink={pop(f, 0, 10)} title="la máquina queda" sub="sin comunicación ⛔" subColor={RED}>
      <div style={{ position: "absolute", left: 60, right: 60, top: 1150, translate: `0 ${(1 - pop(f, sol, 10)) * 120}px`, opacity: pop(f, sol, 6), background: GREEN, borderRadius: 24, padding: "18px 24px", textAlign: "center", boxShadow: "0 12px 30px rgba(0,0,0,0.5)" }}>
        <div style={label(40)}>✅ REVISAR IP + CONFIGURACIÓN DE RED + CONTROLADORES</div>
      </div>
    </Net>
  );
};

// ---------- Scene 3 · Software ----------
const M2 = ["también", "controladores", "trabajos"];
const T2 = startsAt(2, M2);
const NoCulpa: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("xerox")} s0={1.45} s1={1.6} pos="50% 50%" dim={0.35} />
    <Headline lines={["NO SIEMPRE ES CULPA", "DE LA FOTOCOPIADORA"]} top={300} a={2} size={78} />
    <Credit text={credit("xerox")} />
  </AbsoluteFill>
);
const SoftwareTitle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <TechBg tint="#7AA2FF" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <PcIcon x={540} y={1080} s={2.4} />
      </svg>
      <Text3D text="SOFTWARE" y={300} size={150} color={CYAN} at={0} enter="spin" />
      <Center top={520} style={{ ...label(46, "#CFE3FF"), opacity: pop(f, 6, 8) }}>computador · programas · red</Center>
      <Toast text="Error de impresión" y={1300} a={14} color={CMYK.m} />
    </AbsoluteFill>
  );
};
const Fallas: React.FC = () => {
  const t0 = T2[2];
  return (
    <AbsoluteFill>
      <TechBg tint="#7AA2FF" />
      <Win x={540} y={330} w={880} title="Controlador de impresora" a={0} accent="#B45309">
        <div style={label(40, INK)}>⚠️ Controlador incorrecto</div>
        <div style={{ ...label(30, "#5B6475"), marginTop: 8 }}>no corresponde al modelo del equipo</div>
      </Win>
      <Win x={540} y={720} w={820} title="Configuración" a={at(2, "configuraciones", t0) - 3} accent="#7C3AED" rot={2}>
        <div style={label(40, INK)}>❌ Configuración dañada</div>
        <div style={{ ...label(30, "#5B6475"), marginTop: 8 }}>puerto · red · preferencias</div>
      </Win>
      <Chip text="no es una pieza dañada" x={540} y={1180} a={at(2, "dañadas", t0) + 6} bg={CMYK.y} size={44} />
    </AbsoluteFill>
  );
};
const Cola: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T2[3];
  const jobs = ["informe.pdf", "factura.docx", "cotización.xlsx", "contrato.pdf"];
  return (
    <AbsoluteFill>
      <TechBg tint="#7AA2FF" />
      <Win x={540} y={250} w={920} title="Cola de impresión" a={0} accent="#2F6FEB">
        {jobs.map((j, k) => (
          <div key={j} style={{ display: "flex", justifyContent: "space-between", padding: "10px 4px", borderBottom: "2px solid #E2E8F0", opacity: pop(f, 2 + k * 4, 6) }}>
            <div style={label(36, INK)}>📄 {j}</div>
            <div style={label(32, k === 0 ? RED : "#B45309")}>{k === 0 ? "Error · bloqueado" : "En espera"}</div>
          </div>
        ))}
      </Win>
      <Win x={540} y={850} w={820} title="Escanear" a={at(2, "problemas", t0) - 6} accent="#0F766E" rot={-2}>
        <div style={label(38, INK)}>📧 Escanear a correo ❌</div>
        <div style={{ ...label(38, INK), marginTop: 12 }}>📁 Carpeta de red ❌</div>
      </Win>
      <Toast text="Sin comunicación con la red" y={1330} a={at(2, "comunicación", t0) - 4} color={CMYK.m} />
    </AbsoluteFill>
  );
};

// ---------- Scene 4 · Firmware ----------
const M3 = ["una", "por"];
const T3 = startsAt(3, M3);
// Holographic scan over a real copier that reveals a drawn control board (illustration, not the real board).
const Board: React.FC<{ glow: number }> = ({ glow }) => {
  const f = useCurrentFrame();
  return (
    <svg width={760} height={520} viewBox="0 0 760 520">
      <rect x={10} y={10} width={740} height={500} rx={28} fill="rgba(10,60,90,0.55)" stroke={CYAN} strokeWidth={5} />
      {Array.from({ length: 14 }, (_, k) => (
        <path key={k} d={`M ${40 + k * 50} 40 L ${40 + k * 50} ${140 + (k % 4) * 40} L ${120 + k * 40} ${300 + (k % 3) * 40} L ${120 + k * 40} 480`} fill="none" stroke={CYAN} strokeWidth={3} opacity={0.35 + 0.65 * (((f / 3 + k) % 14) / 14) * glow} />
      ))}
      <rect x={270} y={180} width={220} height={160} rx={14} fill="#0B1E33" stroke={CYAN} strokeWidth={5} />
      <text x={380} y={255} textAnchor="middle" fill={CYAN} fontFamily="monospace" fontWeight={700} fontSize={34}>FIRMWARE</text>
      <text x={380} y={300} textAnchor="middle" fill="#9EDCFF" fontFamily="monospace" fontSize={24}>v. 1.0.0</text>
      {[60, 580].map((x) => <rect key={x} x={x} y={380} width={120} height={70} rx={8} fill="#0B1E33" stroke={CYAN} strokeWidth={3} />)}
    </svg>
  );
};
const FirmwareIntro: React.FC = () => {
  const f = useCurrentFrame();
  const scan = interpolate(f, [6, 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <FotoBg src={ph("ricoh")} s0={1.25} s1={1.4} pos="50% 40%" dim={0.25} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, transparent ${scan * 100 - 6}%, ${CYAN}55 ${scan * 100}%, transparent ${scan * 100 + 2}%)` }} />
      <div style={{ position: "absolute", left: 160, top: 760, opacity: scan, clipPath: `inset(0 0 ${(1 - scan) * 100}% 0)` }}>
        <Board glow={scan} />
      </div>
      <Headline lines={["FIRMWARE:", "EL SISTEMA INTERNO", "DE TU FOTOCOPIADORA"]} top={240} a={0} size={74} color={CYAN} />
      <Chip text="💾 no es una pieza: es software integrado" x={540} y={1260} a={at(3, "software") - 2} bg="#FFFFFF" size={38} />
      <Credit text={credit("ricoh")} />
    </AbsoluteFill>
  );
};
const FirmwareFallas: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[1];
  const aUpd = at(3, "actualización", t0);
  const prog = interpolate(f, [aUpd, aUpd + 24], [0, 0.63], clamp);
  const failed = f > at(3, "fallida", t0);
  const rows: { t: string; w: string; c: string }[] = [
    { t: "Versión", w: "versión", c: "⚠️ incompatible" },
    { t: "Actualización", w: "actualización", c: failed ? "❌ fallida" : "…" },
    { t: "Configuración", w: "configuración", c: "⚠️ incorrecta" },
  ];
  return (
    <AbsoluteFill>
      <TechBg />
      <div style={{ position: "absolute", left: 80, right: 80, top: 520, border: `4px solid ${CYAN}`, borderRadius: 28, background: "rgba(8,40,70,0.75)", padding: 36, boxShadow: `0 0 60px ${CYAN}55` }}>
        <div style={mono(40)}>SISTEMA DEL EQUIPO</div>
        {rows.map((r) => (
          <div key={r.t} style={{ display: "flex", justifyContent: "space-between", marginTop: 26, opacity: pop(f, at(3, r.w, t0) - 4, 6) }}>
            <div style={mono(38, "#CFE3FF")}>{r.t}</div>
            <div style={mono(38, r.c.startsWith("❌") ? RED : CMYK.y)}>{r.c}</div>
          </div>
        ))}
        <div style={{ marginTop: 34, height: 40, borderRadius: 20, background: "#0B1E33", border: `3px solid ${CYAN}`, overflow: "hidden" }}>
          <div style={{ width: `${prog * 100}%`, height: "100%", background: failed ? RED : CYAN }} />
        </div>
        <div style={{ ...mono(32, failed ? RED : "#9EDCFF"), marginTop: 10 }}>{failed ? "Error: actualización interrumpida" : `Actualizando… ${Math.round(prog * 100)}%`}</div>
      </div>
      <Center top={260} style={big(74)}>pueden causar</Center>
      <Center top={350} style={big(80, RED)}>fallas ⚠️</Center>
    </AbsoluteFill>
  );
};
const Fabricante: React.FC = () => {
  const f = useCurrentFrame();
  const prog = interpolate(f, [6, 70], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill>
      <TechBg tint="#5BE38A" />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", width: 300, height: 340, scale: String(pop(f, 0, 12)) }}>
        <svg width={300} height={340} viewBox="0 0 300 340">
          <path d="M150 10 L280 60 L280 170 C280 250 220 300 150 330 C80 300 20 250 20 170 L20 60 Z" fill="#0F3D24" stroke={GREEN} strokeWidth={10} />
          <path d="M90 175 L135 220 L215 130" fill="none" stroke={GREEN} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" opacity={prog > 0.98 ? 1 : 0.25} />
        </svg>
      </div>
      <div style={{ position: "absolute", left: 140, right: 140, top: 1060, height: 34, borderRadius: 17, background: "#0B1E33", border: `3px solid ${GREEN}`, overflow: "hidden" }}>
        <div style={{ width: `${prog * 100}%`, height: "100%", background: GREEN }} />
      </div>
      <Center top={260} style={big(70)}>cualquier actualización</Center>
      <Center top={350} style={big(70)}>debe seguir las indicaciones</Center>
      <Center top={440} style={big(80, GREEN)}>del fabricante ✅</Center>
      <Chip text="cada marca y modelo es distinto" x={540} y={1200} a={30} bg="#FFFFFF" size={40} />
    </AbsoluteFill>
  );
};

// ---------- Scene 5 · Hardware ----------
const M4 = ["componentes", "tambores", "mecanismos"];
const T4 = startsAt(4, M4);
const HardwareTitle: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="arena" cam={orbit(0.4 + f * 0.015, 4.6, 2.0, [0, 0.8, 0])} look={[0, 0.8, 0]}>
        <Copier3D position={[0, 0, 0]} paper={Math.min(1, f / 30)} jam shake={0.6} />
      </World>
      <Headline lines={["HARDWARE:", "CUANDO FALLA", "UNA PIEZA FÍSICA ⚙️"]} top={240} a={0} size={80} color={CMYK.m} />
    </AbsoluteFill>
  );
};
// 2D fuser: two heated rollers pressing a sheet.
const Fusor2D: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => {
  const f = useCurrentFrame();
  const p = pop(f, a, 10);
  const heat = 0.5 + 0.5 * Math.sin(f / 4);
  return (
    <div style={{ position: "absolute", left: x, top: y, translate: "-50% -50%", scale: String(p) }}>
      <svg width={420} height={300} viewBox="0 0 420 300">
        <rect x={0} y={135} width={420} height={14} fill="#FFFFFF" />
        <circle cx={210} cy={80} r={70} fill="#4A4F5A" stroke={`rgba(255,120,40,${0.5 + heat * 0.5})`} strokeWidth={14} />
        <circle cx={210} cy={210} r={62} fill="#2A2E36" />
        <text x={210} y={95} textAnchor="middle" fontSize={44}>🔥</text>
      </svg>
      <div style={{ ...label(46, "#FFFFFF"), textAlign: "center", ...outline(4) }}>FUSOR</div>
    </div>
  );
};
const Rodillos: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[1];
  return (
    <AbsoluteFill style={{ background: "#1B1F27" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 820, overflow: "hidden" }}>
        <FotoBg src={ph("rodillos")} s0={1.3} s1={1.45} />
      </div>
      <Chip text="RODILLOS" x={300} y={700} a={at(4, "rodillos", t0) - 4} bg={CMYK.y} size={56} />
      <Chip text="desgastados → atascos" x={330} y={790} a={at(4, "rodillos", t0) + 6} bg="#FFFFFF" size={34} />
      <div style={{ position: "absolute", left: 270, top: 1110, translate: "-50% -50%" }}>
        <svg width={460} height={360} viewBox="0 0 460 360">
          <path d={`M 0 ${180 + Math.sin(f / 3) * 6} L 150 180 Q 200 ${120 + Math.sin(f / 2) * 25} 230 175 Q 260 ${235 - Math.sin(f / 2) * 20} 300 180 L 460 180`} fill="none" stroke="#FFFFFF" strokeWidth={10} />
          {[105, 255].map((cy) => (
            <g key={cy} transform={`translate(230 ${cy}) rotate(${f * 6})`}>
              <circle r={70} fill="#5B5F66" stroke="#8A8F98" strokeWidth={6} />
              <line x1={-60} y1={0} x2={60} y2={0} stroke="#8A8F98" strokeWidth={5} />
            </g>
          ))}
          <text x={380} y={110} fontSize={60}>⚠️</text>
        </svg>
        <div style={{ ...label(38), textAlign: "center", ...outline(4) }}>goma lisa = no agarra</div>
      </div>
      <Fusor2D x={810} y={1110} a={at(4, "fusores", t0) - 4} />
      <Credit text={credit("rodillos")} />
    </AbsoluteFill>
  );
};
const Tambor: React.FC = () => {
  const t0 = T4[2];
  return (
    <AbsoluteFill style={{ background: "#1B1F27" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 760, overflow: "hidden" }}>
        <FotoBg src={ph("tambor")} s0={1.5} s1={1.65} pos="50% 50%" />
      </div>
      <Chip text="TAMBOR (unidad de imagen)" x={540} y={690} a={0} bg={CMYK.c} fg="#FFFFFF" size={44} />
      <Sheet x={210} y={1080} w={250} rot={-5} at={6} kind="rayas" label="líneas" />
      <Sheet x={540} y={1060} w={250} rot={2} at={10} kind="mancha" label="manchas" />
      <Sheet x={870} y={1080} w={250} rot={5} at={14} kind="gris" label="sombras" />
      <Chip text="📡 SENSORES" x={540} y={1310} a={at(4, "sensores", t0) - 4} bg={CMYK.y} size={48} />
      <Credit text={credit("tambor")} />
    </AbsoluteFill>
  );
};
// Cut-away schematic of a copier: each part lights up with its name and the symptom it causes.
const Esquema: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T4[3];
  const parts = [
    { n: "Bandeja y alimentación", s: "no toma el papel", x: 300, y: 1230, c: CMYK.y, a: 2 },
    { n: "Tambor", s: "líneas y manchas", x: 470, y: 1000, c: CMYK.c, a: 10 },
    { n: "Fusor", s: "se borra o se arruga", x: 720, y: 960, c: "#FF7A2F", a: 18 },
    { n: "Mecanismos", s: "ruidos raros 🔊", x: 760, y: 1210, c: CMYK.m, a: 26 },
  ];
  return (
    <AbsoluteFill>
      <TechBg tint="#FFB020" />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={180} y={820} width={720} height={540} rx={30} fill="rgba(233,237,243,0.12)" stroke="#E9EDF3" strokeWidth={6} />
        <rect x={160} y={760} width={760} height={70} rx={16} fill="rgba(233,237,243,0.18)" stroke="#E9EDF3" strokeWidth={6} />
        <rect x={220} y={1190} width={640} height={70} rx={10} fill="none" stroke="#E9EDF3" strokeWidth={4} />
        <rect x={220} y={1275} width={640} height={60} rx={10} fill="none" stroke="#E9EDF3" strokeWidth={4} />
        <circle cx={470} cy={1000} r={70} fill="none" stroke="#E9EDF3" strokeWidth={5} />
        <circle cx={720} cy={930} r={40} fill="none" stroke="#E9EDF3" strokeWidth={5} />
        <circle cx={720} cy={1010} r={36} fill="none" stroke="#E9EDF3" strokeWidth={5} />
        <path d="M 260 1180 C 300 1100, 380 1080, 470 1070 L 720 970 L 900 900" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="12 10" strokeDashoffset={-f * 3} />
        {parts.map((p) => {
          const on = pop(f, p.a, 8);
          return <circle key={p.n} cx={p.x} cy={p.y} r={30 + 16 * Math.abs(Math.sin(f / 6))} fill={p.c} opacity={0.35 * on} stroke={p.c} strokeWidth={6} />;
        })}
      </svg>
      <div style={{ position: "absolute", left: 70, right: 70, top: 470, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {parts.map((p) => (
          <div key={p.n} style={{ scale: String(pop(f, p.a, 8)), background: "rgba(255,255,255,0.95)", borderLeft: `14px solid ${p.c}`, borderRadius: 16, padding: "12px 16px" }}>
            <div style={label(36, INK)}>{p.n}</div>
            <div style={label(28, "#5B6475")}>{p.s}</div>
          </div>
        ))}
      </div>
      <Center top={290} style={big(70)}>necesitan revisión o</Center>
      <Center top={375} style={big(70, CMYK.y)}>mantenimiento técnico 🔧</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1390, textAlign: "center", ...label(30, "#AFC3DD"), opacity: pop(f, at(4, "mantenimiento", t0) - 4, 8) }}>esquema ilustrativo</div>
    </AbsoluteFill>
  );
};

// ---------- Scene 6 · The difference ----------
const M5 = ["evita"];
const Split: React.FC = () => {
  const f = useCurrentFrame();
  const sl = interpolate(f, [0, 12], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 538, height: 1920, translate: `${-sl * 540}px 0`, overflow: "hidden", background: "#2A1A08" }}>
        <World env="arena" cam={orbit(0.5 + f * 0.02, 4.4, 1.8, [0, 0.8, 0])} look={[0, 0.8, 0]}>
          <Copier3D position={[0, 0, 0]} />
          <Drum3D position={[0, 1.9, 0.6]} scale={0.35} spin={f * 0.1} worn />
        </World>
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", ...big(66, CMYK.y) }}>HARDWARE</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", ...label(36) }}>⚙️ piezas físicas</div>
      </div>
      <div style={{ position: "absolute", left: 542, top: 0, width: 538, height: 1920, translate: `${sl * 540}px 0`, overflow: "hidden" }}>
        <TechBg />
        <svg width={538} height={1920} style={{ position: "absolute", inset: 0 }}>
          <PcIcon x={269} y={900} s={1.5} />
        </svg>
        <div style={{ position: "absolute", left: 40, right: 40, top: 1180, border: `3px solid ${CYAN}`, borderRadius: 18, padding: 16, background: "rgba(8,40,70,0.75)" }}>
          <div style={mono(30)}>firmware v. 1.0.0</div>
          <div style={mono(30, "#9EDCFF")}>controlador · red · IP</div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", ...big(64, CYAN) }}>SOFTWARE</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 340, textAlign: "center", ...big(64, CYAN) }}>Y FIRMWARE</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", ...label(36) }}>💾 sistemas y programas</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 620, translate: "-50% -50%", width: 130, height: 130, borderRadius: 65, background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", ...label(56, INK), scale: String(pop(f, 10, 10)) }}>VS</div>
    </AbsoluteFill>
  );
};
const Identificar: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = startsAt(5, M5)[1];
  return (
    <AbsoluteFill>
      <TechBg tint={CMYK.y} />
      <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", fontSize: 260, scale: String(pop(f, 0, 12)) }}>🔍</div>
      <Headline lines={["IDENTIFICAR EL PROBLEMA", "ES EL PRIMER PASO", "PARA SOLUCIONARLO"]} top={260} a={2} size={70} />
      <Chip text="❌ diagnóstico equivocado" x={540} y={1250} a={at(5, "diagnósticos", t0) - 4} bg="#FFFFFF" fg={RED} size={42} />
      <Chip text="✅ la solución adecuada" x={540} y={1360} a={at(5, "solución", t0) - 4} bg={GREEN} fg="#FFFFFF" size={46} />
    </AbsoluteFill>
  );
};

// ---------- Scene 7 · Commercial close ----------
const M6 = ["te", "cuéntanos", "escríbenos"];
const T6 = startsAt(6, M6);
const Tecnico: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("tecnico")} s0={1.1} s1={1.22} y0={-2} y1={2} pos="50% 45%" />
    <Center top={280} style={big(70)}>tu negocio</Center>
    <Center top={370} style={big(76, CMYK.y)}>no puede detenerse</Center>
    <Credit text={credit("tecnico")} />
  </AbsoluteFill>
);
const Soluciones: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T6[1];
  return (
    <AbsoluteFill>
      <FotoBg src={ph("sharp")} s0={1.3} s1={1.4} blur={10} dim={0.5} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <EdayLogo width={460} />
      </div>
      <Chip text="🛠️ soluciones" x={540} y={820} a={at(6, "soluciones", t0) - 4} bg={CMYK.c} fg="#FFFFFF" size={56} rot={-2} />
      <Chip text="🤝 soporte" x={540} y={950} a={at(6, "soporte", t0) - 4} bg={CMYK.m} fg="#FFFFFF" size={56} rot={2} />
      <Chip text="💬 asesoría" x={540} y={1080} a={at(6, "asesoría", t0) - 4} bg={CMYK.y} size={56} rot={-2} />
      <Center top={1200} style={{ ...label(40), opacity: pop(f, at(6, "equipos", t0) - 4, 8) }}>para tus equipos de impresión</Center>
      <Credit text={credit("sharp")} />
    </AbsoluteFill>
  );
};
const Comenta: React.FC = () => (
  <AbsoluteFill>
    <TechBg tint={CMYK.m} />
    <Headline lines={["¿TU FOTOCOPIADORA PRESENTA", "ALGUNO DE ESTOS PROBLEMAS?"]} top={250} a={0} size={62} />
    <CommentBubble text="la mía sale «sin conexión» 😩" user="oficina_contable" y={620} at={6} width={820} />
    <CommentBubble text="a la mía le salen líneas 📄" user="papeleria_centro" y={860} at={16} width={780} tilt={2} />
    <CommentBubble text="no escanea a mi correo 📧" user="colegio_norte" y={1100} at={26} width={760} tilt={-2} />
    <Chip text="💬 cuéntanos en los comentarios" x={540} y={1300} a={4} bg={CMYK.y} size={46} />
  </AbsoluteFill>
);
const Whats: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0B3D2A 0%, #062417 100%)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", scale: String(pop(f, 0, 14)) }}>
        <EdayLogo width={520} />
      </div>
      <Center top={760} style={big(82)}>EDAYCOPY DIGITAL</Center>
      <Center top={870} style={big(58, CMYK.y)}>tu aliado en soluciones</Center>
      <Center top={940} style={big(58, CMYK.y)}>de impresión</Center>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1090, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, scale: String(pop(f, 8, 10)) }}>
        <div style={{ background: "#25D366", borderRadius: 26, padding: "14px 40px", fontFamily: sans, fontWeight: 800, fontSize: 54, color: "#FFFFFF", boxShadow: "0 12px 0 #128C4A" }}>WhatsApp {EDAY_CONTACT.whatsapp[0]}</div>
        <div style={label(40)}>{EDAY_CONTACT.whatsapp[1]} · {EDAY_CONTACT.web}</div>
      </div>
    </AbsoluteFill>
  );
};

const CLOSE_S = (Math.ceil(((voice.seconds[6] as number) / RATE) * 30) + 6 + 90) / 30;

const Base = makeSerieVideo({
  voice,
  voiceFolder: "eday-problemas",
  rate: RATE,
  listOf: 1,
  giftStep: 6,
  music: "music/warm.wav",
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
  cycle: ["cut", "whip", "zoom", "flash", "slide", "push", "whip"],
  steps: [
    { name: "Gancho", shots: shotsOf(0, [Clics, Confundido, TresOrigenes], M0, [1]) },
    { name: "IP y red", shots: shotsOf(1, [Modem, IpCambia, PcBusca, SinComunicacion], M1, [2, 3]) },
    { name: "Software", shots: shotsOf(2, [NoCulpa, SoftwareTitle, Fallas, Cola], M2) },
    { name: "Firmware", shots: shotsOf(3, [FirmwareIntro, FirmwareFallas, Fabricante], M3) },
    { name: "Hardware", shots: shotsOf(4, [HardwareTitle, Rodillos, Tambor, Esquema], M4) },
    { name: "Diferencia", shots: shotsOf(5, [Split, Identificar], M5) },
    {
      name: "Cierre",
      shots: [
        { C: Tecnico, w: T6[1] / RATE },
        { C: Soluciones, w: (T6[2] - T6[1]) / RATE },
        { C: Comenta, w: (T6[3] - T6[2]) / RATE },
        { C: Whats, w: CLOSE_S - T6[3] / RATE },
      ],
    },
  ],
});

const wordFrame = (i: number, word: string, after = 0) => {
  const w = WORDS[i].find((x) => x.start >= after - 0.01 && bare(x.w) === word.toLowerCase());
  return Base.starts[i] + 2 + Math.round(((w?.start ?? 0) / RATE) * 30);
};
const SFX: { at: number; file: string; vol: number; dur?: number }[] = [
  ...[6, 14, 22, 30].map((x) => ({ at: 2 + x, file: "tap", vol: 0.6 })),
  { at: 2 + 34, file: "alerta", vol: 0.5 },
  { at: wordFrame(0, "dejó"), file: "golpe", vol: 0.5 },
  { at: wordFrame(0, "ojo"), file: "zoom", vol: 0.4 },
  { at: wordFrame(0, "todas"), file: "burbuja", vol: 0.45 },
  { at: Base.starts[1] + 2, file: "golpe", vol: 0.5 },
  { at: wordFrame(1, "cambiado"), file: "teclas", vol: 0.4, dur: 40 },
  { at: wordFrame(1, "buscando"), file: "escaner", vol: 0.3, dur: 60 },
  { at: wordFrame(1, "y", 12.5), file: "alerta", vol: 0.55 },
  { at: Base.starts[2] + 2, file: "zoom", vol: 0.4 },
  { at: wordFrame(2, "software"), file: "encendido", vol: 0.4 },
  { at: wordFrame(2, "controladores"), file: "alerta", vol: 0.4 },
  { at: wordFrame(2, "configuraciones"), file: "tap", vol: 0.5 },
  { at: wordFrame(2, "trabajos"), file: "papel", vol: 0.45 },
  { at: wordFrame(2, "comunicación"), file: "alerta", vol: 0.45 },
  { at: Base.starts[3] + 2, file: "escaner", vol: 0.4, dur: 60 },
  { at: wordFrame(3, "fallida"), file: "alerta", vol: 0.5 },
  { at: wordFrame(3, "fabricante"), file: "sello", vol: 0.5 },
  { at: Base.starts[4] + 2, file: "golpe", vol: 0.5 },
  { at: wordFrame(4, "rodillos"), file: "papel", vol: 0.45 },
  { at: wordFrame(4, "fusores"), file: "chisporroteo", vol: 0.35, dur: 40 },
  { at: wordFrame(4, "tambores"), file: "tap", vol: 0.5 },
  { at: wordFrame(4, "mecanismos"), file: "llave", vol: 0.45 },
  { at: Base.starts[5] + 2, file: "zoom", vol: 0.4 },
  { at: wordFrame(5, "solución"), file: "sello", vol: 0.5 },
  { at: Base.starts[6] + 2, file: "llave", vol: 0.4 },
  { at: wordFrame(6, "te"), file: "burbuja", vol: 0.5 },
  { at: wordFrame(6, "cuéntanos") + 6, file: "burbuja", vol: 0.45 },
  { at: wordFrame(6, "escríbenos") + 2, file: "teclas", vol: 0.4 },
  { at: wordFrame(6, "whatsapp") + 4, file: "whatsapp", vol: 0.6 },
];

export const EdayProblemas = {
  total: Base.total,
  Component: () => (
    <AbsoluteFill>
      <Base.Component />
      {SFX.map((x, k) => (
        <Sequence key={k} from={x.at} durationInFrames={x.dur ?? 240} layout="none" name={`SFX ${x.file}`}>
          <Audio src={staticFile(`sfx/eday/${x.file}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  ),
};

export const MiniEdayProblemas: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile(ph("canon"))} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 50%", scale: "1.15", filter: "blur(14px)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,20,39,0.92) 0%, rgba(7,20,39,0.2) 50%, rgba(7,20,39,0.85) 100%)" }} />
    <Center top={230} style={{ ...big(80), whiteSpace: "nowrap" }}>¿TU FOTOCOPIADORA</Center>
    <Center top={340} style={{ ...big(190, RED), whiteSpace: "nowrap" }}>FALLA?</Center>
    <Center top={560} style={{ ...big(76, CMYK.y), whiteSpace: "nowrap" }}>descubre por qué</Center>
    <div style={{ position: "absolute", left: 540, top: 1000, translate: "-50% -50%", fontSize: 260 }}>🖨️</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1240, display: "flex", justifyContent: "center", gap: 16 }}>
      {[["RED", CMYK.c], ["FIRMWARE", CMYK.m], ["HARDWARE", CMYK.y]].map(([t, c]) => (
        <div key={t} style={{ background: c, borderRadius: 999, padding: "12px 26px", ...label(42, c === CMYK.y ? INK : "#FFFFFF") }}>{t}</div>
      ))}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={320} />
    </div>
  </AbsoluteFill>
);
