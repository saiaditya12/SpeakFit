'use client';

import { useEffect, useState } from 'react';
import { Mic, Video, Sparkles, Radio } from 'lucide-react';
import { Waveform } from './Waveform';
import { ScoreRing } from './ScoreRing';

const transcriptFragments = [
  'So I think the key insight here is',
  'that communication isn\u2019t just about',
  'what you say, it\u2019s about how you',
  'say it — the rhythm, the pauses,',
  'the conviction behind each word.',
  'And that\u2019s what we\u2019re training.',
];

function FloatingWord({ text, delay, left, top }: { text: string; delay: number; left: string; top: string }) {
  return (
    <span
      className="animate-float-up absolute select-none whitespace-nowrap text-sm text-accent/40"
      style={{
        left,
        top,
        animationDelay: `${delay}s`,
        animationDuration: `${8 + Math.random() * 4}s`,
        ['--drift' as string]: `${(Math.random() - 0.5) * 60}px`,
      }}
    >
      {text}
    </span>
  );
}

export function Hero() {
  const [activeFragment, setActiveFragment] = useState(0);
  const [recording, setRecording] = useState(true);
  const [elapsed, setElapsed] = useState(72);

  useEffect(() => {
    const fragInterval = setInterval(() => {
      setActiveFragment((prev) => (prev + 1) % transcriptFragments.length);
    }, 2200);
    return () => clearInterval(fragInterval);
  }, []);

  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const floatingWords = ['actually', 'um', 'you know', 'so', 'like', 'I think', 'honestly', 'right'];

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden pt-28 sm:pt-32">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 0%, hsl(78 92% 56% / 0.08), transparent 70%)',
        }}
      />
      <div className="absolute inset-0 bg-noise opacity-[0.015]" />

      {/* Floating words */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        {floatingWords.map((word, i) => (
          <FloatingWord
            key={i}
            text={word}
            delay={i * 1.2}
            left={`${8 + i * 11}%`}
            top={`${70 + (i % 3) * 8}%`}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Headline */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-white/70">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Your AI communication gym
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Your communication has a{' '}
            <span className="font-serif italic text-accent accent-text-glow">pattern</span>.
            <br className="hidden sm:block" /> Learn to master it.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-balance text-base text-white/60 sm:text-lg">
            Speak for a minute. Get a forensic breakdown of your fluency, expression,
            and presence — plus the one fix that changes everything.
          </p>
        </div>

        {/* Speaking interface mockup */}
        <div className="relative mx-auto mt-14 max-w-5xl">
          <div className="glass-strong relative overflow-hidden rounded-3xl p-1.5 shadow-2xl">
            <div className="relative overflow-hidden rounded-[20px] bg-black/40">
              {/* Top bar */}
              <div className="flex items-center justify-between border-b border-white/5 px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-5 w-5 items-center justify-center rounded-md bg-accent">
                    <Mic className="h-2.5 w-2.5 text-black" strokeWidth={2.5} />
                  </div>
                  <span className="text-xs font-medium text-white/50">SpeakFit · Session</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-red-400">
                    <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-red-500" />
                    REC
                  </div>
                  <span className="font-mono text-xs text-white/50">{formatTime(elapsed)}</span>
                </div>
              </div>

              {/* Main content grid */}
              <div className="grid gap-4 p-5 lg:grid-cols-[1.2fr_1fr]">
                {/* Camera frame + waveform */}
                <div className="space-y-4">
                  {/* Camera frame */}
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent">
                    <div className="absolute inset-0 bg-grid opacity-20" />
                    {/* Face silhouette */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        <div className="h-24 w-24 rounded-full bg-white/5" />
                        <div className="absolute -bottom-10 left-1/2 h-16 w-32 -translate-x-1/2 rounded-t-full bg-white/5" />
                      </div>
                    </div>
                    {/* Face tracking dots */}
                    <div className="absolute inset-0">
                      {[
                        [30, 35], [70, 35], [50, 50], [35, 60], [65, 60], [50, 68],
                        [25, 45], [75, 45], [40, 40], [60, 40],
                      ].map(([x, y], i) => (
                        <div
                          key={i}
                          className="absolute h-1 w-1 rounded-full bg-accent/60 animate-pulse-soft"
                          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                    {/* Camera badge */}
                    <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-white/70 backdrop-blur">
                      <Video className="h-3 w-3" />
                      Camera
                    </div>
                    {/* Live indicator */}
                    <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium text-accent backdrop-blur">
                      <Radio className="h-3 w-3" />
                      Live
                    </div>
                  </div>

                  {/* Waveform */}
                  <div className="relative h-20 overflow-hidden rounded-xl border border-white/10 bg-black/30 px-4">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[10px] font-medium text-white/40">
                      MIC
                    </div>
                    <Waveform bars={56} className="h-full" speed={1.2} />
                  </div>
                </div>

                {/* Transcript + scores */}
                <div className="flex flex-col gap-4">
                  {/* Live transcript */}
                  <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-black/30 p-4">
                    <div className="mb-2 flex items-center gap-2 text-[10px] font-medium uppercase tracking-widest text-white/40">
                      <Mic className="h-3 w-3" />
                      Live transcript
                    </div>
                    <div className="space-y-1.5">
                      {transcriptFragments.map((frag, i) => {
                        const distance = (activeFragment - i + transcriptFragments.length) % transcriptFragments.length;
                        return (
                          <p
                            key={i}
                            className="text-sm transition-all duration-500"
                            style={{
                              opacity: distance === 0 ? 1 : Math.max(0.15, 0.6 - distance * 0.12),
                              color: distance === 0 ? 'white' : 'hsl(0 0% 60%)',
                              transform: distance === 0 ? 'translateX(0)' : 'translateX(4px)',
                            }}
                          >
                            {frag}
                            {distance === 0 && (
                              <span className="ml-0.5 inline-block h-4 w-0.5 animate-blink bg-accent align-middle" />
                            )}
                          </p>
                        );
                      })}
                    </div>
                  </div>

                  {/* Score rings */}
                  <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/30 p-4">
                    <ScoreRing value={87} label="Fluency" sublabel="score" size={84} stroke={5} delay={200} />
                    <ScoreRing value={72} label="Expression" sublabel="score" size={84} stroke={5} delay={400} />
                    <ScoreRing value={91} label="Presence" sublabel="score" size={84} stroke={5} delay={600} />
                  </div>
                </div>
              </div>

              {/* Bottom bar */}
              <div className="flex items-center justify-between border-t border-white/5 px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/60">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    Interview Mode
                  </div>
                  <span className="text-xs text-white/30">Topic: Tell me about a challenge you overcame</span>
                </div>
                <button
                  onClick={() => setRecording((v) => !v)}
                  className="flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-black transition-transform hover:scale-105"
                >
                  <Mic className="h-3.5 w-3.5" />
                  {recording ? 'Stop' : 'Record'}
                </button>
              </div>
            </div>
          </div>

          {/* Glow under the mockup */}
          <div
            className="absolute -bottom-8 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full opacity-40 blur-[60px]"
            style={{ background: 'radial-gradient(ellipse, hsl(78 92% 56% / 0.3), transparent 70%)' }}
          />
        </div>

        {/* Scroll hint */}
        <div className="mt-16 flex justify-center">
          <div className="flex flex-col items-center gap-2 text-white/30">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="h-10 w-px bg-gradient-to-b from-accent/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
