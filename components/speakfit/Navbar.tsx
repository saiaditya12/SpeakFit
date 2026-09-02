'use client';

import { useEffect, useState } from 'react';
import { Mic, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from './AuthModal';

const navLinks = [
  { label: 'Modes', href: '#modes' },
  { label: 'Demo', href: '#demo' },
  { label: 'How it works', href: '#how' },
  { label: 'Feedback', href: '#feedback' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { open } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-3' : 'py-5'
      )}
    >
      <div
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8',
          scrolled && 'glass-strong rounded-full py-2.5 mx-4 sm:mx-auto'
        )}
      >
        {/* Logo */}
        <a href="#top" className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent accent-glow">
            <Mic className="h-4.5 w-4.5 text-black" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Speak<span className="text-accent">Fit</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Auth buttons */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={() => open('login')}
            className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
          >
            Log in
          </button>
          <button
            onClick={() => open('signup')}
            className="group relative inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Sign up
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-white/80 md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mx-4 mt-2 glass-strong rounded-2xl p-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  open('login');
                }}
                className="flex-1 rounded-lg border border-white/15 px-4 py-3 text-center text-sm font-medium text-white/80 transition-colors hover:bg-white/5"
              >
                Log in
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  open('signup');
                }}
                className="flex-1 rounded-lg bg-accent px-4 py-3 text-center text-sm font-semibold text-black"
              >
                Sign up
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
