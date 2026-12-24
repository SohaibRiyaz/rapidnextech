/**
 * Saved Google Fonts for next/font (set as NEXT_FONT_GOOGLE_MOCKED_RESPONSES in next.config.mjs).
 * Built by scripts/save-google-fonts.js. All fonts here use the SIL Open Font License.
 */
const css = require("./css.json")

// next/font only reads paths that start with "/", so drop the drive letter on Windows.
const dir = __dirname.replace(/\\/g, "/").replace(/^[A-Za-z]:/, "")

module.exports = Object.fromEntries(Object.entries(css).map(([url, text]) => [url, text.replaceAll("FONT_DIR", dir)]))
