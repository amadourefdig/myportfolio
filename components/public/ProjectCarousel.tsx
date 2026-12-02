"use client";

import type { ReactNode } from "react";
import { useProjectCarouselMotion } from "@/components/public/useProjectCarouselMotion";

interface ProjectCarouselProps {
  children: ReactNode;
  label: string;
  reducedMotionHint: string;
}

export function ProjectCarousel({
  children,
  label,
  reducedMotionHint,
}: ProjectCarouselProps) {
  const {
    viewportRef,
    trackRef,
    onFocusCapture,
    onBlurCapture,
    onPointerEnter,
    onPointerLeave,
  } = useProjectCarouselMotion();

  return (
    <div className="mt-8 min-w-0 w-full px-4 md:px-6 lg:px-8">
      <p className="mb-8 hidden text-sm text-muted motion-reduce:block">
        {reducedMotionHint}
      </p>
      <div
        ref={viewportRef}
        role="region"
        aria-label={label}
        className="min-w-0 w-full overflow-hidden motion-reduce:overflow-visible"
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onFocusCapture={onFocusCapture}
        onBlurCapture={onBlurCapture}
      >
        <div ref={trackRef} className="min-w-0 w-full motion-reduce:!transform-none">
          {children}
        </div>
      </div>
    </div>
  );
}
