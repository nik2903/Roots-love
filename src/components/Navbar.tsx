import { useState, useEffect, useRef } from 'react';
import {
  Home,
  Sprout,
  UtensilsCrossed,
  Image as ImageIcon,
  Mail,
  Star,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Instagram,
  MapPin,
  ShoppingBag,
  X,
} from 'lucide-react';
import { ASSETS, CAFE_INFO, MENU_CATEGORIES, MenuCategoryId } from '../data/cafeData';
import { WhatsAppIcon } from './Icons';

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  menuOverlayOpen: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenMenu: () => void;
  onSelectMenuCategory: (cat: MenuCategoryId) => void;
  onOpenOrder: () => void;
}

export function Navbar({
  activeSection,
  cartCount,
  menuOverlayOpen,
  onNavigate,
  onOpenMenu,
  onSelectMenuCategory,
  onOpenOrder,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navLinkClass = (id: string) =>
    activeSection === id
      ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm'
      : 'text-[#1E2B20] hover:bg-[#0B3D20]/10 hover:text-[#0B3D20]';

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none">
      {/* Subtle top scroll progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#0B3D20]/10 pointer-events-none z-50"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#0B3D20] to-[#C79247] origin-left transition-transform duration-100"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Main Floating Pill Navbar */}
      <div
        className={`pointer-events-auto max-w-[1390px] mx-auto rounded-full navbar-parchment border border-[#0B3D20]/15 transition-shadow duration-200 ${
          scrolled
            ? 'shadow-[0_12px_34px_rgba(20,30,18,0.22)]'
            : 'shadow-[0_10px_28px_rgba(38,24,10,0.14)]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-3 pl-3 pr-2.5 sm:px-6 lg:px-7 h-[56px] sm:h-[68px]">
          {/* Left Zone: Arched Emblem + Wordmark */}
          <button
            type="button"
            onClick={() => {
              onNavigate('home');
              setMobileOpen(false);
            }}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D20] rounded-full pr-1"
            aria-label="Roots & Love Café Home"
          >
            <img
              src={ASSETS.emblemMark}
              alt="Roots & Love arched emblem"
              className="h-[40px] sm:h-[50px] w-auto shrink-0 select-none"
              loading="eager"
              decoding="async"
              draggable={false}
            />
            <div className="flex flex-col items-start leading-none">
              <span className="font-serif font-semibold tracking-[0.05em] text-[17px] sm:text-[21px] text-[#0B3D20] whitespace-nowrap">
                ROOTS &amp; LOVE
              </span>
              <span className="text-[9.5px] sm:hidden tracking-[0.18em] uppercase text-[#4D6A54] mt-0.5">
                Café · Mumbai
              </span>
            </div>
          </button>

          {/* Divider */}
          <span className="hidden xl:block h-7 w-px bg-[#0B3D20]/20 shrink-0" aria-hidden="true" />

          {/* Center Zone: Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary navigation">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('home')}`}
            >
              <Home className="w-4 h-4" strokeWidth={1.8} />
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('story')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('story')}`}
            >
              <Sprout className="w-4 h-4" strokeWidth={1.8} />
              <span>Our Story</span>
            </button>

            {/* Menu Dropdown Trigger — clicking Menu opens Menu directly */}
            <div className="relative flex items-center" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenMenu();
                }}
                className={`inline-flex items-center gap-1.5 pl-3.5 pr-1.5 py-2 rounded-l-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  menuOverlayOpen ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm' : navLinkClass('menu')
                }`}
              >
                <UtensilsCrossed className="w-4 h-4" strokeWidth={1.8} />
                <span>Menu</span>
              </button>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label="Toggle menu categories"
                className={`inline-flex items-center justify-center pl-1 pr-2.5 py-2 rounded-r-full text-[14px] transition-colors shrink-0 ${
                  menuOverlayOpen ? 'bg-[#0B3D20] text-[#FBF6EC]' : navLinkClass('menu')
                }`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${menuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {menuOpen && (
                <div className="absolute left-0 top-full mt-2.5 w-64 rounded-2xl bg-[#FBF6EC] border border-[#0B3D20]/15 shadow-[0_18px_40px_rgba(20,30,18,0.18)] p-2 z-50 animate-dropdown">
                  {MENU_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onSelectMenuCategory(cat.id);
                        setMenuOpen(false);
                      }}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl text-[14px] font-medium text-[#1E2B20] hover:bg-[#0B3D20] hover:text-[#FBF6EC] transition-colors"
                    >
                      {cat.label}
                    </button>
                  ))}
                  <div className="my-1.5 h-px bg-[#0B3D20]/10" />
                  <button
                    type="button"
                    onClick={() => {
                      onOpenMenu();
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-2 rounded-xl text-[13px] font-semibold text-[#0B3D20] hover:bg-[#0B3D20]/10 transition-colors"
                  >
                    Open Full Menu
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('gallery')}`}
            >
              <ImageIcon className="w-4 h-4" strokeWidth={1.8} />
              <span>Gallery</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('reviews')}`}
            >
              <Star className="w-4 h-4" strokeWidth={1.8} />
              <span>Reviews</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('contact')}`}
            >
              <Mail className="w-4 h-4" strokeWidth={1.8} />
              <span>Contact</span>
            </button>
          </nav>

          {/* Divider */}
          <span className="hidden xl:block h-7 w-px bg-[#0B3D20]/20 shrink-0" aria-hidden="true" />

          {/* Right Zone: Desktop Primary CTA (No Book a Table) */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Roots & Love Café on Instagram"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0B3D20]/25 text-[#0B3D20] hover:bg-[#0B3D20]/10 transition-colors"
            >
              <Instagram className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </a>
            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.98] text-[#FBF6EC] text-[14px] font-medium transition-all shadow-sm whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              <span>{cartCount > 0 ? `Order (${cartCount})` : 'Order Now'}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </button>
          </div>

          {/* Mobile Compact Menu Toggle Only (Three Bars) */}
          <div className="flex xl:hidden items-center shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 active:scale-95 ${
                mobileOpen
                  ? 'bg-[#0B3D20] border-[#0B3D20] text-[#FBF6EC] shadow-sm'
                  : 'border-[#0B3D20]/20 text-[#0B3D20] hover:bg-[#0B3D20]/10 bg-[#FBF6EC]/85 shadow-xs'
              }`}
            >
              {mobileOpen ? (
                <X className="w-[19px] h-[19px]" strokeWidth={2.2} />
              ) : (
                <span className="flex flex-col items-end justify-center gap-[4.5px] w-[18px]" aria-hidden="true">
                  <span className="block h-[2px] w-full rounded-full bg-current" />
                  <span className="block h-[2px] w-[14px] rounded-full bg-current" />
                  <span className="block h-[2px] w-full rounded-full bg-current" />
                </span>
              )}
              {!mobileOpen && cartCount > 0 && (
                <span
                  aria-label={`${cartCount} items in order bag`}
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0B3D20] text-[#FBF6EC] border-2 border-[#FBF6EC] text-[9.5px] font-bold flex items-center justify-center tabular-nums shadow-xs"
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Backdrop when Mobile Menu is Open */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
          className="pointer-events-auto xl:hidden fixed inset-0 bg-[#072B16]/30 backdrop-blur-[2px] -z-10 animate-fade-in"
        />
      )}

      {/* Refined Premium Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="pointer-events-auto xl:hidden max-w-[520px] mx-auto mt-2.5 rounded-[28px] bg-[#FBF6EC] border border-[#0B3D20]/15 shadow-[0_24px_54px_rgba(7,30,16,0.28)] overflow-hidden animate-dropdown">
          <nav className="p-3 flex flex-col gap-1" aria-label="Mobile navigation">
            {[
              { id: 'home', label: 'Home', Icon: Home },
              { id: 'story', label: 'Our Story', Icon: Sprout },
              { id: 'menu', label: 'Café Menu', Icon: UtensilsCrossed },
              { id: 'gallery', label: 'Bestsellers Gallery', Icon: ImageIcon },
              { id: 'reviews', label: 'Guest Reviews', Icon: Star },
              { id: 'contact', label: 'Contact & Location', Icon: Mail },
            ].map(({ id, label, Icon }) => {
              const isActive = id === 'menu' ? menuOverlayOpen : activeSection === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    if (id === 'menu') {
                      onOpenMenu();
                    } else {
                      onNavigate(id);
                    }
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-between gap-3 px-4 h-[50px] rounded-2xl text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm'
                      : 'text-[#1E2B20] hover:bg-[#0B3D20]/8 active:bg-[#0B3D20]/12'
                  }`}
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isActive ? 'bg-[#FBF6EC]/15 text-[#FBF6EC]' : 'bg-[#EFE3CB] text-[#0B3D20]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.8} />
                    </span>
                    <span>{label}</span>
                  </span>
                  <ChevronRight
                    className={`w-4 h-4 ${isActive ? 'text-[#FBF6EC]/80' : 'text-[#0B3D20]/40'}`}
                  />
                </button>
              );
            })}

            {/* Order Bag Row inside Mobile Menu */}
            <button
              type="button"
              onClick={() => {
                onOpenOrder();
                setMobileOpen(false);
              }}
              className="flex items-center justify-between gap-3 px-4 h-[50px] rounded-2xl text-[15px] font-medium text-[#1E2B20] hover:bg-[#0B3D20]/8 active:bg-[#0B3D20]/12 transition-colors border-t border-[#0B3D20]/8 mt-1 pt-1"
            >
              <span className="flex items-center gap-3.5">
                <span className="w-8 h-8 rounded-full bg-[#EFE3CB] text-[#0B3D20] flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
                </span>
                <span>Your Order Bag</span>
              </span>
              <span className="inline-flex items-center gap-2">
                {cartCount > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0B3D20] text-[#FBF6EC] text-[12px] font-semibold tabular-nums">
                    {cartCount}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-[#0B3D20]/40" />
              </span>
            </button>
          </nav>

          {/* Primary Mobile CTA */}
          <div className="px-3 pb-3">
            <button
              type="button"
              onClick={() => {
                onOpenOrder();
                setMobileOpen(false);
              }}
              className="w-full inline-flex items-center justify-center gap-2.5 h-[48px] rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.98] text-[#FBF6EC] text-[14.5px] font-medium shadow-sm transition-all"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              <span>
                {cartCount > 0 ? `Order on WhatsApp (${cartCount})` : 'Order on WhatsApp'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Subtle Location & Instagram Footer Strip */}
          <div className="px-4 py-3.5 bg-[#F4E9D6] border-t border-[#0B3D20]/12 flex items-center justify-between gap-3">
            <a
              href={CAFE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#3F352B] hover:text-[#0B3D20] min-w-0"
            >
              <MapPin className="w-3.5 h-3.5 text-[#0B3D20] shrink-0" />
              <span className="truncate">Dahisar East, Mumbai</span>
            </a>
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/20 text-[12.5px] font-medium text-[#0B3D20] hover:bg-white transition-colors shrink-0"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
