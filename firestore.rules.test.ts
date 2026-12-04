/**
 * Payload-First Security TDD specification for NASGOD Forex Academy Firestore rules.
 * Defines the 12 adversarial "Dirty Dozen" test payloads verified against firestore.rules.
 */

export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expectedOutcome: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
  notes: string;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated profile write',
    collection: 'users/uid123',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'uid123', name: 'Anon', email: 'a@b.com', rank: 'Rookie', xpPoints: 0, completedLessons: [], quizScores: {} },
    notes: 'Rejected by isVerifiedUser() & isOwner(userId).',
  },
  {
    id: 2,
    name: 'Cross-user PII read',
    collection: 'users/userB',
    operation: 'get',
    expectedOutcome: 'PERMISSION_DENIED',
    notes: 'Authenticated userA cannot read userB document containing email/phone.',
  },
  {
    id: 3,
    name: 'User collection scraping',
    collection: 'users',
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
    notes: 'Non-admin list on /users is blocked.',
  },
  {
    id: 4,
    name: 'Shadow field injection on profile',
    collection: 'users/userA',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'userA', name: 'Trader', email: 't@example.com', rank: 'Rookie', xpPoints: 0, completedLessons: [], quizScores: {}, isAdmin: true },
    notes: 'Blocked by data.keys().hasOnly(...) in isValidUserProfile.',
  },
  {
    id: 5,
    name: 'Unbounded array exhaustion',
    collection: 'users/userA',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { completedLessons: Array.from({ length: 55 }, (_, i) => `lesson-${i}`) },
    notes: 'Blocked by data.completedLessons.size() <= 50.',
  },
  {
    id: 6,
    name: 'Immutable createdAt tampering',
    collection: 'users/userA',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    notes: 'Blocked by incoming().createdAt == existing().createdAt and affectedKeys().hasOnly().',
  },
  {
    id: 7,
    name: 'Forged mentorship amount ($1 instead of $350)',
    collection: 'mentorship_bookings/booking1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { amountUSD: 1, status: 'Verified', paymentMethod: 'Card' },
    notes: 'Blocked by data.amountUSD == 350.',
  },
  {
    id: 8,
    name: 'Mentorship receipt tampering after verification',
    collection: 'mentorship_bookings/booking1',
    operation: 'update',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { fullName: 'Changed Name' },
    notes: 'Terminal Verified receipts only modifiable by admin.',
  },
  {
    id: 9,
    name: 'Unscoped mentorship bookings list query',
    collection: 'mentorship_bookings',
    operation: 'list',
    expectedOutcome: 'PERMISSION_DENIED',
    notes: 'Enforces resource.data.uid == request.auth.uid in allow list.',
  },
  {
    id: 10,
    name: 'Spoofed review author UID',
    collection: 'reviews/rev1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { uid: 'victimUid', authorName: 'Fake', rating: 5 },
    notes: 'Blocked by incoming().uid == request.auth.uid.',
  },
  {
    id: 11,
    name: 'Out-of-bounds review rating',
    collection: 'reviews/rev1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    payload: { rating: 10 },
    notes: 'Blocked by data.rating >= 1 && data.rating <= 5.',
  },
  {
    id: 12,
    name: 'Unverified email admin spoofing',
    collection: 'lessons/mod1-l1',
    operation: 'create',
    expectedOutcome: 'PERMISSION_DENIED',
    notes: 'Blocked by request.auth.token.email_verified == true inside isAdmin().',
  },
];
