import { usePageMeta } from '@/global/hooks/usePageMeta'
import { HomeCanvas } from './HomeCanvas'
import { AskPrice, CheckBand, HubHero, HubQuestions, KeyFacts, StartHere } from './HubSections'
import { hub } from '../_lib/hub'

/** /invest: the client's Hub page ("Investing with Serene Heights"), in Serene Investors' design. */
export function HomePage() {
  usePageMeta(`${hub.title} · Serene Heights Group`, hub.intro)

  return (
    <HomeCanvas
      dark={
        <>
          <HubHero />
          <StartHere />
        </>
      }
      light={
        <>
          {/* The background fades from dark to paper as Key facts reaches mid-screen. */}
          <KeyFacts />
          <CheckBand />
          <HubQuestions />
          <AskPrice />
        </>
      }
    />
  )
}
