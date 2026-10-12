"use client";

import Image from "next/image";
import { CloudIcon, OpenAiLogoIcon } from "@phosphor-icons/react";
import gsap from "gsap";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

type IntroPhase = "prelude" | "storm" | "forming" | "shuffling" | "awaiting-click" | "bursting" | "complete" | "skipped";
type TechLayer = "frontend" | "backend" | "data" | "ai" | "tools";
type EntryDirection = "left" | "right" | "top" | "bottom";

type TechToken = {
  id: string;
  label: string;
  layer: TechLayer;
  entry: EntryDirection;
  icon?: string;
  iconGlyph?: "cloud" | "openai";
  brandColor: string;
  orbit: { x: number; y: number; z: number; rotation: number; scale: number };
  burst: { x: number; y: number; rotation: number; scale: number };
};

type OrbitSpec = {
  radius: number;
  startAngle: number;
  direction: 1 | -1;
  duration: number;
  phaseOffset: number;
};

const brandColors: Record<string, string> = {
  react: "#61dafb",
  next: "#f5f7fa",
  typescript: "#3178c6",
  javascript: "#f7df1e",
  tailwind: "#38bdf8",
  svelte: "#ff3e00",
  node: "#68a063",
  python: "#3776ab",
  java: "#f89820",
  spring: "#6db33f",
  fastapi: "#009688",
  postgres: "#4169e1",
  mongo: "#47a248",
  mysql: "#4479a1",
  redis: "#dc382d",
  git: "#f05032",
  github: "#f0f6fc",
  docker: "#2496ed",
  cloud: "#38bdf8",
  gemini: "#8e75ff",
  codex: "#00a67e",
  openai: "#00a67e",
};

const tech = (id: string, label: string, layer: TechLayer, entry: EntryDirection, icon: string | undefined, orbit: TechToken["orbit"], burst: TechToken["burst"], iconGlyph?: TechToken["iconGlyph"]): TechToken => ({ id, label, layer, entry, icon, orbit, burst, iconGlyph, brandColor: brandColors[id] ?? "#f5f7fa" });

