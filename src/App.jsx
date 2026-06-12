import useCountdown from './hooks/useCountdown'
import UrgencyBar from './components/UrgencyBar'
import Hero from './components/Hero'
import WhatsAppProof from './components/WhatsAppProof'
import Gallery from './components/Gallery'
import WhatYouGet from './components/WhatYouGet'
import Bonus from './components/Bonus'
import Differentials from './components/Differentials'
import ExtraIncome from './components/ExtraIncome'
import Offer from './components/Offer'
import { Guarantee, Faq, FinalCta } from './components/Sections'

export default function App() {
  const timer = useCountdown()
  return (
    <div className="pt-[44px]">
      <UrgencyBar timer={timer} />
      <Hero />
      <WhatsAppProof />
      <Gallery />
      <WhatYouGet />
      <Bonus />
      <Differentials />
      <ExtraIncome />
      <Offer timer={timer} />
      <Guarantee />
      <Faq />
      <FinalCta />
    </div>
  )
}
