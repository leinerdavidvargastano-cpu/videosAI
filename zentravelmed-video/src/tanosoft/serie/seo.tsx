// TanoSoft · "Posicionamiento web" (SEO): six things Google looks at — STYLE B (papel recortado),
// 2026-12-01. The surprise is the SIXTH (Google reads and ranks the phone version of your page).
// Gift: three free Google tools. Next: how much RAM you need.
// The running device is a paper search box: the query types itself in stop motion.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import voice from "../../voiceover-tanosoft-seo.json";
import { Person } from "../../components/Person";
import {
  arrowPath,
  checkPath,
  circlePath,
  crossPath,
  Desk,
  Doodle,
  Emoji,
  hand,
  Hand,
  marker,
  Note,
  NoteBadge,
  P,
  Paper,
  PaperNumber,
  Stamp,
  Sticker,
  stopIn,
  Strip,
  Tape,
  useStop,
} from "../../estilos/papel";
import { T, TanoMark } from "../gitgithub";
import { makeSerieVideo } from "./SerieTemplate";
import { Phone, TanoBugPapel, WineDesk } from "./transistor";

const s = (sec: number) => Math.round(sec * 30);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LINK = "#1A4FBF";
const URL_GREEN = "#1E7A3C";

// ---------- Paper pieces of this video ----------
// Text that types itself in stop-motion steps.
const useTyped = (text: string, at: number, perChar = 1.6) => {
  const f = useCurrentFrame();
  const st = Math.floor((Math.max(0, f - at) * 12) / 30) * 2.5;
  return text.slice(0, Math.min(text.length, Math.floor(st / perChar)));
};

// A paper search box: magnifying glass + the query being typed.
const SearchBox: React.FC<{ x?: number; y: number; w?: number; query: string; at?: number; size?: number; seed: string; rot?: number }> = ({ x = 540, y, w = 920, query, at = 0, size = 60, seed, rot = -1.5 }) => {
  const typed = useTyped(query, at + 4);
  const f = useCurrentFrame();
  const caret = Math.floor(f / 8) % 2 === 0 && typed.length < query.length + 1;
  return (
    <Paper x={x} y={y} w={w} rot={rot} at={at} seed={seed} pad={22}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, border: `5px solid ${P.ink}`, borderRadius: 60, padding: "8px 28px", background: "#FFFFFF" }}>
        <div style={{ fontSize: size * 0.9 }}>🔍</div>
        <div style={{ fontFamily: hand, fontWeight: 700, fontSize: size, color: P.ink, whiteSpace: "nowrap", overflow: "hidden", lineHeight: 1.2 }}>
          {typed}
          <span style={{ opacity: caret ? 1 : 0, color: P.blue }}>|</span>
        </div>
      </div>
    </Paper>
  );
};

// One search result cut out of paper: small address in green, title in blue, grey lines.
const Result: React.FC<{ y: number; title: string; url: string; at?: number; seed: string; rot?: number; size?: number; grey?: boolean }> = ({ y, title, url, at = 0, seed, rot = 1, size = 66, grey }) => (
  <Paper x={540} y={y} w={920} rot={rot} at={at} seed={seed} pad={30} tape={false}>
    <div style={{ fontFamily: hand, fontSize: 40, color: grey ? "#999" : URL_GREEN, lineHeight: 1 }}>{url}</div>
    <div style={{ fontFamily: hand, fontWeight: 700, fontSize: size, color: grey ? "#AAA" : LINK, lineHeight: 1.1, marginTop: 6, textDecoration: grey ? "none" : "underline", textDecorationThickness: 3 }}>{title}</div>
    <div style={{ height: 14, background: "#DDD", marginTop: 16, width: "92%" }} />
    <div style={{ height: 14, background: "#DDD", marginTop: 10, width: "70%" }} />
  </Paper>
);

