'use client';

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface WaveformProps {
  bars?: number;
  className?: string;
  barClassName?: string;
  active?: boolean;
  speed?: number;
}

export function Waveform({
  bars = 48,
  className,
  barClassName,
  active = true,
  speed = 1,
}: WaveformProps) {
  const [heights, setHeights] = useState<number[]>([]);

  useEffect(() => {
    // Generate stable random heights
    const initial = Array.from({ length: bars }, () => 0.2 + Math.random() * 0.6);
    setHeights(initial);

    if (!active) return;

    const interval = setInterval(() => {
      setHeights((prev) =>
        prev.map((h) => {
          const target = 0.15 + Math.random() * 0.75;
          return h + (target - h) * 0.4;
        })
      );
    }, 100 / speed);

    return () => clearInterval(interval);
  }, [bars, active, speed]);

  return (
    <div className={cn('flex items-center justify-center gap-[3px]', className)}>
      {heights.map((h, i) => (
        <div
          key={i}
          className={cn(
            'w-[3px] rounded-full bg-accent transition-[height] duration-100 ease-out',
            barClassName
          )}
          style={{
            height: `${h * 100}%`,
            opacity: active ? 0.4 + h * 0.6 : 0.2,
            transitionDelay: `${i * 4}ms`,
          }}
        />
      ))}
    </div>
  );
}
