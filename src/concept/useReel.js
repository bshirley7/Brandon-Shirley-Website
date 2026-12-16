import { useEffect } from 'react';

// Only resume a loop that was playing when its surface went off screen.
// A manual pause survives scrolling and tab changes.
export function useReel(player, surface = player) {
  useEffect(() => {
    const video = player.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let resume = !motion.matches;
    let visible = false;
    function sync() {
      if (!visible || document.hidden) {
        if (!video.paused) {
          resume = true;
          video.pause();
        }
      } else if (resume && !motion.matches) {
        resume = false;
        video.play().catch(() => {}); // Keep the poster and play control on restricted browsers.
      }
    }
    function motionChanged() {
      if (motion.matches) video.pause();
      else sync();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(surface.current);
    document.addEventListener('visibilitychange', sync);
    motion.addEventListener('change', motionChanged);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', motionChanged);
      video.pause();
    };
  }, [player, surface]);
}
