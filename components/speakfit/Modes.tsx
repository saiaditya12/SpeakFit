'use client';

import { useState } from 'react';
import { Zap, Briefcase, Coffee, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { cn } from '@/lib/utils';

interface Mode {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: typeof Zap;
  duration: string;
  accent: string;
  features: string[];
}

const modes: Mode[] = [
  {
    id: 'jam',
    name: 'JAM',
    tagline: 'Think on your feet',
    description: 'Random prompts. Tight timers. No rehearsal. Build reflexes for impromptu speaking under pressure.',
    icon: Zap,
    duration: '60s rounds',
    accent: 'hsl(78 92% 56%)',
    features: ['Surprise prompts', '60-second limit', 'Pattern interrupts'],
  },
  {
    id: 'interview',
    name: 'Interview',
    tagline: 'Land the offer',
    description: 'Real behavioral questions, AI follow-ups, and presentation analysis tuned for hiring panels.',
    icon: Briefcase,
    duration: '2-3 min',
    accent: 'hsl(200 80% 60%)',
    features: ['Behavioral prompts', 'STAR framework', 'Body language scan'],
  },
  {
    id: 'daily',
    name: 'Daily Speak',
    tagline: 'Stay in shape',
    description: 'A low-stakes daily rep. Talk about your day, a topic, or a story. Keep your communication muscles warm.',
    icon: Coffee,
    duration: '1 min',
    accent: 'hsl(43 90% 60%)',
    features: ['Open topics', 'Gentle feedback', 'Streak tracking'],
  },
];

export function Modes() {
  const [active, setActive] = useState(0);

  return (
    <section id="modes" className="relative py-28 sm:py-36">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 50% 100%, hsl(78 92% 56% / 0.04), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Choose your training
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Three modes. One goal —
              <span className="font-serif italic text-white/70"> speak better.</span>
            </h2>
          </div>
        </Reveal>

        {/* Mode selector tabs */}
        <div className="mb-10 flex justify-center">
          <div className="glass flex gap-1 rounded-full p-1.5">
            {modes.map((mode, i) => (
              <button
                key={mode.id}
                onClick={() => setActive(i)}
                className={cn(
                  'relative rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 sm:px-7',
                  active === i ? 'text-black' : 'text-white/60 hover:text-white'
                )}
              >
                {active === i && (
                  <span
                    className="absolute inset-0 rounded-full transition-all"
                    style={{ background: mode.accent, boxShadow: `0 0 20px -4px ${mode.accent}` }}
                  />
                )}
                <span className="relative">{mode.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active mode display */}
        <div className="relative mx-auto max-w-4xl">
          {modes.map((mode, i) => {
            const Icon = mode.icon;
            const isActive = active === i;
            return (
              <div
                key={mode.id}
                className={cn(
                  'transition-all duration-500',
                  isActive ? 'relative opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'
                )}
              >
                <div className="glass-strong relative overflow-hidden rounded-3xl p-8 sm:p-12">
                  {/* Accent glow */}
                  <div
                    className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-[80px]"
                    style={{ background: mode.accent }}
                  />

                  <div className="relative flex flex-col gap-8 sm:flex-row sm:items-start">
                    {/* Icon */}
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl"
                      style={{
                        background: `${mode.accent}15`,
                        border: `1px solid ${mode.accent}40`,
                      }}
                    >
                      <Icon className="h-7 w-7" style={{ color: mode.accent }} strokeWidth={1.8} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="text-2xl font-semibold tracking-tight">{mode.name}</h3>
                        <span
                          className="rounded-full px-3 py-1 text-xs font-medium"
                          style={{ background: `${mode.accent}15`, color: mode.accent }}
                        >
                          {mode.duration}
                        </span>
                      </div>
                      <p className="mb-1 text-lg text-white/50 font-serif italic">{mode.tagline}</p>
                      <p className="mt-3 max-w-xl text-white/70">{mode.description}</p>

                      {/* Features */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {mode.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ background: mode.accent }}
                            />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Arrow */}
                    <a
                      href="#cta"
                      className="group flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-white/30"
                      aria-label={`Try ${mode.name}`}
                    >
                      <ArrowUpRight className="h-5 w-5 text-white/60 transition-transform group-hover:rotate-45 group-hover:text-white" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
