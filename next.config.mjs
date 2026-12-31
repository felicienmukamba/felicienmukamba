/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // Read from disk by the portal: `documents/` ships with the site, `private/` never does.
  outputFileTracingIncludes: { "/portal/prive/**": ["./documents/*.pdf"] },
  outputFileTracingExcludes: { "/**": ["./private/**/*"] },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    globalNotFound: true,
  },
}

export default nextConfig
