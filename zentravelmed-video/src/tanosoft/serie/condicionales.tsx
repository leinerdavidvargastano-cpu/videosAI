// TanoSoft · Serie de programación: condicionales ("si esto, entonces aquello") — STYLE C
// (tipografía en movimiento), 2026-11-29. Three examples, the surprise is the SECOND one (Netflix's
// "¿sigues viendo?" is an if). Gift: a challenge for today (greeting by the hour in the console).
// Next: curiosidades, the moth in the Harvard Mark II. Shot lengths follow the voice's word timings.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import voice from "../../voiceover-tanosoft-condicionales.json";
import { sans } from "../../fonts";
import { code, CodeBlock, CounterNumber, Flat, FlatBadge, heavy, Icon, K, Label, Slam, Split, Stretch } from "../../estilos/tipo";
import { TanoMark } from "../gitgithub";
import { makeSerieVideo } from "./SerieTemplate";

const s = (sec: number) => Math.round(sec * 30); // seconds → frames inside a shot
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Code colours
const KW = K.pink; // keywords
const STR = K.lime; // strings
const CM = "#8A8F98"; // comments

// ---------- 1. Hook ----------
const Diferencia: React.FC = () => (
  <Flat bg={K.yellow}>
    <Slam y={560} size={150} color={K.black} from="left">
      ¿Cuál es
    </Slam>
    <Slam y={730} size={150} color={K.black} at={4} from="right">
      la diferencia
    </Slam>
    <Slam y={900} size={150} color={K.wine} at={8} from="left">
      entre…
    </Slam>
  </Flat>
);
const ObedeceDecide: React.FC = () => (
  <Split colors={[K.black, K.blue]}>
    {[
      <React.Fragment key="a">
        <Icon name="arrow" x={540} y={360} size={260} color={K.white} />
        <Slam y={640} size={170} color={K.white} at={2}>
          obedece
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Icon name="fork" x={230} y={250} size={240} color={K.yellow} at={s(1.0)} />
        <Slam x={680} y={250} size={170} color={K.yellow} at={s(1.1)}>
          decide
        </Slam>
      </React.Fragment>,
    ]}
  </Split>
);
const UnaPalabra: React.FC = () => (
  <Flat bg={K.black}>
    <Slam y={820} size={170} color={K.white} from="stretch">
      una palabra:
    </Slam>
  </Flat>
);
const SiGigante: React.FC = () => (
  <Flat bg={K.wine}>
    <Stretch y={800} size={900} color={K.yellow}>
      si
    </Stretch>
  </Flat>
);
const TresEjemplos: React.FC = () => (
  <Flat bg={K.sky}>
    <Slam y={520} size={420} color={K.black}>
      3
    </Slam>
    <Slam y={820} size={130} color={K.black} at={5} from="right">
      ejemplos
    </Slam>
    <Icon name="gift" x={540} y={1110} size={200} color={K.wine} at={s(2.3)} bob />
    <Label y={1300} size={64} color={K.black} at={s(2.4)}>
      + un reto para hoy
    </Label>
  </Flat>
);

