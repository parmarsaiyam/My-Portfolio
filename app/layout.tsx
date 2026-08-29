import type React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import localFont from "next/font/local"
import "./globals.css"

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
  title: "Saiyam Parmar | Product Engineer & SDET",
  description:
    "Product engineer building test automation and products from zero-to-one. Three years across EdTech and AI fintech, owning performance end to end.",
  keywords:
    "Saiyam Parmar, Product Engineer, SDET, Test Automation, Playwright, Cucumber, k6, JMeter, Performance Testing, Claude Code, Next.js",
  authors: [{ name: "Saiyam Parmar" }],
  openGraph: {
    title: "Saiyam Parmar | Product Engineer & SDET",
    description:
      "Product engineer building test automation and products from zero-to-one. I design the flows, run the sprints, write the code and own the deploys.",
    type: "website",
  },
}

/**
 * Applies the stored theme before first paint so the dark default never
 * flashes. Mirrors the `sp-theme` / `data-theme` contract from Home.dc.html.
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

  // The preloader is for the one cold load per session, where the fonts and
  // images are not cached yet — not for every navigation. Client-side routing
  // never re-runs this script, and the session flag stops a later hard reload
  // showing the curtain a second time.
  //
  // The decision has to happen here rather than in React: deciding at
  // hydration would mean dropping a curtain over content the reader can
  // already see. The sp-cold class is what the CSS keys the curtain off, so
  // on a warm load it is never painted at all.
  var cold = true;
  try { cold = !sessionStorage.getItem('sp-loaded'); } catch (e) {}
  if (cold) {
    // The sp-loading class freezes the entry animations so the hero plays
    // after the curtain lifts, not behind it. The timer is the backstop:
    // paused fill-mode animations hold at opacity 0, so if the preloader never
    // mounts to lift this, something has to.
    root.classList.add('sp-cold');
    root.classList.add('sp-loading');
    setTimeout(function () {
      root.classList.remove('sp-loading');
      root.classList.remove('sp-cold');
    }, 4000);
  }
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
        <link
          rel="stylesheet"
          href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/fill/style.css"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css"
        />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
