// TanoSoft · "5 cosas que tienes que saber de las APIs" — first video in the new series style:
// every example in its own environment, varied transitions, numbered list, a gift at the end
// and a hook to the next video (databases).
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { sans, serif } from "../../fonts";
import voice from "../../voiceover-tanosoft-apis.json";
import { Finger, Phone } from "../frontback/telefono";
import { CafeTable, CHEF, CUSTOMERS, KitchenWall, Plate, Seated, Ticket, Tray, Waiter } from "../frontback/restaurante";
import { clamp, mono, pop, T, TanoMark } from "../gitgithub";
import { Desk, KID } from "../html/casa";
import { CodeCard } from "../html/web";
import { Confetti, lerp3, orbit, ramp, Sparks, Toy, V3 } from "../led/kit3d";
import { AlarmLight, Archive, ClubFront, Envelope, GiftBox, House2, Key3D, Mailbox, Sky, Tag, VaultDoor, World } from "./escenarios";
import { makeSerieVideo } from "./SerieTemplate";

const INK = "#1B1220";
const outline = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });

// ---------- 1. Hook ----------
const ICONS = ["📱", "🌦️", "🛒", "🎵", "💬", "🗺️", "🍔", "🎮"];
const FiveThings: React.FC = () => {
  const f = useCurrentFrame();
  const slam = interpolate(f, [2, 8], [3, 1], clamp);
  return (
    <AbsoluteFill>
      <Sky env="azul" />
      {ICONS.map((ic, i) => {
        const a = (i / ICONS.length) * Math.PI * 2 + f * 0.012;
        return (
          <div key={ic} style={{ position: "absolute", left: 540 + Math.cos(a) * 400 - 55, top: 900 + Math.sin(a) * 560 - 55, fontSize: 110, opacity: pop(f, 4 + i * 2), rotate: `${Math.sin(f / 10 + i) * 10}deg` }}>
            {ic}
          </div>
        );
      })}
      <div style={{ position: "absolute", top: 430, left: 0, right: 0, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 470, lineHeight: 1, color: T.wine, ...outline(16), scale: String(slam), opacity: f >= 2 ? 1 : 0 }}>5</div>
      <div style={{ position: "absolute", top: 935, left: 20, right: 20, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 56, color: "#FFFFFF", ...outline(10), opacity: pop(f, 14) }}>cosas que tienes que saber de las</div>
      <div style={{ position: "absolute", top: 1010, left: 0, right: 0, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 230, color: "#F3CF6A", ...outline(14), opacity: pop(f, 22), scale: String(0.6 + 0.4 * pop(f, 22)) }}>APIs</div>
    </AbsoluteFill>
  );
};

export const MindBlown: React.FC<{ env?: "rosa" | "lila" | "arena" | "azul" }> = ({ env = "rosa" }) => {
  const f = useCurrentFrame();
  return (
    <World env={env} cam={lerp3([0, 1.5, 4.6], [0, 1.45, 3.6], ramp(f, 0, 60))} look={[0, 1.2, 0]}>
      <Toy {...KID} mood="shock" anim={f > 10 ? "shake" : "idle"} />
      <Sparks origin={[0, 1.75, 0]} start={10} count={40} color="#F3CF6A" seed="mb" speed={0.12} />
      <Sparks origin={[0, 1.75, 0]} start={14} count={30} color="#FFFFFF" seed="mb2" speed={0.09} />
      {f > 10 ? <Confetti count={30} area={2} top={3} /> : null}
    </World>
  );
};
const MindBlownLila: React.FC = () => <MindBlown env="lila" />;

const GiftTease: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="menta" cam={orbit(-0.4 + f * 0.01, 4.6, 2.0)} look={[0, 0.8, 0]}>
        <GiftBox wiggle scale={1.1} />
        <Sparks origin={[0, 1.4, 0]} loop={16} count={12} color="#F3CF6A" seed="gt" speed={0.04} />
      </World>
      <Tag x={540} y={560} text="Al final del video" at={8} bg={T.wine} color="#FFFFFF" size={52} />
    </AbsoluteFill>
  );
};

