"use client";

import { useEffect, useRef, useState } from "react";
import { faBriefcase, faGraduationCap } from "@fortawesome/free-solid-svg-icons";
import type { Locale, SiteMessages } from "@/lib/messages";
import type { PublicExperience } from "@/lib/experience-queries";
import { ExperienceDetails } from "@/components/public/ExperienceDetails";

type ExperienceTimelineProps = {
  copy: SiteMessages["experience"];
  experiences: PublicExperience[];
  locale: Locale;
};

const DESKTOP_ROW_HEIGHT = 224;
const DESKTOP_ROW_GAP = 32;
const ROUTE_CENTER_X = 50;

function buildRoutePath(count: number) {
  const pitch = DESKTOP_ROW_HEIGHT + DESKTOP_ROW_GAP;
  const routeHeight = count * DESKTOP_ROW_HEIGHT + (count - 1) * DESKTOP_ROW_GAP;
  const nodeCenters = Array.from(
    { length: count },
    (_, index) => DESKTOP_ROW_HEIGHT / 2 + index * pitch,
  );
  const pathParts = [`M ${ROUTE_CENTER_X} 0`];
  const points = [...nodeCenters, routeHeight];
  let startY = 0;

  points.forEach((endY, index) => {
    const span = endY - startY;
    const direction = index % 2 === 0 ? -1 : 1;
    const controlX1 = ROUTE_CENTER_X + direction * 88;
    const controlX2 = ROUTE_CENTER_X - direction * 88;
    pathParts.push(
      `C ${controlX1} ${startY + span / 3}, ${controlX2} ${endY - span / 3}, ${ROUTE_CENTER_X} ${endY}`,
    );
    startY = endY;
  });

  return { path: pathParts.join(" "), height: routeHeight };
}

