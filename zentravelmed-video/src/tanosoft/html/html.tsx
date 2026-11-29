// TanoSoft · "HTML, CSS y JavaScript", explained with a house:
// HTML = the structure (bricks, doors, windows), CSS = paint and decoration, JavaScript = electricity.
// 3D toy builders + 2D web pages, ~45 hard-cut shots, 80 s (the user wants videos of 1 minute or more).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sans } from "../../fonts";
import { makeMarathonVideo, Shot } from "../../marathon/MarathonTemplate";
import voice from "../../voiceover-tanosoft-html.json";
import { Finger, Label, Phone } from "../frontback/telefono";
import { clamp, pop, T, TANO_BRAND, TanoOutro } from "../gitgithub";
import { Bulb, Confetti, lerp3, orbit, ramp, Sparks, Stage, Toy } from "../led/kit3d";
import { BigBrick, Blueprint, Bolt, BUILDER, Casa, Desk, ELECTRICIAN, KID, Lot, PaintCan, PAINTER, PALETTES, Pliers, Pole, RainCloud, Roller, Trowel } from "./casa";
import { Browser, Cart, CodeCard, FormScreen, LikeScreen, Look, MenuScreen, PLAIN, THEMES, WebPage } from "./web";

const CSS_C = T.rose;
const JS_C = "#F3CF6A";
const HOUSE_LOOK: [number, number, number] = [0, 1.25, 0];

// ---------- 1. Hook ----------
// The whole house builds itself in two seconds: bricks, paint, lights.
const HouseFast: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={orbit(-0.55 + f * 0.012, 8.6, 2.7)} look={HOUSE_LOOK}>
      <Lot grass={ramp(f, 20, 40)} />
      <Casa built={ramp(f, 0, 20)} door={ramp(f, 16, 26)} paint={ramp(f, 22, 38)} decor={ramp(f, 30, 40)} lights={ramp(f, 38, 48)} />
    </Stage>
  );
};

// "Primero mira este video": a kid at the computer points at you.
const DeskPoint: React.FC = () => (
  <Stage cam={[0.2, 1.7, 4.4]} look={[0.1, 1.0, 0]}>
    <Desk position={[-0.45, 0, -0.3]} />
    <Toy position={[0.75, 0, 0.35]} rotY={-0.2} {...KID} anim="point" />
  </Stage>
);

// The three pieces appear side by side.
const ThreePieces: React.FC = () => {
  const f = useCurrentFrame();
  const s = (at: number) => pop(f, at, 12);
  return (
    <Stage cam={[0, 1.6, 7.0]} look={[0, 0.75, 0]}>
      <BigBrick position={[-1.15, 0.45, 0]} rotation={[0.2, f * 0.02, 0]} scale={0.9 * s(4)} />
      <PaintCan position={[0, 0.05, 0]} rotation={[0.15, f * 0.02, 0]} scale={1.1 * s(14)} />
      <Bolt position={[1.15, 0.85, 0]} rotation={[0, Math.sin(f / 10) * 0.4, 0]} scale={0.9 * s(24)} on={0.7} />
    </Stage>
  );
};

const BrickHero: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={[0, 1.3, 3.6]} look={[0, 0.95, 0]}>
        <BigBrick position={[0, 0.95, 0]} rotation={[0.35, 0.5 + f * 0.05, 0]} scale={1.1} />
        {[-0.9, 0.8, -0.5, 1.0].map((x, i) => (
          <BigBrick key={i} position={[x, 2.6 - ((f * 0.09 + i * 0.7) % 2.6), -1.2]} rotation={[f * 0.05, i, 0]} scale={0.35} />
        ))}
      </Stage>
      <Label text="HTML" at={1} size={150} />
    </AbsoluteFill>
  );
};

const CanHero: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={[0, 1.6, 3.8]} look={[0, 0.7, 0]}>
        <PaintCan position={[0, 0, 0]} rotation={[0, f * 0.04, 0]} scale={1.25} drip={ramp(f, 0, 20)} />
        {[
          [-0.9, 0.6, CSS_C],
          [0.95, 0.4, "#A9CBE0"],
          [-0.4, 1.1, "#F3CF6A"],
        ].map(([x, z, c], i) => (
          <mesh key={i} rotation-x={-Math.PI / 2} position={[x as number, 0.01, z as number]} scale={ramp(f, 4 + i * 5, 14 + i * 5)}>
            <circleGeometry args={[0.35, 24]} />
            <meshStandardMaterial color={c as string} roughness={0.3} />
          </mesh>
        ))}
      </Stage>
      <Label text="CSS" at={1} size={150} color={CSS_C} />
    </AbsoluteFill>
  );
};

