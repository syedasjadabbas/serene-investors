'use client'

// The Investing page's sections, in the order of the client's Hub page: opening, Start here, Key facts,
// What you can check, Questions buyers ask (with the plan's onward links) and the price-list form.
// Every link leads to a group-site page, so links are plain <a> (next/link would add the /invest base path).

import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Building2, MessageCircle, Phone } from 'lucide-react'
import { ArrowCircle, type ArrowTone } from '@/global/components/ui/ArrowCircle'
import { FaqAccordion } from '@/global/components/page/FaqAccordion'
import { usePrefersReducedMotion } from '@/global/hooks/usePrefersReducedMotion'
import { useSectionReveal } from '@/global/hooks/useSectionReveal'
import { withBase } from '@/global/lib/asset'
import { cn } from '@/global/lib/cn'
import { contact, whatsappWith } from '@/global/data/serene'
import { heroBar } from '../_lib/home'
import { hub } from '../_lib/hub'

const PILL = {
  light: { pill: 'bg-white text-sx-ink hover:bg-sx-mint', arrow: 'dark' },
  dark: { pill: 'bg-sx-ink text-white hover:bg-sx-forest', arrow: 'mint' },
  outline: { pill: 'border border-current hover:bg-white/10', arrow: 'light' },
} satisfies Record<string, { pill: string; arrow: ArrowTone }>

/** The site's rounded button with the arrow badge, as a plain link to a group-site page. */
function GroupPill({ href, children, tone = 'dark' }: { href: string; children: ReactNode; tone?: keyof typeof PILL }) {
  const v = PILL[tone]
  return (
    <a
      href={href}
      className={cn(
        'group inline-flex items-center justify-between gap-5 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-semibold transition-colors sm:text-base',
        v.pill,
      )}
    >
      {children}
      <ArrowCircle tone={v.arrow} size="sm" />
    </a>
  )
}

