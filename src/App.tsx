import { lazy, Suspense, useEffect } from "react";
import PageLayout from "@/components/layout/PageLayout";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { useWorldStore } from "@/stores/useWorldStore";

const Experience = lazy(() => import("@/experience/Experience"));

export default function App() {
  const setReducedMotion = useWorldStore((s) => s.setReducedMotion);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [setReducedMotion]);

  return (
    <PageLayout>
      <Suspense fallback={<LoadingScreen />}>
        <Experience />
      </Suspense>
    </PageLayout>
  );
}