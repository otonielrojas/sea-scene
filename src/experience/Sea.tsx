export default function Sea() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[2000, 2000]} />
      <meshStandardMaterial color="#2a4a5a" />
    </mesh>
  );
}