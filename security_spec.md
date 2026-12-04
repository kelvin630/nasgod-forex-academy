# NASGOD Forex Academy — Security Specification (Phase 0)

## 1. Data Invariants
1. **User Profile Privacy & Ownership**: A `users/{userId}` document contains PII (`email`, `phone`) and may only be read (`get`) or modified (`create`, `update`) by the authenticated owner (`request.auth.uid == userId`) with verified email, or an admin. Public listing of `users` is strictly forbidden.
2. **Mentorship Receipt Integrity**: A `mentorship_bookings/{bookingId}` document represents a verified `$350` USD 1-on-1 mentorship payment slip. Its `amountUSD` must equal `350`, its `status` must equal `'Verified'`, its `uid` must match `request.auth.uid`, and once created, non-admins cannot alter or delete it (terminal state locking). List queries must be scoped to `resource.data.uid == request.auth.uid` (or admin).
3. **Curriculum Read-Only Protection**: `lessons/{lessonId}` documents are publicly readable (`get`, `list`) and contain zero PII. Only an authenticated admin may create, update, or delete curriculum records.
4. **Public Reviews Isolation**: `reviews/{reviewId}` documents contain only public display names (`authorName`), country, category, rating (`1..5`), title, and comment (no email/phone PII). Authenticated verified users can create reviews attributed to their own `uid` and only delete their own reviews.
5. **Temporal Integrity**: All `createdAt` fields must equal `request.time` on creation and remain immutable on update.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated User Profile Write**: Writing to `/users/uid123` with `auth == null`.
2. **Cross-User PII Read**: Authenticated `userA` attempting `get(/users/userB)`.
3. **User List Scraping**: Non-admin attempting `list(/users)`.
4. **Shadow Field Injection on Profile**: Creating `/users/userA` with an unexpected ghost key `isAdmin: true`.
5. **Unbounded Array Exhaustion**: Updating `completedLessons` with 51+ strings or non-string items.
6. **Immutability Violation on `createdAt`**: Updating `/users/userA` while modifying `createdAt`.
7. **Forged Mentorship Amount**: Creating `/mentorship_bookings/b1` with `amountUSD: 1` instead of `350`.
8. **Mentorship Receipt Tampering**: Owner attempting `update` on an existing `Verified` booking in `/mentorship_bookings/b1`.
9. **Cross-User Booking List**: Non-admin running an unscoped `list(/mentorship_bookings)` query without matching `uid`.
10. **Spoofed Review Author**: `userA` creating a review with `uid: 'userB'`.
11. **Out-of-Bounds Review Rating**: Creating a review with `rating: 10` or `rating: 0`.
12. **Unverified Admin Email Spoof**: User with `email: 'iamkelvinamissah@gmail.com'` and `email_verified: false` attempting to write to `/lessons/l1`.
