import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { hub } from './_lib/hub'

// /invest is the group site's Investing page, so it is titled as the plan names it.
export const metadata: Metadata = {
  title: `${hub.title} · Serene Heights Group`,
  description:
    'Own a hotel apartment or a 50 sq ft share in Nathia Gali, or space in Lahore. Prices, payment plans, risks and how to check them.',
  openGraph: { title: hub.title },
}

export default function HubLayout({ children }: { children: ReactNode }) {
  return children
}
