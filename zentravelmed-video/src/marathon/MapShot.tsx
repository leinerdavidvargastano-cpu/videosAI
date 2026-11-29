import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { geoInterpolate, geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-50m.json";
import { sans } from "../fonts";
import { ZEN } from "./brand";

// Real country borders (Natural Earth 1:50m via world-atlas), projected with d3-geo.
const topo = world as unknown as Topology;
const countries = feature(topo, topo.objects.countries) as unknown as FeatureCollection<Geometry, { name: string }>;

export type Place = { name: string; lon: number; lat: number };
export type View = { lon: number; lat: number; scale: number };

export const PLACES = {
  medellin: { name: "Medellín", lon: -75.57, lat: 6.24 },
  cartagena: { name: "Cartagena", lon: -75.51, lat: 10.39 },
  tokio: { name: "Tokio", lon: 139.69, lat: 35.69 },
  caribe: { name: "Caribe", lon: -70.5, lat: 15.5 },
} satisfies Record<string, Place>;

export const VIEWS = {
  world: { lon: 10, lat: 20, scale: 165 },
  americas: { lon: -75, lat: 10, scale: 520 },
  colombia: { lon: -75.2, lat: 8.3, scale: 5200 },
  caribe: { lon: -72, lat: 13, scale: 1500 },
  japonRoute: { lon: -150, lat: 25, scale: 210 }, // Pacific-centred: the Medellín–Tokio route crosses the Pacific
} satisfies Record<string, View>;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// A small airliner seen from above, nose pointing right (rotated along the route).
const PlaneTop: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ overflow: "visible" }}>
    <path
      d="M46 0 L30 -5 L6 -6 L-8 -40 L-18 -40 L-12 -6 L-30 -6 L-38 -18 L-44 -18 L-40 0 L-44 18 L-38 18 L-30 6 L-12 6 L-18 40 L-8 40 L6 6 L30 5 Z"
      fill={color}
      stroke="#0B2E1A"
      strokeWidth={3}
    />
  </svg>
);

// Zooms from one view to another, highlights countries, pins the places and flies a plane
// from the first place to the last. `frames` is the shot length.
export const MapShot: React.FC<{
  frames: number;
  from: View;
  to: View;
  route: Place[]; // first = origin, last = destination
  highlight?: string[]; // country names to color, e.g. ["Colombia"]
  title?: string;
}> = ({ frames, from, to, route, highlight = [], title }) => {
  const frame = useCurrentFrame();
  const zoomT = interpolate(frame, [0, frames * 0.45], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.2, 1) });
  // Interpolate the scale in log space so the zoom feels even.
  const scale = Math.exp(Math.log(from.scale) + (Math.log(to.scale) - Math.log(from.scale)) * zoomT);
  const lon = from.lon + (to.lon - from.lon) * zoomT;
  const lat = from.lat + (to.lat - from.lat) * zoomT;
  // Rotate the globe to the view longitude (instead of shifting) so routes across the Pacific stay whole.
  const projection = geoMercator().rotate([-lon, 0]).center([0, lat]).scale(scale).translate([540, 860]);
  const path = geoPath(projection);

  const flyT = interpolate(frame, [frames * 0.35, frames * 0.9], [0, 1], { ...clamp, easing: Easing.bezier(0.45, 0, 0.55, 1) });
  const a = route[0];
  const b = route[route.length - 1];
  const arc = geoInterpolate([a.lon, a.lat], [b.lon, b.lat]);
  const steps = 60;
  const trail: [number, number][] = [];
  for (let i = 0; i <= steps * flyT; i++) {
    const p = projection(arc(i / steps));
    if (p) trail.push(p as [number, number]);
  }
  const here = projection(arc(flyT)) ?? [540, 860];
  const ahead = projection(arc(Math.min(1, flyT + 0.02))) ?? here;
  const angle = (Math.atan2(ahead[1] - here[1], ahead[0] - here[0]) * 180) / Math.PI;

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #1C5A7A 0%, #0B2F45 75%)", fontFamily: sans }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* graticule-like latitude lines */}
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={0} x2={1080} y1={i * 160} y2={i * 160} stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
        ))}
        {countries.features.map((f, i) => (
          <path
            key={i}
            d={path(f) ?? undefined}
            fill={highlight.includes(f.properties.name) ? ZEN.lime : "#2F8A55"}
            stroke="#0F3D22"
            strokeWidth={highlight.includes(f.properties.name) ? 3 : 1.2}
          />
        ))}
        {trail.length > 1 && (
          <polyline points={trail.map((p) => p.join(",")).join(" ")} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeDasharray="2 18" strokeLinecap="round" />
        )}
      </svg>
      {route.map((p, i) => {
        const xy = projection([p.lon, p.lat]);
        if (!xy) return null;
        const at = i === 0 ? frames * 0.3 : frames * 0.85;
        const show = interpolate(frame, [at, at + 10], [0, 1], { ...clamp, easing: Easing.spring({ damping: 9 }) });
        const isDest = i === route.length - 1;
        return (
          <div key={p.name} style={{ position: "absolute", left: xy[0], top: xy[1], opacity: show, scale: String(0.3 + 0.7 * show) }}>
            {isDest && (
              <div
                style={{
                  position: "absolute",
                  left: -70,
                  top: -70,
                  width: 140,
                  height: 140,
                  borderRadius: 70,
                  border: `6px solid ${ZEN.lime}`,
                  scale: String(0.6 + ((frame % 24) / 24) * 0.8),
                  opacity: 1 - (frame % 24) / 24,
                }}
              />
            )}
            <div style={{ position: "absolute", left: -18, top: -18, width: 36, height: 36, borderRadius: 18, background: isDest ? "#E53935" : "#FFFFFF", border: "6px solid #0B2E1A" }} />
            <div
              style={{
                position: "absolute",
                // Near the right edge the label goes to the left of the pin so it stays on screen.
                ...(xy[0] > 720 ? { right: 30 } : { left: 30 }),
                top: -34,
                whiteSpace: "nowrap",
                background: isDest ? ZEN.lime : "#FFFFFF",
                color: "#0B2E1A",
                fontWeight: 900,
                fontSize: isDest ? 54 : 40,
                padding: "6px 22px",
                borderRadius: 999,
                boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
              }}
            >
              {isDest ? "📍 " : ""}
              {p.name}
            </div>
          </div>
        );
      })}
      {flyT > 0 && flyT < 1 && (
        <div style={{ position: "absolute", left: here[0] - 45, top: here[1] - 45, rotate: `${angle}deg` }}>
          <PlaneTop size={90} color="#FFFFFF" />
        </div>
      )}
      {title && (
        <div
          style={{
            position: "absolute",
            top: 300,
            left: 0,
            right: 0,
            textAlign: "center",
            color: "#FFFFFF",
            fontWeight: 900,
            fontSize: 64,
            textShadow: "0 8px 24px rgba(0,0,0,0.6)",
            opacity: interpolate(frame, [4, 12], [0, 1], clamp),
          }}
        >
          {title}
        </div>
      )}
    </AbsoluteFill>
  );
};
