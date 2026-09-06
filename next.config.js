/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  /* Type errors fail the build. `tsc --noEmit` is clean, and a portfolio that
     claims a quality mindset should not ship past its own compiler. */
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  // Education stopped being a page and became a block on About. Anything
  // already pointing at the old route lands on that block rather than a 404.
  async redirects() {
    return [
      { source: "/education", destination: "/about#education", permanent: true },
      /* Projects became Work. The case studies keep their slugs. */
      { source: "/projects", destination: "/work", permanent: true },
      { source: "/projects/:slug", destination: "/work/:slug", permanent: true },
    ]
  },
}

module.exports = nextConfig
