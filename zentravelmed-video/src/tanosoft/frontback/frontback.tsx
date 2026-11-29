// TanoSoft · "Frontend y backend": the difference, explained with a restaurant.
// The dining room is the frontend (what you see and touch), the kitchen is the backend
// (where orders are prepared and ingredients are kept = the database).
// 3D toy characters + a 2D phone, 20 hard-cut shots on the marathon template.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { makeMarathonVideo, Shot } from "../../marathon/MarathonTemplate";
import voice from "../../voiceover-tanosoft-front-back.json";
import { clamp, T, TANO_BRAND, TanoOutro } from "../gitgithub";
import { lerp3, orbit, ramp, Smoke, Sparks, Stage, Toy, V3 } from "../led/kit3d";
import {
  CafeTable,
  Chair,
  CHEF,
  Clock,
  CUSTOMERS,
  Hood,
  KitchenWall,
  LightString,
  MenuCard,
  PanRail,
  Pantry,
  PassCounter,
  Plate,
  Pot,
  RestaurantFront,
  Rug,
  Seated,
  Stove,
  Ticket,
  TileFloor,
  Tray,
  Tumbleweed,
  Waiter,
} from "./restaurante";
import { BackScreen, Finger, Label, Phone, ShopScreen } from "./telefono";

const BACK = T.rose; // colour of the word "Backend"

// A back wall so the 3D rooms read as rooms.
const BackWall: React.FC<{ z: number; w?: number; h?: number; color?: string }> = ({ z, w = 8, h = 3, color = "#5A1E2C" }) => (
  <mesh position={[0, h / 2, z]}>
    <boxGeometry args={[w, h, 0.1]} />
    <meshStandardMaterial color={color} roughness={0.9} />
  </mesh>
);

// ---------- 1. Hook ----------
// The app on a phone: this is the frontend.
const PhoneFront: React.FC = () => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 10], [1, 0], { ...clamp });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, translate: `0px ${inP * 500}px` }}>
        <Phone top={420} tilt={-14 + Math.sin(f / 14) * 6} front={<ShopScreen />} />
      </div>
      <Label text="Frontend" at={36} />
    </AbsoluteFill>
  );
};

// The phone turns around: behind the screen there is machinery. That's the backend.
const PhoneFlip: React.FC = () => {
  const f = useCurrentFrame();
  const turn = interpolate(f, [0, 12], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  return (
    <AbsoluteFill>
      <Phone top={420} turn={turn} tilt={Math.sin(f / 12) * 5} front={<ShopScreen />} back={<BackScreen />} />
      <Label text="Frontend" out={0} />
      <Label text="Backend" at={6} color={BACK} />
    </AbsoluteFill>
  );
};

// "Imagina un restaurante": push in on the restaurant while two customers walk in.
const Exterior: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 0, 80);
  const cam = lerp3([0, 2.6, 13], [0, 1.7, 8.2], t);
  const w = interpolate(f, [0, 80], [0, 1], clamp);
  return (
    <Stage cam={cam} look={[0, 1.2, 0]} floor="#3A1A22">
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.005, 2.4]}>
        <planeGeometry args={[6, 2.6]} />
        <meshStandardMaterial color="#8C7F86" roughness={0.95} />
      </mesh>
      <RestaurantFront position={[0, 0, -0.4]} />
      <Toy position={[-1.25 + w * 0.85, 0, 2.6 - w * 1.2]} rotY={Math.PI - 0.6} {...CUSTOMERS[0]} anim="walk" scale={0.85} />
      <Toy position={[1.3 - w * 0.8, 0, 2.9 - w * 1.2]} rotY={Math.PI + 0.6} {...CUSTOMERS[1]} anim="walk" phase={6} scale={0.85} />
    </Stage>
  );
};

