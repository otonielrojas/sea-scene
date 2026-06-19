import { OrbitControls } from "@react-three/drei";

export default function WanderControls() {
  return (
    <OrbitControls
      enableDamping
      dampingFactor={0.05}
      minDistance={10}
      maxDistance={200}
      maxPolarAngle={Math.PI / 2.1}
      minPolarAngle={0.3}
    />
  );
}