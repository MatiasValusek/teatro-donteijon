import type { NewsCategory, WorkStatus } from "@/types/content";

export const workStatusLabel: Record<WorkStatus, string> = {
  active: "En cartel",
  archive: "Archivo",
};

export const workStatusStyles: Record<WorkStatus, string> = {
  active: "border border-accent/25 bg-accent/10 text-accent-text",
  archive: "border border-line bg-surface-soft text-foreground",
};

export const newsCategoryLabel: Record<NewsCategory, string> = {
  estreno: "Estreno",
  festival: "Festival",
  taller: "Taller",
  prensa: "Prensa",
  anuncio: "Anuncio",
};

export const newsCategoryStyles: Record<
  NewsCategory,
  {
    chip: string;
    surface: string;
  }
> = {
  estreno: {
    chip: "border border-accent/25 bg-accent/10 text-accent-text",
    surface:
      "border-accent/25 bg-[linear-gradient(145deg,rgba(244,92,44,0.08),#fffdf9)]",
  },
  festival: {
    chip: "border border-accent/25 bg-accent/10 text-accent-text",
    surface:
      "border-accent/25 bg-[linear-gradient(145deg,rgba(138,30,44,0.08),#fffdf9)]",
  },
  taller: {
    chip: "border border-accent/25 bg-accent/10 text-accent-text",
    surface:
      "border-accent/25 bg-[linear-gradient(145deg,rgba(255,176,89,0.08),#fffdf9)]",
  },
  prensa: {
    chip: "border border-line bg-surface-soft text-foreground",
    surface:
      "border-line bg-[linear-gradient(145deg,rgba(255,255,255,0.08),#fffdf9)]",
  },
  anuncio: {
    chip: "border border-accent/25 bg-accent/10 text-accent-text",
    surface:
      "border-accent/25 bg-[linear-gradient(145deg,rgba(161,28,33,0.08),#fffdf9)]",
  },
};