const Laptop: React.FC<{ w?: number; screen?: string; children?: React.ReactNode }> = ({ w = 360, screen = "#3C7DD9", children }) => (
  <div style={{ width: w, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ width: w * 0.86, height: w * 0.56, background: P.ink, borderRadius: 14, padding: 12, boxSizing: "border-box" }}>
      <div style={{ width: "100%", height: "100%", background: screen, borderRadius: 6, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden", gap: 8 }}>{children}</div>
    </div>
    <div style={{ width: w, height: w * 0.06, background: "#9AA3AB", borderRadius: "0 0 16px 16px" }} />
  </div>
);

// A block of a web page (menu, prices, map…) drawn as a paper strip.
const Block: React.FC<{ label: string; bg: string; w?: number; missing?: boolean; size?: number }> = ({ label, bg, w = 200, missing, size = 34 }) => (
  <div
    style={{
      width: w,
      padding: "6px 0",
      background: missing ? "transparent" : bg,
      border: missing ? `4px dashed ${P.red}` : "none",
      color: missing ? P.red : "#FFFFFF",
      fontFamily: hand,
      fontWeight: 700,
      fontSize: size,
      textAlign: "center",
      lineHeight: 1.1,
    }}
  >
    {label}
  </div>
);

// ---------- 1. Hook ----------
const NadieTeEncuentra: React.FC = () => (
  <Desk name="azul">
    <SearchBox y={430} query="panadería en Bello" seed="nt" />
    <Result y={640} title="Otra panadería" url="otrapanaderia.com" at={s(0.9)} seed="r1" size={56} grey />
    <Result y={900} title="Otra más" url="otramas.com" at={s(1.2)} seed="r2" rot={-1} size={56} grey />
    <Sticker x={830} y={1180} at={s(0.4)} seed="ntp">
      <Person size={210} mood="frustrated" shirt={P.yellow} skin="#C98B5E" hair="#151515" />
    </Sticker>
    <Strip x={390} y={1240} at={s(1.4)} size={62} rot={-3} bg={P.yellow}>
      ¿y tu página?
    </Strip>
  </Desk>
);
const SeisCosas: React.FC = () => (
  <Desk name="cuadricula">
    <Hand x={380} y={720} size={460} rot={-4}>
      6
    </Hand>
    <Doodle d={circlePath(380, 720, 220, 250)} at={s(0.3)} color={P.red} width={14} />
    <Hand x={770} y={640} at={s(0.3)} size={110} rot={4}>
      cosas
    </Hand>
    <Emoji e="🔍" x={780} y={830} at={s(0.5)} size={150} seed="sc" />
    <Strip x={540} y={1170} at={s(0.8)} size={70} rot={-2}>
      que Google revisa
    </Strip>
  </Desk>
);
const LaSexta: React.FC = () => (
  <Desk name="noche">
    <Emoji e="🤫" x={540} y={640} size={320} seed="ls" />
    <Hand x={540} y={1000} at={s(0.3)} size={96} color={P.yellow}>
      la sexta
    </Hand>
    <Hand x={540} y={1130} at={s(0.6)} size={70} color="#FFFFFF" font="hand">
      casi nadie la sabe
    </Hand>
  </Desk>
);
const TresGratis: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🎁" x={540} y={640} size={300} seed="tg" bob={8} />
    <Emoji e="🛠️" x={280} y={480} at={s(0.4)} size={130} seed="tg2" />
    <Strip x={540} y={1010} at={s(0.3)} size={66} rot={-2}>
      3 herramientas gratis
    </Strip>
    <Note x={540} y={1110} at={s(0.8)} rot={3} size={54} w={380}>
      al final
    </Note>
  </Desk>
);

// ---------- 2. One: Google has to have you ----------
const BOOKS = ["#E0402B", "#2F6FD6", "#2E9B57", "#FFD23F", "#7A3AC0", "#E07A2B", "#1E1A16"];
const Biblioteca: React.FC = () => {
  const f = useCurrentFrame();
  const shelfY = [560, 820, 1080];
  return (
    <Desk name="kraft">
      <Hand x={540} y={1250} at={s(0.6)} size={74} font="hand" color={P.ink}>
        Google es como una biblioteca
      </Hand>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={130} y={420} width={820} height={720} fill="#8A5A34" stroke={P.ink} strokeWidth={8} />
        {shelfY.map((y, r) => (
          <g key={r}>
            <rect x={150} y={y} width={780} height={22} fill="#5E3A1E" />
            {Array.from({ length: 11 }, (_, i) => {
              const empty = r === 1 && i === 6;
              const h = 170 + ((i * 37 + r * 13) % 50);
              const x = 168 + i * 68;
              return empty ? null : <rect key={i} x={x} y={y - h} width={56} height={h} fill={BOOKS[(i + r * 3) % BOOKS.length]} stroke={P.ink} strokeWidth={4} opacity={f >= i * 1.2 + r * 3 ? 1 : 0} />;
            })}
          </g>
        ))}
        <rect x={576} y={620} width={56} height={196} fill="none" stroke={P.yellow} strokeWidth={6} strokeDasharray="14 10" />
      </svg>
      <Hand x={604} y={720} at={s(1.6)} size={110} color={P.yellow}>
        ?
      </Hand>
      <Doodle d={circlePath(604, 720, 90, 140)} at={s(1.8)} color={P.red} width={12} />
    </Desk>
  );
};
const LibroFuera: React.FC = () => (
  <Desk name="menta">
    <Sticker x={540} y={640} seed="lf" rot={-8}>
      <div style={{ width: 340, height: 460, background: T.wine, border: `8px solid ${P.ink}`, borderRadius: "8px 18px 18px 8px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
        <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 70, color: "#FFFFFF", lineHeight: 1 }}>tu página</div>
        <div style={{ width: 200, height: 10, background: T.beige }} />
      </div>
    </Sticker>
    <Stamp x={540} y={1000} at={s(0.6)} text="NO ESTÁ GUARDADA" color={P.red} size={70} rot={-7} />
    <Hand x={540} y={1180} at={s(1.3)} size={74} font="hand" color={P.ink}>
      nadie la encuentra
    </Hand>
  </Desk>
);

// ---------- 3. Two: the words your customer types ----------
const BuscaMal: React.FC = () => (
  <Desk name="rojo">
    <Hand x={540} y={420} size={74} font="hand" color="#FFFFFF">
      nadie busca
    </Hand>
    <SearchBox y={540} query="soluciones integrales" seed="bm" size={64} />
    <Doodle d={crossPath(540, 620, 3.2)} at={s(1.6)} color={P.yellow} width={20} />
    <Emoji e="🙄" x={540} y={1050} at={s(1.2)} size={220} seed="bm2" />
  </Desk>
);
const BuscaBien: React.FC = () => (
  <Desk name="verde">
    <Hand x={540} y={420} size={74} font="hand" color="#FFFFFF">
      busca así
    </Hand>
    <SearchBox y={540} query="arreglo de celulares en Medellín" seed="bb" size={50} />
    <Doodle d={checkPath(900, 790, 1.4)} at={s(1.9)} color={P.yellow} width={20} />
    <Emoji e="📱" x={380} y={950} at={s(0.8)} size={200} seed="bb2" rot={-8} />
    <Emoji e="🔧" x={620} y={1000} at={s(1.1)} size={150} seed="bb3" />
    <Strip x={540} y={1230} at={s(2.2)} size={62} rot={-2} bg={P.yellow}>
      como busca tu cliente
    </Strip>
  </Desk>
);

// ---------- 4. Three: one clear title per page ----------
const TituloAzul: React.FC = () => (
  <Desk name="cuadricula">
    <Result y={470} title="Panadería en Bello | Pan de bono" url="tupanaderia.com" seed="ta" size={64} />
    <Doodle d={circlePath(540, 585, 450, 70)} at={s(0.8)} color={P.red} width={10} />
    <Doodle d={arrowPath(360, 1000, 420, 700, -40)} at={s(1.3)} color={P.red} width={12} />
    <Strip x={420} y={1080} at={s(1.0)} size={74} rot={-3} bg={P.yellow}>
      el título
    </Strip>
    <Note x={760} y={1060} at={s(1.8)} rot={4} size={48} w={340}>
      uno distinto por página
    </Note>
  </Desk>
);
const InicioVsBueno: React.FC = () => (
  <Desk name="azul">
    <Result y={420} title="Inicio" url="tupanaderia.com" seed="iv1" rot={-2} />
    <Doodle d={crossPath(840, 530, 1.1)} at={s(1.0)} color={P.red} width={18} />
    <Hand x={540} y={790} at={s(1.3)} size={64} font="hand" color="#FFFFFF">
      no dice nada
    </Hand>
    <Result y={880} title="Panadería en Bello, pan de bono" url="tupanaderia.com" at={s(2.0)} seed="iv2" rot={1.5} />
    <Doodle d={checkPath(890, 1000, 1.1)} at={s(3.0)} color={P.green} width={18} />
    <Emoji e="🥖" x={190} y={1250} at={s(2.8)} size={140} seed="iv3" rot={-20} />
  </Desk>
);

// ---------- 5. Follow ----------
const SigueShot: React.FC = () => {
  const f = useCurrentFrame();
  const press = f > s(1.6) && f < s(1.9);
  const on = f >= s(1.9);
  return (
    <Desk name="corcho">
      <Emoji e="💡" x={290} y={470} size={190} seed="sg" bob={8} />
      <Hand x={680} y={470} at={2} size={84} color="#FFFFFF" font="hand">
        ¿te está sirviendo?
      </Hand>
      <Paper x={540} y={680} w={700} rot={-2} at={4} seed="sg2" pad={34}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, justifyContent: "center" }}>
          <TanoMark size={100} />
          <div style={{ fontFamily: marker, fontSize: 64 }}>TanoSoft</div>
        </div>
        <div style={{ marginTop: 26, background: on ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 60, textAlign: "center", padding: "12px 0", scale: press ? "0.94" : "1" }}>{on ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Emoji e="👆" x={720} y={1090} at={s(0.9)} size={150} seed="sg3" />
    </Desk>
  );
};

