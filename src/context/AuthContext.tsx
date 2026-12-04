import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  updateProfile,
} from '../lib/firebase';
import { MentorshipBooking, UserProfile, UserRank } from '../types/academy';
import {
  COURSE_MODULES,
  TOTAL_LESSONS_COUNT,
  isAllBeginnerQuizzesPassed,
} from '../data/curriculum';

const GUEST_STORAGE_KEY = 'nasgod_guest_preview_v1';
const GUEST_BOOKINGS_KEY = 'nasgod_guest_bookings_v1';

export function computeRank(completedCount: number, quizScores: Record<string, number>): UserRank {
  const avgQuiz =
    Object.values(quizScores).length > 0
      ? Object.values(quizScores).reduce((a, b) => a + b, 0) / Object.values(quizScores).length
      : 0;

  if (completedCount >= TOTAL_LESSONS_COUNT && isAllBeginnerQuizzesPassed(quizScores) && avgQuiz >= 75) {
    return 'NASGOD Certified';
  }
  if (completedCount >= 7) {
    return 'Price Action Student';
  }
  if (completedCount >= 3) {
    return 'Chart Reader';
  }
  return 'Rookie';
}

function createInitialGuestProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(GUEST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as UserProfile;
      if (parsed && Array.isArray(parsed.completedLessons) && parsed.quizScores) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    uid: 'guest-preview',
    name: 'Guest Trader',
    email: 'guest@preview.local',
    country: 'Global',
    rank: 'Rookie',
    xpPoints: 0,
    completedLessons: [],
    quizScores: {},
  };
}

