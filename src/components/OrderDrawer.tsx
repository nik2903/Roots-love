import { useState, useMemo } from 'react';
import { Check, Copy, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  CAFE_INFO,
  MENU_ITEMS,
  buildWhatsAppUrl,
  formatPrice,
} from '../data/cafeData';
import { WhatsAppIcon } from './Icons';

interface OrderDrawerProps {
  open: boolean;
  cart: Record<string, number>;
  onClose: () => void;
  onAddItem: (id: string) => void;
  onDecrementItem: (id: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

type OrderMode = 'Dine-In' | 'Takeaway' | 'Local Delivery';

export function OrderDrawer({
  open,
  cart,
  onClose,
  onAddItem,
  onDecrementItem,
  onClearCart,
  onBrowseMenu,
}: OrderDrawerProps) {
  const [orderMode, setOrderMode] = useState<OrderMode>('Takeaway');
  const [customerName, setCustomerName] = useState('');
  const [tableOrAddress, setTableOrAddress] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const items = useMemo(
    () =>
      MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
        ...item,
        qty: cart[item.id],
      })),
    [cart]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const deliveryFee = orderMode === 'Local Delivery' && items.length > 0 && subtotal < 600 ? 60 : 0;
  const total = subtotal + deliveryFee;

  const orderSummaryText = useMemo(() => {
    if (items.length === 0) {
      return `Hi ${CAFE_INFO.name}! I would love to place an order.`;
    }
    const lines = [
      `Hi ${CAFE_INFO.name}! I'd like to place a ${orderMode} order:`,
      '',
      ...items.map((item) => `• ${item.qty}x ${item.name} — ${formatPrice(item.price * item.qty)}`),
      '',
      `Subtotal: ${formatPrice(subtotal)}`,
    ];
    if (deliveryFee > 0) lines.push(`Delivery: ${formatPrice(deliveryFee)}`);
    lines.push(`Total: ${formatPrice(total)}`);
    if (customerName.trim()) lines.push(`Name: ${customerName.trim()}`);
    if (tableOrAddress.trim()) {
      lines.push(`${orderMode === 'Dine-In' ? 'Table' : 'Address'}: ${tableOrAddress.trim()}`);
    }
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    return lines.join('\n');
  }, [items, orderMode, subtotal, deliveryFee, total, customerName, tableOrAddress, note]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag & WhatsApp Checkout"
    >
      <div
        className="absolute inset-0 bg-[#141A14]/55 backdrop-blur-xs animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-[440px] h-full bg-[#FBF6EC] shadow-2xl border-l border-[#0B3D20]/15 flex flex-col animate-drawer-slide">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#0B3D20]/12 flex items-center justify-between gap-4 bg-[#F4E9D6]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0B3D20] text-[#FBF6EC] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-[25px] font-semibold text-[#0B3D20] leading-none">
                Your Order
              </h2>
              <p className="text-[12.5px] text-[#5B5044] mt-1">
                Direct WhatsApp ordering · Pay at counter or UPI
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="w-9 h-9 rounded-full border border-[#0B3D20]/20 text-[#0B3D20] hover:bg-[#0B3D20]/10 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {/* Fulfillment Mode Toggle */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EFE3CB] rounded-full">
            {(['Dine-In', 'Takeaway', 'Local Delivery'] as OrderMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setOrderMode(mode)}
                className={`py-2 px-2 rounded-full text-[12.5px] font-medium transition-colors whitespace-nowrap ${
                  orderMode === mode
                    ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm'
                    : 'text-[#2A332A] hover:text-[#0B3D20]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {items.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#EFE3CB] text-[#0B3D20] flex items-center justify-center">
                <ShoppingBag className="w-7 h-7" strokeWidth={1.6} />
              </div>
              <h3 className="mt-4 font-serif text-[26px] font-semibold text-[#0B3D20]">
                Your bag is empty
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#554A3E] max-w-[28ch] mx-auto">
                Explore our coffees, blooming teas, and fresh bakes — or message us directly on
                WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseMenu();
                }}
                className="mt-6 px-6 py-3 rounded-full bg-[#0B3D20] text-[#FBF6EC] text-[14px] font-medium hover:bg-[#11512C] transition-colors"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              <div className="divide-y divide-[#0B3D20]/10">
                {items.map((item) => (
                  <div key={item.id} className="py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-serif text-[19px] font-semibold text-[#1E2A20] truncate">
                        {item.name}
                      </h3>
                      <p className="text-[13px] text-[#5E5347] tabular-nums">
                        {formatPrice(item.price)} each
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="inline-flex items-center gap-1.5 bg-[#EFE3CB] rounded-full p-1">
                        <button
                          type="button"
                          onClick={() => onDecrementItem(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="w-7 h-7 rounded-full bg-[#FBF6EC] text-[#0B3D20] hover:bg-[#0B3D20] hover:text-[#FBF6EC] flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="min-w-[20px] text-center text-[13.5px] font-semibold tabular-nums text-[#0B3D20]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAddItem(item.id)}
                          aria-label={`Add one ${item.name}`}
                          className="w-7 h-7 rounded-full bg-[#FBF6EC] text-[#0B3D20] hover:bg-[#0B3D20] hover:text-[#FBF6EC] flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="min-w-[54px] text-right font-serif text-[18px] font-semibold text-[#0B3D20] tabular-nums">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="inline-flex items-center gap-1.5 text-[12.5px] text-[#7A5442] hover:text-[#4A2516] transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear bag</span>
                </button>
              </div>

              {/* Optional Guest Details */}
              <div className="space-y-3 pt-4 border-t border-[#0B3D20]/12">
                <div>
                  <label htmlFor="order-name" className="block text-[12.5px] font-medium text-[#3F352B] mb-1">
                    Your Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ananya"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B3D20]/18 text-[14px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                  />
                </div>

                {orderMode !== 'Takeaway' && (
                  <div>
                    <label htmlFor="order-loc" className="block text-[12.5px] font-medium text-[#3F352B] mb-1">
                      {orderMode === 'Dine-In' ? 'Table Number (optional)' : 'Delivery Address'}
                    </label>
                    <input
                      id="order-loc"
                      type="text"
                      value={tableOrAddress}
                      onChange={(e) => setTableOrAddress(e.target.value)}
                      placeholder={orderMode === 'Dine-In' ? 'e.g. Window Table 4' : 'Street, apartment, landmark'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B3D20]/18 text-[14px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-note" className="block text-[12.5px] font-medium text-[#3F352B] mb-1">
                    Kitchen Note (optional)
                  </label>
                  <textarea
                    id="order-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Oat milk preference, less sugar, extra napkins..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#0B3D20]/18 text-[14px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20] resize-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-5 border-t border-[#0B3D20]/12 bg-[#F4E9D6] space-y-3">
          {items.length > 0 && (
            <div className="space-y-1.5 text-[14px] text-[#3F352B]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {orderMode === 'Local Delivery' && (
                <div className="flex justify-between text-[13px] text-[#5B5044]">
                  <span>Delivery {subtotal >= 600 ? '(Free over ₹600)' : ''}</span>
                  <span className="tabular-nums">{deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-[#0B3D20]/12 font-semibold text-[#0B3D20] text-[16px]">
                <span>Estimated Total</span>
                <span className="font-serif text-[22px] tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>
          )}

          <a
            href={buildWhatsAppUrl(orderSummaryText)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[15px] font-medium transition-colors shadow-sm"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>{items.length > 0 ? 'Send Order on WhatsApp' : 'Message Us on WhatsApp'}</span>
          </a>

          {items.length > 0 && (
            <button
              type="button"
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#0B3D20]/30 text-[#0B3D20] hover:bg-[#0B3D20]/8 text-[13.5px] font-medium transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Order summary copied' : 'Copy Order Summary'}</span>
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
