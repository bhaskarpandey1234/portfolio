import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-5 text-center">
      <p className="font-semibold text-accent">404</p>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="text-muted-foreground">Check the link or visit my main portfolio.</p>
      <Link href="/" className="rounded-xl bg-accent px-5 py-3 font-semibold text-accent-foreground">View portfolio</Link>
    </main>
  );
}
