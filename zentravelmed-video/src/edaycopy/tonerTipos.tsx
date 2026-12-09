// EdayCopy Digital · ¿Qué tóner ponerle a tu fotocopiadora? (2026-12-09). User request: "¿qué tóner ponerle a tu
// fotocopiadora?" + "pregúntale algo al usuario para que comente". Different from EdayCopy-Toner (genéricos, recarga,
// garantía): here the exact code, the 4 kinds (original, compatible, remanufacturado, recargado) and the page yield at 5 %
// (Ricoh IM 430: 17,400 pages, ricoh-usa.com). Real photos from Wikimedia Commons with credits. No prices.
// The captions show "430", "17.000" and "5 %" (merged in src/voiceover-eday-toner-tipos.json after `npm run voz`).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { orbit } from "../tanosoft/led/kit3d";
import { World } from "../tanosoft/serie/escenarios";
import { Credit, FotoBg } from "../estilos/fotos";
import voice from "../voiceover-eday-toner-tipos.json";
import { OWNER, Toner3D } from "./insumos";
import {
  big, Center, Chip, clamp, CMYK, Cue, Dark, EdayLogo, Escena, Escribenos, Garabato, GREEN, Hoja, INK, label, makeLista,
  pop, Pregunta, Punch, RED, Sello, timing, Titulo, Venta, VoiceJson, wordTime,
} from "./lista";

const RATE = 1.15;
const V = voice as unknown as VoiceJson;
const { W, startsAt, shotsOf, at } = timing(V, RATE);
const CR = {
  cartuchos: "Raimond Spekking · CC BY-SA 4.0 · Wikimedia Commons",
  polvo: "Adamantios · CC BY-SA 3.0 · Wikimedia Commons",
  abierta: "Connor.delaney6 · CC BY-SA 3.0 · Wikimedia Commons",
};
const ph = (n: string) => `eday-tinta/${n}.jpg`;

// ---------- 0 · Hook ----------
const QueToner: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Punch a={0} amount={0.1}>
      <Escena env="noche" copier={{ alert: true }} person={{ ...OWNER, mood: "shock", anim: "shrug" }} />
      <Center top={260} style={{ ...big(120), scale: String(pop(f, 0, 12)) }}>¿QUÉ TÓNER</Center>
      <Center top={400} style={{ ...big(110, CMYK.y), scale: String(pop(f, 6, 12)) }}>LE PONGO?</Center>
    </Punch>
  );
};
const T0 = startsAt(0, ["hay"]);
const TIPOS = [
  { e: "🏷️", t: "original", c: CMYK.c },
  { e: "🔁", t: "compatible", c: CMYK.m },
  { e: "♻️", t: "remanufacturado", c: GREEN },
  { e: "⛽", t: "recargado", c: "#F97316" },
];
const CuatroTipos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark>
      <Center top={260} style={{ ...big(150, CMYK.y), scale: String(pop(f, 0, 12)) }}>4 tipos</Center>
      {TIPOS.map((x, k) => (
        <div key={k} style={{ position: "absolute", left: 540, top: 560 + k * 150, translate: "-50% -50%", scale: String(pop(f, 4 + k * 5, 9)), width: 700, background: "#FFFFFF", borderRadius: 26, padding: "22px 0", textAlign: "center", borderLeft: `22px solid ${x.c}`, ...label(54, INK), boxShadow: "0 10px 26px rgba(0,0,0,0.4)" }}>
          {x.e} {x.t}
        </div>
      ))}
      <Chip text="⚠️ escoger mal sale caro" x={540} y={1250} a={at(0, "escoger", T0[1]) - 2} bg={RED} fg="#FFFFFF" size={52} rot={-3} />
    </Dark>
  );
};

