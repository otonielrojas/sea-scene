import { create } from "zustand";

interface AudioState {
  audioUnlocked: boolean;
  isMuted: boolean;
  masterVolume: number;
  unlock: () => void;
  toggleMute: () => void;
}

export const useAudioStore = create<AudioState>((set, get) => ({
  audioUnlocked: false,
  isMuted: false,
  masterVolume: 0.6,
  unlock: () => set({ audioUnlocked: true }),
  toggleMute: () => set({ isMuted: !get().isMuted }),
}));