// ---------- 2. Frontend = the dining room ----------
const Salon: React.FC<{ people?: boolean; waiter?: boolean; dim?: number; tumble?: boolean; chefPeek?: boolean }> = ({ people = true, waiter = true, dim = 1, tumble, chefPeek }) => {
  const f = useCurrentFrame();
  const wx = interpolate(f, [0, 60], [-1.6, 1.5], clamp);
  return (
    <>
      <KitchenWall position={[0, 0, -2.15]} w={8} h={3} doorX={1.3} open={chefPeek ? 0.55 : 0} glow={chefPeek ? 0.8 : 0.3} />
      {[-1.8, 0.3].map((x) => (
        <mesh key={x} position={[x * 0.62, 1.7, -2.06]}>
          <planeGeometry args={[0.7, 0.5]} />
          <meshStandardMaterial color={T.sand} roughness={0.8} />
        </mesh>
      ))}
      <LightString from={[-2.4, 2.7, -2.0]} to={[2.4, 2.7, -2.0]} count={11} on={dim} />
      <Rug position={[0, 0, -0.4]} />
      <CafeTable position={[-0.95, 0, -0.9]} r={0.5}>
        {people ? <Plate position={[0, 0, 0.15]} /> : null}
      </CafeTable>
      <CafeTable position={[0.95, 0, 0.1]} r={0.5}>
        {people ? <Plate position={[0, 0, 0.15]} /> : null}
      </CafeTable>
      {people ? (
        <>
          <Seated position={[-0.95, 0, -1.52]} who={CUSTOMERS[2]} anim="idle" />
          <Seated position={[0.95, 0, -0.52]} who={CUSTOMERS[3]} anim="wave" phase={9} />
        </>
      ) : (
        <>
          <Chair position={[-0.95, 0, -1.64]} />
          <Chair position={[0.95, 0, -0.64]} />
        </>
      )}
      {waiter ? (
        <Waiter position={[wx, 0, 1.0]} rotY={Math.PI / 2} holding={<Tray><Plate position={[0, 0, 0]} cloche={0} scale={0.9} /></Tray>} />
      ) : null}
      {tumble ? <Tumbleweed position={[interpolate(f, [0, 40], [-2.2, 2.2], clamp), 0.3 + Math.abs(Math.sin(f / 4)) * 0.25, 0.8]} roll={f * 0.25} /> : null}
      {chefPeek ? <Toy position={[1.3, 0, -1.7]} {...CHEF} mood="sad" anim="shrug" scale={0.9} /> : null}
    </>
  );
};

const SalonWide: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={orbit(-0.18 + f * 0.004, 7.0, 3.2, [0, 0, 0])} look={[0, 0.75, -0.5]}>
        <Salon />
      </Stage>
      <Label text="Frontend" at={3} />
    </AbsoluteFill>
  );
};

// The table, the menu and the waiter taking the order.
const WaiterMenu: React.FC = () => {
  const f = useCurrentFrame();
  const cam = lerp3([0.5, 2.2, 5.6], [0.3, 2.0, 5.0], ramp(f, 0, 66));
  return (
    <Stage cam={cam} look={[-0.1, 1.0, 0]}>
      <BackWall z={-1.6} />
      <LightString from={[-2, 2.6, -1.4]} to={[2, 2.6, -1.4]} />
      <CafeTable position={[0.4, 0, 0]} r={0.5}>
        <MenuCard position={[-0.05, 0.08, 0.2]} rotation={[-1.05, 0, 0]} scale={0.9} />
      </CafeTable>
      <Seated position={[0.4, 0, -0.62]} who={CUSTOMERS[0]} anim={f > 14 ? "point" : "idle"} />
      <Waiter position={[-0.75, 0, 0.35]} rotY={0.85} anim="serve" holding={<Ticket rotation={[-0.5, 0, 0]} />} />
    </Stage>
  );
};

// In an app, the frontend is everything you see and touch.
const AppBuild: React.FC = () => (
  <AbsoluteFill>
    <Phone top={410} front={<ShopScreen build={[2, 9, 16, 23]} pressAt={56} />} />
    <Finger x={540} y={1200} at={56} />
  </AbsoluteFill>
);

// ---------- 3. Backend = the kitchen ----------
const Kitchen: React.FC<{ overload?: number; chefAnim?: "work" | "shake" | "jump"; chefMood?: "happy" | "shock"; plates?: number; hood?: boolean }> = ({ overload = 0, chefAnim = "work", chefMood = "happy", plates = 0, hood = false }) => (
  <>
    <TileFloor position={[0, 0, -1.4]} cols={10} rows={6} />
    <BackWall z={-3.0} color="#E9D8BE" />
    <Stove position={[0.35, 0, -1.2]} overload={overload} />
    <Pot position={[0.0, 0.9, -1.38]} />
    <Pot position={[0.7, 0.9, -1.05]} soup="#C4506A" />
    {hood ? <Hood position={[0.35, 2.45, -1.3]} /> : null}
    <PanRail position={[0.0, 2.35, -2.75]} w={2.4} />
    <Pantry position={[-1.6, 0, -2.6]} rotY={0.35} />
    <Toy position={[0.35, 0, -1.95]} {...CHEF} mood={chefMood} anim={chefAnim} />
    {plates > 0 ? (
      <PassCounter position={[-1.2, 0, -0.9]} w={1.6}>
        {Array.from({ length: plates }, (_, i) => (
          <Plate key={i} position={[-0.5 + i * 0.33, 0, 0]} cloche={0} scale={0.9} />
        ))}
      </PassCounter>
    ) : null}
    {overload ? <Smoke origin={[0.9, 1.0, -1.0]} size={0.35} count={10} loop={40} color="#5E5458" seed="ov" /> : null}
  </>
);

