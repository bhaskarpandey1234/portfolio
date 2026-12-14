"use client";

import { Check, Compass, FirstAidKit } from "@phosphor-icons/react";
import { PortfolioDialog } from "./portfolio-dialog";
import type { Project } from "./portfolio-types";

type Props = { project: Project; onClose: () => void };

export function ProjectCaseStudy({ project, onClose }: Props) {
  const healthcare = project.preview === "schedula";
  const Icon = healthcare ? FirstAidKit : Compass;

  return (
    <PortfolioDialog titleId="case-title" closeLabel="Close project details" onClose={onClose}>
        <div tabIndex={0} aria-label="Project details" role="region" className="flex max-h-[88dvh] flex-col gap-6 overflow-y-auto overscroll-contain p-5 text-[0.9375rem] leading-6 break-words text-muted-foreground outline-offset-[-3px] focus-visible:outline-2 focus-visible:outline-focus-ring sm:p-8">
          <div className="flex flex-col gap-1 border-b border-border pb-5">
            <p className="flex items-center gap-2 pe-10 text-sm font-semibold text-accent">
              <Icon className="shrink-0" size={20} weight="duotone" aria-hidden="true" />
              {healthcare ? "Healthcare" : "Travel"}
            </p>
            <h2 id="case-title" className="pe-10 text-[2rem] leading-tight font-bold tracking-tight text-foreground">{project.title}</h2>
            <p className="text-base font-medium text-foreground">{project.eyebrow}</p>
            <p className="text-[0.8125rem]">{project.dates}</p>
          </div>
          <section className="flex flex-col gap-2">
            <h3 className="text-base font-semibold text-foreground">Overview</h3>
            <p>{project.overview} {project.architecture}</p>
          </section>
          <section className="flex flex-col gap-2">
            <h3 className="text-base font-semibold text-foreground">Key contributions</h3>
            <ul className="flex flex-col gap-2">
              {project.highlights.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <Check aria-hidden="true" className="h-6 shrink-0 text-accent" size={16} weight="bold" />
                  <span>{item.split(/(\d+[%+])/).map((part, index) =>
                    index % 2 ? <strong key={index} className="text-accent">{part}</strong> : part
                  )}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="flex flex-col gap-3">
            <h3 className="text-base font-semibold text-foreground">Technology stack</h3>
            <ul className="flex flex-wrap gap-2">
              {project.technologies.map(name => (
                <li key={name} className="rounded-lg bg-surface-subtle px-3 py-1 text-xs font-medium text-foreground">{name}</li>
              ))}
            </ul>
          </section>
        </div>
    </PortfolioDialog>
  );
}
