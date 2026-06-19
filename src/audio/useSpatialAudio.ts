import { useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import AudioManager from "./AudioManager";
import { useAudioStore } from "@/stores/useAudioStore";

export function useSpatialAudio() {
  const audioUnlocked = useAudioStore((s) => s.audioUnlocked);
  const isMuted = useAudioStore((s) => s.isMuted);
  const masterVolume = useAudioStore((s) => s.masterVolume);

  useEffect(() => {
    if (audioUnlocked) AudioManager.getInstance().unlock();
  }, [audioUnlocked]);

  useEffect(() => {
    AudioManager.getInstance().setMuted(isMuted);
  }, [isMuted]);

  useFrame(({ camera }) => {
    if (!audioUnlocked) return;
    AudioManager.getInstance().updateVolumes(
      [camera.position.x, camera.position.y, camera.position.z],
      masterVolume
    );
  });
}