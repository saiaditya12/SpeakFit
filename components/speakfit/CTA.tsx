'use client';

import { Mic, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { Waveform } from './Waveform';
import { useAuth } from './AuthModal';

export function CTA() {
  const { open } = useAuth();

  return (
    <section id="cta" className="relative py-28 sm:py-40">
      {/* Background glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 50% at 50% 50%, hsl(78 92% 56% / 0.08), transparent 70%)',
        }}
      />
      <div className="absolute inset-0 bg-grid opacity-20 mask-fade-b" />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent accent-glow">
            <Mic className="h-7 w-7 text-black" strokeWidth={2.5} />
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Your voice is{' '}
            <span className="font-serif italic text-accent accent-text-glow">already</span>{' '}
            speaking.
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-6 max-w-lg text-balance text-lg text-white/60">
            Start hearing what it actually sounds like. One minute is all it takes to get your first breakdown.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={() => open('signup')}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-black transition-transform hover:scale-105 accent-glow"
            >
              Start your first session
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-base font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white"
            >
              Watch the demo
            </a>
          </div>
        </Reveal>

        {/* Waveform decoration */}
        <Reveal delay={400}>
          <div className="mx-auto mt-16 h-12 max-w-md opacity-40">
            <Waveform bars={64} className="h-full" speed={0.8} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
