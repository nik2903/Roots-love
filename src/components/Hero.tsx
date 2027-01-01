import { ArrowDown, ArrowRight, Coffee, Heart, Smile, Sprout } from 'lucide-react';
import { ASSETS } from '../data/cafeData';
import {
  ClocheIcon,
  CurvedArrowSvg,
  LoopingHeartFlourish,
  TwinLeafDivider,
  WhatsAppIcon,
  WhatsAppSolidIcon,
} from './Icons';

interface HeroProps {
  cartCount: number;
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

export function Hero({ cartCount, onExploreMenu, onOrderWhatsApp, onScrollDown }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] lg:min-h-[780px] flex flex-col justify-between overflow-hidden bg-[#EFE3CC]"
    >
      {/* Clean sunlit café photograph */}
      <img
        src={ASSETS.heroClean}
        alt="Roots & Love Café sunlit interior with hanging greenery, latte art cup, baby's breath vase, and neon sign"
        className="absolute inset-0 w-full h-full object-cover object-[76%_center] sm:object-[68%_center]"
        referrerPolicy="no-referrer"
      />

      {/* Subtle warm left scrim strictly to preserve emblem & tagline legibility on narrower viewports */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#F6ECD9]/88 via-[#F6ECD9]/72 to-[#1C140D]/28 sm:bg-gradient-to-r sm:from-[#F6ECD9]/88 sm:via-[#F6ECD9]/52 sm:to-transparent lg:from-[#F6ECD9]/28 lg:via-[#F6ECD9]/8 lg:to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1C140D]/58 via-[#1C140D]/20 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Hero Left Content Area */}
      <div className="relative z-10 flex-1 flex items-center max-w-[1440px] w-full mx-auto px-5 sm:px-10 lg:px-14 pt-24 pb-8 sm:pt-28 sm:pb-12 lg:pb-16">
        <div className="w-full max-w-[560px] flex flex-col items-center text-center">
          <h1 className="sr-only">
            Roots &amp; Love Café — Where Hospitality &amp; Taste Perfectly Align
          </h1>

          {/* True Transparent Brand Emblem */}
          <div className="w-[265px] sm:w-[400px] lg:w-[455px] xl:w-[495px] select-none animate-hero-1">
            <img
              src={ASSETS.emblemFull}
              alt="Roots & Love — Where Hospitality & Taste Perfectly Align, estd 2024"
              className="w-full h-auto"
              draggable={false}
            />
          </div>

          {/* Twin-Leaf Divider */}
          <div className="w-full max-w-[420px] sm:max-w-[460px] mt-3 sm:mt-4 animate-hero-2">
            <TwinLeafDivider />
          </div>

          {/* Italic Serif Tagline + Looping Heart Doodle */}
          <div className="mt-3 sm:mt-4 flex items-center justify-center gap-2 sm:gap-3 flex-wrap animate-hero-3">
            <p className="font-serif italic font-medium text-[21px] sm:text-[27px] lg:text-[31px] leading-[1.22] text-[#1A261B] tracking-[0.005em]">
              Good Food. Good Mood. Made with Love.
            </p>
            <LoopingHeartFlourish className="hidden sm:block w-12 h-8 lg:w-[60px] lg:h-[38px] text-[#1E261E] -mb-1 shrink-0" />
          </div>

          {/* Dual Pill CTA Buttons */}
          <div className="mt-5 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 animate-hero-4">
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.97] text-[#FBF6EC] text-[15px] font-medium shadow-[0_8px_22px_rgba(11,61,32,0.3)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
            >
              <ClocheIcon className="w-5 h-5" />
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={onOrderWhatsApp}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F6ECDB]/95 hover:bg-[#FBF6EC] active:scale-[0.97] text-[#0B3D20] border border-[#0B3D20]/45 text-[15px] font-medium shadow-[0_6px_18px_rgba(40,28,14,0.12)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Order on WhatsApp</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Frosted Feature Strip + Scroll Down Control */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 pb-5 sm:pb-6 flex flex-col items-center gap-3.5 sm:gap-4 animate-hero-5">
        <div className="hero-frosted-strip w-full max-w-[960px] rounded-2xl sm:rounded-full border border-white/55 shadow-[0_10px_30px_rgba(32,20,8,0.16)] px-3 sm:px-8 py-3 sm:py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-2 md:gap-x-0 md:divide-x md:divide-[#0B3D20]/25">
            {HIGHLIGHTS.map(({ Icon, line1, line2 }) => (
              <div
                key={line1}
                className="flex items-center justify-center gap-2.5 sm:gap-3 px-1 sm:px-2 md:px-5"
              >
                <Icon className="w-5 h-5 sm:w-7 sm:h-7 text-[#0B3D20] shrink-0" strokeWidth={1.65} />
                <div className="text-left leading-[1.18]">
                  <div className="text-[12.5px] sm:text-[14.5px] font-semibold text-[#1E2A20]">
                    {line1}
                  </div>
                  <div className="text-[12px] sm:text-[14px] text-[#2A332A]">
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

      {/* Fixed Bottom-Right Floating WhatsApp Prompt */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-none">
        <div className="pointer-events-auto relative hidden sm:flex flex-col items-center mr-1 mb-1">
          <button
            type="button"
            onClick={onOrderWhatsApp}
            className="px-4 py-2 rounded-2xl bg-[#2A2218]/90 hover:bg-[#0B3D20] text-[#FBF6EC] border border-white/50 text-[13px] leading-[1.25] font-medium shadow-[0_8px_22px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-colors text-center"
          >
            <span className="block">Order Now</span>
            <span className="block">on WhatsApp &#9825;</span>
          </button>
          <CurvedArrowSvg className="w-7 h-9 text-white/95 -mt-0.5 mr-4 drop-shadow" />
        </div>

        <button
          type="button"
          onClick={onOrderWhatsApp}
          aria-label="Order Now on WhatsApp"
          className="pointer-events-auto relative animate-float-gentle w-14 h-14 sm:w-[62px] sm:h-[62px] rounded-full bg-[#25D366] hover:bg-[#1FB858] active:scale-[0.93] text-white border-[3px] border-white/95 shadow-[0_10px_28px_rgba(20,90,45,0.48)] flex items-center justify-center transition-transform duration-150 hover:scale-105"
        >
          <WhatsAppSolidIcon className="w-7 h-7 sm:w-9 sm:h-9" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -left-1 min-w-[22px] h-[22px] px-1 rounded-full bg-[#0B3D20] text-[#FBF6EC] border-2 border-white text-[11px] font-bold flex items-center justify-center tabular-nums shadow-sm">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </section>
  );
}
