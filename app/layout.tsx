import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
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
      "Product engineer building test automation and products from zero-to-one — design the flows, run the sprints, write the code, own the deploys.",
    type: "website",
  },
}

/**
 * Applies the stored theme before first paint so the dark default never
 * flashes. Mirrors the `sp-theme` / `data-theme` contract from Home.dc.html.
 */
const themeBootstrap = `
(function () {
  try {
    var t = localStorage.getItem('sp-theme') || 'dark';
    if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
  } catch (e) {}
})();
`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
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