// ---------- 6. Four: speed ----------
const LoadBar: React.FC<{ speed: number; at?: number }> = ({ speed, at = 0 }) => {
  const st = useStop();
  const f = useCurrentFrame();
  const p = f < at ? 0 : Math.min(1, ((st - at) * speed) / 100);
  return (
    <div style={{ position: "absolute", left: "12%", right: "12%", top: "46%", height: 30, border: "4px solid #FFFFFF", borderRadius: 16, overflow: "hidden" }}>
      <div style={{ width: `${p * 100}%`, height: "100%", background: "#FFFFFF" }} />
    </div>
  );
};
const Carga: React.FC = () => (
  <Desk name="noche">
    <Sticker x={300} y={700} seed="c1" rot={-5}>
      <Phone w={230} screen={<LoadBar speed={0.9} />} />
    </Sticker>
    <Sticker x={780} y={700} seed="c2" rot={5} at={3}>
      <Phone w={230} screen={<LoadBar speed={6} at={4} />} />
    </Sticker>
    <Emoji e="🐌" x={300} y={1030} at={s(0.5)} size={130} seed="c3" />
    <Emoji e="🚀" x={780} y={1030} at={s(0.7)} size={130} seed="c4" />
    <Strip x={300} y={1200} at={s(0.9)} size={58} rot={-3}>
      lenta
    </Strip>
    <Strip x={780} y={1200} at={s(1.1)} size={58} rot={3} bg={P.yellow}>
      rápida
    </Strip>
    <Hand x={540} y={350} at={s(0.2)} size={70} font="hand" color="#FFFFFF">
      Google lo tiene en cuenta
    </Hand>
  </Desk>
);
const SeVa: React.FC = () => {
  const st = useStop();
  const walk = interpolate(st, [s(1.0), s(3.2)], [0, 420], clamp);
  return (
    <Desk name="rosa">
      <Emoji e="⏳" x={300} y={640} size={240} seed="sv" />
      <div style={{ position: "absolute", left: 620 + walk, top: 520, rotate: `${Math.sin(st) * 4}deg`, filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff)" }}>
        <div style={{ fontSize: 230, transform: "scaleX(-1)" }}>🚶</div>
      </div>
      <Strip x={540} y={1060} at={s(0.4)} size={70} rot={-2}>
        si se demora, se va
      </Strip>
    </Desk>
  );
};

// ---------- 7. Five: Google Business Profile ----------
const Ficha: React.FC = () => (
  <Desk name="azul">
    <Sticker x={330} y={740} seed="fi" rot={-4}>
      <Phone
        w={300}
        screen={
          <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", padding: 20, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ height: 120, background: "#BFE3D0", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70 }}>🏪</div>
            <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 44, color: P.ink, lineHeight: 1 }}>Tu negocio</div>
            <div style={{ fontFamily: hand, fontSize: 34, color: URL_GREEN }}>abierto ahora</div>
            {["📍 cómo llegar", "📞 llamar", "🕘 horario"].map((t) => (
              <div key={t} style={{ fontFamily: hand, fontSize: 34, color: LINK, borderTop: "2px solid #DDD", paddingTop: 8 }}>
                {t}
              </div>
            ))}
          </div>
        }
      />
    </Sticker>
    <Hand x={780} y={560} at={s(0.4)} size={70} font="hand" color="#FFFFFF">
      Perfil de Empresa
    </Hand>
    <Hand x={780} y={640} at={s(0.6)} size={70} font="hand" color="#FFFFFF">
      en Google
    </Hand>
    <Stamp x={780} y={900} at={s(1.2)} text="GRATIS" color={P.yellow} size={96} rot={-10} />
  </Desk>
);
const Mapa: React.FC = () => {
  const pins = [
    { x: 260, y: 620, at: 4 },
    { x: 760, y: 560, at: 8 },
    { x: 330, y: 1000, at: 12 },
  ];
  return (
    <Desk name="menta">
      <Paper x={540} y={420} w={960} h={860} rot={-1.5} seed="mp" pad={0} bg="#F3EFE6">
        <svg width={960} height={860} style={{ position: "absolute", inset: 0 }}>
          <rect x={560} y={80} width={260} height={200} fill="#B9DDA0" />
          <path d="M0 700 C200 650 300 760 520 720 S860 640 960 690" fill="none" stroke="#8EC5EE" strokeWidth={40} />
          {[180, 420, 620].map((y) => (
            <line key={y} x1={0} y1={y} x2={960} y2={y - 40} stroke="#FFFFFF" strokeWidth={26} />
          ))}
          {[200, 470, 760].map((x) => (
            <line key={x} x1={x} y1={0} x2={x + 30} y2={860} stroke="#FFFFFF" strokeWidth={26} />
          ))}
        </svg>
      </Paper>
      {pins.map((p, i) => (
        <Emoji key={i} e="📍" x={p.x} y={p.y} at={p.at} size={90} seed={`pin${i}`} />
      ))}
      <Sticker x={600} y={830} at={s(0.9)} seed="bigpin">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ background: "#FFFFFF", padding: "10px 24px", fontFamily: hand, fontWeight: 700, fontSize: 52, color: P.ink, border: `4px solid ${P.red}`, borderRadius: 12 }}>tu negocio aquí</div>
          <div style={{ fontSize: 150, lineHeight: 1 }}>📍</div>
        </div>
      </Sticker>
      <Strip x={540} y={1250} at={s(1.6)} size={64} rot={-2} bg={P.yellow}>
        lo que sale en el mapa
      </Strip>
    </Desk>
  );
};

