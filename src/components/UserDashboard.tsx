import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Lock,
  LogOut,
  Receipt,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  COURSE_MODULES,
  QUIZ_PASS_THRESHOLD,
  TOTAL_LESSONS_COUNT,
  getBlockingQuizModule,
  isAllBeginnerQuizzesPassed,
} from '../data/curriculum';
import { NavTab, UserRank } from '../types/academy';
import { CourseCertificate } from './CourseCertificate';
import { VerifiedPaymentSlip } from './VerifiedPaymentSlip';
import {
  ScaleProgressBar,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

interface UserDashboardProps {
  onNavigate: (tab: NavTab, lessonId?: string) => void;
}

const RANKS: UserRank[] = [
  'Rookie',
  'Chart Reader',
  'Price Action Student',
  'NASGOD Certified',
];

export function UserDashboard({ onNavigate }: UserDashboardProps) {
  const {
    firebaseUser,
    isGuestPreview,
    needsEmailVerification,
    profile,
    bookings,
    setAuthModalOpen,
    logout,
  } = useAuth();

  const [selectedReceiptId, setSelectedReceiptId] = useState<string | null>(null);

  const allLessons = COURSE_MODULES.flatMap((m) => m.lessons);
  const beginnerLessonIds = new Set(allLessons.map((l) => l.id));
  const completedCount = profile.completedLessons.filter((id) =>
    beginnerLessonIds.has(id)
  ).length;
  const completionPct = Math.min(
    100,
    Math.round((completedCount / TOTAL_LESSONS_COUNT) * 100)
  );
  const allQuizzesPassed = isAllBeginnerQuizzesPassed(profile.quizScores);
  const isBeginnerCompleted =
    completedCount >= TOTAL_LESSONS_COUNT && allQuizzesPassed;
  const hasAdvanceAccess = bookings.length > 0;

  const quizValues = Object.values(profile.quizScores);
  const averageQuizPct =
    quizValues.length > 0
      ? Math.round(quizValues.reduce((a, b) => a + b, 0) / quizValues.length)
      : 0;

  // Find next uncompleted lesson in an unlocked module (never skipping compulsory quizzes)
  const firstPendingQuizModule =
    COURSE_MODULES.find(
      (m) => (profile.quizScores[m.id] ?? 0) < QUIZ_PASS_THRESHOLD
    ) || null;
  const nextUnlockedLesson = allLessons.find(
    (l) =>
      !profile.completedLessons.includes(l.id) &&
      !getBlockingQuizModule(l.moduleNumber, profile.quizScores)
  );
  const nextLesson =
    nextUnlockedLesson || firstPendingQuizModule?.lessons[0] || allLessons[0];

  const currentRankIndex = RANKS.indexOf(profile.rank);

  // SVG Ring math
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (completionPct / 100) * circumference;

  const activeReceipt =
    bookings.find((b) => b.receiptId === selectedReceiptId) || bookings[0] || null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      {/* Header & Account Banner */}
      <ScrollReveal className="bg-[#0A0A0A] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#0077B6] flex items-center justify-center text-white font-display font-bold text-xl shrink-0">
            {profile.name.slice(0, 1).toUpperCase()}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-1">
              <span>{firebaseUser ? 'Cloud Synced Student' : 'Guest Preview Mode'}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#00A8E8] font-semibold">{profile.rank}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{profile.xpPoints} XP</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {profile.name}
            </h1>
            <p className="text-sm text-slate-300 mt-0.5">
              {isGuestPreview
                ? 'Progress is stored locally in your browser. Sign in to save across devices.'
                : needsEmailVerification
                  ? 'Please verify your email address to enable Cloud Firestore sync.'
                  : profile.email}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('beginner-course', nextLesson?.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>
              {completedCount === 0
                ? 'Start First Lesson'
                : completedCount >= TOTAL_LESSONS_COUNT
                  ? 'Review Curriculum'
                  : 'Resume Last Lesson'}
            </span>
          </button>

          {firebaseUser ? (
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/20 hover:bg-white/10 text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-[#0A0A0A] hover:bg-slate-100 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <UserIcon className="w-4 h-4" />
              <span>Sign In to Sync</span>
            </button>
          )}
        </div>
      </ScrollReveal>

      {/* Top Metrics Grid */}
      <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Progress Ring & Bar Card */}
        <StaggerItem>
          <motion.div whileHover={{ y: -3 }} className="h-full bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-6">
            <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
              <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="8"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  stroke="#0077B6"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-[#0A0A0A] font-mono tabular-nums">
                  {completionPct}%
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-500">Course Completion</p>
              <p className="text-lg font-bold text-[#0A0A0A] mt-0.5 tabular-nums">
                {completedCount} of {TOTAL_LESSONS_COUNT} Lessons
              </p>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-3">
                <ScaleProgressBar pct={completionPct} />
              </div>
            </div>
          </motion.div>
        </StaggerItem>

        {/* Quiz Accuracy Card */}
        <StaggerItem>
          <motion.div whileHover={{ y: -3 }} className="h-full bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Quiz Performance</p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-extrabold text-[#0A0A0A] font-mono tabular-nums">
                  {quizValues.length > 0 ? `${averageQuizPct}%` : '—'}
                </span>
                <span className="text-xs text-slate-500">
                  Average across {quizValues.length} / {COURSE_MODULES.length} modules
                </span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span>Total Learning XP</span>
              <span className="font-mono font-bold text-[#0077B6] tabular-nums">
                {profile.xpPoints} XP
              </span>
            </div>
          </motion.div>
        </StaggerItem>

        {/* Rank Ladder Card */}
        <StaggerItem>
          <motion.div whileHover={{ y: -3 }} className="h-full bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs font-medium text-slate-500">Academy Rank</p>
                <p className="text-lg font-bold text-[#0A0A0A] mt-0.5">{profile.rank}</p>
              </div>
              <Award className="w-6 h-6 text-[#0077B6]" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {RANKS.map((rank, idx) => {
                const unlocked = idx <= currentRankIndex;
                return (
                  <div
                    key={rank}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border ${
                      unlocked
                        ? 'bg-[#0077B6]/10 border-[#0077B6]/30 text-[#0077B6]'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-400'
                    }`}
                  >
                    {idx + 1}. {rank}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </StaggerItem>
      </StaggerGrid>

      {/* Main Two-Column Content: Lessons Checklist & Quiz Scorecard */}
      <ScrollReveal delay={0.06} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Completed Lessons Checklist */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold text-[#0A0A0A]">Beginner Course Checklist</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Click any lesson to jump straight into the module
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('beginner-course')}
              className="text-xs font-semibold text-[#0077B6] hover:underline cursor-pointer"
            >
              Open Full Course
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {COURSE_MODULES.map((mod) => {
              const blockingMod = getBlockingQuizModule(
                mod.moduleNumber,
                profile.quizScores
              );
              const isQuizLocked = Boolean(blockingMod);

              return (
                <div key={mod.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <p className="text-xs font-bold text-slate-500">
                      Module {mod.moduleNumber}: {mod.title}
                    </p>
                    {isQuizLocked && blockingMod && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-slate-500 shrink-0">
                        <Lock className="w-3 h-3" />
                        <span>Pass Mod {blockingMod.moduleNumber} Quiz</span>
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {mod.lessons.map((lesson) => {
                      const done = profile.completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() =>
                            onNavigate(
                              'beginner-course',
                              isQuizLocked && blockingMod
                                ? blockingMod.lessons[0].id
                                : lesson.id
                            )
                          }
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg hover:bg-[#F8FAFC] transition-colors text-left cursor-pointer ${
                            isQuizLocked ? 'opacity-60' : ''
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {isQuizLocked ? (
                              <Lock className="w-4 h-4 shrink-0 text-slate-400" />
                            ) : (
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  done ? 'text-[#0077B6]' : 'text-slate-300'
                                }`}
                              />
                            )}
                            <span
                              className={`text-sm truncate ${
                                isQuizLocked
                                  ? 'text-slate-400'
                                  : done
                                    ? 'text-[#0A0A0A] font-medium'
                                    : 'text-slate-600'
                              }`}
                            >
                              {lesson.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                              {isQuizLocked ? 'Locked' : `+${lesson.xpReward} XP`}
                            </span>
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Built-in Quiz Scorecard */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-lg font-bold text-[#0A0A0A] mb-1">Quiz Scorecard</h2>
            <p className="text-xs text-slate-500 mb-5">
              Quizzes are compulsory: pass each module quiz ({QUIZ_PASS_THRESHOLD}%+) to unlock the next module and earn NASGOD Certified.
            </p>

            <div className="space-y-3">
              {COURSE_MODULES.map((mod) => {
                const score = profile.quizScores[mod.id];
                const hasScore = typeof score === 'number';
                const passed = hasScore && score >= QUIZ_PASS_THRESHOLD;
                const blockingMod = getBlockingQuizModule(
                  mod.moduleNumber,
                  profile.quizScores
                );
                return (
                  <div
                    key={mod.id}
                    className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0A0A0A] truncate">
                        Module {mod.moduleNumber} Quiz
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">{mod.title}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className={`text-sm font-mono font-bold tabular-nums ${
                          passed
                            ? 'text-[#0077B6]'
                            : hasScore
                              ? 'text-red-600'
                              : 'text-slate-400'
                        }`}
                      >
                        {blockingMod
                          ? 'Locked'
                          : hasScore
                            ? passed
                              ? `${score}% Passed`
                              : `${score}% (<75%)`
                            : 'Compulsory'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#0A0A0A] text-white rounded-2xl p-6">
            <div className="flex items-center gap-2 text-[#00A8E8] text-xs font-semibold mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Practice Chart Reading</span>
            </div>
            <h3 className="text-base font-bold mb-1.5">
              Ready to test your Pure Price Action eye?
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Upload any XAU/USD, US100, or Forex screenshot to AIchart Analyser to inspect market structure, liquidity sweeps, and invalidation zones.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('ai-analyser')}
                className="px-4 py-2 bg-[#0077B6] hover:bg-[#00A8E8] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Open AIchart Analyser
              </button>
              <button
                type="button"
                onClick={() => onNavigate('platform-setup')}
                className="px-4 py-2 border border-white/20 hover:bg-white/10 text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                MT5, XM &amp; TradingView Setup
              </button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Play Certificate & Advance Market Analysis Status */}
      <ScrollReveal className="space-y-4">
        {isBeginnerCompleted ? (
          <CourseCertificate
            profile={profile}
            hasAdvanceAccess={hasAdvanceAccess}
            onNavigate={onNavigate}
          />
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0077B6]">
                <Award className="w-4 h-4" />
                <span>Play Certificate &amp; Advance Market Analysis</span>
              </div>
              <h2 className="text-xl font-bold text-[#0A0A0A]">
                Auto-Generated Play Certificate ({completedCount}/{TOTAL_LESSONS_COUNT} Lessons)
              </h2>
              <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
                {completedCount < TOTAL_LESSONS_COUNT
                  ? `Complete the remaining ${TOTAL_LESSONS_COUNT - completedCount} free Beginner Course lesson${TOTAL_LESSONS_COUNT - completedCount === 1 ? '' : 's'} and pass all compulsory module quizzes (${QUIZ_PASS_THRESHOLD}%+) to generate your downloadable NASGOD Play Certificate.`
                  : `All ${TOTAL_LESSONS_COUNT} lessons are done—pass any remaining compulsory module quizzes (${QUIZ_PASS_THRESHOLD}%+) to unlock your Play Certificate.`}{' '}
                Advance Market Analysis &amp; Lessons (Module 6) is{' '}
                <strong className="text-[#0A0A0A]">
                  {hasAdvanceAccess ? 'Unlocked' : 'Locked ($300 USD)'}
                </strong>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('beginner-course', nextLesson?.id)}
                className="px-4 py-2.5 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                Finish Beginner Course
              </button>
              {!hasAdvanceAccess && (
                <button
                  type="button"
                  onClick={() => onNavigate('mentorship')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#0077B6] text-[#0077B6] hover:bg-[#0077B6]/5 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Unlock Advance ($300)</span>
                </button>
              )}
            </div>
          </div>
        )}
      </ScrollReveal>

      {/* My Mentorship Receipts */}
      <ScrollReveal delay={0.05} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0077B6] mb-1">
              <Receipt className="w-4 h-4" />
              <span>Verified Payment Slips</span>
            </div>
            <h2 className="text-xl font-bold text-[#0A0A0A]">My Mentorship Receipts</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              View, print, or email any verified $300 Advance Market Analysis &amp; 1-on-1 Mentorship slip.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('mentorship')}
            className="px-4 py-2 bg-[#0A0A0A] hover:bg-[#0077B6] text-white text-xs font-semibold rounded-lg transition-colors self-start sm:self-center cursor-pointer"
          >
            Unlock Advance &amp; 1-on-1 ($300)
          </button>
        </div>

        {bookings.length === 0 ? (
          <div className="border border-dashed border-slate-200 rounded-xl p-8 text-center bg-[#F8FAFC]">
            <p className="text-sm font-semibold text-[#0A0A0A]">No mentorship receipts yet</p>
            <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              Once you complete enrollment in the $300 NASGOD Advance Market Analysis, Lessons &amp; 1-on-1 Class, your official verified slip appears here permanently and Module 6 unlocks.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {bookings.map((b) => (
                  <button
                    key={b.receiptId}
                    type="button"
                    onClick={() => setSelectedReceiptId(b.receiptId)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border cursor-pointer ${
                      activeReceipt?.receiptId === b.receiptId
                        ? 'bg-[#0077B6] text-white border-[#0077B6]'
                        : 'bg-[#F8FAFC] text-[#0A0A0A] border-slate-200'
                    }`}
                  >
                    {b.receiptId} · ${b.amountUSD}
                  </button>
                ))}
              </div>
            )}

            {activeReceipt && <VerifiedPaymentSlip receipt={activeReceipt} compact />}
          </div>
        )}
      </ScrollReveal>
    </section>
  );
}
