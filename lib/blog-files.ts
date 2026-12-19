import fs from "fs"
import path from "path"
import type { BlogPost } from "@/lib/supabase-cms"

/**
 * Blog articles kept in the repo: content/blog/<slug>.md with frontmatter. No CMS.
 * They share /blog and /blog/<slug> with the older Supabase posts.
 * To add one: copy a file in content/blog, change the frontmatter, and add two images:
 * public/blog/<slug>.jpg (1200x630 share image) and public/blog/<slug>-cover.jpg (card image).
 */
export type FileArticle = {
  title: string
  /** Meta description, max 155 characters. */
  description: string
  /** YYYY-MM-DD */
  date: string
  /** YYYY-MM-DD, only when an older article was rewritten. */
  updated?: string
  author: string
  slug: string
  tags: string[]
  /** Minutes. */
  readingTime: number
  /** Slugs of 2-3 related articles. */
  related: string[]
  body: string
}

const DIR = path.join(process.cwd(), "content/blog")

function parse(file: string): FileArticle {
  const raw = fs.readFileSync(path.join(process.cwd(), "content/blog", file), "utf8").replace(/\r\n/g, "\n")
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error(`content/blog/${file}: frontmatter missing`)
  const data: Record<string, string> = {}
  for (const line of match[1].split("\n")) {
    const i = line.indexOf(":")
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1")
  }
  for (const key of ["title", "description", "date", "author", "slug", "tags", "readingTime", "related"]) {
    if (!data[key]) throw new Error(`content/blog/${file}: "${key}" missing`)
  }
  if (data.description.length > 155) throw new Error(`content/blog/${file}: description is over 155 characters`)
  const list = (value: string) => value.replace(/^\[|\]$/g, "").split(",").map((v) => v.trim()).filter(Boolean)
  return {
    title: data.title,
    description: data.description,
    date: data.date,
    updated: data.updated,
    author: data.author,
    slug: data.slug,
    tags: list(data.tags),
    readingTime: Number(data.readingTime),
    related: list(data.related),
    body: match[2].trim(),
  }
}

let cached: FileArticle[] | null = null

/** All repo articles, newest first. */
export function getFileArticles(): FileArticle[] {
  if (cached && process.env.NODE_ENV === "production") return cached
  cached = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parse)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
  return cached
}

export function getFileArticle(slug: string) {
  return getFileArticles().find((a) => a.slug === slug)
}

/** Repo articles in the shape the /blog list uses. */
export function fileArticlesAsPosts(): BlogPost[] {
  return getFileArticles().map((a, i) => ({
    id: -(i + 1),
    title: a.title,
    slug: a.slug,
    excerpt: a.description,
    content: "",
    images: [{ url: `/blog/${a.slug}-cover.jpg`, alt: "" }],
    author: a.author,
    // Midday UTC, so the date reads the same in every time zone.
    date: `${a.date}T12:00:00Z`,
    tags: a.tags,
    is_published: true,
  })) as unknown as BlogPost[]
}
