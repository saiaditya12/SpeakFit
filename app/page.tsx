import { Navbar } from '@/components/speakfit/Navbar';
import { CursorGlow } from '@/components/speakfit/CursorGlow';
import { Hero } from '@/components/speakfit/Hero';
import { Modes } from '@/components/speakfit/Modes';
import { Demo } from '@/components/speakfit/Demo';
import { HowItWorks } from '@/components/speakfit/HowItWorks';
import { Feedback } from '@/components/speakfit/Feedback';
import { CTA } from '@/components/speakfit/CTA';
import { Footer } from '@/components/speakfit/Footer';

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Modes />
        <Demo />
        <HowItWorks />
        <Feedback />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