// ---------- 2. Idea 1: si → entonces ----------
const SiEntonces: React.FC = () => (
  <Flat bg={K.blue}>
    <Label y={420} size={60} color={K.sky} at={s(0.5)}>
      un condicional es un…
    </Label>
    <Slam y={680} size={260} color={K.white} at={s(1.4)} from="left">
      si
    </Slam>
    <Slam y={960} size={220} color={K.yellow} at={s(1.9)} from="right">
      entonces
    </Slam>
  </Flat>
);
const LluviaSombrilla: React.FC = () => (
  <Split colors={[K.sky, K.green]}>
    {[
      <React.Fragment key="a">
        <Icon name="rain" x={300} y={500} size={300} color={K.black} />
        <Slam x={720} y={500} size={130} color={K.black} at={3}>
          si llueve
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Icon name="umbrella" x={800} y={250} size={250} color={K.white} at={s(1.0)} />
        <Slam x={360} y={250} size={110} color={K.white} at={s(1.1)}>
          sombrilla
        </Slam>
      </React.Fragment>,
    ]}
  </Split>
);
const CodeIf: React.FC = () => (
  <Flat bg={K.black}>
    <Label x={90} y={430} size={52} color={CM} align="left">
      {"// en código:"}
    </Label>
    <CodeBlock
      y={560}
      size={64}
      at={4}
      speed={1.2}
      lines={[{ t: "if (llueve) {", c: K.white }, { t: "  sacarSombrilla();", c: STR }, { t: "}", c: K.white }]}
    />
    <Slam x={830} y={1100} size={220} color={KW} at={s(1.4)} font="code">
      if
    </Slam>
  </Flat>
);
const CodeParts: React.FC = () => {
  const f = useCurrentFrame();
  const a = f >= s(0.4);
  const b = f >= s(2.0);
  const box = (on: boolean, c: string): React.CSSProperties => ({ outline: on ? `6px solid ${c}` : "none", outlineOffset: 6, borderRadius: 6 });
  return (
    <Flat bg={K.purple}>
      <div style={{ position: "absolute", left: 80, top: 520, fontFamily: code, fontWeight: 800, fontSize: 70, color: K.white, lineHeight: 1.6, whiteSpace: "pre" }}>
        <div>
          <span style={{ color: KW }}>if </span>
          <span style={box(a, K.yellow)}>(llueve)</span> <span style={box(b, K.lime)}>{"{"}</span>
        </div>
        <div style={{ color: STR }}>{"  sacarSombrilla();"}</div>
        <div>
          <span style={box(b, K.lime)}>{"}"}</span>
        </div>
      </div>
      <Slam x={500} y={410} size={110} color={K.yellow} at={s(0.4)} from="up">
        la condición
      </Slam>
      <Slam x={540} y={1100} size={110} color={K.lime} at={s(2.0)} from="down">
        lo que pasa
      </Slam>
    </Flat>
  );
};

// ---------- 3. Idea 2: Netflix (the surprise) ----------
const CasiNadie: React.FC = () => (
  <Flat bg={K.red}>
    <Slam y={600} size={200} color={K.white} from="left">
      casi nadie
    </Slam>
    <Slam y={820} size={200} color={K.black} at={4} from="right">
      lo sabe
    </Slam>
  </Flat>
);
const SiguesViendo: React.FC = () => {
  const f = useCurrentFrame();
  const pop = interpolate(f, [s(0.6), s(0.6) + 6], [0, 1], clamp);
  return (
    <Flat bg={K.black}>
      <div style={{ position: "absolute", left: 90, top: 380, width: 900, height: 540, border: `14px solid ${K.white}`, borderRadius: 24, overflow: "hidden", background: "#22252C" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 30, scale: String(0.6 + 0.4 * pop), opacity: pop }}>
          <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 76, color: K.white }}>¿Sigues viendo?</div>
          <div style={{ display: "flex", gap: 24 }}>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: K.black, background: K.white, padding: "14px 34px" }}>Seguir viendo</div>
            <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 40, color: K.white, border: `3px solid ${K.white}`, padding: "11px 34px" }}>Salir</div>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 470, top: 930, width: 140, height: 70, background: K.white }} />
      <Slam y={1180} size={150} color={K.yellow} at={s(2.4)}>
        es un si
      </Slam>
      <Label y={290} size={60} color={K.white} at={0}>
        Netflix
      </Label>
    </Flat>
  );
};
const TresCapitulos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Flat bg={K.orange}>
      <Label y={330} size={64} color={K.black}>
        si llevas…
      </Label>
      {[0, 1, 2].map((i) => {
        const on = f >= 4 + i * s(0.45);
        return (
          <div key={i} style={{ position: "absolute", left: 120 + i * 300, top: 450, width: 240, height: 240, background: on ? K.black : "rgba(0,0,0,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: heavy, fontSize: 170, color: K.orange, scale: on ? "1" : "0.85" }}>
            {i + 1}
          </div>
        );
      })}
      <Slam y={830} size={120} color={K.black} at={s(0.9)}>
        capítulos seguidos
      </Slam>
      <Icon name="hand" x={330} y={1120} size={220} color={K.white} at={s(1.6)} />
      <Icon name="cross" x={330} y={1120} size={240} color={K.red} at={s(1.8)} width={14} />
      <Label x={480} y={1120} size={64} color={K.white} at={s(1.8)} align="left">
        sin tocar nada
      </Label>
    </Flat>
  );
};
const NoGastaDatos: React.FC = () => (
  <Split colors={[K.purple, K.green]}>
    {[
      <React.Fragment key="a">
        <Icon name="moon" x={300} y={480} size={300} color={K.yellow} bob />
        <Slam x={720} y={480} size={150} color={K.white} at={4}>
          zzz…
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Icon name="wifi" x={220} y={240} size={220} color={K.white} at={s(0.3)} />
        <Slam x={680} y={180} size={110} color={K.white} at={s(0.4)}>
          no gasta
        </Slam>
        <Slam x={680} y={310} size={110} color={K.yellow} at={s(0.6)}>
          tus datos
        </Slam>
      </React.Fragment>,
    ]}
  </Split>
);