// ---------- 2. An API is a waiter ----------
const AppOrder: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="restaurante" cam={[0.3, 2.0, 5.4]} look={[0, 1.0, 0]}>
        <mesh position={[0, 1.5, -1.6]}>
          <boxGeometry args={[8, 3, 0.1]} />
          <meshStandardMaterial color="#BFD9EA" roughness={0.9} />
        </mesh>
        <CafeTable position={[0.4, 0, 0]} r={0.5} cloth="#FFFFFF">
          <mesh position={[0.05, 0.02, 0.15]} rotation={[-Math.PI / 2, 0, 0.3]}>
            <boxGeometry args={[0.18, 0.34, 0.02]} />
            <meshStandardMaterial color="#1B1B1F" emissive="#8EC3E8" emissiveIntensity={0.6} />
          </mesh>
        </CafeTable>
        <Seated position={[0.4, 0, -0.62]} who={CUSTOMERS[1]} anim={f > 12 ? "point" : "idle"} chair="#B07A4A" />
        <Waiter position={[-0.8, 0, 0.35]} rotY={0.85} anim="serve" holding={<Ticket rotation={[-0.5, 0, 0]} />} />
      </World>
      <Tag x={700} y={690} text="Tu app" at={10} />
      <Tag x={320} y={600} text="API" at={22} bg={T.wine} color="#FFFFFF" />
    </AbsoluteFill>
  );
};

const KitchenDoor: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 50], [1.6, -0.7], clamp);
  return (
    <AbsoluteFill>
      <World env="restaurante" cam={[1.9, 2.0, 4.8]} look={[-0.1, 1.1, -0.6]}>
        <KitchenWall position={[0, 0, -1.0]} w={8} h={3} doorX={0} open={ramp(f, 28, 42)} glow={0.5 + ramp(f, 28, 42) * 0.5} />
        <Waiter position={[0, 0, z]} rotY={Math.PI} holding={<Ticket rotation={[-0.2, Math.PI, 0]} scale={1.3} />} />
        <Toy position={[0, 0, -2.2]} {...CHEF} anim="wave" />
      </World>
      <Tag x={470} y={430} text="Servidor" at={4} bg="#1B1220" color="#FFFFFF" />
    </AbsoluteFill>
  );
};

const WaiterBack: React.FC = () => {
  const f = useCurrentFrame();
  const p = ramp(f, 0, 40);
  return (
    <AbsoluteFill>
      <World env="restaurante" cam={[0.3, 2.0, 5.4]} look={[0, 1.0, 0]}>
        <mesh position={[0, 1.5, -1.6]}>
          <boxGeometry args={[8, 3, 0.1]} />
          <meshStandardMaterial color="#BFD9EA" roughness={0.9} />
        </mesh>
        <CafeTable position={[0.4, 0, 0]} r={0.5} cloth="#FFFFFF">
          {f > 44 ? <Plate position={[0, 0, 0.1]} cloche={ramp(f, 46, 58)} scale={1.2} /> : null}
        </CafeTable>
        <Seated position={[0.4, 0, -0.62]} who={CUSTOMERS[1]} anim={f > 50 ? "jump" : "idle"} chair="#B07A4A" />
        <Waiter position={lerp3([-1.3, 0, -1.0], [-0.75, 0, 0.35], p)} rotY={interpolate(p, [0, 1], [0.3, 0.85])} anim={p < 1 ? "carry" : "serve"} holding={f <= 44 ? <Tray><Plate cloche={0} scale={0.9} /></Tray> : undefined} />
      </World>
      <Tag x={560} y={720} text="La respuesta" at={46} bg="#22C55E" color="#FFFFFF" />
    </AbsoluteFill>
  );
};

