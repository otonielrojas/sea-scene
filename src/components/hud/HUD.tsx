import { useWorldStore } from "@/stores/useWorldStore";

export default function HUD() {
  const wanderMode = useWorldStore((s) => s.wanderMode);
  const setWanderMode = useWorldStore((s) => s.setWanderMode);

  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      <button
        type="button"
        className="pointer-events-auto absolute bottom-6 right-6 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm text-white/80 backdrop-blur transition hover:bg-black/60"
        onClick={() => setWanderMode(!wanderMode)}
      >
        {wanderMode ? "Exit Wander" : "Wander Mode"}
      </button>
    </div>
  );
}