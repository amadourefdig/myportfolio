interface SectionPlaceholderProps {
  children: string;
}

export function SectionPlaceholder({ children }: SectionPlaceholderProps) {
  return (
    <p className="glass-surface max-w-prose rounded-2xl p-6 text-muted md:p-8">
      {children}
    </p>
  );
}
