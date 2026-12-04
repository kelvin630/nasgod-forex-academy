import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  collection,
  addDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { Star, CheckCircle2, MessageSquarePlus } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useAuth } from '../context/AuthContext';
import { ReviewItem } from '../types/academy';
import { SEED_REVIEWS } from '../data/seedReviews';
import { AdSenseSlot } from './AdSenseSlot';
import {
  EASE_EXPO,
  ScaleProgressBar,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

type ReviewFilter = 'All Reviews' | '1-on-1 Mentorship' | 'Beginner Course' | 'E8 Propfirm';

const FILTERS: ReviewFilter[] = [
  'All Reviews',
  '1-on-1 Mentorship',
  'Beginner Course',
  'E8 Propfirm',
];

export function ReviewsSection() {
  const { firebaseUser, authReady, profile, setAuthModalOpen } = useAuth();
  const [firestoreReviews, setFirestoreReviews] = useState<ReviewItem[]>([]);
  const [filter, setFilter] = useState<ReviewFilter>('All Reviews');

  // Review Form
  const [category, setCategory] = useState<
    '1-on-1 Mentorship' | 'Beginner Course' | 'E8 Propfirm'
  >('Beginner Course');
  const [rating, setRating] = useState<number>(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [country, setCountry] = useState(profile.country || 'Ghana');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!authReady) return;
    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const items: ReviewItem[] = snap.docs.map((d) => {
          const data = d.data();
          let label = 'Recently';
          if (data.createdAt && typeof data.createdAt.toDate === 'function') {
            label = data.createdAt.toDate().toLocaleDateString('en-US', {
              month: 'short',
              year: 'numeric',
            });
          }
          return {
            id: d.id,
            uid: String(data.uid || ''),
            authorName: String(data.authorName || 'Student'),
            authorCountry: String(data.authorCountry || 'Global'),
            category: data.category || 'Beginner Course',
            rating: Number(data.rating || 5),
            title: String(data.title || ''),
            comment: String(data.comment || ''),
            verifiedStudent: Boolean(data.verifiedStudent),
            createdAtLabel: label,
          };
        });
        setFirestoreReviews(items);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'reviews');
      }
    );
    return () => unsub();
  }, [authReady]);

  const combinedReviews = [...firestoreReviews, ...SEED_REVIEWS];
  const filteredReviews =
    filter === 'All Reviews'
      ? combinedReviews
      : combinedReviews.filter((r) => r.category === filter);

  const avgRating =
    combinedReviews.length > 0
      ? (
          combinedReviews.reduce((sum, r) => sum + r.rating, 0) /
          combinedReviews.length
        ).toFixed(1)
      : '4.9';

  const breakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = combinedReviews.filter((r) => r.rating === stars).length;
    const pct =
      combinedReviews.length > 0
        ? Math.round((count / combinedReviews.length) * 100)
        : 0;
    return { stars, count, pct };
  });

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitMsg('');

    if (!firebaseUser || !firebaseUser.emailVerified) {
      setAuthModalOpen(true);
      return;
    }

    if (title.trim().length < 3 || comment.trim().length < 10) {
      setErrorMsg('Please enter a review headline (3+ chars) and detailed feedback (10+ chars).');
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'reviews'), {
        uid: firebaseUser.uid,
        authorName: (profile.name || firebaseUser.displayName || 'Student').slice(0, 80),
        authorCountry: (country.trim() || 'Global').slice(0, 60),
        category,
        rating: Math.max(1, Math.min(5, Math.round(rating))),
        title: title.trim().slice(0, 120),
        comment: comment.trim().slice(0, 1200),
        verifiedStudent: true,
        createdAt: serverTimestamp(),
      });
      setTitle('');
      setComment('');
      setSubmitMsg('Thank you! Your verified review has been published.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'reviews');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header & Overall Rating Summary */}
      <ScrollReveal className="bg-[#0A0A0A] text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-semibold text-[#00A8E8]">
            Verified Student &amp; Trader Testimonials
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            NASGOD Academy Reviews
          </h1>
          <div className="flex items-baseline gap-3 pt-2">
            <span className="text-5xl font-extrabold font-mono tabular-nums text-white">
              {avgRating}
            </span>
            <div>
              <div className="flex items-center gap-1 text-[#00A8E8]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-1 tabular-nums">
                Based on {combinedReviews.length} verified reviews
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-2.5">
          {breakdown.map((row) => (
            <div key={row.stars} className="flex items-center gap-3 text-xs">
              <span className="w-12 font-mono text-slate-300 tabular-nums shrink-0">
                {row.stars} Stars
              </span>
              <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                <ScaleProgressBar
                  pct={row.pct}
                  useViewport
                  className="h-full bg-[#0077B6] rounded-full"
                />
              </div>
              <span className="w-10 text-right font-mono text-slate-400 tabular-nums shrink-0">
                {row.pct}%
              </span>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Filter Tabs + Review Cards */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F8FAFC] border border-slate-200 rounded-xl w-fit">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#0A0A0A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="reviews-filter-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 bg-[#0A0A0A] rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </div>

          <StaggerGrid key={filter} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredReviews.map((rev) => (
              <StaggerItem key={rev.id}>
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2, ease: EASE_EXPO }}
                  className="h-full bg-white border border-slate-200 hover:border-[#0077B6]/60 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#0077B6]">{rev.category}</span>
                      <div className="flex items-center gap-0.5 text-[#0077B6]">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <h2 className="text-base font-bold text-[#0A0A0A] leading-snug">
                      {rev.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{rev.comment}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <div>
                      <span className="font-semibold text-[#0A0A0A]">{rev.authorName}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{rev.authorCountry}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#0077B6] font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{rev.createdAtLabel || 'Verified'}</span>
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Right: Write a Review Form + AdSense */}
        <ScrollReveal delay={0.1} className="lg:col-span-4 space-y-6">
          <form
            onSubmit={handleSubmitReview}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2 text-base font-bold text-[#0A0A0A]">
              <MessageSquarePlus className="w-5 h-5 text-[#0077B6]" />
              <h2>Write a Review</h2>
            </div>

            {!firebaseUser || !firebaseUser.emailVerified ? (
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-600 space-y-2">
                <p>Sign in with a verified account to post your review to Cloud Firestore.</p>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="px-3.5 py-1.5 bg-[#0077B6] text-white font-semibold rounded-lg cursor-pointer"
                >
                  Sign In to Review
                </button>
              </div>
            ) : null}

            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(
                    e.target.value as '1-on-1 Mentorship' | 'Beginner Course' | 'E8 Propfirm'
                  )
                }
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-[#0077B6]"
              >
                <option value="1-on-1 Mentorship">1-on-1 Mentorship</option>
                <option value="Beginner Course">Beginner Course</option>
                <option value="E8 Propfirm">E8 Propfirm</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                  Star Rating
                </label>
                <div className="flex items-center gap-1 py-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <motion.button
                      key={num}
                      type="button"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setRating(num)}
                      aria-label={`Rate ${num} stars`}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          num <= rating
                            ? 'text-[#0077B6] fill-current'
                            : 'text-slate-300'
                        }`}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                  Country
                </label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                Headline
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Market structure finally makes sense"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1">
                Your Experience
              </label>
              <textarea
                rows={3}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share how Pure Price Action or E8 Markets helped your trading..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-[#0077B6] resize-none"
              />
            </div>

            {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}
            {submitMsg && <p className="text-xs text-[#0077B6] font-medium">{submitMsg}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Publishing...' : 'Submit Verified Review'}
            </button>
          </form>

          <AdSenseSlot
            slotId="7450953794"
            format="auto"
            label="fx_kelvin"
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