// ---------- 8. Six: the surprise, Google looks at the phone ----------
const Ojo: React.FC = () => (
  <Desk name="rosa">
    <Emoji e="🤯" x={540} y={620} size={360} seed="ojo" />
    <Stamp x={540} y={1020} at={s(0.4)} text="¡CASI NADIE LO SABE!" color={P.red} size={70} rot={-6} />
  </Desk>
);
const CelVsPc: React.FC = () => {
  const st = useStop();
  const go = interpolate(st, [s(0.6), s(2.0)], [0, 1], clamp);
  return (
    <Desk name="cuadricula">
      <Sticker x={330} y={700} seed="cp1" rot={-3}>
        <div style={{ opacity: go > 0.95 ? 0.45 : 1 }}>
          <Laptop w={430}>
            <div style={{ fontSize: 90 }}>🖥️</div>
          </Laptop>
        </div>
      </Sticker>
      <Sticker x={820} y={720} seed="cp2" rot={4} at={3}>
        <Phone w={200} screen={<div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90 }}>📱</div>} />
      </Sticker>
      <div style={{ position: "absolute", left: interpolate(go, [0, 1], [460, 760]), top: interpolate(go, [0, 1], [380, 560]), fontSize: 170, filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff)" }}>🔍</div>
      <Doodle d={circlePath(820, 720, 170, 260)} at={s(2.1)} color={P.green} width={14} />
      <Doodle d={crossPath(330, 700, 1.6)} at={s(2.5)} color={P.red} width={16} />
      <Strip x={540} y={1180} at={s(2.2)} size={66} rot={-2} bg={P.yellow}>
        Google mira el celular
      </Strip>
    </Desk>
  );
};
const FaltaAlgo: React.FC = () => (
  <Desk name="kraft">
    <Sticker x={300} y={560} seed="fa1" rot={-3}>
      <Laptop w={460} screen="#FFFFFF">
        <Block label="menú" bg={P.blue} w={300} />
        <Block label="precios 💲" bg={P.green} w={300} />
        <Block label="cómo llegar" bg={P.red} w={300} />
      </Laptop>
    </Sticker>
    <Sticker x={820} y={640} seed="fa2" rot={3} at={3}>
      <Phone
        w={230}
        screen={
          <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <Block label="menú" bg={P.blue} w={160} size={30} />
            <Block label="?" bg={P.green} w={160} size={30} missing />
            <Block label="cómo llegar" bg={P.red} w={160} size={30} />
          </div>
        }
      />
    </Sticker>
    <Doodle d={arrowPath(420, 600, 750, 640, -70)} at={s(1.0)} color={P.red} width={12} />
    <Note x={540} y={1010} at={s(1.6)} rot={-2} size={54} w={820}>
      si solo está en el computador, Google no lo tiene en cuenta
    </Note>
  </Desk>
);

