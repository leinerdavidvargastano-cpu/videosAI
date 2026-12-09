// Physics with Rapier (the engine behind @react-three/rapier): the bookings that pile up on the
// traveller's desk. Remotion renders frames out of order and in several tabs, so the world is not
// left running on the clock: it is simulated once, from frame 0 with a fixed step (1/30 s), and
// every body's position is stored per frame. Each shot then just reads frame N, so it is the same
// in every render and two camera angles can show the same fall.
import React, { useEffect, useMemo, useState } from "react";
import RAPIER from "@dimforge/rapier3d-compat";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { Stage, Toy, V3 } from "../../tanosoft/led/kit3d";
import { ZEN } from "../brand";

export type Drop = { at: number; kind: "card" | "small"; label?: string; color: string; ink?: string; icon?: string; x: number; z: number; seed: number };
type Pose = [number, number, number, number, number, number, number]; // x y z qx qy qz qw
type Sim = Pose[][]; // [frame][body]

const TABLE_Y = 1.0;
const SIZE = { card: [1.9, 0.1, 1.25] as V3, small: [0.62, 0.07, 0.42] as V3 };

const simulate = async (drops: Drop[], frames: number): Promise<Sim> => {
  await RAPIER.init();
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
  world.timestep = 1 / 30;
  world.createCollider(RAPIER.ColliderDesc.cuboid(30, 0.05, 30).setTranslation(0, -0.05, 0)); // floor
  world.createCollider(RAPIER.ColliderDesc.cuboid(2.6, 0.08, 1.6).setTranslation(0, TABLE_Y - 0.08, 0).setFriction(0.9)); // desk top
  const bodies: (RAPIER.RigidBody | null)[] = drops.map(() => null);
  const out: Sim = [];
  for (let f = 0; f < frames; f++) {
    drops.forEach((d, i) => {
      if (d.at !== f) return;
      const r = (k: number) => Math.sin(d.seed * 12.9898 + k * 78.233) * 0.5; // fixed pseudo-random, -0.5..0.5
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(r(1) * 1.2, r(2) * 3, r(3) * 1.2));
      const body = world.createRigidBody(
        RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(d.x, 5.5 + r(4), d.z)
          .setRotation({ x: q.x, y: q.y, z: q.z, w: q.w })
          .setLinvel(r(5) * 1.5, -2, r(6) * 1.5)
          .setAngvel({ x: r(7) * 4, y: r(8) * 4, z: r(9) * 4 }),
      );
      const s = SIZE[d.kind];
      world.createCollider(RAPIER.ColliderDesc.cuboid(s[0] / 2, s[1] / 2, s[2] / 2).setRestitution(0.25).setFriction(0.7).setDensity(d.kind === "card" ? 2 : 1), body);
      bodies[i] = body;
    });
    world.step();
    out.push(
      bodies.map((b) => {
        if (!b) return [0, -50, 0, 0, 0, 0, 1];
        const t = b.translation();
        const q = b.rotation();
        return [t.x, t.y, t.z, q.x, q.y, q.z, q.w];
      }),
    );
  }
  return out;
};

const cache = new Map<string, Sim>();
const useSim = (drops: Drop[], frames: number) => {
  const key = JSON.stringify([drops, frames]);
  const [sim, setSim] = useState<Sim | null>(() => cache.get(key) ?? null);
  const [handle] = useState(() => (cache.has(key) ? null : delayRender("Simulando la física con Rapier")));
  useEffect(() => {
    if (cache.has(key) || handle === null) return;
    simulate(drops, frames).then((s) => {
      cache.set(key, s);
      setSim(s);
      continueRender(handle);
    });
  }, [key, drops, frames, handle]);
  return sim;
};

// Label printed on top of a card (a canvas texture, so no font files are needed in three.js).
const labelTexture = (text: string, icon: string, bg: string, ink: string) => {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 336;
  const g = c.getContext("2d")!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 512, 336);
  g.fillStyle = "rgba(255,255,255,0.18)";
  g.fillRect(0, 250, 512, 86);
  g.font = "120px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
  g.textAlign = "center";
  g.fillText(icon, 256, 150);
  g.fillStyle = ink;
  g.font = "800 70px 'Segoe UI', Arial, sans-serif";
  g.fillText(text, 256, 312);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};

const Body: React.FC<{ d: Drop; p: Pose }> = ({ d, p }) => {
  const s = SIZE[d.kind];
  const tex = useMemo(() => (d.label ? labelTexture(d.label, d.icon ?? "", d.color, d.ink ?? "#FFFFFF") : null), [d]);
  return (
    <mesh position={[p[0], p[1], p[2]]} quaternion={new THREE.Quaternion(p[3], p[4], p[5], p[6])}>
      <boxGeometry args={s} />
      {[0, 1, 2, 3, 4, 5].map((k) =>
        k === 2 && tex ? (
          <meshStandardMaterial key={k} attach={`material-${k}`} map={tex} roughness={0.5} />
        ) : (
          <meshStandardMaterial key={k} attach={`material-${k}`} color={k === 2 || k === 3 ? d.color : "#F4F1EA"} roughness={0.6} />
        ),
      )}
    </mesh>
  );
};

// The desk, the traveller behind it and every booking that falls on it.
export const BookingPile: React.FC<{ drops: Drop[]; frames: number; offset: number; cam: V3; look: V3; camTo?: V3; fov?: number; len?: number }> = ({ drops, frames, offset, cam, look, camTo, fov = 42, len = 60 }) => {
  const f = useCurrentFrame();
  const sim = useSim(drops, frames);
  const n = Math.min(frames - 1, Math.max(0, f + offset));
  const t = Math.min(1, f / len);
  const c: V3 = camTo ? [cam[0] + (camTo[0] - cam[0]) * t, cam[1] + (camTo[1] - cam[1]) * t, cam[2] + (camTo[2] - cam[2]) * t] : cam;
  const buried = sim ? sim[n].filter((p) => p[1] > TABLE_Y).length : 0;
  return (
    <Stage cam={c} look={look} fov={fov} floor="#6B4A35" ambient={0.9}>
      <Toy position={[0, 0, -2.3]} shirt={ZEN.green} mood={buried > 8 ? "shock" : "sad"} anim={buried > 8 ? "shake" : "idle"} skin="#EBC29C" hair="#3A2618" scale={1.25} />
      {/* desk */}
      <mesh position={[0, TABLE_Y - 0.08, 0]}>
        <boxGeometry args={[5.2, 0.16, 3.2]} />
        <meshStandardMaterial color="#C58A5A" roughness={0.7} />
      </mesh>
      {[-2.4, 2.4].map((x) =>
        [-1.4, 1.4].map((z) => (
          <mesh key={`${x}${z}`} position={[x, (TABLE_Y - 0.16) / 2, z]}>
            <boxGeometry args={[0.14, TABLE_Y - 0.16, 0.14]} />
            <meshStandardMaterial color="#5A3B28" />
          </mesh>
        )),
      )}
      {/* a laptop with too many tabs, at the back of the desk */}
      <group position={[1.5, TABLE_Y, -0.9]} rotation={[0, -0.35, 0]}>
        <mesh position={[0, 0.03, 0]}>
          <boxGeometry args={[1.3, 0.06, 0.9]} />
          <meshStandardMaterial color="#B9BDC4" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.48, -0.44]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[1.3, 0.85, 0.04]} />
          <meshStandardMaterial color="#1D2430" emissive="#4A7BD0" emissiveIntensity={0.5} />
        </mesh>
      </group>
      {sim ? drops.map((d, i) => <Body key={i} d={d} p={sim[n][i]} />) : null}
    </Stage>
  );
};
