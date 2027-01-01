import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Home,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  ASSETS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  formatPrice,
} from '../data/cafeData';
import { BotanicalCorner, FloralSprig, TwinLeafDivider } from './Icons';

interface CategoryFooterCopy {
  tagline: string;
  parcelNote?: string;
}

const PARCEL_NOTE = 'A small parcel charge of ₹10 per item applies for takeaway orders.';

const CATEGORY_FOOTERS: Partial<Record<MenuCategoryId, CategoryFooterCopy>> = {
  fries: {
    tagline: 'Crispy Bites Loaded With Flavor.',
    parcelNote: PARCEL_NOTE,
  },
  'veg-nachos': {
    tagline: 'Crispy Bites Loaded With Flavor.',
    parcelNote: PARCEL_NOTE,
  },
  'mini-tarts': {
    tagline: 'Small Bites, Big Flavor.',
    parcelNote: PARCEL_NOTE,
  },
  'pookie-poppers': {
    tagline: 'Small Bites, Big Flavor.',
    parcelNote: PARCEL_NOTE,
  },
  maggi: {
    tagline: 'Maggi to Slurp, Momos to Bite.',
  },
  momo: {
    tagline: 'Maggi to Slurp, Momos to Bite.',
  },
  'garlic-barrel': {
    tagline: 'Fresh Fillings, Bold Flavors, Perfect Bites.',
    parcelNote: PARCEL_NOTE,
  },
  wraps: {
    tagline: 'Fresh Fillings, Bold Flavors, Perfect Bites.',
    parcelNote: PARCEL_NOTE,
  },
  'pan-pizza': {
    tagline: 'Where Every Slice and Bite Feels Amazing.',
    parcelNote: PARCEL_NOTE,
  },
  burger: {
    tagline: 'Where Every Slice and Bite Feels Amazing.',
    parcelNote: PARCEL_NOTE,
  },
  'ramyeon-bowls': {
    tagline: 'From Korean Bowls to Italian.',
    parcelNote: PARCEL_NOTE,
  },
  pasta: {
    tagline: 'From Korean Bowls to Italian.',
    parcelNote: PARCEL_NOTE,
  },
};

interface MenuSectionProps {
  open: boolean;
  activeCategory: MenuCategoryId;
  cart: Record<string, number>;
  onClose: () => void;
  onCategoryChange: (cat: MenuCategoryId) => void;
  onAddItem: (itemId: string) => void;
  onDecrementItem: (itemId: string) => void;
  onOpenOrder: () => void;
}

