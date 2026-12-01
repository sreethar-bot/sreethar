import React, { useState } from 'react';
import { ArrowRight, Keyboard, Sparkles } from 'lucide-react';

interface WelcomePageProps {
  onStartJourney: (name: string, nickname: string) => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onStartJourney }) => {
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedNick = nickname.trim();

    if (!trimmedName || !trimmedNick) {
      setError('Please enter both your full name and your nickname to begin.');
      return;
    }

    setError(null);
    onStartJourney(trimmedName, trimmedNick);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0B0718] via-[#111536] to-[#0B0718] px-4 py-10 sm:px-6 lg:px-8 flex items-center justify-center">
      {/* Ambient background radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left column: Brand, Welcome Message & Registration Form */}
          <div className="glass-panel-elevated flex flex-col justify-between rounded-3xl p-7 sm:p-10 lg:col-span-6">
            <div>
              {/* Brand lockup */}
              <div className="flex items-center gap-3">
                <svg width="38" height="38" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <rect
                    x="2"
                    y="2"
                    width="28"
                    height="28"
                    rx="8"
                    fill="url(#welcomeLogoGrad)"
                    stroke="rgba(196,181,253,0.45)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M9 11.5H23M16 11.5V21.5"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="22.5" cy="20.5" r="2" fill="#22D3EE" />
                  <defs>
                    <linearGradient id="welcomeLogoGrad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#7C3AED" />
                      <stop offset="1" stopColor="#0891B2" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  TypeNova
                </span>
              </div>

              <p className="mt-4 text-sm font-medium text-cyan-300">
                Your Typing Journey Begins Here
              </p>

              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Master the Complete Laptop Keyboard from Day One
              </h1>

              <p className="mt-4 text-base leading-relaxed text-violet-100/80">
                Welcome to TypeNova, your structured digital typing institute. Learn proper finger placement, build real speed and accuracy across 15 guided classes, and earn golden stars as your fingers learn to glide effortlessly.
              </p>

              {/* Metadata line without pills */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-violet-200/70">
                <span>15 Progressive Classes</span>
                <span aria-hidden="true">·</span>
                <span>Interactive 3D Keyboard Guide</span>
                <span aria-hidden="true">·</span>
                <span>Graduation Certificate</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div>
                <label
                  htmlFor="student-name"
                  className="block text-sm font-medium text-violet-100"
                >
                  Enter your name
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g. Jothipriya"
                  className="mt-1.5 w-full rounded-xl border border-violet-300/20 bg-[#0D0A21]/90 px-4 py-3 text-base text-white placeholder-violet-300/40 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="student-nickname"
                  className="block text-sm font-medium text-violet-100"
                >
                  Enter your nickname
                </label>
                <input
                  id="student-nickname"
                  type="text"
                  value={nickname}
                  onChange={(e) => {
                    setNickname(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g. Jo"
                  className="mt-1.5 w-full rounded-xl border border-violet-300/20 bg-[#0D0A21]/90 px-4 py-3 text-base text-white placeholder-violet-300/40 transition-colors focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                  required
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-rose-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-3.5 text-base font-semibold text-white shadow-[0_0_28px_rgba(124,58,237,0.5)] transition-all duration-150 hover:brightness-110 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>Begin My Journey</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1" />
              </button>
            </form>
          </div>

          {/* Right column: 3D Keyboard Illustration */}
          <div className="glass-panel flex flex-col justify-between overflow-hidden rounded-3xl lg:col-span-6">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[360px]">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/typenova_3d_keyboard_1796121387116.jpg"
                  alt="TypeNova 3D futuristic mechanical keyboard with glowing F and J home row keys"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950/90 via-[#12163A] to-cyan-950/60 p-8 text-center">
                  <Keyboard className="h-16 w-16 text-cyan-300 mb-4" />
                  <p className="font-display text-xl font-semibold text-white">
                    Interactive 3D Keyboard Studio
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0718] via-transparent to-transparent"
              />
            </div>

            <div className="p-6 sm:p-8 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                <Sparkles className="h-4 w-4" />
                <span>Tactile Home Row Foundation</span>
              </div>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-white">
                Guided Finger Placement, Step by Step
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-violet-200/75">
                Start with the raised F and J anchor keys in Class 1, progress through every letter, number, and symbol across 15 structured classes, and graduate with your TypeNova Certificate.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
