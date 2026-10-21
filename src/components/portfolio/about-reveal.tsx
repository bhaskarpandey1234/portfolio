"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { useSectionReveal } from "@/components/portfolio/section-reveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const aboutRevealOptions = {
  itemSelector: ".about-reveal",
  y: 24,
  groups: [
    { selector: ".about-reveal-kicker", duration: 0.52 },
    { selector: ".about-reveal-heading", duration: 0.72, ease: "expo.out", overlap: 0.3 },
    { selector: ".about-reveal-copy", duration: 0.62, stagger: 0.06, overlap: 0.36 },
    { selector: ".about-detail-row", duration: 0.5, stagger: 0.06, overlap: 0.34 },
    { selector: ".about-reveal-cta", duration: 0.48, overlap: 0.28 },
  ],
} as const;

type AboutRevealProps = {
  "aria-labelledby"?: string;
  children: ReactNode;
  className: string;
  id: string;
};

export function AboutReveal({ children, className, id, ...sectionProps }: AboutRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionReveal(sectionRef, aboutRevealOptions);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) {
        return;
      }

      const orbs = gsap.utils.toArray<HTMLElement>(".about-orb", section);
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(orbs, { clearProps: "all" });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const orbTween = gsap
          .to(orbs, {
            y: (index) => (index === 0 ? -16 : 12),
            scale: (index) => (index === 0 ? 1.04 : 0.96),
            duration: (index) => (index === 0 ? 12 : 14),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            stagger: 0.8,
          })
          .pause(0);

        ScrollTrigger.create({
          trigger: section,
          start: "top 100%",
          end: "bottom 0%",
          onToggle: ({ isActive }) => {
            if (isActive) {
              orbTween.play();
            } else {
              orbTween.pause();
            }
          },
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      {...sectionProps}
      id={id}
      className={className}
    >
      {children}
    </section>
  );
}
