"use client";

import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { useRef } from "react";
import { useGalleryRingAnimation } from "@/components/public/use-gallery-ring-animation";

export interface GalleryRingReferences {
  orbitRef: { current: HTMLDivElement | null };
  ringRef: { current: HTMLUListElement | null };
  cardRefs: { current: Array<HTMLLIElement | null> };
  rotationRef: { current: number };
  inertiaRef: { current: number };
  isDraggingRef: { current: boolean };
  reducedMotionRef: { current: boolean };
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  lastTime: number;
  distance: number;
  velocity: number;
  hasPointerCapture: boolean;
}

const DRAG_SENSITIVITY = 0.25;
const CLICK_DRAG_THRESHOLD = 6;
const MAX_INERTIA_DEG_PER_S = 540;

function normalizeAngle(angle: number) {
  return ((angle % 360) + 360) % 360;
}

export function useGalleryRing(projectCount: number) {
  const orbitRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLUListElement | null>(null);
  const cardRefs = useRef<Array<HTMLLIElement | null>>([]);
  const rotationRef = useRef(45);
  const inertiaRef = useRef(0);
  const isDraggingRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);

  const references = {
    orbitRef,
    ringRef,
    cardRefs,
    rotationRef,
    inertiaRef,
    isDraggingRef,
    reducedMotionRef,
  };
  const renderRotation = useGalleryRingAnimation(projectCount, references);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || projectCount === 0) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      distance: 0,
      velocity: 0,
      hasPointerCapture: false,
    };
    isDraggingRef.current = true;
    suppressClickRef.current = false;
    event.currentTarget.classList.add("is-dragging");
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.lastX;
    const elapsed = Math.max(event.timeStamp - drag.lastTime, 1);
    drag.distance = Math.max(
      drag.distance,
      Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY),
    );
    const horizontalDistance = Math.abs(event.clientX - drag.startX);
    const verticalDistance = Math.abs(event.clientY - drag.startY);
    if (
      !drag.hasPointerCapture
      && horizontalDistance > CLICK_DRAG_THRESHOLD
      && horizontalDistance >= verticalDistance
    ) {
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.hasPointerCapture = true;
    }

    drag.velocity = Math.max(
      -MAX_INERTIA_DEG_PER_S,
      Math.min(MAX_INERTIA_DEG_PER_S, (deltaX * DRAG_SENSITIVITY * 1000) / elapsed),
    );
    drag.lastX = event.clientX;
    drag.lastTime = event.timeStamp;
    rotationRef.current = normalizeAngle(rotationRef.current + deltaX * DRAG_SENSITIVITY);
    suppressClickRef.current = drag.distance > CLICK_DRAG_THRESHOLD;
    renderRotation();
  };

  const finishPointer = (pointerId: number, allowInertia: boolean) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== pointerId) return;

    dragRef.current = null;
    isDraggingRef.current = false;
    inertiaRef.current = allowInertia && !reducedMotionRef.current ? drag.velocity : 0;
    orbitRef.current?.classList.remove("is-dragging");

    if (suppressClickRef.current) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
  };

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || projectCount === 0) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const step = 360 / projectCount;
    rotationRef.current = normalizeAngle(
      rotationRef.current + (event.key === "ArrowLeft" ? -step : step),
    );
    inertiaRef.current = 0;
    renderRotation();
  };

  return {
    ...references,
    onPointerDown,
    onPointerMove,
    onPointerUp: (event: PointerEvent<HTMLDivElement>) => finishPointer(event.pointerId, true),
    onPointerCancel: (event: PointerEvent<HTMLDivElement>) => finishPointer(event.pointerId, false),
    onLostPointerCapture: (event: PointerEvent<HTMLDivElement>) => finishPointer(event.pointerId, false),
    onClickCapture,
    onKeyDown,
  };
}
