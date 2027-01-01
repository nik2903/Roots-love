import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Users, X } from 'lucide-react';
import {
  CAFE_INFO,
  Reservation,
  SEATING_ZONES,
  TIME_SLOTS,
  buildWhatsAppUrl,
} from '../data/cafeData';
import { WhatsAppIcon } from './Icons';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  onConfirmReservation: (reservation: Reservation) => void;
}

function getTodayIso(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().slice(0, 10);
}

export function BookingModal({ open, onClose, onConfirmReservation }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTodayIso());
  const [time, setTime] = useState(TIME_SLOTS[2]);
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState(SEATING_ZONES[0]);
  const [occasion, setOccasion] = useState('Casual Visit');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<Reservation | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name to hold the table.');
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid phone number so we can confirm.');
      return;
    }
    setError('');
    const reservation: Reservation = {
      id: `RL-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      seating,
      occasion,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };
    onConfirmReservation(reservation);
    setConfirmed(reservation);
  };

  const resetAndClose = () => {
    setConfirmed(null);
    setError('');
    onClose();
  };

  const whatsappBookingMessage = confirmed
    ? `Hi ${CAFE_INFO.name}! Confirming my table reservation:\n• Ref: ${confirmed.id}\n• Name: ${confirmed.name}\n• Date: ${confirmed.date}\n• Time: ${confirmed.time}\n• Guests: ${confirmed.guests}\n• Seating: ${confirmed.seating}${
        confirmed.occasion !== 'Casual Visit' ? `\n• Occasion: ${confirmed.occasion}` : ''
      }${confirmed.notes ? `\n• Note: ${confirmed.notes}` : ''}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Book a Table at Roots & Love Café"
    >
      <div
        className="absolute inset-0 bg-[#141A14]/65 backdrop-blur-xs animate-fade-in"
        onClick={resetAndClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[600px] max-h-[92vh] overflow-y-auto rounded-[28px] bg-[#FBF6EC] border border-[#0B3D20]/15 shadow-2xl animate-modal-pop">
        <div className="sticky top-0 z-10 bg-[#F4E9D6] border-b border-[#0B3D20]/12 px-6 sm:px-8 py-5 flex items-center justify-between">
          <div>
            <p className="text-[12.5px] font-medium text-[#4D6A54]">Roots &amp; Love Café</p>
            <h2 className="font-serif text-[30px] font-semibold text-[#0B3D20] leading-tight">
              Book a Table
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close booking dialog"
            className="w-10 h-10 rounded-full border border-[#0B3D20]/20 text-[#0B3D20] hover:bg-[#0B3D20]/10 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {confirmed ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#0B3D20]/12 text-[#0B3D20] flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" strokeWidth={1.7} />
              </div>
              <h3 className="mt-4 font-serif text-[32px] font-semibold text-[#0B3D20]">
                We look forward to hosting you
              </h3>
              <p className="mt-2 text-[14.5px] text-[#4C4238]">
                Reservation reference{' '}
                <span className="font-semibold text-[#0B3D20] tabular-nums">{confirmed.id}</span> is
                saved for you.
              </p>

              <div className="mt-6 rounded-2xl bg-[#F4E9D6] border border-[#0B3D20]/12 p-5 text-left grid grid-cols-2 gap-4 text-[14px]">
                <div>
                  <p className="text-[12px] text-[#63594D]">Guest</p>
                  <p className="font-semibold text-[#1E2A20]">{confirmed.name}</p>
                </div>
                <div>
                  <p className="text-[12px] text-[#63594D]">Party Size</p>
                  <p className="font-semibold text-[#1E2A20] tabular-nums">
                    {confirmed.guests} {confirmed.guests === 1 ? 'Guest' : 'Guests'}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#63594D]">Date &amp; Time</p>
                  <p className="font-semibold text-[#1E2A20] tabular-nums">
                    {confirmed.date} · {confirmed.time}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#63594D]">Preferred Corner</p>
                  <p className="font-semibold text-[#1E2A20]">{confirmed.seating}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappBookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[14.5px] font-medium transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Confirm on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-6 py-3.5 rounded-full border border-[#0B3D20]/30 text-[#0B3D20] hover:bg-[#0B3D20]/8 text-[14.5px] font-medium transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Date & Guests Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="book-date" className="flex items-center gap-1.5 text-[13px] font-medium text-[#2A332A] mb-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0B3D20]" />
                    <span>Date</span>
                  </label>
                  <input
                    id="book-date"
                    type="date"
                    min={getTodayIso()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14.5px] text-[#1E2A20] focus:outline-none focus:border-[#0B3D20]"
                  />
                </div>

                <div>
                  <label htmlFor="book-guests" className="flex items-center gap-1.5 text-[13px] font-medium text-[#2A332A] mb-1.5">
                    <Users className="w-3.5 h-3.5 text-[#0B3D20]" />
                    <span>Guests</span>
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 6, 8].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setGuests(count)}
                        className={`flex-1 py-2.5 rounded-xl text-[14px] font-medium tabular-nums transition-colors ${
                          guests === count
                            ? 'bg-[#0B3D20] text-[#FBF6EC]'
                            : 'bg-white border border-[#0B3D20]/20 text-[#2A332A] hover:border-[#0B3D20]/50'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <p className="flex items-center gap-1.5 text-[13px] font-medium text-[#2A332A] mb-2">
                  <Clock className="w-3.5 h-3.5 text-[#0B3D20]" />
                  <span>Select Time</span>
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 px-3 rounded-xl text-[13px] font-medium tabular-nums transition-colors ${
                        time === slot
                          ? 'bg-[#0B3D20] text-[#FBF6EC]'
                          : 'bg-white border border-[#0B3D20]/20 text-[#2A332A] hover:bg-[#0B3D20]/8'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Seating & Occasion */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="book-seating" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                    Preferred Corner
                  </label>
                  <select
                    id="book-seating"
                    value={seating}
                    onChange={(e) => setSeating(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14px] text-[#1E2A20] focus:outline-none focus:border-[#0B3D20]"
                  >
                    {SEATING_ZONES.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="book-occasion" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                    Occasion
                  </label>
                  <select
                    id="book-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14px] text-[#1E2A20] focus:outline-none focus:border-[#0B3D20]"
                  >
                    <option value="Casual Visit">Casual Visit</option>
                    <option value="Coffee Date">Coffee Date</option>
                    <option value="Birthday Gathering">Birthday Gathering</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Work & Coffee">Work &amp; Coffee</option>
                  </select>
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="book-name" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="book-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14.5px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                  />
                </div>
                <div>
                  <label htmlFor="book-phone" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="book-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14.5px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="book-notes" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                  Special Requests (optional)
                </label>
                <textarea
                  id="book-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="High chair, window sunlight, surprise cake note..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20] resize-none"
                />
              </div>

              {error && (
                <p className="text-[13.5px] text-[#8E2A1E] font-medium">{error}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[15px] font-medium transition-colors shadow-sm"
              >
                Confirm Reservation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
