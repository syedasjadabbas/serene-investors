// The client's investing header and footer (Figma "Site Plan v1", Navigation boards), mirrored from the
// Serene Heights Group site (client/global/site/menus.ts). Serene Investors is served at /invest inside that
// site, so its menu and footer carry the same links. `npm run check` compares the two when both repos sit
// side by side.
//
// Every href here is a path on the group domain. They are plain <a> links, not next/link: next/link would
// add this app's base path (/invest) in front of them.

export type GroupLink = { label: string; href: string }
export type GroupMenuItem = GroupLink & { items?: GroupLink[] }

const link = (label: string, href: string): GroupLink => ({ label, href })

export const groupMenu: GroupMenuItem[] = [
  { label: 'Projects', href: '/projects', items: [link('Nathia Gali', '/nathiagali'), link('Lahore', '/lahore')] },
  {
    label: 'Investing',
    href: '/invest',
    items: [
      link('How it works', '/invest/how-it-works'),
      link('Payment plan', '/nathiagali/payment-plan'),
      link('Steps to buy', '/invest/buying-steps'),
      link('Risks and exit', '/invest/risks-and-exit'),
      link('Earnings explained', '/invest/earnings'),
      link('Compare the options', '/invest/compare'),
      link('Book a site visit', '/site-visit'),
    ],
  },
  {
    label: 'Overseas buyers',
    href: '/overseas',
    items: [
      link('Steps to buy from abroad', '/overseas/steps'),
      link('Paying from abroad', '/overseas/paying-from-abroad'),
      link('Documents and signing', '/overseas/documents'),
      link('The Gulf', '/overseas/gulf'),
      link('The UK', '/overseas/uk'),
      link('The US and Canada', '/overseas/usa-canada'),
      link('Australia and New Zealand', '/overseas/australia-new-zealand'),
    ],
  },
  { label: 'Documents', href: '/documents' },
  {
    label: 'About',
    href: '/about',
    items: [link('Leadership', '/about/leadership'), link('Track record', '/about/track-record'), link('Press', '/press'), link('Contact', '/contact')],
  },
  { label: 'Insights', href: '/insights' },
]

export const groupHeader = {
  home: '/',
  cross: link('Stay at the hotel', '/hotels/nathia-gali'),
  cta: link('Enquire', '/contact'),
}

export const groupFooter = {
  columns: [
    {
      title: 'Projects',
      links: [
        link('Nathia Gali', '/nathiagali'),
        link('Smart Property Unit', '/nathiagali/co-ownership'),
        link('Payment plan', '/nathiagali/payment-plan'),
        link('Construction progress', '/nathiagali/progress'),
        link('Lahore', '/lahore'),
      ],
    },
    {
      title: 'Investing',
      links: [
        link('How it works', '/invest/how-it-works'),
        link('Steps to buy', '/invest/buying-steps'),
        link('Overseas buyers', '/overseas'),
        link('Questions', '/faq'),
        link('Book a site visit', '/site-visit'),
      ],
    },
    {
      title: 'The hotel',
      links: [
        link('The hotel at Nathia Gali', '/hotels/nathia-gali'),
        link('Accommodation', '/hotels/nathia-gali/accommodation'),
        link('Location and getting here', '/hotels/nathia-gali/location'),
        link('Things to do', '/hotels/nathia-gali/things-to-do'),
        link('Reservations', '/hotels/nathia-gali/book'),
      ],
    },
    {
      title: 'Company',
      links: [
        link('About', '/about'),
        link('Documents and approvals', '/documents'),
        link('Track record', '/about/track-record'),
        link('Press', '/press'),
        link('Partners and brokers', '/partners'),
        link('For owners', '/owners'),
        link('Investor portal', '/invest/login'),
        link('Insights', '/insights'),
        link('Contact', '/contact'),
        link('Site map', '/sitemap'),
      ],
    },
  ],
  legal: [
    link('Privacy policy', '/privacy-policy'),
    link('Terms of use', '/terms'),
    link('Cookies and consent', '/cookies'),
    link('Investment disclaimer', '/disclaimer'),
  ],
}
