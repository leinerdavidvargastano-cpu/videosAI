// TanoSoft · "La señal Wow!: el misterio que llegó del espacio" — documental con look de cine, 2026-12-02.
// From the user's master prompt (prompts/README.md, approved with «Sí, hazlo»). Real material only for real things:
// the original printout and the aerial photo of Big Ear (user's folder, Big Ear Radio Observatory / NAAPO),
// NASA (Apollo 17, Hubble), ESO (ALMA, radio dishes, the Milky Way towards Sagittarius) and Arecibo (NSF).
// What nobody photographed (the waves, the 72-second pass, the 2024 hypothesis) is a recreation and says so.
// The red ink is removed from a copy of the printout (printout-clean.jpg) so the circle and the «Wow!» can be
// revealed on the voice. Photos live in public/wow/ (outside the public repo) with a credit on screen.
import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Img, interpolate, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { sans } from "../../fonts";
import voice from "../../voiceover-tanosoft-wow.json";
import { TanoMark } from "../gitgithub";
import { Stage, V3 } from "../led/kit3d";
import { CommentBubble, Label3D } from "../../efectos/efectos";
import { code, heavy } from "../../estilos/tipo";
import { makeSerieVideo } from "./SerieTemplate";
import { back, clamp, k, out } from "./pc2m";

const CYAN = "#5BE7FF";
const ICE = "#BFF6FF";
const NAVY = "#03060D";
const RED = "#E0403A";
const PAPER = "#F6F2E2";
const v = (sec: number, S = 0) => Math.round((sec - S) * 25);
const pic = (n: string) => staticFile(`wow/${n}`);
const sfx = (n: string, from: number, vol = 0.4, len = 20) => (
  <Sequence from={Math.max(0, from)} durationInFrames={len} layout="none">
    <Audio src={staticFile(`sfx/${n}.wav`)} volume={vol} />
  </Sequence>
);

// ---------- Cinema look ----------
const Grain: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay", opacity: 0.22 }}>
      <svg width={1080} height={1920}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={f % 30} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={1080} height={1920} filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};
const Cine: React.FC = () => (
  <>
    <Grain />
    <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(120% 75% at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 64, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 64, background: "#000" }} />
  </>
);
const Stars: React.FC<{ n?: number; seed?: string; drift?: number }> = ({ n = 140, seed = "s", drift = 0.15 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {Array.from({ length: n }, (_, i) => {
        const x = random(`${seed}x${i}`) * 1080;
        const y = (random(`${seed}y${i}`) * 1920 + f * drift * (0.5 + random(`${seed}z${i}`))) % 1920;
        const s = 1 + random(`${seed}r${i}`) * 3;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(f / (12 + random(`${seed}t${i}`) * 30) + i));
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: s, background: "#FFFFFF", opacity: tw, boxShadow: s > 3 ? `0 0 8px ${ICE}` : undefined }} />;
      })}
    </AbsoluteFill>
  );
};
// A real photo filling the frame with a slow camera move (push-in and pan).
const Photo: React.FC<{ src: string; pos?: string; z0?: number; z1?: number; dx?: number; dy?: number; dur?: number; dim?: number; blur?: number; fit?: "cover" | "contain" }> = ({ src, pos = "50% 50%", z0 = 1.05, z1 = 1.2, dx = 0, dy = 0, dur = 150, dim = 0, blur = 0, fit = "cover" }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: NAVY, overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", width: "100%", height: "100%", objectFit: fit, objectPosition: pos, scale: String(z0 + (z1 - z0) * p), translate: `${dx * p}px ${dy * p}px`, filter: `brightness(${1 - dim}) blur(${blur}px)` }} />
    </AbsoluteFill>
  );
};
const Title: React.FC<{ top: number; children: React.ReactNode; size?: number; color?: string; at?: number; spacing?: number }> = ({ top, children, size = 92, color = "#FFFFFF", at = 0, spacing = 2 }) => {
  const f = useCurrentFrame();
  const p = k(f, at, 14);
  return (
    <div style={{ position: "absolute", top, left: 50, right: 50, textAlign: "center", fontFamily: heavy, fontSize: size, color, lineHeight: 1.02, letterSpacing: spacing, textTransform: "uppercase", opacity: p, filter: `blur(${(1 - p) * 10}px)`, textShadow: "0 6px 30px rgba(0,0,0,0.8)" }}>
      {children}
    </div>
  );
};
const Mono: React.FC<{ top: number; children: React.ReactNode; at?: number; color?: string; size?: number }> = ({ top, children, at = 0, color = CYAN, size = 42 }) => {
  const f = useCurrentFrame();
  const txt = typeof children === "string" ? children : "";
  const shown = txt ? txt.slice(0, Math.max(0, Math.floor((f - at) * 1.5))) : children;
  return (
    <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: size, color, letterSpacing: 3, opacity: f >= at ? 1 : 0, textShadow: `0 0 18px ${color}88, 0 2px 8px #000` }}>
      {shown}
    </div>
  );
};
// Radio waves: cyan sine ribbons travelling through the frame.
const Waves: React.FC<{ y: number; amp?: number; speed?: number; opacity?: number; count?: number }> = ({ y, amp = 60, speed = 8, opacity = 1, count = 3 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity, filter: `drop-shadow(0 0 12px ${CYAN})` }}>
      {Array.from({ length: count }, (_, j) => {
        let d = "";
        for (let x = -20; x <= 1100; x += 12) {
          const yy = y + j * 26 + Math.sin((x + f * speed + j * 40) / 70) * amp * Math.sin((x / 1080) * Math.PI);
          d += `${x === -20 ? "M" : "L"} ${x} ${yy} `;
        }
        return <path key={j} d={d} fill="none" stroke={j === 0 ? ICE : CYAN} strokeWidth={j === 0 ? 5 : 2.5} opacity={1 - j * 0.3} />;
      })}
    </svg>
  );
};