const BoltHero: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={[0, 1.4, 3.8]} look={[0, 1.15, 0]} ambient={0.7}>
        <Bolt position={[-0.55, 1.2, 0]} rotation={[0, Math.sin(f / 6) * 0.3, 0.15]} scale={1.1} on={1} />
        <Bulb position={[0.75, 1.9, 0]} on={ramp(f, 4, 8)} />
        <Sparks origin={[-0.55, 1.2, 0.2]} loop={12} count={14} color={JS_C} seed="jsb" speed={0.06} />
      </Stage>
      <Label text="JavaScript" at={1} size={130} color={JS_C} />
    </AbsoluteFill>
  );
};

// ---------- 2. Think of a house ----------
const EmptyLot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={lerp3([0, 2.0, 6.6], [0, 1.8, 5.6], ramp(f, 0, 40))} look={[0, 1.0, 0]}>
      <Lot grass={0} />
      <group position={[0.1, 0, 0.6]}>
        <Toy {...BUILDER} anim="serve" />
        <group position={[0, 1.05, 0.5]}>
          <Blueprint rotation={[-0.25, 0, 0]} scale={0.9} unroll={ramp(f, 4, 16)} />
        </group>
      </group>
    </Stage>
  );
};

// The plan on the ground; the three trades walk on.
const ThreeTrades: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 40], [2.0, 0.7], clamp);
  return (
    <Stage cam={[0, 6.2, 6.8]} look={[0, 0, 0.3]}>
      <Lot grass={0} />
      <Blueprint position={[0, 0.02, -0.4]} rotation={[-Math.PI / 2, 0, 0]} scale={3.2} />
      <Toy position={[-0.9, 0, z]} rotY={Math.PI} {...BUILDER} anim="walk" tool={<Trowel />} />
      <Toy position={[0, 0, z + 0.3]} rotY={Math.PI} {...PAINTER} anim="walk" phase={4} tool={<Roller />} />
      <Toy position={[0.9, 0, z]} rotY={Math.PI} {...ELECTRICIAN} anim="walk" phase={8} tool={<Pliers />} />
    </Stage>
  );
};

// ---------- 3. HTML = structure ----------
const BuildWalls: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={lerp3([0.8, 2.9, 10.5], [0.4, 2.6, 9.6], ramp(f, 0, 90))} look={[0, 1.1, 0]}>
        <Lot grass={0} />
        <Casa built={interpolate(f, [0, 90], [0.12, 0.8], clamp)} door={0} />
        <Toy position={[1.2, 0, 2.1]} rotY={Math.PI + 0.4} {...BUILDER} anim="work" tool={<Trowel />} />
        <Toy position={[-1.3, 0, 2.0]} rotY={Math.PI - 0.4} {...BUILDER} shirt="#3E7C6B" anim="work" phase={7} tool={<Trowel />} />
      </Stage>
      <Label text="HTML" at={2} />
    </AbsoluteFill>
  );
};

const WallsClose: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={[-0.4, 1.6, 5.6]} look={[-0.5, 1.1, 1.1]}>
      <Lot grass={0} />
      <Casa built={interpolate(f, [0, 30], [0.72, 0.98], clamp)} door={0} />
      <Toy position={[-1.2, 0, 1.5]} rotY={Math.PI + 0.3} {...BUILDER} anim="work" tool={<Trowel />} scale={0.75} />
    </Stage>
  );
};

const DoorsWindows: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={orbit(0.25 - f * 0.006, 8.6, 2.1)} look={[0, 1.15, 0]}>
      <Lot grass={0} />
      <Casa built={1} door={interpolate(f, [0, 44], [0, 1], clamp)} />
      <Toy position={[1.3, 0, 2.0]} rotY={Math.PI + 0.5} {...BUILDER} anim="shrug" scale={0.85} />
    </Stage>
  );
};

const HTML_LINES = ["<h1>Pastelería Dulce</h1>", '<img src="ponque.jpg">', "<p>Ponqués hechos en casa</p>", "<button>Comprar</button>"];

const CodeHTML: React.FC = () => (
  <AbsoluteFill>
    <CodeCard top={520} w={980} lines={HTML_LINES} start={2} speed={2.4} size={36} file="index.html" />
    <Label text="HTML" at={1} />
  </AbsoluteFill>
);

