"use client";

import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/messages";
import type { ProjectRecord } from "@/lib/project-types";
import { useGalleryRing } from "@/components/public/use-gallery-ring";

const RING_TARGET_CARD_COUNT = 10;

interface GalleryOrbitProps {
  projects: ProjectRecord[];
  locale: Locale;
  avatar: string | null | undefined;
  avatarAlt: string;
  projectLabel: string;
}

export function GalleryOrbit({
  projects,
  locale,
  avatar,
  avatarAlt,
  projectLabel,
}: GalleryOrbitProps) {
  const ringItemCount = Math.max(RING_TARGET_CARD_COUNT, projects.length);
  const projectsBySlot = new Map<number, ProjectRecord>();
  projects.forEach((project, projectIndex) => {
    const slotIndex = Math.round((projectIndex * ringItemCount) / projects.length);
    projectsBySlot.set(slotIndex, project);
  });

  const {
    orbitRef,
    ringRef,
    cardRefs,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onLostPointerCapture,
    onClickCapture,
    onKeyDown,
  } = useGalleryRing(ringItemCount);

  return (
    <div
      ref={orbitRef}
      className="gallery-orbit mx-auto"
      data-scroll-reveal
      role="region"
      aria-label={projectLabel}
      aria-describedby="gallery-drag-label"
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onLostPointerCapture={onLostPointerCapture}
      onClickCapture={onClickCapture}
      onKeyDown={onKeyDown}
    >
      <div className="gallery-orbit-scene">
        <div className="gallery-orbit-stage">
          <div className="gallery-avatar">
            {avatar ? (
              <Image
                src={avatar}
                alt={avatarAlt}
                fill
                sizes="(min-width: 1280px) 30rem, (min-width: 768px) 27rem, 16rem"
                className="gallery-avatar-image"
                draggable={false}
              />
            ) : (
              <span aria-hidden="true" className="gallery-avatar-fallback">P<span>.</span></span>
            )}
          </div>
          <ul ref={ringRef} className="gallery-ring">
            {Array.from({ length: ringItemCount }, (_, index) => {
              const project = projectsBySlot.get(index);

              return (
                <li
                  key={project?.slug ?? `placeholder-${index}`}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  className={project
                    ? "gallery-ring-item"
                    : "gallery-ring-item gallery-ring-placeholder"}
                  data-angle={(index * 360) / ringItemCount}
                  aria-hidden={project ? undefined : true}
                >
                  {project ? (
                    <Link
                      href={`/${locale}/projets/${project.slug}`}
                      className="gallery-card"
                      aria-label={`${projectLabel} : ${project.title}`}
                    >
                      <span className="gallery-card-back" aria-hidden="true" />
                      {project.image.src ? (
                        <Image
                          src={project.image.src}
                          alt={project.title}
                          fill
                          sizes="(min-width: 1280px) 176px, (min-width: 768px) 144px, 110px"
                          className="gallery-card-image"
                          draggable={false}
                        />
                      ) : (
                        <span className="gallery-card-placeholder-face gallery-card-title" aria-hidden="true">
                          {project.title}
                        </span>
                      )}
                    </Link>
                  ) : (
                    <>
                      <span className="gallery-card-placeholder-face" aria-hidden="true" />
                      <span className="gallery-card-back" aria-hidden="true" />
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
