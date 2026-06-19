import * as THREE from "three";
import { SKY_PHASES } from "@/utils/constants";
import type { SkyPhase, SkyPhaseConfig } from "@/types";

export interface SkyBlend {
  fogColor: string;
  fogDensity: number;
  sunPosition: [number, number, number];
  ambientIntensity: number;
  directionalIntensity: number;
  phase: SkyPhase;
  label: string;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpColor(a: string, b: string, t: number): string {
  const ca = new THREE.Color(a);
  const cb = new THREE.Color(b);
  ca.lerp(cb, t);
  return `#${ca.getHexString()}`;
}

function lerpPhase(from: SkyPhaseConfig, to: SkyPhaseConfig, t: number): Omit<SkyBlend, "phase" | "label"> {
  return {
    fogColor: lerpColor(from.fogColor, to.fogColor, t),
    fogDensity: lerp(from.fogDensity, to.fogDensity, t),
    sunPosition: [
      lerp(from.sunPosition[0], to.sunPosition[0], t),
      lerp(from.sunPosition[1], to.sunPosition[1], t),
      lerp(from.sunPosition[2], to.sunPosition[2], t),
    ],
    ambientIntensity: lerp(from.ambientIntensity, to.ambientIntensity, t),
    directionalIntensity: lerp(from.directionalIntensity, to.directionalIntensity, t),
  };
}

export function getSkyBlend(progress: number): SkyBlend {
  let fromIdx = 0;
  for (let i = SKY_PHASES.length - 1; i >= 0; i--) {
    if (progress >= SKY_PHASES[i].start) {
      fromIdx = i;
      break;
    }
  }

  const from = SKY_PHASES[fromIdx];
  const to = SKY_PHASES[(fromIdx + 1) % SKY_PHASES.length];

  let rangeStart = from.start;
  let rangeEnd = to.start;
  if (rangeEnd <= rangeStart) rangeEnd += 1;

  let localProgress = progress;
  if (localProgress < rangeStart) localProgress += 1;

  const t = Math.max(0, Math.min(1, (localProgress - rangeStart) / (rangeEnd - rangeStart)));
  const blended = lerpPhase(from, to, t);
  const phase = t < 0.5 ? from.id : to.id;
  const label = t < 0.5 ? from.label : to.label;

  return { ...blended, phase, label };
}