export function ExperienceTimeline({
  copy,
  experiences,
  locale,
}: ExperienceTimelineProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const selectedButtonRef = useRef<HTMLButtonElement>(null);
  const selectedExperience = experiences.find((item) => item.id === selectedId) ?? null;
  const route = buildRoutePath(experiences.length);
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

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;

    if (selectedExperience && !dialog.open) {
      dialog.showModal();
    } else if (!selectedExperience && dialog.open) {
      dialog.close();
    }
  }, [selectedExperience]);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    let animationFrame = 0;
    const updateProgress = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        const bounds = timeline.getBoundingClientRect();
        const focusY = window.innerHeight * 0.72;
        const positionY = focusY - bounds.top;
        const progress = Math.max(0, Math.min(1, positionY / bounds.height));
        const items = Array.from(
          timeline.querySelectorAll<HTMLElement>("[data-timeline-item]"),
        );
        const nextActiveIndex = items.reduce((active, item, index) => {
          const itemBounds = item.getBoundingClientRect();
          return itemBounds.top + itemBounds.height / 2 <= focusY ? index : active;
        }, 0);

        setScrollProgress(progress);
        setActiveIndex(nextActiveIndex);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <div
        ref={timelineRef}
        data-scroll-progress={scrollProgress.toFixed(3)}
        role="region"
        aria-label={copy.timelineLabel}
        tabIndex={0}
        className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-link"
      >
        <ol
          className="relative grid gap-8 lg:gap-y-8"
          data-scroll-reveal-stagger
        >
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px bg-gold-text/25 lg:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute left-5 top-0 z-[1] w-0.5 bg-gold lg:hidden"
            style={{ height: `${scrollProgress * 100}%` }}
          />
          <svg
            aria-hidden="true"
            className="experience-route absolute left-1/2 top-0 hidden h-full w-24 -translate-x-1/2 overflow-visible text-gold lg:block"
            viewBox={`0 0 100 ${route.height}`}
            preserveAspectRatio="none"
          >
            <path
              className="experience-route-track"
              d={route.path}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="4"
            />
            <path
              className="experience-route-progress-glow"
              d={route.path}
              pathLength={1000}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="12"
              style={{ strokeDasharray: 1000, strokeDashoffset: 1000 * (1 - scrollProgress) }}
            />
            <path
              className="experience-route-progress"
              d={route.path}
              pathLength={1000}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="4"
              style={{ strokeDasharray: 1000, strokeDashoffset: 1000 * (1 - scrollProgress) }}
            />
          </svg>

          {experiences.map((item, index) => {
            const isSelected = item.id === selectedId;
            const isCurrent = index === activeIndex;
            const isPassed = index <= activeIndex;
            const isFormation = item.type === "formation";
            const typeIcon = isFormation ? faGraduationCap : faBriefcase;
            const [iconWidth, iconHeight, , , iconPaths] = typeIcon.icon;
            const paths = Array.isArray(iconPaths) ? iconPaths : [iconPaths];
            const number = String(index + 1).padStart(2, "0");

            return (
              <li
                key={item.id}
                data-scroll-reveal
                data-timeline-item
                className="relative grid min-h-36 grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-4 lg:h-56 lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_8rem_minmax(0,1fr)] lg:gap-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-5 top-1/2 z-10 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 shadow-[0_0_0_8px_color-mix(in_srgb,var(--pulart-page)_80%,transparent)] lg:left-1/2 lg:size-20 ${
                    isPassed
                      ? "border-gold bg-gold text-ink shadow-[0_0_30px_color-mix(in_srgb,var(--pulart-gold)_50%,transparent)]"
                      : "border-gold-text bg-page text-foreground"
                  }`}
                >
                  {isCurrent ? (
                    <span className="timeline-node-halo pointer-events-none absolute -inset-3 rounded-full border border-current text-gold-text" />
                  ) : null}
                  <svg
                    aria-hidden="true"
                    className="relative z-10 size-5 lg:size-8"
                    viewBox={`0 0 ${iconWidth} ${iconHeight}`}
                    fill="currentColor"
                  >
                    {paths.map((path, pathIndex) => (
                      <path key={pathIndex} d={path} />
                    ))}
                  </svg>
                </span>

                <span
                  aria-hidden="true"
                  className={`experience-step-number hidden font-heading text-8xl font-bold leading-none lg:block lg:row-start-1 lg:self-center ${
                    index % 2 === 0
                      ? "lg:col-start-3 lg:pl-10"
                      : "lg:col-start-1 lg:justify-self-end lg:pr-10"
                  }`}
                >
                  {number}
                </span>

                <button
                  ref={isSelected ? selectedButtonRef : undefined}
                  type="button"
                  aria-expanded={isSelected}
                  aria-controls="experience-detail"
                  onClick={() =>
                    setSelectedId((current) => (current === item.id ? null : item.id))
                  }
                  className={`glass-surface z-10 col-start-2 flex min-h-24 w-full items-center gap-4 rounded-2xl p-5 text-left text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link lg:row-start-1 lg:min-h-32 lg:max-w-xl lg:p-7 ${
                    index % 2 === 0 ? "lg:col-start-1 lg:justify-self-end" : "lg:col-start-3"
                  } ${
                    isSelected
                      ? "bg-link/10 ring-2 ring-link"
                      : isCurrent
                        ? "ring-2 ring-gold/60 shadow-[0_0_32px_color-mix(in_srgb,var(--pulart-gold)_16%,transparent)]"
                        : "hover:ring-1 hover:ring-link"
                  }`}
                >
                  <span className="shrink-0 font-heading text-sm font-semibold tracking-micro-label text-gold-text">
                    N°{number}
                  </span>
                  <span className="font-heading text-xl font-semibold leading-tight md:text-2xl">
                    {item.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <dialog
        ref={detailDialogRef}
        id="experience-detail"
        aria-labelledby={selectedExperience ? "experience-detail-title" : undefined}
        className="experience-dialog"
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDetails();
        }}
      >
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
      </dialog>
    </>
  );
}
