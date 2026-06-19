import SkyCycle from "./SkyCycle";
import Sea from "./Sea";
import Shoreline from "./Shoreline";
import RealmMarkers from "./RealmMarkers";
import DriftCamera from "./DriftCamera";
import WanderControls from "./WanderControls";
import { useSpatialAudio } from "@/audio/useSpatialAudio";
import { useWorldStore } from "@/stores/useWorldStore";

export default function Scene() {
  useSpatialAudio();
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