// High view of the kitchen… then the camera drops behind the wall: you don't see it.
const KitchenReveal: React.FC = () => {
  const f = useCurrentFrame();
  const t = ramp(f, 40, 62);
  const cam = lerp3([0.3, 6.6, 3.4], [0.2, 1.45, 6.6], t);
  const look = lerp3([0, 0.5, -1.4], [0, 1.25, 0], t);
  return (
    <AbsoluteFill>
      <Stage cam={cam} look={look}>
        <Kitchen />
        <KitchenWall position={[0, 0, 0.6]} w={8} doorX={1.4} glow={0.4} />
        {t > 0.3 ? <Toy position={[-0.8, 0, 2.0]} rotY={Math.PI - 0.3} {...CUSTOMERS[1]} mood="happy" anim={t > 0.6 ? "shrug" : "idle"} /> : null}
      </Stage>
      <Label text="Backend" at={3} color={BACK} out={40} />
    </AbsoluteFill>
  );
};

// Orders are prepared: the chef stirs, the pots boil, the pan flames.
const Cooking: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={orbit(0.35 - f * 0.006, 3.7, 1.95, [0, 0, -0.1])} look={[0, 1.15, -0.2]}>
      <BackWall z={-1.6} color="#E9D8BE" />
      <Stove position={[0, 0, 0]} />
      <Pot position={[-0.36, 0.9, -0.17]} />
      <group position={[0.36, 0.9, 0.17]}>
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.22, 0.18, 0.06, 24]} />
          <meshStandardMaterial color="#2B2F33" roughness={0.4} metalness={0.6} />
        </mesh>
        <mesh position={[0.34, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 0.3, 8]} />
          <meshStandardMaterial color="#2B2F33" />
        </mesh>
      </group>
      <Sparks origin={[0.36, 1.0, 0.17]} loop={12} count={14} color="#FF9A3A" seed="pan" speed={0.05} />
      <Hood position={[0, 2.5, -0.1]} />
      <Toy position={[-0.1, 0, -0.75]} {...CHEF} anim="work" />
    </Stage>
  );
};

// Ingredients are kept in the pantry.
const PantryStock: React.FC = () => {
  const f = useCurrentFrame();
  const cam = lerp3([-0.4, 1.7, 5.4], [0.15, 1.55, 4.7], ramp(f, 0, 64));
  const jarY = interpolate(f, [10, 40], [0.95, 1.25], clamp);
  return (
    <Stage cam={cam} look={[0.15, 1.05, 0]}>
      <BackWall z={-0.75} color="#E9D8BE" />
      <TileFloor position={[0, 0, 0]} cols={8} rows={4} />
      <Pantry position={[-0.2, 0, -0.4]} />
      <group position={[0.95, 0, 0.35]} rotation={[0, -0.7, 0]}>
        <Toy {...CHEF} anim="serve" />
        <mesh position={[0, jarY, 0.47]}>
          <cylinderGeometry args={[0.1, 0.1, 0.3, 16]} />
          <meshStandardMaterial color="#5DBB4A" roughness={0.35} />
        </mesh>
      </group>
    </Stage>
  );
};

