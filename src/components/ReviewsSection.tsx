import { useState, useMemo } from 'react';
import { CheckCircle2, MessageSquarePlus, Star, X } from 'lucide-react';
import { CustomerReview, ReviewCategory } from '../data/cafeData';
import { TwinLeafDivider } from './Icons';
import { Reveal } from './Reveal';

interface ReviewsSectionProps {
  reviews: CustomerReview[];
  onAddReview: (review: CustomerReview) => void;
}

const FILTER_OPTIONS: { id: 'all' | ReviewCategory; label: string }[] = [
  { id: 'all', label: 'All Visits' },
  { id: 'coffee-tea', label: 'Coffee & Tea' },
  { id: 'brunch-bakes', label: 'Brunch & Bakes' },
  { id: 'ambiance', label: 'Ambiance' },
];

const CATEGORY_LABELS: Record<ReviewCategory, string> = {
  'coffee-tea': 'Coffee & Tea',
  'brunch-bakes': 'Brunch & Bakes',
  ambiance: 'Ambiance',
};

function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const iconClass = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${iconClass} ${
            n <= Math.round(rating)
              ? 'fill-[#C79247] text-[#C79247]'
              : 'fill-transparent text-[#0B3D20]/20'
          }`}
          strokeWidth={1.6}
        />
      ))}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function ReviewsSection({ reviews, onAddReview }: ReviewsSectionProps) {
  const [filter, setFilter] = useState<'all' | ReviewCategory>('all');
  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [category, setCategory] = useState<ReviewCategory>('coffee-tea');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [favoriteItem, setFavoriteItem] = useState('');
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visibleReviews = useMemo(() => {
    if (filter === 'all') return reviews;
    return reviews.filter((r) => r.category === filter);
  }, [reviews, filter]);

  const averageRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  const recommendationPct = useMemo(() => {
    if (reviews.length === 0) return 0;
    const positive = reviews.filter((r) => r.rating >= 4).length;
    return Math.round((positive / reviews.length) * 100);
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (quote.trim().length < 15) {
      setError('Please share at least a short sentence about your visit.');
      return;
    }
    setError('');
    const monthLabel = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric',
    });
    const newReview: CustomerReview = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      role: role.trim() || 'Café Guest',
      category,
      rating,
      quote: quote.trim(),
      favoriteItem: favoriteItem.trim() || 'House Favorite',
      visitMonth: monthLabel,
    };
    onAddReview(newReview);
    setSubmitted(true);
    setAuthor('');
    setRole('');
    setFavoriteItem('');
    setQuote('');
    setRating(5);
    setFilter('all');
  };

  const resetForm = () => {
    setSubmitted(false);
    setError('');
    setFormOpen(false);
  };

  return (
    <section
      id="reviews"
      className="relative bg-[#FBF6EC] py-16 sm:py-28 border-t border-[#0B3D20]/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading & Overall Rating Summary */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium tracking-[0.08em] text-[#4D6A54]">
              Guest Stories · Reviews
            </p>
            <h2 className="mt-2 font-serif text-[38px] sm:text-[48px] font-semibold leading-[1.08] text-[#0B3D20]">
              Kind words from our tables.
            </h2>
            <div className="mt-4 max-w-[260px]">
              <TwinLeafDivider />
            </div>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3F352B] max-w-[54ch]">
              Honest reflections from morning coffee regulars, weekend brunch tables, and first-time
              visitors sharing their time at Roots &amp; Love Café.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-[#F4E9D6] border border-[#0B3D20]/12 p-6 sm:p-7 shadow-[0_12px_32px_rgba(32,24,14,0.08)] flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-start xl:items-center justify-between gap-5">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif text-[46px] font-semibold leading-none text-[#0B3D20] tabular-nums">
                    {averageRating.toFixed(1)}
                  </span>
                  <span className="text-[14px] text-[#5B5044] tabular-nums">/ 5.0</span>
                </div>
                <div className="mt-2">
                  <StarRow rating={averageRating} size="md" />
                </div>
                <p className="mt-2 text-[13px] text-[#5B5044] tabular-nums">
                  {reviews.length} guest reviews · {recommendationPct}% rated 4+ stars
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setError('');
                  setFormOpen((prev) => !prev);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[14px] font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Share Your Visit</span>
              </button>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Collapsible Share a Review Form */}
        {formOpen && (
          <div className="mt-8 rounded-[26px] bg-[#F4E9D6] border border-[#0B3D20]/15 p-6 sm:p-8 shadow-[0_16px_40px_rgba(32,24,14,0.1)]">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#0B3D20]/12">
              <div>
                <h3 className="font-serif text-[28px] font-semibold text-[#0B3D20] leading-tight">
                  Share your experience
                </h3>
                <p className="text-[13.5px] text-[#5B5044] mt-0.5">
                  Your note will appear alongside our guest stories right away.
                </p>
              </div>
              <button
                type="button"
                onClick={resetForm}
                aria-label="Close review form"
                className="w-9 h-9 rounded-full border border-[#0B3D20]/20 text-[#0B3D20] hover:bg-[#0B3D20]/10 flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#0B3D20] mx-auto" strokeWidth={1.7} />
                <h4 className="mt-3 font-serif text-[28px] font-semibold text-[#0B3D20]">
                  Thank you for sharing your visit
                </h4>
                <p className="mt-1.5 text-[14.5px] text-[#4C4238]">
                  Your review is now featured with our other guest stories below.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-5 px-6 py-2.5 rounded-full bg-[#0B3D20] text-[#FBF6EC] text-[14px] font-medium hover:bg-[#11512C] transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[13px] font-medium text-[#2A332A] mb-1.5">Your Rating</p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((value) => {
                        const active = value <= (hoverRating ?? rating);
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setRating(value)}
                            onMouseEnter={() => setHoverRating(value)}
                            onMouseLeave={() => setHoverRating(null)}
                            aria-label={`Rate ${value} out of 5 stars`}
                            className="p-1 transition-transform hover:scale-110"
                          >
                            <Star
                              className={`w-7 h-7 ${
                                active
                                  ? 'fill-[#C79247] text-[#C79247]'
                                  : 'fill-transparent text-[#0B3D20]/25'
                              }`}
                              strokeWidth={1.6}
                            />
                          </button>
                        );
                      })}
                      <span className="ml-2 text-[14px] font-semibold text-[#0B3D20] tabular-nums">
                        {rating}.0 / 5.0
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[13px] font-medium text-[#2A332A] mb-1.5">Highlight</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(['coffee-tea', 'brunch-bakes', 'ambiance'] as ReviewCategory[]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategory(cat)}
                          className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap ${
                            category === cat
                              ? 'bg-[#0B3D20] text-[#FBF6EC]'
                              : 'bg-[#F4E9D6] text-[#2A332A] hover:bg-[#0B3D20]/10'
                          }`}
                        >
                          {CATEGORY_LABELS[cat]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="review-author" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="review-author"
                      type="text"
                      required
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="e.g. Meera Nair"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                    />
                  </div>
                  <div>
                    <label htmlFor="review-role" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                      Visit Type (optional)
                    </label>
                    <input
                      id="review-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="e.g. Sunday Brunch Guest"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                    />
                  </div>
                  <div>
                    <label htmlFor="review-item" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                      Favorite Order (optional)
                    </label>
                    <input
                      id="review-item"
                      type="text"
                      value={favoriteItem}
                      onChange={(e) => setFavoriteItem(e.target.value)}
                      placeholder="e.g. Pistachio Rose Cake"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="review-quote" className="block text-[13px] font-medium text-[#2A332A] mb-1.5">
                    Your Review
                  </label>
                  <textarea
                    id="review-quote"
                    rows={3}
                    required
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Tell other guests what made your time memorable..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#0B3D20]/20 text-[14.5px] text-[#1E2A20] placeholder:text-[#9A8F83] focus:outline-none focus:border-[#0B3D20] resize-none"
                  />
                </div>

                {error && <p className="text-[13.5px] text-[#8E2A1E] font-medium">{error}</p>}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-full bg-[#0B3D20] hover:bg-[#11512C] text-[#FBF6EC] text-[14.5px] font-medium transition-colors"
                  >
                    Publish Review
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-3 rounded-full border border-[#0B3D20]/25 text-[#2A332A] hover:bg-[#0B3D20]/6 text-[14px] font-medium transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Filter Controls */}
        <div className="mt-9 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
          <div className="flex sm:flex-wrap items-center gap-2 w-max sm:w-full" role="tablist" aria-label="Filter guest reviews">
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(opt.id)}
                  className={`px-5 py-2.5 rounded-full text-[13.5px] font-medium transition-all active:scale-[0.96] whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B3D20] text-[#FBF6EC] shadow-sm'
                      : 'bg-[#F4E9D6] text-[#2A332A] border border-[#0B3D20]/15 hover:bg-[#0B3D20]/10'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleReviews.map((review, idx) => (
            <Reveal key={review.id} delayMs={(idx % 3) * 65}>
              <article
                className="h-full rounded-[22px] bg-[#F4E9D6] border border-[#0B3D20]/12 p-6 sm:p-7 flex flex-col justify-between transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(32,24,14,0.09)]"
              >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <StarRow rating={review.rating} />
                  <span className="text-[13px] font-semibold text-[#0B3D20] tabular-nums">
                    {review.rating.toFixed(1)}
                  </span>
                </div>

                <blockquote className="mt-4 font-serif text-[21px] leading-[1.45] text-[#1E2A20]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#0B3D20]/10 space-y-3">
                <p className="text-[12.5px] text-[#5B685C]">
                  {CATEGORY_LABELS[review.category]} · Tried {review.favoriteItem}
                </p>

                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-[#EFE3CB] text-[#0B3D20] font-serif font-semibold text-[16px] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    {getInitials(review.author)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-semibold text-[#1E2A20] truncate">
                      {review.author}
                    </p>
                    <p className="text-[12.5px] text-[#645A4F] truncate">
                      {review.role} · {review.visitMonth}
                    </p>
                  </div>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
