import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { REALMS, PROXIMITY_THRESHOLD } from "@/utils/constants";
import { findNearestRealm, volumeByDistance } from "@/utils/proximity";
import { useWorldStore } from "@/stores/useWorldStore";
import type { RealmId } from "@/types";

function useProximityGlow(realmPosition: [number, number, number]) {
  const materials = useRef<THREE.MeshStandardMaterial[]>([]);
  const { camera } = useThree();
  const reducedMotion = useWorldStore((s) => s.reducedMotion);

  const register = (mat: THREE.MeshStandardMaterial | null) => {
    if (mat && !materials.current.includes(mat)) {
      materials.current.push(mat);
    }
  };

  useFrame(() => {
    const dx = camera.position.x - realmPosition[0];
    const dy = camera.position.y - realmPosition[1];
    const dz = camera.position.z - realmPosition[2];
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const intensity = reducedMotion ? 0.2 : 0.2 + volumeByDistance(dist) * 0.8;
    for (const mat of materials.current) {
      mat.emissiveIntensity = intensity;
    }
  });

  return register;
}

function MusicLandmark({
  position,
  color,
  reducedMotion,
}: {
  position: [number, number, number];
  color: string;
  reducedMotion: boolean;
}) {
  const register = useProximityGlow(position);

  return (
    <group position={position}>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 8, 0]}>
        <torusGeometry args={[10, 0.6, 8, 24, Math.PI]} />
        <meshStandardMaterial ref={register} color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>
      {[-4, 0, 4].map((x) => (
        <mesh key={x} position={[x, 10 + Math.sin(x) * 0.5, 0]}>
          <boxGeometry args={[2.5, 4, 0.3]} />
          <meshStandardMaterial ref={register} color={color} emissive={color} emissiveIntensity={0.2} />
        </mesh>
      ))}
      {!reducedMotion && <Sparkles count={40} scale={20} size={2} speed={0.2} color={color} />}
    </group>
  );
}

function ArtLandmark({
  position,
  color,
  reducedMotion,
}: {
  position: [number, number, number];
  color: string;
  reducedMotion: boolean;
}) {
  const register = useProximityGlow(position);

  return (
    <group position={position}>
      <mesh rotation={[0, 0, Math.PI / 2]} scale={[1, 1.6, 1]} position={[0, 12, 0]}>
        <torusGeometry args={[12, 0.5, 8, 24, Math.PI]} />
        <meshStandardMaterial ref={register} color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>
      {[8, 12, 16, 20].map((y, i) => (
        <mesh key={y} position={[(i - 1.5) * 3, y, 0]} rotation={[0, i * 0.3, 0]}>
          <planeGeometry args={[5, 7]} />
          <meshStandardMaterial
            ref={register}
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      {!reducedMotion && <Sparkles count={35} scale={25} size={2.5} speed={0.1} color={color} />}
    </group>
  );
}

function CodeLandmark({
  position,
  color,
  reducedMotion,
}: {
  position: [number, number, number];
  color: string;
  reducedMotion: boolean;
}) {
  const register = useProximityGlow(position);

  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[24, 1, 16]} />
        <meshStandardMaterial ref={register} color="#1a3040" emissive={color} emissiveIntensity={0.2} />
      </mesh>
      {[-8, -4, 0, 4, 8].map((x) => (
        <mesh key={x} position={[x, 8, 0]}>
          <boxGeometry args={[1.2, 16, 1.2]} />
          <meshStandardMaterial ref={register} color={color} emissive={color} emissiveIntensity={0.2} />
        </mesh>
      ))}
      {!reducedMotion && <Sparkles count={50} scale={18} size={1.5} speed={0.4} color={color} />}
    </group>
  );
}

const LANDMARKS: Record<RealmId, typeof MusicLandmark> = {
  music: MusicLandmark,
  art: ArtLandmark,
  code: CodeLandmark,
};

export default function RealmMarkers() {
  const { camera } = useThree();
  const setNearestRealm = useWorldStore((s) => s.setNearestRealm);
  const reducedMotion = useWorldStore((s) => s.reducedMotion);

  useFrame(() => {
    const camPos: [number, number, number] = [camera.position.x, camera.position.y, camera.position.z];
    setNearestRealm(findNearestRealm(camPos, REALMS, PROXIMITY_THRESHOLD));
  });

  return (
    <>
      {REALMS.map((realm) => {
        const Landmark = LANDMARKS[realm.id];
        return (
          <Landmark
            key={realm.id}
            position={realm.position}
            color={realm.color}
            reducedMotion={reducedMotion}
          />
        );
      })}
    </>
  );
}