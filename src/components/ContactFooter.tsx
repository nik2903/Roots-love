import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  ASSETS,
  CAFE_INFO,
  buildWhatsAppUrl,
} from '../data/cafeData';
import { TwinLeafDivider, WhatsAppIcon } from './Icons';
import { Reveal } from './Reveal';

interface ContactFooterProps {
  onNavigate: (sectionId: string) => void;
}

export function ContactFooter({ onNavigate }: ContactFooterProps) {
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
        className="bg-[#F4E9D6] py-14 sm:py-24 border-t border-[#0B3D20]/10 overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Visit Details */}
            <Reveal variant="left" className="lg:col-span-5">
              <div className="text-center lg:text-left">
                <p className="text-[12.5px] sm:text-[13px] font-medium tracking-[0.08em] text-[#4D6A54]">
                  Visit Us · Contact
                </p>
                <h2 className="mt-2 font-serif text-[32px] sm:text-[46px] font-semibold leading-[1.1] text-[#0B3D20]">
                  Come pull up a chair.
                </h2>
                <div className="mt-3.5 max-w-[220px] sm:max-w-[240px] mx-auto lg:mx-0">
                  <TwinLeafDivider />
                </div>
              </div>

              <div className="mt-7 space-y-5 max-w-[440px] mx-auto lg:max-w-none lg:mx-0">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/15 text-[#0B3D20] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-[20px] font-semibold text-[#1E2A20]">
                      Location
                    </h3>
                    <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#443B32] break-words">
                      {CAFE_INFO.addressLine1}
                      <br />
                      {CAFE_INFO.addressLine2}
                    </p>
                    <a
                      href={CAFE_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B3D20] hover:text-[#11512C] underline underline-offset-4 decoration-[#0B3D20]/35 hover:decoration-[#0B3D20] transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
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

              {/* Action Buttons: WhatsApp + Instagram (Book a Table removed) */}
              <div className="mt-7 flex flex-wrap justify-center lg:justify-start gap-3">
                <a
                  href={buildWhatsAppUrl(`Hi ${CAFE_INFO.name}! I have a quick question.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[14px] font-medium transition-colors shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBF6EC] border border-[#0B3D20]/30 text-[#0B3D20] hover:bg-white text-[14px] font-medium transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{CAFE_INFO.instagramHandle}</span>
                </a>
              </div>
            </Reveal>

            {/* Right Inquiry Form */}
            <Reveal variant="right" delayMs={110} className="lg:col-span-7">
              <div className="rounded-[24px] sm:rounded-[28px] bg-[#FBF6EC] border border-[#0B3D20]/12 p-5 sm:p-9 shadow-[0_14px_38px_rgba(32,24,14,0.08)]">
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
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-medium text-[#2A332A] mb-1.5"
                        >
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
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-medium text-[#2A332A] mb-1.5"
                        >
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
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-medium text-[#2A332A] mb-1.5"
                      >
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Deep Forest Green Footer */}
      <footer className="bg-[#0B3D20] text-[#F4E9D6] py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal variant="soft">
            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10">
              {/* Transparent Cream Brand Emblem directly on forest green */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left max-w-sm">
                <img
                  src={ASSETS.emblemCream}
                  alt="Roots & Love Café Emblem"
                  className="w-[195px] h-auto select-none"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
                <p className="mt-4 font-serif italic text-[20px] text-[#F4E9D6]/90">
                  {CAFE_INFO.tagline}
                </p>
                <a
                  href={CAFE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex flex-col lg:flex-row items-center lg:items-start gap-1.5 lg:gap-2.5 max-w-[320px] lg:max-w-[360px] text-[13px] leading-[1.6] text-[#F4E9D6]/80 hover:text-[#F4E9D6] transition-colors"
                >
                  <MapPin className="w-4 h-4 shrink-0 lg:mt-0.5 text-[#E8C587]" />
                  <span>
                    {CAFE_INFO.addressLine1} {CAFE_INFO.addressLine2}
                  </span>
                </a>
              </div>

              {/* Navigation & Social */}
              <div className="flex flex-col items-center lg:items-end gap-6 lg:pt-4">
                <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-7 gap-y-3 text-[14.5px] text-[#F4E9D6]/85">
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
                </div>

                {/* Prominent Footer Social Buttons */}
                <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3">
                  <a
                    href={CAFE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4E9D6] text-[#0B3D20] hover:bg-white text-[13.5px] font-semibold transition-colors shadow-sm"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Follow {CAFE_INFO.instagramHandle}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(`Hi ${CAFE_INFO.name}!`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#F4E9D6]/35 text-[#F4E9D6] hover:bg-[#F4E9D6]/12 text-[13.5px] font-medium transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 pt-6 border-t border-[#F4E9D6]/18 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#F4E9D6]/70">
            <p>&copy; {new Date().getFullYear()} {CAFE_INFO.name}. All rights reserved.</p>
            <p>{CAFE_INFO.motto} · Est. {CAFE_INFO.established}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
