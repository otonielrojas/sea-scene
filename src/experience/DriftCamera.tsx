import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { SPLINE_POINTS, DRIFT_SPEED, CAMERA_HEIGHT, STEER_MAX_RAD } from "@/utils/constants";
import { getSplinePoint, getSplineTangent } from "@/utils/splines";
import { useWorldStore } from "@/stores/useWorldStore";

export default function DriftCamera() {
  const { camera } = useThree();
  const pointerX = useRef(0);

  const advanceSpline = useWorldStore((s) => s.advanceSpline);
  const setTargetSteer = useWorldStore((s) => s.setTargetSteer);
  const tickSteer = useWorldStore((s) => s.tickSteer);
  const reducedMotion = useWorldStore((s) => s.reducedMotion);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointerX.current = (e.clientX / window.innerWidth - 0.5) * 2;
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches[0]) {
        pointerX.current = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    setTargetSteer(pointerX.current * STEER_MAX_RAD);
    tickSteer();
    advanceSpline(DRIFT_SPEED * (delta * 60));

    const { splineProgress, steerOffset } = useWorldStore.getState();
    const [px, , pz] = getSplinePoint(SPLINE_POINTS, splineProgress);
    const [tx, , tz] = getSplineTangent(SPLINE_POINTS, splineProgress);

    const yaw = Math.atan2(tx, tz) + steerOffset;
    const lookX = px + Math.sin(yaw) * 10;
    const lookZ = pz + Math.cos(yaw) * 10;

    camera.position.set(px, CAMERA_HEIGHT, pz);
    camera.lookAt(lookX, CAMERA_HEIGHT - 1, lookZ);
  });

  return null;
}