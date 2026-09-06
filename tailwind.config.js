/**
 * Tailwind is here for its preflight reset only.
 *
 * The site's visual language is hand-written CSS under the `sp-` prefix in
 * app/globals.css — tokens, components, the lot. Nothing in the app uses a
 * Tailwind utility class, so the theme extension and the animate plugin that
 * came with the original scaffold have been removed rather than left to
 * generate CSS nobody references.
 *
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {} },
  plugins: [],
}
