import { Coffee, Heart, Leaf, Sparkles, ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/cafeData';
import { TwinLeafDivider } from './Icons';
import { Reveal } from './Reveal';
import { useParallax } from '../hooks/useParallax';

interface StorySectionProps {
  onExploreMenu: () => void;
}

const VALUES = [
  {
    Icon: Leaf,
    title: 'Rooted in Freshness',
    text: 'Produce delivered each morning from small neighborhood growers and organic orchards.',
  },
  {
    Icon: Coffee,
    title: 'Small-Batch Roasts',
    text: 'Single-estate Arabica beans roasted weekly to highlight notes of cocoa, honey, and toasted nut.',
  },
  {
    Icon: Heart,
    title: 'Warm Table Hospitality',
    text: 'Designed for unhurried conversations, lingering teas, and feeling gently at home.',
  },
  {
    Icon: Sparkles,
    title: 'Crafted From Scratch',
    text: 'Every sourdough loaf, basil pesto, floral syrup, and cake leaves our kitchen fresh daily.',
  },
];

export function StorySection({ onExploreMenu }: StorySectionProps) {
  const imageParallaxRef = useParallax<HTMLImageElement>({
    mode: 'element',
    speed: 0.09,
    maxOffset: 34,
    scale: 1.12,
  });
  const badgeParallaxRef = useParallax<HTMLDivElement>({
    mode: 'element',
    speed: -0.07,
    maxOffset: 24,
  });

  return (
    <section
      id="story"
      className="relative bg-[#FBF6EC] py-14 sm:py-24 border-t border-[#0B3D20]/10 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Editorial Photograph */}
          <Reveal variant="left" className="lg:col-span-6 relative">
            <div className="h-full min-h-[300px] sm:min-h-[480px] rounded-[24px] sm:rounded-[28px] overflow-hidden border border-[#0B3D20]/12 shadow-[0_20px_50px_rgba(32,24,14,0.12)] bg-[#EFE3CC]">
              <img
                ref={imageParallaxRef}
                src={ASSETS.storyInterior}
                alt="Inside Roots & Love Café with emerald velvet armchairs, arched sunlit walls, and hanging plants"
                className="parallax-layer w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Subtle Emblem Stamp Card with counter-float parallax */}
            <div
              ref={badgeParallaxRef}
              className="parallax-layer hidden sm:flex items-center gap-4 absolute -bottom-6 -right-4 bg-[#F4E9D6] border border-[#0B3D20]/15 rounded-2xl px-5 py-3.5 shadow-[0_14px_30px_rgba(24,32,20,0.14)]"
            >
              <img
                src={ASSETS.emblemMark}
                alt="Roots & Love Café est. 2024 emblem"
                className="h-[52px] w-auto shrink-0 select-none"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
              <div className="leading-snug">
                <p className="font-serif text-[20px] font-semibold text-[#0B3D20]">Est. 2024</p>
                <p className="text-[12.5px] text-[#4A4035]">Dahisar East, Mumbai</p>
              </div>
            </div>
          </Reveal>

          {/* Right Story Narrative */}
          <Reveal variant="right" delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
            <div className="text-center lg:text-left">
              <p className="text-[12.5px] sm:text-[13px] font-medium tracking-[0.08em] text-[#4D6A54]">
                Our Story · Since 2024
              </p>
              <h2 className="mt-2.5 font-serif text-[32px] sm:text-[46px] font-semibold leading-[1.1] text-[#0B3D20]">
                Where hospitality &amp; taste perfectly align.
              </h2>

              <div className="mt-4 max-w-[240px] sm:max-w-[300px] mx-auto lg:mx-0">
                <TwinLeafDivider />
              </div>

              <p className="mt-5 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#3A3128] max-w-[58ch] mx-auto lg:mx-0">
                Roots &amp; Love began with a simple wish: to build a sunlit sanctuary where the aroma
                of freshly ground coffee meets unhurried conversation, lush greenery, and honest food
                prepared with quiet care.
              </p>
              <p className="mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.7] text-[#3A3128] max-w-[58ch] mx-auto lg:mx-0">
                From dawn-laminated croissants and blooming chamomile pots to creamy burrata sourdough
                tartines, every table is set to feel like a welcoming pause in the middle of the city.
              </p>
            </div>

            {/* Four Grounded Values separated cleanly by hairlines & whitespace */}
            <div className="mt-8 pt-7 border-t border-[#0B3D20]/15 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 max-w-[440px] mx-auto lg:max-w-none lg:mx-0">
              {VALUES.map(({ Icon, title, text }) => (
                <div key={title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#EFE3CB] text-[#0B3D20] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-serif text-[20px] font-semibold text-[#1E2A20] leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.6] text-[#4E443A]">
                      {text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center lg:text-left">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.97] text-[#FBF6EC] text-[14.5px] font-medium transition-all shadow-sm"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
