interface SectionPlaceholderProps {
  children: string;
}

export function SectionPlaceholder({ children }: SectionPlaceholderProps) {
  return (
    <p className="max-w-prose rounded-2xl border border-foreground/10 bg-page p-6 text-muted dark:bg-surface md:p-8">
      {children}
    </p>
  );
}
