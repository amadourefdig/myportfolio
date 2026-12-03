import Image from "next/image";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  number: number;
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  technologies: string[];
  links: {
    demo?: string;
    code?: string;
  };
  featuredLabel?: string;
  labels: {
    demo: string;
    code: string;
  };
  children?: ReactNode;
}

export function ProjectCard({
  number,
  title,
  description,
  image,
  technologies,
  links,
  featuredLabel,
  labels,
  children,
}: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col">
      {image.src ? (
        <div className="relative aspect-video overflow-hidden bg-surface">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            draggable={false}
            sizes="(min-width: 1280px) 448px, (min-width: 768px) 50vw, 100vw"
            className="project-image object-cover"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-heading text-sm font-semibold uppercase tracking-micro-label text-muted">
          <span>N°{String(number).padStart(2, "0")}</span>
          {featuredLabel ? (
            <>
              <span aria-hidden="true" className="size-1 rounded-full bg-gold" />
              <span className="text-gold-text">{featuredLabel}</span>
            </>
          ) : null}
        </p>
        <h3 className="font-heading text-2xl font-semibold text-foreground lg:text-h3">{title}</h3>
        <p className="line-clamp-2 text-base text-muted">{description}</p>
        {technologies.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full bg-page px-3 py-2 text-sm text-foreground"
              >
                {technology}
              </li>
            ))}
          </ul>
        ) : null}
        {children || links.demo || links.code ? (
          <div className="mt-auto grid justify-items-start gap-2 pt-2">
            {children}
            {links.demo || links.code ? <div className="flex flex-wrap gap-2">
              {links.demo ? (
                <a
                  className={cn(buttonVariants({ variant: "text" }))}
                  href={links.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  {labels.demo}
                </a>
              ) : null}
              {links.code ? (
                <a
                  className={cn(buttonVariants({ variant: "text" }))}
                  href={links.code}
                  target="_blank"
                  rel="noreferrer"
                >
                  {labels.code}
                </a>
              ) : null}
            </div> : null}
          </div>
        ) : null}
      </div>
    </Card>
  );
}
