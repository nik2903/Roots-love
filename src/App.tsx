import { useState, useEffect, useMemo, useRef } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  COMBO_OFFERS,
  ComboOffer,
  CustomerReview,
  DietaryTag,
  INITIAL_REVIEWS,
  MENU_ITEMS,
  MenuCategoryId,
  Reservation,
} from './data/cafeData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { CombosBanner } from './components/CombosBanner';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { MenuSection } from './components/MenuSection';
import { ContactFooter } from './components/ContactFooter';
import { OrderDrawer } from './components/OrderDrawer';
import { BookingModal } from './components/BookingModal';

const CART_STORAGE_KEY = 'roots-and-love-cart-v1';
const BOOKINGS_STORAGE_KEY = 'roots-and-love-bookings-v1';
const REVIEWS_STORAGE_KEY = 'roots-and-love-reviews-v1';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('burgers-pizza');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | DietaryTag>('all');
  const [orderOpen, setOrderOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    try {
      const saved = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Reservation[]) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    try {
      const saved = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CustomerReview[]) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota issues
    }
  }, [reservations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota issues
    }
  }, [reviews]);

  useEffect(() => {
    const sections = ['home', 'story', 'gallery', 'reviews', 'contact'];
    const handleScroll = () => {
      const probe = window.scrollY + 240;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= probe) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'menu') {
      setMenuOpen(true);
      return;
    }
    setMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  };

  const handleOpenMenu = () => {
    setMenuOpen(true);
  };

  const handleSelectMenuCategory = (cat: MenuCategoryId) => {
    setActiveCategory(cat);
    setDietaryFilter('all');
    setMenuOpen(true);
  };

  const handleAddItem = (itemId: string) => {
    setCart((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] ?? 0) + 1,
    }));
    const item = MENU_ITEMS.find((i) => i.id === itemId);
    if (item && !orderOpen) {
      showToast(`Added ${item.name}`);
    }
  };

  const handleAddCombo = (combo: ComboOffer) => {
    setCart((prev) => {
      const next = { ...prev };
      for (const id of combo.itemIds) {
        next[id] = (next[id] ?? 0) + 1;
      }
      return next;
    });
    showToast(`Added combo: ${combo.title}`);
  };

  const handleDecrementItem = (itemId: string) => {
    setCart((prev) => {
      const next = { ...prev };
      const current = next[itemId] ?? 0;
      if (current <= 1) {
        delete next[itemId];
      } else {
        next[itemId] = current - 1;
      }
      return next;
    });
  };

  const handleConfirmReservation = (reservation: Reservation) => {
    setReservations((prev) => [reservation, ...prev]);
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddReview = (review: CustomerReview) => {
    setReviews((prev) => [review, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#FBF6EC] text-[#1E2A20]">
      <Navbar
        activeSection={activeSection}
        cartCount={cartCount}
        menuOverlayOpen={menuOpen}
        onNavigate={scrollToSection}
        onOpenMenu={handleOpenMenu}
        onSelectMenuCategory={handleSelectMenuCategory}
        onOpenOrder={() => setOrderOpen(true)}
        onOpenBooking={() => setBookingOpen(true)}
      />

      <main>
        <Hero
          cartCount={cartCount}
          onExploreMenu={handleOpenMenu}
          onOrderWhatsApp={() => setOrderOpen(true)}
          onScrollDown={() => scrollToSection('story')}
        />

        <StorySection onBookTable={() => setBookingOpen(true)} />

        <CombosBanner combos={COMBO_OFFERS} onAddCombo={handleAddCombo} />

        <GallerySection onOpenMenuCategory={handleSelectMenuCategory} />

        <ReviewsSection reviews={reviews} onAddReview={handleAddReview} />

        <ContactFooter
          reservations={reservations}
          onOpenBooking={() => setBookingOpen(true)}
          onCancelReservation={handleCancelReservation}
          onNavigate={scrollToSection}
        />
      </main>

      <MenuSection
        open={menuOpen}
        activeCategory={activeCategory}
        dietaryFilter={dietaryFilter}
        cart={cart}
        onClose={() => setMenuOpen(false)}
        onCategoryChange={setActiveCategory}
        onDietaryChange={setDietaryFilter}
        onAddItem={handleAddItem}
        onDecrementItem={handleDecrementItem}
        onOpenOrder={() => setOrderOpen(true)}
      />

      <OrderDrawer
        open={orderOpen}
        cart={cart}
        onClose={() => setOrderOpen(false)}
        onAddItem={handleAddItem}
        onDecrementItem={handleDecrementItem}
        onClearCart={() => setCart({})}
        onBrowseMenu={handleOpenMenu}
      />

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        onConfirmReservation={handleConfirmReservation}
      />

      {/* Smooth Toast Feedback when items or combos are added */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-6 left-1/2 z-[70] animate-toast-up max-w-[92vw]"
        >
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setOrderOpen(true);
            }}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#0B3D20] text-[#FBF6EC] border border-[#F4E9D6]/20 shadow-[0_14px_34px_rgba(7,30,16,0.4)] text-[13.5px] font-medium whitespace-nowrap max-w-full"
          >
            <ShoppingBag className="w-4 h-4 text-[#E8C587] shrink-0" />
            <span className="truncate">{toast}</span>
            <span className="text-[#E8C587] font-semibold shrink-0">View Bag</span>
          </button>
        </div>
      )}
    </div>
  );
}
