// One cover per TanoSoft video. Render: npx remotion still Miniatura-<Nombre> ../miniaturas/<nombre>.png --gl=angle
import React from "react";
import { T } from "../gitgithub";
import { Desk, KID, Casa, Lot, BUILDER, PAINTER, ELECTRICIAN } from "../html/casa";
import { CafeTable, CHEF, CUSTOMERS, Plate, Seated, Tray, Waiter } from "../frontback/restaurante";
import { Confetti, Led3D, Smoke, Sparks, Toy } from "../led/kit3d";
import { Archive, GiftBox } from "./escenarios";
import { Arepa } from "./primer";
import { Miniatura } from "./Miniatura";

const NAKAMURA = { coat: true, shirt: "#2B6CB0", glasses: true, hair: "#151515", skin: "#E8B98F" } as const;

export const MiniGit: React.FC = () => (
  <Miniatura env="rosa" title={["Así no pierdes", "tu código"]} stamp="Git y GitHub" stampColor={T.wine} cam={[0.2, 1.6, 4.6]} look={[0, 1.6, 0]}>
    <Desk position={[-0.35, 0, -0.4]} screen="#EF4444" />
    <Toy position={[0.75, 0, 0.35]} rotY={-0.3} {...KID} mood="shock" anim="shake" />
    <Smoke origin={[-0.35, 1.5, -0.3]} size={0.25} start={-40} />
    <Sparks origin={[-0.35, 1.3, -0.1]} start={-10} count={20} color="#FF8A2A" seed="mg" />
  </Miniatura>
);

export const MiniLed: React.FC = () => (
  <Miniatura env="noche" title={["El LED azul", "fue casi imposible"]} cam={[0.4, 1.7, 4.4]} look={[0, 1.6, 0]}>
    <Led3D color="#3B82F6" on={1.2} scale={1.3} position={[-0.3, 0, 0]} />
    <Toy position={[0.85, 0, 0.5]} rotY={-0.5} {...NAKAMURA} mood="happy" anim="jump" />
    <Confetti count={30} area={2} top={3.5} />
  </Miniatura>
);

export const MiniFrontBack: React.FC = () => (
  <Miniatura env="restaurante" title={["Frontend", "vs Backend"]} stamp="explicado con un restaurante" stampColor={T.wine} cam={[0.2, 1.7, 5.0]} look={[0, 1.5, 0]}>
    <CafeTable position={[0.55, 0, 0]} r={0.45} cloth="#FFFFFF">
      <Plate position={[0, 0, 0.1]} />
    </CafeTable>
    <Seated position={[0.55, 0, -0.6]} who={CUSTOMERS[0]} anim="wave" chair="#B07A4A" />
    <Waiter position={[-0.45, 0, 0.5]} rotY={0.4} anim="serve" holding={<Tray><Plate cloche={0} scale={0.9} /></Tray>} />
    <Toy position={[-1.2, 0, -0.9]} rotY={0.4} {...CHEF} anim="wave" />
  </Miniatura>
);

export const MiniHtml: React.FC = () => (
  <Miniatura env="calle" title={["HTML, CSS", "y JavaScript"]} stamp="explicado con una casa" stampColor={T.wine} cam={[0.6, 1.8, 9.2]} look={[0, 2.0, 0]}>
    <Lot grass={1} />
    <Casa built={1} door={1} paint={1} decor={1} lights={1} />
    <Toy position={[-0.9, 0, 2.6]} {...BUILDER} anim="jump" scale={0.85} />
    <Toy position={[0, 0, 2.8]} {...PAINTER} anim="wave" scale={0.85} />
    <Toy position={[0.9, 0, 2.6]} {...ELECTRICIAN} anim="jump" scale={0.85} phase={5} />
  </Miniatura>
);

