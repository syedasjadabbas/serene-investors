// Serene Investors is the Investing page of the Serene Heights Group site: the group site serves this app at
// /invest (Next.js Multi-Zones), and its own five guides under /invest (how-it-works, earnings, buying-steps,
// risks-and-exit, compare) stay with the group site. Set NEXT_PUBLIC_BASE_PATH="" to run at the root instead.
// See src/global/lib/asset.ts for paths Next does not prefix on its own (plain <img>, plain <a>, fetch).
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '/invest'

// Pages that repeat a page of the client's site plan go to that page instead, so there is one version of each.
// The destinations are group-site paths, outside this app's base path.
const DUPLICATES = [
  ['/about', '/about'],
  ['/blog', '/insights'],
  ['/blog/:slug*', '/insights'],
  ['/learn', '/insights/investing'],
  ['/learn/:slug*', '/insights/investing'],
  ['/contact', '/contact'],
  ['/faq', '/faq'],
  ['/faqs', '/faq'],
  ['/calculator', '/nathiagali/payment-plan'],
  ['/progress', '/nathiagali/progress'],
  ['/smart-property', '/nathiagali/co-ownership'],
  ['/properties', '/projects'],
  ['/properties/nathia-gali', '/nathiagali'],
  ['/properties/lahore', '/lahore'],
  ['/properties/:slug*', '/projects'],
  ['/resort', '/hotels/nathia-gali'],
  ['/owner-benefits', '/owners'],
  ['/security', '/documents'],
  ['/regulation', '/documents'],
  ['/safety', '/invest/risks-and-exit'],
  ['/legal/privacy', '/privacy-policy'],
  ['/legal/terms', '/terms'],
  ['/legal/risks', '/disclaimer'],
  ['/legal/:slug*', '/disclaimer'],
  // Older addresses of this app.
  ['/funds', '/nathiagali/co-ownership'],
  ['/funds/:slug*', '/nathiagali/co-ownership'],
  ['/golden-visa', '/hotels/nathia-gali'],
  ['/rewards', '/owners'],
  ['/market-reports', '/nathiagali/progress'],
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  basePath: BASE_PATH || undefined,
  // Same value for client code so image, link and API paths match the base path.
  env: { NEXT_PUBLIC_BASE_PATH: BASE_PATH },
  async redirects() {
    // On this app's own domain, the bare root forwards to the base path (the group site owns "/").
    const root = BASE_PATH ? [{ source: '/', destination: BASE_PATH, basePath: false, permanent: false }] : []
    // Plan pages live on the group site, outside this app's base path, hence basePath: false.
    const plan = DUPLICATES.map(([source, destination]) => ({
      source: `${BASE_PATH}${source}`,
      destination,
      basePath: false,
      permanent: false,
    }))
    return [...root, ...plan]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
}

export default nextConfig
