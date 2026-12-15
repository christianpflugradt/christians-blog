import { getCollection, type CollectionEntry } from "astro:content";
import taxonomy from "../data/taxonomy.json";

export const categories = taxonomy.categories;
export const tags = taxonomy.tags;

export type Post = CollectionEntry<"posts">;
export type Page = CollectionEntry<"pages">;

export const postPath = (post: Post) => `/${post.data.category}/${post.id}/`;
export const pagePath = (page: Page) => `/${page.data.parent ? `${page.data.parent}/` : ""}${page.id}/`;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection("posts");
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
