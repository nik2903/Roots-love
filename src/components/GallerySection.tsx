import { ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS, MenuCategoryId } from '../data/cafeData';
import { TwinLeafDivider } from './Icons';
import { Reveal } from './Reveal';

interface GallerySectionProps {
  onOpenMenuCategory: (cat: MenuCategoryId) => void;
}

export function GallerySection({ onOpenMenuCategory }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="relative bg-[#F4E9D6] py-14 sm:py-24 border-t border-[#0B3D20]/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
        <Reveal variant="soft">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 text-center md:text-left">
            <div>
              <p className="text-[12.5px] sm:text-[13px] font-medium tracking-[0.08em] text-[#4D6A54]">
                Gallery · Our Bestsellers
              </p>
              <h2 className="mt-2 font-serif text-[30px] sm:text-[46px] font-semibold leading-[1.1] text-[#0B3D20]">
                Burgers, pizza, Maggi, shakes, wraps &amp; momos.
              </h2>
            </div>
            <div className="max-w-[340px] mx-auto md:mx-0">
              <TwinLeafDivider className="mb-3 max-w-[200px] mx-auto md:mx-0" />
              <p className="text-[14px] sm:text-[14.5px] leading-[1.65] text-[#4C4238]">
                Our most-loved plates and pours served fresh from the kitchen every day.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} variant="scale" delayMs={(idx % 3) * 85}>
              <article className="h-full rounded-[20px] sm:rounded-[22px] overflow-hidden bg-[#FBF6EC] border border-[#0B3D20]/12 shadow-[0_8px_22px_rgba(32,24,14,0.06)] flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8D7BC]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover select-none"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1">
                  <div className="flex items-center justify-between gap-2 text-[12px] sm:text-[12.5px] text-[#5B685C]">
                    <span>{item.location}</span>
                    <span className="font-semibold text-[#0B3D20] tabular-nums">
                      {item.highlightPrice}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-[21px] sm:text-[23px] font-semibold text-[#1E2A20] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4C4238] line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={80} className="mt-9 sm:mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenMenuCategory('fries')}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.97] text-[#FBF6EC] text-[14.5px] font-medium transition-all shadow-sm"
          >
            <span>Open Full Menu &amp; Order</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
