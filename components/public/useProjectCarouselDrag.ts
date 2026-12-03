"use client";

import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { useRef } from "react";

interface ProjectCarouselDragOptions {
  onDragStart: () => void;
  onDragMove: (distance: number) => void;
  onDragEnd: (velocity: number) => void;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;
  distance: number;
  velocity: number;
  isDragging: boolean;
}

const DRAG_THRESHOLD = 6;
const MAX_INERTIA_SPEED = 1200;

export function useProjectCarouselDrag({
  onDragStart,
  onDragMove,
  onDragEnd,
}: ProjectCarouselDragOptions) {
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);

  const finishPointer = (
    pointerId: number,
    allowInertia: boolean,
    element: HTMLDivElement,
  ) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== pointerId) return;

    dragRef.current = null;
    if (drag.isDragging) {
      onDragEnd(allowInertia ? drag.velocity : 0);
    }

    if (drag.distance > DRAG_THRESHOLD) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }

    element.classList.remove("is-dragging");
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      distance: 0,
      velocity: 0,
      isDragging: false,
    };
    suppressClickRef.current = false;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.lastX;
    const elapsed = Math.max(event.timeStamp - drag.lastTime, 1);
    const horizontalDistance = Math.abs(event.clientX - drag.startX);
    const verticalDistance = Math.abs(event.clientY - drag.startY);
    drag.distance = Math.max(
      drag.distance,
      Math.hypot(horizontalDistance, verticalDistance),
    );

    if (
      !drag.isDragging
      && horizontalDistance > DRAG_THRESHOLD
      && horizontalDistance >= verticalDistance
    ) {
      drag.isDragging = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.classList.add("is-dragging");
      onDragStart();
    }

    if (drag.isDragging) {
      drag.velocity = Math.max(
        -MAX_INERTIA_SPEED,
        Math.min(MAX_INERTIA_SPEED, (deltaX * 1000) / elapsed),
      );
      onDragMove(deltaX);
    }

    drag.lastX = event.clientX;
    drag.lastTime = event.timeStamp;
  };

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? -1 : 1;
    onDragMove(direction * event.currentTarget.clientWidth * 0.75);
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp: (event: PointerEvent<HTMLDivElement>) => {
      finishPointer(event.pointerId, true, event.currentTarget);
    },
    onPointerCancel: (event: PointerEvent<HTMLDivElement>) => {
      finishPointer(event.pointerId, false, event.currentTarget);
    },
    onLostPointerCapture: (event: PointerEvent<HTMLDivElement>) => {
      finishPointer(event.pointerId, false, event.currentTarget);
    },
    onClickCapture,
    onKeyDown,
  };
}
