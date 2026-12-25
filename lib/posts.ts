import fs from "node:fs";
import path from "node:path";
import type { Post } from "./types";
import { CATEGORIES, type CategoryName } from "./site";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

function isCategoryName(value: string): value is CategoryName {
  return CATEGORIES.some((category) => category.name === value);
}

function assertPost(raw: unknown, fileName: string): Post {
  if (!raw || typeof raw !== "object") {
    throw new Error(`Invalid post file: ${fileName}`);
  }

  const post = raw as Post;
  const required = [
    "slug",
    "title",
    "summary",
    "category",
    "publishedAt",
    "updatedAt",
  ] as const;

  for (const key of required) {
    if (!post[key]) {
      throw new Error(`Post ${fileName} is missing ${key}`);
    }
  }

  if (!isCategoryName(post.category)) {
    throw new Error(`Post ${fileName} has an unknown category: ${post.category}`);
  }

  if (!Array.isArray(post.tags) || !Array.isArray(post.sections) || !Array.isArray(post.faq) || !Array.isArray(post.sources) || !Array.isArray(post.tenSecondSummary)) {
    throw new Error(`Post ${fileName} is missing required arrays`);
  }

  return post;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((fileName) => fileName.endsWith(".json"))
    .sort();

  const posts = files.map((fileName) => {
    const filePath = path.join(POSTS_DIR, fileName);
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as unknown;
    return assertPost(raw, fileName);
  });

  return posts.sort((a, b) => {
    if (a.publishedAt === b.publishedAt) {
      return a.title.localeCompare(b.title, "ko");
    }
    return a.publishedAt < b.publishedAt ? 1 : -1;
  });
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((post) => post.slug === slug);
}

export function getLatestUpdatedAt(): string {
  const posts = getAllPosts();
  const dates = ["2026-12-25", ...posts.map((post) => post.updatedAt)];
  return dates.sort().at(-1) ?? "2026-12-25";
}
