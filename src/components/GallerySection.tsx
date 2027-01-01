import { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, MenuCategoryId } from '../data/cafeData';
import { TwinLeafDivider } from './Icons';
import { Reveal } from './Reveal';

interface GallerySectionProps {
  onOpenMenuCategory: (cat: MenuCategoryId) => void;
}

export function GallerySection({ onOpenMenuCategory }: GallerySectionProps) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const stepLightbox = (delta: number) => {
    if (!selected) return;
    const idx = GALLERY_ITEMS.findIndex((i) => i.id === selected.id);
    const next = GALLERY_ITEMS[(idx + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length];
    setSelected(next);
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#F4E9D6] py-16 sm:py-28 border-t border-[#0B3D20]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[13px] font-medium tracking-[0.08em] text-[#4D6A54]">
                Gallery · Our Bestsellers
              </p>
              <h2 className="mt-2 font-serif text-[34px] sm:text-[48px] font-semibold leading-[1.08] text-[#0B3D20]">
                Burgers, pizza, Maggi, shakes, wraps &amp; momos.
              </h2>
            </div>
            <div className="max-w-[340px]">
              <TwinLeafDivider className="mb-3 max-w-[200px]" />
              <p className="text-[14.5px] leading-[1.65] text-[#4C4238]">
                Our most-loved plates and pours straight from the kitchen. Click any photo to view or
                open it in the menu.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={(idx % 3) * 70}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group w-full h-full text-left rounded-[22px] overflow-hidden bg-[#FBF6EC] border border-[#0B3D20]/12 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] hover:shadow-[0_16px_36px_rgba(32,24,14,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D20]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8D7BC]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A130C]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-4">
                    <span className="w-9 h-9 rounded-full bg-[#FBF6EC]/90 text-[#0B3D20] flex items-center justify-center shadow-sm">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-[12.5px] text-[#5B685C]">
                    <span>{item.location}</span>
                    <span className="font-semibold text-[#0B3D20] tabular-nums">
                      {item.highlightPrice}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-[23px] font-semibold text-[#1E2A20] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4C4238] line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={80} className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenMenuCategory('burgers-pizza')}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.97] text-[#FBF6EC] text-[14.5px] font-medium transition-all shadow-sm"
          >
            <span>Open Full Menu &amp; Order</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#141A14]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-[960px] w-full bg-[#FBF6EC] rounded-[26px] overflow-hidden shadow-2xl border border-white/20 animate-modal-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FBF6EC]/92 hover:bg-[#0B3D20] text-[#0B3D20] hover:text-[#FBF6EC] flex items-center justify-center shadow-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-[#1F1A14]">
              <img
                src={selected.image}
                alt={selected.imageAlt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FBF6EC]/90 hover:bg-[#0B3D20] text-[#0B3D20] hover:text-[#FBF6EC] flex items-center justify-center shadow transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FBF6EC]/90 hover:bg-[#0B3D20] text-[#0B3D20] hover:text-[#FBF6EC] flex items-center justify-center shadow transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[12.5px] text-[#5B685C]">
                  {selected.location} · {selected.highlightPrice}
                </p>
                <h3 className="mt-0.5 font-serif text-[28px] font-semibold text-[#0B3D20]">
                  {selected.title}
                </h3>
                <p className="mt-1 text-[14.5px] text-[#3F352B] max-w-[54ch]">
                  {selected.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const cat = selected.menuCategory;
                  setSelected(null);
                  onOpenMenuCategory(cat);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <span>Order in Menu</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
