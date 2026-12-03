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
        className="mx-auto w-full max-w-5xl"
      >
        <ol
          className="relative grid gap-6 before:absolute before:bottom-12 before:left-6 before:top-12 before:w-1 before:rounded-full before:bg-gold-text md:gap-8 lg:before:bottom-16 lg:before:left-8 lg:before:top-16"
          data-scroll-reveal-stagger
        >
          {experiences.map((item, index) => {
            const isSelected = item.id === selectedId;
            const isMostRecent = item.id === mostRecent?.id;
            const TypeIcon = item.type === "formation" ? GraduationCap : Briefcase;

            return (
              <li
                key={item.id}
                data-scroll-reveal
                className="relative min-h-24 pl-16 lg:min-h-32 lg:pl-24"
              >
                <span
                  className={`absolute left-0 top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full border-2 lg:size-16 ${
                    isMostRecent
                      ? "border-gold-text bg-gold-text text-page"
                      : "border-gold-text bg-page text-foreground"
                  } ${
                    isSelected ? "ring-4 ring-link/30 ring-offset-2 ring-offset-page" : ""
                  }`}
                >
                  <TypeIcon aria-hidden="true" className="size-5 lg:size-6" />
                </span>
                <h3>
                  <button
                    ref={isSelected ? selectedButtonRef : undefined}
                    type="button"
                    aria-expanded={isSelected}
                    aria-controls="experience-detail"
                    onClick={() =>
                      setSelectedId((current) => (current === item.id ? null : item.id))
                    }
                    className={`glass-surface flex min-h-24 w-full items-center gap-4 rounded-2xl p-5 text-left text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link md:gap-6 md:p-7 lg:min-h-32 lg:gap-8 lg:p-8 ${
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
