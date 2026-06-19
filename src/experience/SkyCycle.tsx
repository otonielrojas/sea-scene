import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { CYCLE_DURATION_SEC } from "@/utils/constants";
import { getSkyBlend } from "@/utils/sky";
import { useWorldStore } from "@/stores/useWorldStore";

export default function SkyCycle() {
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const { scene } = useThree();

  const skyProgress = useWorldStore((s) => s.skyProgress);
  const reducedMotion = useWorldStore((s) => s.reducedMotion);
  const setSkyProgress = useWorldStore((s) => s.setSkyProgress);
  const setSkyPhase = useWorldStore((s) => s.setSkyPhase);

  useFrame((_, delta) => {
    let progress = skyProgress;
    if (reducedMotion) {
      progress = 0.55;
      if (skyProgress !== 0.55) setSkyProgress(0.55);
    } else {
      progress = (skyProgress + delta / CYCLE_DURATION_SEC) % 1;
      setSkyProgress(progress);
    }

    const blend = getSkyBlend(progress);

    if (ambientRef.current) {
      ambientRef.current.intensity = blend.ambientIntensity;
    }
    if (sunRef.current) {
      sunRef.current.intensity = blend.directionalIntensity;
      sunRef.current.position.set(...blend.sunPosition);
    }

    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.set(blend.fogColor);
      scene.fog.density = blend.fogDensity;
    }

    scene.background = new THREE.Color(blend.fogColor);

    setSkyPhase(blend.phase, blend.label);
  });

  const phase = useWorldStore((s) => s.skyPhase);

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.3} />
      <directionalLight ref={sunRef} position={[120, 6, 60]} intensity={0.45} />
      {phase === "night" && (
        <Stars radius={300} depth={60} count={3000} factor={4} saturation={0} fade speed={0.5} />
      )}
    </>
  );
}