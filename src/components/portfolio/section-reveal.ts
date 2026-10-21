"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type RevealGroup = {
  ease?: string;
  selector: string;
  stagger?: number;
  duration: number;
  overlap?: number;
  y?: number;
};

export type SectionRevealOptions = {
  groups: readonly RevealGroup[];
  itemSelector: string;
  start?: string;
  y?: number;
};

export function useSectionReveal(
  sectionRef: RefObject<HTMLElement | null>,
  options: SectionRevealOptions,
) {
  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) {
        return;
      }

      const motionItems = gsap.utils.toArray<HTMLElement>(
        options.itemSelector,
        section,
      );
      const media = gsap.matchMedia();
      const showMotionItems = () => {
        gsap.set(motionItems, { autoAlpha: 1, clearProps: "transform" });
      };

      media.add("(prefers-reduced-motion: reduce)", showMotionItems);

      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (motionItems.length === 0) {
          return;
        }

        try {
          const timeline = gsap.timeline({ paused: true });

          options.groups.forEach((group) => {
            const targets = gsap.utils.toArray<HTMLElement>(
              group.selector,
              section,
            );

            if (targets.length === 0) {
              return;
            }

            timeline.to(
              targets,
              {
                autoAlpha: 1,
                duration: group.duration,
                ease: group.ease ?? "power3.out",
                stagger: group.stagger,
                y: 0,
              },
              group.overlap ? `-=${group.overlap}` : undefined,
            );
          });

          gsap.set(motionItems, {
            autoAlpha: 0,
            y: options.y ?? 20,
          });

          ScrollTrigger.create({
            animation: timeline,
            once: true,
            start: options.start ?? "top 78%",
            trigger: section,
          });
        } catch {
          showMotionItems();
        }
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );
}
