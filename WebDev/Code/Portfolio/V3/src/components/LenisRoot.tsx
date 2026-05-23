import { useEffect } from "react";
import "lenis/dist/lenis.css";

/**
 * Defers Lenis + GSAP ticker so first paint and critical JS stay responsive.
 */
const LenisRoot = () => {
  useEffect(() => {
    let cancelled = false;
    const start = () => {
      if (cancelled) return;
      void import("../lib/lenis").then((m) => {
        if (!cancelled) m.initLenis();
      });
    };

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    if (typeof requestIdleCallback !== "undefined") {
      idleId = requestIdleCallback(start, { timeout: 1800 });
    } else {
      timeoutId = setTimeout(start, 0);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      void import("../lib/lenis").then((m) => m.destroyLenis());
    };
  }, []);
  return null;
};

export default LenisRoot;
