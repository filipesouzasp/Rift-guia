# Security Specification — RiftGuia Community Builds

## 1. Data Invariants
1. **Zero PII:** `communityBuilds` and `likes` never store email addresses, phone numbers, or real private contact details. Only the public display nickname (`authorName`, 1–40 chars) and Firebase Auth UID (`authorId`) are stored.
2. **Identity Integrity:** Creating a build requires `request.auth != null`, `request.auth.token.email_verified == true`, and `incoming().authorId == request.auth.uid`.
3. **Immutable Ownership & Timestamps:** On update, `authorId` and `createdAt` can never change. Both `createdAt` (on create) and `updatedAt` (on create/update) must equal `request.time`.
4. **Fixed Array Lengths & Types:** `coreItems` must always contain exactly 5 strings (each `<= 64` chars). `runes` must always contain exactly 4 strings (each `<= 64` chars).
5. **Valid Modes & Visibility:** `mode` must be one of `normal`, `aram`, `aaa_aram`, `arena`, `rift_rumble`, `urf`. `visibility` must equal `public`.
6. **Atomic Like Counting:** `likesCount` starts at `0` on create. Any change to `likesCount` must be `+1` or `-1` inside a Firestore batch that atomically creates or deletes `/communityBuilds/{buildId}/likes/{request.auth.uid}`.
7. **ID Hardening:** Document IDs (`buildId`, `userId`) must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` chars.
8. **Secure List Queries:** `allow list` on `/communityBuilds` explicitly checks `resource.data.visibility == 'public' || (isSignedIn() && resource.data.authorId == request.auth.uid)`. `allow list` on `/likes` explicitly checks `isSignedIn() && resource.data.userId == request.auth.uid`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with `PERMISSION_DENIED`)
1. **Unauthenticated Create:** Create `/communityBuilds/b1` with no auth token.
2. **Unverified Email Create:** Create `/communityBuilds/b1` with `email_verified: false`.
3. **Identity Spoofing:** Create `/communityBuilds/b1` as `uid: "alice"` with `authorId: "bob"`.
4. **Ghost / Shadow Field:** Create `/communityBuilds/b1` with extra field `isVerified: true`.
5. **Poisoned Document ID:** Create `/communityBuilds/<150-char-junk>` containing spaces/dots.
6. **Client-Spoofed Timestamp:** Create `/communityBuilds/b1` with `createdAt: "2020-01-01T00:00:00Z"` instead of `request.time`.
7. **Fake Initial Like Count:** Create `/communityBuilds/b1` with `likesCount: 999`.
8. **Invalid Item Array Size:** Create `/communityBuilds/b1` with `coreItems: ["gume_infinito"]` (length 1 instead of 5).
9. **Unauthorized Edit:** Update `/communityBuilds/b1` owned by `"alice"` as `"bob"` changing `title`.
10. **Non-Atomic Like Inflation:** Update `/communityBuilds/b1` incrementing `likesCount` by `+1` without creating `/likes/{uid}` in the same batch.
11. **Duplicate Like Creation:** Create `/communityBuilds/b1/likes/bob` when it already exists or without updating `likesCount`.
12. **Value Poisoning on Update:** Update `/communityBuilds/b1` as owner with `notes` exceeding 300 chars or `title` as a boolean.
