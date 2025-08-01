import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
// app/providers.tsx or app/layout.tsx

import { ThemeProvider } from "@/components/theme-provider" // ✅ Must exist
import { ReactNode } from "react"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      {children}
    </ThemeProvider>
  )
}

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Saiyam Parmar | Software Quality Assurance Engineer",
  description:
    "Professional portfolio of Saiyam Parmar, a Software Quality Assurance Engineer with 2 years of experience in manual and automated testing, specializing in EdTech products.",
  keywords:
    "Saiyam Parmar, QA Engineer, Software Testing, Test Automation, Selenium, JIRA, Postman, Quality Assurance, EdTech",
  authors: [{ name: "Saiyam Parmar" }],
  openGraph: {
    title: "Saiyam Parmar | Software Quality Assurance Engineer",
    description: "Professional portfolio showcasing QA engineering expertise with 2 years of experience in EdTech",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
