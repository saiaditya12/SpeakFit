'use client';

import { useEffect, useRef, useState } from 'react';
import { Mic, Sparkles, Brain, Eye, CheckCircle2, Play, Pause } from 'lucide-react';
import { Reveal } from './Reveal';
import { Waveform } from './Waveform';
import { ScoreRing } from './ScoreRing';
import { cn } from '@/lib/utils';

type Phase = 'prepare' | 'speak' | 'analyze' | 'results';

const phases: { id: Phase; label: string; icon: typeof Mic; description: string }[] = [
  { id: 'prepare', label: 'Prepare', icon: Sparkles, description: 'AI briefs you on the topic and sets a goal' },
  { id: 'speak', label: 'Speak', icon: Mic, description: 'Talk for 1–3 minutes while we capture everything' },
  { id: 'analyze', label: 'Analyze', icon: Brain, description: 'AI dissects your speech patterns and body language' },
  { id: 'results', label: 'Results', icon: CheckCircle2, description: 'Get observations, one correction, and a tip' },
];

export function Demo() {
  const [phase, setPhase] = useState<Phase>('prepare');
  const [autoPlay, setAutoPlay] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const phaseOrder: Phase[] = ['prepare', 'speak', 'analyze', 'results'];
  const currentIdx = phaseOrder.indexOf(phase);

  useEffect(() => {
    if (!autoPlay) return;

    const durations: Record<Phase, number> = {
      prepare: 3000,
      speak: 4000,
      analyze: 3000,
      results: 5000,
    };

    setProgress(0);
    const duration = durations[phase];
    const startTime = Date.now();

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (pct >= 100) {
        if (timerRef.current) clearInterval(timerRef.current);
        setPhase((prev) => {
          const idx = phaseOrder.indexOf(prev);
          return phaseOrder[(idx + 1) % phaseOrder.length];
        });
      }
    }, 50);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase, autoPlay]);

  return (
    <section id="demo" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 bg-grid opacity-20 mask-fade-x" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-16 text-center">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
              See it in action
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              From press to{' '}
              <span className="font-serif italic text-white/70">insight</span>,
              in four moves.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="glass-strong relative mx-auto max-w-5xl overflow-hidden rounded-3xl p-1.5">
            <div className="relative overflow-hidden rounded-[20px] bg-black/40">
              {/* Phase tabs */}
              <div className="flex items-center justify-between border-b border-white/5 px-5 py-3">
                <div className="flex items-center gap-1">
                  {phases.map((p) => {
                    const Icon = p.icon;
                    const idx = phaseOrder.indexOf(p.id);
                    const isActive = p.id === phase;
                    const isPast = idx < currentIdx;
                    return (
                      <button
                        key={p.id}
                        onClick={() => {
                          setAutoPlay(false);
                          setPhase(p.id);
                          setProgress(0);
                        }}
                        className={cn(
                          'flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all sm:px-4',
                          isActive ? 'bg-accent text-black' : isPast ? 'text-white/50' : 'text-white/30'
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{p.label}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setAutoPlay((v) => !v)}
                  className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs text-white/60 transition-colors hover:text-white"
                >
                  {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {autoPlay ? 'Pause' : 'Play'}
                </button>
              </div>

              {/* Phase content */}
              <div className="min-h-[340px] p-6 sm:p-10">
                {phase === 'prepare' && <PrepareView progress={progress} />}
                {phase === 'speak' && <SpeakView progress={progress} />}
                {phase === 'analyze' && <AnalyzeView progress={progress} />}
                {phase === 'results' && <ResultsView progress={progress} />}
              </div>

              {/* Progress bar */}
              <div className="h-1 w-full bg-white/5">
                <div
                  className="h-full bg-accent transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ===== Phase views ===== */

function PrepareView({ progress }: { progress: number }) {
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 border border-accent/30">
        <Sparkles className="h-7 w-7 text-accent animate-pulse-soft" />
      </div>
      <div>
        <h3 className="text-xl font-semibold">Preparing your session</h3>
        <p className="mt-2 text-sm text-white/50">AI is selecting a prompt and setting your goal</p>
      </div>
      <div className="w-full max-w-md space-y-2 text-left">
        <div
          className="glass flex items-center gap-3 rounded-xl p-3 transition-opacity"
          style={{ opacity: progress > 20 ? 1 : 0.3 }}
        >
          <div className="h-2 w-2 rounded-full bg-accent" />
          <span className="text-sm text-white/70">Topic: "Describe a time you led under pressure"</span>
        </div>
        <div
          className="glass flex items-center gap-3 rounded-xl p-3 transition-opacity"
          style={{ opacity: progress > 50 ? 1 : 0.3 }}
        >
          <div className="h-2 w-2 rounded-full bg-accent" />
          <span className="text-sm text-white/70">Goal: Clear structure, confident tone</span>
        </div>
        <div
          className="glass flex items-center gap-3 rounded-xl p-3 transition-opacity"
          style={{ opacity: progress > 80 ? 1 : 0.3 }}
        >
          <div className="h-2 w-2 rounded-full bg-accent" />
          <span className="text-sm text-white/70">Duration: 2 minutes</span>
        </div>
      </div>
    </div>
  );
}

function SpeakView({ progress }: { progress: number }) {
  const transcript = [
    'So, when I was leading the migration project',
    'we had a critical deadline that was moved up',
    'and the team was feeling the pressure...',
  ];
  const visibleLines = Math.ceil((progress / 100) * transcript.length);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Camera */}
      <div className="space-y-4">
        <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent">
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="h-20 w-20 rounded-full bg-white/5" />
              <div className="absolute -bottom-8 left-1/2 h-14 w-28 -translate-x-1/2 rounded-t-full bg-white/5" />
            </div>
          </div>
          <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[10px] text-red-400 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-red-500" />
            REC
          </div>
        </div>
        <div className="relative h-16 overflow-hidden rounded-xl border border-white/10 bg-black/30 px-4">
          <Waveform bars={40} className="h-full" speed={1.5} />
        </div>
      </div>

      {/* Transcript */}
      <div className="flex flex-col rounded-xl border border-white/10 bg-black/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-[10px] font-medium uppercase tracking-widest text-white/40">
          <Mic className="h-3 w-3" />
          Live transcript
        </div>
        <div className="flex-1 space-y-2">
          {transcript.map((line, i) => (
            <p
              key={i}
              className="text-sm transition-all duration-300"
              style={{
                opacity: i < visibleLines ? 1 : 0.2,
                color: i < visibleLines ? 'white' : 'hsl(0 0% 50%)',
              }}
            >
              {line}
              {i === visibleLines - 1 && visibleLines <= transcript.length && (
                <span className="ml-0.5 inline-block h-4 w-0.5 animate-blink bg-accent align-middle" />
              )}
            </p>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-white/40">
          <span className="font-mono">01:0{Math.floor(progress / 25)}</span>
          <span>/ 02:00</span>
        </div>
      </div>
    </div>
  );
}

function AnalyzeView({ progress }: { progress: number }) {
  const steps = [
    { icon: Mic, label: 'Transcribing audio', done: progress > 15 },
    { icon: Brain, label: 'Detecting filler words & restarts', done: progress > 35 },
    { icon: Eye, label: 'Analyzing facial expressions', done: progress > 55 },
    { icon: Sparkles, label: 'Scoring fluency & presence', done: progress > 75 },
  ];

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 border border-accent/30">
        <Brain className="h-7 w-7 text-accent animate-pulse-soft" />
      </div>
      <h3 className="text-xl font-semibold">Analyzing your speech</h3>
      <div className="w-full max-w-md space-y-2">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div
              key={i}
              className={cn(
                'glass flex items-center gap-3 rounded-xl p-3 transition-all duration-500',
                step.done ? 'opacity-100' : 'opacity-30'
              )}
            >
              <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', step.done ? 'bg-accent/15' : 'bg-white/5')}>
                <Icon className={cn('h-4 w-4', step.done ? 'text-accent' : 'text-white/40')} />
              </div>
              <span className="flex-1 text-sm text-white/70">{step.label}</span>
              {step.done && <CheckCircle2 className="h-4 w-4 text-accent" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ResultsView({ progress }: { progress: number }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-accent" />
          <h3 className="text-xl font-semibold">Your observations</h3>
        </div>
        <div className="space-y-2.5">
          {[
            { text: 'You restarted 4 sentences', highlight: '4' },
            { text: 'You used \u2018actually\u2019 7 times', highlight: '7' },
            { text: 'Strong eye contact in the first 30 seconds', highlight: null },
            { text: 'Voice dropped at the end of key points', highlight: null },
          ].map((obs, i) => (
            <div
              key={i}
              className="glass flex items-start gap-3 rounded-xl p-3 transition-all duration-500"
              style={{
                opacity: progress > (i + 1) * 20 ? 1 : 0.3,
                transform: progress > (i + 1) * 20 ? 'translateX(0)' : 'translateX(8px)',
              }}
            >
              <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <p className="text-sm text-white/80">
                {obs.text.split(obs.highlight || '___').map((part, j) => (
                  <span key={j}>
                    {part}
                    {obs.highlight && j === 0 && (
                      <span className="font-semibold text-accent">{obs.highlight}</span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>
        {progress > 85 && (
          <div className="glass-strong rounded-xl border-accent/20 p-4">
            <div className="mb-1 text-xs font-medium uppercase tracking-widest text-accent">
              One correction
            </div>
            <p className="text-sm text-white/80">
              Replace <span className="font-semibold text-white">"actually"</span> with a pause.
              Silence carries more authority than a filler word.
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-row gap-4 lg:flex-col lg:gap-6">
        <ScoreRing value={87} label="Fluency" sublabel="score" size={90} stroke={6} delay={100} />
        <ScoreRing value={72} label="Expression" sublabel="score" size={90} stroke={6} delay={300} />
        <ScoreRing value={91} label="Presence" sublabel="score" size={90} stroke={6} delay={500} />
      </div>
    </div>
  );
}