// ---------- 4. Follow ----------
const SigueBoton: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(1.6);
  return (
    <Flat bg={K.pink}>
      <Slam y={480} size={150} color={K.black} from="stretch">
        ¿te sirve?
      </Slam>
      <div style={{ position: "absolute", left: 540, top: 820, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 28, background: on ? K.black : K.white, padding: "30px 60px", scale: f > s(1.4) && f < s(1.6) ? "0.92" : "1" }}>
        <TanoMark size={110} />
        <div style={{ fontFamily: heavy, fontSize: 110, color: on ? K.yellow : K.black, textTransform: "uppercase" }}>{on ? "siguiendo" : "seguir"}</div>
      </div>
      <Icon name="hand" x={760} y={1040} size={200} color={K.black} at={s(0.8)} />
    </Flat>
  );
};
const VideoAVideo: React.FC = () => {
  const f = useCurrentFrame();
  const steps = ["algoritmo", "si", "?"];
  return (
    <Flat bg={K.black}>
      <Slam y={380} size={140} color={K.white}>
        video a video
      </Slam>
      <div style={{ position: "absolute", left: 140, right: 140, top: 820, height: 14, background: "#333" }}>
        <div style={{ width: `${interpolate(f, [4, 40], [0, 70], clamp)}%`, height: "100%", background: K.yellow }} />
      </div>
      {steps.map((t, i) => (
        <React.Fragment key={t}>
          <div style={{ position: "absolute", left: 140 + i * 400, top: 827, translate: "-50% -50%", width: 70, height: 70, borderRadius: "50%", background: f > 6 + i * 14 ? K.yellow : "#333" }} />
          <Label x={140 + i * 400} y={950} size={50} color={i === 2 ? "#777" : K.white} at={6 + i * 14}>
            {t}
          </Label>
        </React.Fragment>
      ))}
    </Flat>
  );
};

