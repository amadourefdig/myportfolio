"use client";

import { useRef, useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import type { Locale, SiteMessages } from "@/lib/messages";
import type { PublicExperience } from "@/lib/experience-queries";
import { ExperienceDetails } from "@/components/public/ExperienceDetails";

type ExperienceTimelineProps = {
  copy: SiteMessages["experience"];
  experiences: PublicExperience[];
  locale: Locale;
};

export function ExperienceTimeline({
  copy,
  experiences,
  locale,
}: ExperienceTimelineProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedButtonRef = useRef<HTMLButtonElement>(null);
  const selectedExperience = experiences.find((item) => item.id === selectedId) ?? null;
  const mostRecent = experiences.reduce<{ id: string; timestamp: number } | null>(
    (latest, item) => {
      if (!item.startDate) return latest;

      const timestamp = Date.parse(`${item.startDate}T00:00:00Z`);
      if (!Number.isFinite(timestamp) || (latest && timestamp <= latest.timestamp)) {
        return latest;
      }

      return { id: item.id, timestamp };
    },
    null,
  );
  const closeDetails = () => {
    setSelectedId(null);
    selectedButtonRef.current?.focus();
  };

  return (
    <>
      <div
        role="region"
        aria-label={copy.timelineLabel}
        tabIndex={0}
        className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link lg:overflow-x-auto lg:pb-4"
      >
        <ol
          className="relative grid gap-8 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-gold-text lg:mx-auto lg:w-max lg:auto-cols-max lg:grid-flow-col lg:grid-rows-[auto_auto_auto] lg:gap-0 lg:overflow-hidden lg:before:hidden"
          data-scroll-reveal-stagger
        >
          {experiences.map((item, index) => {
            const isSelected = item.id === selectedId;
            const isMostRecent = item.id === mostRecent?.id;
            const nodeY = index % 2 === 0 ? 20 : 44;
            const previousY = index === 0 ? nodeY : index % 2 === 0 ? 44 : 20;
            const nextY =
              index === experiences.length - 1 ? nodeY : index % 2 === 0 ? 44 : 20;
            const wavePath = `M 0 ${previousY} C 25 ${previousY}, 25 ${nodeY}, 50 ${nodeY} C 75 ${nodeY}, 75 ${nextY}, 100 ${nextY}`;
            const TypeIcon = item.type === "formation" ? GraduationCap : Briefcase;

            return (
              <li
                key={item.id}
                data-scroll-reveal
                className="relative grid gap-3 pl-12 lg:w-72 lg:row-span-3 lg:grid-rows-subgrid lg:pl-0"
              >
                <div className="absolute left-0 top-4 grid size-8 place-items-center lg:relative lg:col-start-1 lg:row-start-2 lg:top-0 lg:block lg:h-16 lg:w-full">
                  <svg
                    aria-hidden="true"
                    className="absolute left-1/2 top-0 hidden h-16 w-[200%] -translate-x-1/2 overflow-visible text-gold-text lg:block"
                    viewBox="0 0 100 64"
                    preserveAspectRatio="none"
                  >
                    <path
                      d={wavePath}
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="4"
                    />
                  </svg>
                  <span
                    className={`absolute inset-0 z-10 grid place-items-center rounded-full border-2 border-gold-text bg-page text-foreground ${
                      isSelected
                        ? "ring-2 ring-link ring-offset-2 ring-offset-page"
                        : isMostRecent
                          ? "ring-4 ring-gold-text/25"
                          : ""
                    } lg:inset-auto lg:left-1/2 lg:top-0 lg:size-10 lg:-translate-x-1/2 ${
                      index % 2 === 0 ? "lg:bottom-auto" : "lg:top-auto lg:bottom-0"
                    }`}
                  >
                    <TypeIcon aria-hidden="true" className="size-4" />
                  </span>
                </div>
                <h3
                  className={`lg:col-start-1 ${
                    index % 2 === 0
                      ? "lg:row-start-1 lg:mb-8 lg:self-end"
                      : "lg:row-start-3 lg:mt-8 lg:self-start"
                  }`}
                >
                  <button
                    ref={isSelected ? selectedButtonRef : undefined}
                    type="button"
                    aria-expanded={isSelected}
                    aria-controls="experience-detail"
                    onClick={() =>
                      setSelectedId((current) => (current === item.id ? null : item.id))
                    }
                    className={`glass-surface flex min-h-20 w-full items-center gap-4 rounded-2xl p-4 text-left text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link ${
                      isSelected ? "bg-link/10 ring-2 ring-link" : "hover:ring-1 hover:ring-link"
                    }`}
                  >
                    <span className="shrink-0 font-heading text-sm font-semibold tracking-micro-label text-gold-text">
                      N°{String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-h3 font-semibold">{item.title}</span>
                  </button>
                </h3>
              </li>
            );
          })}
        </ol>
      </div>
      <div id="experience-detail" hidden={!selectedExperience} aria-live="polite">
        {selectedExperience ? (
          <ExperienceDetails
            copy={copy}
            experience={selectedExperience}
            index={experiences.findIndex((item) => item.id === selectedExperience.id)}
            isMostRecent={selectedExperience.id === mostRecent?.id}
            locale={locale}
            onClose={closeDetails}
          />
        ) : null}
      </div>
    </>
  );
}
