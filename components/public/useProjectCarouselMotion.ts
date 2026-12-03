"use client";

import type { FocusEvent } from "react";
import { useEffect, useRef } from "react";
import { createProjectCarouselTrack } from "@/components/public/project-carousel-track";

const AUTO_SCROLL_SPEED = 22;

export function useProjectCarouselMotion() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const isFocusedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const inertiaRef = useRef(0);
  const prefersReducedMotionRef = useRef(false);
  const syncAnimationRef = useRef<() => void>(() => {});
  const revealFocusedItemRef = useRef<(item: HTMLElement) => void>(() => {});
  const moveItemsRef = useRef<(distance: number) => void>(() => {});

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const list = track?.firstElementChild;
    if (!(viewport instanceof HTMLElement) || !(track instanceof HTMLElement) || !(list instanceof HTMLElement)) {
      return;
    }

    const elements = Array.from(
      track.querySelectorAll<HTMLElement>("[data-project-carousel-item]"),
    );
    if (elements.length < 2) return;
    const carouselTrack = createProjectCarouselTrack(viewport, list, elements);

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = motionPreference.matches;
    let isVisible = false;
    let isTabVisible = document.visibilityState === "visible";
    let animationFrame: number | null = null;
    let lastFrameTime = 0;
    const measureItems = () => {
      carouselTrack.measure(!prefersReducedMotionRef.current);
    };
    const shouldAnimate = () => (
      !prefersReducedMotionRef.current
      && isVisible
      && isTabVisible
      && !isFocusedRef.current
      && !isDraggingRef.current
    );
    const animate = (time: number) => {
      animationFrame = null;
      if (!shouldAnimate()) {
        lastFrameTime = 0;
        return;
      }

      if (lastFrameTime === 0) lastFrameTime = time;
      const elapsed = Math.min((time - lastFrameTime) / 1000, 0.05);
      lastFrameTime = time;
      const distance = (-AUTO_SCROLL_SPEED + inertiaRef.current) * elapsed;
      carouselTrack.moveBy(distance);
      inertiaRef.current *= Math.exp(-4 * elapsed);
      if (Math.abs(inertiaRef.current) < 0.05) inertiaRef.current = 0;

      animationFrame = window.requestAnimationFrame(animate);
    };
    const syncAnimation = () => {
      if (shouldAnimate()) {
        if (animationFrame === null) {
          lastFrameTime = 0;
          animationFrame = window.requestAnimationFrame(animate);
        }
      } else if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
        lastFrameTime = 0;
      }
    };
    const onResize = () => {
      measureItems();
      syncAnimation();
    };
    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      syncAnimation();
    };
    const onMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotionRef.current = event.matches;
      if (event.matches) inertiaRef.current = 0;
      measureItems();
      syncAnimation();
    };
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      syncAnimation();
    }, { threshold: 0.1 });
    const resizeObserver = new ResizeObserver(onResize);

    measureItems();
    syncAnimationRef.current = syncAnimation;
    revealFocusedItemRef.current = carouselTrack.reveal;
    moveItemsRef.current = carouselTrack.moveBy;
    observer.observe(viewport);
    resizeObserver.observe(viewport);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionPreference.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionPreference.removeEventListener("change", onMotionChange);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
      syncAnimationRef.current = () => {};
      revealFocusedItemRef.current = () => {};
      moveItemsRef.current = () => {};
    };
  }, []);

  const onFocusCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (!(event.target instanceof HTMLElement) || !event.target.matches(":focus-visible")) {
      return;
    }

    isFocusedRef.current = true;
    if (!prefersReducedMotionRef.current) {
      const item = event.target.closest<HTMLElement>("[data-project-carousel-item]");
      if (item) revealFocusedItemRef.current(item);
    }
    syncAnimationRef.current();
  };
  const onBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) {
      return;
    }
    isFocusedRef.current = false;
    syncAnimationRef.current();
  };
  const onDragStart = () => {
    isDraggingRef.current = true;
    inertiaRef.current = 0;
    syncAnimationRef.current();
  };
  const onDragMove = (distance: number) => {
    moveItemsRef.current(distance);
  };
  const onDragEnd = (velocity: number) => {
    isDraggingRef.current = false;
    inertiaRef.current = prefersReducedMotionRef.current ? 0 : velocity;
    syncAnimationRef.current();
  };

  return {
    viewportRef,
    trackRef,
    onFocusCapture,
    onBlurCapture,
    onDragStart,
    onDragMove,
    onDragEnd,
  };
}