// ---------- The printout (real), with the red ink revealed on cue ----------
// Points in the 1920×1080 scan: the 6EQUJ5 column (x 830–915, y 240–655) and «Wow!» (x 80–600, y 270–715).
const Printout: React.FC<{ cx: number; cy: number; z: number; circle?: number; wow?: number; dim?: number }> = ({ cx, cy, z, circle = 1, wow = 1, dim = 0 }) => {
  const W = 1920 * z;
  const H = 1080 * z;
  const left = 540 - cx * z;
  const top = 960 - cy * z;
  const fade = "linear-gradient(180deg, transparent 0%, #000 8%, #000 92%, transparent 100%)";
  return (
    <AbsoluteFill style={{ background: PAPER, overflow: "hidden", filter: `brightness(${1 - dim})` }}>
      <div style={{ position: "absolute", left, top, width: W, height: H, maskImage: fade, WebkitMaskImage: fade }}>
        <Img src={pic("printout-clean.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        {/* the circled column: revealed top to bottom */}
        <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${(820 / 1920) * 100}% ${(230 / 1080) * 100}%, ${(925 / 1920) * 100}% ${(230 / 1080) * 100}%, ${(925 / 1920) * 100}% ${((230 + 430 * circle) / 1080) * 100}%, ${(820 / 1920) * 100}% ${((230 + 430 * circle) / 1080) * 100}%)` }}>
          <Img src={pic("printout.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        </div>
        {/* «Wow!» (and the small red 7): revealed left to right like a pen stroke */}
        <div style={{ position: "absolute", inset: 0, clipPath: `polygon(0% 0%, ${(60 + 560 * wow) / 19.2}% 0%, ${(60 + 560 * wow) / 19.2}% 100%, 0% 100%)` }}>
          <Img src={pic("printout.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: wow >= 1 ? 1 : 0, clipPath: `polygon(${(1540 / 1920) * 100}% 35%, 86% 35%, 86% 52%, ${(1540 / 1920) * 100}% 52%)` }}>
          <Img src={pic("printout.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        </div>
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(90% 70% at 50% 50%, transparent 50%, rgba(60,45,20,0.35) 100%)" }} />
    </AbsoluteFill>
  );
};
const CREDIT_BE = "Big Ear Radio Observatory / NAAPO";
// Credit above the bottom cinema bar.
const Credit: React.FC<{ text: string }> = ({ text }) => (
  <div style={{ position: "absolute", left: 34, bottom: 80, fontFamily: sans, fontWeight: 600, fontSize: 22, color: "rgba(255,255,255,0.75)", textShadow: "0 2px 6px #000" }}>Foto: {text}</div>
);

// ---------- 1 · Hook ----------
const HojaGancho: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, v(5.4)], [1.06, 1.4], { ...clamp, easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill>
      <Printout cx={interpolate(f, [0, v(5.4)], [500, 640], clamp)} cy={470} z={z} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,13,0.85) 0%, rgba(3,6,13,0) 28%, rgba(3,6,13,0) 70%, rgba(3,6,13,0.7) 100%)" }} />
      <Title top={240} size={104} at={0}>¿Una señal</Title>
      <Title top={345} size={104} at={4} color={CYAN}>del espacio?</Title>
      <Mono top={1330} at={v(1.0)} color="#FFFFFF" size={48}>1977</Mono>
      <Credit text={CREDIT_BE} />
      {sfx("subdrop_1", 0, 0.5, 40)}
    </AbsoluteFill>
  );
};
const Espacio: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo src={pic("udf.jpg")} z0={1.0} z1={1.25} dur={100} dim={0.15} />
      <Waves y={900} amp={interpolate(f, [0, 40], [10, 80], clamp)} speed={10} />
      <Title top={240} size={84} at={v(6.1, 5.4)}>los científicos</Title>
      <Title top={330} size={84} at={v(7.0, 5.4)} color={CYAN}>sorprendidos</Title>
      <Credit text="NASA, ESA · Hubble" />
      {sfx("glitch_1", 4, 0.22)}
    </AbsoluteFill>
  );
};
const WowGancho: React.FC = () => {
  const f = useCurrentFrame();
  const S = 8.9;
  const wow = interpolate(f, [v(13.2, S) - 6, v(13.2, S) + 14], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill>
      <Printout cx={interpolate(f, [0, 120], [520, 380], clamp)} cy={490} z={interpolate(f, [0, 120], [1.5, 1.9], clamp)} circle={1} wow={wow} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,13,0.8) 0%, rgba(3,6,13,0) 25%)" }} />
      <Title top={240} size={80} at={v(11.3, S)}>una sola palabra</Title>
      <Credit text={CREDIT_BE} />
      {sfx("swipe_1", v(13.2, S) - 6, 0.35)}
    </AbsoluteFill>
  );
};
const Codigo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Printout cx={870} cy={450} z={interpolate(f, [0, 60], [1.9, 2.6], { ...clamp, easing: out })} dim={0.05} />
      <Title top={240} size={86} at={2} color="#FFFFFF">al final:</Title>
      <Title top={340} size={86} at={8} color={CYAN}>léelo tú</Title>
      <Credit text={CREDIT_BE} />
    </AbsoluteFill>
  );
};

// ---------- 2 · The discovery ----------
const Fecha: React.FC = () => {
  const f = useCurrentFrame();
  const txt = "15 · AGO · 1977";
  const n = Math.min(txt.length, Math.max(0, Math.floor((f - 4) / 2.2)));
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Stars seed="fe" />
      <div style={{ position: "absolute", top: 820, left: 0, right: 0, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: 92, color: "#FFFFFF", letterSpacing: 2, whiteSpace: "nowrap", textShadow: `0 0 30px ${CYAN}88` }}>
        {txt.slice(0, n)}
        <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: CYAN }}>_</span>
      </div>
      <Mono top={1000} at={40} color="#9FB8D0" size={40}>Ohio, Estados Unidos</Mono>
      {Array.from({ length: 6 }, (_, i) => sfx("typing_1", 4 + i * 6, 0.25, 8))}
    </AbsoluteFill>
  );
};
const BigEarFoto: React.FC = () => {
  const S = 3.8;
  return (
    <AbsoluteFill>
      <Photo src={pic("bigear.jpg")} pos="16% 62%" z0={1.0} z1={1.1} dx={-90} dur={150} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,13,0.85) 0%, rgba(3,6,13,0) 30%, rgba(3,6,13,0) 70%, rgba(3,6,13,0.8) 100%)" }} />
      <Title top={240} size={120} at={v(5.2, S)}>Big Ear</Title>
      <Mono top={370} at={v(6.1, S)} size={44}>Ohio State University</Mono>
      <Mono top={1330} at={v(7.5, S)} color="#FFFFFF" size={40}>escuchando el universo</Mono>
      <Credit text={CREDIT_BE} />
    </AbsoluteFill>
  );
};
// 3D recreation of Big Ear: a tilting flat reflector, an aluminium ground plane and the curved reflector.
// Radio waves fall from the sky onto the flat reflector, run along the ground and reach the feed horns.
const BigEar3D: React.FC = () => {
  const f = useCurrentFrame();
  const ang = 0.55 + f * 0.005;
  const cam: V3 = [Math.sin(ang) * 36, 19, Math.cos(ang) * 36];
  const rings = Array.from({ length: 4 }, (_, i) => ((f + i * 15) % 60) / 60);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(100% 70% at 50% 30%, #0C1A33 0%, ${NAVY} 80%)` }}>
      <Stars seed="b3" n={90} drift={0} />
      <Stage cam={cam} look={[0, 1, 0]} fov={40} floor={null} ambient={0.7}>
        <pointLight position={[0, 9, 0]} intensity={60} color={ICE} distance={40} />
        {/* ground plane: the aluminium floor between both reflectors */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[10, 0.08, 13]} />
          <meshStandardMaterial color="#8C969F" metalness={0.6} roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.06, 0]}>
          <boxGeometry args={[26, 0.04, 30]} />
          <meshStandardMaterial color="#1E3A26" roughness={1} />
        </mesh>
        {/* flat tilting reflector (north end): a steel lattice wall */}
        {[0, 1].map((w) => (
          <mesh key={w} position={[0, 2.2, -6.9]} rotation={[0.18, 0, 0]}>
            <boxGeometry args={[10, 4.4, 0.06, 22, 8, 1]} />
            <meshStandardMaterial color={w ? "#4B5B6E" : "#C9D3DE"} metalness={0.6} roughness={0.4} wireframe={!w} transparent={!!w} opacity={w ? 0.35 : 1} />
          </mesh>
        ))}
        {/* curved reflector (south end): a lattice that leans back */}
        {[0, 1].map((w) => (
          <mesh key={w} position={[0, 2.4, 7.6]} rotation={[-0.55, 0, 0]}>
            <boxGeometry args={[10, 5.6, 0.06, 22, 10, 1]} />
            <meshStandardMaterial color={w ? "#4B5B6E" : "#C9D3DE"} metalness={0.6} roughness={0.4} wireframe={!w} transparent={!!w} opacity={w ? 0.35 : 1} />
          </mesh>
        ))}
        {/* feed horns in the middle */}
        <mesh position={[0, 0.35, 0.4]}>
          <boxGeometry args={[1.2, 0.6, 0.6]} />
          <meshStandardMaterial color="#D9DEE5" emissive={CYAN} emissiveIntensity={f > 50 ? 0.6 : 0} />
        </mesh>
        {/* falling waves */}
        {rings.map((t, i) => (
          <mesh key={i} position={[0, 11 - t * 8.5, -6.4]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.2 + t * 3, 0.04, 8, 64]} />
            <meshBasicMaterial color={CYAN} transparent opacity={1 - t} />
          </mesh>
        ))}
        {f > 20 ? <Label3D text="recreación" position={[4, 5.6, -6.6]} scale={0.32} bg={CYAN} color={NAVY} /> : null}
      </Stage>
      <Title top={240} size={74} at={4}>no era un plato</Title>
      <Mono top={1190} at={14} size={36} color="#FFFFFF">dos reflectores y un piso metálico</Mono>
    </AbsoluteFill>
  );
};
const Impresora: React.FC = () => {
  const f = useCurrentFrame();
  const S = 12.4;
  const rows = 26;
  const scroll = f * 7;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <div style={{ position: "absolute", left: 140, top: 380, width: 800, height: 900, overflow: "hidden", background: PAPER, boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}>
        <div style={{ position: "absolute", left: 30, right: 30, top: 900 - scroll }}>
          {Array.from({ length: rows }, (_, i) => (
            <div key={i} style={{ fontFamily: code, fontWeight: 700, fontSize: 40, color: "#2B2B2B", letterSpacing: 18, height: 52, borderBottom: i % 4 === 3 ? "1px solid #CFC9B5" : undefined, whiteSpace: "pre" }}>
              {Array.from({ length: 12 }, (_, j) => (random(`pr${i}${j}`) > 0.62 ? String(1 + Math.floor(random(`pv${i}${j}`) * 3)) : " ")).join("")}
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 26, background: "linear-gradient(180deg, #000, transparent)" }} />
      </div>
      <div style={{ position: "absolute", left: 100, top: 1270, width: 880, height: 46, borderRadius: 10, background: "#1B2433", border: "3px solid #3A4A60" }} />
      <Title top={230} size={84} at={v(12.7, S)}>nadie lo vio</Title>
      <Title top={325} size={84} at={v(13.4, S)} color={CYAN}>en vivo</Title>
      {sfx("typing_1", 0, 0.3, 60)}
    </AbsoluteFill>
  );
};

// ---------- 3 · The 72 seconds ----------
const Grafica72: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [6, 80], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const pts = Array.from({ length: 73 }, (_, i) => {
    const x = 120 + (i / 72) * 840;
    const g = Math.exp(-Math.pow((i - 36) / 15, 2));
    return [x, 1080 - g * 420] as const;
  });
  const n = Math.max(2, Math.floor(draw * 73));
  const d = pts.slice(0, n).map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Stars seed="g7" n={60} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={120} y1={1080} x2={960} y2={1080} stroke="#3A4A60" strokeWidth={4} />
        <path d={d} fill="none" stroke={CYAN} strokeWidth={10} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 14px ${CYAN})` }} />
        <line x1={540} y1={640} x2={540} y2={1080} stroke="#FFFFFF33" strokeWidth={3} strokeDasharray="10 10" opacity={draw > 0.5 ? 1 : 0} />
      </svg>
      <div style={{ position: "absolute", left: 120, top: 1100, fontFamily: code, fontWeight: 800, fontSize: 34, color: "#9FB8D0" }}>0 s</div>
      <div style={{ position: "absolute", left: 490, top: 1100, fontFamily: code, fontWeight: 800, fontSize: 34, color: "#9FB8D0" }}>36 s</div>
      <div style={{ position: "absolute", right: 120, top: 1100, fontFamily: code, fontWeight: 800, fontSize: 34, color: "#9FB8D0" }}>72 s</div>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontFamily: heavy, fontSize: 230, color: "#FFFFFF", lineHeight: 1, opacity: k(f, v(1.8), 8), textShadow: `0 0 40px ${CYAN}66` }}>72 s</div>
      <Mono top={1200} at={v(2.4)} size={34} color="#FFFFFF">lo que el Big Ear veía un punto del cielo</Mono>
      <Mono top={1250} at={v(2.8)} size={34} color="#FFFFFF">mientras la Tierra giraba</Mono>
      {sfx("click_1", v(1.8), 0.35)}
    </AbsoluteFill>
  );
};
const Intensidad: React.FC = () => {
  const f = useCurrentFrame();
  const S = 3.6;
  return (
    <AbsoluteFill>
      <Printout cx={interpolate(f, [0, 140], [1250, 900], clamp)} cy={interpolate(f, [0, 140], [520, 460], clamp)} z={1.6} circle={0} wow={0} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,13,0.85) 0%, rgba(3,6,13,0) 28%)" }} />
      <Title top={240} size={84} at={v(3.8, S)}>intensidad</Title>
      <Mono top={340} at={v(4.8, S)} size={44}>y características</Mono>
      <div style={{ position: "absolute", left: 60, bottom: 520, fontFamily: sans, fontWeight: 700, fontSize: 40, color: "#FFFFFF", background: "rgba(3,6,13,0.85)", padding: "10px 22px", borderRadius: 10, borderLeft: `6px solid ${RED}`, opacity: k(f, v(8.4, S), 10) }}>
        Jerry Ehman · astrónomo
      </div>
      <Credit text={CREDIT_BE} />
    </AbsoluteFill>
  );
};
const Circulo: React.FC = () => {
  const f = useCurrentFrame();
  const S = 9.3;
  const circle = interpolate(f, [2, 22], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const wow = interpolate(f, [v(13.9, S) - 8, v(13.9, S) + 12], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const cx = interpolate(f, [0, v(13.0, S), v(13.9, S) + 4], [870, 870, 520], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const z = interpolate(f, [0, v(13.0, S), v(13.9, S) + 4], [2.4, 2.4, 1.6], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Printout cx={cx} cy={460} z={z} circle={circle} wow={wow} />
      <Credit text={CREDIT_BE} />
      {sfx("swipe_1", 2, 0.3)}
      {sfx("impact_1", v(13.9, S) + 10, 0.4)}
    </AbsoluteFill>
  );
};

// ---------- Follow ----------
const Seguir: React.FC = () => {
  const f = useCurrentFrame();
  const press = interpolate(f, [v(0.6), v(0.8), v(1.1)], [1, 0.9, 1], clamp);
  return (
    <AbsoluteFill>
      <Photo src={pic("mw.jpg")} z0={1.2} z1={1.3} dim={0.45} blur={8} />
      <CommentBubble text="¿y qué era?" user="tú" y={600} at={0} color={CYAN} />
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", scale: String(k(f, 4, 10, back) * press), background: "#FE2C55", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 64, padding: "22px 70px", borderRadius: 20, boxShadow: "0 20px 50px rgba(254,44,85,0.45)" }}>
        Seguir
      </div>
      <Mono top={1150} at={v(1.4)} size={48} color="#FFFFFF">lo más raro viene ahora</Mono>
      {sfx("notify_1", v(0.6), 0.45)}
    </AbsoluteFill>
  );
};

// ---------- 4 · The great mystery ----------
const Dial: React.FC = () => {
  const f = useCurrentFrame();
  const needle = interpolate(f, [4, 50], [1395, 1420.4], { ...clamp, easing: out });
  const x = (mhz: number) => 540 + (mhz - needle) * 26;
  const orbit = f / 8;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Stars seed="di" n={50} />
      <div style={{ position: "absolute", left: 60, right: 60, top: 640, height: 220, borderRadius: 24, background: "#0B1424", border: "3px solid #2A3A52", overflow: "hidden" }}>
        {Array.from({ length: 121 }, (_, i) => {
          const mhz = 1360 + i;
          const xx = x(mhz) - 60;
          return (
            <div key={i} style={{ position: "absolute", left: xx, top: 30, width: 3, height: mhz % 10 === 0 ? 80 : 40, background: "#9FB8D0" }}>
              {mhz % 10 === 0 ? <div style={{ position: "absolute", top: 100, left: -50, width: 100, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: 30, color: "#9FB8D0" }}>{mhz}</div> : null}
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 477, top: 0, width: 6, height: 220, background: RED, boxShadow: `0 0 20px ${RED}` }} />
      </div>
      {/* hydrogen: one proton, one electron */}
      <div style={{ position: "absolute", left: 540, top: 1110, opacity: k(f, v(1.7), 10) }}>
        <div style={{ position: "absolute", left: -150, top: -150, width: 300, height: 300, borderRadius: "50%", border: `3px solid ${CYAN}66` }} />
        <div style={{ position: "absolute", left: -26, top: -26, width: 52, height: 52, borderRadius: "50%", background: "#FF8A5B", boxShadow: "0 0 30px #FF8A5B" }} />
        <div style={{ position: "absolute", left: Math.cos(orbit) * 150 - 12, top: Math.sin(orbit) * 150 - 12, width: 24, height: 24, borderRadius: "50%", background: CYAN, boxShadow: `0 0 20px ${CYAN}` }} />
      </div>
      <Title top={240} size={96} at={v(1.7)}>hidrógeno</Title>
      <Mono top={360} at={v(2.6)} size={34}>el elemento más común del universo</Mono>
      <Mono top={560} at={30} size={40} color="#FFFFFF">~1420 MHz</Mono>
      {sfx("glitch_1", 4, 0.2, 40)}
    </AbsoluteFill>
  );
};
const Sagitario: React.FC = () => {
  const f = useCurrentFrame();
  const S = 4.9;
  const blip = f < v(9.6, S) ? 0.6 + Math.sin(f / 3) * 0.4 : interpolate(f, [v(9.6, S), v(9.6, S) + 20], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <Photo src={pic("mw.jpg")} pos="30% 50%" z0={1.1} z1={1.35} dx={60} dur={150} dim={0.1} />
      <div style={{ position: "absolute", left: 430, top: 760, width: 40, height: 40, borderRadius: 20, background: CYAN, opacity: blip, boxShadow: `0 0 ${40 * blip}px ${CYAN}, 0 0 ${90 * blip}px ${CYAN}` }} />
      <div style={{ position: "absolute", left: 380, top: 710, width: 140, height: 140, borderRadius: 70, border: `3px solid ${CYAN}`, opacity: blip * 0.7, scale: String(1 + ((f % 30) / 30) * 0.8) }} />
      <Mono top={880} at={6} size={36} color="#FFFFFF">SAGITARIO</Mono>
      <Title top={240} size={92} at={v(7.2, S)}>nunca más</Title>
      <Mono top={345} at={v(8.3, S)} size={40}>se volvió a detectar</Mono>
      <Credit text="ESO/S. Guisard (CC BY 4.0)" />
    </AbsoluteFill>
  );
};
const Alma: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("alma.jpg")} pos="45% 50%" z0={1.0} z1={1.15} dx={-80} dur={90} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,13,0.8) 0%, rgba(3,6,13,0) 30%)" }} />
    <Title top={240} size={80} at={4}>explicaciones</Title>
    <Credit text="ESO/Y. Beletsky (CC BY 4.0)" />
  </AbsoluteFill>
);
const Watcher: React.FC = () => {
  const S = 13.5;
  return (
    <AbsoluteFill>
      <Photo src={pic("watcher.jpg")} pos="50% 60%" z0={1.0} z1={1.12} dy={-60} dur={110} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,13,0.7) 0%, rgba(3,6,13,0) 30%)" }} />
      <Title top={240} size={96} at={v(15.0, S)} color={CYAN}>sin resolver</Title>
      <Credit text="ESO/A. Ghizzi Panizza (CC BY 4.0)" />
    </AbsoluteFill>
  );
};

// ---------- 5 · Rare facts ----------
const Desarma: React.FC = () => {
  const f = useCurrentFrame();
  const fall = v(5.3);
  const cols = 6;
  const rows = 4;
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Stars seed="de" n={60} />
      <div style={{ position: "absolute", left: 40, top: 560, width: 1000, height: 684 }}>
        {Array.from({ length: cols * rows }, (_, i) => {
          const c = i % cols;
          const rr = Math.floor(i / cols);
          const t = Math.max(0, f - fall - random(`d${i}`) * 25);
          const dy = t * t * 0.9;
          const rot = t * (random(`r${i}`) - 0.5) * 3;
          return (
            <div key={i} style={{ position: "absolute", left: (c * 1000) / cols, top: (rr * 684) / rows + dy, width: 1000 / cols + 1, height: 684 / rows + 1, overflow: "hidden", rotate: `${rot}deg`, opacity: dy > 900 ? 0 : 1 }}>
              <Img src={pic("bigear.jpg")} style={{ position: "absolute", left: (-c * 1000) / cols, top: (-rr * 684) / rows, width: 1000, height: 684, objectFit: "cover" }} />
            </div>
          );
        })}
        {/* the same ground turns into lawn */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 300, height: 384, borderRadius: 30, background: "linear-gradient(180deg, #1F5A2A 0%, #2E7D32 45%, #43A047 100%)", opacity: k(f, fall + 18, 30) * 0.9 }} />
        <Mono top={300 + 330} at={fall + 40} size={30} color="#DFF5E1">el mismo terreno</Mono>
        {/* golf flag on the same ground */}
        {f > v(8.4) ? (
          <svg width={300} height={420} viewBox="0 0 300 420" style={{ position: "absolute", left: 360, top: 160 - (1 - k(f, v(8.4), 12, back)) * 400 }}>
            <line x1={60} y1={20} x2={60} y2={400} stroke="#FFFFFF" strokeWidth={10} />
            <path d="M 66 24 L 240 70 L 66 120 Z" fill={RED} />
            <ellipse cx={60} cy={404} rx={70} ry={14} fill="#2E7D32" />
          </svg>
        ) : null}
      </div>
      <Title top={240} size={86} at={v(0.9)}>ya no existe</Title>
      <div style={{ position: "absolute", top: 360, left: 0, right: 0, textAlign: "center", fontFamily: heavy, fontSize: 150, color: CYAN, lineHeight: 1, opacity: k(f, v(3.6), 8), textShadow: `0 0 40px ${CYAN}66` }}>1998</div>
      <Mono top={1300} at={v(8.6)} size={42} color="#FFFFFF">su terreno: un proyecto con campo de golf</Mono>
      <Credit text={CREDIT_BE} />
      {sfx("impact_1", fall, 0.4)}
      {sfx("pop_2", v(8.4) + 8, 0.4)}
    </AbsoluteFill>
  );
};
// Recreation of the 2024 proposal: a burst lights a cold hydrogen cloud for a moment.
const Nube: React.FC = () => {
  const f = useCurrentFrame();
  const S = 9.8;
  const hit = v(14.6, S);
  const glow = f < hit ? 0.15 : interpolate(f, [hit, hit + 6, hit + 60], [0.15, 1, 0.5], clamp);
  const beam = interpolate(f, [hit - 14, hit], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Photo src={pic("mw.jpg")} pos="70% 50%" z0={1.4} z1={1.5} dim={0.6} blur={2} />
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 300 + random(`n${i}`) * 420, top: 760 + random(`m${i}`) * 300, width: 260 + random(`w${i}`) * 200, height: 180 + random(`h${i}`) * 140, borderRadius: "50%", background: CYAN, filter: "blur(50px)", opacity: glow * (0.35 + random(`o${i}`) * 0.3) }} />
      ))}
      {/* the burst from a magnetar (far left) */}
      <div style={{ position: "absolute", left: 60, top: 600, width: 50, height: 50, borderRadius: 25, background: "#FFFFFF", boxShadow: `0 0 60px #FFFFFF, 0 0 120px ${ICE}`, opacity: k(f, v(15.3, S) - 20, 6) }} />
      <div style={{ position: "absolute", left: 85, top: 622, height: 6, width: 500 * beam, background: `linear-gradient(90deg, #FFFFFF, ${ICE})`, rotate: "18deg", transformOrigin: "0 50%", opacity: beam < 1 ? 1 : interpolate(f, [hit, hit + 10], [1, 0], clamp) }} />
      <Title top={240} size={80} at={v(10.6, S)}>hipótesis 2024</Title>
      <Mono top={340} at={v(12.9, S)} size={40}>una nube de hidrógeno</Mono>
      <Mono top={660} at={v(16.3, S)} size={36} color="#FFFFFF">magnetar</Mono>
      <div style={{ position: "absolute", right: 60, top: 1120, width: 300, opacity: k(f, v(11.6, S), 10) }}>
        <Img src={pic("arecibo.jpg")} style={{ width: 300, height: 238, objectFit: "cover", borderRadius: 12, border: "3px solid #FFFFFF" }} />
        <div style={{ fontFamily: code, fontWeight: 800, fontSize: 24, color: "#FFFFFF", marginTop: 6 }}>datos del archivo de Arecibo</div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 1300, fontFamily: sans, fontWeight: 700, fontSize: 26, color: "#9FB8D0" }}>recreación</div>
      <Credit text="Arecibo: H. Schweiker/WIYN, NOAO/AURA/NSF (CC BY 4.0) · fondo ESO" />
      {sfx("impact_1", hit, 0.35)}
    </AbsoluteFill>
  );
};
const NoHecho: React.FC = () => {
  const f = useCurrentFrame();
  const S = 17.2;
  const row = (label: string, ok: boolean, y: number, at: number) => (
    <div style={{ position: "absolute", left: 160, top: y, display: "flex", alignItems: "center", gap: 30, opacity: k(f, at, 8), translate: `${(1 - k(f, at, 10)) * -60}px 0` }}>
      <div style={{ width: 90, height: 90, borderRadius: 16, border: `5px solid ${ok ? CYAN : RED}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 70, color: ok ? CYAN : RED }}>{ok ? "✓" : "✗"}</div>
      <div style={{ fontFamily: heavy, fontSize: 110, color: "#FFFFFF", textDecoration: ok ? undefined : "line-through", textDecorationColor: RED }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Stars seed="nh" n={70} />
      {row("hipótesis", true, 700, v(17.9, S))}
      {row("hecho", false, 880, v(19.1, S))}
    </AbsoluteFill>
  );
};

// ---------- 6 · The ending ----------
const Preguntas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo src={pic("udf.jpg")} z0={1.3} z1={1.1} dur={130} dim={0.25} />
      {Array.from({ length: 7 }, (_, i) => (
        <div key={i} style={{ position: "absolute", left: 80 + random(`q${i}`) * 860, top: 500 + random(`qy${i}`) * 800 - f * (0.3 + random(`qs${i}`) * 0.5), fontFamily: heavy, fontSize: 80 + random(`qz${i}`) * 90, color: CYAN, opacity: 0.25 + random(`qo${i}`) * 0.3 }}>?</div>
      ))}
      <Title top={560} size={88} at={v(0.4)}>¿fenómeno natural?</Title>
      <Title top={720} size={70} at={v(2.1)} color={CYAN}>¿una fuente que no comprendemos?</Title>
      <Credit text="NASA, ESA · Hubble" />
    </AbsoluteFill>
  );
};
const SinRespuesta: React.FC = () => (
  <AbsoluteFill style={{ background: NAVY }}>
    <Stars seed="sr" n={160} drift={0.3} />
    <Title top={820} size={96} at={4}>sin respuesta</Title>
    <Title top={920} size={96} at={10} color={CYAN}>definitiva</Title>
  </AbsoluteFill>
);
// Pull-back: from the Earth (Apollo 17) out to the deep field.
const Alejarse: React.FC = () => {
  const f = useCurrentFrame();
  const S = 7.8;
  const p = interpolate(f, [0, 190], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const earth = 1500 * Math.pow(0.04, p);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: p, scale: String(1.6 - p * 0.5) }}>
        <Img src={pic("udf.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <Stars seed="al" n={120} drift={0} />
      <div style={{ position: "absolute", left: 540 - earth / 2, top: 960 - earth / 2, width: earth, height: earth, borderRadius: "50%", overflow: "hidden", boxShadow: `0 0 ${earth * 0.08}px rgba(120,180,255,0.6)` }}>
        <Img src={pic("earth.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", scale: "1.04" }} />
      </div>
      <Title top={230} size={78} at={v(12.0, S)}>el universo todavía</Title>
      <Title top={320} size={78} at={v(12.5, S)} color={CYAN}>guarda secretos</Title>
      <Credit text="NASA · Apollo 17 y Hubble" />
      {sfx("riser_2", v(10.5, S), 0.3, 60)}
    </AbsoluteFill>
  );
};

// ---------- Gift: read 6EQUJ5 ----------
const CODE: [string, number][] = [
  ["6", 6],
  ["E", 14],
  ["Q", 26],
  ["U", 30],
  ["J", 19],
  ["5", 5],
];
const Regalo: React.FC = () => {
  const f = useCurrentFrame();
  const toNum = (i: number) => k(f, v(6.4) + i * 9, 10);
  const bars = k(f, v(12.8), 20);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Stars seed="rg" n={60} />
      <Title top={220} size={76} at={2} color={CYAN}>el regalo</Title>
      <Mono top={320} at={v(0.9)} size={40} color="#FFFFFF">así se lee 6EQUJ5</Mono>
      {/* scale */}
      <div style={{ position: "absolute", left: 60, right: 60, top: 420, display: "flex", justifyContent: "center", gap: 18, fontFamily: code, fontWeight: 800, fontSize: 36, color: "#9FB8D0", opacity: k(f, v(3.9), 10) }}>
        <span>1…9</span>
        <span style={{ color: "#FFFFFF" }}>A=10</span>
        <span style={{ color: "#FFFFFF" }}>B=11</span>
        <span>…</span>
        <span style={{ color: CYAN }}>U=30</span>
      </div>
      {/* the six characters become numbers, then bars */}
      {CODE.map(([ch, n], i) => {
        const x = 115 + i * 150;
        const p = toNum(i);
        const h = n * 14 * bars;
        const peak = ch === "U";
        return (
          <div key={ch + i} style={{ position: "absolute", left: x, top: 560, width: 120, textAlign: "center" }}>
            <div style={{ fontFamily: code, fontWeight: 800, fontSize: 110, color: peak ? CYAN : "#FFFFFF", lineHeight: 1, opacity: 1 - p * 0.65, height: 120 }}>{ch}</div>
            <div style={{ fontFamily: heavy, fontSize: 64, color: peak ? CYAN : "#FFFFFF", opacity: p, translate: `0 ${(1 - p) * -30}px` }}>{n}</div>
            <div style={{ position: "absolute", left: 20, width: 80, top: 640 - h + 200, height: h, borderRadius: 10, background: peak ? CYAN : "#7FA9C9", boxShadow: peak ? `0 0 30px ${CYAN}` : undefined }} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 100, right: 100, top: 1400, height: 4, background: "#3A4A60", opacity: bars }} />
      <Mono top={1415} at={v(13.9)} size={40} color={CYAN}>sube… y vuelve a bajar</Mono>
      {CODE.map((_, i) => sfx("pop_1", v(6.4) + i * 9, 0.25, 10))}
      {sfx("click_1", v(15.2), 0.5)}
    </AbsoluteFill>
  );
};

// ---------- Sale ----------
const Pregunta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <AbsoluteFill style={{ opacity: 1 - k(f, v(4.0), 20) }}>
        <Printout cx={870} cy={450} z={1.4} dim={0.35} />
      </AbsoluteFill>
      <Stars seed="vp" n={40} />
      <Title top={760} size={86} at={v(1.6)}>todo empieza</Title>
      <Title top={860} size={86} at={v(3.1)} color={CYAN}>con una pregunta</Title>
    </AbsoluteFill>
  );
};
const Panel: React.FC = () => {
  const f = useCurrentFrame();
  const S = 5.2;
  const vals = [42, 55, 38, 61, 96, 47, 52];
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <div style={{ position: "absolute", left: 90, top: 400, width: 900, height: 760, borderRadius: 26, background: "#0B1424", border: "2px solid #2A3A52", padding: 40, boxSizing: "border-box", scale: String(0.92 + k(f, 0, 14) * 0.08) }}>
        <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 44, color: "#FFFFFF" }}>Ventas de la semana</div>
        <div style={{ position: "absolute", left: 60, right: 60, bottom: 90, height: 460, display: "flex", alignItems: "flex-end", gap: 26 }}>
          {vals.map((val, i) => {
            const peak = val === 96;
            return (
              <div key={i} style={{ flex: 1, height: `${val * k(f, 4 + i * 3, 16)}%`, borderRadius: 10, background: peak ? CYAN : "#33506F", boxShadow: peak && f > v(7.7, S) ? `0 0 30px ${CYAN}` : undefined }} />
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 60, right: 60, bottom: 40, display: "flex", gap: 26 }}>
          {days.map((d, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: 30, color: "#9FB8D0" }}>{d}</div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: k(f, v(8.9, S), 10) }}>
        <TanoMark size={92} />
        <div style={{ fontFamily: heavy, fontSize: 92, color: "#FFFFFF", lineHeight: 1 }}>TanoSoft</div>
      </div>
      <Mono top={1210} at={v(7.7, S)} size={44}>los datos esconden respuestas</Mono>
      <Mono top={1280} at={v(9.7, S)} size={44} color="#FFFFFF">programas a tu medida</Mono>
    </AbsoluteFill>
  );
};

// ---------- Close: question, follow, next video ----------
const Comenta: React.FC = () => (
  <AbsoluteFill>
    <Photo src={pic("lonely.jpg")} pos="50% 55%" z0={1.0} z1={1.1} dur={130} dim={0.2} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,13,0.85) 0%, rgba(3,6,13,0) 35%)" }} />
    <Title top={230} size={84} at={2}>¿qué crees</Title>
    <Title top={325} size={84} at={8} color={CYAN}>que la produjo?</Title>
    <CommentBubble text="Yo creo que…" user="tú" y={900} at={v(3.2)} color={CYAN} width={720} />
    <Credit text="ESO/P. Horálek (CC BY 4.0)" />
  </AbsoluteFill>
);
const Siguenos: React.FC = () => {
  const f = useCurrentFrame();
  const S = 5.2;
  return (
    <AbsoluteFill>
      <Photo src={pic("alma.jpg")} pos="60% 50%" z0={1.15} z1={1.0} dur={150} dim={0.35} />
      <Waves y={1180} amp={40} speed={6} opacity={0.7} count={2} />
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", scale: String(k(f, 2, 10, back)), background: "#FE2C55", color: "#FFFFFF", fontFamily: sans, fontWeight: 800, fontSize: 60, padding: "20px 64px", borderRadius: 20 }}>Seguir</div>
      <Title top={240} size={78} at={v(6.5, S)}>ciencia y tecnología</Title>
      <Mono top={340} at={v(8.8, S)} size={42}>más allá de la imaginación</Mono>
      <Credit text="ESO/Y. Beletsky (CC BY 4.0)" />
    </AbsoluteFill>
  );
};
const Funciones: React.FC = () => {
  const f = useCurrentFrame();
  const S = 11.2;
  const lines = ["function saludar(nombre) {", "  return 'Hola, ' + nombre;", "}", "", "saludar('Ana');", "saludar('Luis');"];
  let left = Math.floor(Math.max(0, f - v(14.5, S)) * 1.8);
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Stars seed="fu" n={50} />
      <Mono top={230} at={0} size={40} color="#9FB8D0">en el próximo: a programar</Mono>
      <Title top={300} size={130} at={v(14.2, S)} color={CYAN}>funciones</Title>
      <div style={{ position: "absolute", left: 80, top: 540, width: 920, borderRadius: 22, background: "#050A14", border: `2px solid ${CYAN}55`, padding: "30px 34px", fontFamily: code, fontWeight: 800, fontSize: 38, color: ICE, lineHeight: 1.55, boxSizing: "border-box" }}>
        {lines.map((l, i) => {
          const s = l.slice(0, Math.max(0, left));
          left -= l.length;
          return <div key={i} style={{ whiteSpace: "pre", minHeight: 58 }}>{s}</div>;
        })}
      </div>
      <Mono top={1130} at={v(15.6, S)} size={44} color="#FFFFFF">escríbelo una vez, úsalo muchas</Mono>
      {sfx("typing_1", v(14.5, S), 0.35, 60)}
    </AbsoluteFill>
  );
};
const Outro: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: NAVY }}>
      <Stars seed="ou" n={140} />
      <Waves y={1250} amp={30} speed={5} opacity={0.5} count={2} />
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", scale: String(k(f, 0, 14, back)) }}>
        <TanoMark size={240} />
      </div>
      <Title top={880} size={124} at={6}>TanoSoft</Title>
      <Mono top={1030} at={12} size={46} color={CYAN}>software a tu medida</Mono>
    </AbsoluteFill>
  );
};

// Small, elegant logo in the corner (the prompt asks for the TanoSoft logo, always visible).
const Bug: React.FC = () => (
  <div style={{ position: "absolute", left: 40, top: 96, display: "flex", alignItems: "center", gap: 12, opacity: 0.9, pointerEvents: "none" }}>
    <TanoMark size={54} />
    <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 30, color: "#FFFFFF", textShadow: "0 2px 10px rgba(0,0,0,0.8)" }}>TanoSoft</div>
  </div>
);

const LAST = Math.ceil((18.08 / 1.2) * 30) + 6 + 90;
const Serie = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-wow",
  rate: 1.2,
  listOf: 1,
  giftStep: 7,
  music: "music/mystery.mp3",
  brand: { Bug, highlight: CYAN, captionBox: "rgba(3,8,18,0.78)", base: NAVY },
  cycle: ["flash", "wipe", "zoom", "slide", "iris", "cut", "push", "zoom", "wipe", "flash"],
  steps: [
    { name: "Gancho", shots: [{ C: HojaGancho, w: 5.4 }, { C: Espacio, w: 3.5 }, { C: WowGancho, w: 5.2 }, { C: Codigo, w: 2.38 }] },
    { name: "Descubrimiento", shots: [{ C: Fecha, w: 3.8 }, { C: BigEarFoto, w: 5.8 }, { C: BigEar3D, w: 2.8 }, { C: Impresora, w: 2.88 }] },
    { name: "72 segundos", shots: [{ C: Grafica72, w: 3.6 }, { C: Intensidad, w: 5.7 }, { C: Circulo, w: 5.26 }] },
    { name: "Seguir", shots: [{ C: Seguir, w: 1 }] },
    { name: "Misterio", shots: [{ C: Dial, w: 4.9 }, { C: Sagitario, w: 5.8 }, { C: Alma, w: 2.8 }, { C: Watcher, w: 4.26 }] },
    { name: "Datos raros", shots: [{ C: Desarma, w: 9.8 }, { C: Nube, w: 7.4 }, { C: NoHecho, w: 2.64 }] },
    { name: "Final", shots: [{ C: Preguntas, w: 5.2 }, { C: SinRespuesta, w: 2.6 }, { C: Alejarse, w: 7.96 }] },
    { name: "Regalo", hold: 75, shots: [{ C: Regalo, w: 1 }] },
    { name: "Venta", shots: [{ C: Pregunta, w: 5.2 }, { C: Panel, w: 6.24 }] },
    {
      name: "Cierre",
      shots: [
        { C: Comenta, w: 2 + 5.2 * 25 },
        { C: Siguenos, w: (11.2 - 5.2) * 25 },
        { C: Funciones, w: (17.9 - 11.2) * 25 },
        { C: Outro, w: LAST - (2 + 17.9 * 25) },
      ],
    },
  ],
});

const Video: React.FC = () => (
  <AbsoluteFill>
    <Serie.Component />
    <Cine />
  </AbsoluteFill>
);
export const TanoWow = { Component: Video, total: Serie.total };

// ---------- Thumbnail (also frame 0): the real printout with the red «Wow!» ----------
export const MiniWow: React.FC = () => (
  <AbsoluteFill>
    <Printout cx={500} cy={470} z={1.06} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,6,13,0.92) 0%, rgba(3,6,13,0.55) 26%, rgba(3,6,13,0) 42%, rgba(3,6,13,0) 70%, rgba(3,6,13,0.9) 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 200, textAlign: "center", fontFamily: heavy, lineHeight: 0.95, textShadow: "0 10px 40px rgba(0,0,0,0.9)" }}>
      <div style={{ fontSize: 120, color: "#FFFFFF" }}>¿UNA SEÑAL</div>
      <div style={{ fontSize: 150, color: CYAN }}>DEL ESPACIO?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, textAlign: "center", fontFamily: code, fontWeight: 800, fontSize: 50, color: "#FFFFFF", letterSpacing: 4, textShadow: "0 4px 20px #000" }}>1977 · nunca más se repitió</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1580, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={84} />
      <div style={{ fontFamily: heavy, fontSize: 64, color: "#FFFFFF", textShadow: "0 4px 20px #000" }}>TanoSoft</div>
    </div>
    <Credit text={CREDIT_BE} />
    <Cine />
  </AbsoluteFill>
);
