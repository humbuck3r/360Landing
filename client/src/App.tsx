import { BuyBar } from './components/layout/BuyBar';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { Author } from './components/sections/Author';
import { Cases } from './components/sections/Cases';
import { Community } from './components/sections/Community';
import { Facts } from './components/sections/Facts';
import { Faq } from './components/sections/Faq';
import { FinalCta } from './components/sections/FinalCta';
import { Hero } from './components/sections/Hero';
import { Includes } from './components/sections/Includes';
import { Modules } from './components/sections/Modules';
import { Pillars } from './components/sections/Pillars';
import { Preview } from './components/sections/Preview';
import { Pricing } from './components/sections/Pricing';
import { Problems } from './components/sections/Problems';
import { Simulator } from './components/sections/Simulator';
import { Terms } from './components/sections/Terms';
import { TopicsStrip } from './components/sections/TopicsStrip';
import { useOffer } from './hooks/useOffer';
import { useReveal } from './hooks/useReveal';

export function App() {
  const { offer, failed } = useOffer();
  useReveal();

  return (
    <>
      <Header offer={offer} />
      <main>
        <Hero offer={offer} />
        <Facts />
        <Problems />
        <TopicsStrip />
        <Pillars />
        <Modules />
        <Simulator />
        <Includes />
        <Preview />
        <Author />
        <Cases />
        <Pricing offer={offer} failed={failed} />
        <Faq />
        <Community />
        <FinalCta offer={offer} />
        <Terms />
      </main>
      <Footer />
      <BuyBar offer={offer} />
      <WhatsAppButton />
    </>
  );
}
