import SkyCycle from "./SkyCycle";
import Sea from "./Sea";
import Shoreline from "./Shoreline";
import RealmMarkers from "./RealmMarkers";
import DriftCamera from "./DriftCamera";
import WanderControls from "./WanderControls";
import { useWorldStore } from "@/stores/useWorldStore";

export default function Scene() {
  const wanderMode = useWorldStore((s) => s.wanderMode);
  return (
    <>
      <SkyCycle />
      <Sea />
      <Shoreline />
      <RealmMarkers />
      {wanderMode ? <WanderControls /> : <DriftCamera />}
    </>
  );
}