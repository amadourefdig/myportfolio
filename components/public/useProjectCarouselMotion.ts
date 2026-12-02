"use client";

import type { FocusEvent } from "react";
import { useEffect, useRef } from "react";

interface ItemPosition {
  element: HTMLElement;
  baseLeft: number;
  left: number;
  width: number;
  gapAfter: number;
}

const AUTO_SCROLL_SPEED = 22;

export function useProjectCarouselMotion() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<ItemPosition[]>([]);
  const isHoveredRef = useRef(false);
  const isFocusedRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);
  const syncAnimationRef = useRef<() => void>(() => {});
  const revealFocusedItemRef = useRef<(item: HTMLElement) => void>(() => {});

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

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReducedMotionRef.current = motionPreference.matches;
    let isVisible = false;
    let isTabVisible = document.visibilityState === "visible";
    let animationFrame: number | null = null;
    let lastFrameTime = 0;
    let positions: ItemPosition[] = [];

    const applyPosition = (item: ItemPosition) => {
      item.element.style.transform = `translate3d(${item.left - item.baseLeft}px, 0, 0)`;
    };
    const measureItems = () => {
      elements.forEach((element) => element.style.removeProperty("transform"));
      const viewportBounds = viewport.getBoundingClientRect();
      const listStyle = window.getComputedStyle(list);
      const paddingLeft = Number.parseFloat(listStyle.paddingLeft) || 0;
      const paddingRight = Number.parseFloat(listStyle.paddingRight) || 0;
      const gap = Number.parseFloat(listStyle.columnGap) || 0;
      const baseLefts = elements.map(
        (element) => element.getBoundingClientRect().left - viewportBounds.left,
      );
      const widths = elements.map((element) => element.getBoundingClientRect().width);
      const totalWidth = widths.reduce((total, width) => total + width, 0)
        + gap * (elements.length - 1)
        + paddingLeft
        + paddingRight;
      const fitsViewport = totalWidth <= viewport.clientWidth;
      const contentWidth = viewport.clientWidth - paddingLeft - paddingRight;
      const slotWidth = contentWidth / elements.length;
      const lefts = fitsViewport
        ? widths.map((width, index) => (
          paddingLeft + index * slotWidth + (slotWidth - width) / 2
        ))
        : baseLefts;

      positions = elements.map((element, index) => {
        const nextIndex = (index + 1) % elements.length;
        const nextLeft = lefts[nextIndex] + (nextIndex === 0 ? viewport.clientWidth : 0);
        const gapAfter = fitsViewport
          ? nextLeft - lefts[index] - widths[index]
          : index < elements.length - 1
            ? Math.max(0, baseLefts[index + 1] - baseLefts[index] - widths[index])
            : gap;

        return {
          element,
          baseLeft: baseLefts[index],
          left: lefts[index],
          width: widths[index],
          gapAfter,
        };
      });
      itemsRef.current = positions;

      if (!prefersReducedMotionRef.current) {
        positions.forEach(applyPosition);
      }
    };
    const shouldAnimate = () => (
      !prefersReducedMotionRef.current
      && isVisible
      && isTabVisible
      && !isHoveredRef.current
      && !isFocusedRef.current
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
      const distance = AUTO_SCROLL_SPEED * elapsed;

      positions.forEach((item) => {
        item.left -= distance;
      });
      positions.forEach((item, index) => {
        if (item.left + item.width < 0) {
          const previousItem = positions[(index - 1 + positions.length) % positions.length];
          item.left = previousItem.left + previousItem.width + previousItem.gapAfter;
        }
        applyPosition(item);
      });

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
      measureItems();
      syncAnimation();
    };
    const revealFocusedItem = (item: HTMLElement) => {
      const currentItem = positions.find((position) => position.element === item);
      if (!currentItem) return;

      const viewportBounds = viewport.getBoundingClientRect();
      const itemBounds = item.getBoundingClientRect();
      const offset = itemBounds.left < viewportBounds.left
        ? viewportBounds.left - itemBounds.left
        : itemBounds.right > viewportBounds.right
          ? viewportBounds.right - itemBounds.right
          : 0;

      positions.forEach((position) => {
        position.left += offset;
        applyPosition(position);
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      syncAnimation();
    }, { threshold: 0.1 });
    const resizeObserver = new ResizeObserver(onResize);

    measureItems();
    syncAnimationRef.current = syncAnimation;
    revealFocusedItemRef.current = revealFocusedItem;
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
    };
  }, []);

  const onFocusCapture = (event: FocusEvent<HTMLDivElement>) => {
    isFocusedRef.current = true;
    if (!prefersReducedMotionRef.current && event.target instanceof HTMLElement) {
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
  const onPointerEnter = () => {
    isHoveredRef.current = true;
    syncAnimationRef.current();
  };
  const onPointerLeave = () => {
    isHoveredRef.current = false;
    syncAnimationRef.current();
  };

  return {
    viewportRef,
    trackRef,
    onFocusCapture,
    onBlurCapture,
    onPointerEnter,
    onPointerLeave,
  };
}