// ---------- 1 · The code ----------
const T1 = startsAt(1, ["lo"]);
const Codigo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <FotoBg src={ph("toner-cartuchos")} dim={0.35} />
      <Punch a={at(1, "código") - 2} amount={0.06}>
        <Center top={300} style={{ ...big(92), scale: String(pop(f, at(1, "código") - 2, 12)) }}>🔎 el CÓDIGO</Center>
      </Punch>
      <Chip text="cada máquina tiene el suyo" x={540} y={560} a={at(1, "cada") - 2} size={50} />
      <Chip text="Ej: Ricoh IM 430 → 418126" x={540} y={1240} a={at(1, "exacto") - 2} bg={CMYK.y} size={52} rot={-2} />
      <Credit text={CR.cartuchos} />
    </AbsoluteFill>
  );
};
const Donde: React.FC = () => {
  const t0 = T1[1];
  return (
    <Dark>
      <Center top={280} style={big(76)}>¿dónde lo veo?</Center>
      <div style={{ position: "absolute", left: 540, top: 640, translate: "-50% -50%", fontSize: 200 }}>📦</div>
      <Chip text="en el cartucho viejo" x={540} y={820} a={at(1, "cartucho", t0) - 2} size={54} />
      <div style={{ position: "absolute", left: 540, top: 1040, translate: "-50% -50%", fontSize: 150 }}>📘</div>
      <Chip text="o en el manual" x={540} y={1190} a={at(1, "manual", t0) - 2} bg={CMYK.y} size={54} />
      <Garabato kind="circle" x={330} y={530} w={420} h={340} a={at(1, "cartucho", t0)} />
    </Dark>
  );
};