// ---------- 3. Every request goes to an address ----------
const MailStreet: React.FC = () => {
  const f = useCurrentFrame();
  const drop = ramp(f, 40, 56);
  const env: V3 = lerp3([0.25, 1.15, 0.85], [0.62, 1.33, 0.3], drop);
  return (
    <World env="calle" cam={[0.6, 1.8, 6.0]} look={[0.2, 1.2, 0]}>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, -0.6]}>
        <planeGeometry args={[12, 2.6]} />
        <meshStandardMaterial color="#D9CBB3" roughness={1} />
      </mesh>
      <House2 position={[-2.3, 0, -2.6]} color={T.beige} seed="a" />
      <House2 position={[-0.5, 0, -2.9]} w={1.7} h={2.9} color="#9EC5E8" roof="#2E3440" seed="b" />
      <House2 position={[1.3, 0, -2.6]} color="#F3CF6A" seed="c" />
      <House2 position={[3.0, 0, -2.8]} h={2.6} color={T.rose} roof={T.wine} seed="d" />
      <Mailbox position={[0.75, 0, 0]} />
      <Toy position={[-0.3, 0, 0.45]} rotY={0.9} {...KID} anim={f < 40 ? "serve" : "wave"} />
      {drop < 1 ? <Envelope position={env} rotation={[0, 0.9 - drop * 0.9, 0]} scale={1 - drop * 0.4} /> : null}
    </World>
  );
};

const EnvelopeCard: React.FC = () => {
  const f = useCurrentFrame();
  const type = (s: string, at: number) => s.slice(0, Math.max(0, Math.floor((f - at) * 1.1)));
  const fly = ramp(f, 82, 98);
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      {fly > 0
        ? Array.from({ length: 10 }, (_, i) => (
            <div key={i} style={{ position: "absolute", left: -200 + ((i * 137 + f * 60) % 1400), top: 500 + i * 70, width: 260, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.8)", opacity: fly }} />
          ))
        : null}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 560,
          width: 860,
          height: 560,
          background: "#FFFFFF",
          borderRadius: 18,
          boxShadow: "0 40px 80px rgba(0,0,0,0.3)",
          rotate: `${-3 + fly * 25}deg`,
          translate: `${fly * 1200}px ${-fly * 700}px`,
          scale: String(0.8 + 0.2 * pop(f, 0) - fly * 0.3),
          overflow: "hidden",
        }}
      >
        <svg width={860} height={560} style={{ position: "absolute", inset: 0 }}>
          <path d="M0 0 L430 250 L860 0" fill="none" stroke="#E6DED2" strokeWidth={6} />
        </svg>
        <div style={{ position: "absolute", right: 40, top: 36, padding: 10, border: `5px dashed ${T.rose}`, borderRadius: 14, rotate: "6deg" }}>
          <TanoMark size={90} />
        </div>
        <div style={{ position: "absolute", left: 60, top: 270, fontFamily: sans }}>
          <div style={{ fontSize: 34, color: "#8A7A7E", fontWeight: 700 }}>Para:</div>
          <div style={{ fontSize: 50, color: T.ink, fontFamily: mono, fontWeight: 700, minHeight: 64 }}>{type("api.open-meteo.com", 8)}</div>
          <div style={{ fontSize: 34, color: "#8A7A7E", fontWeight: 700, marginTop: 22 }}>Pedido:</div>
          <div style={{ fontSize: 50, color: T.wine, fontWeight: 700, minHeight: 64 }}>{type("el clima de Medellín", 40)}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 4. The answer comes back in JSON ----------
const LetterBack: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 60);
  const pos = lerp3([-2.4, 3.6, -7], [0.3, 1.7, 2.2], t);
  return (
    <World env="atardecer" cam={[0, 2.0, 6.2]} look={[0, 1.6, 0]}>
      {[-3, -1.5, 0, 1.5, 3].map((x, i) => (
        <House2 key={x} position={[x, 0, -3.5 - (i % 2) * 0.8]} h={1.8 + (i % 3) * 0.6} color={["#6B4A52", "#5A3A48", "#7A5560"][i % 3]} roof="#3A2030" seed={`s${i}`} />
      ))}
      <Envelope position={pos} rotation={[0.2, f * 0.15, Math.sin(f / 5) * 0.3]} scale={1.6} />
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[pos[0] - 0.4 - random(`l${i}`) * 0.8, pos[1] + (random(`m${i}`) - 0.5) * 0.6, pos[2] - 0.8 - random(`n${i}`)]} rotation={[0, Math.atan2(2.7, 9.2), 0]}>
          <boxGeometry args={[0.02, 0.02, 0.9]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.7} />
        </mesh>
      ))}
    </World>
  );
};

