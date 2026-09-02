'use client';

import { Clock, Mic, Brain, Target } from 'lucide-react';
import { Reveal } from './Reveal';

const steps = [
  {
    number: '01',
    icon: Target,
    title: 'Choose your mode',
    description: 'Pick JAM, Interview, or Daily Speak. Each mode targets a different communication muscle.',
    duration: 'instant',
  },
  {
    number: '02',
    icon: Brain,
    title: 'Prepare with AI',
    description: 'Get a topic, a goal, and a quick brief. Three minutes to gather your thoughts before you speak.',
    duration: '3 min',
  },
  {
    number: '03',
    icon: Mic,
    title: 'Speak freely',
    description: 'Talk for one to three minutes. Camera and mic capture your words, tone, and presence in real time.',
    duration: '1-3 min',
  },
  {
    number: '04',
    icon: Clock,
    title: 'Get your analysis',
    description: 'AI breaks down your speech patterns and body language, then hands you one correction and one tip.',
    duration: 'instant',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative py-28 sm:py-36">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 30% at 30% 50%, hsl(78 92% 56% / 0.03), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-20 text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              The method
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Four steps to a{' '}
              <span className="font-serif italic text-white/70">sharper voice.</span>
            </h2>
          </div>
        </Reveal>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 hidden h-full w-px bg-gradient-to-b from-accent/40 via-white/10 to-transparent lg:block" />

          <div className="space-y-8 lg:space-y-12">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={i * 100}>
                  <div className="relative flex items-start gap-6 lg:gap-8 lg:pl-0">
                    {/* Number circle */}
                    <div className="relative z-10 flex shrink-0 items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl glass-strong">
                        <Icon className="h-6 w-6 text-accent" strokeWidth={1.8} />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 pt-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-accent/60">{step.number}</span>
                        <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white/40">
                          {step.duration}
                        </span>
                      </div>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                        {step.title}
                      </h3>
                      <p className="mt-2 max-w-lg text-white/60">{step.description}</p>
                    </div>

                    {/* Large faded number on the right */}
                    <span className="hidden select-none text-7xl font-bold text-white/[0.03] lg:block">
                      {step.number}
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
