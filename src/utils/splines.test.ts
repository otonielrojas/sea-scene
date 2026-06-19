import { describe, it, expect } from "vitest";
import { getSplinePoint, getSplineTangent } from "./splines";
import { SPLINE_POINTS } from "./constants";

describe("splines", () => {
  it("returns start point at t=0", () => {
    const p = getSplinePoint(SPLINE_POINTS, 0);
    expect(p[0]).toBeCloseTo(SPLINE_POINTS[0][0]);
    expect(p[2]).toBeCloseTo(SPLINE_POINTS[0][2]);
  });

  it("returns a point within bounds at t=0.5", () => {
    const p = getSplinePoint(SPLINE_POINTS, 0.5);
    expect(p[0]).toBeGreaterThan(-150);
    expect(p[0]).toBeLessThan(150);
  });

  it("tangent points roughly along +X at start", () => {
    const t = getSplineTangent(SPLINE_POINTS, 0);
    expect(t[0]).toBeGreaterThan(0);
  });
});