const PlainBuild: React.FC = () => (
  <Browser top={360} w={900} h={980}>
    <WebPage width={900} look={PLAIN} show={[2, 26, 36, 47]} />
  </Browser>
);

// ---------- 4. HTML alone = unfinished house ----------
const PlainWorks: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Browser top={360} w={900} h={980} tilt={-5}>
        <WebPage width={900} look={PLAIN} pressAt={46} />
      </Browser>
      <Finger x={215} y={880} at={46} />
      <div
        style={{
          position: "absolute",
          left: 560,
          top: 930,
          width: 120,
          height: 120,
          borderRadius: 60,
          background: T.green,
          color: "#FFFFFF",
          fontSize: 80,
          fontFamily: sans,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: pop(f, 54),
          scale: String(0.4 + 0.6 * pop(f, 54)),
          boxShadow: "0 14px 30px rgba(0,0,0,0.35)",
        }}
      >
        ✓
      </div>
    </AbsoluteFill>
  );
};

const GrayHouse: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={lerp3([0, 2.2, 9.6], [0, 1.9, 7.6], ramp(f, 0, 60))} look={HOUSE_LOOK} ambient={0.8}>
        <Lot grass={0} />
        <Casa built={1} door={1} />
      </Stage>
      <Label text="Obra negra" at={4} size={110} color="#C9C2BC" />
    </AbsoluteFill>
  );
};

const SadGray: React.FC = () => (
  <Stage cam={[0.5, 2.0, 8.8]} look={[0, 1.5, 0]} ambient={0.7}>
    <Lot grass={0} />
    <Casa built={1} door={1} />
    <RainCloud position={[0, 3.9, 0.6]} />
    <Toy position={[0.6, 0, 2.5]} rotY={-0.2} {...KID} mood="sad" anim="shrug" />
  </Stage>
);

// ---------- 5. CSS = paint and decoration ----------
const PainterRoll: React.FC = () => {
  const f = useCurrentFrame();
  const paint = interpolate(f, [4, 100], [0, 0.85], clamp);
  const front = Math.min(1.3, paint * 1.25 * 3 - 1.5);
  return (
    <AbsoluteFill>
      <Stage cam={[0.4, 2.0, 9.0]} look={[0, 1.2, 0]}>
        <Lot grass={ramp(f, 30, 90)} />
        <Casa built={1} door={1} paint={paint} />
        <Toy position={[front, 0, 1.75]} rotY={Math.PI} {...PAINTER} anim="work" tool={<Roller />} />
        <PaintCan position={[-1.6, 0, 1.9]} scale={0.6} />
      </Stage>
      <Label text="CSS" at={2} color={CSS_C} />
    </AbsoluteFill>
  );
};

const Decor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={orbit(-0.3 + f * 0.008, 8.4, 2.1)} look={[0, 1.2, 0]}>
      <Lot grass={1} />
      <Casa built={1} door={1} paint={1} decor={interpolate(f, [0, 34], [0, 1], clamp)} />
      <Toy position={[1.2, 0, 2.1]} rotY={-0.3} {...PAINTER} anim="wave" tool={<Roller />} />
    </Stage>
  );
};

// The same page, one CSS property at a time.
const Styling: React.FC<{ look: (f: number) => Look; tilt?: number }> = ({ look, tilt = 0 }) => {
  const f = useCurrentFrame();
  return (
    <Browser top={360} w={900} h={980} tilt={tilt}>
      <WebPage width={900} look={look(f)} />
    </Browser>
  );
};
const StyleColor: React.FC = () => <Styling tilt={-5} look={(f) => ({ ...PLAIN, color: ramp(f, 2, 16) })} />;
const StyleFont: React.FC = () => <Styling tilt={5} look={(f) => ({ ...PLAIN, color: 1, font: ramp(f, 2, 12) })} />;
const StyleSize: React.FC = () => <Styling tilt={-3} look={(f) => ({ ...PLAIN, color: 1, font: 1, size: ramp(f, 2, 12) })} />;
const StyleLayout: React.FC = () => <Styling look={(f) => ({ color: 1, font: 1, size: 1, layout: ramp(f, 4, 18) })} />;