export function MenuSection({
  open,
  activeCategory,
  cart,
  onClose,
  onCategoryChange,
  onAddItem,
  onDecrementItem,
  onOpenOrder,
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const currentIndex = Math.max(
    0,
    MENU_CATEGORIES.findIndex((c) => c.id === activeCategory)
  );
  const currentMeta = MENU_CATEGORIES[currentIndex] ?? MENU_CATEGORIES[0];
  const prevCategory =
    MENU_CATEGORIES[(currentIndex - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length];
  const nextCategory = MENU_CATEGORIES[(currentIndex + 1) % MENU_CATEGORIES.length];

  const isDark = !searchQuery.trim() && currentMeta.theme === 'forest';

  const goToCategory = (index: number, dir: 'next' | 'prev') => {
    const target = MENU_CATEGORIES[(index + MENU_CATEGORIES.length) % MENU_CATEGORIES.length];
    setSearchQuery('');
    setSlideDir(dir);
    onCategoryChange(target.id);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (document.activeElement?.tagName === 'INPUT') return;
      if (e.key === 'ArrowRight') {
        const nextIdx = (currentIndex + 1) % MENU_CATEGORIES.length;
        setSearchQuery('');
        setSlideDir('next');
        onCategoryChange(MENU_CATEGORIES[nextIdx].id);
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (e.key === 'ArrowLeft') {
        const prevIdx = (currentIndex - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
        setSearchQuery('');
        setSlideDir('prev');
        onCategoryChange(MENU_CATEGORIES[prevIdx].id);
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, currentIndex, onCategoryChange]);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const visibleItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (trimmedQuery) {
        const hay = `${item.name} ${item.description ?? ''} ${item.servingNote ?? ''}`.toLowerCase();
        return hay.includes(trimmedQuery);
      }
      return item.category === activeCategory;
    });
  }, [activeCategory, trimmedQuery]);

  const activeFooter = !trimmedQuery ? CATEGORY_FOOTERS[currentMeta.id] : undefined;

  const groupedSections = useMemo(() => {
    if (trimmedQuery) return null;
    const hasGroups = visibleItems.some((item) => Boolean(item.group));
    if (!hasGroups) return null;
    const groups: { title: string; items: typeof visibleItems }[] = [];
    for (const item of visibleItems) {
      const title = item.group ?? 'Other';
      const existing = groups.find((g) => g.title === title);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.push({ title, items: [item] });
      }
    }
    return groups;
  }, [trimmedQuery, visibleItems]);

  const totalBagCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const totalBagPrice = useMemo(
    () => MENU_ITEMS.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0),
    [cart]
  );

  const getCategoryLabel = (id: MenuCategoryId) =>
    MENU_CATEGORIES.find((c) => c.id === id)?.shortLabel ?? '';

  if (!open) return null;

  return (
    <div
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Roots & Love — Love Menu"
      className="fixed inset-0 h-[100dvh] z-50 flex flex-col overflow-hidden bg-[#EFE3CB] animate-menu-open"
    >
      {/* Subtle botanical paper glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(255, 251, 242, 0.78) 0%, rgba(239, 227, 203, 0) 68%)',
        }}
      />

      {/* Lush Botanical Flower & Emblem Watermarks in Menu Outer Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <BotanicalCorner className="absolute -top-3 -left-3 w-40 h-40 sm:w-56 sm:h-56 text-[#0B3D20]/14" />
        <BotanicalCorner className="absolute -top-3 -right-3 w-40 h-40 sm:w-56 sm:h-56 scale-x-[-1] text-[#0B3D20]/14" />
        <BotanicalCorner className="absolute -bottom-3 -left-3 w-40 h-40 sm:w-56 sm:h-56 scale-y-[-1] text-[#0B3D20]/14" />
        <BotanicalCorner className="absolute -bottom-3 -right-3 w-40 h-40 sm:w-56 sm:h-56 scale-[-1] text-[#0B3D20]/14" />

        <FloralSprig className="hidden lg:block absolute top-[32%] left-6 w-20 h-14 -rotate-12 text-[#0B3D20]/16" />
        <FloralSprig className="hidden lg:block absolute bottom-[26%] left-10 w-16 h-11 rotate-12 text-[#C79247]/28" />
        <FloralSprig className="hidden lg:block absolute top-[34%] right-6 w-20 h-14 rotate-[190deg] text-[#0B3D20]/16" />
        <FloralSprig className="hidden lg:block absolute bottom-[24%] right-10 w-16 h-11 -rotate-12 scale-x-[-1] text-[#C79247]/28" />

        <img
          src={ASSETS.emblemMark}
          alt=""
          className="hidden sm:block absolute bottom-10 left-1/2 -translate-x-1/2 w-[260px] lg:w-[340px] h-auto opacity-[0.04] select-none"
          draggable={false}
        />
      </div>

      {/* Pinned Top Menu Header (outside scroll container so it never jitters on mobile) */}
      <header className="relative z-30 shrink-0 bg-[#FBF6EC]/96 backdrop-blur-md border-b border-[#0B3D20]/15 shadow-sm">
        <div className="max-w-[1180px] mx-auto px-3.5 sm:px-8 h-[60px] sm:h-[72px] flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              aria-label="Back to Home"
              className="group inline-flex items-center gap-1.5 sm:gap-2 pl-1.5 pr-3 sm:pr-4.5 py-1.5 rounded-full bg-[#EFE3CB] hover:bg-[#0B3D20] border border-[#0B3D20]/18 hover:border-[#0B3D20] text-[#0B3D20] hover:text-[#FBF6EC] shadow-[0_3px_12px_rgba(11,61,32,0.08)] hover:shadow-[0_6px_18px_rgba(11,61,32,0.22)] active:scale-[0.96] text-[13px] sm:text-[13.5px] font-semibold transition-all duration-200 whitespace-nowrap shrink-0 min-h-[38px] sm:min-h-[42px]"
            >
              <span className="w-6.5 h-6.5 sm:w-7 sm:h-7 rounded-full bg-[#FBF6EC] group-hover:bg-[#FBF6EC]/18 text-[#0B3D20] group-hover:text-[#FBF6EC] flex items-center justify-center transition-all duration-200 group-hover:-translate-x-0.5 shadow-2xs shrink-0">
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.2} />
              </span>
              <Home className="w-3.5 h-3.5 opacity-80 sm:hidden" strokeWidth={2} />
              <span className="hidden sm:inline tracking-[0.01em]">Back to Home</span>
            </button>
            <img
              src={ASSETS.emblemMark}
              alt="Roots & Love emblem"
              className="hidden md:block h-10 w-auto shrink-0 select-none"
              decoding="async"
              draggable={false}
            />
            <span className="font-serif text-[21px] sm:text-[26px] font-semibold text-[#0B3D20] truncate">
              Love Menu
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenOrder}
              aria-label={totalBagCount > 0 ? `Open order bag (${totalBagCount} items)` : 'Open order bag'}
              className="relative inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.97] text-[#FBF6EC] text-[13.5px] font-medium transition-all whitespace-nowrap min-h-[38px] sm:min-h-[40px]"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline tabular-nums">
                {totalBagCount > 0 ? `Bag (${totalBagCount})` : 'Order Bag'}
              </span>
              {totalBagCount > 0 && (
                <span className="sm:hidden text-[12.5px] font-semibold tabular-nums">
                  {totalBagCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#0B3D20]/25 text-[#0B3D20] hover:bg-[#0B3D20]/10 active:scale-[0.95] flex items-center justify-center transition-all shrink-0"
            >
              <X className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Independent Scrollable Single-Page Menu Book Stage */}
      <div
        ref={scrollContainerRef}
        className="relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-contain"
      >
        <div className="max-w-[1040px] mx-auto px-3.5 sm:px-8 pt-5 sm:pt-10 pb-8 sm:pb-16">
        {/* Compact Search & Horizontal Category Index */}
        <div className="max-w-[820px] mx-auto space-y-4">
          <div className="relative max-w-[460px] mx-auto">
            <Search className="w-4 h-4 text-[#5B685C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fries, pizza, burger, mocktails, coffee..."
              aria-label="Search Love Menu"
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/20 text-[14px] text-[#1E2A20] placeholder:text-[#7E7367] shadow-xs focus:outline-none focus:border-[#0B3D20] focus:ring-2 focus:ring-[#0B3D20]/10 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-[#0B3D20]/10 text-[#4D6A54] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Swipeable single-row category index */}
          <div className="-mx-3.5 px-3.5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div className="flex sm:flex-wrap items-center justify-start sm:justify-center gap-1.5 w-max sm:w-full">
              {MENU_CATEGORIES.map((cat, idx) => {
                const active = !trimmedQuery && cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => goToCategory(idx, idx >= currentIndex ? 'next' : 'prev')}
                    className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all active:scale-[0.96] whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm'
                        : 'text-[#314034] hover:bg-[#0B3D20]/10'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Printed Single-Page Menu Sheet with Alternating Cream & Forest Green Themes */}
        <div className="relative mt-6 sm:mt-8 flex items-center justify-center">
          {/* Desktop Floating Left Arrow (Previous Category) */}
          {!trimmedQuery && (
            <button
              type="button"
              onClick={() => goToCategory(currentIndex - 1, 'prev')}
              aria-label={`Previous category: ${prevCategory.label}`}
              title={`Previous: ${prevCategory.label}`}
              className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#FBF6EC] hover:bg-[#0B3D20] text-[#0B3D20] hover:text-[#FBF6EC] border border-[#0B3D20]/20 shadow-[0_10px_28px_rgba(11,61,32,0.16)] transition-all duration-200 hover:-translate-x-0.5 active:scale-95 mr-5 shrink-0"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={2} />
            </button>
          )}

          {/* Single Printed Sheet (NO GRID) */}
          <div
            className={`w-full max-w-[780px] rounded-[28px] sm:rounded-[34px] border shadow-[0_24px_60px_rgba(18,32,16,0.2)] p-2.5 sm:p-3.5 relative transition-colors duration-300 ${
              isDark
                ? 'bg-[#0B3D20] border-[#F4E9D6]/20 text-[#F4E9D6]'
                : 'bg-[#FBF6EC] border-[#0B3D20]/18 text-[#0B3D20]'
            }`}
          >
            {/* Inner Double Hairline Frame */}
            <div
              key={trimmedQuery ? `search-${trimmedQuery}` : currentMeta.id}
              className={`relative overflow-hidden rounded-[22px] sm:rounded-[26px] border px-5 py-7 sm:px-12 sm:py-11 ${
                isDark ? 'border-[#F4E9D6]/22' : 'border-[#0B3D20]/15'
              } ${
                trimmedQuery
                  ? 'animate-fade-in'
                  : slideDir === 'next'
                    ? 'animate-menu-page-next'
                    : 'animate-menu-page-prev'
              }`}
            >
              {/* Delicate 4-Corner Botanical Flower & Vine Flourishes */}
              <BotanicalCorner
                className={`pointer-events-none absolute top-1.5 left-1.5 w-11 h-11 sm:w-14 sm:h-14 ${
                  isDark ? 'text-[#E8C587]/45' : 'text-[#0B3D20]/30'
                }`}
              />
              <BotanicalCorner
                className={`pointer-events-none absolute top-1.5 right-1.5 w-11 h-11 sm:w-14 sm:h-14 scale-x-[-1] ${
                  isDark ? 'text-[#E8C587]/45' : 'text-[#0B3D20]/30'
                }`}
              />
              <BotanicalCorner
                className={`pointer-events-none absolute bottom-1.5 left-1.5 w-11 h-11 sm:w-14 sm:h-14 scale-y-[-1] ${
                  isDark ? 'text-[#E8C587]/45' : 'text-[#0B3D20]/30'
                }`}
              />
              <BotanicalCorner
                className={`pointer-events-none absolute bottom-1.5 right-1.5 w-11 h-11 sm:w-14 sm:h-14 scale-[-1] ${
                  isDark ? 'text-[#E8C587]/45' : 'text-[#0B3D20]/30'
                }`}
              />

              {/* Centered Watermark Emblem & Soft Side Florals inside every printed sheet */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <img
                  src={isDark ? ASSETS.emblemCream : ASSETS.emblemMark}
                  alt=""
                  className={`w-[240px] sm:w-[340px] h-auto select-none ${
                    isDark ? 'opacity-[0.055]' : 'opacity-[0.042]'
                  }`}
                  decoding="async"
                  draggable={false}
                />
              </div>
              <FloralSprig
                className={`pointer-events-none absolute top-[46%] -left-2 w-12 h-8 rotate-[28deg] ${
                  isDark ? 'text-[#E8C587]/18' : 'text-[#0B3D20]/10'
                }`}
              />
              <FloralSprig
                className={`pointer-events-none absolute top-[54%] -right-2 w-12 h-8 -rotate-[28deg] scale-x-[-1] ${
                  isDark ? 'text-[#E8C587]/18' : 'text-[#0B3D20]/10'
                }`}
              />

              {/* Top Printed Sheet Meta */}
              {!trimmedQuery ? (
                <div className="relative z-10 text-center">
                  <div
                    className={`flex items-center justify-between text-[11.5px] sm:text-[12px] tracking-[0.18em] uppercase font-medium mb-4 ${
                      isDark ? 'text-[#E8C587]' : 'text-[#4D6A54]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <button
                        type="button"
                        onClick={() => goToCategory(currentIndex - 1, 'prev')}
                        aria-label={`Previous category: ${prevCategory.label}`}
                        className={`md:hidden w-7 h-7 rounded-full border flex items-center justify-center transition-colors ${
                          isDark
                            ? 'border-[#F4E9D6]/30 text-[#F4E9D6] hover:bg-[#F4E9D6]/15'
                            : 'border-[#0B3D20]/20 text-[#0B3D20] hover:bg-[#0B3D20]/10'
                        }`}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span>
                        Page {String(currentIndex + 1).padStart(2, '0')} /{' '}
                        {String(MENU_CATEGORIES.length).padStart(2, '0')}
                      </span>
                    </span>
                    <span className="hidden sm:inline opacity-85">Roots &amp; Love Café</span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <span>{visibleItems.length} Items</span>
                      <button
                        type="button"
                        onClick={() => goToCategory(currentIndex + 1, 'next')}
                        aria-label={`Next category: ${nextCategory.label}`}
                        className={`md:hidden w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                          isDark
                            ? 'bg-[#F4E9D6] text-[#0B3D20] hover:bg-white'
                            : 'bg-[#0B3D20] text-[#FBF6EC] hover:bg-[#11512C]'
                        }`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </span>
                  </div>

                  {/* Category Heading with Signature Underline & Floral Accents */}
                  <div className="inline-flex items-center justify-center gap-2.5 sm:gap-4">
                    <FloralSprig
                      className={`w-7 h-5 sm:w-9 sm:h-6 scale-x-[-1] shrink-0 ${
                        isDark ? 'text-[#E8C587]/80' : 'text-[#0B3D20]/65'
                      }`}
                    />
                    <h2
                      className={`font-serif text-[34px] sm:text-[50px] font-bold tracking-[0.025em] leading-[1.06] inline-block border-b-[3px] pb-1.5 ${
                        isDark
                          ? 'text-[#F4E9D6] border-[#F4E9D6]'
                          : 'text-[#0B3D20] border-[#0B3D20]'
                      }`}
                    >
                      {currentMeta.label.toUpperCase()}
                    </h2>
                    <FloralSprig
                      className={`w-7 h-5 sm:w-9 sm:h-6 shrink-0 ${
                        isDark ? 'text-[#E8C587]/80' : 'text-[#0B3D20]/65'
                      }`}
                    />
                  </div>

                  {/* Playful Coffee Buddy Illustration on the Beverages Header */}
                  {currentMeta.id === 'beverages' && (
                    <div className="mt-4 flex justify-center">
                      <img
                        src={ASSETS.coffeeBuddy}
                        alt="Smiling Roots & Love coffee cup illustration"
                        className="w-[74px] sm:w-[92px] h-auto select-none animate-float-gentle"
                        decoding="async"
                        draggable={false}
                      />
                    </div>
                  )}

                  {currentMeta.portionNote && (
                    <p
                      className={`mt-2.5 text-[13px] sm:text-[14px] font-semibold italic tracking-[0.04em] ${
                        isDark ? 'text-[#E8C587]' : 'text-[#4D6A54]'
                      }`}
                    >
                      {currentMeta.portionNote}
                    </p>
                  )}

                  {!isDark && (
                    <div className="mt-3.5 flex justify-center">
                      <TwinLeafDivider className="w-full max-w-[210px]" />
                    </div>
                  )}

                  <p
                    className={`mt-3 text-[14px] sm:text-[15px] leading-[1.65] max-w-[52ch] mx-auto ${
                      isDark ? 'text-[#F4E9D6]/80' : 'text-[#4C4238]'
                    }`}
                  >
                    {currentMeta.subtitle}
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-[12px] tracking-[0.16em] uppercase text-[#4D6A54] font-medium">
                    Search Results
                  </p>
                  <h2 className="mt-1 font-serif text-[30px] sm:text-[38px] font-bold text-[#0B3D20] leading-tight">
                    &ldquo;{searchQuery.trim()}&rdquo;
                  </h2>
                  <p className="mt-1.5 text-[13.5px] text-[#5B5044] tabular-nums">
                    {visibleItems.length} matching {visibleItems.length === 1 ? 'item' : 'items'}
                  </p>
                </div>
              )}

              {/* Subtle Divider */}
              <div
                className={`mt-7 sm:mt-9 h-px w-full bg-gradient-to-r from-transparent to-transparent ${
                  isDark ? 'via-[#F4E9D6]/30' : 'via-[#0B3D20]/25'
                }`}
              />

              {/* Single-Column Editorial Menu List (or Grouped Sub-Sections on Beverages Page) */}
              {visibleItems.length === 0 ? (
                <div className="py-14 text-center">
                  <p
                    className={`font-serif text-[24px] ${
                      isDark ? 'text-[#F4E9D6]' : 'text-[#0B3D20]'
                    }`}
                  >
                    No matching items found.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                    }}
                    className={`mt-4 px-5 py-2.5 rounded-full text-[14px] font-medium transition-colors ${
                      isDark
                        ? 'bg-[#F4E9D6] text-[#0B3D20] hover:bg-white'
                        : 'bg-[#0B3D20] text-[#FBF6EC] hover:bg-[#11512C]'
                    }`}
                  >
                    Show All Items
                  </button>
                </div>
              ) : groupedSections ? (
                <div className="relative mt-6 space-y-10">
                  {groupedSections.map((group, gIdx) => (
                    <section key={group.title} className="relative z-10">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="inline-flex items-center gap-2.5 mb-3">
                            <h3
                              className={`font-serif text-[24px] sm:text-[28px] font-bold tracking-[0.03em] uppercase border-b-[2.5px] pb-1 ${
                                isDark
                                  ? 'text-[#F4E9D6] border-[#E8C587]'
                                  : 'text-[#0B3D20] border-[#0B3D20]'
                              }`}
                            >
                              {group.title}
                            </h3>
                            <FloralSprig
                              className={`w-7 h-5 shrink-0 ${
                                isDark ? 'text-[#E8C587]/80' : 'text-[#0B3D20]/65'
                              }`}
                            />
                          </div>
                          <ul
                            className={`divide-y divide-dashed ${
                              isDark ? 'divide-[#F4E9D6]/20' : 'divide-[#0B3D20]/16'
                            }`}
                          >
                            {group.items.map((item) => {
                              const qty = cart[item.id] ?? 0;
                              return (
                                <li
                                  key={item.id}
                                  className="py-3.5 sm:py-4 flex items-center justify-between gap-4 group"
                                >
                                  <span
                                    className={`font-serif text-[19px] sm:text-[22px] font-semibold leading-snug transition-colors ${
                                      isDark
                                        ? 'text-[#F4E9D6] group-hover:text-white'
                                        : 'text-[#0B3D20] group-hover:text-[#11512C]'
                                    }`}
                                  >
                                    {item.name}
                                  </span>

                                  <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                                    <span
                                      className={`font-serif text-[20px] sm:text-[22px] font-bold tabular-nums ${
                                        isDark ? 'text-[#E8C587]' : 'text-[#0B3D20]'
                                      }`}
                                    >
                                      {formatPrice(item.price)}
                                    </span>

                                    {qty === 0 ? (
                                      <button
                                        type="button"
                                        onClick={() => onAddItem(item.id)}
                                        className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[12.5px] font-semibold transition-all active:scale-[0.95] whitespace-nowrap min-h-[34px] ${
                                          isDark
                                            ? 'bg-[#F4E9D6]/14 hover:bg-[#F4E9D6] text-[#F4E9D6] hover:text-[#0B3D20] border border-[#F4E9D6]/30'
                                            : 'bg-[#EFE3CB] hover:bg-[#0B3D20] text-[#0B3D20] hover:text-[#FBF6EC]'
                                        }`}
                                      >
                                        <Plus className="w-3.5 h-3.5" />
                                        <span>Add</span>
                                      </button>
                                    ) : (
                                      <div
                                        className={`inline-flex items-center gap-2 rounded-full px-1.5 py-1 ${
                                          isDark
                                            ? 'bg-[#F4E9D6] text-[#0B3D20]'
                                            : 'bg-[#0B3D20] text-[#FBF6EC]'
                                        }`}
                                      >
                                        <button
                                          type="button"
                                          onClick={() => onDecrementItem(item.id)}
                                          aria-label={`Remove one ${item.name}`}
                                          className={`w-6 h-6 rounded-full active:scale-[0.9] flex items-center justify-center transition-all ${
                                            isDark ? 'hover:bg-[#0B3D20]/10' : 'hover:bg-white/15'
                                          }`}
                                        >
                                          <Minus className="w-3 h-3" />
                                        </button>
                                        <span className="min-w-[16px] text-center text-[13px] font-semibold tabular-nums">
                                          {qty}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() => onAddItem(item.id)}
                                          aria-label={`Add one more ${item.name}`}
                                          className={`w-6 h-6 rounded-full active:scale-[0.9] flex items-center justify-center transition-all ${
                                            isDark ? 'hover:bg-[#0B3D20]/10' : 'hover:bg-white/15'
                                          }`}
                                        >
                                          <Plus className="w-3 h-3" />
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Playful Mocktail Host illustration tucked beside Mocktails section on larger screens */}
                        {currentMeta.id === 'beverages' && gIdx === 1 && (
                          <div className="hidden md:flex items-end -mr-12 shrink-0 self-end pt-6">
                            <img
                              src={ASSETS.mocktailHost}
                              alt="Hand-drawn café host raising a mocktail glass"
                              className="w-[126px] h-auto select-none opacity-95"
                              decoding="async"
                              draggable={false}
                            />
                          </div>
                        )}
                      </div>
                    </section>
                  ))}

                  {/* Show Mocktail Host gracefully on mobile right edge at the bottom of the Beverages list */}
                  {currentMeta.id === 'beverages' && (
                    <div className="md:hidden flex items-center justify-between gap-4 pt-2 -mr-5">
                      <p className="font-serif italic text-[18px] text-[#4D6A54]">
                        Sip slow &amp; stay awhile.
                      </p>
                      <img
                        src={ASSETS.mocktailHost}
                        alt="Hand-drawn café host raising a mocktail glass"
                        className="w-[84px] h-auto select-none opacity-95 shrink-0"
                        decoding="async"
                        draggable={false}
                      />
                    </div>
                  )}
                </div>
              ) : (
                <ul
                  className={`mt-2 divide-y divide-dashed ${
                    isDark ? 'divide-[#F4E9D6]/22' : 'divide-[#0B3D20]/18'
                  }`}
                >
                  {visibleItems.map((item) => {
                    const qty = cart[item.id] ?? 0;

                    return (
                      <li
                        key={item.id}
                        className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 group"
                      >
                        {/* Left: Item Name & Description */}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-4 sm:block">
                            <h3
                              className={`font-serif text-[21px] sm:text-[24px] font-bold tracking-[0.01em] leading-[1.2] transition-colors ${
                                isDark
                                  ? 'text-[#F4E9D6] group-hover:text-white'
                                  : 'text-[#0B3D20] group-hover:text-[#11512C]'
                              }`}
                            >
                              {item.name}
                            </h3>
                            {/* Mobile-only right-aligned price next to name */}
                            <span
                              className={`sm:hidden font-serif text-[21px] font-bold tabular-nums shrink-0 ${
                                isDark ? 'text-[#E8C587]' : 'text-[#0B3D20]'
                              }`}
                            >
                              {formatPrice(item.price)}
                            </span>
                          </div>

                          {item.description && (
                            <p
                              className={`mt-1.5 text-[13.5px] sm:text-[14.5px] leading-[1.6] max-w-[52ch] ${
                                isDark ? 'text-[#F4E9D6]/82' : 'text-[#4C4238]'
                              }`}
                            >
                              {item.description}
                            </p>
                          )}

                          {(item.servingNote || trimmedQuery) && (
                            <p
                              className={`mt-1.5 text-[11.5px] tracking-[0.04em] ${
                                isDark ? 'text-[#E8C587]/85' : 'text-[#5B685C]'
                              }`}
                            >
                              {[
                                trimmedQuery ? (item.group ?? getCategoryLabel(item.category)) : null,
                                item.servingNote ?? null,
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </p>
                          )}
                        </div>

                        {/* Right: Desktop Price + Add / Quantity Control */}
                        <div className="flex items-center justify-end sm:justify-between sm:flex-col sm:items-end gap-2.5 shrink-0">
                          <span
                            className={`hidden sm:block font-serif text-[25px] font-bold leading-none tabular-nums ${
                              isDark ? 'text-[#F4E9D6]' : 'text-[#0B3D20]'
                            }`}
                          >
                            {formatPrice(item.price)}
                          </span>

                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => onAddItem(item.id)}
                              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all active:scale-[0.95] whitespace-nowrap min-h-[36px] ${
                                isDark
                                  ? 'bg-[#F4E9D6]/14 hover:bg-[#F4E9D6] text-[#F4E9D6] hover:text-[#0B3D20] border border-[#F4E9D6]/30'
                                  : 'bg-[#EFE3CB] hover:bg-[#0B3D20] text-[#0B3D20] hover:text-[#FBF6EC]'
                              }`}
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add</span>
                            </button>
                          ) : (
                            <div
                              className={`inline-flex items-center gap-2 rounded-full px-1.5 py-1 ${
                                isDark
                                  ? 'bg-[#F4E9D6] text-[#0B3D20]'
                                  : 'bg-[#0B3D20] text-[#FBF6EC]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => onDecrementItem(item.id)}
                                aria-label={`Remove one ${item.name}`}
                                className={`w-7 h-7 rounded-full active:scale-[0.9] flex items-center justify-center transition-all ${
                                  isDark ? 'hover:bg-[#0B3D20]/10' : 'hover:bg-white/15'
                                }`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="min-w-[18px] text-center text-[13.5px] font-semibold tabular-nums">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => onAddItem(item.id)}
                                aria-label={`Add one more ${item.name}`}
                                className={`w-7 h-7 rounded-full active:scale-[0.9] flex items-center justify-center transition-all ${
                                  isDark ? 'hover:bg-[#0B3D20]/10' : 'hover:bg-white/15'
                                }`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Printed ADD ONS block on every menu page except Beverages */}
              {!trimmedQuery && currentMeta.id !== 'beverages' && (
                <div
                  className={`relative z-10 mt-8 sm:mt-10 rounded-[20px] border px-5 py-5 sm:px-8 sm:py-6 text-center ${
                    isDark
                      ? 'bg-[#072B16]/50 border-[#F4E9D6]/20'
                      : 'bg-[#EFE3CB]/55 border-[#0B3D20]/16'
                  }`}
                >
                  <div className="inline-flex items-center justify-center gap-2.5 sm:gap-3.5">
                    <FloralSprig
                      className={`w-6 h-4 sm:w-7 sm:h-5 scale-x-[-1] shrink-0 ${
                        isDark ? 'text-[#E8C587]/70' : 'text-[#0B3D20]/55'
                      }`}
                    />
                    <h3
                      className={`font-serif text-[23px] sm:text-[27px] font-bold tracking-[0.06em] uppercase border-b-[2.5px] pb-0.5 ${
                        isDark
                          ? 'text-[#F4E9D6] border-[#E8C587]'
                          : 'text-[#0B3D20] border-[#0B3D20]'
                      }`}
                    >
                      ADD ONS
                    </h3>
                    <FloralSprig
                      className={`w-6 h-4 sm:w-7 sm:h-5 shrink-0 ${
                        isDark ? 'text-[#E8C587]/70' : 'text-[#0B3D20]/55'
                      }`}
                    />
                  </div>

                  <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-2.5 sm:gap-x-7 sm:gap-y-2.5">
                    {[
                      { label: 'VEGGIES', price: '30/-' },
                      { label: 'JAIN', price: '30/-' },
                      { label: 'CHEESE', price: '50/-' },
                    ].map((addon) => (
                      <div
                        key={addon.label}
                        className={`font-serif text-[17px] sm:text-[19px] font-bold tracking-[0.04em] uppercase tabular-nums ${
                          isDark ? 'text-[#F4E9D6]' : 'text-[#0B3D20]'
                        }`}
                      >
                        <span>{addon.label} : </span>
                        <span className={isDark ? 'text-[#E8C587]' : 'text-[#0B3D20]'}>
                          {addon.price} EACH
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Category-Specific Printed Tagline & Takeaway Parcel Charge Note */}
              {activeFooter && (
                <div className="relative z-10 mt-6 sm:mt-8 text-center px-2">
                  <p
                    className={`font-serif text-[20px] sm:text-[26px] font-bold tracking-[0.04em] uppercase leading-snug ${
                      isDark ? 'text-[#F4E9D6]' : 'text-[#0B3D20]'
                    }`}
                  >
                    {activeFooter.tagline}
                  </p>
                  {activeFooter.parcelNote && (
                    <p
                      className={`mt-1.5 text-[13px] sm:text-[14px] leading-relaxed ${
                        isDark ? 'text-[#E8C587]/90' : 'text-[#3E5845]'
                      }`}
                    >
                      {activeFooter.parcelNote}
                    </p>
                  )}
                </div>
              )}

              {/* Bottom Page Flip Navigation */}
              {!trimmedQuery && (
                <div
                  className={`mt-8 pt-6 border-t flex items-center justify-between gap-2.5 sm:gap-3 ${
                    isDark ? 'border-[#F4E9D6]/18' : 'border-[#0B3D20]/15'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => goToCategory(currentIndex - 1, 'prev')}
                    className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2.5 rounded-full border active:scale-[0.97] text-[13px] sm:text-[13.5px] font-medium transition-all min-w-0 max-w-[46%] sm:max-w-none ${
                      isDark
                        ? 'border-[#F4E9D6]/30 text-[#F4E9D6] hover:bg-[#F4E9D6]/12'
                        : 'border-[#0B3D20]/20 text-[#0B3D20] hover:bg-[#0B3D20]/8'
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4 shrink-0" />
                    <span className="truncate">{prevCategory.shortLabel}</span>
                  </button>

                  <span
                    className={`hidden sm:inline text-[12px] tracking-[0.14em] uppercase tabular-nums shrink-0 ${
                      isDark ? 'text-[#E8C587]' : 'text-[#645A4F]'
                    }`}
                  >
                    {currentIndex + 1} / {MENU_CATEGORIES.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => goToCategory(currentIndex + 1, 'next')}
                    className={`inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2.5 rounded-full active:scale-[0.97] text-[13px] sm:text-[13.5px] font-medium transition-all shadow-sm min-w-0 max-w-[52%] sm:max-w-none ${
                      isDark
                        ? 'bg-[#F4E9D6] hover:bg-white text-[#0B3D20]'
                        : 'bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC]'
                    }`}
                  >
                    <span className="truncate">
                      <span className="hidden sm:inline">Next: </span>
                      {nextCategory.shortLabel}
                    </span>
                    <ChevronRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Desktop Floating Right Arrow (Next Category) */}
          {!trimmedQuery && (
            <button
              type="button"
              onClick={() => goToCategory(currentIndex + 1, 'next')}
              aria-label={`Next category: ${nextCategory.label}`}
              title={`Next: ${nextCategory.label}`}
              className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] shadow-[0_12px_30px_rgba(11,61,32,0.3)] transition-all duration-200 hover:translate-x-0.5 active:scale-95 ml-5 shrink-0"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={2.2} />
            </button>
          )}
        </div>
        </div>
      </div>

      {/* Docked Mobile Bottom Order Bag Bar (flex sibling outside scroll container — never floats or jumps) */}
      {totalBagCount > 0 && (
        <div className="sm:hidden relative z-30 shrink-0 px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#FBF6EC]/98 backdrop-blur-md border-t border-[#0B3D20]/15 shadow-[0_-10px_28px_rgba(11,61,32,0.12)]">
          <button
            type="button"
            onClick={onOpenOrder}
            className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#0B3D20] active:bg-[#11512C] active:scale-[0.98] text-[#FBF6EC] shadow-[0_8px_22px_rgba(11,61,32,0.28)] transition-all"
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <span className="w-7 h-7 rounded-full bg-[#E8C587] text-[#072B16] text-[12.5px] font-bold flex items-center justify-center tabular-nums shrink-0">
                {totalBagCount}
              </span>
              <span className="flex flex-col items-start leading-tight text-left min-w-0">
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#E8C587] font-semibold">
                  {totalBagCount === 1 ? '1 Item Added' : `${totalBagCount} Items Added`}
                </span>
                <span className="font-serif text-[17px] font-semibold text-[#FBF6EC] tabular-nums">
                  {formatPrice(totalBagPrice)}
                </span>
              </span>
            </span>

            <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#FBF6EC] bg-[#F4E9D6]/14 border border-[#F4E9D6]/25 px-3.5 py-1.5 rounded-full whitespace-nowrap shrink-0">
              <span>Order Bag</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2.2} />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
