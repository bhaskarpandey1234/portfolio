"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { ArrowRight, X } from "@phosphor-icons/react";
import { getScrollDestination, scrollToPosition } from "./smooth-scroll";

type Tone = "success" | "error" | "info";
type Notice = { text: string; tone: Tone };
const Feedback = createContext<(text: string, tone?: Tone) => void>(() => {});
export const useToast = () => useContext(Feedback);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<Notice | null>(null);
  const notify = useCallback((text: string, tone: Tone = "error") => {
    setNotice({ text, tone });
  }, []);
  useEffect(() => {
    if (!notice || notice.tone === "error") return;
    const timer = setTimeout(() => setNotice(null), 2500);
    return () => clearTimeout(timer);
  }, [notice]);
  return (
    <Feedback.Provider value={notify}>
      {children}
      <div className="pointer-events-none fixed inset-x-4 bottom-5 z-modal flex justify-center sm:justify-end" aria-live="polite">
        {notice && (
          <div className="action-toast pointer-events-auto flex max-w-sm items-center gap-3 rounded-xl border border-border bg-surface py-2 ps-4 pe-2 text-sm font-medium text-foreground shadow-elevated">
            <span className={notice.tone === "error" ? "text-red-700 dark:text-red-300" : "text-accent"}>{notice.text}</span>
            <button type="button" aria-label="Dismiss notification" className="grid size-11 shrink-0 place-items-center" onClick={() => setNotice(null)}><X size={16} /></button>
          </div>
        )}
      </div>
    </Feedback.Provider>
  );
}

export function LoadingSpinner({ size = 18 }: { size?: number }) {
  return <span role="status" className="action-spinner inline-flex shrink-0 rounded-full border-2 border-current border-e-transparent" style={{ width: size, height: size }}><span className="sr-only">Loading</span></span>;
}

const feedbackMs = 800;

export function waitForFeedback(signal: AbortSignal) {
  return new Promise<void>(resolve => {
    const timer = setTimeout(resolve, feedbackMs);
    signal.addEventListener("abort", () => { clearTimeout(timer); resolve(); }, { once: true });
  });
}

export function usePendingAction() {
  const [pending, setPending] = useState("");
  const current = useRef<AbortController | null>(null);
  const notify = useToast();
  useEffect(() => () => current.current?.abort(), []);
  async function run(key: string, task: (signal: AbortSignal) => Promise<void>, error = "Something went wrong. Please try again.") {
    if (current.current && !current.current.signal.aborted) return;
    const controller = new AbortController();
    current.current = controller;
    setPending(key);
    try {
      await task(controller.signal);
    } catch {
      if (!controller.signal.aborted) notify(error);
    } finally {
      if (!controller.signal.aborted) setPending("");
      controller.abort();
      if (current.current === controller) current.current = null;
    }
  }
  function handoff(event: MouseEvent<HTMLAnchorElement>, key: string) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (current.current) return event.preventDefault();
    // Keep external links in the original user gesture so new tabs aren't blocked.
    void run(key, waitForFeedback);
  }
  function delayed(key: string, trigger: HTMLElement, action: (signal: AbortSignal) => void | Promise<void>) {
    void run(key, async signal => {
      const cancel = (event: Event) => {
        if (event.type === "click" && trigger.contains(event.target as Node)) return;
        if (event instanceof KeyboardEvent && !["Escape", "Tab", "Home", "End", "ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(event.key)) return;
        current.current?.abort();
        setPending("");
      };
      for (const type of ["click", "wheel", "touchmove", "keydown", "popstate", "hashchange"]) {
        window.addEventListener(type, cancel, { capture: true, passive: true, signal });
      }
      await waitForFeedback(signal);
      if (!signal.aborted) await action(signal);
    });
  }
  return { pending, run, handoff, delayed };
}

export function useSectionNavigation() {
  const { pending, delayed } = usePendingAction();
  const notify = useToast();
  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hash = event.currentTarget.hash;
    const section = document.getElementById(hash.slice(1));
    if (!section) return notify("This section is currently unavailable.");
    delayed(hash, event.currentTarget, async signal => {
      if (location.hash === hash) history.replaceState(history.state, "", hash);
      else history.pushState(history.state, "", hash);
      await new Promise<void>(resolve => {
        const finish = () => resolve();
        const timer = setTimeout(finish, 4000);
        signal.addEventListener("abort", () => { clearTimeout(timer); finish(); });
        scrollToPosition(getScrollDestination(section), finish);
      });
    });
  }
  return { pending, navigate };
}

export function WorkLink({ className }: { className: string }) {
  const { pending, navigate } = useSectionNavigation();
  return (
    <a href="#projects" className={className} aria-busy={!!pending} onClick={navigate}>
      View my work
      {pending ? <LoadingSpinner /> : <ArrowRight aria-hidden="true" className="shrink-0 transition-transform duration-150 group-hover:translate-x-1" size={18} weight="bold" />}
    </a>
  );
}
