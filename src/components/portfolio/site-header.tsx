"use client";

import { Check, DownloadSimple, List, Timer, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

const sectionIds = navigation.map((item) => item.href.slice(1));

function getScrollDestination(section: HTMLElement) {
  const styles = window.getComputedStyle(section);
  const scrollPaddingTop = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop,
  ) || 0;
  const scrollMarginTop = Number.parseFloat(styles.scrollMarginTop) || 0;
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;

  return Math.max(0, sectionTop - scrollPaddingTop - scrollMarginTop);
}

export function SiteHeader({ resumeHref = "/resume.pdf" }: { resumeHref?: string }) {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navigationProgress, setNavigationProgress] = useState(0);
  const [showNavigationProgress, setShowNavigationProgress] = useState(false);
  const activeSectionRef = useRef("home");
  const navigationTargetRef = useRef<string | null>(null);
  const navigationStartRef = useRef(0);
  const navigationDestinationRef = useRef(0);
  const navigationDistanceRef = useRef(0);
  const previousProgressRef = useRef(0);
  const progressTimeoutRef = useRef<number | null>(null);
  const scrollFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    function hideNavigationProgress() {
      navigationTargetRef.current = null;
      navigationDistanceRef.current = 0;
      setNavigationProgress(0);
      setShowNavigationProgress(false);
      if (progressTimeoutRef.current) {
        window.clearTimeout(progressTimeoutRef.current);
        progressTimeoutRef.current = null;
      }
    }

    function updateActiveSection() {
      const header = document.querySelector("header");
      const headerBottom = header?.getBoundingClientRect().bottom ?? 80;
      const usableViewportHeight = Math.max(window.innerHeight - headerBottom, 0);
      const markerY = headerBottom + Math.max(24, usableViewportHeight * 0.45);
      const containingSection = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= markerY && bounds.bottom > markerY;
      });
      const nextActive = navigationTargetRef.current
        ?? containingSection?.id
        ?? sections
          .filter((section) => section.getBoundingClientRect().top <= markerY)
          .at(-1)?.id
        ?? sections[0]?.id
        ?? "home";

      if (nextActive !== activeSectionRef.current) {
        activeSectionRef.current = nextActive;
        setActiveSection(nextActive);
      }

      const targetId = navigationTargetRef.current;
      if (targetId) {
        const target = document.getElementById(targetId);
        const destination = target ? getScrollDestination(target) : navigationDestinationRef.current;
        const remaining = Math.abs(destination - window.scrollY);
        const nextProgress = navigationDistanceRef.current < 1
          ? 1
          : Math.min(1, Math.max(0, 1 - remaining / navigationDistanceRef.current));

        if (nextProgress + 0.12 < previousProgressRef.current) {
          hideNavigationProgress();
          return;
        }

        previousProgressRef.current = nextProgress;
        setNavigationProgress(nextProgress);

        if (remaining < 14 || nextProgress >= 0.99) {
          navigationTargetRef.current = null;
          setNavigationProgress(1);
          if (progressTimeoutRef.current) window.clearTimeout(progressTimeoutRef.current);
          progressTimeoutRef.current = window.setTimeout(() => setShowNavigationProgress(false), 220);
        }
      }
    }

    function handleScroll() {
      if (scrollFrameRef.current) window.cancelAnimationFrame(scrollFrameRef.current);
      scrollFrameRef.current = window.requestAnimationFrame(() => {
        scrollFrameRef.current = null;
        updateActiveSection();
      });
    }

    function handleNavigationInterrupt() {
      if (navigationTargetRef.current) hideNavigationProgress();
    }

    function handleKeyNavigation(event: KeyboardEvent) {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
        handleNavigationInterrupt();
      }
    }

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);
    window.addEventListener("popstate", updateActiveSection);
    window.addEventListener("wheel", handleNavigationInterrupt, { passive: true });
    window.addEventListener("touchstart", handleNavigationInterrupt, { passive: true });
    window.addEventListener("keydown", handleKeyNavigation);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
      window.removeEventListener("popstate", updateActiveSection);
      window.removeEventListener("wheel", handleNavigationInterrupt);
      window.removeEventListener("touchstart", handleNavigationInterrupt);
      window.removeEventListener("keydown", handleKeyNavigation);
      if (scrollFrameRef.current) window.cancelAnimationFrame(scrollFrameRef.current);
      if (progressTimeoutRef.current) window.clearTimeout(progressTimeoutRef.current);
    };
  }, []);

  function activateSection(id: string, showProgress = false) {
    activeSectionRef.current = id;
    setActiveSection(id);
    setMobileMenuOpen(false);

    if (showProgress) {
      if (progressTimeoutRef.current) {
        window.clearTimeout(progressTimeoutRef.current);
        progressTimeoutRef.current = null;
      }
      navigationTargetRef.current = id;
      navigationStartRef.current = window.scrollY;
      previousProgressRef.current = 0;
      setNavigationProgress(0);
      setShowNavigationProgress(true);

      const target = document.getElementById(id);
      const styles = target ? window.getComputedStyle(target) : null;
      const scrollPaddingTop = Number.parseFloat(
        window.getComputedStyle(document.documentElement).scrollPaddingTop,
      ) || 0;
      const scrollMarginTop = Number.parseFloat(styles?.scrollMarginTop ?? "0") || 0;
      const targetY = target
        ? Math.max(
            0,
            target.getBoundingClientRect().top
              + window.scrollY
              - scrollPaddingTop
              - scrollMarginTop,
          )
        : window.scrollY;
      navigationDestinationRef.current = targetY;
      navigationDistanceRef.current = Math.abs(targetY - navigationStartRef.current);

      if (navigationDistanceRef.current < 14) {
        navigationTargetRef.current = null;
        setNavigationProgress(1);
        if (progressTimeoutRef.current) window.clearTimeout(progressTimeoutRef.current);
        progressTimeoutRef.current = window.setTimeout(() => setShowNavigationProgress(false), 220);
      }
    }
  }

  function handleSectionNavigation(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();

    const target = document.getElementById(id);
    if (!target) {
      return;
    }

    activateSection(id, true);

    if (window.location.hash === `#${id}`) {
      window.history.replaceState(null, "", `#${id}`);
    } else {
      window.history.pushState(null, "", `#${id}`);
    }

    window.scrollTo({
      top: getScrollDestination(target),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  useEffect(() => {
    if (!mobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileMenuOpen(false);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="site-header-entrance fixed inset-x-0 top-0 z-navigation w-full shrink-0 border-b border-border/70 bg-background/85 px-5 py-4 backdrop-blur-md sm:px-8 lg:px-12">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex min-h-12 w-full max-w-7xl items-center justify-between gap-4"
      >
        <Link
          href="#home"
          aria-label="Bhaskar Pandey home"
          onClick={() => activateSection("home")}
          className="group inline-flex min-h-11 shrink-0 items-center rounded-md px-1 text-2xl font-extrabold tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
        >
          <span className="text-foreground transition-colors duration-150 group-hover:text-muted-foreground">
            B
          </span>
          <span className="text-accent transition-colors duration-150 group-hover:text-accent-hover">
            P
          </span>
        </Link>

        <div className="hidden min-w-0 items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeSection === item.href.slice(1) ? "page" : undefined}
              onClick={(event) => handleSectionNavigation(event, item.href.slice(1))}
              className={
                activeSection === item.href.slice(1)
                  ? "relative py-2 font-semibold text-accent after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
                  : "rounded-sm py-2 transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
              }
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="active:scale-0.97 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-[background-color,color,transform] duration-150 ease-out hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring lg:hidden"
          >
            {mobileMenuOpen ? <X aria-hidden="true" size={21} /> : <List aria-hidden="true" size={21} />}
          </button>
          {resumeHref ? (
            <a
              href={resumeHref}
              download
              className="active:scale-0.97 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-accent bg-surface px-3 text-xs font-semibold whitespace-nowrap text-accent shadow-[0_8px_24px_rgb(var(--shadow-color)/10%)] transition-[color,background-color,border-color,transform] duration-150 ease-out hover:border-accent-hover hover:bg-accent-soft hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:px-4"
            >
              <Timer aria-hidden="true" className="shrink-0" size={15} weight="bold" />
              <span>Resume</span>
              <DownloadSimple
                aria-hidden="true"
                className="hidden shrink-0 sm:block"
                size={15}
                weight="bold"
              />
            </a>
          ) : null}
        </div>
      </nav>
      <div
        aria-hidden="true"
        className={`navigation-progress absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent transition-[opacity,transform] duration-200 ease-out ${showNavigationProgress ? "scale-x-100 opacity-100" : "pointer-events-none scale-x-0 opacity-0"}`}
        style={{ transform: `scaleX(${navigationProgress})` }}
      />
      <div
        id="mobile-navigation"
        className={`absolute inset-x-0 top-full border-b border-border bg-background/95 px-5 py-4 shadow-elevated backdrop-blur-md transition-[opacity,transform,visibility] duration-200 ease-out sm:px-8 ${mobileMenuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"} lg:hidden`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="flex flex-col gap-1" aria-label="Mobile navigation">
          {navigation.map((item) => {
            const id = item.href.slice(1);
            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={mobileMenuOpen ? 0 : -1}
                aria-current={activeSection === id ? "page" : undefined}
                onClick={(event) => handleSectionNavigation(event, id)}
                className={`flex min-h-11 items-center justify-between rounded-lg px-3 text-sm font-semibold transition-[background-color,color,transform] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${activeSection === id ? "bg-accent-soft text-accent" : "text-muted-foreground hover:bg-surface-subtle hover:text-foreground"}`}
              >
                {item.label}
                {activeSection === id ? <Check aria-hidden="true" className="text-accent" size={16} weight="bold" /> : null}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
