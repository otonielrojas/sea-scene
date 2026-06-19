import * as THREE from "three";

export function getSplinePoint(
  points: [number, number, number][],
  t: number
): [number, number, number] {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    true,
    "catmullrom",
    0.5
  );
  const p = curve.getPoint(t);
  return [p.x, p.y, p.z];
}

export function getSplineTangent(
  points: [number, number, number][],
  t: number
): [number, number, number] {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    true,
    "catmullrom",
    0.5
  );
  const p = curve.getTangent(t).normalize();
  return [p.x, p.y, p.z];
}

export function findNearestSplineT(
  points: [number, number, number][],
  position: [number, number, number],
  samples = 100
): number {
  let bestT = 0;
  let bestDist = Infinity;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const p = getSplinePoint(points, t);
    const dx = p[0] - position[0];
    const dz = p[2] - position[2];
    const dist = dx * dx + dz * dz;
    if (dist < bestDist) {
      bestDist = dist;
      bestT = t;
    }
  }
  return bestT;
}