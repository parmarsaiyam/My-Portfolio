import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import localFont from "next/font/local"
import "./phosphor.css"
import "./globals.css"
import { META_DESCRIPTION, OG_IMAGE, SITE_LOCALE, SITE_NAME, SITE_URL } from "@/lib/site"
import { siteGraph } from "@/lib/seo"
import { JsonLd } from "@/components/site/json-ld"

/**
 * Two families, split by job.
 *
 * Plus Jakarta Sans carries body copy and UI: its wide apertures and tall
 * x-height stay readable at the 14–16px the site runs at. Cal Sans is display
 * only — it ships a single weight, so headings get their weight from the
 * typeface rather than from a numeric `font-weight`, which is why heading
 * rules below set `font-weight: 400` instead of 800.
 *
 * Cal Sans is self-hosted rather than pulled from `next/font/google`: the font
 * postdates this Next release, so it is absent from the bundled Google font
 * manifest and `Cal_Sans` would not resolve.
 */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
})

const calSans = localFont({
  src: "./fonts/CalSans-Regular.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "400",
  adjustFontFallback: "Arial",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Saiyam Parmar | Product Engineer",
    /* Inner pages carry their own full title, name included, so there is no
       template suffix to append. */
    template: "%s",
  },
  description: META_DESCRIPTION,
  /* Roles and tools he actually works in. QA and SDET stay because that is how
     recruiters search and the experience is real; they are absent from the
     titles and descriptions, which are what a person reads. */
  keywords: [
    "Saiyam Parmar",
    "Product Engineer",
    "Software Engineer",
    "Test automation",
    "AI automation",
    "SDET",
    "QA automation",
    "Playwright",
    "Cucumber",
    "Performance testing",
    "k6",
    "JMeter",
    "CI/CD",
    "Next.js",
    "TypeScript",
    "Python",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: `${SITE_NAME} portfolio`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    url: "/",
    title: "Saiyam Parmar | Product Engineer",
    description:
      "Product engineer working across test automation, performance engineering and AI tooling. Give me a problem and I will figure it out and get it done.",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saiyam Parmar | Product Engineer",
    description:
      "Product engineer working across test automation, performance engineering and AI tooling.",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
}

/**
 * Applies the stored theme before first paint so the dark default never
 * flashes, and tells the CSS that scripting is alive.
 *
 * This used to also raise a cold-start curtain over the page for up to three
 * and a half seconds. That was removed: it hid the largest contentful paint
 * behind an animation, which is exactly the thing Core Web Vitals measures,
 * and with the images down to ~80 KB and the fonts preloaded there is no
 * longer anything to wait for.
 */
const themeBootstrap = `
(function () {
  var root = document.documentElement;
  try {
    var t = localStorage.getItem('sp-theme') || 'dark';
    if (t === 'light') root.setAttribute('data-theme', 'light');
  } catch (e) {}
  // Scroll reveals ship hidden so they never flash in. This class is the proof
  // that scripting is alive to reveal them again; the CSS un-hides everything
  // while it is absent, which is the state a no-JS visitor never leaves.
  root.classList.remove('sp-nojs');
})();
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`sp-nojs ${jakarta.variable} ${calSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* The icon fonts are render-critical (every button carries a glyph) and
            same-origin now, so they are preloaded rather than discovered when
            the stylesheet parses. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/phosphor-regular.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/phosphor-fill.woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        {/* Person and WebSite, once, for every page on the site. Individual
            routes add their own WebPage/CreativeWork nodes that reference
            these by @id rather than repeating them. */}
        <JsonLd data={siteGraph} />
      </head>
      <body>
        <a href="#main" className="sp-skip">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
