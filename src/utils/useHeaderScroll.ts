import { useEffect, useState } from "react";

// Past this the header gets a solid background, and may hide on scroll down
const SCROLLED_AFTER = 100;
// Scroll travel needed before hide/show flips; absorbs jitter and iOS bounce
const DIRECTION_THRESHOLD = 40;

/**
 * Header state from window scroll. One passive listener, at most one update per frame,
 * and React state only changes when `hidden` or `scrolled` flips, so scrolling doesn't re-render.
 */
export default function useHeaderScroll() {
  const [state, setState] = useState({ hidden: false, scrolled: false });

  useEffect(() => {
    let hidden = false;
    let scrolled = false;
    let anchorY = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      const nextScrolled = y > SCROLLED_AFTER;
      let nextHidden = hidden;

      if (!nextScrolled) {
        nextHidden = false;
        anchorY = y;
      } else if (Math.abs(y - anchorY) >= DIRECTION_THRESHOLD) {
        nextHidden = y > anchorY;
        anchorY = y;
      }

      if (nextHidden !== hidden || nextScrolled !== scrolled) {
        hidden = nextHidden;
        scrolled = nextScrolled;
        setState({ hidden, scrolled });
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Picks up a restored scroll position (reload or back navigation mid-page)
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