// ---------- 2-5 · The 4 kinds ----------
const Original: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("toner-cartuchos")} dim={0.3} pos="30% 50%" s0={1.25} s1={1.4} />
    <Titulo t="ORIGINAL" sub="lo hace la marca de tu máquina" color={CMYK.c} a={2} top={330} />
    <Sello ok text="el más seguro" a={at(2, "seguro") - 2} y={1180} />
    <Credit text={CR.cartuchos} />
  </AbsoluteFill>
);
const Compatible: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={orbit(0.2 + f * 0.012, 3.2, 1.4, [0, 0.4, 0])} look={[0, 0.4, 0]}>
        <Toner3D position={[-0.45, 0.45, 0]} rotation={[0, 0.3 + f * 0.02, 0]} band={CMYK.m} />
        <Toner3D position={[0.45, 0.45, 0]} rotation={[0, -0.3 - f * 0.02, 0]} band={CMYK.c} />
      </World>
      <Titulo t="COMPATIBLE" sub="nuevo, de otra empresa" color={CMYK.m} a={2} top={330} />
    </AbsoluteFill>
  );
};
const T3 = startsAt(3, ["hay"]);
const Garantia: React.FC = () => {
  const f = useCurrentFrame();
  const t0 = T3[1];
  const card = (x: number, ok: boolean, a: number) => (
    <div style={{ position: "absolute", left: x, top: 720, translate: "-50% -50%", scale: String(pop(f, a, 9)), width: 380, height: 420, background: "#FFFFFF", borderRadius: 30, border: `12px solid ${ok ? GREEN : RED}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18, boxShadow: "0 12px 30px rgba(0,0,0,0.4)" }}>
      <div style={{ fontSize: 150 }}>{ok ? "👍" : "👎"}</div>
      <div style={label(56, ok ? GREEN : RED)}>{ok ? "buenos" : "malos"}</div>
    </div>
  );
  return (
    <Dark>
      <Center top={280} style={big(74)}>hay de todo</Center>
      {card(300, true, at(3, "buenos", t0) - 2)}
      {card(780, false, at(3, "malos", t0) - 2)}
      <Chip text="🛡️ cómpralo con garantía" x={540} y={1180} a={at(3, "garantía", t0) - 2} bg={CMYK.y} size={56} rot={-2} />
    </Dark>
  );
};
const PASOS = [
  { w: "desarman", t: "🪛 lo desarman" },
  { w: "limpian", t: "🧽 lo limpian" },
  { w: "cambian", t: "⚙️ le cambian piezas" },
  { w: "llenar", t: "🫙 lo vuelven a llenar" },
];
const Remanu: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("laser-abierta")} dim={0.45} />
    <Titulo t="REMANUFACTURADO" sub="un original usado… renovado" color={GREEN} a={2} top={290} />
    {PASOS.map((p, k) => (
      <Chip key={k} text={p.t} x={540} y={640 + k * 150} a={at(4, p.w) - 3} size={54} bg={k === 3 ? CMYK.y : "#FFFFFF"} />
    ))}
    <Credit text={CR.abierta} />
  </AbsoluteFill>
);
const T5 = startsAt(5, ["y"]);
const Recarga: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("toner-polvo")} dim={0.35} s0={1.1} s1={1.35} />
    <Titulo t="RECARGADO" sub="solo le echan polvo" color="#F97316" a={2} top={330} />
    <Credit text={CR.polvo} />
  </AbsoluteFill>
);
const Gastadas: React.FC = () => {
  const t0 = T5[1];
  return (
    <AbsoluteFill>
      <Escena env="arena" copier={{ paper: 1, ugly: true, shake: 0.5 }} person={{ ...OWNER, mood: "sad", anim: "shrug" }} />
      <Chip text="⚙️ piezas gastadas adentro" x={540} y={330} a={at(5, "piezas", t0) - 2} size={54} />
      <Sello text="copias malas" a={at(5, "mal", t0) - 2} y={1180} />
    </AbsoluteFill>
  );
};

// ---------- 6 · Page yield ----------
const T6 = startsAt(6, ["pero", "si"]);
const Rinde: React.FC = () => {
  const f = useCurrentFrame();
  const a = at(6, "17.000");
  const n = Math.round(interpolate(f, [a - 16, a + 4], [0, 17000], clamp));
  return (
    <Dark tint="#123047">
      <Titulo t="RENDIMIENTO" sub="¿cuántas copias da?" a={0} top={270} />
      <Chip text="tóner original · Ricoh IM 430" x={540} y={600} a={at(6, "ricoh") - 2} size={46} />
      <Center top={720} style={{ ...big(190, CMYK.y), opacity: f >= a - 16 ? 1 : 0 }}>{n.toLocaleString("es-CO")}</Center>
      <Center top={940} style={{ ...big(70), opacity: pop(f, a, 8) }}>copias aprox.</Center>
      <Center top={1300} style={{ ...label(28, "rgba(255,255,255,0.75)") }}>Ricoh: 17.400 págs. al 5 % (ricoh-usa.com)</Center>
    </Dark>
  );
};
const Cinco: React.FC = () => {
  const t0 = T6[1];
  return (
    <Dark tint="#123047">
      <Center top={270} style={big(62)}>contadas con</Center>
      <Center top={350} style={big(62, CMYK.y)}>hojas de texto</Center>
      <Hoja x={540} y={760} w={420} a={2} cover="5 %" />
      <Garabato kind="circle" x={300} y={480} w={480} h={560} a={at(6, "5 %", t0) - 2} color={GREEN} />
      <Chip text="solo el 5 % de la hoja impreso" x={540} y={1240} a={at(6, "5 %", t0) - 2} bg={GREEN} fg="#FFFFFF" size={46} />
    </Dark>
  );
};
const Imagenes: React.FC = () => {
  const t0 = T6[2];
  return (
    <Dark tint="#3A1520">
      <Center top={270} style={big(76)}>¿imágenes? 🖼️</Center>
      <Hoja x={540} y={760} w={420} a={2} photo />
      <Chip text="🖤 mucho más tóner por hoja" x={540} y={1050} a={8} size={46} />
      <Sello text="rinde mucho menos" a={at(6, "menos", t0) - 2} y={1180} size={62} />
    </Dark>
  );
};

// ---------- 7 · Question · 8 · Close ----------
const Preg: React.FC = () => (
  <Pregunta q1="¿y tú cuál usas?" q2="cuéntanos 👇" options={["🏷️ original", "🔁 compatible", "⛽ recargado"]} typed="original, siempre 💯" aType={at(7, "cuéntanos")} aBottom={at(7, "comentarios")} />
);
const VentaToner: React.FC = () => <Venta l1="te decimos cuál es" l2="el correcto para tu máquina ✅" a2={at(8, "correcto") - 2} />;

const Base = makeLista({
  voice: V,
  folder: "eday-toner-tipos",
  rate: RATE,
  listOf: 4,
  giftStep: 7,
  steps: [
    { name: "Gancho", shots: shotsOf(0, [QueToner, CuatroTipos], ["hay"]) },
    { name: "Código", shots: shotsOf(1, [Codigo, Donde], ["lo"]) },
    { name: "1 Original", n: 1, shots: shotsOf(2, [Original]) },
    { name: "2 Compatible", n: 2, shots: shotsOf(3, [Compatible, Garantia], ["hay"]) },
    { name: "3 Remanufacturado", n: 3, shots: shotsOf(4, [Remanu]) },
    { name: "4 Recargado", n: 4, shots: shotsOf(5, [Recarga, Gastadas], ["y"]) },
    { name: "Rendimiento", shots: shotsOf(6, [Rinde, Cinco, Imagenes], ["pero", "si"]) },
    { name: "Pregunta", shots: shotsOf(7, [Preg]) },
    { name: "Cierre", shots: shotsOf(8, [VentaToner, Escribenos], ["escríbenos"]) },
  ],
});

const wt = wordTime(Base.starts, W, RATE);
export const TONER_TIPOS_CUES: Cue[] = [
  ...Base.cues,
  { t: 0, type: "hit" },
  ...TIPOS.map((_, k) => ({ t: wt(0, "hay") + (4 + k * 5) / 30, type: "pop" })),
  { t: wt(0, "escoger"), type: "x_alerta", from: "alerta" },
  { t: wt(1, "código"), type: "whoosh" },
  { t: wt(1, "exacto"), type: "pop" },
  { t: wt(1, "cartucho"), type: "pop" },
  { t: wt(1, "manual"), type: "pop" },
  { t: wt(2, "seguro"), type: "hit", from: "sello" },
  { t: wt(3, "buenos"), type: "pop" },
  { t: wt(3, "malos"), type: "pop" },
  { t: wt(3, "garantía"), type: "hit", from: "sello" },
  ...PASOS.map((p) => ({ t: wt(4, p.w), type: "click" })),
  { t: wt(5, "polvo"), type: "whoosh", from: "polvo" },
  { t: wt(5, "mal"), type: "hit", from: "sello" },
  { t: wt(6, "17.000") - 16 / 30, type: "key", from: "teclas" },
  { t: wt(6, "5 %"), type: "pop" },
  { t: wt(6, "menos"), type: "hit", from: "sello" },
  { t: wt(7, "cuéntanos"), type: "key", from: "teclas" },
  { t: wt(8, "whatsapp"), type: "chime", from: "whatsapp" },
];

export const EdayTonerTipos = { total: Base.total, Component: Base.Component };

export const MiniEdayTonerTipos: React.FC = () => (
  <AbsoluteFill>
    <FotoBg src={ph("toner-cartuchos")} dim={0.45} dur={1} />
    <Center top={230} style={big(120)}>¿QUÉ TÓNER</Center>
    <Center top={370} style={big(110, CMYK.y)}>le pongo?</Center>
    {TIPOS.map((x, k) => (
      <div key={k} style={{ position: "absolute", left: k % 2 ? 790 : 290, top: 760 + Math.floor(k / 2) * 150, translate: "-50% -50%", width: 440, background: "#FFFFFF", borderRadius: 22, padding: "18px 0", textAlign: "center", borderLeft: `18px solid ${x.c}`, ...label(42, INK) }}>
        {x.e} {x.t}
      </div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1420, display: "flex", justifyContent: "center" }}>
      <EdayLogo width={300} />
    </div>
  </AbsoluteFill>
);

