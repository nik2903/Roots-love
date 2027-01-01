import { useState, useEffect, useRef } from 'react';
import {
  Home,
  Sprout,
  UtensilsCrossed,
  Image as ImageIcon,
  Mail,
  Calendar,
  ChevronDown,
  ArrowRight,
  Menu as MenuIcon,
  X,
} from 'lucide-react';
import { ASSETS, MENU_CATEGORIES, MenuCategoryId } from '../data/cafeData';
import { WhatsAppIcon } from './Icons';

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  menuOverlayOpen: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenMenu: () => void;
  onSelectMenuCategory: (cat: MenuCategoryId) => void;
  onOpenOrder: () => void;
  onOpenBooking: () => void;
}

export function Navbar({
  activeSection,
  cartCount,
  menuOverlayOpen,
  onNavigate,
  onOpenMenu,
  onSelectMenuCategory,
  onOpenOrder,
  onOpenBooking,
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

  const navLinkClass = (id: string) =>
    activeSection === id
      ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm'
      : 'text-[#1E2B20] hover:bg-[#0B3D20]/10 hover:text-[#0B3D20]';

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-2.5 sm:px-5 pt-2.5 sm:pt-4 pointer-events-none">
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

      <div
        className={`pointer-events-auto max-w-[1390px] mx-auto rounded-full navbar-parchment border border-[#0B3D20]/15 transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_12px_34px_rgba(20,30,18,0.22)]' : 'shadow-[0_10px_28px_rgba(38,24,10,0.14)]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-6 lg:px-7 h-[58px] sm:h-[70px]">
          {/* Left Zone: Arched Emblem + Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D20] rounded-full pr-1"
            aria-label="Roots & Love Café Home"
          >
            <img
              src={ASSETS.emblemMark}
              alt="Roots & Love arched emblem"
              className="h-[46px] sm:h-[52px] w-auto shrink-0 select-none"
              draggable={false}
            />
            <span className="font-serif font-semibold tracking-[0.05em] text-[18px] sm:text-[21px] text-[#0B3D20] whitespace-nowrap shrink-0">
              ROOTS &amp; LOVE
            </span>
          </button>

          {/* Divider */}
          <span className="hidden xl:block h-7 w-px bg-[#0B3D20]/20 shrink-0" aria-hidden="true" />

          {/* Center Zone: Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1.5" aria-label="Primary navigation">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('home')}`}
            >
              <Home className="w-4 h-4" strokeWidth={1.8} />
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('story')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('story')}`}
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
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${menuOpen ? 'rotate-180' : ''}`} />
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
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('gallery')}`}
            >
              <ImageIcon className="w-4 h-4" strokeWidth={1.8} />
              <span>Gallery</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 ${navLinkClass('contact')}`}
            >
              <Mail className="w-4 h-4" strokeWidth={1.8} />
              <span>Contact</span>
            </button>
          </nav>

          {/* Divider */}
          <span className="hidden xl:block h-7 w-px bg-[#0B3D20]/20 shrink-0" aria-hidden="true" />

          {/* Right Zone: Primary CTAs */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[14px] font-medium transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-[18px] h-[18px]" />
              <span>{cartCount > 0 ? `Order (${cartCount})` : 'Order Now'}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-transparent hover:bg-[#0B3D20]/8 text-[#1E2B20] border border-[#0B3D20]/35 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4" strokeWidth={1.8} />
              <span>Book a Table</span>
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenOrder}
              className="sm:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0B3D20] text-[#FBF6EC] text-[13px] font-medium whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{cartCount > 0 ? `(${cartCount})` : 'Order'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#0B3D20]/25 text-[#0B3D20] hover:bg-[#0B3D20]/10 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileOpen && (
        <div className="pointer-events-auto xl:hidden max-w-[1390px] mx-auto mt-2 rounded-3xl bg-[#FBF6EC]/98 backdrop-blur-md border border-[#0B3D20]/15 shadow-[0_18px_42px_rgba(20,30,18,0.22)] p-4 animate-dropdown">
          <div className="flex flex-col gap-1">
            {[
              { id: 'home', label: 'Home', Icon: Home },
              { id: 'story', label: 'Our Story', Icon: Sprout },
              { id: 'menu', label: 'Menu', Icon: UtensilsCrossed },
              { id: 'gallery', label: 'Gallery', Icon: ImageIcon },
              { id: 'contact', label: 'Contact', Icon: Mail },
            ].map(({ id, label, Icon }) => (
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
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors ${
                  id === 'menu' && menuOverlayOpen
                    ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm'
                    : navLinkClass(id)
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.8} />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-[#0B3D20]/12 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onOpenOrder();
                setMobileOpen(false);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#0B3D20] text-[#FBF6EC] text-[14px] font-medium"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Order Now</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onOpenBooking();
                setMobileOpen(false);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[#0B3D20]/35 text-[#0B3D20] text-[14px] font-medium"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Table</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
