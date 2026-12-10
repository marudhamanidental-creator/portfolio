import * as THREE from "three";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";

/**
 * Anatomical mandibular molar built procedurally from an implicit (metaball) field.
 *
 * One field describes the whole tooth. Its iso-surfaces give nested, anatomically
 * concentric layers: the outer surface (enamel on the crown, cementum on the roots)
 * and, at a higher threshold, the dentin core. The pulp chamber and root canals are
 * a separate, finer field. Nothing is downloaded — the model costs no network bytes.
 *
 * Coordinates are normalised 0‥1 inside the marching-cubes volume; y is the long axis.
 */

type Ball = [x: number, y: number, z: number, strength: number];

const C = 0.5;

/** Points along a gently curved root from the neck to the apex. */
function root(fromX: number, toX: number, z: number, top: number, bottom: number, s0: number, s1: number, steps = 14): Ball[] {
  const out: Ball[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const ease = t * t;
    const x = fromX + (toX - fromX) * ease;
    const y = top + (bottom - top) * t;
    out.push([x, y, z, s0 + (s1 - s0) * t]);
  }
  return out;
}

export const OUTER_BALLS: Ball[] = [
  // Crown body — kept low so a central fossa forms between the cusps
  [C, 0.585, C, 0.8],
  [C - 0.06, 0.6, C - 0.045, 0.42],
  [C + 0.06, 0.6, C - 0.045, 0.42],
  [C - 0.06, 0.6, C + 0.045, 0.42],
  [C + 0.06, 0.6, C + 0.045, 0.42],
  // Five cusps (mesiobuccal, distobuccal, distal, mesiolingual, distolingual)
  [C - 0.08, 0.708, C - 0.052, 0.3],
  [C + 0.022, 0.712, C - 0.066, 0.27],
  [C + 0.098, 0.7, C - 0.012, 0.22],
  [C - 0.072, 0.718, C + 0.058, 0.31],
  [C + 0.06, 0.712, C + 0.058, 0.29],
  // Cervical neck, slightly narrower than the crown
  [C, 0.5, C, 0.42],
  [C - 0.05, 0.51, C, 0.28],
  [C + 0.05, 0.51, C, 0.28],
  // Mesial and distal roots, converging slightly towards the apices
  ...root(C - 0.07, C - 0.1, C, 0.47, 0.17, 0.2, 0.05),
  ...root(C + 0.07, C + 0.085, C, 0.47, 0.2, 0.18, 0.045),
];

export const PULP_BALLS: Ball[] = [
  // Pulp chamber with horns rising towards the cusps
  [C, 0.585, C, 0.16],
  [C - 0.045, 0.62, C - 0.03, 0.05],
  [C + 0.045, 0.62, C - 0.03, 0.05],
  [C - 0.045, 0.62, C + 0.03, 0.05],
  [C + 0.045, 0.62, C + 0.03, 0.05],
  // Root canals
  ...root(C - 0.06, C - 0.1, C, 0.55, 0.2, 0.035, 0.008, 16),
  ...root(C + 0.06, C + 0.085, C, 0.55, 0.23, 0.032, 0.008, 16),
];

/** Y (in world units) of the cemento-enamel junction, where enamel meets cementum. */
export const NECK_Y = -0.05;

export type ToothLayers = {
  outer: MarchingCubes;
  dentin: MarchingCubes;
  pulp: MarchingCubes;
};

export function buildTooth(resolution: number, materials: { outer: THREE.Material; dentin: THREE.Material; pulp: THREE.Material }): ToothLayers {
  const make = (balls: Ball[], material: THREE.Material, isolation: number, subtract: number) => {
    const mc = new MarchingCubes(resolution, material, false, false, 120000);
    mc.isolation = isolation;
    mc.reset();
    for (const [x, y, z, s] of balls) mc.addBall(x, y, z, s, subtract);
    mc.update();
    mc.geometry.computeBoundingSphere();
    return mc;
  };
  return {
    outer: make(OUTER_BALLS, materials.outer, 80, 12),
    dentin: make(OUTER_BALLS, materials.dentin, 150, 12),
    pulp: make(PULP_BALLS, materials.pulp, 80, 12),
  };
}
