import { ToastProvider } from "./action-feedback";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "./smooth-scroll";
import { IntroReveal } from "@/components/portfolio/intro-reveal";
import { PortfolioAbout } from "@/components/portfolio/portfolio-about";
import { PortfolioContact } from "@/components/portfolio/portfolio-contact";
import { PortfolioExperience } from "@/components/portfolio/portfolio-experience";
import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { PortfolioProjects } from "@/components/portfolio/portfolio-projects";
import { PortfolioTechStack } from "@/components/portfolio/portfolio-tech-stack";
import type { PortfolioProfile } from "@/components/portfolio/portfolio-types";
import { SiteHeader } from "@/components/portfolio/site-header";

export function PortfolioPage({ profile }: { profile?: PortfolioProfile }) {
  return (
    <ToastProvider>
    <div className="relative isolate flex min-h-[100dvh] w-full flex-col overflow-x-hidden bg-background font-sans text-foreground">
      <IntroReveal />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-56 top-[15%] z-content size-[30rem] rounded-full bg-[radial-gradient(circle,var(--hero-aura)_0%,transparent_70%)] blur-3xl sm:-start-48"
      />
      <SmoothScroll />
      <SiteHeader resumeHref={profile?.resumeHref} />
      <main id="main-content" className="relative z-content flex flex-1 pt-[var(--navigation-height)]">
        <div className="portfolio-page-content flex w-full flex-col">
          <PortfolioHero profile={profile} />
          <PortfolioAbout profile={profile} />
          <PortfolioProjects profile={profile} />
          <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-section sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
            <PortfolioExperience profile={profile} />
          </div>
          <PortfolioTechStack profile={profile} />
          <div className={cn("mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12", profile?.compact ? "pt-6 pb-10 lg:pb-16" : "py-section")}>
            <PortfolioContact profile={profile} />
          </div>
        </div>
      </main>
    </div>
    </ToastProvider>
  );
}
