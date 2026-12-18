import type { BlogPost } from "@/lib/supabase-cms"

/** One list, newest first. Repo articles win if a CMS post ever uses the same slug. */
export function mergePosts(filePosts: BlogPost[], cmsPosts: BlogPost[]): BlogPost[] {
  const own = new Set(filePosts.map((p) => p.slug))
  return [...filePosts, ...cmsPosts.filter((p) => !own.has(p.slug))].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )
}
