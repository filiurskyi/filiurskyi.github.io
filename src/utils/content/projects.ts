import { getCollection, type CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import config from "@/config";
import { isVisible } from "./visibility";

type Project = CollectionEntry<"projects">;

export const STATUS_ORDER = {
  active: 0,
  maintained: 1,
  archived: 2,
} as const;

/** Featured first, then active → maintained → archived, then title. */
export function sortProjects<
  T extends {
    data: {
      featured: boolean;
      status: keyof typeof STATUS_ORDER;
      title: string;
    };
  },
>(projects: T[]): T[] {
  return [...projects].sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      STATUS_ORDER[a.data.status] - STATUS_ORDER[b.data.status] ||
      a.data.title.localeCompare(b.data.title)
  );
}

export function getProjectUrl(
  id: string,
  locale: string | undefined = config.site.lang
): string {
  return getRelativeLocaleUrl(locale, `projects/${id}`);
}

/** Projects that list the post `postId` in their `relatedPosts`. */
export function projectsOfPost<
  T extends { data: { relatedPosts: { id: string }[] } },
>(projects: T[], postId: string): T[] {
  return projects.filter(project =>
    project.data.relatedPosts.some(ref => ref.id === postId)
  );
}

export async function getVisibleProjects(): Promise<Project[]> {
  return (await getCollection("projects")).filter(isVisible);
}
