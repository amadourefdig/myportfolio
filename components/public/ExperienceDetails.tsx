import { X } from "lucide-react";
import type { Locale, SiteMessages } from "@/lib/messages";
import type { PublicExperience } from "@/lib/experience-queries";

function formatDate(value: string | null, formatter: Intl.DateTimeFormat) {
  if (!value) return null;

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;

  return { value, label: formatter.format(date) };
}

export function ExperienceDetails({
  copy,
  experience,
  index,
  isMostRecent,
  locale,
  onClose,
}: {
  copy: SiteMessages["experience"];
  experience: PublicExperience;
  index: number;
  isMostRecent: boolean;
  locale: Locale;
  onClose: () => void;
}) {
  const dateFormatter = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const startDate = formatDate(experience.startDate, dateFormatter);
  const endDate = formatDate(experience.endDate, dateFormatter);
  const isCurrent = experience.type === "experience" && !experience.endDate;

  return (
    <section
      role="region"
      aria-labelledby="experience-detail-title"
      className="glass-surface mx-auto mt-8 w-full max-w-5xl rounded-2xl p-6 md:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
            {experience.type === "formation" ? copy.educationLabel : copy.workLabel}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="font-heading text-sm font-semibold tracking-micro-label text-gold-text">
              N°{String(index + 1).padStart(2, "0")}
            </p>
            {isMostRecent ? (
              <p className="font-heading text-sm font-semibold text-gold-text">
                {copy.latestLabel}
              </p>
            ) : null}
          </div>
        </div>
        <button
          type="button"
          aria-label={copy.closeDetailLabel}
          onClick={onClose}
          className="grid size-11 shrink-0 place-items-center rounded-xl text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </div>
      <h3
        id="experience-detail-title"
        className="mt-3 font-heading text-h3 font-semibold text-foreground"
      >
        {experience.title}
      </h3>
      {experience.organization.trim() ? (
        <p className="mt-2 max-w-prose font-semibold text-muted">{experience.organization}</p>
      ) : null}
      {startDate || endDate || isCurrent ? (
        <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm text-muted">
          {startDate ? <time dateTime={startDate.value}>{startDate.label}</time> : null}
          {startDate && (endDate || isCurrent) ? <span aria-hidden="true">—</span> : null}
          {endDate ? (
            <time dateTime={endDate.value}>{endDate.label}</time>
          ) : isCurrent ? (
            <span className="font-semibold text-link">{copy.currentLabel}</span>
          ) : null}
        </p>
      ) : null}
      {experience.description.trim() ? (
        <p className="mt-4 max-w-prose whitespace-pre-line leading-relaxed text-foreground">
          {experience.description}
        </p>
      ) : null}
    </section>
  );
}