export function HubHero() {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <section
      data-home-hero
      aria-labelledby="hub-heading"
      className="relative isolate flex min-h-[clamp(620px,100svh,960px)] flex-col justify-between gap-8 overflow-hidden bg-sx-ink text-white"
    >
      <div className="absolute inset-0 -z-10">
        {reducedMotion ? (
          <img src={withBase(heroBar.videoPoster)} alt="" className="h-full w-full object-cover" fetchPriority="high" />
        ) : (
          // Decorative loop; the photo shows as the poster while the video loads.
          <video
            className="h-full w-full object-cover"
            src={withBase(heroBar.video)}
            poster={withBase(heroBar.videoPoster)}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-sx-ink/70 via-sx-ink/45 to-sx-ink/85" />
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col items-center justify-center px-4 pb-4 pt-24 text-center sm:px-8 sm:pt-28">
        <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/80 ring-1 ring-white/15 backdrop-blur">
          Serene Heights Group
        </span>
        <h1
          id="hub-heading"
          className="mt-6 max-w-4xl font-heading text-[clamp(2.25rem,5.4vw,4.75rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-balance sm:mt-8"
        >
          {hub.title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:mt-6 sm:text-lg">{hub.intro}</p>
      </div>

      <div className="mx-auto w-full max-w-[780px] px-4 pb-6 sm:px-8 sm:pb-8">
        <div className="flex flex-col gap-3 rounded-[24px] bg-sx-ink/75 p-2.5 text-white shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-1 ring-white/15 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:py-2 sm:pl-3 sm:pr-2">
          <div className="flex items-center gap-3 px-1">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sx-mint/15 text-sx-mint ring-1 ring-sx-mint/25">
              <Building2 size={18} aria-hidden="true" />
            </span>
            <p className="flex flex-wrap items-center gap-x-2 text-sm font-medium tracking-[-0.01em] text-white/90 sm:text-[0.9375rem]">
              <span>{heroBar.place}</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="font-semibold text-sx-mint">{heroBar.from}</span>
            </p>
          </div>
          <a
            href={hub.action.href}
            className="group inline-flex items-center justify-between gap-3 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-sm font-semibold text-sx-ink transition-colors hover:bg-sx-mint"
          >
            {hub.action.label}
            <ArrowCircle tone="dark" size="sm" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function StartHere() {
  const ref = useRef<HTMLElement>(null)
  useSectionReveal(ref, { depth: true })
  return (
    <section ref={ref} aria-labelledby="start-heading" className="px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="start-heading" data-reveal-heading data-shift-text className="font-heading text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl">
          {hub.start.heading}
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hub.start.cards.map((card, index) => (
            <li key={card.href} data-reveal-item>
              <a
                href={card.href}
                className={cn(
                  'group relative flex h-full min-h-[240px] flex-col rounded-[24px] p-7 transition-transform duration-500 hover:-translate-y-1 sm:p-8',
                  index === 0 ? 'bg-sx-forest' : 'bg-sx-card',
                )}
              >
                <span className="text-xs font-semibold tabular-nums tracking-[0.14em] text-sx-mint">{String(index + 1).padStart(2, '0')}</span>
                <h3 className={cn('mt-6 font-heading text-2xl font-bold tracking-[-0.02em] sm:text-3xl', index === 0 ? 'text-sx-sand' : 'text-white')}>
                  {card.t}
                </h3>
                <p className="mt-3 text-base leading-snug text-white/75">{card.d}</p>
                <span className="mt-auto pt-6 text-sm font-semibold text-white">{card.cta}</span>
                <ArrowCircle tone={index === 0 ? 'mint' : 'brand'} className="absolute bottom-6 right-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function KeyFacts() {
  const ref = useRef<HTMLElement>(null)
  useSectionReveal(ref)
  return (
    // The page background turns from dark to paper as this section arrives (HomeCanvas).
    <section ref={ref} data-bg-shift aria-labelledby="facts-heading" className="px-4 pb-16 pt-20 sm:px-8 sm:pt-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="facts-heading" data-shift-text className="font-heading text-4xl font-bold tracking-[-0.02em] sm:text-5xl">
            {hub.facts.heading}
          </h2>
          <p data-shift-text className="max-w-md text-base leading-relaxed opacity-70">
            {hub.facts.body}
          </p>
        </div>
        <dl className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {hub.facts.rows.map(([label, value]) => (
            <div key={label} data-reveal-item className="flex min-h-[150px] flex-col justify-between gap-6 rounded-[20px] bg-sx-card p-6 text-white sm:p-7">
              <dt className="text-sm text-white/60">{label}</dt>
              <dd className="font-heading text-xl font-bold leading-snug tracking-[-0.02em] sm:text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <GroupPill href={hub.facts.link.href}>{hub.facts.link.label}</GroupPill>
        </div>
      </div>
    </section>
  )
}

export function CheckBand() {
  return (
    <section aria-labelledby="check-heading" className="px-4 py-10 sm:px-8">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 rounded-[24px] bg-sx-forest p-7 text-white sm:p-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <h2 id="check-heading" className="font-heading text-3xl font-bold tracking-[-0.02em] text-sx-sand sm:text-4xl">
            {hub.check.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/75">{hub.check.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {hub.check.links.map((link) => (
            <GroupPill key={link.href} href={link.href} tone="light">
              {link.label}
            </GroupPill>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HubQuestions() {
  const q = hub.questions
  return (
    <section aria-labelledby="questions-heading" className="px-4 pt-16 sm:px-8 sm:pt-24">
      <div className="mx-auto grid max-w-[1240px] items-start gap-10 md:grid-cols-[1fr_2fr]">
        {/* Stays in view while the questions scroll past on wider screens. */}
        <div className="flex flex-col gap-6 md:sticky md:top-28">
          <h2 id="questions-heading" className="font-heading text-4xl font-bold tracking-[-0.02em] text-sx-ink sm:text-5xl">
            {q.heading}
          </h2>
          <div className="hidden flex-col gap-4 rounded-[20px] bg-sx-forest p-6 text-white md:flex">
            <span className="flex size-10 items-center justify-center rounded-full bg-sx-mint text-sx-ink">
              <MessageCircle size={20} aria-hidden="true" />
            </span>
            <p className="font-heading text-xl font-semibold">Something else to ask?</p>
            <div className="flex flex-wrap gap-2">
              <GroupPill href={q.more.href} tone="light">
                {q.more.label}
              </GroupPill>
            </div>
          </div>
        </div>
        <div>
          <FaqAccordion items={q.items} />
          <div className="mt-6 md:hidden">
            <GroupPill href={q.more.href}>{q.more.label}</GroupPill>
          </div>
          <nav aria-label="See also" className="mt-10 flex flex-wrap items-center gap-2 border-t border-sx-ink/10 pt-6">
            <span className="mr-2 text-xs font-semibold uppercase tracking-[0.14em] text-sx-ink/60">See also</span>
            {hub.seeAlso.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-sx-ink ring-1 ring-sx-ink/10 transition-colors hover:bg-sx-ink hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}

type AskValues = { name: string; phone: string; message: string }
type AskErrors = Partial<Record<keyof AskValues, string>>

function validate(v: AskValues): AskErrors {
  const e: AskErrors = {}
  if (!v.name.trim()) e.name = 'Enter your name'
  if (!/^[+()\d\s-]{7,20}$/.test(v.phone.trim())) e.phone = 'Enter a phone number'
  if (!v.message.trim()) e.message = 'Tell us in a few words'
  return e
}

/** The plan's closing form: opens WhatsApp with the enquiry written out, then the thank-you page. */
export function AskPrice() {
  const id = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<AskValues>({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState<AskErrors>({})
  const a = hub.ask

  const fields: { name: keyof AskValues; label: string; type?: string; auto?: string }[] = [
    { name: 'name', label: 'Your name', auto: 'name' },
    { name: 'phone', label: 'Phone or WhatsApp', type: 'tel', auto: 'tel' },
    { name: 'message', label: 'What would you like to know?' },
  ]

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${id}-${first}`)}`)?.focus()
      return
    }
    const text = [
      `Hello Serene Heights, I am writing about ${a.about}.`,
      `Your name: ${values.name.trim()}`,
      `Phone or WhatsApp: ${values.phone.trim()}`,
      `What would you like to know: ${values.message.trim()}`,
    ].join('\n')
    window.open(whatsappWith(text), '_blank', 'noopener')
    window.location.assign(a.thanks)
  }

  return (
    <section id="ask" aria-labelledby="ask-heading" className="scroll-mt-24 px-4 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-8 overflow-hidden rounded-[28px] bg-sx-ink p-7 text-white sm:p-12 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <h2 id="ask-heading" className="font-heading text-4xl font-bold leading-[1.02] tracking-[-0.03em] sm:text-5xl">
              {a.heading}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">{a.body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={a.whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-sx-ink transition-colors hover:bg-sx-mint"
            >
              <MessageCircle size={16} aria-hidden="true" /> {a.whatsapp.label}
            </a>
            <a
              href={a.call.href}
              className="flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              <Phone size={16} aria-hidden="true" /> {a.call.label} {contact.uan}
            </a>
          </div>
        </div>

        <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-4 rounded-[20px] bg-sx-card p-5 sm:p-7">
          {fields.map((f) => (
            <div key={f.name}>
              <label htmlFor={`${id}-${f.name}`} className="block text-sm font-semibold text-white/85">
                {f.label}
              </label>
              <input
                id={`${id}-${f.name}`}
                type={f.type ?? 'text'}
                autoComplete={f.auto}
                value={values[f.name]}
                onChange={(event) => {
                  const value = event.target.value
                  setValues((prev) => ({ ...prev, [f.name]: value }))
                  if (errors[f.name]) setErrors((prev) => ({ ...prev, [f.name]: undefined }))
                }}
                aria-invalid={Boolean(errors[f.name])}
                aria-describedby={errors[f.name] ? `${id}-${f.name}-error` : undefined}
                className={cn(
                  'mt-2 block w-full rounded-[14px] border bg-sx-ink px-4 py-3 text-base text-white outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sx-mint/40',
                  errors[f.name] ? 'border-sx-mint/70' : 'border-white/10 focus-visible:border-sx-mint',
                )}
              />
              {errors[f.name] && (
                <p id={`${id}-${f.name}-error`} className="mt-1.5 text-sm font-medium text-sx-mint">
                  {errors[f.name]}
                </p>
              )}
            </div>
          ))}
          <button
            type="submit"
            className="group mt-2 flex items-center justify-between gap-4 rounded-full bg-sx-mint py-1.5 pl-6 pr-1.5 font-semibold text-sx-ink transition-colors hover:bg-white"
          >
            Send
            <ArrowCircle tone="dark" size="sm" />
          </button>
          <p className="text-xs text-white/55">Opens WhatsApp with your message ready to send.</p>
        </form>
      </div>
    </section>
  )
}
