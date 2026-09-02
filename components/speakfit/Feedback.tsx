'use client';

import { RotateCcw, Quote, Lightbulb, AlertTriangle, TrendingUp } from 'lucide-react';
import { Reveal } from './Reveal';

const observations = [
  { text: 'You restarted 4 sentences.', highlight: '4', icon: RotateCcw },
  { text: 'You used \u2018actually\u2019 7 times.', highlight: '7', icon: Quote },
  { text: 'Your pace was 168 wpm \u2014 slightly fast.', highlight: '168', icon: TrendingUp },
  { text: 'You made strong eye contact in the opening.', highlight: null, icon: Lightbulb },
];

export function Feedback() {
  return (
    <section id="feedback" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 bg-grid opacity-15 mask-fade-x" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 70% 50%, hsl(78 92% 56% / 0.05), transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              The feedback
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Forensic, not{' '}
              <span className="font-serif italic text-white/70">fluffy.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/50">
              No vague scores. Just specific, sometimes uncomfortable observations — and the one thing to fix next.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Observations card */}
          <Reveal>
            <div className="glass-strong h-full rounded-3xl p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-accent" />
                <span className="text-xs font-medium uppercase tracking-widest text-white/50">
                  Observations
                </span>
              </div>
              <div className="space-y-3">
                {observations.map((obs, i) => {
                  const Icon = obs.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-colors hover:border-accent/20"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                        <Icon className="h-4 w-4 text-accent" />
                      </div>
                      <p className="text-sm text-white/80 sm:text-base">
                        {obs.text.split(obs.highlight || '\u0000').map((part, j) => (
                          <span key={j}>
                            {part}
                            {obs.highlight && j === 0 && (
                              <span className="font-semibold text-accent accent-text-glow">{obs.highlight}</span>
                            )}
                          </span>
                        ))}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Correction + Tip */}
          <div className="space-y-6">
            <Reveal delay={150}>
              <div className="glass-strong rounded-3xl p-6 sm:p-8">
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                    <RotateCcw className="h-4 w-4 text-black" />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-widest text-accent">
                    One correction
                  </span>
                </div>
                <p className="text-lg text-white/90">
                  Replace <span className="font-semibold text-white">"actually"</span> with a pause.
                </p>
                <p className="mt-2 text-sm text-white/50">
                  Silence carries more authority than a filler word. A two-second pause lets your point land.
                </p>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="glass-strong rounded-3xl p-6 sm:p-8">
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
                    <Lightbulb className="h-4 w-4 text-black" />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-widest text-accent">
                    One improvement tip
                  </span>
                </div>
                <p className="text-lg text-white/90">
                  Open with the <span className="font-serif italic text-accent">headline</span>, not the backstory.
                </p>
                <p className="mt-2 text-sm text-white/50">
                  Lead with your conclusion, then support it. Listeners remember the first 10 seconds most.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
