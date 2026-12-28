import { DiagnosisBar } from './components/layout/DiagnosisBar';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { WelcomeNotice } from './components/layout/WelcomeNotice';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { Author } from './components/sections/Author';
import { Cases } from './components/sections/Cases';
import { Diagnosis } from './components/sections/Diagnosis';
import { Faq } from './components/sections/Faq';
import { Hero } from './components/sections/Hero';
import { Pillars } from './components/sections/Pillars';
import { Problems } from './components/sections/Problems';
import { Programs } from './components/sections/Programs';
import { Services } from './components/sections/Services';
import { Simulator } from './components/sections/Simulator';
import { Terms } from './components/sections/Terms';
import { useInitialHash } from './hooks/useInitialHash';
import { useOffer } from './hooks/useOffer';
import { useReveal } from './hooks/useReveal';

export function App() {
  const offer = useOffer();
  useReveal();
  useInitialHash();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Pillars />
        <Simulator />
        <Cases />
        <Programs />
        <Services offer={offer} />
        <Author />
        <Faq />
        <Diagnosis />
        <Terms />
      </main>
      <Footer />
      <DiagnosisBar />
      <WhatsAppButton />
      <WelcomeNotice />
    </>
  );
}
