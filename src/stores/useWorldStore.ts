import { create } from "zustand";
import type { RealmId, SkyPhase } from "@/types";

interface WorldState {
  wanderMode: boolean;
  skyProgress: number;
  skyPhase: SkyPhase;
  skyPhaseLabel: string;
  nearestRealm: RealmId | null;
  steerOffset: number;
  targetSteerOffset: number;
  splineProgress: number;
  introComplete: boolean;
  reducedMotion: boolean;

  setWanderMode: (v: boolean) => void;
  setSkyProgress: (v: number) => void;
  setSkyPhase: (phase: SkyPhase, label: string) => void;
  setNearestRealm: (realm: RealmId | null) => void;
  setTargetSteer: (v: number) => void;
  tickSteer: () => void;
  setSplineProgress: (v: number) => void;
  advanceSpline: (delta: number) => void;
  setIntroComplete: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
}

export const useWorldStore = create<WorldState>((set, get) => ({
  wanderMode: false,
  skyProgress: 0.55, // start at golden hour
  skyPhase: "golden-hour",
  skyPhaseLabel: "Golden Hour",
  nearestRealm: null,
  steerOffset: 0,
  targetSteerOffset: 0,
  splineProgress: 0,
  introComplete: false,
  reducedMotion: false,

  setWanderMode: (v) => set({ wanderMode: v }),
  setSkyProgress: (v) => set({ skyProgress: v }),
  setSkyPhase: (phase, label) => set({ skyPhase: phase, skyPhaseLabel: label }),
  setNearestRealm: (realm) => set({ nearestRealm: realm }),
  setTargetSteer: (v) => set({ targetSteerOffset: v }),
  tickSteer: () => {
    const { steerOffset, targetSteerOffset } = get();
    set({ steerOffset: steerOffset + (targetSteerOffset - steerOffset) * 0.02 });
  },
  setSplineProgress: (v) => set({ splineProgress: v }),
  advanceSpline: (delta) => {
    const next = (get().splineProgress + delta) % 1;
    set({ splineProgress: next < 0 ? next + 1 : next });
  },
  setIntroComplete: (v) => set({ introComplete: v }),
  setReducedMotion: (v) => set({ reducedMotion: v }),
}));