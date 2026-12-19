import type { Metadata } from "next"
import Link from "next/link"
import type { ComponentProps } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react"
import { TrackedLink } from "@/components/clinics/tracked-link"
import { card, primaryCta, secondaryCta, textLink } from "@/components/dental/styles"
import { getFileArticle, type FileArticle as Article } from "@/lib/blog-files"
import { BLOG_DEMO_WA, BLOG_REQUEST_DEMO_WA } from "@/lib/contact"
import { breadcrumbSchema, FOUNDER, jsonLd, siteName } from "@/lib/seo"
import { absoluteSiteUrl, getSiteOrigin } from "@/lib/site-url"
import { cn } from "@/lib/utils"

const ogImage = (a: Article) => ({ url: `/blog/${a.slug}.jpg`, width: 1200, height: 630, alt: a.title })

const dateText = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export function fileArticleMetadata(a: Article): Metadata {
  const url = absoluteSiteUrl(`/blog/${a.slug}`)
  return {
    title: { absolute: `${a.title} | ${siteName}` },
    description: a.description,
    authors: [{ name: a.author }],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: a.title,
      description: a.description,
      url,
      siteName,
      type: "article",
      publishedTime: a.date,
      ...(a.updated ? { modifiedTime: a.updated } : {}),
      authors: [a.author],
      tags: a.tags,
      images: [ogImage(a)],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.description, images: [ogImage(a)] },
  }
}

const text = "text-[1.0625rem] leading-[1.75] text-foreground/85 md:text-lg md:leading-[1.75]"
const components: ComponentProps<typeof ReactMarkdown>["components"] = {
  h2: ({ children }) => <h2 className="mb-4 mt-12 text-2xl font-bold tracking-tight text-foreground md:text-3xl">{children}</h2>,
  h3: ({ children }) => <h3 className="mb-3 mt-8 text-xl font-semibold text-foreground">{children}</h3>,
  p: ({ children }) => <p className={`mb-5 ${text}`}>{children}</p>,
  ul: ({ children }) => <ul className={`mb-6 list-disc space-y-2 pl-6 marker:text-primary ${text}`}>{children}</ul>,
  ol: ({ children }) => <ol className={`mb-6 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary ${text}`}>{children}</ol>,
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 rounded-r-2xl border-l-4 border-primary bg-primary/5 px-5 pb-1 pt-5 md:px-6">{children}</blockquote>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-2xl border border-border" tabIndex={0} role="region" aria-label="Table">
      <table className="w-full text-left text-sm text-foreground/85 sm:text-base">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="bg-muted/60 px-3 py-3 align-top sm:px-4 font-semibold text-foreground">{children}</th>,
  td: ({ children }) => <td className="border-t border-border px-3 py-3 align-top sm:px-4">{children}</td>,
  a: ({ href = "", children }) => (
    <Link href={href} className="font-medium text-primary underline underline-offset-4 hover:no-underline">
      {children}
    </Link>
  ),
}

/** One repo article (content/blog). Server-rendered: the full text is in the HTML. */
export function FileArticle({ article: a }: { article: Article }) {
  const url = absoluteSiteUrl(`/blog/${a.slug}`)
  const related = a.related.map(getFileArticle).filter((r): r is Article => Boolean(r))

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            image: absoluteSiteUrl(`/blog/${a.slug}.jpg`),
            datePublished: a.date,
            ...(a.updated ? { dateModified: a.updated } : {}),
            author: { "@type": "Person", name: a.author, jobTitle: "Founder", url: FOUNDER.linkedin },
            publisher: { "@id": `${getSiteOrigin()}/#organization` },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            url,
            keywords: a.tags.join(", "),
            inLanguage: "en",
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: a.title, path: `/blog/${a.slug}` },
          ]),
        ])}
      />

      <article className="mx-auto w-full max-w-[720px] px-5 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36 lg:px-0">
        <Link href="/blog" className={cn(textLink, "text-sm")}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All articles
        </Link>
        <header className="mb-10 mt-4 border-b border-border pb-8">
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl md:leading-[1.12]">
            {a.title}
          </h1>
          <p className="mt-5 text-sm text-muted-foreground">
            By {a.author} <span aria-hidden="true">·</span> {a.updated ? "Updated " : null}
            <time dateTime={a.updated || a.date}>{dateText(a.updated || a.date)}</time>{" "}
            <span aria-hidden="true">·</span> {a.readingTime} min read
          </p>
        </header>

        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {a.body}
        </ReactMarkdown>

        <section aria-labelledby="article-cta" className="mt-12 rounded-2xl border border-primary/25 bg-primary/5 p-6 md:p-8">
          <h2 id="article-cta" className="text-2xl font-bold tracking-tight text-foreground">
            See it from the patient&apos;s side
          </h2>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <TrackedLink
              href={BLOG_DEMO_WA}
              event="clinics_whatsapp_demo_click"
              params={{ location: "blog" }}
              className={cn(primaryCta, "bg-green-700 text-white shadow-green-700/25 hover:bg-green-800 hover:shadow-green-700/30")}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Try the WhatsApp demo
            </TrackedLink>
            <TrackedLink href={BLOG_REQUEST_DEMO_WA} event="clinics_contact_click" params={{ location: "blog" }} className={secondaryCta}>
              Request a demo
            </TrackedLink>
          </div>
        </section>

        <aside aria-label="About the author" className={`${card} mt-8 flex items-center gap-4 p-5`}>
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary" aria-hidden="true">
            SR
          </span>
          <div>
            <p className="font-semibold">{FOUNDER.name}</p>
            <p className="text-sm text-muted-foreground">Founder, {siteName}</p>
          </div>
        </aside>

        {related.length ? (
          <nav aria-labelledby="related-title" className="mt-14">
            <h2 id="related-title" className="mb-5 text-2xl font-bold tracking-tight text-foreground">
              Related articles
            </h2>
            <ul className="space-y-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/blog/${r.slug}`} className={`${card} group flex items-center justify-between gap-4 p-5 transition-colors hover:border-primary/50`}>
                    <span>
                      <span className="block font-semibold leading-snug group-hover:text-primary">{r.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{r.readingTime} min read</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </article>
    </div>
  )
}
