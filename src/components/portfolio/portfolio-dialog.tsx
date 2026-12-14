"use client";

import { X } from "@phosphor-icons/react";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import styles from "./project-case-study.module.css";

type Props = { titleId: string; closeLabel: string; onClose: () => void; children: ReactNode };

export function PortfolioDialog({ titleId, closeLabel, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  function dismiss() {
    const dialog = ref.current;
    if (!dialog || dialog.dataset.closing) return;
    dialog.dataset.closing = "true";
    const animations = dialog.getAnimations();
    if (!animations.length) return onClose();
    void Promise.allSettled(animations.map(animation => animation.finished)).then(onClose);
  }

  return createPortal(
    <dialog
      ref={ref}
      data-lenis-prevent=""
      aria-labelledby={titleId}
      className={`${styles.dialog} m-auto w-[calc(100%-1.5rem)] max-w-170 overflow-hidden rounded-[1.25rem] bg-surface text-foreground shadow-elevated`}
      onCancel={event => {
        event.preventDefault();
        dismiss();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="relative">
        <button
          type="button"
          aria-label={closeLabel}
          onClick={dismiss}
          className="absolute end-2 top-2 z-navigation grid size-11 place-items-center rounded-full bg-surface text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground focus-visible:outline-2 focus-visible:outline-focus-ring sm:end-5 sm:top-5"
        >
          <X size={20} aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>,
    document.body,
  );
}
