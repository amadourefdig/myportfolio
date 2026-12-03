import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/public/SectionHeading";
import { Briefcase, GraduationCap } from "lucide-react";
import type { Locale, SiteMessages } from "@/lib/messages";
import { getPublishedExperiences } from "@/lib/experience-queries";

export async function ExperienceSection({
  copy,
  locale,
}: {
  copy: SiteMessages["experience"];
  locale: Locale;
}) {
  const experiences = await getPublishedExperiences(locale);
  const dateFormatter = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const formatDate = (value: string | null) => {
    if (!value) return null;

    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return null;

    return { value, label: dateFormatter.format(date) };
  };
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

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 bg-page py-16 text-foreground md:py-20 lg:py-24"
    >
      <Container className="grid gap-8">
        <SectionHeading id="experience-heading" eyebrow={copy.eyebrow} heading={copy.heading} />
        {experiences.length === 0 ? (
          <p
            data-scroll-reveal
            className="glass-surface max-w-prose rounded-2xl p-6 text-muted md:p-8"
          >
            {copy.emptyState}
          </p>
        ) : (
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
                const startDate = formatDate(item.startDate);
                const endDate = formatDate(item.endDate);
                const isCurrent = item.type === "experience" && !item.endDate;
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
                    <div className="absolute left-0 top-0 grid size-8 place-items-center lg:relative lg:col-start-1 lg:row-start-2 lg:block lg:h-16 lg:w-full">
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
                        className={`absolute inset-0 z-10 grid place-items-center rounded-full border-2 border-gold-text bg-page text-foreground lg:inset-auto lg:left-1/2 lg:top-0 lg:size-10 lg:-translate-x-1/2 ${
                          index % 2 === 0 ? "lg:bottom-auto" : "lg:top-auto lg:bottom-0"
                        } ${isMostRecent ? "ring-4 ring-gold-text/25" : ""}`}
                      >
                        <TypeIcon aria-hidden="true" className="size-4" />
                      </span>
                    </div>
                    <article
                      className={`glass-surface rounded-2xl p-5 md:p-7 lg:col-start-1 ${
                        index % 2 === 0
                          ? "lg:row-start-1 lg:mb-8 lg:self-end"
                          : "lg:row-start-3 lg:mt-8 lg:self-start"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
                          {item.type === "formation" ? copy.educationLabel : copy.workLabel}
                        </p>
                        <p className="font-heading text-sm font-semibold tracking-micro-label text-gold-text">
                          N°{String(index + 1).padStart(2, "0")}
                        </p>
                        {isMostRecent ? (
                          <p className="font-heading text-sm font-semibold text-gold-text">
                            {copy.latestLabel}
                          </p>
                        ) : null}
                      </div>
                      {startDate || endDate || isCurrent ? (
                        <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                          {startDate ? (
                            <time dateTime={startDate.value}>{startDate.label}</time>
                          ) : null}
                          {startDate && (endDate || isCurrent) ? (
                            <span aria-hidden="true">—</span>
                          ) : null}
                          {endDate ? (
                            <time dateTime={endDate.value}>{endDate.label}</time>
                          ) : isCurrent ? (
                            <span className="font-semibold text-link">{copy.currentLabel}</span>
                          ) : null}
                        </p>
                      ) : null}
                      <h3 className="mt-3 font-heading text-h3 font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-prose font-semibold text-muted">
                        {item.organization}
                      </p>
                      {item.description.trim() ? (
                        <p className="mt-4 max-w-prose whitespace-pre-line leading-relaxed text-foreground">
                          {item.description}
                        </p>
                      ) : null}
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </Container>
    </section>
  );
}
