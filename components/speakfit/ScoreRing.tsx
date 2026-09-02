'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface ScoreRingProps {
  value: number;
  label: string;
  size?: number;
  stroke?: number;
  delay?: number;
  className?: string;
  sublabel?: string;
}

export function ScoreRing({
  value,
  label,
  size = 120,
  stroke = 6,
  delay = 0,
  className,
  sublabel,
}: ScoreRingProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [inView, setInView] = useState(false);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayValue / 100) * circumference;

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now() + delay;

    let rafId = 0;
    const animate = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * value));
      if (progress < 1) rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, delay]);

  return (
    <div
      ref={(el) => {
        if (el && !inView) {
          const observer = new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                setInView(true);
                observer.disconnect();
              }
            },
            { threshold: 0.3 }
          );
          observer.observe(el);
        }
      }}
      className={cn('flex flex-col items-center gap-3', className)}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="-rotate-90"
          viewBox={`0 0 ${size} ${size}`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="hsl(150 10% 14%)"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: 'stroke-dashoffset 0.1s linear',
              filter: 'drop-shadow(0 0 6px hsl(78 92% 56% / 0.5))',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold tracking-tight text-white">
            {displayValue}
          </span>
          {sublabel && (
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
              {sublabel}
            </span>
          )}
        </div>
      </div>
      <span className="text-sm font-medium text-white/80">{label}</span>
    </div>
  );
}
