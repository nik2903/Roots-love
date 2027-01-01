import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  ASSETS,
  CAFE_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  buildWhatsAppUrl,
  formatPrice,
} from '../data/cafeData';
import { BotanicalCorner, TwinLeafDivider, WhatsAppIcon } from './Icons';

interface OrderDrawerProps {
  open: boolean;
  cart: Record<string, number>;
  onClose: () => void;
  onAddItem: (id: string) => void;
  onDecrementItem: (id: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

export function OrderDrawer({
  open,
  cart,
  onClose,
  onAddItem,
  onDecrementItem,
  onClearCart,
  onBrowseMenu,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');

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

  const items = useMemo(
    () =>
      MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
        ...item,
        qty: cart[item.id],
      })),
    [cart]
  );

  const totalQty = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const getCategoryLabel = (categoryId: string) =>
    MENU_CATEGORIES.find((c) => c.id === categoryId)?.shortLabel ?? '';

  const handleRemoveItem = (id: string, qty: number) => {
    for (let i = 0; i < qty; i++) onDecrementItem(id);
  };

  const orderSummaryText = useMemo(() => {
    if (items.length === 0) {
      return `Hi ${CAFE_INFO.name}! I would love to place an order.`;
    }
    const lines = [
      `Hi ${CAFE_INFO.name}! I'd like to place an order:`,
      '',
      ...items.map((item) => `• ${item.qty}x ${item.name} — ${formatPrice(item.price * item.qty)}`),
      '',
      `Total: ${formatPrice(total)}`,
    ];
    if (customerName.trim()) lines.push(`Name: ${customerName.trim()}`);
    return lines.join('\n');
  }, [items, total, customerName]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 h-[100dvh] z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag & WhatsApp Checkout"
    >
      {/* Dimmed Backdrop */}
      <div
        className="absolute inset-0 bg-[#072B16]/55 backdrop-blur-[3px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Elevated Editorial Drawer Panel */}
      <aside className="relative z-10 w-full max-w-[460px] h-full bg-[#FBF6EC] shadow-[0_0_60px_rgba(7,30,16,0.38)] flex flex-col overflow-hidden animate-drawer-slide">
        {/* Deep Forest Green Header */}
        <div className="relative px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-5 bg-[#0B3D20] text-[#FBF6EC] overflow-hidden shrink-0">
          <BotanicalCorner className="pointer-events-none absolute -top-1 -left-1 w-14 h-14 text-[#E8C587]/28" />
          <img
            src={ASSETS.emblemCream}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 right-10 w-32 h-auto opacity-[0.08] select-none"
            decoding="async"
            draggable={false}
          />

          <div className="relative z-10 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3.5 min-w-0 flex-1">
              <div className="w-11 h-11 rounded-full bg-[#F4E9D6]/14 border border-[#E8C587]/40 text-[#E8C587] flex items-center justify-center shrink-0 shadow-xs mt-0.5">
                <ShoppingBag className="w-5 h-5" strokeWidth={1.9} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-serif text-[24px] sm:text-[28px] font-semibold leading-tight text-[#FBF6EC]">
                    Your Order Bag
                  </h2>
                  {totalQty > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E8C587] text-[#072B16] text-[11px] font-bold tabular-nums shrink-0">
                      {totalQty} {totalQty === 1 ? 'item' : 'items'}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[12px] sm:text-[13px] leading-snug text-[#E8C587]/95 font-medium">
                  Direct WhatsApp Order · Pay at Counter or UPI
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close order bag"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F4E9D6]/12 hover:bg-[#F4E9D6] border border-[#F4E9D6]/25 text-[#FBF6EC] hover:text-[#0B3D20] flex items-center justify-center transition-all active:scale-95 shrink-0"
            >
              <X className="w-4 h-4 sm:w-[18px] sm:h-[18px]" strokeWidth={2.1} />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-5 sm:px-7 sm:py-6 space-y-5">
          {items.length === 0 ? (
            <div className="relative rounded-[26px] bg-[#F4E9D6]/75 border border-[#0B3D20]/12 px-6 py-12 text-center overflow-hidden">
              <BotanicalCorner className="pointer-events-none absolute top-1.5 left-1.5 w-10 h-10 text-[#0B3D20]/20" />
              <BotanicalCorner className="pointer-events-none absolute top-1.5 right-1.5 w-10 h-10 scale-x-[-1] text-[#0B3D20]/20" />

              <div className="w-20 h-20 mx-auto rounded-full bg-[#FBF6EC] border border-[#0B3D20]/15 shadow-xs flex items-center justify-center p-3">
                <img
                  src={ASSETS.emblemMark}
                  alt="Roots & Love Café emblem"
                  className="w-full h-auto select-none"
                  decoding="async"
                  draggable={false}
                />
              </div>

              <h3 className="mt-5 font-serif text-[27px] font-semibold text-[#0B3D20] leading-tight">
                Your bag is waiting
              </h3>
              <div className="mt-3 max-w-[160px] mx-auto">
                <TwinLeafDivider />
              </div>
              <p className="mt-3.5 text-[14px] leading-[1.65] text-[#4C4238] max-w-[30ch] mx-auto">
                Explore crispy fries, loaded nachos, pan pizza, momos, burgers, mocktails &amp;
                thick cold coffee.
              </p>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseMenu();
                }}
                className="mt-6 inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.97] text-[#FBF6EC] text-[14px] font-semibold shadow-sm transition-all"
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              {/* Receipt-Styled Item Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <p className="text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#4D6A54]">
                    Selected Items ({totalQty})
                  </p>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#7A5442] hover:text-[#4A2516] transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear all</span>
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-[#0B3D20]/10 p-3.5 sm:p-4 shadow-[0_4px_14px_rgba(32,24,14,0.04)] transition-colors hover:border-[#0B3D20]/22"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#4D6A54]">
                          {item.group ?? getCategoryLabel(item.category)}
                        </p>
                        <h3 className="mt-0.5 font-serif text-[18px] sm:text-[19px] font-semibold text-[#0B3D20] leading-snug">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[12.5px] text-[#6A5F52] tabular-nums">
                          {formatPrice(item.price)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id, item.qty)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="w-7 h-7 rounded-full text-[#8A7E70] hover:text-[#7A3528] hover:bg-[#EFE3CB]/60 flex items-center justify-center transition-colors shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-dashed border-[#0B3D20]/12 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-1.5 bg-[#EFE3CB] rounded-full p-1">
                        <button
                          type="button"
                          onClick={() => onDecrementItem(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="w-7 h-7 rounded-full bg-[#FBF6EC] text-[#0B3D20] hover:bg-[#0B3D20] hover:text-[#FBF6EC] active:scale-90 flex items-center justify-center transition-all shadow-2xs"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="min-w-[24px] text-center text-[13.5px] font-bold tabular-nums text-[#0B3D20]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddItem(item.id)}
                          aria-label={`Add one more ${item.name}`}
                          className="w-7 h-7 rounded-full bg-[#FBF6EC] text-[#0B3D20] hover:bg-[#0B3D20] hover:text-[#FBF6EC] active:scale-90 flex items-center justify-center transition-all shadow-2xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-serif text-[20px] font-bold text-[#0B3D20] tabular-nums">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBrowseMenu();
                  }}
                  className="w-full py-2.5 rounded-2xl border border-dashed border-[#0B3D20]/25 hover:border-[#0B3D20]/50 hover:bg-[#F4E9D6]/60 text-[13px] font-semibold text-[#0B3D20] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add more items from menu</span>
                </button>
              </div>

              {/* Simple Guest Name */}
              <div className="rounded-2xl bg-[#F4E9D6]/75 border border-[#0B3D20]/12 p-4">
                <label
                  htmlFor="order-name"
                  className="block text-[12px] font-semibold tracking-[0.08em] uppercase text-[#4D6A54] mb-1.5"
                >
                  Your Name (optional)
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rohan"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B3D20]/16 text-[14px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20] focus:ring-2 focus:ring-[#0B3D20]/10 transition-all"
                />
              </div>
            </>
          )}

          {/* Subtle Location Reminder */}
          <div className="flex items-center justify-center gap-1.5 text-[12px] text-[#645A4F] pt-1 text-center">
            <MapPin className="w-3.5 h-3.5 text-[#0B3D20] shrink-0" />
            <span>Dahisar East, Mumbai · Open Daily 3:00 PM – 12:00 AM</span>
          </div>
        </div>

        {/* Sticky Botanical Receipt Footer */}
        <div className="px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-5 border-t border-[#0B3D20]/15 bg-[#F4E9D6] shadow-[0_-10px_28px_rgba(32,24,14,0.08)] space-y-3 shrink-0">
          {items.length > 0 && (
            <div className="flex items-baseline justify-between text-[#0B3D20]">
              <span className="font-semibold text-[15px]">Estimated Total</span>
              <span className="font-serif text-[26px] sm:text-[28px] font-bold tabular-nums leading-none">
                {formatPrice(total)}
              </span>
            </div>
          )}

          <a
            href={buildWhatsAppUrl(orderSummaryText)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] active:scale-[0.98] text-[#FBF6EC] text-[14.5px] sm:text-[15px] font-semibold transition-all shadow-[0_8px_22px_rgba(11,61,32,0.28)]"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>{items.length > 0 ? 'Send Order on WhatsApp' : 'Message Us on WhatsApp'}</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