// Same HTML, three different looks.
const SameHTML: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <CodeCard top={300} w={940} lines={HTML_LINES} start={-999} size={30} file="index.html" />
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", inset: 0, opacity: pop(f, 20 + i * 12), translate: `0px ${(1 - pop(f, 20 + i * 12)) * 80}px` }}>
          <Phone x={250 + i * 290} top={690} scale={0.5} tilt={(i - 1) * 8} front={<WebPage width={438} theme={THEMES[i]} />} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

// The house changes colour: same walls, new paint.
const HouseColors: React.FC = () => {
  const f = useCurrentFrame();
  const k = Math.floor(f / 18) % PALETTES.length;
  const local = (f % 18) / 18;
  return (
    <Stage cam={orbit(0.35 - f * 0.008, 8.8, 2.4)} look={HOUSE_LOOK}>
      <Lot grass={1} />
      <Casa built={1} door={1} paint={Math.min(1, 0.2 + local * 2)} palette={PALETTES[k]} decor={1} />
      <Toy position={[-1.3, 0, 2.2]} rotY={0.4} {...PAINTER} scale={0.85} anim="jump" tool={<Roller color={PALETTES[k].wall} />} />
    </Stage>
  );
};

// ---------- 6. Phone and computer ----------
const Responsive: React.FC = () => {
  const f = useCurrentFrame();
  const w = interpolate(f, [6, 30], [960, 480], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const h = interpolate(f, [6, 30], [640, 980], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <Browser top={360} w={w} h={h} url="pasteleriadulce.com">
      <WebPage width={w} wide={w > 720} />
    </Browser>
  );
};

const Laptop: React.FC = () => (
  <Browser top={520} w={1000} h={640} tilt={-6}>
    <WebPage width={1000} wide />
  </Browser>
);

// ---------- 7. JavaScript = electricity ----------
const Electrician: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={[2.6, 2.6, 8.6]} look={[0.9, 1.5, 0.4]} ambient={0.6}>
        <Lot grass={1} />
        <Casa built={1} door={1} paint={1} decor={1} lights={f > 60 ? ramp(f, 60, 70) : 0} />
        <Pole position={[2.3, 0, 1.7]} cableTo={[1.5, 1.95, 0.6]} spark={1} />
        <Toy position={[2.15, 0, 1.95]} rotY={-0.9} {...ELECTRICIAN} anim="work" tool={<Pliers />} scale={0.85} />
        <Sparks origin={[1.5, 1.95, 0.7]} loop={14} count={12} color={JS_C} seed="el" />
      </Stage>
      <Label text="JavaScript" at={2} color={JS_C} />
    </AbsoluteFill>
  );
};

const LightsOn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={[0, 2.2, 9.0]} look={HOUSE_LOOK} ambient={0.45}>
      <Lot grass={1} />
      <Casa built={1} door={1} paint={1} decor={1} lights={ramp(f, 4, 16)} />
      <Toy position={[1.0, 0, 2.4]} {...KID} anim={f > 10 ? "jump" : "idle"} scale={0.85} />
    </Stage>
  );
};

const MenuPhone: React.FC = () => (
  <AbsoluteFill>
    <Phone top={410} tilt={-6} front={<MenuScreen at={10} />} />
    <Finger x={690} y={470} at={10} />
  </AbsoluteFill>
);

const LikePhone: React.FC = () => (
  <AbsoluteFill>
    <Phone top={410} tilt={6} front={<LikeScreen at={14} />} />
    <Finger x={380} y={1070} at={14} />
  </AbsoluteFill>
);

const FormPhone: React.FC = () => (
  <AbsoluteFill>
    <Phone top={410} tilt={-4} front={<FormScreen at={26} />} />
    <Finger x={540} y={1130} at={26} />
  </AbsoluteFill>
);

const HouseParty: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={orbit(-0.4 + f * 0.01, 9.6, 2.6)} look={HOUSE_LOOK} ambient={0.45}>
      <Lot grass={1} />
      <Casa built={1} door={1} paint={1} decor={1} lights={Math.floor(f / 6) % 2 ? 1 : 0.6} bell={1} />
      <Toy position={[-0.9, 0, 2.6]} {...BUILDER} anim="jump" scale={0.85} />
      <Toy position={[0, 0, 2.8]} {...PAINTER} anim="jump" phase={4} scale={0.85} />
      <Toy position={[0.9, 0, 2.6]} {...ELECTRICIAN} anim="jump" phase={8} scale={0.85} />
    </Stage>
  );
};

