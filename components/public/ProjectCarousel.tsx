"use client";

import type { ReactNode } from "react";
import { useProjectCarouselMotion } from "@/components/public/useProjectCarouselMotion";
import { useProjectCarouselDrag } from "@/components/public/useProjectCarouselDrag";

interface ProjectCarouselProps {
  children: ReactNode;
  label: string;
  dragHint: string;
  reducedMotionHint: string;
}

export function ProjectCarousel({
  children,
  label,
  dragHint,
  reducedMotionHint,
}: ProjectCarouselProps) {
  const {
    viewportRef,
    trackRef,
    onFocusCapture,
    onBlurCapture,
    onDragStart,
    onDragMove,
    onDragEnd,
  } = useProjectCarouselMotion();
  const dragHandlers = useProjectCarouselDrag({
    onDragStart,
    onDragMove,
    onDragEnd,
  });

  return (
    <div className="mt-8 min-w-0 w-full px-4 md:px-6 lg:px-8">
      <p className="mb-8 hidden text-sm text-muted motion-reduce:block">
        {reducedMotionHint}
      </p>
      <div
        ref={viewportRef}
        role="region"
        aria-label={label}
        aria-describedby="projects-drag-hint"
        tabIndex={0}
        className="min-w-0 w-full cursor-grab select-none overflow-hidden touch-pan-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link focus-visible:ring-offset-2 active:cursor-grabbing motion-reduce:overflow-visible"
        onPointerDown={dragHandlers.onPointerDown}
        onPointerMove={dragHandlers.onPointerMove}
        onPointerUp={dragHandlers.onPointerUp}
        onPointerCancel={dragHandlers.onPointerCancel}
        onLostPointerCapture={dragHandlers.onLostPointerCapture}
        onClickCapture={dragHandlers.onClickCapture}
        onKeyDown={dragHandlers.onKeyDown}
        onFocusCapture={onFocusCapture}
        onBlurCapture={onBlurCapture}
      >
        <p id="projects-drag-hint" className="sr-only">
          {dragHint}
        </p>
        <div ref={trackRef} className="min-w-0 w-full motion-reduce:!transform-none">
          {children}
        </div>
      </div>
    </div>
  );
}
