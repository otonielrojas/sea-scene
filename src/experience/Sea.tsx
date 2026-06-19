import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import waterVert from "./shaders/water.vert?raw";
import waterFrag from "./shaders/water.frag?raw";
import { getSkyBlend } from "@/utils/sky";
import { useWorldStore } from "@/stores/useWorldStore";

export default function Sea() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const reducedMotion = useWorldStore((s) => s.reducedMotion);
  const skyProgress = useWorldStore((s) => s.skyProgress);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSkyColor: { value: new THREE.Color("#9a7a5a") },
      uWaveScale: { value: reducedMotion ? 0 : 1 },
    }),
    [reducedMotion]
  );

  useFrame(({ clock }) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = clock.getElapsedTime();
      matRef.current.uniforms.uWaveScale.value = reducedMotion ? 0 : 1;
      const blend = getSkyBlend(skyProgress);
      matRef.current.uniforms.uSkyColor.value.set(blend.fogColor);
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[2000, 2000, 128, 128]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={waterVert}
        fragmentShader={waterFrag}
      />
    </mesh>
  );
}