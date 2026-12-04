// Samples the Natural Earth 50m land polygons (public domain, via world-atlas) on an
// equal-area-ish grid and writes the land hits as [lat, lon, ...] for the globe.
// Run: node scripts/gen-land-dots.mjs   (output is committed, so the client never ships TopoJSON)
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const topo = JSON.parse(readFileSync(new URL("../node_modules/world-atlas/land-50m.json", import.meta.url)));
const land = feature(topo, topo.objects.land);

const STEP = 1.15; // degrees of latitude between rows
const out = [];
for (let lat = -88; lat <= 88; lat += STEP) {
  const circ = Math.max(1, Math.round((360 / STEP) * Math.cos((lat * Math.PI) / 180)));
  for (let i = 0; i < circ; i++) {
    const lon = -180 + (i / circ) * 360 + (lat / STEP) * 0.37; // small shear so rows don't line up
    const l = ((lon + 180) % 360) - 180;
    if (geoContains(land, [l, lat])) out.push(Math.round(lat * 100) / 100, Math.round(l * 100) / 100);
  }
}
writeFileSync(new URL("../src/content/land-dots.json", import.meta.url), JSON.stringify(out));
console.log(`land dots: ${out.length / 2}`);
