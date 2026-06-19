import { lazy, Suspense, useEffect } from "react";
import PageLayout from "@/components/layout/PageLayout";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { useWorldStore } from "@/stores/useWorldStore";

const Experience = lazy(() => import("@/experience/Experience"));

export default function App() {
  const setReducedMotion = useWorldStore((s) => s.setReducedMotion);
  const setWanderMode = useWorldStore((s) => s.setWanderMode);
  const setSkyProgress = useWorldStore((s) => s.setSkyProgress);
  const setSkyPhase = useWorldStore((s) => s.setSkyPhase);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyReducedMotion = (enabled: boolean) => {
      setReducedMotion(enabled);
      if (enabled) {
        setWanderMode(true);
        setSkyProgress(0.55);
        setSkyPhase("golden-hour", "Golden Hour");
      }
    };

    applyReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => applyReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [setReducedMotion, setWanderMode, setSkyProgress, setSkyPhase]);

  return (
    <PageLayout>
      <Suspense fallback={<LoadingScreen />}>
        <Experience />
      </Suspense>
    </PageLayout>
  );
}