// ---------- 5. Idea 3: si no (else) ----------
const SiNoElse: React.FC = () => (
  <Flat bg={K.orange}>
    <Slam y={560} size={240} color={K.black} at={s(0.5)}>
      si no
    </Slam>
    <Slam y={790} size={80} color={K.black} at={s(1.6)} font="sans">
      en código:
    </Slam>
    <Slam y={980} size={240} color={K.white} at={s(1.9)} font="code" outline={K.black}>
      else
    </Slam>
  </Flat>
);
const PasasteRecuperar: React.FC = () => (
  <Split colors={[K.green, K.red]}>
    {[
      <React.Fragment key="a">
        <Label y={240} size={60} color={K.white} at={0}>
          si tu nota es 3 o más
        </Label>
        <Icon name="check" x={250} y={520} size={240} color={K.white} at={s(1.1)} width={14} />
        <Slam x={680} y={520} size={170} color={K.white} at={s(1.1)}>
          pasaste
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Label y={90} size={60} color={K.white} at={s(1.8)}>
          si no…
        </Label>
        <Icon name="book" x={220} y={270} size={200} color={K.white} at={s(2.4)} />
        <Slam x={650} y={270} size={140} color={K.white} at={s(2.4)}>
          a recuperar
        </Slam>
      </React.Fragment>,
    ]}
  </Split>
);
const Encadenar: React.FC = () => (
  <Flat bg={K.yellow}>
    <Slam y={800} size={200} color={K.black} from="stretch">
      encadénalos
    </Slam>
  </Flat>
);
const Escalera: React.FC = () => {
  const rows = [
    { c: "if (nota > 4.5)", r: "excelente", bg: K.purple, at: s(0.5) },
    { c: "else if (nota >= 3)", r: "pasaste", bg: K.green, at: 4 },
    { c: "else", r: "a recuperar", bg: K.red, at: 8 },
  ];
  const f = useCurrentFrame();
  return (
    <Flat bg={K.black}>
      {rows.map((row, i) => {
        const p = interpolate(f, [row.at, row.at + 6], [0, 1], clamp);
        return (
          <div key={row.r} style={{ position: "absolute", left: 60 + i * 40, right: 60, top: 450 + i * 270, height: 230, background: row.bg, translate: `${(1 - p) * 1100}px 0px`, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 40px" }}>
            <div style={{ fontFamily: code, fontWeight: 800, fontSize: 56, color: K.white }}>{row.c}</div>
            <div style={{ fontFamily: heavy, fontSize: 96, color: K.white, textTransform: "uppercase", lineHeight: 1 }}>{row.r}</div>
          </div>
        );
      })}
    </Flat>
  );
};

// ---------- 6. Gift: today's challenge ----------
const TuReto: React.FC = () => (
  <Flat bg={K.lime}>
    <Slam y={500} size={260} color={K.black}>
      tu reto
    </Slam>
    <div style={{ position: "absolute", left: 540, top: 900, translate: "-50% -50%", width: 300, height: 220, background: K.white, border: `10px solid ${K.black}`, borderBottomWidth: 26, borderRadius: 24, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: sans, fontWeight: 700, fontSize: 110, color: K.black }}>
      F12
    </div>
    <Label y={1170} size={60} color={K.black} at={s(1.0)}>
      abre la consola
    </Label>
  </Flat>
);
const RetoCodigo: React.FC = () => {
  const f = useCurrentFrame();
  const icon = f < s(5.6) ? "sun" : f < s(6.2) ? "sunset" : "moon";
  return (
    <Flat bg="#1D1F27">
      <Label x={70} y={250} size={46} color={CM} align="left">
        {"// pégalo en la consola y dale Enter"}
      </Label>
      <CodeBlock
        x={70}
        y={300}
        size={47}
        at={2}
        speed={3}
        lines={[
          { t: "let hora = new Date().getHours();", c: K.sky },
          { t: "" },
          { t: "if (hora < 12) {", c: KW },
          { t: '  alert("¡Buenos días!");', c: STR },
          { t: "} else if (hora < 18) {", c: KW },
          { t: '  alert("¡Buenas tardes!");', c: STR },
          { t: "} else {", c: KW },
          { t: '  alert("¡Buenas noches!");', c: STR },
          { t: "}", c: KW },
        ]}
      />
      <Icon name={icon} x={880} y={1080} size={200} color={K.yellow} at={s(3.4)} />
      <Label x={70} y={1110} size={50} color={K.white} at={s(6.0)} align="left">
        Reto: que diga tu nombre
      </Label>
      <Label x={70} y={1200} size={44} color={K.yellow} at={s(8.0)} align="left">
        Tómale captura
      </Label>
    </Flat>
  );
};

// ---------- 7. Sale ----------
const Reglas: React.FC = () => (
  <Flat bg={K.wine}>
    <Slam y={560} size={150} color={K.white} from="left">
      tu negocio
    </Slam>
    <Slam y={760} size={150} color={K.yellow} at={4} from="right">
      vive de reglas
    </Slam>
  </Flat>
);
const ReglaDescuento: React.FC = () => (
  <Split colors={[K.blue, K.yellow]}>
    {[
      <React.Fragment key="a">
        <Icon name="cart" x={300} y={480} size={300} color={K.white} />
        <Slam x={730} y={430} size={100} color={K.white} at={3}>
          si compra
        </Slam>
        <Slam x={730} y={550} size={100} color={K.white} at={6}>
          al por mayor
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Slam y={260} size={200} color={K.black} at={s(1.0)} from="stretch">
          descuento
        </Slam>
      </React.Fragment>,
    ]}
  </Split>
);
const ReglaAviso: React.FC = () => (
  <Split colors={[K.green, K.red]}>
    {[
      <React.Fragment key="a">
        <Icon name="box" x={300} y={480} size={280} color={K.white} />
        <Slam x={720} y={480} size={110} color={K.white} at={3}>
          si se acaba
        </Slam>
      </React.Fragment>,
      <React.Fragment key="b">
        <Icon name="bell" x={300} y={260} size={220} color={K.white} at={s(0.9)} />
        <Slam x={700} y={260} size={180} color={K.white} at={s(0.9)}>
          aviso
        </Slam>
      </React.Fragment>,
    ]}
  </Split>
);
const ATuMedida: React.FC = () => {
  const f = useCurrentFrame();
  const tape = interpolate(f, [s(1.4), s(2.4)], [0, 1], clamp);
  return (
    <Flat bg={K.black}>
      <div style={{ position: "absolute", left: 540, top: 470, translate: "-50% -50%", display: "flex", alignItems: "center", gap: 30 }}>
        <TanoMark size={180} />
        <div style={{ fontFamily: heavy, fontSize: 150, color: K.white, textTransform: "uppercase" }}>TanoSoft</div>
      </div>
      <Slam y={760} size={110} color={K.white} at={s(0.8)} from="stretch">
        reglas → programa
      </Slam>
      <div style={{ position: "absolute", left: 120, top: 930, width: 840 * tape, height: 80, background: K.yellow, overflow: "hidden" }}>
        {Array.from({ length: 28 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: 20 + i * 30, top: 0, width: 4, height: i % 5 === 0 ? 46 : 26, background: K.black }} />
        ))}
      </div>
      <Slam y={1150} size={150} color={K.yellow} at={s(2.6)}>
        a tu medida
      </Slam>
    </Flat>
  );
};

