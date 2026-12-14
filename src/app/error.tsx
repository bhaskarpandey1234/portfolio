"use client";

import { useTransition } from "react";
import { LoadingSpinner } from "@/components/portfolio/action-feedback";

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  const [pending, start] = useTransition();
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-3xl font-bold">The portfolio couldn’t load</h1>
      <p className="text-muted-foreground">Please try opening this page again.</p>
      <button disabled={pending} onClick={() => start(retry)} className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-semibold text-accent-foreground">
        {pending && <LoadingSpinner />} Try again
      </button>
    </main>
  );
}
