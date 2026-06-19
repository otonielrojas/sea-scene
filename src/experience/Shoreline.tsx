import { useMemo } from "react";
import * as THREE from "three";

export default function Shoreline() {
  const beachGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(400, 80, 32, 8);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const normalizedZ = (z + 40) / 80;
      const height = 0.2 + normalizedZ * normalizedZ * 7.8;
      const ripple = Math.sin(x * 0.05) * 0.15 * normalizedZ;
      pos.setY(i, height + ripple);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  return (
    <group>
      <mesh geometry={beachGeometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, -30]}>
        <meshStandardMaterial color="#6a5e52" roughness={0.9} />
      </mesh>

      <mesh position={[-180, 6, -120]}>
        <boxGeometry args={[120, 14, 30]} />
        <meshStandardMaterial color="#2a2520" roughness={1} />
      </mesh>
      <mesh position={[160, 8, -140]}>
        <boxGeometry args={[90, 18, 25]} />
        <meshStandardMaterial color="#2a2520" roughness={1} />
      </mesh>
    </group>
  );
}