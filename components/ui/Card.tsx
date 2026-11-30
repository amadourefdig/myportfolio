import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"article">;

export function Card({ className, ...props }: CardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl bg-surface text-foreground shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-card-hover motion-reduce:transition-none",
        className,
      )}
      {...props}
    />
  );
}