const tokens: TechToken[] = [
  tech("react", "React", "frontend", "left", "/intro/tech/react.svg", { x: -78, y: 22, z: 38, rotation: -12, scale: 1.02 }, { x: -420, y: -170, rotation: -80, scale: 0.16 }),
  tech("next", "Next.js", "frontend", "left", "/intro/tech/nextdotjs.svg", { x: -24, y: 82, z: 18, rotation: 8, scale: 0.94 }, { x: -260, y: 260, rotation: 110, scale: 0.18 }),
  tech("typescript", "TypeScript", "frontend", "left", "/intro/tech/typescript.svg", { x: 54, y: 62, z: 8, rotation: -5, scale: 0.92 }, { x: 350, y: 220, rotation: 75, scale: 0.14 }),
  tech("javascript", "JavaScript", "frontend", "left", "/intro/tech/javascript.svg", { x: 94, y: 0, z: -14, rotation: 11, scale: 0.84 }, { x: 480, y: -80, rotation: 120, scale: 0.12 }),
  tech("tailwind", "Tailwind CSS", "frontend", "left", "/intro/tech/tailwindcss.svg", { x: -48, y: -68, z: 4, rotation: 14, scale: 0.86 }, { x: -470, y: 70, rotation: -120, scale: 0.15 }),
  tech("svelte", "Svelte", "frontend", "left", "/intro/tech/svelte.svg", { x: 28, y: -96, z: -22, rotation: -9, scale: 0.82 }, { x: 280, y: -270, rotation: 96, scale: 0.14 }),
  tech("node", "Node.js", "backend", "right", "/intro/tech/nodedotjs.svg", { x: 118, y: 44, z: 18, rotation: -8, scale: 0.95 }, { x: 490, y: 100, rotation: 100, scale: 0.14 }),
  tech("python", "Python", "backend", "right", "/intro/tech/python.svg", { x: -116, y: -18, z: 10, rotation: 10, scale: 0.92 }, { x: -420, y: 230, rotation: -110, scale: 0.14 }),
  tech("java", "Java", "backend", "right", "/intro/tech/openjdk.svg", { x: 88, y: -70, z: -6, rotation: 6, scale: 0.86 }, { x: 330, y: -250, rotation: 80, scale: 0.13 }),
  tech("spring", "Spring", "backend", "right", "/intro/tech/spring.svg", { x: -88, y: 92, z: -8, rotation: -14, scale: 0.84 }, { x: -500, y: 30, rotation: -105, scale: 0.16 }),
  tech("fastapi", "FastAPI", "backend", "right", "/intro/tech/fastapi.svg", { x: 12, y: 18, z: 28, rotation: 12, scale: 0.88 }, { x: 120, y: 360, rotation: 130, scale: 0.13 }),
  tech("postgres", "PostgreSQL", "data", "top", "/intro/tech/postgresql.svg", { x: -74, y: -8, z: 56, rotation: -8, scale: 1.04 }, { x: -320, y: -390, rotation: -90, scale: 0.14 }),
  tech("mongo", "MongoDB", "data", "top", "/intro/tech/mongodb.svg", { x: 84, y: -38, z: 34, rotation: 9, scale: 0.95 }, { x: 420, y: -350, rotation: 100, scale: 0.14 }),
  tech("mysql", "MySQL", "data", "top", "/intro/tech/mysql.svg", { x: 0, y: 102, z: 10, rotation: -4, scale: 0.88 }, { x: 100, y: 380, rotation: 80, scale: 0.12 }),
  tech("redis", "Redis", "data", "top", "/intro/tech/redis.svg", { x: 58, y: 20, z: -26, rotation: 15, scale: 0.8 }, { x: 420, y: 240, rotation: 120, scale: 0.12 }),
  tech("git", "Git", "tools", "bottom", "/intro/tech/git.svg", { x: -116, y: 12, z: -18, rotation: -10, scale: 0.86 }, { x: -450, y: 310, rotation: -120, scale: 0.14 }),
  tech("github", "GitHub", "tools", "bottom", "/intro/tech/github.svg", { x: 118, y: -4, z: -32, rotation: 8, scale: 0.82 }, { x: 490, y: 290, rotation: 95, scale: 0.12 }),
  tech("docker", "Docker", "tools", "bottom", "/intro/tech/docker.svg", { x: -36, y: -114, z: -40, rotation: -12, scale: 0.78 }, { x: -180, y: -410, rotation: -95, scale: 0.12 }),
  tech("cloud", "Cloud", "tools", "bottom", undefined, { x: 40, y: 110, z: -48, rotation: 5, scale: 0.76 }, { x: 180, y: 430, rotation: 120, scale: 0.12 }, "cloud"),
  tech("gemini", "Gemini", "ai", "top", "/intro/tech/googlegemini.svg", { x: -126, y: -94, z: 8, rotation: -8, scale: 0.82 }, { x: -520, y: -230, rotation: -110, scale: 0.13 }),
  tech("codex", "Codex", "ai", "top", undefined, { x: 124, y: 86, z: 20, rotation: 10, scale: 0.88 }, { x: 520, y: 190, rotation: 110, scale: 0.13 }, "openai"),
  tech("openai", "OpenAI", "ai", "top", undefined, { x: 2, y: -132, z: -10, rotation: 2, scale: 0.78 }, { x: 20, y: -470, rotation: 90, scale: 0.12 }, "openai"),
];

type Particle = { x: number; y: number; vx: number; vy: number; life: number; size: number; hue: string };

function getEntryVector(entry: EntryDirection, compact: boolean, index: number) {
  const distance = compact ? 170 : 420;
  const spread = (index % 3) * 34 - 34;
  if (entry === "left") return { x: -distance, y: spread };
  if (entry === "right") return { x: distance, y: spread };
  if (entry === "top") return { x: spread, y: -distance };
  return { x: spread, y: distance };
}

const sequence: TechLayer[] = ["frontend", "backend", "data", "tools", "ai"];
const ringByLayer: Record<TechLayer, { radius: number; startAngle: number; baseDuration: number }> = {
  frontend: { radius: 0.17, startAngle: -90, baseDuration: 17 },
  backend: { radius: 0.28, startAngle: -90, baseDuration: 23 },
  data: { radius: 0.28, startAngle: -90, baseDuration: 23 },
  tools: { radius: 0.39, startAngle: -70, baseDuration: 29 },
  ai: { radius: 0.39, startAngle: -70, baseDuration: 29 },
};

function getGatherPosition(index: number, count: number, compact: boolean) {
  const radius = (compact ? 54 : 98) + (index % 2) * (compact ? 16 : 24);
  const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
  return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
}