// ---------- 9. Gift: three free tools ----------
const Sobre: React.FC = () => {
  const f = useCurrentFrame();
  const open = stopIn(f, s(0.3), 6);
  return (
    <Desk name="rosa">
      <div style={{ position: "absolute", left: 540, top: 700, translate: "-50% -50%", filter: "drop-shadow(8px 14px 8px rgba(0,0,0,0.3))" }}>
        <svg width={700} height={480} viewBox="0 0 350 240" style={{ overflow: "visible" }}>
          <rect x={0} y={40} width={350} height={200} fill="#FFFFFF" />
          <path d={`M0 40 L175 ${40 + 120 * (1 - 2 * open)} L350 40 Z`} fill="#F1E3D3" stroke={P.ink} strokeWidth={4} />
          <path d="M0 240 L175 130 L350 240" fill="none" stroke={P.ink} strokeWidth={4} />
        </svg>
      </div>
      <Emoji e="🛠️" x={540} y={560 - open * 160} at={s(0.4)} size={200} seed="so" />
      <Hand x={540} y={1160} at={s(0.2)} size={100}>
        tu regalo
      </Hand>
    </Desk>
  );
};
const TOOLS = [
  { name: "Search Console", what: "¿Google ya tiene tu página? y con qué búsquedas te encuentran", url: "search.google.com/search-console", color: P.blue, e: "🔎" },
  { name: "PageSpeed Insights", what: "qué tan rápido carga, en celular y en computador", url: "pagespeed.web.dev", color: "#E07A2B", e: "⚡" },
  { name: "Google Trends", what: "qué palabras busca más la gente, por país y ciudad", url: "trends.google.com", color: P.green, e: "📈" },
];
const Herramientas: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Desk name="kraft">
      <Paper x={540} y={230} w={990} h={1130} rot={-1} seed="hr" pad={40}>
        <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 76, color: T.wine, textAlign: "center", lineHeight: 1 }}>3 herramientas gratis de Google</div>
        {TOOLS.map((t, i) => (
          <div key={t.name} style={{ display: "flex", gap: 22, alignItems: "flex-start", marginTop: 40, opacity: f >= 4 + i * 8 ? 1 : 0 }}>
            <div style={{ width: 92, height: 92, borderRadius: 46, background: t.color, color: "#FFFFFF", fontFamily: marker, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 70, color: t.color, lineHeight: 1 }}>
                {t.name} {t.e}
              </div>
              <div style={{ fontFamily: hand, fontSize: 52, color: P.ink, lineHeight: 1.05, marginTop: 4 }}>{t.what}</div>
              <div style={{ fontFamily: "Consolas, 'Courier New', monospace", fontSize: 36, color: LINK, marginTop: 8 }}>{t.url}</div>
            </div>
          </div>
        ))}
      </Paper>
    </Desk>
  );
};

