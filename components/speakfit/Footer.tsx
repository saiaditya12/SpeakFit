import { Mic } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent">
            <Mic className="h-3.5 w-3.5 text-black" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-semibold tracking-tight">
            Speak<span className="text-accent">Fit</span>
          </span>
        </div>

        <p className="text-xs text-white/30">
          Your AI communication gym. Train your voice, master your presence.
        </p>

        <div className="flex items-center gap-5 text-xs text-white/40">
          <a href="#modes" className="transition-colors hover:text-white/70">Modes</a>
          <a href="#how" className="transition-colors hover:text-white/70">How it works</a>
          <a href="#cta" className="transition-colors hover:text-white/70">Start</a>
        </div>
      </div>
    </footer>
  );
}
