import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "pulart-button inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 font-heading text-lg font-semibold transition-transform duration-300 motion-safe:active:scale-pressed motion-reduce:transition-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-accent text-white hover:bg-accent-hover active:bg-accent-active",
        cta: "bg-gold text-ink hover:brightness-95 active:brightness-90",
        secondary:
          "border-2 border-link bg-transparent text-link hover:bg-link hover:text-on-link",
        text: "min-h-11 px-2 text-base font-medium text-link underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}