// ---------- 10. Sale ----------
const NadieVisita: React.FC = () => (
  <Desk name="noche">
    <Sticker x={540} y={620} seed="nv" rot={-3}>
      <Laptop w={560} screen="#E8E2D6">
        <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 56, color: "#999" }}>mi negocio</div>
        <div style={{ width: 300, height: 14, background: "#CCC" }} />
        <div style={{ width: 240, height: 14, background: "#CCC" }} />
      </Laptop>
    </Sticker>
    <Emoji e="🕸️" x={330} y={470} at={s(0.5)} size={150} seed="nv2" />
    <Strip x={540} y={1050} at={s(0.8)} size={76} rot={-3} bg={P.yellow}>
      0 visitas
    </Strip>
  </Desk>
);
const TanoHace: React.FC = () => (
  <WineDesk>
    <Sticker x={540} y={600} seed="th" rot={2}>
      <Phone
        w={260}
        screen={
          <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
            <TanoMark size={90} />
            <Block label="tu negocio" bg={T.wine} w={190} size={34} />
            <Block label="⚡ rápida" bg={P.green} w={190} size={34} />
            <Block label="📱 cómoda" bg={P.blue} w={190} size={34} />
          </div>
        }
      />
    </Sticker>
    <Hand x={540} y={1000} at={s(0.6)} size={120} color="#FFFFFF">
      TanoSoft
    </Hand>
    <Strip x={540} y={1160} at={s(0.9)} size={70} bg={T.beige} color={T.wine}>
      software a tu medida
    </Strip>
  </WineDesk>
);

