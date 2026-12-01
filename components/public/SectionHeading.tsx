interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  heading: string;
}

export function SectionHeading({ id, eyebrow, heading }: SectionHeadingProps) {
  return (
    <div data-scroll-reveal>
      <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">
        {eyebrow}
      </p>
      <h2 id={id} tabIndex={-1} className="mt-4 max-w-prose font-heading text-h2 font-semibold text-foreground">
        {heading}
      </h2>
    </div>
  );
}
