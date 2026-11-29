// The TikTok marathon videos for Zen Travel Medellín: many hard-cut shots per sentence —
// animated maps, characters, planes, suitcases — with the website shown only in some shots.
// Web clip times are seconds in public/web/zen-web.mp4; focus points are pixels of that 1902×970 recording.
import React from "react";
import cotizarVoice from "../voiceover-zen-cotizar.json";
import crucerosVoice from "../voiceover-zen-cruceros.json";
import cartagenaVoice from "../voiceover-zen-cartagena.json";
import personasVoice from "../voiceover-zen-personas.json";
import { makeMarathonVideo, Shot } from "./MarathonTemplate";
import { PLACES, VIEWS } from "./MapShot";
import {
  AdvisorChat,
  BeachBoat,
  CruiseScene,
  FoodPlate,
  Fortress,
  Packing,
  PlanIcons,
  RobotFrustration,
  Takeoff,
  TravelGroup,
} from "./Scenes";

const RATE = 1; // voices are under 35 s, so they play at natural speed

const scene = (C: React.FC, weight = 1): Shot => ({ kind: "scene", C, weight });

const mapToCartagena: Shot = {
  kind: "map",
  map: { from: VIEWS.world, to: VIEWS.colombia, route: [PLACES.medellin, PLACES.cartagena], highlight: ["Colombia"] },
};

const BeachPlain: React.FC = () => <BeachBoat />;
const BeachIslands: React.FC = () => <BeachBoat label="Islas del Rosario y Barú" />;
const PackingDefault: React.FC = () => <Packing />;
const ChatDefault: React.FC = () => <AdvisorChat />;
const ChatCruise: React.FC = () => <AdvisorChat lines={["¡Hola! 🚢", "Queremos un crucero en familia", "Te ayudo a elegir el barco y la ruta ✨"]} />;
const GroupCruise: React.FC = () => <TravelGroup label="En pareja, en familia o en grupo" />;
const GroupAlong: React.FC = () => <TravelGroup label="Te acompañamos de principio a fin" />;

export const ZenCotizar = makeMarathonVideo({
  voice: cotizarVoice,
  voiceFolder: "zen-cotizar",
  label: "Cotiza tu viaje",
  rate: RATE,
  steps: [
    {
      name: "Gancho",
      shots: [scene(RobotFrustration), { kind: "web", clip: { from: 0, to: 4, start: { x: 420, y: 330, zoom: 1.3 }, end: { x: 1350, y: 420, zoom: 1.15 } } }],
    },
    {
      name: "Buscar",
      shots: [
        { kind: "web", weight: 1.1, clip: { from: 21.5, to: 25.5, start: { x: 560, y: 470, zoom: 1.2 }, end: { x: 480, y: 580, zoom: 1.4 }, cursor: { x: 470, y: 612, zoom: 1 } } },
        mapToCartagena,
      ],
    },
    { name: "Destino", shots: [scene(Fortress), scene(BeachPlain), scene(FoodPlate)] },
    {
      name: "Formulario",
      shots: [{ kind: "web", clip: { from: 40, to: 43, start: { x: 640, y: 520, zoom: 1.12 }, end: { x: 700, y: 700, zoom: 1.25 } } }, scene(PackingDefault)],
    },
    { name: "Propuesta", shots: [scene(ChatDefault), scene(Takeoff)] },
    { name: "Contacto" },
  ],
});

export const ZenCruceros = makeMarathonVideo({
  voice: crucerosVoice,
  voiceFolder: "zen-cruceros",
  label: "Cruceros",
  rate: RATE,
  steps: [
    {
      name: "Gancho",
      shots: [
        scene(CruiseScene),
        { kind: "map", map: { from: VIEWS.americas, to: VIEWS.caribe, route: [PLACES.medellin, PLACES.caribe], highlight: ["Colombia"] } },
      ],
    },
    {
      name: "El barco es tu hotel",
      shots: [{ kind: "web", clip: { from: 9.5, to: 12, start: { x: 1300, y: 400, zoom: 1.2 }, end: { x: 1650, y: 380, zoom: 1.5 } } }, scene(FoodPlate), scene(PlanIcons)],
    },
    {
      name: "Asesoría",
      shots: [scene(ChatCruise), scene(GroupCruise), { kind: "web", clip: { from: 9.8, to: 11.5, start: { x: 460, y: 300, zoom: 1.25 }, end: { x: 480, y: 400, zoom: 1.4 } } }],
    },
    {
      name: "Grupos",
      shots: [{ kind: "web", clip: { from: 10, to: 11.8, start: { x: 520, y: 500, zoom: 1.3 }, end: { x: 560, y: 560, zoom: 1.45 } } }, scene(CruiseScene)],
    },
    { name: "Contacto" },
  ],
});

export const ZenCartagena = makeMarathonVideo({
  voice: cartagenaVoice,
  voiceFolder: "zen-cartagena",
  label: "Lo imperdible de Cartagena",
  rate: RATE,
  steps: [
    {
      name: "Gancho",
      shots: [{ ...mapToCartagena, weight: 1.5 }, { kind: "web", clip: { from: 31.6, to: 31.7, still: true, start: { x: 700, y: 300, zoom: 1.1 }, end: { x: 560, y: 380, zoom: 1.3 } } }],
    },
    {
      name: "Castillo",
      shots: [scene(Fortress), { kind: "web", clip: { from: 32, to: 33.8, start: { x: 700, y: 560, zoom: 1.15 }, end: { x: 420, y: 640, zoom: 1.45 } } }, scene(Takeoff)],
    },
    {
      name: "Islas",
      shots: [scene(BeachIslands), { kind: "web", clip: { from: 27.6, to: 29.4, start: { x: 600, y: 520, zoom: 1.3 }, end: { x: 600, y: 520, zoom: 1.5 } } }],
    },
    {
      name: "Comida",
      shots: [scene(FoodPlate), { kind: "web", clip: { from: 32, to: 33.8, start: { x: 950, y: 620, zoom: 1.2 }, end: { x: 1500, y: 640, zoom: 1.45 } } }],
    },
    {
      name: "Plan",
      shots: [scene(PlanIcons), { kind: "web", clip: { from: 34, to: 36.5, start: { x: 430, y: 620, zoom: 1.3 }, end: { x: 1550, y: 450, zoom: 1.25 } } }],
    },
    { name: "Contacto" },
  ],
});

export const ZenPersonas = makeMarathonVideo({
  voice: personasVoice,
  voiceFolder: "zen-personas",
  label: "Atención 100% humana",
  rate: RATE,
  steps: [
    { name: "Gancho", shots: [scene(RobotFrustration)] },
    {
      name: "Personas",
      shots: [{ kind: "web", clip: { from: 5.6, to: 7.6, start: { x: 950, y: 380, zoom: 1.1 }, end: { x: 950, y: 330, zoom: 1.12 } } }, scene(ChatDefault)],
    },
    { name: "Acompañamiento", shots: [scene(GroupAlong), scene(Takeoff)] },
    {
      name: "Asesor",
      shots: [
        { kind: "web", clip: { from: 12, to: 12.1, still: true, start: { x: 1300, y: 480, zoom: 1.15 }, end: { x: 1500, y: 700, zoom: 1.35 }, cursor: { x: 1625, y: 880, zoom: 1 } } },
        { kind: "map", map: { from: VIEWS.world, to: VIEWS.americas, route: [PLACES.medellin, PLACES.cartagena], highlight: ["Colombia"] } },
      ],
    },
    { name: "Contacto" },
  ],
});
