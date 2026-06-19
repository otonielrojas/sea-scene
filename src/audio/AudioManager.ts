import { Howl, Howler } from "howler";
import { REALMS } from "@/utils/constants";
import { volumeByDistance } from "@/utils/proximity";
import type { RealmId } from "@/types";

const OCEAN_BED_VOLUME = 0.15;

class AudioManager {
  private static instance: AudioManager | null = null;
  private unlocked = false;
  private readonly oceanBed: Howl;
  private readonly stems: Record<RealmId, Howl>;

  private constructor() {
    this.oceanBed = new Howl({
      src: ["/audio/ocean-bed.wav"],
      loop: true,
      volume: 0,
    });

    this.stems = Object.fromEntries(
      REALMS.map((realm) => [
        realm.id,
        new Howl({
          src: [realm.audioPath],
          loop: true,
          volume: 0,
        }),
      ])
    ) as Record<RealmId, Howl>;
  }

  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  unlock(): void {
    if (this.unlocked) return;
    this.unlocked = true;
    void Howler.ctx?.resume();
    this.oceanBed.play();
    for (const stem of Object.values(this.stems)) {
      stem.play();
    }
  }

  setMuted(muted: boolean): void {
    Howler.mute(muted);
  }

  updateVolumes(cameraPos: [number, number, number], masterVolume: number): void {
    this.oceanBed.volume(OCEAN_BED_VOLUME * masterVolume);

    for (const realm of REALMS) {
      const dx = cameraPos[0] - realm.position[0];
      const dy = cameraPos[1] - realm.position[1];
      const dz = cameraPos[2] - realm.position[2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const vol = volumeByDistance(dist) * masterVolume;
      this.stems[realm.id].volume(vol);
    }
  }
}

export default AudioManager;