const JsonCard: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="menta" />
      <CodeCard top={560} w={960} lines={["{", '  "ciudad": "Medellín",', '  "temperatura": 24,', '  "cielo": "soleado"', "}"]} start={4} speed={2.2} size={52} file="respuesta.json" glow={f > 40 && f < 70 ? [1] : f >= 70 ? [2] : []} />
      <div style={{ position: "absolute", top: 380, left: 0, right: 0, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 150, color: "#FFFFFF", ...outline(12), opacity: pop(f, 2) }}>JSON</div>
    </AbsoluteFill>
  );
};

const WeatherScreen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #6FB0E6 0%, #CFE6F7 100%)", fontFamily: sans, color: "#FFFFFF", textAlign: "center" }}>
      <div style={{ marginTop: 110, fontSize: 52, fontWeight: 700, opacity: pop(f, 4) }}>Medellín</div>
      <div style={{ fontSize: 200, lineHeight: 1, rotate: `${f * 0.6}deg`, marginTop: 30, opacity: pop(f, 8) }}>☀️</div>
      <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 210, lineHeight: 1.05, opacity: pop(f, 12), textShadow: "0 10px 30px rgba(0,0,0,0.15)" }}>24°</div>
      <div style={{ fontSize: 42, fontWeight: 700, opacity: pop(f, 16) }}>Soleado</div>
      <div style={{ display: "flex", justifyContent: "space-around", margin: "50px 26px 0", padding: "24px 0", background: "rgba(255,255,255,0.25)", borderRadius: 30, opacity: pop(f, 22) }}>
        {[
          ["9 a. m.", "⛅", "21°"],
          ["12 m.", "☀️", "24°"],
          ["3 p. m.", "🌦️", "23°"],
        ].map(([h, ic, t]) => (
          <div key={h} style={{ fontSize: 28, fontWeight: 700 }}>
            <div>{h}</div>
            <div style={{ fontSize: 56, margin: "8px 0" }}>{ic}</div>
            <div>{t}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
const WeatherApp: React.FC = () => (
  <AbsoluteFill>
    <Sky env="lila" />
    <Phone top={400} tilt={-8} front={<WeatherScreen />} />
  </AbsoluteFill>
);

// ---------- Follow the page ----------
export const ProfileScreen: React.FC<{ tapAt: number }> = ({ tapAt }) => {
  const f = useCurrentFrame();
  const done = f >= tapAt + 3;
  const press = interpolate(f, [tapAt, tapAt + 3, tapAt + 9], [0, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", fontFamily: sans, textAlign: "center" }}>
      <div style={{ height: 230, background: "linear-gradient(135deg, #F3CF6A 0%, #F39BB2 100%)" }} />
      <div style={{ marginTop: -95, display: "flex", justifyContent: "center" }}>
        <div style={{ border: "8px solid #FFFFFF", borderRadius: 60 }}>
          <TanoMark size={170} />
        </div>
      </div>
      <div style={{ fontSize: 54, fontWeight: 700, color: T.ink, marginTop: 14 }}>TanoSoft</div>
      <div style={{ fontSize: 30, color: "#7A6A6E", margin: "10px 40px 0" }}>Aprende programación desde cero</div>
      <div
        style={{
          margin: "40px 50px 0",
          padding: "26px 0",
          borderRadius: 22,
          fontSize: 46,
          fontWeight: 700,
          background: done ? "#FFFFFF" : T.rose,
          color: done ? T.ink : "#FFFFFF",
          border: `4px solid ${done ? "#D8CFD2" : T.rose}`,
          scale: String(1 - press * 0.07),
        }}
      >
        {done ? "Siguiendo ✓" : "Seguir"}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, margin: "40px 10px 0" }}>
        {["🌐", "🍽️", "🏠", "📮", "🔑", "🎁"].map((ic) => (
          <div key={ic} style={{ height: 130, background: "#F1ECF3", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }}>
            {ic}
          </div>
        ))}
      </div>
    </div>
  );
};
const FollowProfile: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <Phone top={400} tilt={6} front={<ProfileScreen tapAt={30} />} />
      <Finger x={540} y={985} at={30} />
      {f > 33
        ? Array.from({ length: 10 }, (_, i) => {
            const t = (f - 33) / 30;
            return (
              <div key={i} style={{ position: "absolute", left: 540 + (random(`hx${i}`) - 0.5) * 700, top: 950 - t * 500 - random(`hy${i}`) * 200, fontSize: 70, opacity: Math.max(0, 1 - t) }}>
                {i % 2 ? "❤️" : "⭐"}
              </div>
            );
          })
        : null}
    </AbsoluteFill>
  );
};

