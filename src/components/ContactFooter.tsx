import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  ASSETS,
  CAFE_INFO,
  Reservation,
  buildWhatsAppUrl,
} from '../data/cafeData';
import { TwinLeafDivider, WhatsAppIcon } from './Icons';

interface ContactFooterProps {
  reservations: Reservation[];
  onOpenBooking: () => void;
  onCancelReservation: (id: string) => void;
  onNavigate: (sectionId: string) => void;
}

export function ContactFooter({
  reservations,
  onOpenBooking,
  onCancelReservation,
  onNavigate,
}: ContactFooterProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;
    setSent(true);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <>
      {/* Contact & Visit Section */}
      <section
        id="contact"
        className="bg-[#F4E9D6] py-20 sm:py-28 border-t border-[#0B3D20]/10"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Visit Details */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium tracking-[0.08em] text-[#4D6A54]">
                Visit Us · Contact
              </p>
              <h2 className="mt-2 font-serif text-[38px] sm:text-[46px] font-semibold leading-[1.08] text-[#0B3D20]">
                Come pull up a chair.
              </h2>
              <div className="mt-4 max-w-[240px]">
                <TwinLeafDivider />
              </div>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/15 text-[#0B3D20] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-[20px] font-semibold text-[#1E2A20]">
                      Location
                    </h3>
                    <p className="text-[14.5px] leading-[1.6] text-[#443B32]">
                      {CAFE_INFO.addressLine1}
                      <br />
                      {CAFE_INFO.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/15 text-[#0B3D20] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-[20px] font-semibold text-[#1E2A20]">
                      Opening Hours
                    </h3>
                    <div className="space-y-0.5 text-[14.5px] text-[#443B32] tabular-nums">
                      {CAFE_INFO.hours.map((row) => (
                        <p key={row.days}>
                          <span className="font-medium text-[#1E2A20]">{row.days}:</span>{' '}
                          {row.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/15 text-[#0B3D20] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-[20px] font-semibold text-[#1E2A20]">
                      Call or WhatsApp
                    </h3>
                    <a
                      href={`tel:${CAFE_INFO.whatsappNumber}`}
                      className="block text-[14.5px] text-[#443B32] hover:text-[#0B3D20] transition-colors tabular-nums"
                    >
                      {CAFE_INFO.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${CAFE_INFO.email}`}
                      className="inline-flex items-center gap-1.5 text-[14px] text-[#4D6A54] hover:text-[#0B3D20] mt-0.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{CAFE_INFO.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[14px] font-medium transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Table</span>
                </button>
                <a
                  href={buildWhatsAppUrl(`Hi ${CAFE_INFO.name}! I have a quick question.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/35 text-[#0B3D20] hover:bg-white text-[14px] font-medium transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Inquiry Form + Saved Reservations */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-[28px] bg-[#FBF6EC] border border-[#0B3D20]/12 p-7 sm:p-9 shadow-[0_14px_38px_rgba(32,24,14,0.08)]">
                <h3 className="font-serif text-[30px] font-semibold text-[#0B3D20]">
                  Write to us
                </h3>
                <p className="mt-1.5 text-[14.5px] text-[#4C4238]">
                  Private gatherings, custom cake orders, coffee tastings, or simply a hello.
                </p>

                {sent ? (
                  <div className="mt-6 rounded-2xl bg-[#F4E9D6] border border-[#0B3D20]/15 p-6 text-center">
                    <CheckCircle2 className="w-9 h-9 text-[#0B3D20] mx-auto" strokeWidth={1.7} />
                    <p className="mt-3 font-serif text-[25px] font-semibold text-[#0B3D20]">
                      Thank you for reaching out
                    </p>
                    <p className="mt-1 text-[14px] text-[#4C4238]">
                      Our café team will reply warmly as soon as we step away from the espresso bar.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-4 text-[13.5px] font-semibold text-[#0B3D20] underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquiry} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14.5px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                          Email (optional)
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14.5px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us how we can make your visit special..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14.5px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20] resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-7 py-3 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[14.5px] font-medium transition-colors"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* Guest's Saved Reservations */}
              {reservations.length > 0 && (
                <div className="rounded-[24px] bg-[#FBF6EC] border border-[#0B3D20]/12 p-6">
                  <h3 className="font-serif text-[24px] font-semibold text-[#0B3D20]">
                    Your Upcoming Tables
                  </h3>
                  <div className="mt-4 divide-y divide-[#0B3D20]/10">
                    {reservations.map((r) => (
                      <div key={r.id} className="py-3 flex items-center justify-between gap-4">
                        <div className="text-[14px]">
                          <p className="font-semibold text-[#1E2A20]">
                            {r.date} · {r.time} · {r.guests} {r.guests === 1 ? 'Guest' : 'Guests'}
                          </p>
                          <p className="text-[13px] text-[#5B5044]">
                            {r.id} · {r.seating} · {r.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onCancelReservation(r.id)}
                          aria-label={`Cancel reservation ${r.id}`}
                          className="inline-flex items-center gap-1 text-[12.5px] text-[#7A5442] hover:text-[#4A2516] px-2.5 py-1.5 rounded-lg hover:bg-[#0B3D20]/5 transition-colors shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Green Footer */}
      <footer className="bg-[#0B3D20] text-[#F4E9D6] py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
            {/* Transparent Cream Brand Emblem directly on forest green */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <img
                src={ASSETS.emblemCream}
                alt="Roots & Love Café Emblem"
                className="w-[205px] h-auto select-none"
                draggable={false}
              />
              <p className="mt-4 font-serif italic text-[20px] text-[#F4E9D6]/90">
                {CAFE_INFO.tagline}
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-7 gap-y-3 text-[14.5px] text-[#F4E9D6]/85 md:pt-4">
              {['home', 'story', 'menu', 'gallery', 'reviews', 'contact'].map((section) => (
                <button
                  key={section}
                  type="button"
                  onClick={() => onNavigate(section)}
                  className="capitalize hover:text-white transition-colors"
                >
                  {section === 'story' ? 'Our Story' : section}
                </button>
              ))}
              <a
                href={buildWhatsAppUrl(`Hi ${CAFE_INFO.name}!`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#F4E9D6]/18 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#F4E9D6]/70">
            <p>&copy; {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved.</p>
            <p>{CAFE_INFO.motto} · Est. {CAFE_INFO.established}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
