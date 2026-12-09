# Security Specification — Care-Toon Suggestion Box & Video Catalog

## 1. Data Invariants
1. Every document created in `/suggestions/{suggestionId}` must have an alphanumeric/hyphen/underscore `suggestionId` (`<= 128` chars), non-empty `senderName` (`1..120` chars), valid `senderEmail` (`3..254` chars matching `^[^\s@]+@[^\s@]+\.[^\s@]+$`), non-empty `message` (`1..1000` chars), `language` in `['id', 'en']`, initial `status == 'new'`, and `createdAt == request.time`.
2. Public visitors may ONLY create new suggestions (`status == 'new'`) and CANNOT read, list, modify, or delete any suggestion documents (preserving PII isolation for `senderName` and `senderEmail`).
3. Only a verified administrator (`request.auth != null && request.auth.token.email_verified == true` matching `alyisekarlintang@mail.ugm.ac.id`, `medrec.projectteam@gmail.com`, or an entry in `/admins/{uid}`) can list, read, mark as `'reviewed'`, or delete suggestions, and create/update/delete `/videoCatalog/{videoId}` items.
4. Every document in `/videoCatalog/{videoId}` contains ZERO PII, must match `id == videoId`, enforce bounded strings (`titleEn`/`titleId` `1..200`, `category` `1..80`, URLs `<= 300`/`500`), bind `updatedByUid == request.auth.uid`, enforce `createdAt == request.time` on create (immutable thereafter) and `updatedAt == request.time` on create/update.
5. Public visitors have read-only access to `/videoCatalog/{videoId}` and CANNOT create, update, or delete any playlist video item.
6. No client may create, update, delete, or list documents in `/admins/{userId}`.

## 2. Dirty Dozen Adversarial Payloads
1. **Empty senderName**: `{ "senderName": "", ... }` on `/suggestions` -> Rejected (`senderName.size() >= 1`).
2. **Oversized senderName (> 120 chars)**: `senderName` of 121 chars -> Rejected (`senderName.size() <= 120`).
3. **Invalid senderEmail**: `{ "senderEmail": "bukan-email", ... }` -> Rejected (`senderEmail.matches(...)`).
4. **Oversized senderEmail (> 254 chars)**: `senderEmail` of 255 chars -> Rejected (`senderEmail.size() <= 254`).
5. **Empty or oversized message**: `message` empty or `> 1000` chars -> Rejected (`message.size() >= 1 && message.size() <= 1000`).
6. **Ghost/shadow field**: Extra `isAdmin: true` or `role: "admin"` field on `/suggestions` or `/videoCatalog` -> Rejected (`hasOnly`).
7. **Spoofed initial status**: `{ ..., "status": "reviewed" }` on `/suggestions` create -> Rejected (`status == 'new'`).
8. **Backdated client timestamp**: `{ ..., "createdAt": "2020-01-01T00:00:00Z" }` -> Rejected (`createdAt == request.time`).
9. **Visitor/Non-Admin video write**: Unauthenticated user or signed-in non-admin user trying to create/update/delete `/videoCatalog/{videoId}` -> Rejected (`isAdmin()`).
10. **ID poisoning / mismatched catalog ID**: Document ID with spaces/slashes, `> 128` chars, or `data.id != videoId` -> Rejected (`isValidId()` & `data.id == videoId`).
11. **PII leak via public/non-admin read or unverified email spoof**: Unauthenticated, non-admin, or `email_verified == false` account reading `/suggestions` or writing `/videoCatalog` -> Rejected (`isAdmin()`).
12. **Mutating immutable fields or self-promoting to `/admins/{uid}`**: Changing `createdAt`/`isCustom` on update, or writing `/admins/{uid}` -> Rejected (`incoming().createdAt == existing().createdAt` & `/admins` write `if false`).
