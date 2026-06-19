import { describe, it, expect } from "vitest";
import { volumeByDistance, findNearestRealm } from "./proximity";

describe("proximity", () => {
  it("volume is 1 at distance 0", () => {
    expect(volumeByDistance(0)).toBe(1);
  });

  it("volume approaches 0 at large distance", () => {
    expect(volumeByDistance(500)).toBeLessThan(0.05);
  });

  it("finds music realm when camera is near music landmark", () => {
    const realms = [
      { id: "music" as const, position: [-250, 12, -180] as [number, number, number] },
      { id: "art" as const, position: [0, 18, -350] as [number, number, number] },
      { id: "code" as const, position: [250, 10, -180] as [number, number, number] },
    ];
    const nearest = findNearestRealm([-240, 5, -170], realms, 150);
    expect(nearest).toBe("music");
  });

  it("returns null when all realms are far", () => {
    const realms = [
      { id: "music" as const, position: [-250, 12, -180] as [number, number, number] },
    ];
    expect(findNearestRealm([0, 5, 100], realms, 150)).toBeNull();
  });
});