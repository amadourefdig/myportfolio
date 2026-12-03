"use client";

import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/messages";
import type { ProjectRecord } from "@/lib/project-types";
import { useGalleryRing } from "@/components/public/use-gallery-ring";
import type { GalleryCreationRecord } from "@/lib/gallery-creation-queries";
import { useEffect, useRef, useState } from "react";

const RING_TARGET_CARD_COUNT = 10;

interface GalleryOrbitProps {
  projects: ProjectRecord[];
  creations: GalleryCreationRecord[];
  locale: Locale;
  avatar: string | null | undefined;
  avatarAlt: string;
  projectLabel: string;
  viewCreationLabel: string;
  closeCreationLabel: string;
}

type OrbitCard = {
  key: string;
  title: string;
  image: { src: string; alt: string };
  order: number;
  href?: string;
  creation?: GalleryCreationRecord;
};

export function GalleryOrbit({
  projects,
  creations,
  locale,
  avatar,
  avatarAlt,
  projectLabel,
  viewCreationLabel,
  closeCreationLabel,
}: GalleryOrbitProps) {
  const [selectedCreationId, setSelectedCreationId] = useState<string | null>(null);
  const detailDialogRef = useRef<HTMLDialogElement>(null);
  const selectedCardRef = useRef<HTMLButtonElement>(null);
  const cards: OrbitCard[] = [
    ...creations.map((creation) => ({
      key: `creation-${creation.id}`,
      title: creation.title,
      image: creation.image,
      order: creation.order,
      creation,
    })),
    ...projects.map((project) => ({
      key: `project-${project.slug}`,
      title: project.title,
      image: project.image,
      order: project.number - 1,
      href: `/${locale}/projets/${project.slug}`,
    })),
  ].sort((first, second) => first.order - second.order);
  const ringItemCount = Math.max(RING_TARGET_CARD_COUNT, cards.length);
  const cardsBySlot = new Map<number, OrbitCard>();
  cards.forEach((card, cardIndex) => {
    const slotIndex = Math.round((cardIndex * ringItemCount) / cards.length);
    cardsBySlot.set(slotIndex, card);
  });
  const selectedCreation = creations.find((creation) => creation.id === selectedCreationId) ?? null;

  useEffect(() => {
    const dialog = detailDialogRef.current;
    if (!dialog) return;
    if (selectedCreation && !dialog.open) dialog.showModal();
    else if (!selectedCreation && dialog.open) dialog.close();
  }, [selectedCreation]);

  function closeDetails() {
    setSelectedCreationId(null);
    selectedCardRef.current?.focus();
  }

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
              const card = cardsBySlot.get(index);

              return (
                <li
                  key={card?.key ?? `placeholder-${index}`}
                  ref={(element) => {
                    cardRefs.current[index] = element;
                  }}
                  className={card
                    ? "gallery-ring-item"
                    : "gallery-ring-item gallery-ring-placeholder"}
                  data-angle={(index * 360) / ringItemCount}
                  aria-hidden={card ? undefined : true}
                >
                  {card ? (
                    card.creation ? (
                      <button
                        ref={selectedCreationId === card.creation.id ? selectedCardRef : undefined}
                        type="button"
                        className="gallery-card"
                        aria-label={`${viewCreationLabel} : ${card.title}`}
                        onClick={() => setSelectedCreationId(card.creation?.id ?? null)}
                      >
                        <span className="gallery-card-back" aria-hidden="true" />
                        <Image
                          src={card.image.src}
                          alt={card.image.alt}
                          fill
                          sizes="(min-width: 1280px) 176px, (min-width: 768px) 144px, 110px"
                          className="gallery-card-image"
                          draggable={false}
                        />
                      </button>
                    ) : (
                      <Link
                        href={card.href ?? `/${locale}`}
                        className="gallery-card"
                        aria-label={`${projectLabel} : ${card.title}`}
                      >
                        <span className="gallery-card-back" aria-hidden="true" />
                        <Image
                          src={card.image.src}
                          alt={card.image.alt}
                          fill
                          sizes="(min-width: 1280px) 176px, (min-width: 768px) 144px, 110px"
                          className="gallery-card-image"
                          draggable={false}
                        />
                      </Link>
                    )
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
      <dialog
        ref={detailDialogRef}
        aria-labelledby={selectedCreation ? "gallery-creation-title" : undefined}
        className="gallery-artwork-dialog glass-surface rounded-3xl p-6 text-foreground shadow-card-hover sm:p-8"
        onCancel={(event) => {
          event.preventDefault();
          closeDetails();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDetails();
        }}
      >
        {selectedCreation && <article className="grid gap-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              {selectedCreation.category && <p className="font-heading text-sm font-semibold uppercase tracking-micro-label text-link">{selectedCreation.category}</p>}
              <h2 id="gallery-creation-title" className="mt-2 font-heading text-2xl font-semibold">{selectedCreation.title}</h2>
            </div>
            <button type="button" aria-label={closeCreationLabel} onClick={closeDetails} className="grid size-11 shrink-0 place-items-center rounded-xl text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link">×</button>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
            <Image src={selectedCreation.image.src} alt={selectedCreation.image.alt} fill sizes="(min-width: 768px) 44rem, calc(100vw - 3rem)" className="object-contain" />
          </div>
          {selectedCreation.description && <p className="whitespace-pre-line leading-relaxed text-muted">{selectedCreation.description}</p>}
        </article>}
      </dialog>
    </div>
  );
}
