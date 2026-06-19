export type RealmId = "music" | "art" | "code";

export type SkyPhase =
  | "pre-dawn"
  | "sunrise"
  | "overcast"
  | "golden-hour"
  | "dusk"
  | "night";

export interface RealmConfig {
  id: RealmId;
  label: string;
  position: [number, number, number];
  color: string;
  hudIcon: string;
  audioPath: string;
}

export interface SkyPhaseConfig {
  id: SkyPhase;
  label: string;
  start: number; // 0–1 progress within cycle
  fogColor: string;
  fogDensity: number;
  sunPosition: [number, number, number];
  ambientIntensity: number;
  directionalIntensity: number;
}