const LearnDesk: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="lila" cam={[0.3, 1.9, 5.6]} look={[0, 1.0, 0]}>
        <Desk position={[-0.4, 0, -0.3]} screen="#8FD3B4" />
        <Toy position={[0.75, 0, 0.35]} rotY={-0.3} {...KID} anim={f > 10 ? "jump" : "wave"} />
      </World>
      <Tag x={540} y={560} text="Desde cero" at={4} bg={T.wine} color="#FFFFFF" />
    </AbsoluteFill>
  );
};

// ---------- 4. "Continuar con Google" ----------
const LoginScreen: React.FC<{ tapAt: number }> = ({ tapAt }) => {
  const f = useCurrentFrame();
  const press = interpolate(f, [tapAt, tapAt + 3, tapAt + 9], [0, 1, 0], clamp);
  const field = (label: string) => (
    <div style={{ margin: "22px 34px 0", border: "3px solid #E2DCE4", borderRadius: 18, padding: "20px 22px", fontSize: 32, color: "#A89CA4", textAlign: "left" }}>{label}</div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, background: "#FFFFFF", fontFamily: sans, textAlign: "center" }}>
      <div style={{ marginTop: 120, fontFamily: serif, fontWeight: 800, fontSize: 64, color: T.ink }}>Bienvenido</div>
      <div style={{ fontSize: 30, color: "#7A6A6E", marginTop: 8 }}>Entra a tu cuenta</div>
      {field("Correo")}
      {field("Contraseña")}
      <div style={{ margin: "34px 34px 0", fontSize: 28, color: "#A89CA4" }}>o</div>
      <div style={{ margin: "26px 34px 0", padding: "28px 0", borderRadius: 999, border: "4px solid #D8CFD2", fontSize: 40, fontWeight: 700, color: T.ink, scale: String(1 - press * 0.07), background: f >= tapAt ? "#F1ECF3" : "#FFFFFF" }}>
        Continuar con Google
      </div>
    </div>
  );
};
const LoginPhone: React.FC = () => (
  <AbsoluteFill>
    <Sky env="menta" />
    <Phone top={400} tilt={-6} front={<LoginScreen tapAt={30} />} />
    <Finger x={560} y={1095} at={30} />
  </AbsoluteFill>
);

const PasswordHidden: React.FC = () => {
  const f = useCurrentFrame();
  const dots = Math.min(10, Math.floor(f / 3));
  return (
    <AbsoluteFill>
      <Sky env="noche" />
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, textAlign: "center", fontSize: 250, opacity: pop(f, 18), scale: String(0.5 + 0.5 * pop(f, 18)) }}>🙈</div>
      <div style={{ position: "absolute", left: 140, right: 140, top: 830, background: "#FFFFFF", borderRadius: 30, padding: "36px 40px", fontFamily: sans, boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
        <div style={{ fontSize: 32, color: "#7A6A6E", fontWeight: 700 }}>Tu contraseña</div>
        <div style={{ fontSize: 90, letterSpacing: 10, color: T.ink, lineHeight: 1.1 }}>{"•".repeat(dots)}</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 58, color: "#FFFFFF", ...outline(8), opacity: pop(f, 26) }}>
        La app nunca la ve
      </div>
    </AbsoluteFill>
  );
};

