'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Mic, Eye, EyeOff, ArrowRight, X } from 'lucide-react';

type AuthMode = 'login' | 'signup';

interface AuthContextValue {
  open: (mode: AuthMode) => void;
  close: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>('login');

  const open = useCallback((m: AuthMode) => {
    setMode(m);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, close]);

  return (
    <AuthContext.Provider value={{ open, close }}>
      {children}
      {isOpen && <AuthModal mode={mode} setMode={setMode} onClose={close} />}
    </AuthContext.Provider>
  );
}

function AuthModal({
  mode,
  setMode,
  onClose,
}: {
  mode: AuthMode;
  setMode: (m: AuthMode) => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-5 sm:px-8">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: 'auth-fade-in 0.2s ease-out' }}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-md"
        style={{ animation: 'auth-pop-in 0.25s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Logo */}
        <div className="mb-8 flex items-center justify-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent accent-glow">
            <Mic className="h-4.5 w-4.5 text-black" strokeWidth={2.5} />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Speak<span className="text-accent">Fit</span>
          </span>
        </div>

        {/* Card */}
        <div className="glass-strong relative overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-8">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-white/40 transition-colors hover:bg-white/5 hover:text-white/70"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>

          {mode === 'signup' ? (
            <SignUpForm setMode={setMode} />
          ) : (
            <LoginForm setMode={setMode} />
          )}
        </div>

        {/* Glow under the card */}
        <div
          className="absolute -bottom-8 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-full opacity-40 blur-[60px]"
          style={{ background: 'radial-gradient(ellipse, hsl(78 92% 56% / 0.3), transparent 70%)' }}
        />
      </div>
    </div>
  );
}

function LoginForm({ setMode }: { setMode: (m: AuthMode) => void }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-white/50">
          Log in to continue your training
        </p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-widest text-white/40">
            Email
          </label>
          <input
            type="email"
            placeholder="jane@example.com"
            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent/50 focus:bg-black/40"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium uppercase tracking-widest text-white/40">
              Password
            </label>
            <button
              type="button"
              onClick={() => {}}
              className="text-xs text-white/40 transition-colors hover:text-accent"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 pr-11 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent/50 focus:bg-black/40"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-white/70"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
        >
          Sign In
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </form>

      <Divider />

      <GoogleButton />

      <p className="mt-6 text-center text-sm text-white/50">
        Don&apos;t have an account?{' '}
        <button
          onClick={() => setMode('signup')}
          className="font-medium text-accent transition-opacity hover:opacity-80"
        >
          Sign up
        </button>
      </p>
    </>
  );
}

function SignUpForm({ setMode }: { setMode: (m: AuthMode) => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <>
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-white/50">
          Start training your communication today
        </p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-widest text-white/40">
            Full name
          </label>
          <input
            type="text"
            placeholder="Jane Doe"
            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent/50 focus:bg-black/40"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-widest text-white/40">
            Email
          </label>
          <input
            type="email"
            placeholder="jane@example.com"
            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent/50 focus:bg-black/40"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-widest text-white/40">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 pr-11 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent/50 focus:bg-black/40"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-white/70"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium uppercase tracking-widest text-white/40">
            Confirm password
          </label>
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 pr-11 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-accent/50 focus:bg-black/40"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 transition-colors hover:text-white/70"
              aria-label="Toggle password visibility"
            >
              {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="group flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
        >
          Create Account
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </form>

      <Divider />

      <GoogleButton />

      <p className="mt-6 text-center text-sm text-white/50">
        Already have an account?{' '}
        <button
          onClick={() => setMode('login')}
          className="font-medium text-accent transition-opacity hover:opacity-80"
        >
          Log in
        </button>
      </p>
    </>
  );
}

function Divider() {
  return (
    <div className="my-5 flex items-center gap-3">
      <div className="h-px flex-1 bg-white/10" />
      <span className="text-xs text-white/30">or</span>
      <div className="h-px flex-1 bg-white/10" />
    </div>
  );
}

function GoogleButton() {
  return (
    <button
      type="button"
      onClick={() => {}}
      className="flex w-full items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/10"
    >
      <GoogleIcon />
      Continue with Google
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}
