import { ArrowDown, ArrowRight, Coffee, Heart, Smile, Sprout } from 'lucide-react';
import { ASSETS } from '../data/cafeData';
import {
  ClocheIcon,
  LoopingHeartFlourish,
  TwinLeafDivider,
  WhatsAppIcon,
} from './Icons';
import { useParallax } from '../hooks/useParallax';

interface HeroProps {
  onExploreMenu: () => void;
  onOrderWhatsApp: () => void;
  onScrollDown: () => void;
}

const HIGHLIGHTS = [
  { Icon: Sprout, line1: 'Fresh Ingredients', line2: 'Always' },
  { Icon: Heart, line1: 'Made with Love', line2: 'Everyday' },
  { Icon: Coffee, line1: 'Great Coffee', line2: 'Better Together' },
  { Icon: Smile, line1: 'Feel at Home', line2: 'Always' },
];

export function Hero({ onExploreMenu, onOrderWhatsApp, onScrollDown }: HeroProps) {
  const bgParallaxRef = useParallax<HTMLImageElement>({
    mode: 'hero',
    speed: 0.22,
    maxOffset: 110,
    scale: 1.09,
  });
  const contentParallaxRef = useParallax<HTMLDivElement>({
    mode: 'hero',
    speed: -0.09,
    maxOffset: 60,
    fadeOut: true,
  });

  return (
    <section
      id="home"
      className="relative min-h-[100svh] lg:min-h-[760px] flex flex-col justify-between overflow-hidden bg-[#EFE3CC]"
    >
      {/* Clean sunlit café photograph with subtle scroll parallax */}
      <img
        ref={bgParallaxRef}
        src={ASSETS.heroClean}
        alt="Roots & Love Café sunlit interior with hanging greenery, latte art cup, baby's breath vase, and neon sign"
        className="parallax-layer absolute inset-0 w-full h-full object-cover object-[74%_center] sm:object-[68%_center]"
        loading="eager"
        decoding="async"
        fetchPriority="high"
        referrerPolicy="no-referrer"
      />

      {/* Balanced warm scrim for crisp editorial typography on mobile & desktop */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#F6ECD9]/90 via-[#F6ECD9]/76 to-[#1C140D]/32 sm:bg-gradient-to-r sm:from-[#F6ECD9]/90 sm:via-[#F6ECD9]/58 sm:to-transparent lg:from-[#F6ECD9]/72 lg:via-[#F6ECD9]/30 lg:to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1C140D]/58 via-[#1C140D]/20 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Hero Content Area — Distinct Editorial Masthead (no repeated emblem) */}
      <div
        ref={contentParallaxRef}
        className="parallax-layer relative z-10 flex-1 flex items-center max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-16 pt-24 pb-8 sm:pt-28 sm:pb-12 lg:pb-14"
      >
        <div className="w-full max-w-[590px] flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Refined Location & Year Eyebrow */}
          <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] uppercase text-[#2D5037] animate-hero-1">
            <span className="h-px w-6 sm:w-8 bg-[#0B3D20]/45" aria-hidden="true" />
            <span>Estd. 2024 · Dahisar East, Mumbai</span>
            <span className="h-px w-6 sm:w-8 bg-[#0B3D20]/45 lg:hidden" aria-hidden="true" />
          </div>

          {/* Main Hero Headline — Good Food. Good Mood. Made with Love. */}
          <h1 className="mt-4 sm:mt-5 text-[#0B3D20] animate-hero-1">
            <span className="block font-hero not-italic font-normal [text-shadow:0_1px_0_rgba(251,246,236,0.6)]">
              <span className="block text-[43px] sm:text-[60px] lg:text-[72px] leading-[1.05] tracking-[0.02em] text-[#0B3D20]">
                Good Food<span className="text-[#B98233]">.</span>
              </span>
              <span className="block text-[43px] sm:text-[60px] lg:text-[72px] leading-[1.06] tracking-[0.02em] text-[#195130]">
                Good Mood<span className="text-[#B98233]">.</span>
              </span>
            </span>
            <span className="mt-1.5 sm:mt-2.5 inline-flex items-center justify-center lg:justify-start gap-2 flex-wrap">
              <span className="font-script not-italic font-normal text-[#B98233] text-[52px] sm:text-[68px] lg:text-[80px] leading-[1.06] tracking-normal">
                Made with Love.
              </span>
              <LoopingHeartFlourish className="hidden sm:block w-11 h-7 lg:w-[54px] lg:h-[34px] text-[#0B3D20] -mb-2 shrink-0" />
            </span>
          </h1>

          {/* Twin-Leaf Divider */}
          <div className="w-full max-w-[260px] sm:max-w-[340px] mt-5 sm:mt-6 animate-hero-2">
            <TwinLeafDivider />
          </div>

          <p className="mt-4 text-[14.5px] sm:text-[16px] leading-[1.68] text-[#2F3A31]/90 max-w-[44ch] animate-hero-3">
            Where hospitality &amp; taste perfectly align — handcrafted cold coffee, loaded fries,
            burgers, pan pizza, momos &amp; refreshing mocktails.
          </p>

          {/* Dual Pill CTA Buttons */}
          <div className="mt-6 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 animate-hero-4">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.97] text-[#FBF6EC] text-[15px] font-medium shadow-[0_10px_24px_rgba(11,61,32,0.3)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
            >
              <ClocheIcon className="w-5 h-5" />
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={onOrderWhatsApp}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F6ECDB]/95 hover:bg-[#FBF6EC] active:scale-[0.97] text-[#0B3D20] border border-[#0B3D20]/40 text-[15px] font-medium shadow-[0_6px_18px_rgba(40,28,14,0.12)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Order on WhatsApp</span>
            </button>
          </div>

          <p className="mt-4 text-[12px] sm:text-[12.5px] font-medium tracking-[0.08em] uppercase text-[#2D4232]/85 animate-hero-4">
            Open Daily · 3:00 PM – 12:00 AM
          </p>
        </div>
      </div>

      {/* Bottom Frosted Feature Strip + Scroll Down Control */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pb-5 sm:pb-6 flex flex-col items-center gap-3.5 sm:gap-4 animate-hero-5">
        <div className="hero-frosted-strip w-full max-w-[960px] rounded-2xl sm:rounded-full border border-white/55 shadow-[0_10px_30px_rgba(32,20,8,0.16)] px-4 sm:px-8 py-3 sm:py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-3 md:gap-x-0 md:divide-x md:divide-[#0B3D20]/25">
            {HIGHLIGHTS.map(({ Icon, line1, line2 }) => (
              <div
                key={line1}
                className="flex items-center justify-start md:justify-center gap-2.5 sm:gap-3 pl-1 sm:pl-2 md:pl-0 md:px-5"
              >
                <Icon className="w-5 h-5 sm:w-7 sm:h-7 text-[#0B3D20] shrink-0" strokeWidth={1.65} />
                <div className="text-left leading-[1.18]">
                  <div className="text-[12px] sm:text-[14.5px] font-semibold text-[#1E2A20]">
                    {line1}
                  </div>
                  <div className="text-[11.5px] sm:text-[14px] text-[#2A332A]">
                    {line2}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center Scroll-Down Indicator */}
        <div className="w-full max-w-[260px] sm:max-w-[300px] flex items-center gap-4">
          <span className="h-[1px] flex-1 bg-white/75" aria-hidden="true" />
          <button
            type="button"
            onClick={onScrollDown}
            aria-label="Scroll to Our Story"
            className="w-10 h-10 rounded-full border border-white/80 bg-[#2C1F14]/45 hover:bg-[#0B3D20] active:scale-[0.94] text-white flex items-center justify-center transition-all backdrop-blur-sm"
          >
            <ArrowDown className="w-4 h-4" strokeWidth={1.8} />
          </button>
          <span className="h-[1px] flex-1 bg-white/75" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
