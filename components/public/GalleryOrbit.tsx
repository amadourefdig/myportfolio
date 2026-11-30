"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Locale } from "@/lib/messages";
import type { ProjectRecord } from "@/lib/project-types";

interface GalleryOrbitProps {
  projects: ProjectRecord[];
  locale: Locale;
  avatar: string | null | undefined;
  avatarAlt: string;
  projectLabel: string;
}

export function GalleryOrbit({ projects, locale, avatar, avatarAlt, projectLabel }: GalleryOrbitProps) {
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;

    const observer = new IntersectionObserver(([entry]) => {
      orbit.classList.toggle("gallery-orbit--visible", entry.isIntersecting);
    });
    observer.observe(orbit);
    return () => observer.disconnect();
  }, []);

  const orbitRadius = Math.min(456, Math.max(280, projects.length * 36));
  const radiusStyle = {
    "--gallery-radius": `min(${orbitRadius}px, calc((min(75rem, 100vw - 4rem) - 14rem) / 2))`,
  } as CSSProperties;

  function renderCards(isClone = false) {
    return projects.map((project, index) => {
          const angle = 90 + (index / projects.length) * 360;
      return (
        <li
          key={`${isClone ? "clone-" : ""}${project.slug}`}
          className="gallery-orbit-item"
          style={{ "--gallery-angle": `${angle}deg` } as CSSProperties}
          aria-hidden={isClone || undefined}
          inert={isClone || undefined}
        >
          <Link
            href={`/${locale}/projets/${project.slug}`}
            className="gallery-card glass-surface group block overflow-hidden rounded-2xl text-foreground shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none"
            aria-label={`${projectLabel} N°${String(project.number).padStart(2, "0")} : ${project.title}`}
          >
            <div className="gallery-card-face">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <Image src={project.image.src} alt={project.image.alt} fill sizes="(min-width: 1024px) 14rem, 8rem" className="object-cover grayscale transition-[filter] duration-300 group-hover:grayscale-0 motion-reduce:transition-none" />
              </div>
              <div className="p-3">
                <p className="font-heading text-xs font-semibold uppercase tracking-micro-label text-muted">N°{String(project.number).padStart(2, "0")}</p>
                <h3 className="mt-1 line-clamp-2 font-heading text-sm font-semibold leading-snug">{project.title}</h3>
              </div>
            </div>
          </Link>
        </li>
      );
    });
  }

  return (
    <div ref={orbitRef} className="gallery-orbit mx-auto mt-12" style={radiusStyle}>
      <div className="gallery-avatar">
        {avatar ? (
          <Image src={avatar} alt={avatarAlt} fill sizes="(min-width: 1024px) 16rem, 8rem" className="object-contain" />
        ) : (
          <span aria-hidden="true" className="font-heading text-h2 font-bold text-foreground">P<span className="text-link">.</span></span>
        )}
      </div>
      <div className="gallery-card-rotator" role="group" aria-label={projectLabel}>
        <ul className="gallery-orbit-cards">{renderCards()}</ul>
        <ul className="gallery-orbit-cards gallery-orbit-cards--clone" aria-hidden="true" inert>{renderCards(true)}</ul>
      </div>
    </div>
  );
}
