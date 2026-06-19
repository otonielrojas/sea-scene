import type { RealmConfig, SkyPhaseConfig } from "@/types";

export const CYCLE_DURATION_SEC = 480; // 8 minutes
export const DRIFT_SPEED = 0.003; // spline progress per frame at 60fps
export const STEER_MAX_RAD = (15 * Math.PI) / 180;
export const STEER_LERP = 0.02;
export const PROXIMITY_THRESHOLD = 150;
export const CAMERA_HEIGHT = 5;
export const INTRO_STORAGE_KEY = "sea-scene-intro-seen";

export const SKY_PHASES: SkyPhaseConfig[] = [
  { id: "pre-dawn", label: "Pre-Dawn", start: 0, fogColor: "#3a3d5c", fogDensity: 0.02, sunPosition: [-30, 2, -20], ambientIntensity: 0.15, directionalIntensity: 0.1 },
  { id: "sunrise", label: "Sunrise", start: 0.1, fogColor: "#6b5a4e", fogDensity: 0.014, sunPosition: [80, 8, -40], ambientIntensity: 0.25, directionalIntensity: 0.5 },
  { id: "overcast", label: "Overcast Day", start: 0.3, fogColor: "#8a9099", fogDensity: 0.012, sunPosition: [100, 40, 20], ambientIntensity: 0.35, directionalIntensity: 0.3 },
  { id: "golden-hour", label: "Golden Hour", start: 0.55, fogColor: "#9a7a5a", fogDensity: 0.013, sunPosition: [120, 6, 60], ambientIntensity: 0.3, directionalIntensity: 0.45 },
  { id: "dusk", label: "Dusk", start: 0.75, fogColor: "#5a4060", fogDensity: 0.016, sunPosition: [-100, 4, 80], ambientIntensity: 0.2, directionalIntensity: 0.25 },
  { id: "night", label: "Nightfall", start: 0.88, fogColor: "#1a2035", fogDensity: 0.018, sunPosition: [-60, 30, 40], ambientIntensity: 0.08, directionalIntensity: 0.05 },
];

export const REALMS: RealmConfig[] = [
  { id: "music", label: "Music", position: [-250, 12, -180], color: "#D4A574", hudIcon: "♪", audioPath: "/audio/music-stem.wav" },
  { id: "art", label: "Art", position: [0, 18, -350], color: "#8FA68E", hudIcon: "◈", audioPath: "/audio/art-stem.wav" },
  { id: "code", label: "Code", position: [250, 10, -180], color: "#5BA4B5", hudIcon: "⟨/⟩", audioPath: "/audio/code-stem.wav" },
];

// Catmull-Rom control points along the shoreline (x, y, z)
export const SPLINE_POINTS: [number, number, number][] = [
  [-120, 0, 40],
  [-80, 0, 20],
  [-40, 0, 0],
  [0, 0, -10],
  [40, 0, 0],
  [80, 0, 20],
  [120, 0, 40],
  [100, 0, 60],
  [-100, 0, 60],
];