import { useEffect } from "react";
import { REALMS } from "@/utils/constants";
import { useAudioStore } from "@/stores/useAudioStore";
import { useWorldStore } from "@/stores/useWorldStore";

export default function HUD() {
  const skyPhaseLabel = useWorldStore((s) => s.skyPhaseLabel);
  const nearestRealm = useWorldStore((s) => s.nearestRealm);
  const wanderMode = useWorldStore((s) => s.wanderMode);
  const setWanderMode = useWorldStore((s) => s.setWanderMode);
  const isMuted = useAudioStore((s) => s.isMuted);
  const toggleMute = useAudioStore((s) => s.toggleMute);

  const realm = nearestRealm ? REALMS.find((r) => r.id === nearestRealm) : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "w" || e.key === "W") {
        setWanderMode(!useWorldStore.getState().wanderMode);
      }
      if (e.key === "m" || e.key === "M") {
        useAudioStore.getState().toggleMute();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setWanderMode]);

  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      <div className="absolute top-6 left-6 rounded-lg border border-white/10 bg-black/40 px-4 py-3 backdrop-blur">
        <p className="text-sm text-white/70">{skyPhaseLabel}</p>
        {realm && (
          <p className="mt-1 text-sm text-white/70">
            {realm.hudIcon} {realm.label} — coming soon
          </p>
        )}
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
        <button
          type="button"
          className="pointer-events-auto rounded-full border border-white/20 bg-black/40 px-5 py-2 text-sm text-white/80 backdrop-blur transition hover:bg-black/60"
          onClick={() => setWanderMode(!wanderMode)}
        >
          {wanderMode ? "Return to path" : "Wander"}
        </button>
        {!wanderMode && (
          <p className="text-xs text-white/50">Move mouse to steer</p>
        )}
      </div>

      <button
        type="button"
        className="pointer-events-auto absolute bottom-6 right-6 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-sm text-white/80 backdrop-blur transition hover:bg-black/60"
        onClick={toggleMute}
        aria-label={isMuted ? "Unmute audio" : "Mute audio"}
      >
        {isMuted ? (
          <span aria-hidden="true">🔇</span>
        ) : (
          <span aria-hidden="true">🔊</span>
        )}
      </button>
    </div>
  );
}