const BOUNCER = { shirt: "#1B1B1F", hair: "#151515", skin: "#8A5A3A", glasses: true } as const;
const IdCard: React.FC = () => (
  <group rotation={[1.0, 0, 0]} position={[0, 0.1, 0.05]}>
    <mesh>
      <boxGeometry args={[0.22, 0.15, 0.01]} />
      <meshStandardMaterial color={T.beige} />
    </mesh>
  </group>
);
const Band: React.FC = () => (
  <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
    <torusGeometry args={[0.11, 0.03, 8, 20]} />
    <meshStandardMaterial color={T.rose} emissive={T.rose} emissiveIntensity={1.3} />
  </mesh>
);

const ClubDoor: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.3, 1.9, 6.0]} look={[0, 1.25, -0.3]}>
        <ClubFront position={[0, 0, -1.2]} glow={1} />
        <Toy position={[0.85, 0, 0.1]} rotY={-0.6} {...BOUNCER} mood="angry" anim={f > 20 ? "point" : "idle"} />
        <Toy position={[-0.5, 0, 0.9]} rotY={0.7} {...KID} anim="serve" tool={<IdCard />} />
      </World>
      <Tag x={760} y={640} text="Google" at={6} />
      <Tag x={330} y={800} text="Tú" at={14} bg={T.rose} color="#FFFFFF" />
      <Tag x={540} y={470} text="La app" at={22} bg="#1B1220" color="#F39BB2" />
    </AbsoluteFill>
  );
};

const Wristband: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [26, 60], [0.8, -1.0], clamp);
  return (
    <AbsoluteFill>
      <World env="noche" cam={[0.4, 1.7, 4.8]} look={[0, 1.15, -0.5]}>
        <ClubFront position={[0, 0, -1.2]} glow={1} open={ramp(f, 16, 28)} />
        <Toy position={[0, 0, z]} rotY={f > 26 ? Math.PI : 0} {...KID} anim={f > 26 ? "walk" : "jump"} tool={<Band />} />
        <Sparks origin={[0.35, 0.8, z]} loop={14} count={10} color={T.rose} seed="wb" speed={0.03} />
      </World>
      <Tag x={640} y={980} text="Permiso" at={4} bg={T.rose} color="#FFFFFF" />
    </AbsoluteFill>
  );
};

// ---------- 5. The secret key ----------
const VaultKey: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World env="boveda" cam={orbit(-0.2 + f * 0.006, 5.0, 1.8)} look={[0, 1.3, 0]}>
      <VaultDoor position={[0, 1.9, -2.2]} spin={f * 0.03} />
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.45, 0.55, 0.9, 24]} />
        <meshStandardMaterial color="#2E3440" roughness={0.4} metalness={0.5} />
      </mesh>
      <Key3D position={[0, 1.45 + Math.sin(f / 8) * 0.06, 0]} rotation={[0.2, f * 0.05, 0.3]} scale={1.2} />
      <Sparks origin={[0, 1.45, 0]} loop={18} count={12} color="#F3CF6A" seed="vk" speed={0.03} />
    </World>
  );
};

const THIEF = { shirt: "#2B2B2B", hair: "#0E0E0E", skin: "#D9A07A", glasses: true } as const;
const KeyThief: React.FC = () => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 26, 34, 60], [-1.8, -0.45, -0.45, -2.2], clamp);
  const grabbed = f > 30;
  return (
    <AbsoluteFill>
      <World env="boveda" cam={[0.2, 1.8, 5.0]} look={[-0.2, 1.1, 0]}>
        <VaultDoor position={[0.6, 1.9, -2.2]} />
        <mesh position={[0.2, 0.45, 0]}>
          <cylinderGeometry args={[0.45, 0.55, 0.9, 24]} />
          <meshStandardMaterial color="#2E3440" roughness={0.4} metalness={0.5} />
        </mesh>
        {!grabbed ? <Key3D position={[0.2, 1.1, 0]} rotation={[0.2, 0.4, 0]} scale={0.6} /> : null}
        <Toy position={[x, 0, 0.5]} rotY={f < 34 ? Math.PI / 2 : -Math.PI / 2} {...THIEF} anim={f > 26 && f < 34 ? "serve" : "walk"} tool={grabbed ? <Key3D rotation={[1.2, 0, 0]} scale={0.35} /> : undefined} />
        <AlarmLight position={[-1.4, 2.8, -1.8]} on={grabbed} />
      </World>
      {grabbed ? <AbsoluteFill style={{ background: "#EF4444", opacity: (Math.sin(f / 2) + 1) * 0.12, pointerEvents: "none" }} /> : null}
    </AbsoluteFill>
  );
};

