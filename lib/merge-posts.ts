import redirects from "@/content/blog-redirects.json"
import type { BlogPost } from "@/lib/supabase-cms"

/** Old posts that now redirect to a stronger page. They stay in Supabase but are never listed or linked. */
export const isRedirected = (slug: string) => Object.prototype.hasOwnProperty.call(redirects, slug)

/** One list, newest first. Repo articles win if a CMS post ever uses the same slug. */
export function mergePosts(filePosts: BlogPost[], cmsPosts: BlogPost[]): BlogPost[] {
  const own = new Set(filePosts.map((p) => p.slug))
  return [...filePosts, ...cmsPosts.filter((p) => !own.has(p.slug) && !isRedirected(p.slug))].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
}
