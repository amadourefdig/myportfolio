"use client";

import { useEffect } from "react";
import type { GalleryRingReferences } from "@/components/public/use-gallery-ring";

const AUTO_SPEED_DEG_PER_S = 6;
const FRICTION = 4;
const DESKTOP_RING_RADIUS_SCALE = 1.2;
const MOBILE_RING_RADIUS_SCALE = 1.12;

function renderGalleryRingRotation(
  ringRef: GalleryRingReferences["ringRef"],
  cardRefs: GalleryRingReferences["cardRefs"],
  rotationRef: GalleryRingReferences["rotationRef"],
) {
  const ring = ringRef.current;
  if (!ring) return;

  const rotation = rotationRef.current;
  ring.style.setProperty("--gallery-rotation", `${rotation}deg`);
  cardRefs.current.forEach((card) => {
    if (!card) return;
    const baseAngle = Number.parseFloat(card.dataset.angle ?? "0");
    const depth = (Math.cos(((baseAngle + rotation) * Math.PI) / 180) + 1) / 2;
    card.style.setProperty("--gallery-depth-opacity", (0.35 + depth * 0.65).toFixed(3));
    card.style.setProperty("--gallery-depth-brightness", (0.68 + depth * 0.32).toFixed(3));
  });
}

export function useGalleryRingAnimation(
  projectCount: number,
  references: GalleryRingReferences,
) {
  const {
    orbitRef,
    ringRef,
    cardRefs,
    rotationRef,
    inertiaRef,
    isDraggingRef,
    reducedMotionRef,
  } = references;

  useEffect(() => {
    const orbit = orbitRef.current;
    const ring = ringRef.current;
    const cards = cardRefs.current.filter((card): card is HTMLLIElement => card !== null);
    if (!orbit || !ring || projectCount === 0 || cards.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = reducedMotion.matches;
    let isVisible = false;
    let previousFrameTime: number | null = null;
    let animationFrame: number | null = null;

    const stopAnimation = () => {
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
      previousFrameTime = null;
    };

    const animate = (time: number) => {
      animationFrame = null;
      if (!isVisible || document.hidden || reducedMotion.matches) return;

      const deltaTime = previousFrameTime === null
        ? 0
        : Math.min((time - previousFrameTime) / 1000, 0.05);
      previousFrameTime = time;

      if (!isDraggingRef.current && deltaTime > 0) {
        rotationRef.current = (
          rotationRef.current - AUTO_SPEED_DEG_PER_S * deltaTime + inertiaRef.current * deltaTime
        ) % 360;
        inertiaRef.current *= Math.exp(-FRICTION * deltaTime);
        if (Math.abs(inertiaRef.current) < 0.05) inertiaRef.current = 0;
        renderGalleryRingRotation(ringRef, cardRefs, rotationRef);
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      if (!isVisible || document.hidden || reducedMotion.matches || animationFrame !== null) return;
      previousFrameTime = null;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const updateGeometry = () => {
      const firstCard = cards[0];
      if (!firstCard) return;

      const width = firstCard.offsetWidth;
      const avatarWidth = orbit.querySelector<HTMLDivElement>(".gallery-avatar")?.offsetWidth ?? 0;
      const rootStyle = window.getComputedStyle(orbit);
      const rawGap = rootStyle.getPropertyValue("--gallery-card-gap").trim();
      const gapValue = Number.parseFloat(rawGap);
      const rootFontSize = Number.parseFloat(
        window.getComputedStyle(document.documentElement).fontSize,
      ) || 16;
      let gap = Number.isFinite(gapValue) ? gapValue : 12;
      if (Number.isFinite(gapValue) && rawGap.endsWith("rem")) gap *= rootFontSize;
      const chordRadius = cards.length === 1
        ? width + gap
        : (width + gap) / (2 * Math.sin(Math.PI / cards.length));
      const avatarClearance = (avatarWidth + width) / 2 + gap;
      const radiusScale = window.matchMedia("(max-width: 768px)").matches
        ? MOBILE_RING_RADIUS_SCALE
        : DESKTOP_RING_RADIUS_SCALE;
      const radius = Math.max(chordRadius, avatarClearance) * radiusScale;

      cards.forEach((card, index) => {
        const angle = (index * 360) / cards.length;
        card.dataset.angle = String(angle);
        card.style.setProperty("--gallery-card-angle", `${angle}deg`);
        card.style.setProperty("--gallery-ring-radius", `${radius}px`);
      });
      renderGalleryRingRotation(ringRef, cardRefs, rotationRef);
    };

    const updateMotion = () => {
      reducedMotionRef.current = reducedMotion.matches;
      if (reducedMotion.matches) {
        inertiaRef.current = 0;
        stopAnimation();
        renderGalleryRingRotation(ringRef, cardRefs, rotationRef);
      } else {
        startAnimation();
      }
    };

    const updateVisibility = () => {
      if (document.hidden || !isVisible || reducedMotion.matches) stopAnimation();
      else startAnimation();
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      isVisible = entry.isIntersecting;
      updateVisibility();
    });
    const resizeObserver = new ResizeObserver(updateGeometry);

    visibilityObserver.observe(orbit);
    resizeObserver.observe(orbit);
    reducedMotion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    updateGeometry();

    return () => {
      stopAnimation();
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      reducedMotion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, [
    cardRefs,
    inertiaRef,
    isDraggingRef,
    orbitRef,
    projectCount,
    reducedMotionRef,
    ringRef,
    rotationRef,
  ]);

  return () => renderGalleryRingRotation(ringRef, cardRefs, rotationRef);
}