function loadGuestBookings(): MentorshipBooking[] {
  try {
    const raw = localStorage.getItem(GUEST_BOOKINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    // ignore
  }
  return [];
}

interface AuthContextValue {
  firebaseUser: User | null;
  authReady: boolean;
  isGuestPreview: boolean;
  needsEmailVerification: boolean;
  profile: UserProfile;
  bookings: MentorshipBooking[];
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (name: string, email: string, password: string, country: string) => Promise<void>;
  resendVerification: () => Promise<void>;
  refreshVerification: () => Promise<boolean>;
  logout: () => Promise<void>;
  completeLesson: (lessonId: string, xpReward: number) => Promise<void>;
  recordQuizScore: (moduleId: string, scorePct: number, xpBonus: number) => Promise<void>;
  saveMentorshipBooking: (booking: Omit<MentorshipBooking, 'uid' | 'createdAt'>) => Promise<MentorshipBooking>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isGuestPreview, setIsGuestPreview] = useState(true);
  const [profile, setProfile] = useState<UserProfile>(() => createInitialGuestProfile());
  const [bookings, setBookings] = useState<MentorshipBooking[]>(() => loadGuestBookings());
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const needsEmailVerification = Boolean(firebaseUser && !firebaseUser.emailVerified);

  // Persist guest profile locally when in guest mode
  useEffect(() => {
    if (!firebaseUser || !firebaseUser.emailVerified) {
      try {
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(profile));
      } catch {
        // ignore
      }
    }
  }, [profile, firebaseUser]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        setIsGuestPreview(false);
      } else {
        setIsGuestPreview(false);
        setAuthModalOpen(true);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Ensure verified user document exists & subscribe to profile + bookings
  useEffect(() => {
    if (!authReady || !firebaseUser || !firebaseUser.emailVerified) {
      return;
    }

    const userRef = doc(db, 'users', firebaseUser.uid);
    let active = true;

    const ensureProfile = async () => {
      let snap;
      try {
        snap = await getDoc(userRef);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('client is offline') || msg.includes('unavailable')) {
          return;
        }
        handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
      }

      if (snap && !snap.exists() && active) {
        try {
          const initialName = (firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Trader').slice(0, 100);
          const initialEmail = (firebaseUser.email || 'trader@nasgod.academy').slice(0, 200);
          await setDoc(userRef, {
            uid: firebaseUser.uid,
            name: initialName,
            email: initialEmail,
            phone: '',
            country: 'Global',
            rank: 'Rookie',
            xpPoints: 0,
            completedLessons: [],
            quizScores: {},
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
        }
      }
    };

    void ensureProfile().catch(() => {
      // Structured FirestoreErrorInfo was already logged by handleFirestoreError
    });

    const unsubProfile = onSnapshot(
      userRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          setProfile({
            uid: data.uid,
            name: data.name,
            email: data.email,
            phone: data.phone || '',
            country: data.country || 'Global',
            rank: data.rank || 'Rookie',
            xpPoints: typeof data.xpPoints === 'number' ? data.xpPoints : 0,
            completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
            quizScores: data.quizScores && typeof data.quizScores === 'object' ? data.quizScores : {},
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
          });
        }
      },
      (err) => {
        handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
      }
    );

    const bookingsQuery = query(
      collection(db, 'mentorship_bookings'),
      where('uid', '==', firebaseUser.uid)
    );

    const unsubBookings = onSnapshot(
      bookingsQuery,
      (snapshot) => {
        const list: MentorshipBooking[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<MentorshipBooking, 'id'>),
        }));
        list.sort((a, b) => {
          const getMs = (val: unknown) => {
            if (val && typeof (val as { toMillis?: () => number }).toMillis === 'function') {
              return (val as { toMillis: () => number }).toMillis();
            }
            if (typeof val === 'string') return Date.parse(val) || 0;
            return 0;
          };
          return getMs(b.createdAt) - getMs(a.createdAt);
        });
        setBookings(list);
      },
      (err) => {
        handleFirestoreError(err, OperationType.LIST, 'mentorship_bookings');
      }
    );

    return () => {
      active = false;
      unsubProfile();
      unsubBookings();
    };
  }, [authReady, firebaseUser, firebaseUser?.emailVerified]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
    setAuthModalOpen(false);
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password);
    setAuthModalOpen(false);
  }, []);

  const signUpWithEmail = useCallback(async (name: string, email: string, password: string, country: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(cred.user, { displayName: name.trim().slice(0, 100) });
    await sendEmailVerification(cred.user);
    setProfile((prev) => ({
      ...prev,
      uid: cred.user.uid,
      name: name.trim().slice(0, 100),
      email: email.trim().slice(0, 200),
      country: country.trim().slice(0, 80) || 'Global',
    }));
  }, []);

  const resendVerification = useCallback(async () => {
    if (auth.currentUser && !auth.currentUser.emailVerified) {
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const refreshVerification = useCallback(async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    const updated = auth.currentUser;
    setFirebaseUser(updated ? ({ ...updated } as User) : null);
    if (updated.emailVerified) {
      setAuthModalOpen(false);
      return true;
    }
    return false;
  }, []);



  const logout = useCallback(async () => {
    await signOut(auth);
    setIsGuestPreview(true);
    setProfile(createInitialGuestProfile());
    setBookings(loadGuestBookings());
  }, []);

  const completeLesson = useCallback(
    async (lessonId: string, xpReward: number) => {
      if (profile.completedLessons.includes(lessonId)) return;

      const nextCompleted = [...profile.completedLessons, lessonId].slice(0, 50);
      const nextXp = Math.min(100000, profile.xpPoints + xpReward);
      const nextRank = computeRank(nextCompleted.length, profile.quizScores);

      if (firebaseUser && firebaseUser.emailVerified) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        try {
          await updateDoc(userRef, {
            completedLessons: nextCompleted,
            xpPoints: nextXp,
            rank: nextRank,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}`);
        }
      } else {
        setProfile((prev) => ({
          ...prev,
          completedLessons: nextCompleted,
          xpPoints: nextXp,
          rank: nextRank,
        }));
      }
    },
    [profile.completedLessons, profile.xpPoints, profile.quizScores, firebaseUser]
  );

  const recordQuizScore = useCallback(
    async (moduleId: string, scorePct: number, xpBonus: number) => {
      const safeScore = Math.max(0, Math.min(100, Math.round(scorePct)));
      const prevBest = profile.quizScores[moduleId] ?? 0;
      const nextScores = {
        ...profile.quizScores,
        [moduleId]: Math.max(prevBest, safeScore),
      };
      const earnedBonus = prevBest === 0 ? xpBonus : 0;
      const nextXp = Math.min(100000, profile.xpPoints + earnedBonus);
      const nextRank = computeRank(profile.completedLessons.length, nextScores);

      if (firebaseUser && firebaseUser.emailVerified) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        try {
          await updateDoc(userRef, {
            quizScores: nextScores,
            xpPoints: nextXp,
            rank: nextRank,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}`);
        }
      } else {
        setProfile((prev) => ({
          ...prev,
          quizScores: nextScores,
          xpPoints: nextXp,
          rank: nextRank,
        }));
      }
    },
    [profile.quizScores, profile.xpPoints, profile.completedLessons.length, firebaseUser]
  );

  const saveMentorshipBooking = useCallback(
    async (bookingInput: Omit<MentorshipBooking, 'uid' | 'createdAt'>): Promise<MentorshipBooking> => {
      const uid = firebaseUser && firebaseUser.emailVerified ? firebaseUser.uid : 'guest-preview';
      const sanitized: MentorshipBooking = {
        receiptId: bookingInput.receiptId.slice(0, 32),
        uid,
        fullName: bookingInput.fullName.trim().slice(0, 120),
        email: bookingInput.email.trim().slice(0, 200),
        phone: bookingInput.phone.trim().slice(0, 40),
        telegramOrWhatsapp: bookingInput.telegramOrWhatsapp.trim().slice(0, 80),
        country: bookingInput.country.trim().slice(0, 80),
        experienceLevel: bookingInput.experienceLevel,
        preferredSchedule: bookingInput.preferredSchedule.trim().slice(0, 200),
        paymentMethod: bookingInput.paymentMethod,
        paymentDetailsSummary: bookingInput.paymentDetailsSummary.slice(0, 160),
        amountUSD: 300,
        status: 'Verified',
        verifiedAt: bookingInput.verifiedAt || new Date().toISOString(),
      };

      if (firebaseUser && firebaseUser.emailVerified) {
        const bookingId = sanitized.receiptId;
        try {
          await setDoc(doc(db, 'mentorship_bookings', bookingId), {
            receiptId: sanitized.receiptId,
            uid: firebaseUser.uid,
            fullName: sanitized.fullName,
            email: sanitized.email,
            phone: sanitized.phone,
            telegramOrWhatsapp: sanitized.telegramOrWhatsapp,
            country: sanitized.country,
            experienceLevel: sanitized.experienceLevel,
            preferredSchedule: sanitized.preferredSchedule,
            paymentMethod: sanitized.paymentMethod,
            paymentDetailsSummary: sanitized.paymentDetailsSummary,
            amountUSD: 300,
            status: 'Verified',
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `mentorship_bookings/${bookingId}`);
        }
      } else {
        setBookings((prev) => {
          const next = [sanitized, ...prev];
          try {
            localStorage.setItem(GUEST_BOOKINGS_KEY, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
      }

      return sanitized;
    },
    [firebaseUser]
  );

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        authReady,
        isGuestPreview,
        needsEmailVerification,
        profile,
        bookings,
        authModalOpen,
        setAuthModalOpen,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        resendVerification,
        refreshVerification,
        logout,
        completeLesson,
        recordQuizScore,
        saveMentorshipBooking,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