// ---------- 8. Next video + follow ----------
const ProximoPolilla: React.FC = () => (
  <Flat bg={K.black}>
    <Label y={300} size={60} color={K.sky}>
      en el próximo video
    </Label>
    <Icon name="bug" x={540} y={680} size={420} color={K.yellow} at={s(0.8)} bob />
    <Slam y={1060} size={120} color={K.white} at={s(1.9)} from="stretch">
      una polilla
    </Slam>
    <Slam y={1200} size={66} color={K.white} at={s(2.6)} font="sans">
      dentro de una computadora
    </Slam>
  </Flat>
);
const PorQueBug: React.FC = () => (
  <Flat bg={K.purple}>
    <Slam y={520} size={100} color={K.white}>
      ¿por qué a los errores
    </Slam>
    <Slam y={660} size={100} color={K.white} at={4}>
      les decimos
    </Slam>
    <Slam y={950} size={300} color={K.yellow} at={s(1.3)} font="code">
      bug?
    </Slam>
  </Flat>
);
const FinalSigue: React.FC = () => {
  const f = useCurrentFrame();
  const on = f > s(1.6);
  return (
    <Flat bg={K.wine}>
      <div style={{ position: "absolute", left: 540, top: 440, translate: "-50% -50%", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <TanoMark size={220} />
        <div style={{ fontFamily: heavy, fontSize: 160, color: K.white, textTransform: "uppercase", lineHeight: 1 }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 56, color: K.yellow, whiteSpace: "nowrap" }}>Software a tu medida</div>
      </div>
      <div style={{ position: "absolute", left: 540, top: 960, translate: "-50% -50%", background: on ? K.black : K.white, padding: "26px 80px", fontFamily: heavy, fontSize: 110, color: on ? K.yellow : K.black, textTransform: "uppercase", scale: f > s(1.4) && f < s(1.6) ? "0.92" : "1" }}>
        {on ? "siguiendo" : "seguir"}
      </div>
      <Icon name="hand" x={760} y={1170} size={200} color={K.white} at={s(0.8)} />
    </Flat>
  );
};

export const TanoCondicionales = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-condicionales",
  rate: 1.2,
  listOf: 3,
  giftStep: 5,
  music: "music/playful.wav",
  cycle: ["cut", "flash", "zoom", "cut", "whip", "flash", "cut", "zoom"],
  Num: CounterNumber,
  Badge: FlatBadge,
  steps: [
    { name: "Gancho", shots: [{ C: Diferencia, w: 1.9 }, { C: ObedeceDecide, w: 2.0 }, { C: UnaPalabra, w: 0.9 }, { C: SiGigante, w: 1.2 }, { C: TresEjemplos, w: 3.9 }] },
    { name: "1 Si", n: 1, shots: [{ C: SiEntonces, w: 3.1 }, { C: LluviaSombrilla, w: 1.9 }, { C: CodeIf, w: 2.2 }, { C: CodeParts, w: 3.0 }] },
    { name: "2 Netflix", n: 2, shots: [{ C: CasiNadie, w: 2.3 }, { C: SiguesViendo, w: 3.4 }, { C: TresCapitulos, w: 3.2 }, { C: NoGastaDatos, w: 2.5 }] },
    { name: "Seguir", shots: [{ C: SigueBoton, w: 2.9 }, { C: VideoAVideo, w: 2.1 }] },
    { name: "3 Si no", n: 3, shots: [{ C: SiNoElse, w: 3.0 }, { C: PasasteRecuperar, w: 3.7 }, { C: Encadenar, w: 1.5 }, { C: Escalera, w: 2.1 }] },
    { name: "Regalo", hold: 100, shots: [{ C: TuReto, w: 2.2 }, { C: RetoCodigo, w: 11.8 }] },
    { name: "Venta", shots: [{ C: Reglas, w: 2.0 }, { C: ReglaDescuento, w: 2.3 }, { C: ReglaAviso, w: 2.0 }, { C: ATuMedida, w: 3.8 }] },
    { name: "Próximo video", shots: [{ C: ProximoPolilla, w: 4.0 }, { C: PorQueBug, w: 3.0 }, { C: FinalSigue, w: 4.9 }] },
  ],
});