// ---------- 8. One button, three languages ----------
const Doorbell: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={[2.0, 1.7, 6.4]} look={[0.4, 1.1, 1.1]}>
      <Lot grass={1} />
      <Casa built={1} door={1} paint={1} decor={1} lights={0.4} bell={f > 30 ? 1 : 0} />
      <Toy position={[1.05, 0, 1.5]} rotY={-2.6} scale={0.7} {...KID} anim={f > 18 ? "point" : "idle"} />
    </Stage>
  );
};

const CodeBtnHTML: React.FC = () => (
  <AbsoluteFill>
    <CodeCard top={760} w={980} lines={["<button>Comprar</button>"]} start={2} speed={1.2} size={46} file="index.html" />
    <Label text="HTML" at={1} />
  </AbsoluteFill>
);

const ButtonPage: React.FC<{ color: number; round: number; pressAt?: number }> = ({ color, round, pressAt }) => {
  const f = useCurrentFrame();
  const press = pressAt === undefined ? 0 : interpolate(f, [pressAt, pressAt + 3, pressAt + 9], [0, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "#FFFFFF" }}>
      <div
        style={{
          fontFamily: color > 0.5 ? sans : "Arial, sans-serif",
          fontWeight: color > 0.5 ? 700 : 400,
          fontSize: interpolate(color, [0, 1], [58, 76]),
          padding: `${interpolate(color, [0, 1], [14, 34])}px ${interpolate(color, [0, 1], [30, 90])}px`,
          background: `color-mix(in srgb, ${T.wine} ${color * 100}%, #EFEFEF)`,
          color: color > 0.5 ? "#FFFFFF" : "#000000",
          border: `3px solid color-mix(in srgb, ${T.wine} ${color * 100}%, #767676)`,
          borderRadius: interpolate(round, [0, 1], [5, 999]),
          boxShadow: color > 0.5 ? "0 18px 36px rgba(123,30,51,0.4)" : undefined,
          scale: String(1 - press * 0.08),
        }}
      >
        Comprar
      </div>
    </div>
  );
};

const PlainBtn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Browser top={520} w={900} h={640}>
      <div style={{ position: "absolute", inset: 0, opacity: pop(f, 2), scale: String(0.6 + 0.4 * pop(f, 2)) }}>
        <ButtonPage color={0} round={0} />
      </div>
    </Browser>
  );
};

const CodeBtnCSS: React.FC = () => (
  <AbsoluteFill>
    <CodeCard top={620} w={980} lines={["button {", "  background: #7B1E33;", "  color: white;", "  border-radius: 50px;", "}"]} start={2} speed={3.2} size={44} file="estilos.css" />
    <Label text="CSS" at={1} color={CSS_C} />
  </AbsoluteFill>
);

const StyledBtn: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Browser top={520} w={900} h={640} tilt={-4}>
      <ButtonPage color={ramp(f, 16, 28)} round={ramp(f, 34, 46)} />
    </Browser>
  );
};

const CodeBtnJS: React.FC = () => (
  <AbsoluteFill>
    <CodeCard top={680} w={980} lines={["boton.onclick = () => {", "  agregarAlCarrito();", "};"]} start={1} speed={4} size={44} file="app.js" />
    <Label text="JavaScript" at={1} color={JS_C} />
  </AbsoluteFill>
);

const TapBtn: React.FC = () => (
  <AbsoluteFill>
    <Browser top={520} w={900} h={640}>
      <ButtonPage color={1} round={1} pressAt={12} />
    </Browser>
    <Cart x={820} top={440} at={16} />
    <Finger x={560} y={850} at={12} />
  </AbsoluteFill>
);

// ---------- 9. Learn them in order ----------
const Student: React.FC = () => {
  const f = useCurrentFrame();
  const s = (at: number) => pop(f, at, 12);
  return (
    <Stage cam={[0.2, 1.9, 5.6]} look={[0, 1.4, 0]}>
      <Desk position={[0, 0, -0.4]} screen={T.beige} />
      <Toy position={[0, 0, 0.35]} rotY={Math.PI} {...KID} anim="work" />
      <BigBrick position={[-1.0, 2.55, -0.4]} rotation={[0.3, f * 0.04, 0]} scale={0.45 * s(36)} />
      <PaintCan position={[0, 2.25, -0.4]} rotation={[0.3, f * 0.04, 0]} scale={0.55 * s(50)} />
      <Bolt position={[1.0, 2.55, -0.4]} rotation={[0, f * 0.04, 0]} scale={0.5 * s(64)} />
    </Stage>
  );
};