// ---------- 4. The order ----------
// "Comprar": the finger taps and the order ticket flies off to the kitchen.
const TapBuy: React.FC = () => {
  const f = useCurrentFrame();
  const fly = ramp(f, 22, 40);
  return (
    <AbsoluteFill>
      <Phone top={410} tilt={6} front={<ShopScreen pressAt={14} />} />
      <Finger x={540} y={1200} at={14} />
      <div
        style={{
          position: "absolute",
          left: 470 + fly * 420,
          top: 1050 - fly * 900,
          width: 150,
          height: 200,
          background: "#FFFFFF",
          borderRadius: 10,
          borderTop: `26px solid ${T.wine}`,
          boxShadow: "0 16px 30px rgba(0,0,0,0.4)",
          rotate: `${fly * 40 - 8}deg`,
          opacity: f >= 22 ? 1 : 0,
          scale: String(0.4 + fly * 0.8),
        }}
      >
        {[30, 62, 94, 126].map((y, i) => (
          <div key={y} style={{ position: "absolute", left: 18, top: y, width: i === 3 ? 60 : 112, height: 12, borderRadius: 6, background: "#C9BFC2" }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// The waiter (frontend) takes the order to the kitchen door.
const WaiterRun: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 52], [2.1, -1.2], clamp);
  const open = ramp(f, 30, 44);
  return (
    <Stage cam={[2.4, 2.0, 3.6]} look={[-0.2, 1.0, -0.6]}>
      <BackWall z={-2.6} color="#E9D8BE" />
      <KitchenWall position={[0, 0, -1.6]} w={8} doorX={0} open={open} glow={0.5 + open * 0.5} />
      <Rug position={[0, 0, 0.6]} r={1.8} />
      <CafeTable position={[-1.3, 0, 1.0]} r={0.45} />
      <Chair position={[-1.3, 0, 0.35]} />
      <Waiter position={[0, 0, z]} rotY={Math.PI} holding={<Ticket rotation={[-0.2, Math.PI, 0]} scale={1.3} />} />
    </Stage>
  );
};

// The backend checks the pantry (the database) and finds what the order needs.
const PantryCheck: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage cam={[0.2, 1.8, 5.7]} look={[-0.15, 1.05, 0]}>
        <BackWall z={-0.75} color="#E9D8BE" />
        <TileFloor position={[0, 0, 0]} cols={8} rows={4} />
        <Pantry position={[0.15, 0, -0.4]} scan={f < 30 ? f / 2.2 : undefined} found={7} foundAt={30} />
        <group position={[-0.85, 0, 0.5]} rotation={[0, 0.75, 0]}>
          <Toy {...CHEF} anim={f > 32 ? "jump" : "serve"} mood="happy" />
          {f <= 32 ? (
            <group position={[0, 0.95, 0.47]}>
              <Ticket rotation={[-0.4, 0, 0]} />
            </group>
          ) : null}
        </group>
      </Stage>
      <Label text="Base de datos" at={4} size={104} color={BACK} />
    </AbsoluteFill>
  );
};

// …and the answer comes back: the plate arrives, the lid lifts, the app says it's ready.
const Delivered: React.FC = () => {
  const f = useCurrentFrame();
  const lid = ramp(f, 8, 22);
  return (
    <AbsoluteFill>
      <Stage cam={[0.3, 1.9, 4.6]} look={[0, 0.95, 0]}>
        <BackWall z={-1.6} />
        <LightString from={[-2, 2.6, -1.4]} to={[2, 2.6, -1.4]} />
        <CafeTable position={[0.3, 0, 0]} r={0.5}>
          <Plate position={[0, 0, 0.12]} cloche={lid} scale={1.3} />
        </CafeTable>
        <Seated position={[0.3, 0, -0.62]} who={CUSTOMERS[0]} anim={f > 20 ? "jump" : "idle"} />
        <Waiter position={[-0.85, 0, 0.4]} rotY={0.8} anim="serve" />
      </Stage>
      <Phone x={850} top={330} scale={0.4} tilt={-8} front={<ShopScreen done={0} />} />
    </AbsoluteFill>
  );
};

// ---------- 5. You need both ----------
// A pretty dining room but a slow kitchen: smoke, tickets piling up, the clock flying.
const SlowKitchen: React.FC = () => {
  const f = useCurrentFrame();
  const tickets = Math.min(6, Math.floor(f / 9) + 1);
  const shake = Math.sin(f * 2.1) * 0.03;
  return (
    <Stage cam={[0.2 + shake, 2.3, 5.4]} look={[-0.1, 1.2, -1.2]}>
      <Kitchen overload={1} chefAnim="shake" chefMood="shock" />
      <Clock position={[1.35, 2.25, -2.9]} speed={9} />
      <PassCounter position={[-1.05, 0, -0.6]} w={1.3}>
        {Array.from({ length: tickets }, (_, i) => (
          <Ticket key={i} position={[-0.4 + (i % 3) * 0.4, 0.17 + Math.floor(i / 3) * 0.05, 0.05 - Math.floor(i / 3) * 0.12]} rotation={[-0.3, 0, (i % 2 ? 1 : -1) * 0.2]} />
        ))}
      </PassCounter>
    </Stage>
  );
};

// …everyone hungry.
const HungryTable: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={orbit(0.1 + f * 0.004, 4.4, 1.9, [0, 0, 0])} look={[0, 0.95, -0.2]}>
      <BackWall z={-1.8} />
      <Clock position={[0.9, 2.2, -1.7]} speed={9} scale={0.8} />
      <CafeTable position={[0, 0, 0]} r={0.6}>
        <Plate position={[-0.22, 0, 0.18]} food={false} />
        <Plate position={[0.22, 0, 0.18]} food={false} />
      </CafeTable>
      <Seated position={[-0.4, 0, -0.62]} rotY={0.25} who={CUSTOMERS[1]} mood="sad" anim="shrug" phase={3} />
      <Seated position={[0.42, 0, -0.62]} rotY={-0.25} who={CUSTOMERS[2]} mood="sad" anim="shrug" phase={8} />
    </Stage>
  );
};

