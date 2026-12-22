import { useEffect, useState } from "react";

/**
 * SSR-safe hook that tracks whether rich motion/animations are allowed.
 * Respects both the OS `prefers-reduced-motion` setting and the Israeli
 * Accessibility menu toggle (`html.a11y-pause-animations`).
 */
export function useMotionEnabled(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const html = document.documentElement;

    const compute = () =>
      !mq.matches && !html.classList.contains("a11y-pause-animations");

    setEnabled(compute());

    const onMediaChange = () => setEnabled(compute());
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onMediaChange);
    } else {
      mq.addListener(onMediaChange);
    }

    const observer = new MutationObserver(() => {
      setEnabled(compute());
    });
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => {
      if (typeof mq.removeEventListener === "function") {
        mq.removeEventListener("change", onMediaChange);
      } else {
        mq.removeListener(onMediaChange);
      }
      observer.disconnect();
    };
  }, []);

  return enabled;
}

/**
 * SSR-safe one-shot intersection observer hook for scroll-triggered animations.
 */
export function useInViewOnce(
  ref: React.RefObject<Element | null>,
  rootMargin = "0px 0px -60px 0px",
  threshold = 0.08,
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin, threshold, inView]);

  return inView;
}

/**
 * Marks [data-reveal] elements with data-in as they enter the screen; CSS does the rest.
 * Watches the DOM too, so elements added by navigation are picked up.
 */
export function useReveal(): void {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.in = "";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    let rafId = 0;
    const scan = () => {
      rafId = 0;
      document
        .querySelectorAll("[data-reveal]:not([data-in])")
        .forEach((el) => io.observe(el));
    };
    const scheduleScan = () => {
      if (!rafId) rafId = requestAnimationFrame(scan);
    };
    scan();
    const added = new MutationObserver(scheduleScan);
    added.observe(document.body, { childList: true, subtree: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      added.disconnect();
    };
  }, []);
}

function isInsideScrollableContainer(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  let el: Element | null = target;
  while (el && el !== document.body && el !== document.documentElement) {
    const tag = el.tagName;
    if (tag === "TEXTAREA" || tag === "SELECT") return true;
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    if (
      (overflowY === "auto" || overflowY === "scroll") &&
      el.scrollHeight > el.clientHeight + 2
    ) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Gently boosts discrete desktop mouse-wheel scroll intervals while leaving
 * trackpad micro-gestures, zoom, touch, modals, and inner scroll containers untouched.
 */
export function useWheelScrollBoost(multiplier = 1.55): void {
  const motionEnabled = useMotionEnabled();

  useEffect(() => {
    if (!motionEnabled) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let raf = 0;
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let active = false;

    const cancel = () => {
      active = false;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      targetY = window.scrollY;
      currentY = window.scrollY;
    };

    const tick = () => {
      if (!active) {
        raf = 0;
        return;
      }
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      targetY = Math.max(0, Math.min(maxScroll, targetY));

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) {
        window.scrollTo({ top: targetY, behavior: "auto" });
        active = false;
        raf = 0;
        return;
      }

      currentY += diff * 0.26;
      window.scrollTo({ top: currentY, behavior: "auto" });
      raf = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (document.body.style.overflow === "hidden") return;
      if (isInsideScrollableContainer(event.target)) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      // Ignore smooth trackpad pixel gestures so laptop scrolling feels native
      if (event.deltaMode === 0 && Math.abs(event.deltaY) < 60) return;

      let rawDelta = event.deltaY;
      if (event.deltaMode === 1) rawDelta *= 36;
      else if (event.deltaMode === 2) rawDelta *= window.innerHeight * 0.85;

      event.preventDefault();

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      if (!active) {
        currentY = window.scrollY;
        targetY = window.scrollY;
        active = true;
      }

      targetY = Math.max(0, Math.min(maxScroll, targetY + rawDelta * multiplier));
      if (!raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointerdown", cancel, { passive: true });
    window.addEventListener("keydown", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });

    return () => {
      cancel();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", cancel);
      window.removeEventListener("keydown", cancel);
      window.removeEventListener("touchstart", cancel);
    };
  }, [motionEnabled, multiplier]);
}