// ---------- Thumbnail (also frame 0) ----------
export const MiniCondicionales: React.FC = () => (
  <AbsoluteFill style={{ background: K.yellow }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: heavy, textTransform: "uppercase", lineHeight: 0.98 }}>
      <div style={{ fontSize: 250, color: K.black }}>si esto</div>
      <div style={{ fontSize: 190, color: K.wine }}>entonces</div>
      <div style={{ fontSize: 210, color: K.black }}>aquello</div>
    </div>
    <div style={{ position: "absolute", left: 90, right: 90, top: 1020, background: K.black, padding: "36px 44px", fontFamily: code, fontWeight: 800, fontSize: 62, lineHeight: 1.4, whiteSpace: "pre" }}>
      <div style={{ color: KW }}>
        if <span style={{ color: K.white }}>(llueve) {"{"}</span>
      </div>
      <div style={{ color: STR }}>{"  sombrilla();"}</div>
      <div style={{ color: K.white }}>{"}"}</div>
    </div>
    <svg width={190} height={190} viewBox="0 0 128 128" style={{ position: "absolute", left: 790, top: 1060 }}>
      <g fill="none" stroke={K.yellow} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 62 A52 52 0 0 1 116 62 Z" />
        <path d="M64 62 V104 A10 10 0 0 1 44 104" />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1600, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
      <TanoMark size={96} />
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <div style={{ fontFamily: heavy, fontSize: 64, color: K.black, textTransform: "uppercase" }}>TanoSoft</div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 36, color: K.wine }}>Software a tu medida</div>
      </div>
    </div>
  </AbsoluteFill>
);