// The same thing in an app: it never loads.
const PhoneLoading: React.FC = () => <Phone top={410} tilt={-6} front={<ShopScreen loading />} />;

// The best kitchen: plates lined up, chef proud…
const BestKitchen: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage cam={orbit(-0.35 + f * 0.007, 6.0, 2.6, [0, 0, -1.2])} look={[-0.3, 1.0, -1.3]}>
      <Kitchen chefAnim="jump" plates={5} />
      <Sparks origin={[-1.2, 1.4, -0.9]} loop={18} count={16} color="#F3CF6A" seed="best" speed={0.04} />
    </Stage>
  );
};

// …but no dining room: nobody comes. A tumbleweed rolls by.
const EmptySalon: React.FC = () => (
  <Stage cam={[0, 2.6, 6.4]} look={[0, 0.85, -0.6]} ambient={0.75}>
    <Salon people={false} waiter={false} dim={0} tumble chefPeek />
  </Stage>
);

// ---------- 6. Close ----------
// The whole restaurant working: kitchen at the back (backend), dining room in front (frontend).
const FullHouse: React.FC = () => {
  const f = useCurrentFrame();
  const wx = interpolate(f, [0, 56], [-1.2, 1.2], clamp);
  const cam: V3 = orbit(-0.12 + f * 0.004, 6.6, 6.4, [0, 0, -0.4]);
  return (
    <AbsoluteFill>
      <Stage cam={cam} look={[0, 0.3, -0.7]}>
        <Kitchen plates={3} />
        <mesh position={[0, 0.45, -0.4]}>
          <boxGeometry args={[6, 0.9, 0.12]} />
          <meshStandardMaterial color={T.beige} roughness={0.85} />
        </mesh>
        <Rug position={[0, 0, 1.4]} r={1.9} />
        <CafeTable position={[-1.0, 0, 1.0]} r={0.45}>
          <Plate position={[0, 0, 0.12]} />
        </CafeTable>
        <CafeTable position={[1.0, 0, 1.4]} r={0.45}>
          <Plate position={[0, 0, 0.12]} />
        </CafeTable>
        <Seated position={[-1.0, 0, 0.45]} who={CUSTOMERS[2]} anim="wave" />
        <Seated position={[1.0, 0, 0.85]} who={CUSTOMERS[3]} anim="jump" phase={5} />
        <Waiter position={[wx, 0, 1.95]} rotY={Math.PI / 2} holding={<Tray><Plate position={[0, 0, 0]} cloche={0} scale={0.9} /></Tray>} />
      </Stage>
      <Label text="Backend" at={4} top={250} size={100} color={BACK} />
      <Label text="Frontend" at={10} top={1230} size={100} />
    </AbsoluteFill>
  );
};

const FrontBackOutro: React.FC = () => <TanoOutro tags={["Frontend", "Backend"]} />;

const scene = (C: React.FC, weight = 1): Shot => ({ kind: "scene", C, weight });

// Weights are roughly the frames each shot lasts, matched to the words of the voice.
export const TanoFrontBack = makeMarathonVideo({
  voice,
  voiceFolder: "tanosoft-front-back",
  label: "Frontend y backend",
  rate: 1.2,
  brand: TANO_BRAND,
  steps: [
    { name: "Gancho", shots: [scene(PhoneFront, 57), scene(PhoneFlip, 38), scene(Exterior, 83)] },
    { name: "Frontend", shots: [scene(SalonWide, 51), scene(WaiterMenu, 69), scene(AppBuild, 90)] },
    { name: "Backend", shots: [scene(KitchenReveal, 72), scene(Cooking, 42), scene(PantryStock, 66)] },
    { name: "Pedido", shots: [scene(TapBuy, 42), scene(WaiterRun, 66), scene(PantryCheck, 54), scene(Delivered, 62)] },
    { name: "Los dos", shots: [scene(SlowKitchen, 75), scene(HungryTable, 34), scene(PhoneLoading, 23), scene(BestKitchen, 66), scene(EmptySalon, 34)] },
    { name: "Cierre", shots: [scene(FullHouse, 60), scene(FrontBackOutro, 184)] },
  ],
});