// ---------- 11. Next video + follow ----------
const Ram: React.FC = () => (
  <Desk name="azul">
    <Note x={540} y={250} rot={-3} size={60} w={600}>
      en el próximo video
    </Note>
    <Sticker x={540} y={640} seed="ram" rot={-4} at={3}>
      <svg width={880} height={230} viewBox="0 0 880 230">
        <rect x={0} y={0} width={880} height={190} rx={8} fill="#1F7A45" stroke={P.ink} strokeWidth={6} />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={40 + i * 102} y={40} width={80} height={100} rx={4} fill="#22262E" />
        ))}
        {Array.from({ length: 40 }, (_, i) => (
          <rect key={i} x={20 + i * 21} y={190} width={14} height={34} fill="#E3B341" />
        ))}
        <rect x={430} y={186} width={22} height={44} fill="#3C7DD9" />
      </svg>
    </Sticker>
    {["8 GB", "16 GB", "32 GB"].map((g, i) => (
      <Note key={g} x={220 + i * 320} y={900} at={s(0.8) + i * 6} rot={[-6, 3, -2][i]} size={70} w={260} bg={[P.note, "#FFC4D6", "#C8F0DA"][i]}>
        {g}?
      </Note>
    ))}
    <Strip x={540} y={1230} at={s(1.8)} size={66} rot={-2} bg={P.yellow}>
      ¿cuánta RAM necesitas?
    </Strip>
  </Desk>
);
const FinalSigue: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <WineDesk>
      <Paper x={540} y={380} w={800} h={640} rot={-2} seed="fs" pad={40}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, justifyContent: "center" }}>
          <TanoMark size={140} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontFamily: marker, fontSize: 76, color: P.ink, lineHeight: 1 }}>TanoSoft</div>
            <div style={{ fontFamily: hand, fontSize: 48, color: T.wine }}>Software a tu medida</div>
          </div>
        </div>
        <div style={{ fontFamily: hand, fontSize: 60, textAlign: "center", marginTop: 40, lineHeight: 1.05 }}>haz que Google te encuentre</div>
        <div style={{ marginTop: 40, background: f > s(1.4) ? P.green : T.wine, color: "#FFFFFF", fontFamily: marker, fontSize: 66, textAlign: "center", padding: "16px 0" }}>{f > s(1.4) ? "Siguiendo ✓" : "Seguir"}</div>
      </Paper>
      <Emoji e="👆" x={720} y={1110} at={s(0.8)} size={160} seed="fs2" />
    </WineDesk>
  );
};