const Order: React.FC<{ stage: 0 | 1 | 2 }> = ({ stage }) => {
  const f = useCurrentFrame();
  const t = ramp(f, 2, 28);
  const labels = [
    { text: "Estructura", color: T.beige },
    { text: "Estilo", color: CSS_C },
    { text: "Movimiento", color: JS_C },
  ];
  return (
    <AbsoluteFill>
      <Stage cam={orbit([-0.35, 0, 0.35][stage] + f * 0.006, 9.0, 2.5)} look={HOUSE_LOOK} ambient={stage === 2 ? 0.5 : 1}>
        <Lot grass={stage === 0 ? 0 : 1} />
        <Casa built={stage === 0 ? t : 1} door={stage === 0 ? ramp(f, 20, 32) : 1} paint={stage === 0 ? 0 : stage === 1 ? t : 1} decor={stage === 2 ? 1 : 0} lights={stage === 2 ? t : 0} bell={stage === 2 && f > 20 ? 1 : 0} />
      </Stage>
      <Label text={labels[stage].text} at={1} color={labels[stage].color} size={120} />
    </AbsoluteFill>
  );
};
const Order1: React.FC = () => <Order stage={0} />;
const Order2: React.FC = () => <Order stage={1} />;
const Order3: React.FC = () => <Order stage={2} />;

// ---------- 10. Close ----------
const Finale: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={orbit(0.4 - f * 0.008, 10.0, 2.7)} look={HOUSE_LOOK} ambient={0.5}>
      <Lot grass={1} />
      <Casa built={1} door={1} paint={1} decor={1} lights={1} />
      <Toy position={[-1.2, 0, 2.6]} {...BUILDER} anim="jump" scale={0.85} />
      <Toy position={[-0.4, 0, 2.9]} {...PAINTER} anim="jump" phase={3} scale={0.85} />
      <Toy position={[0.4, 0, 2.9]} {...ELECTRICIAN} anim="jump" phase={6} scale={0.85} />
      <Toy position={[1.2, 0, 2.6]} {...KID} anim="jump" phase={9} scale={0.85} />
      <Confetti />
    </Stage>
  );
};

const HtmlOutro: React.FC = () => <TanoOutro tags={["HTML", "CSS", "JavaScript"]} />;

const scene = (C: React.FC, weight = 1): Shot => ({ kind: "scene", C, weight });

// Weights ≈ frames per shot, matched to the words of the voice.
export const TanoHtmlCssJs = makeMarathonVideo({
  voice,
  voiceFolder: "tanosoft-html",
  label: "HTML, CSS y JavaScript",
  rate: 1.2,
  brand: TANO_BRAND,
  steps: [
    { name: "Gancho", shots: [scene(HouseFast, 52), scene(DeskPoint, 42), scene(ThreePieces, 69), scene(BrickHero, 30), scene(CanHero, 36), scene(BoltHero, 25)] },
    { name: "Casa", shots: [scene(EmptyLot, 40), scene(ThreeTrades, 46)] },
    { name: "HTML", shots: [scene(BuildWalls, 92), scene(WallsClose, 30), scene(DoorsWindows, 54), scene(CodeHTML, 81), scene(PlainBuild, 63)] },
    { name: "Obra negra", shots: [scene(PlainWorks, 101), scene(GrayHouse, 60), scene(SadGray, 59)] },
    {
      name: "CSS",
      shots: [scene(PainterRoll, 101), scene(Decor, 48), scene(StyleColor, 30), scene(StyleFont, 27), scene(StyleSize, 21), scene(StyleLayout, 42), scene(SameHTML, 90), scene(HouseColors, 73)],
    },
    { name: "Celular", shots: [scene(Responsive, 66), scene(Laptop, 30)] },
    { name: "JavaScript", shots: [scene(Electrician, 74), scene(LightsOn, 42), scene(MenuPhone, 36), scene(LikePhone, 39), scene(FormPhone, 42), scene(HouseParty, 53)] },
    { name: "Botón", shots: [scene(Doorbell, 53), scene(CodeBtnHTML, 57), scene(PlainBtn, 30), scene(CodeBtnCSS, 42), scene(StyledBtn, 60), scene(CodeBtnJS, 27), scene(TapBtn, 49)] },
    { name: "Orden", shots: [scene(Student, 92), scene(Order1, 36), scene(Order2, 39), scene(Order3, 53)] },
    { name: "Cierre", shots: [scene(Finale, 62), scene(HtmlOutro, 150)] },
  ],
});
