import { Canvas } from "@react-three/fiber";
import { Suspense, useState, useEffect } from "react";
import Scene from "./Scene";
import HUD from "@/components/hud/HUD";
import IntroOverlay from "@/components/hud/IntroOverlay";

function WebGLFallback() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="text-lg text-white/80">Your browser doesn&apos;t support WebGL.</p>
      <a href="https://otonielrojas.info" className="text-[var(--color-code)] underline">
        Return to main site
      </a>
    </div>
  );
}

export default function Experience() {
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);

  if (!webgl) return <WebGLFallback />;

  return (
    <div className="fixed inset-0 h-full w-full">
      <Canvas
        camera={{ position: [0, 5, 30], fov: 55, near: 0.1, far: 800 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 1.5]}
      >
        <fogExp2 attach="fog" args={["#9a7a5a", 0.013]} />
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <HUD />
      <IntroOverlay />
    </div>
  );
}