function getOrbitSpec(token: TechToken, index: number, count: number, tokenIndex: number): OrbitSpec {
  const ring = ringByLayer[token.layer];
  return {
    radius: ring.radius,
    startAngle: ring.startAngle + (360 * index) / count,
    direction: tokenIndex % 2 === 0 ? 1 : -1,
    duration: ring.baseDuration + (tokenIndex % 4) * 1.6,
    phaseOffset: (tokenIndex % 5) * 5,
  };
}

function getOrbitPoint(spec: OrbitSpec, angle: number, scene: HTMLElement) {
  const size = Math.min(scene.clientWidth, scene.clientHeight);
  const radians = (angle * Math.PI) / 180;
  return {
    x: Math.cos(radians) * size * spec.radius,
    y: Math.sin(radians) * size * spec.radius,
    z: Math.round(Math.sin(radians) * 40),
  };
}

function burstParticles(canvas: HTMLCanvasElement, compact: boolean, cleanupRef: { current: (() => void) | null }) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.scale(ratio, ratio);
  const particles: Particle[] = [];
  const count = compact ? 72 : 138;
  const colors = ["#67e8f9", "#a78bfa", "#f0abfc", "#fde68a", "#ffffff"];
  for (let index = 0; index < count; index += 1) {
    const angle = (Math.PI * 2 * index) / count + (Math.random() - 0.5) * 0.4;
    const speed = (compact ? 2.2 : 3.8) + Math.random() * (compact ? 3 : 5);
    particles.push({ x: width / 2, y: height / 2, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, size: 1 + Math.random() * 3, hue: colors[index % colors.length] });
  }
  let frame = 0;
  const started = performance.now();
  const draw = (now: number) => {
    const elapsed = now - started;
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= 0.985;
      particle.vy *= 0.985;
      particle.vy += 0.008;
      particle.life -= 0.011;
      context.globalAlpha = Math.max(0, particle.life);
      context.fillStyle = particle.hue;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size * (0.6 + particle.life), 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
    if (elapsed < 1500) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  cleanupRef.current = () => {
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, width, height);
    cleanupRef.current = null;
  };
}

