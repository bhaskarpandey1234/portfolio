"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function getScrollDestination(section: HTMLElement) {
  const styles = window.getComputedStyle(section);
  const scrollPaddingTop = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop,
  ) || 0;
  const scrollMarginTop = Number.parseFloat(styles.scrollMarginTop) || 0;
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;

  return Math.max(0, Math.min(sectionTop - scrollPaddingTop - scrollMarginTop, document.documentElement.scrollHeight - window.innerHeight));
}

let controller: Lenis | undefined;

export function scrollToPosition(top: number, onComplete?: () => void) {
  if (controller && Math.abs(window.scrollY - top) > 1) {
    controller.scrollTo(top, { onComplete });
  } else {
    window.scrollTo({ top, behavior: "auto" });
    onComplete?.();
  }
}

export function SmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        autoRaf: false, smoothWheel: true, lerp: 0.09, wheelMultiplier: 1,
        syncTouch: false, infinite: false,
      });
      controller = lenis;
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      const syncLock = () => {
        if (document.body.style.overflow === "hidden") lenis.stop();
        else lenis.start();
      };
      const observer = new MutationObserver(syncLock);
      observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });
      syncLock();
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      return () => {
        observer.disconnect();
        gsap.ticker.remove(tick);
        lenis.destroy();
        controller = undefined;
      };
    });
    return () => media.revert();
  }, []);
  return null;
}
