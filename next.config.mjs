import { readFileSync } from "fs"
import { fileURLToPath } from "url"

// Build fonts from the copies in fonts/google, not from Google (its replies sometimes broke builds at random).
// After adding or changing a next/font/google font, run: node scripts/save-google-fonts.js
process.env.NEXT_FONT_GOOGLE_MOCKED_RESPONSES = fileURLToPath(new URL("./fonts/google/responses.cjs", import.meta.url))

// Old blog posts merged into stronger ones: old slug -> final page. Always point at the final page (no chains).
const blogRedirects = JSON.parse(readFileSync(new URL("./content/blog-redirects.json", import.meta.url), "utf8"))

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },

  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    unoptimized: true,
  },

  experimental: {
    missingSuspenseWithCSRBailout: false,
    webpackBuildWorker: true,
    // These read content/blog/*.md at request time, so the files must ship with the server functions.
    outputFileTracingIncludes: {
      "/sitemap.xml": ["./content/blog/**/*"],
      "/blog/**": ["./content/blog/**/*"],
    },
  },

  // Use static export only when explicitly requested via NEXT_OUTPUT=export
  ...(process.env.NEXT_OUTPUT === "export" ? { output: "export" } : {}),

  async redirects() {
    return [
      ...Object.entries(blogRedirects).map(([slug, destination]) => ({
        source: `/blog/${slug}`,
        destination,
        statusCode: 301,
      })),
      {
        source: "/book/dental",
        destination: "/contact?bookingSource=dental&fromBook=1",
        permanent: true,
      },
      {
        source: "/book/aesthetic",
        destination: "/contact?bookingSource=aesthetic&fromBook=1",
        permanent: true,
      },
      // Short links for the birthday page. Temporary (307) on purpose: they can be removed later.
      { source: "/treat-pending/hammad", destination: "/birthday/hammad", permanent: false },
      { source: "/hbd/hammad", destination: "/birthday/hammad", permanent: false },
      { source: "/hbd/sohail", destination: "/birthday/sohail-riaz", permanent: false },
      { source: "/rishta/sohail", destination: "/birthday/sohail-riaz", permanent: false },
      // The clinics page is now the homepage. Old outreach links use /clinics: permanent (308), and
      // Next.js keeps the query string, so UTM tags survive (/clinics?utm_source=x → /?utm_source=x).
      { source: "/clinics", destination: "/", permanent: true },
      // Old aesthetic clinics page (Lahore) replaced by the Gulf & Egypt clinics page (now the homepage).
      { source: "/solutions/aesthetic-clinics", destination: "/", permanent: true },
      { source: "/aesthetic-clinics", destination: "/", permanent: true },
      // Old HVAC pages (unsourced stats, conflicting offers): the HVAC offer is now /hvac.
      { source: "/solutions/never-miss-a-call", destination: "/hvac", permanent: true },
      { source: "/solutions/never-miss-a-call/texas", destination: "/hvac", permanent: true },
      // The dental details page was merged into /dental.
      { source: "/solutions/dental-clinics", destination: "/dental", permanent: true },
      // LinkedIn profile vanity link. Temporary (307) so the UTM tags can change later.
      { source: "/gcc", destination: "/?utm_source=linkedin&utm_medium=profile", permanent: false },
      {
        source: "/book/medspa",
        destination: "/contact?bookingSource=medspa&fromBook=1",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
