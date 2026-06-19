import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { INTRO_STORAGE_KEY } from "@/utils/constants";
import { useAudioStore } from "@/stores/useAudioStore";
import { useWorldStore } from "@/stores/useWorldStore";

export default function IntroOverlay() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const unlock = useAudioStore((s) => s.unlock);
  const setIntroComplete = useWorldStore((s) => s.setIntroComplete);

  useEffect(() => {
    const seen = localStorage.getItem(INTRO_STORAGE_KEY);
    if (seen) {
      setIntroComplete(true);
      return;
    }
    setVisible(true);
  }, [setIntroComplete]);

  const handleEnter = () => {
    unlock();
    setIntroComplete(true);
    localStorage.setItem(INTRO_STORAGE_KEY, "1");

    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 5,
        onComplete: () => setVisible(false),
      });
    } else {
      setVisible(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-black"
      onClick={handleEnter}
      onKeyDown={(e) => e.key === "Enter" && handleEnter()}
      role="button"
      tabIndex={0}
      aria-label="Click to enter Sea Scene"
    >
      <h1 className="text-3xl font-light tracking-wide text-white/90">Sea Scene</h1>
      <p className="mt-4 text-sm text-white/50">Click to enter</p>
    </div>
  );
}