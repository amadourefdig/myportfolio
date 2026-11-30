import type { Locale } from "@/lib/messages";
import type { ProjectRecord } from "@/lib/project-types";

export const profileByLocale = {
  fr: {
    name: "Ton nom ici",
    title: "Ton titre professionnel",
    introduction:
      "Présente-toi en une phrase : ton domaine et ce que tu recherches.",
  },
  en: {
    name: "Your name here",
    title: "Your professional title",
    introduction:
      "Introduce yourself in one sentence: your field and what you are looking for.",
  },
} satisfies Record<Locale, { name: string; title: string; introduction: string }>;

export const projectsByLocale: Record<Locale, ProjectRecord[]> = {
  fr: [],
  en: [],
};
