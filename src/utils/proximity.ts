import type { RealmId } from "@/types";

export function volumeByDistance(distance: number, maxDist = 400): number {
  const clamped = Math.max(0, Math.min(distance, maxDist));
  return 1 - clamped / maxDist;
}

export function findNearestRealm(
  cameraPos: [number, number, number],
  realms: { id: RealmId; position: [number, number, number] }[],
  threshold: number
): RealmId | null {
  let best: RealmId | null = null;
  let bestDist = Infinity;
  for (const realm of realms) {
    const dx = cameraPos[0] - realm.position[0];
    const dy = cameraPos[1] - realm.position[1];
    const dz = cameraPos[2] - realm.position[2];
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (dist < bestDist) {
      bestDist = dist;
      best = realm.id;
    }
  }
  return bestDist <= threshold ? best : null;
}