const CodeKey: React.FC = () => {
  const f = useCurrentFrame();
  const at = 30;
  return (
    <AbsoluteFill>
      <Sky env="boveda" />
      <CodeCard top={640} w={960} lines={['const llave = "mi-llave-secreta-123";', "", "// esto no se sube a internet"]} start={2} speed={3} size={40} file="config.js" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 900, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: serif,
            fontWeight: 800,
            fontSize: 92,
            color: "#EF4444",
            border: "12px solid #EF4444",
            borderRadius: 24,
            padding: "4px 30px",
            background: "rgba(27,18,32,0.9)",
            rotate: "-8deg",
            opacity: f >= at ? 1 : 0,
            scale: String(interpolate(f, [at, at + 7], [2.6, 1], clamp)),
          }}
        >
          NO LA PUBLIQUES
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- The gift ----------
export const GiftOpen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <World env="menta" cam={[0, 2.0, 4.6]} look={[0, 1.0, 0]}>
      <GiftBox open={ramp(f, 8, 22)} wiggle={f < 8} scale={1.2} />
      {f > 14 ? <Confetti count={50} area={2.5} top={4} /> : null}
      <Sparks origin={[0, 1.6, 0]} start={14} count={30} color="#F3CF6A" seed="go" speed={0.09} />
    </World>
  );
};

const GIFTS = [
  { ic: "⚡", name: "PokéAPI", url: "pokeapi.co", what: "datos de Pokémon" },
  { ic: "🌦️", name: "Open-Meteo", url: "open-meteo.com", what: "el clima de cualquier ciudad" },
  { ic: "🐶", name: "Dog API", url: "dog.ceo/dog-api", what: "fotos de perros" },
  { ic: "🧪", name: "JSONPlaceholder", url: "jsonplaceholder.typicode.com", what: "datos de prueba" },
];
const GiftList: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky env="arena" />
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          top: 300,
          height: 1060,
          background: "#FFFFFF",
          borderRadius: 16,
          boxShadow: "0 40px 80px rgba(0,0,0,0.3)",
          backgroundImage: "repeating-linear-gradient(180deg, transparent 0px, transparent 66px, #CFE0F2 66px, #CFE0F2 69px)",
          backgroundPosition: "0px 40px",
          rotate: "-1.5deg",
          fontFamily: sans,
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", left: 90, top: 0, bottom: 0, width: 4, background: "#F39BB2" }} />
        <div style={{ padding: "48px 50px 0 130px" }}>
          <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 64, color: T.wine, lineHeight: 1.05 }}>4 APIs gratis para practicar</div>
          <div style={{ fontSize: 32, color: "#7A6A6E", marginTop: 10, fontWeight: 700 }}>Sin registro y sin llave</div>
          {GIFTS.map((g, i) => (
            <div key={g.name} style={{ marginTop: 40, opacity: pop(f, 8 + i * 8), translate: `${(1 - pop(f, 8 + i * 8)) * 120}px 0px` }}>
              <div style={{ fontSize: 46, fontWeight: 700, color: T.ink }}>
                {g.ic} {g.name}
              </div>
              <div style={{ fontSize: 34, fontFamily: mono, color: "#2B6CB0", fontWeight: 700 }}>{g.url}</div>
              <div style={{ fontSize: 30, color: "#5A4A50" }}>{g.what}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1395, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 54, color: "#FFFFFF", ...outline(9), opacity: pop(f, 44), rotate: `${Math.sin(f / 6) * 2}deg` }}>
        📸 Toma captura
      </div>
    </AbsoluteFill>
  );
};