export const TanoSeo = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-seo",
  rate: 1.2,
  listOf: 6,
  giftStep: 8,
  music: "music/playful.wav",
  cycle: ["drop", "page", "tear", "wipe", "page", "drop", "clock", "tear", "slide"],
  Num: PaperNumber,
  Badge: NoteBadge,
  brand: { Bug: TanoBugPapel, highlight: P.yellow, captionBox: "rgba(30,26,22,0.85)", base: P.kraft },
  steps: [
    { name: "Gancho", shots: [{ C: NadieTeEncuentra, w: 2.6 }, { C: SeisCosas, w: 2.2 }, { C: LaSexta, w: 1.8 }, { C: TresGratis, w: 2.3 }] },
    { name: "1 Que te tenga", n: 1, shots: [{ C: Biblioteca, w: 3.8 }, { C: LibroFuera, w: 3.1 }] },
    { name: "2 Palabras", n: 2, shots: [{ C: BuscaMal, w: 3.0 }, { C: BuscaBien, w: 4.1 }] },
    { name: "3 Título", n: 3, shots: [{ C: TituloAzul, w: 3.2 }, { C: InicioVsBueno, w: 4.6 }] },
    { name: "Seguir", shots: [{ C: SigueShot, w: 1 }] },
    { name: "4 Velocidad", n: 4, shots: [{ C: Carga, w: 3.8 }, { C: SeVa, w: 3.3 }] },
    { name: "5 Mapa", n: 5, shots: [{ C: Ficha, w: 2.8 }, { C: Mapa, w: 2.8 }] },
    { name: "6 Celular", n: 6, shots: [{ C: Ojo, w: 1.9 }, { C: CelVsPc, w: 4.4 }, { C: FaltaAlgo, w: 4.6 }] },
    { name: "Regalo", hold: 100, shots: [{ C: Sobre, w: 1.4 }, { C: Herramientas, w: 9 }] },
    { name: "Venta", shots: [{ C: NadieVisita, w: 3.0 }, { C: TanoHace, w: 3.9 }] },
    { name: "Próximo video", shots: [{ C: Ram, w: 5.2 }, { C: FinalSigue, w: 4.4 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniSeo: React.FC = () => (
  <Desk name="noche">
    <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div style={{ background: "#FFFFFF", fontFamily: hand, fontWeight: 700, fontSize: 120, color: P.ink, padding: "0 40px 6px", lineHeight: 1.1, rotate: "-3deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>¿Nadie te encuentra</div>
      <div style={{ background: P.yellow, fontFamily: hand, fontWeight: 700, fontSize: 150, color: P.ink, padding: "0 46px 10px", lineHeight: 1.05, rotate: "2deg", filter: "drop-shadow(8px 12px 8px rgba(0,0,0,0.3))" }}>en Google?</div>
    </div>
    <div style={{ position: "absolute", left: 70, right: 70, top: 760, background: "#FFFFFF", padding: "26px 34px 34px", rotate: "-2deg", filter: "drop-shadow(10px 16px 10px rgba(0,0,0,0.4))" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, border: `5px solid ${P.ink}`, borderRadius: 60, padding: "6px 26px" }}>
        <div style={{ fontSize: 54 }}>🔍</div>
        <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 60, color: P.ink }}>panadería en Bello</div>
      </div>
      <div style={{ marginTop: 24, paddingLeft: 20 }}>
        <div style={{ fontFamily: hand, fontSize: 40, color: URL_GREEN, lineHeight: 1 }}>tunegocio.com</div>
        <div style={{ position: "relative", display: "inline-block", marginTop: 10 }}>
          <div style={{ fontFamily: hand, fontWeight: 700, fontSize: 70, color: LINK, lineHeight: 1.1, textDecoration: "underline" }}>Tu negocio, de primero</div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", left: "-7%", top: "-18%", width: "114%", height: "136%", overflow: "visible" }}>
            <ellipse cx={50} cy={52} rx={49} ry={48} fill="none" stroke={P.red} strokeWidth={6} vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
      </div>
      <Tape x={470} y={-18} rot={-4} w={220} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1170, display: "flex", justifyContent: "center", gap: 40, alignItems: "center" }}>
      <div style={{ background: P.red, color: "#FFFFFF", fontFamily: marker, fontSize: 76, padding: "8px 34px", rotate: "-5deg", filter: "drop-shadow(6px 10px 6px rgba(0,0,0,0.35))" }}>6 CLAVES</div>
      <div style={{ fontSize: 130, rotate: "8deg" }}>📍</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1600, display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
      <TanoMark size={92} />
      <div style={{ background: "#FFFFFF", padding: "6px 22px 10px", rotate: "-2deg", lineHeight: 1 }}>
        <div style={{ fontFamily: marker, fontSize: 50, color: T.wine }}>TanoSoft</div>
        <div style={{ fontFamily: hand, fontSize: 38, color: P.ink }}>Software a tu medida</div>
      </div>
    </div>
  </Desk>
);
