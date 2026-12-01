import React from 'react';
import { AppView } from '../types/typing';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  onContinueLearning: () => void;
  allCompleted: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onContinueLearning,
  allCompleted,
}) => {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'course', label: 'Course' },
    { id: 'progress', label: 'Progress' },
    { id: 'certificate', label: 'Certificate' },
  ];

  const isNavActive = (id: AppView) => {
    if (id === 'course' && (currentView === 'learn' || currentView === 'practice' || currentView === 'complete')) {
      return true;
    }
    return currentView === id;
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-violet-300/12 bg-[#0B0718]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="2"
              y="2"
              width="28"
              height="28"
              rx="8"
              fill="url(#tnLogoGrad)"
              stroke="rgba(196,181,253,0.4)"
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
              <linearGradient id="tnLogoGrad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                <stop stopColor="#7C3AED" />
                <stop offset="1" stopColor="#0891B2" />
              </linearGradient>
            </defs>
          </svg>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            TypeNova
          </span>
        </button>

        {/* Zone 2: Clean single-line typography nav links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded ${
                  active ? 'text-cyan-300' : 'text-violet-200/75 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={allCompleted ? () => onNavigate('certificate') : onContinueLearning}
            className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-transform duration-150 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            {allCompleted ? 'View Certificate' : 'Continue Learning'}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-around border-t border-violet-300/10 px-2 py-2"
      >
        {navItems.map((item) => {
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 rounded-lg transition-colors ${
                active
                  ? 'bg-violet-500/20 text-cyan-300'
                  : 'text-violet-200/75 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