// ---------- Next video ----------
const ArchiveAisle: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 80);
  return (
    <AbsoluteFill>
      <World env="archivo" cam={lerp3([0, 1.7, 3.6], [0, 1.8, 1.0], t)} look={lerp3([0, 1.4, -6], [0, 1.5, -8], t)}>
        <Archive rows={7} />
        <Toy position={[0, 0, interpolate(f, [0, 80], [0.6, -2.2], clamp)]} rotY={Math.PI} {...KID} anim="walk" />
        <pointLight position={[0, 2.6, -2]} color="#9EE6FF" intensity={6} distance={8} />
      </World>
      <Tag x={540} y={520} text="¿Qué sabe de ti?" at={10} bg="#1B1220" color="#9EE6FF" />
    </AbsoluteFill>
  );
};

const NextAndFollow: React.FC = () => {
  const f = useCurrentFrame();
  const tap = 70;
  const done = f >= tap + 3;
  const press = interpolate(f, [tap, tap + 3, tap + 9], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <Sky env="lila" />
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", fontFamily: sans, fontWeight: 700, fontSize: 52, color: "#FFFFFF", ...outline(8), opacity: pop(f, 2) }}>En el próximo video</div>
      <div style={{ position: "absolute", top: 410, left: 40, right: 40, textAlign: "center", fontFamily: serif, fontWeight: 800, fontSize: 150, lineHeight: 1, color: T.wine, ...outline(10), opacity: pop(f, 8), scale: String(0.6 + 0.4 * pop(f, 8)) }}>
        Bases de datos
      </div>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        {["🗄️", "📦", "🔍"].map((ic, i) => (
          <div key={ic} style={{ fontSize: 120, opacity: pop(f, 16 + i * 5), translate: `0px ${Math.sin(f / 8 + i) * 10}px` }}>
            {ic}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 990, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: pop(f, 40) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <TanoMark size={110} />
          <div style={{ fontFamily: serif, fontWeight: 800, fontSize: 84, color: "#FFFFFF", ...outline(8) }}>TanoSoft</div>
        </div>
        <div style={{ padding: "24px 110px", borderRadius: 22, fontFamily: sans, fontWeight: 700, fontSize: 52, background: done ? "#FFFFFF" : T.rose, color: done ? T.ink : "#FFFFFF", scale: String(1 - press * 0.07), boxShadow: "0 16px 34px rgba(0,0,0,0.3)" }}>
          {done ? "Siguiendo ✓" : "Seguir"}
        </div>
      </div>
      <Finger x={560} y={1150} at={tap} />
    </AbsoluteFill>
  );
};

export const TanoApis = makeSerieVideo({
  voice,
  voiceFolder: "tanosoft-apis",
  rate: 1.2,
  listOf: 5,
  giftStep: 7,
  steps: [
    { name: "Gancho", shots: [{ C: FiveThings, w: 80 }, { C: MindBlown, w: 70 }, { C: GiftTease, w: 72 }] },
    { name: "1 Mesero", n: 1, shots: [{ C: AppOrder, w: 80 }, { C: KitchenDoor, w: 70 }, { C: WaiterBack, w: 72 }] },
    { name: "2 Dirección", n: 2, shots: [{ C: MailStreet, w: 95 }, { C: EnvelopeCard, w: 101 }] },
    { name: "3 JSON", n: 3, shots: [{ C: LetterBack, w: 70 }, { C: JsonCard, w: 110 }, { C: WeatherApp, w: 92 }] },
    { name: "Seguir", shots: [{ C: FollowProfile, w: 70 }, { C: LearnDesk, w: 44 }] },
    { name: "4 Google", n: 4, shots: [{ C: MindBlownLila, w: 60 }, { C: LoginPhone, w: 70 }, { C: PasswordHidden, w: 60 }, { C: ClubDoor, w: 70 }, { C: Wristband, w: 67 }] },
    { name: "5 Llave", n: 5, shots: [{ C: VaultKey, w: 90 }, { C: KeyThief, w: 70 }, { C: CodeKey, w: 65 }] },
    { name: "Regalo", hold: 75, shots: [{ C: GiftOpen, w: 55 }, { C: GiftList, w: 155 }] },
    { name: "Próximo video", shots: [{ C: ArchiveAisle, w: 80 }, { C: NextAndFollow, w: 176 }] },
  ],
});
