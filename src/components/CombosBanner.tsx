import { Plus, Sparkles } from 'lucide-react';
import { ComboOffer, formatPrice } from '../data/cafeData';
import { Reveal } from './Reveal';
import { useParallax } from '../hooks/useParallax';

interface CombosBannerProps {
  combos: ComboOffer[];
  onAddCombo: (combo: ComboOffer) => void;
}

export function CombosBanner({ combos, onAddCombo }: CombosBannerProps) {
  const glowRef = useParallax<HTMLDivElement>({
    mode: 'element',
    speed: 0.14,
    maxOffset: 48,
  });

  return (
    <section
      id="combos"
      className="relative bg-[#0B3D20] text-[#FBF6EC] py-14 sm:py-20 border-y border-[#072B16] overflow-hidden"
    >
      {/* Subtle drifting botanical warm light sheen */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="parallax-layer pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,197,135,0.14)_0%,rgba(232,197,135,0)_70%)]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal variant="soft">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3.5 md:gap-4 text-center md:text-left">
            <div>
              <p className="inline-flex items-center justify-center md:justify-start gap-2 text-[12px] sm:text-[13px] font-medium tracking-[0.06em] text-[#E8C587]">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Happy Hour &amp; Value Combos · Daily 4 PM – 8 PM</span>
              </p>
              <h2 className="mt-2 font-serif text-[30px] sm:text-[44px] font-semibold leading-[1.1] text-[#FBF6EC]">
                Better together, priced kindly.
              </h2>
            </div>
            <p className="text-[14px] sm:text-[14.5px] leading-[1.6] text-[#F4E9D6]/80 max-w-[38ch] mx-auto md:mx-0">
              Tap any pairing to add its bestseller items directly into your WhatsApp order bag.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {combos.map((combo, index) => (
            <Reveal key={combo.id} variant="scale" delayMs={index * 95}>
              <article className="h-full rounded-[20px] sm:rounded-[22px] bg-[#114B29] border border-[#F4E9D6]/15 p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-[#E8C587]/45 hover:shadow-[0_18px_36px_rgba(4,20,10,0.34)]">
                <div>
                  <p className="text-[12.5px] text-[#E8C587] font-medium">
                    {combo.tag} · {combo.savingsText}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[26px] font-semibold leading-[1.16] text-[#FBF6EC]">
                    {combo.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#F4E9D6]/82">
                    {combo.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F4E9D6]/15 flex items-center justify-between gap-3">
                  <div>
                    <span className="font-serif text-[26px] font-semibold text-[#FBF6EC] tabular-nums">
                      {formatPrice(combo.price)}
                    </span>
                    <span className="ml-2 text-[13px] line-through text-[#F4E9D6]/55 tabular-nums">
                      {formatPrice(combo.originalPrice)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddCombo(combo)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F4E9D6] hover:bg-white text-[#0B3D20] text-[13.5px] font-semibold transition-all active:scale-[0.96] whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Combo</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