export function IntroReveal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const orbButtonRef = useRef<HTMLButtonElement>(null);
  const phaseRef = useRef<IntroPhase>("prelude");
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const particleCleanupRef = useRef<(() => void) | null>(null);
  const burstStartedRef = useRef(false);
  const burstRef = useRef<() => void>(() => {});

  useEffect(() => {
    const dialog = dialogRef.current;
    const scene = sceneRef.current;
    if (!dialog || !scene) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pageItems = [document.querySelector<HTMLElement>(".site-header-entrance"), ...Array.from(document.querySelectorAll<HTMLElement>("[data-hero-item]"))].filter((item): item is HTMLElement => Boolean(item));
    const previousOverflow = document.body.style.overflow;
    const compact = window.matchMedia("(max-width: 639px)").matches;
    let frame = 0;
    let finished = false;
    let opened = false;
    let context: gsap.Context | null = null;
    const orbitAnimations: gsap.core.Animation[] = [];
    const tokenOrbitAnimations = new Map<string, gsap.core.Animation>();
    const hoveredTokens = new Set<string>();
    const focusedTokens = new Set<string>();
    const tokenInteractionCleanups: Array<() => void> = [];

    const syncTokenPause = (tokenId: string) => {
      const animation = tokenOrbitAnimations.get(tokenId);
      if (!animation || finished || reduced.matches || document.hidden) return;
      if (hoveredTokens.has(tokenId) || focusedTokens.has(tokenId)) animation.pause();
      else if (phaseRef.current === "awaiting-click") animation.resume();
    };

    const setPhase = (phase: IntroPhase) => {
      phaseRef.current = phase;
      dialog.dataset.phase = phase;
      const interactive = phase === "awaiting-click";
      if (orbButtonRef.current) orbButtonRef.current.tabIndex = interactive ? 0 : -1;
      dialog.querySelectorAll<HTMLElement>("[data-tech-token]").forEach((node) => {
        node.tabIndex = interactive ? 0 : -1;
        node.setAttribute("aria-hidden", interactive ? "false" : "true");
      });
    };

    const revealPage = () => {
      document.documentElement.dataset.introComplete = "true";
      gsap.to(pageItems, { opacity: 1, y: 0, clearProps: "transform", duration: 0.55, stagger: 0.04, ease: "power3.out", overwrite: true });
    };

    const finish = (phase: "complete" | "skipped") => {
      if (finished) return;
      finished = true;
      timelineRef.current?.kill();
      orbitAnimations.forEach((animation) => animation.kill());
      tokenOrbitAnimations.clear();
      hoveredTokens.clear();
      focusedTokens.clear();
      tokenInteractionCleanups.forEach((cleanup) => cleanup());
      tokenInteractionCleanups.length = 0;
      particleCleanupRef.current?.();
      context?.revert();
      cancelAnimationFrame(frame);
      if (opened && dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      setPhase(phase);
      revealPage();
    };

    const triggerBurst = () => {
      if (finished || burstStartedRef.current || phaseRef.current !== "awaiting-click") return;
      burstStartedRef.current = true;
      setPhase("bursting");
      timelineRef.current?.kill();
      orbitAnimations.forEach((animation) => animation.kill());
      tokenOrbitAnimations.clear();
      if (canvasRef.current) burstParticles(canvasRef.current, compact, particleCleanupRef);
      const techTokens = gsap.utils.toArray<HTMLElement>("[data-tech-token]", scene);
      const rings = gsap.utils.toArray<HTMLElement>("[data-orbit-ring]", scene);
      const flash = scene.querySelector<HTMLElement>("[data-flash]");
      const burstTimeline = gsap.timeline({ onComplete: () => finish("complete") });
      burstTimeline.to(flash, { opacity: 1, duration: 0.08, ease: "power2.out" }, 0);
      tokens.forEach((token, index) => {
        burstTimeline.to(techTokens[index], { x: token.burst.x * (compact ? 0.55 : 1), y: token.burst.y * (compact ? 0.55 : 1), rotation: token.burst.rotation, scale: token.burst.scale, opacity: 0, duration: 0.85 + (index % 4) * 0.04, ease: "power3.out" }, 0.12 + (index % 5) * 0.018);
      });
      burstTimeline.to(rings, { scale: 1.55, rotation: "+=80", opacity: 0, duration: 0.95, stagger: 0.04, ease: "power3.out" }, 0.1).to(scene, { scale: compact ? 1.08 : 1.16, opacity: 0, duration: 0.75, ease: "power3.out" }, 0.42).to(dialog, { opacity: 0, duration: 0.38, ease: "power3.out" }, 0.95);
      timelineRef.current = burstTimeline;
    };
    burstRef.current = triggerBurst;

    const onVisibility = () => {
      if (document.hidden) timelineRef.current?.pause();
      else if (!finished) timelineRef.current?.resume();
      if (document.hidden) orbitAnimations.forEach((animation) => animation.pause());
      else if (!finished) {
        orbitAnimations.forEach((animation) => animation.resume());
        tokenOrbitAnimations.forEach((_animation, tokenId) => syncTokenPause(tokenId));
      }
    };
    frame = window.requestAnimationFrame(() => {
      try {
        dialog.showModal();
        opened = true;
        document.body.style.overflow = "hidden";
        setPhase("prelude");
        context = gsap.context(() => {
          const atmosphere = dialog.querySelector<HTMLElement>("[data-atmosphere]");
          const camera = dialog.querySelector<HTMLElement>("[data-camera]");
          const vortex = scene.querySelector<HTMLElement>("[data-vortex]");
          const rings = gsap.utils.toArray<HTMLElement>("[data-orbit-ring]", scene);
          const techTokens = gsap.utils.toArray<HTMLElement>("[data-tech-token]", scene);

          techTokens.forEach((node, index) => {
            const tokenId = tokens[index].id;
            const pause = () => {
              hoveredTokens.add(tokenId);
              syncTokenPause(tokenId);
            };
            const resume = () => {
              hoveredTokens.delete(tokenId);
              syncTokenPause(tokenId);
            };
            const focus = () => {
              focusedTokens.add(tokenId);
              syncTokenPause(tokenId);
            };
            const blur = () => {
              focusedTokens.delete(tokenId);
              syncTokenPause(tokenId);
            };
            node.addEventListener("pointerenter", pause);
            node.addEventListener("pointerleave", resume);
            node.addEventListener("focus", focus);
            node.addEventListener("blur", blur);
            tokenInteractionCleanups.push(() => {
              node.removeEventListener("pointerenter", pause);
              node.removeEventListener("pointerleave", resume);
              node.removeEventListener("focus", focus);
              node.removeEventListener("blur", blur);
            });
          });

          gsap.set(pageItems, { opacity: 0, y: 18 });
          gsap.set([atmosphere, vortex], { opacity: 0, scale: 0.7 });
          gsap.set(camera, { scale: 1.02 });
          gsap.set(rings, { opacity: 0, scale: 0.76, rotation: -12 });
          techTokens.forEach((node, index) => {
            const vector = getEntryVector(tokens[index].entry, compact, index);
            gsap.set(node, { opacity: 0, x: vector.x, y: vector.y, scale: 0.42, rotation: tokens[index].burst.rotation * -0.18 });
          });

          timelineRef.current = gsap.timeline({ defaults: { ease: "power3.out" } });
          timelineRef.current.to(camera, { scale: compact ? 1.07 : 1.1, duration: 1.8, ease: "power1.inOut" }, 0).to(atmosphere, { opacity: 1, scale: 1, duration: 0.9 }, 0).to(vortex, { opacity: 1, scale: 1, duration: 0.65 }, 0.7);

          let cursor = 1.35;
          sequence.forEach((layer, groupIndex) => {
            const groupTokens = tokens.filter((token) => token.layer === layer);
            const groupNodes = groupTokens.map((token) => techTokens[tokens.indexOf(token)]);
            const groupStart = cursor;
            timelineRef.current?.call(() => setPhase(groupIndex === 0 ? "storm" : "forming"), [], groupStart);
            groupTokens.forEach((token, index) => {
              const node = groupNodes[index];
              const gather = getGatherPosition(index, groupTokens.length, compact);
              const entry = getEntryVector(token.entry, compact, index);
              gsap.set(node, { opacity: 0, x: entry.x, y: entry.y, scale: 0.72, rotation: token.burst.rotation * -0.18 });
              timelineRef.current?.to(node, { opacity: 1, x: gather.x, y: gather.y, scale: 1, rotation: token.orbit.rotation, duration: 0.62, ease: "power3.out" }, groupStart + index * 0.12);
            });
            cursor += 0.62 + (groupTokens.length - 1) * 0.12 + 0.38;
          });

          const shuffleStart = cursor;
          timelineRef.current.call(() => setPhase("shuffling"), [], shuffleStart);
          for (let pass = 0; pass < 3; pass += 1) {
            timelineRef.current.to(techTokens, {
              x: () => gsap.utils.random(compact ? -132 : -250, compact ? 132 : 250),
              y: () => gsap.utils.random(compact ? -132 : -250, compact ? 132 : 250),
              rotation: () => gsap.utils.random(-180, 180),
              scale: () => gsap.utils.random(0.78, 1.08),
              duration: 0.72,
              stagger: 0.025,
              ease: "power2.inOut",
            }, shuffleStart + pass * 0.78);
          }

          const ringStart = shuffleStart + 2.34;
          sequence.forEach((layer) => {
            const groupTokens = tokens.filter((token) => token.layer === layer);
            groupTokens.forEach((token, index) => {
              const node = techTokens[tokens.indexOf(token)];
              const ringTokens = tokens.filter((candidate) => {
                if (ringByLayer[candidate.layer].radius !== ringByLayer[layer].radius) return false;
                return candidate.layer === "frontend" || candidate.layer === "backend" || candidate.layer === "data" || candidate.layer === "tools" || candidate.layer === "ai";
              });
              const tokenIndex = tokens.indexOf(token);
              const spec = getOrbitSpec(token, ringTokens.indexOf(token), ringTokens.length, tokenIndex);
              const target = getOrbitPoint(spec, spec.startAngle + spec.phaseOffset, scene);
              timelineRef.current?.to(node, { x: target.x, y: target.y, z: target.z, rotation: 0, scale: token.orbit.scale, duration: 0.9, ease: "power3.out" }, ringStart + index * 0.045);
            });
          });

          const awaitingStart = ringStart + 1.15;
          const startOrbitAnimations = () => {
            if (reduced.matches) return;
            rings.forEach((ring, index) => {
              orbitAnimations.push(gsap.to(ring, { rotation: `+=${index % 2 ? -360 : 360}`, duration: 20 + index * 5, repeat: -1, ease: "none" }));
            });

            sequence.forEach((layer) => {
              const groupTokens = tokens.filter((token) => token.layer === layer);
              groupTokens.forEach((token) => {
                const ringTokens = tokens.filter((candidate) => ringByLayer[candidate.layer].radius === ringByLayer[layer].radius);
                const tokenIndex = tokens.indexOf(token);
                const spec = getOrbitSpec(token, ringTokens.indexOf(token), ringTokens.length, tokenIndex);
                const node = techTokens[tokenIndex];
                const steps = 24;
                const orbit = gsap.timeline({ paused: true, repeat: -1, defaults: { ease: "none" } });

                for (let step = 1; step <= steps; step += 1) {
                  const angle = spec.startAngle + spec.phaseOffset + spec.direction * (360 * step) / steps;
                  const point = getOrbitPoint(spec, angle, scene);
                  orbit.to(node, { x: point.x, y: point.y, z: point.z, rotation: 0, duration: spec.duration / steps });
                }

                orbitAnimations.push(orbit);
                tokenOrbitAnimations.set(token.id, orbit);
              });
            });

            orbitAnimations.forEach((animation) => animation.play());
          };

          timelineRef.current.to(rings, { opacity: 1, scale: 1, rotation: 0, duration: 0.9, stagger: 0.08 }, awaitingStart).to(vortex, { scale: 1.12, opacity: 0.8, duration: 0.6 }, awaitingStart).call(() => {
            setPhase("awaiting-click");
            startOrbitAnimations();
          }, [], awaitingStart + 0.72);
          if (reduced.matches) timelineRef.current.timeScale(100);
        }, dialog);
      } catch {
        finish("complete");
      }
    });

    const onCancel = (event: Event) => { event.preventDefault(); };
    dialog.addEventListener("cancel", onCancel);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      tokenInteractionCleanups.forEach((cleanup) => cleanup());
      finish("skipped");
      document.removeEventListener("visibilitychange", onVisibility);
      dialog.removeEventListener("cancel", onCancel);
      burstRef.current = () => {};
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="intro-storm" aria-label="Technology stack intro" aria-describedby="intro-description">
      <div className="intro-sky" data-camera>
        <Image src="/intro/mystic-world.webp" alt="" fill priority sizes="100vw" className="intro-landscape" />
        <div className="intro-scrim" data-atmosphere />
        <div className="intro-light-sweep" aria-hidden="true" />
      </div>
      <div className="intro-noise" aria-hidden="true" />
      <div className="intro-layout">
        <div ref={sceneRef} className="intro-scene">
          <div className="intro-vortex" data-vortex aria-hidden="true" />
          <div className="intro-orbit-ring intro-orbit-outer" data-orbit-ring aria-hidden="true" />
          <div className="intro-orbit-ring intro-orbit-middle" data-orbit-ring aria-hidden="true" />
          <div className="intro-orbit-ring intro-orbit-inner" data-orbit-ring aria-hidden="true" />
          <div className="intro-orbit-ring intro-orbit-deep" data-orbit-ring aria-hidden="true" />
          <canvas ref={canvasRef} className="intro-particles" aria-hidden="true" />
          {tokens.map((token) => (
            <span key={token.id} className={`intro-token intro-token-${token.layer} intro-token-${token.id}`} data-tech-token data-entry={token.entry} aria-hidden="true" role="img" tabIndex={-1} aria-label={token.label}>
              <span className="intro-token-mark">
                {token.icon ? (
                  <span
                    className="intro-token-mask"
                    aria-hidden="true"
                    style={{ "--intro-brand-color": token.brandColor, "--intro-icon-url": `url("${token.icon}")` } as CSSProperties}
                  />
                ) : null}
                {token.iconGlyph === "cloud" ? <CloudIcon className="intro-token-glyph" aria-hidden="true" weight="duotone" /> : null}
                {token.iconGlyph === "openai" ? <OpenAiLogoIcon className="intro-token-glyph" aria-hidden="true" weight="duotone" /> : null}
              </span>
            </span>
          ))}
          <button ref={orbButtonRef} type="button" tabIndex={-1} className="intro-orb-hit" aria-label="Burst the technology stack" onClick={() => burstRef.current()}>
            <span className="intro-orb-core"><span>Burst me</span><small>click to enter</small></span>
          </button>
          <div className="intro-flash" data-flash aria-hidden="true" />
        </div>
        <p id="intro-description" className="intro-summary sr-only">The technology stack arrives in groups, reshuffles into circular layers, and can be activated through the central Burst me control to enter the portfolio.</p>
      </div>
    </dialog>
  );
}