export const MiniApis: React.FC = () => (
  <Miniatura env="azul" title={["5 cosas", "de las APIs"]} stamp="la 4 casi nadie la sabe" cam={[0.2, 1.5, 4.6]} look={[0, 1.55, 0]}>
    <Toy position={[-0.45, 0, 0]} rotY={0.25} {...KID} mood="shock" anim="shake" />
    <Sparks origin={[-0.45, 1.75, 0]} start={-12} count={40} color="#F3CF6A" seed="ma" speed={0.12} />
    <GiftBox position={[0.75, 0, 0.3]} scale={0.6} />
    <Confetti count={24} area={2} top={3.5} />
  </Miniatura>
);

export const MiniSql: React.FC = () => (
  <Miniatura env="archivo" title={["SQL y MySQL", "no son lo mismo"]} stamp="🎁 regalo al final" cam={[0, 1.7, 3.0]} look={[0, 1.6, -6]}>
    <Archive rows={7} />
    <Toy position={[0, 0, -0.4]} rotY={0} {...KID} mood="shock" anim="shrug" />
    <pointLight position={[0, 2.6, -1]} color="#9EE6FF" intensity={6} distance={8} />
  </Miniatura>
);

// Python vs JavaScript: the two fighters in the ring.
const PY_M = { shirt: "#3E7C6B", hair: "#151515", skin: "#C98B5E" } as const;
const JS_M = { shirt: "#E8B020", hair: "#B07A3A", skin: "#F1C9A5" } as const;
const GloveM: React.FC<{ c: string }> = ({ c }) => (
  <mesh position={[0, -0.02, 0.02]}>
    <sphereGeometry args={[0.16, 16, 12]} />
    <meshStandardMaterial color={c} roughness={0.4} />
  </mesh>
);
export const MiniPyJs: React.FC = () => (
  <Miniatura env="noche" title={["¿Python o", "JavaScript?"]} stamp="5 rounds y un ganador" stampColor="#EF4444" cam={[0, 1.5, 4.4]} look={[0, 1.55, 0]} ambient={0.85}>
    <Toy position={[-0.7, 0, 0]} rotY={0.9} {...PY_M} anim="shake" tool={<GloveM c="#3E7C6B" />} />
    <Toy position={[0.7, 0, 0]} rotY={-0.9} {...JS_M} anim="shake" phase={7} tool={<GloveM c="#E8B020" />} />
    <Sparks origin={[0, 1.4, 0]} start={-10} count={30} color="#F3CF6A" seed="mp" speed={0.1} />
    <pointLight position={[0, 3.5, 1.5]} color="#FFFFFF" intensity={14} distance={8} decay={1.2} />
  </Miniatura>
);

// Tu primer programa: the kid at the computer, with the first line of code floating above.
export const MiniPrimer: React.FC = () => (
  <Miniatura env="lila" title={["Tu primer", "programa"]} stamp="sin instalar nada" stampColor="#2B6CB0" cam={[0.3, 1.5, 4.4]} look={[0, 1.55, 0]}>
    <Desk position={[-0.4, 0, -0.3]} screen="#F3CF6A" />
    <Toy position={[0.55, 0, 0.35]} rotY={-0.3} {...KID} mood="happy" anim="jump" />
    <Confetti count={24} area={2} top={3.5} />
  </Miniatura>
);

// ¿Qué es un algoritmo?: arepas on the budare.
export const MiniAlgoritmo: React.FC = () => (
  <Miniatura env="arena" title={["¿Qué es un", "algoritmo?"]} stamp="explicado con arepas" stampColor={T.wine} cam={[0.2, 2.0, 3.9]} look={[0, 1.35, 0]}>
    <mesh position={[0, 0.45, 0]}>
      <boxGeometry args={[2.2, 0.9, 1.0]} />
      <meshStandardMaterial color="#E9E2D8" />
    </mesh>
    <mesh position={[0, 0.93, 0]}>
      <cylinderGeometry args={[0.8, 0.8, 0.06, 40]} />
      <meshStandardMaterial color="#1B1B1F" roughness={0.5} metalness={0.4} />
    </mesh>
    <Arepa position={[-0.36, 1.01, 0]} done={1} />
    <Arepa position={[0.36, 1.01, 0.05]} done={0.8} />
    <Toy position={[0.2, 0, -0.85]} {...KID} mood="happy" anim="jump" />
  </Miniatura>
);
