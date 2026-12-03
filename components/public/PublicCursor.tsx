"use client";

import { useEffect, useRef } from "react";

export function PublicCursor() {
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const site = document.querySelector<HTMLElement>(".public-site");
    const cursor = cursorRef.current;
    if (!site || !cursor) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = false;
    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let haloX = 0;
    let haloY = 0;
    let interactive = false;

    const animateHalo = () => {
      const distanceX = pointerX - haloX;
      const distanceY = pointerY - haloY;
      haloX += distanceX * 0.16;
      haloY += distanceY * 0.16;
      cursor.style.setProperty("--cursor-x", `${haloX}px`);
      cursor.style.setProperty("--cursor-y", `${haloY}px`);

      if (Math.abs(distanceX) > 0.25 || Math.abs(distanceY) > 0.25) {
        animationFrame = window.requestAnimationFrame(animateHalo);
      } else {
        haloX = pointerX;
        haloY = pointerY;
        cursor.style.setProperty("--cursor-x", `${haloX}px`);
        cursor.style.setProperty("--cursor-y", `${haloY}px`);
        animationFrame = 0;
      }
    };

    const disableCursor = () => {
      enabled = false;
      site.classList.remove("public-cursor-enabled");
      cursor.classList.remove("is-visible", "is-interactive", "is-pressed");
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };

    const updateAvailability = () => {
      const shouldEnable = finePointer.matches && !reducedMotion.matches;
      if (enabled === shouldEnable) return;
      enabled = shouldEnable;
      if (enabled) site.classList.add("public-cursor-enabled");
      else disableCursor();
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!enabled || event.pointerType !== "mouse") return;
      if (!site.contains(event.target as Node)) {
        cursor.classList.remove("is-visible", "is-interactive");
        if (animationFrame) window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;
      const target = event.target instanceof Element
        ? event.target.closest("a, button, [role='button'], [role='tab']")
        : null;
      const isInteractive = Boolean(target);

      if (interactive !== isInteractive) {
        interactive = isInteractive;
        cursor.classList.toggle("is-interactive", interactive);
      }
      if (animationFrame) return;

      if (!cursor.classList.contains("is-visible")) {
        haloX = pointerX;
        haloY = pointerY;
        cursor.style.setProperty("--cursor-x", `${haloX}px`);
        cursor.style.setProperty("--cursor-y", `${haloY}px`);
        cursor.classList.add("is-visible");
      }
      animationFrame = window.requestAnimationFrame(animateHalo);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (enabled && event.pointerType === "mouse" && site.contains(event.target as Node)) {
        cursor.classList.add("is-pressed");
      }
    };

    const handlePointerUp = () => cursor.classList.remove("is-pressed");
    const handlePointerLeave = () => {
      cursor.classList.remove("is-visible", "is-interactive", "is-pressed");
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    };
    const handleWindowBlur = () => handlePointerLeave();
    const handleVisibilityChange = () => {
      if (document.visibilityState !== "visible") handlePointerLeave();
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("blur", handleWindowBlur);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    site.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handleWindowBlur);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      site.removeEventListener("pointerleave", handlePointerLeave);
      site.classList.remove("public-cursor-enabled");
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <span ref={cursorRef} className="public-cursor" aria-hidden="true">
      <span className="public-cursor-halo" />
    </span>
  );
}
