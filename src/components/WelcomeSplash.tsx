import { useEffect, useState } from 'react';
import { ASSETS, CAFE_INFO } from '../data/cafeData';

interface WelcomeSplashProps {
  onFinish?: () => void;
}

const SPLASH_SESSION_KEY = 'roots-love-splash-seen';

export function WelcomeSplash({ onFinish }: WelcomeSplashProps) {
  const [mounted, setMounted] = useState(() => {
    try {
      return window.sessionStorage.getItem(SPLASH_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!mounted) {
      onFinish?.();
      return;
    }
    try {
      window.sessionStorage.setItem(SPLASH_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const exitDelay = prefersReduced ? 550 : 1950;
    const unmountDelay = prefersReduced ? 850 : 2500;

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, exitDelay);

    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
      onFinish?.();
    }, unmountDelay);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [mounted, onFinish]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(() => {
      setMounted(false);
      onFinish?.();
    }, 320);
  };

  if (!mounted) return null;

  return (
    <div
      role="dialog"
      aria-label="Welcome to Roots & Love Café"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#072B16] text-[#F4E9D6] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'splash-exit' : 'opacity-100'
      }`}
    >
      {/* Warm ambient radial light glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(199, 146, 71, 0.14) 0%, rgba(11, 61, 32, 0.35) 38%, rgba(7, 43, 22, 0) 72%)',
        }}
      />

      {/* Subtle Skip Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-5 right-5 sm:top-7 sm:right-8 text-[12px] tracking-[0.16em] uppercase text-[#F4E9D6]/60 hover:text-[#F4E9D6] px-3 py-1.5 rounded-full border border-[#F4E9D6]/20 hover:border-[#F4E9D6]/45 transition-colors"
      >
        Skip
      </button>

      {/* Center Arch + Self-Drawing Logo Mark */}
      <div className="relative flex flex-col items-center text-center px-6">
        <div className="relative w-[228px] h-[258px] sm:w-[268px] sm:h-[302px] flex items-center justify-center">
          {/* Animated SVG Arched Botanical Frame */}
          <svg
            viewBox="0 0 260 296"
            className="absolute inset-0 w-full h-full"
            fill="none"
            aria-hidden="true"
          >
            {/* Outer golden hairline arch */}
            <path
              className="splash-draw-arch"
              d="M24 276 V132 C24 68 71.5 18 130 18 C188.5 18 236 68 236 132 V276 Z"
              stroke="#C79247"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Inner cream hairline arch */}
            <path
              className="splash-draw-inner"
              d="M36 266 V134 C36 77.5 78.2 32 130 32 C181.8 32 224 77.5 224 134 V266 Z"
              stroke="#F4E9D6"
              strokeOpacity="0.4"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Left botanical flourish leaf */}
            <path
              className="splash-draw-leaf"
              d="M126 18 C113 15 104 9 98 2 C108 3 119 8 126 18 Z"
              stroke="#C79247"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right botanical flourish leaf */}
            <path
              className="splash-draw-leaf"
              d="M134 18 C147 15 156 9 162 2 C152 3 141 8 134 18 Z"
              stroke="#C79247"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Bottom center crest diamond */}
            <path
              className="splash-draw-leaf"
              d="M112 276 H148"
              stroke="#C79247"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Transparent Cream Roots & Love Logo revealing inside the drawn arch */}
          <div className="relative z-10 pt-5 flex flex-col items-center splash-logo-reveal">
            <img
              src={ASSETS.emblemCream}
              alt="Roots & Love Café Emblem"
              className="w-[150px] sm:w-[178px] h-auto select-none drop-shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              draggable={false}
            />
          </div>
        </div>

        {/* Welcome Typography */}
        <p className="splash-text-1 mt-7 font-serif italic text-[19px] sm:text-[22px] text-[#E8C587] tracking-[0.04em]">
          Welcome to
        </p>
        <h1 className="splash-text-2 mt-1 font-serif text-[34px] sm:text-[46px] font-semibold leading-[1.08] tracking-[0.02em] text-[#FBF6EC]">
          {CAFE_INFO.name}
        </h1>
        <p className="splash-text-3 mt-2.5 text-[12px] sm:text-[13px] tracking-[0.16em] uppercase text-[#F4E9D6]/75 max-w-[38ch]">
          {CAFE_INFO.motto}
        </p>

        {/* Minimal golden hairline progress bar */}
        <div className="mt-7 w-40 sm:w-48 h-[1.5px] bg-[#F4E9D6]/18 rounded-full overflow-hidden">
          <div className="splash-progress-fill w-full h-full bg-gradient-to-r from-[#C79247] to-[#F4E9D6]" />
        </div>
      </div>
    </div>
  );
}
