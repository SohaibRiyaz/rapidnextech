/**
 * Saves the Google Fonts used by the site into fonts/google, so builds never depend on Google.
 * (Google sometimes returns font links that next/font can't read, which made builds fail at random.)
 *
 * Run it after adding or changing a next/font/google font: node scripts/save-google-fonts.js
 * fonts/google/responses.cjs serves the saved files to next/font (see next.config.mjs).
 */
const fs = require("fs")
const path = require("path")

const root = path.join(__dirname, "..")
const outDir = path.join(root, "fonts/google")
const lib = path.join(root, "node_modules/next/dist/compiled/@next/font/dist/google")
const { validateGoogleFontFunctionCall } = require(path.join(lib, "validate-google-font-function-call"))
const { getFontAxes } = require(path.join(lib, "get-font-axes"))
const { getGoogleFontsUrl } = require(path.join(lib, "get-google-fonts-url"))
const { fetchCSSFromGoogleFonts } = require(path.join(lib, "fetch-css-from-google-fonts"))

function sourceFiles(dir) {
  return fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const p = `${dir}/${e.name}`
    return e.isDirectory() ? sourceFiles(p) : /\.tsx?$/.test(e.name) ? [p] : []
  })
}

/** Every Font({...}) call in files that import from next/font/google -> its Google Fonts URL. */
function fontUrls() {
  const urls = new Map()
  for (const file of ["app", "components", "lib"].flatMap(sourceFiles)) {
    const src = fs.readFileSync(path.join(root, file), "utf8")
    const imported = src.match(/import\s*\{([^}]+)\}\s*from\s*["']next\/font\/google["']/)
    if (!imported) continue
    for (const name of imported[1].split(",").map((n) => n.trim()).filter(Boolean)) {
      for (const call of src.matchAll(new RegExp(`\\b${name}\\((\\{[\\s\\S]*?\\})\\)`, "g"))) {
        const options = new Function(`return (${call[1]})`)()
        const f = validateGoogleFontFunctionCall(name, options)
        const axes = getFontAxes(f.fontFamily, f.weights, f.styles, f.selectedVariableAxes)
        urls.set(getGoogleFontsUrl(f.fontFamily, axes, f.display), f.fontFamily)
      }
    }
  }
  return urls
}

async function main() {
  delete process.env.NEXT_FONT_GOOGLE_MOCKED_RESPONSES
  const css = {}
  const files = new Map()
  for (const [url, family] of fontUrls()) {
    let text = ""
    // Ask again when Google sends links without a file extension.
    for (let i = 0; i < 10; i++) {
      text = await fetchCSSFromGoogleFonts(url, family, false)
      if (!text.includes("/l/font")) break
      text = ""
    }
    if (!text) throw new Error(`${family}: Google kept sending unreadable links. Try again later.`)
    css[url] = text.replace(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g, (_, fontUrl) => {
      const name = fontUrl.split("/s/")[1].replace(/\//g, "-")
      files.set(name, fontUrl)
      return `url(FONT_DIR/${name})`
    })
  }
  fs.mkdirSync(outDir, { recursive: true })
  await Promise.all(
    [...files].map(async ([name, url]) => {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`${url}: ${res.status}`)
      fs.writeFileSync(path.join(outDir, name), Buffer.from(await res.arrayBuffer()))
    }),
  )
  for (const old of fs.readdirSync(outDir)) if (old.endsWith(".woff2") && !files.has(old)) fs.unlinkSync(path.join(outDir, old))
  fs.writeFileSync(path.join(outDir, "css.json"), JSON.stringify(css, null, 2) + "\n")
  console.log(`${Object.keys(css).length} fonts, ${files.size} files saved`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
