// The Investing page (/invest) as the client's Figma "Hub page" draws it: opening, Start here, Key facts,
// What you can check, Questions buyers ask and the price-list form. Wording and figures match the group
// site's /invest page (client/global/site/pages/investing.ts); `npm run check` compares the figures.
//
// Links are group-site paths: they are rendered as plain <a> links, outside this app's base path.

import { contact } from '@/global/data/serene'

export type HubLink = { label: string; href: string }

export const hub = {
  title: 'Investing with Serene Heights',
  intro:
    'You can buy a whole hotel apartment, a share of one, or space in our Lahore tower. Start with how it works, then read the risks before you look at the price.',
  action: { label: 'Get the price list and payment plan', href: '#ask' },

  start: {
    heading: 'Start here',
    cards: [
      { t: 'How it works', d: 'What you buy, who runs the hotel and how owners share the income.', href: '/invest/how-it-works', cta: 'Read' },
      { t: 'Earnings explained', d: 'Where income comes from, what can reduce it and what to ask.', href: '/invest/earnings', cta: 'Read' },
      { t: 'Steps to buy', d: 'From first question to ownership, and what you sign.', href: '/invest/buying-steps', cta: 'Read' },
      { t: 'Risks and exit', d: 'What is not guaranteed, and what selling involves.', href: '/invest/risks-and-exit', cta: 'Read' },
      { t: 'Compare the options', d: 'A hotel apartment beside a plot and a holiday home.', href: '/invest/compare', cta: 'Read' },
      { t: 'Buying from abroad', d: 'Paying and signing from another country.', href: '/overseas', cta: 'Read' },
    ],
  },

  facts: {
    heading: 'Key facts',
    body: 'Published figures for Nathia Gali unless the row says otherwise. The team confirms the current price.',
    rows: [
      ['Apartment price', 'PKR 40,000 per sq ft'],
      ['Smart Property Unit', '50 sq ft for PKR 2,250,000'],
      ['Down payment', '30%'],
      ['Balance', '36 monthly instalments'],
      ['Smart Property Unit instalments', 'PKR 675,000 down, then PKR 43,750 a month'],
      ['1 BHK apartments published', '667 sq ft: PKR 26,680,000. 673 sq ft: PKR 26,920,000. 734 sq ft: PKR 29,360,000'],
      ['Owner stays', '28 free nights a year, as stated by the developer'],
      ['Income', 'Quarterly distribution planned once the hotel is operating. Not guaranteed'],
      ['Lahore entry', 'Smart property from PKR 2 million'],
    ] as [string, string][],
    link: { label: 'See the full payment plan', href: '/nathiagali/payment-plan' },
  },

  check: {
    heading: 'What you can check',
    body: 'Dated site films from December 2021 to April 2026, and the papers to ask for, project by project.',
    links: [
      { label: 'Documents and approvals', href: '/documents' },
      { label: 'Construction progress', href: '/nathiagali/progress' },
    ],
  },

  questions: {
    heading: 'Questions buyers ask',
    more: { label: 'All questions', href: '/faq' },
    items: [
      { q: 'Is the income guaranteed?', a: 'No. Hotel income moves with guests, rates, seasons and running costs. Any return figure from the developer is a projection.' },
      { q: 'When does income start?', a: 'After the building is complete and the hotel is operating. It does not start while you are paying instalments for a building under construction.' },
      { q: 'Who manages the hotel?', a: 'DM Consortium, in-house. It plans to handle guests, housekeeping, maintenance and owner distributions.' },
      { q: 'Do I pay for upkeep?', a: 'The stated terms are no maintenance fees and operating costs covered by the hotel. Check the wording in your agreement.' },
      { q: 'Can I use my apartment?', a: 'The stated benefit is 28 free nights a year for Nathia Gali owners. Ask about dates, notice and family use, and whether it applies to the unit you want.' },
      { q: 'Can I sell later?', a: 'Smart Property Units can be sold or transferred at any time, according to the developer. Finding a buyer can take time and the price is not fixed.' },
      { q: 'Is it Shariah-compliant?', a: 'The developer states that its transactions are Shariah-compliant. Ask for the basis of that statement and show the agreement to a scholar you trust.' },
    ],
  },

  // The plan's topic and journey links from this page that the sections above do not already carry.
  seeAlso: [
    { label: 'Investing guides', href: '/insights/investing' },
    { label: 'Book a site visit', href: '/site-visit' },
    { label: 'Contact', href: '/contact' },
    { label: 'Location', href: '/nathiagali/location' },
  ],

  ask: {
    heading: 'Get the price list and payment plan',
    body: 'Tell us your budget and whether you prefer a whole apartment or a share.',
    about: 'investing with Serene Heights',
    whatsapp: { label: 'WhatsApp', href: contact.whatsappHref },
    call: { label: 'Call', href: contact.uanHref },
    thanks: '/thank-you/enquiry',
  },
}
