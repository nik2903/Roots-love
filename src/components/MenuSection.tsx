import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import {
  ASSETS,
  DietaryTag,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  formatPrice,
} from '../data/cafeData';
import { TwinLeafDivider } from './Icons';

interface MenuSectionProps {
  open: boolean;
  activeCategory: MenuCategoryId;
  dietaryFilter: 'all' | DietaryTag;
  cart: Record<string, number>;
  onClose: () => void;
  onCategoryChange: (cat: MenuCategoryId) => void;
  onDietaryChange: (tag: 'all' | DietaryTag) => void;
  onAddItem: (itemId: string) => void;
  onDecrementItem: (itemId: string) => void;
  onOpenOrder: () => void;
}

const DIETARY_FILTERS: { id: 'all' | DietaryTag; label: string }[] = [
  { id: 'all', label: 'All Plates' },
  { id: 'chef-pick', label: "Chef's Picks" },
  { id: 'veg', label: 'Vegetarian' },
  { id: 'vegan', label: 'Vegan' },
];

export function MenuSection({
  open,
  activeCategory,
  dietaryFilter,
  cart,
  onClose,
  onCategoryChange,
  onDietaryChange,
  onAddItem,
  onDecrementItem,
  onOpenOrder,
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const currentMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0];
  const trimmedQuery = searchQuery.trim().toLowerCase();

  const visibleItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (trimmedQuery) {
        const hay = `${item.name} ${item.description} ${item.servingNote ?? ''}`.toLowerCase();
        if (!hay.includes(trimmedQuery)) return false;
      } else if (item.category !== activeCategory) {
        return false;
      }
      if (dietaryFilter === 'all') return true;
      return item.tags.includes(dietaryFilter);
    });
  }, [activeCategory, dietaryFilter, trimmedQuery]);

  const totalBagCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const totalBagPrice = useMemo(
    () =>
      MENU_ITEMS.reduce((sum, item) => sum + item.price * (cart[item.id] ?? 0), 0),
    [cart]
  );

  if (!open) return null;

  return (
    <div
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Roots & Love Café Menu"
      className="fixed inset-0 z-50 bg-[#F4E9D6] overflow-y-auto animate-menu-open"
    >
      {/* Sticky Top Menu Header */}
      <div className="sticky top-0 z-20 bg-[#FBF6EC]/96 backdrop-blur-md border-b border-[#0B3D20]/15 shadow-sm">
        <div className="max-w-[1280px] mx-auto px-3.5 sm:px-8 h-[64px] sm:h-[72px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full border border-[#0B3D20]/25 text-[#0B3D20] hover:bg-[#0B3D20]/8 active:scale-[0.97] text-[13.5px] font-medium transition-all whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to Home</span>
            </button>
            <img
              src={ASSETS.emblemMark}
              alt="Roots & Love emblem"
              className="hidden md:block h-10 w-auto shrink-0 select-none"
              draggable={false}
            />
            <span className="font-serif text-[22px] sm:text-[26px] font-semibold text-[#0B3D20] truncate">
              Café Menu
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-2.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.97] text-[#FBF6EC] text-[13.5px] font-medium transition-all whitespace-nowrap min-h-[40px]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="tabular-nums">
                {totalBagCount > 0 ? `Bag (${totalBagCount})` : 'Order Bag'}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full border border-[#0B3D20]/25 text-[#0B3D20] hover:bg-[#0B3D20]/10 active:scale-[0.95] flex items-center justify-center transition-all shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Menu Content */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-14 pb-28 sm:pb-16">
        <div className="max-w-[680px] mx-auto text-center">
          <p className="text-[12.5px] sm:text-[13px] font-medium tracking-[0.08em] text-[#4D6A54]">
            The Café Menu · Freshly Prepared
          </p>
          <h2 className="mt-1.5 font-serif text-[34px] sm:text-[48px] font-semibold leading-[1.08] text-[#0B3D20]">
            Crafted to savor, made to share.
          </h2>
          <div className="mt-3 flex justify-center">
            <TwinLeafDivider className="w-full max-w-[240px]" />
          </div>
        </div>

        {/* Search Input */}
        <div className="mt-7 max-w-[540px] mx-auto">
          <div className="relative">
            <Search className="w-4 h-4 text-[#5B685C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search burgers, pizza, Maggi, shakes, momos, coffee..."
              aria-label="Search café menu"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/20 text-[14.5px] text-[#1E2A20] placeholder:text-[#7E7367] shadow-xs focus:outline-none focus:border-[#0B3D20] focus:ring-2 focus:ring-[#0B3D20]/10 transition-all"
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
        </div>

        {/* Mobile-friendly horizontal swipeable Category Tabs */}
        <div className="mt-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
          <div className="flex sm:flex-wrap items-center justify-start sm:justify-center gap-2 w-max sm:w-full snap-x">
            {MENU_CATEGORIES.map((cat) => {
              const active = !trimmedQuery && cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    onCategoryChange(cat.id);
                  }}
                  className={`snap-start px-5 py-2.5 rounded-full text-[13.5px] sm:text-[14px] font-medium transition-all active:scale-[0.96] whitespace-nowrap shrink-0 min-h-[42px] ${
                    active
                      ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm'
                      : 'bg-[#FBF6EC] text-[#2A332A] hover:bg-[#0B3D20]/10 border border-[#0B3D20]/15'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Category Banner (hidden while searching across all categories) */}
        {!trimmedQuery ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center bg-[#FBF6EC] rounded-[24px] sm:rounded-[28px] border border-[#0B3D20]/12 overflow-hidden shadow-[0_14px_38px_rgba(32,24,14,0.08)]">
            <div className="lg:col-span-5 h-[210px] sm:h-[280px] lg:h-[300px] bg-[#E8D7BC]">
              <img
                src={currentMeta.image}
                alt={currentMeta.imageAlt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:col-span-7 p-5 sm:p-9 flex flex-col justify-between gap-5">
              <div>
                <h3 className="font-serif text-[30px] sm:text-[38px] font-semibold text-[#0B3D20] leading-[1.12]">
                  {currentMeta.label}
                </h3>
                <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#3F352B] max-w-[54ch]">
                  {currentMeta.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#0B3D20]/12">
                <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Dietary filter">
                  {DIETARY_FILTERS.map((filter) => {
                    const selected = dietaryFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => onDietaryChange(filter.id)}
                        className={`px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                          selected
                            ? 'bg-[#0B3D20]/12 text-[#0B3D20]'
                            : 'text-[#5A4E42] hover:text-[#0B3D20] hover:bg-[#0B3D20]/6'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#0B3D20]/12">
            <p className="text-[14px] text-[#3F352B] tabular-nums">
              Showing <span className="font-semibold text-[#0B3D20]">{visibleItems.length}</span>{' '}
              matching {visibleItems.length === 1 ? 'item' : 'items'} for &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {DIETARY_FILTERS.map((filter) => {
                const selected = dietaryFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => onDietaryChange(filter.id)}
                    className={`px-3 py-1.5 rounded-lg text-[12.5px] font-medium transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-[#0B3D20]/12 text-[#0B3D20]'
                        : 'text-[#5A4E42] hover:text-[#0B3D20]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Menu Items Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-9 rounded-2xl bg-[#FBF6EC] border border-[#0B3D20]/12 p-10 text-center">
            <p className="font-serif text-[24px] text-[#0B3D20]">
              No matching plates found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onDietaryChange('all');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-[#0B3D20] text-[#FBF6EC] text-[14px] font-medium hover:bg-[#11512C] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {visibleItems.map((item) => {
              const qty = cart[item.id] ?? 0;
              const metaParts = [
                item.servingNote,
                item.tags.includes('chef-pick') ? "Chef's Pick" : null,
                item.tags.includes('vegan') ? 'Vegan' : item.tags.includes('veg') ? 'Vegetarian' : null,
              ].filter(Boolean);

              return (
                <article
                  key={item.id}
                  className="bg-[#FBF6EC] rounded-2xl border border-[#0B3D20]/12 p-5 sm:p-6 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(32,24,14,0.09)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-serif text-[22px] sm:text-[23px] font-semibold leading-[1.2] text-[#1E2A20]">
                        {item.name}
                      </h4>
                      <span className="font-serif text-[21px] font-semibold text-[#0B3D20] tabular-nums shrink-0">
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    <p className="mt-2 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#4C4238]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#0B3D20]/10 flex items-center justify-between gap-3">
                    <p className="text-[12.5px] text-[#645A4F] truncate">
                      {metaParts.join(' · ')}
                    </p>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddItem(item.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EFE3CB] hover:bg-[#0B3D20] active:scale-[0.95] text-[#0B3D20] hover:text-[#FBF6EC] text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 min-h-[38px]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 bg-[#0B3D20] text-[#FBF6EC] rounded-full px-1.5 py-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onDecrementItem(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="w-7 h-7 rounded-full hover:bg-white/15 active:scale-[0.9] flex items-center justify-center transition-all"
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
                          className="w-7 h-7 rounded-full hover:bg-white/15 active:scale-[0.9] flex items-center justify-center transition-all"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Sticky Bottom Bag Summary Bar inside Menu on Mobile */}
      {totalBagCount > 0 && (
        <div className="sm:hidden fixed bottom-0 inset-x-0 z-30 p-3 bg-gradient-to-t from-[#F4E9D6] via-[#F4E9D6]/95 to-transparent pointer-events-none">
          <button
            type="button"
            onClick={onOpenOrder}
            className="pointer-events-auto w-full flex items-center justify-between px-5 py-3.5 rounded-full bg-[#0B3D20] text-[#FBF6EC] shadow-[0_12px_28px_rgba(11,61,32,0.42)] active:scale-[0.98] transition-transform"
          >
            <span className="inline-flex items-center gap-2 text-[14px] font-medium tabular-nums">
              <ShoppingBag className="w-4 h-4" />
              {totalBagCount} {totalBagCount === 1 ? 'item' : 'items'} added
            </span>
            <span className="font-serif text-[19px] font-semibold tabular-nums">
              {formatPrice(totalBagPrice)} · View Bag →
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
