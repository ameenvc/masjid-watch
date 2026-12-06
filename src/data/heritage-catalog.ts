import { heritageStories } from "../../server/src/db/heritage-records.js";
import type { HeritageStory } from "@/lib/types";

export const heritageCatalog: HeritageStory[] = heritageStories.map((story) => ({
  id: story.id,
  slug: story.slug,
  title: { en: story.titleEn, hi: story.titleHi },
  place: { en: story.placeEn, hi: story.placeHi },
  century: { en: story.centuryEn, hi: story.centuryHi },
  year: story.year,
  excerpt: { en: story.excerptEn, hi: story.excerptHi },
  body: story.bodyEn.map((en, index) => ({ en, hi: story.bodyHi[index] ?? en })),
  image: story.image,
  featured: story.featured,
}));
