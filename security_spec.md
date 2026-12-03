# MythosForge Cloud Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny:** Any path not explicitly matched is denied (`allow read, write: if false`).
2. **Verified Identity:** All write operations require `request.auth != null && request.auth.token.email_verified == true`.
3. **PII Isolation:** Emails are stored exclusively under `/users/{userId}/private/account`, readable and writable only by `userId == request.auth.uid` (or verified admin). Public profile documents under `/users/{userId}` forbid `email` and `role`/`isAdmin` fields.
4. **Private Character Isolation + Scoped DM Sharing:** Full character sheets under `/characters/{characterId}` are readable/writable only by `ownerUid == request.auth.uid`, with optional scoped read + combat-field-only update (`hp`, `conditions`, `inventory`, `weapons`, `goldPieces`, `heroPoints`, `experiencePoints`) for DM UIDs listed in `sharedWithDmUids` (bounded `<= 10`). `portraitUrl` and user `photoURL` must match `isSafeImageUrl` (`https://`, `/images/...`, or `data:image/*` base64, `<= 512` chars).
5. **Campaign Role Integrity & Secret Isolation:**
   - Only `dmUid` can create/delete campaigns, update `experienceProgression`, or read/write `/campaigns/{campaignId}/private/dm` (which isolates secret `inviteCode` and hidden `onDeckMonsters`).
   - `/campaignInvites/{inviteCode}` permits exact-key `get` for signed-in users and forbids `list` (`allow list: if false`) to prevent scraping.
   - Players joining via invite code can only create `/campaigns/{campaignId}/members/{uid}` with `role == 'player'` and a valid `inviteCode` matching `/campaigns/{campaignId}/private/dm`.
   - Updating `/campaigns/{campaignId}` `memberUids`/`players` as a player requires atomic `existsAfter(/campaigns/{campaignId}/members/{uid})` and forbids removing the DM or other members.
6. **Tactical Map Ownership & Fog-Free Reveal:** Only `ownerUid` can create, edit, or delete `/maps/{mapId}`. Joined campaign players (`request.auth.uid in resource.data.memberUids`) can only read maps when `visibleToPlayers == true`.
7. **Tiered Combat Room Permissions & Hidden DM Deck:**
   - Verified DM (`ownerUid == request.auth.uid`) controls map loading, terrain, fog of war, AoE templates, initiative, round advancement, and `/combatRooms/{roomId}/dmState/deck`.
   - Verified Players (`request.auth.uid in existing().memberUids`) can ONLY update `['tokens', 'rollLog', 'updatedAt']` on `/combatRooms/{roomId}` and can NEVER read or write `/combatRooms/{roomId}/dmState/deck`.
   - Presence docs under `/combatRooms/{roomId}/presence/{memberUid}` enforce `role == 'GM'` ONLY when `memberUid == room.ownerUid`.
8. **Community Homebrew Anti-Stuffing:** Public reads require `isPublic == true`. Only the author can edit or delete an entry; community upvotes can only modify `['upvotes', 'upvotedBy', 'updatedAt']` by exactly `+1` or `-1` for the caller's own UID.
9. **Terminal State Locking, Immortal Fields & Server Timestamps:** Archived campaigns cannot be modified by non-admins; `createdAt`, `uid`, `ownerUid`, `dmUid`, `authorUid`, and `id` are immutable; `createdAt` and `updatedAt` must equal `request.time`.
10. **Secure List Queries:** Every `allow list` validates `resource.data` directly with ZERO `get()`/`exists()` lookups.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Private Read:** `GET /characters/char_1` with `auth = null`.
2. **PII Cross-User Read:** `GET /users/uid_victim/private/account` signed in as `uid_attacker`.
3. **Identity Spoofing on Create:** `CREATE /characters/char_1` with `{ ownerUid: "uid_victim", ... }` as `uid_attacker`.
4. **Shadow Field Injection:** `CREATE /users/uid_attacker` with extra ghost field `{ isAdmin: true }`.
5. **Unverified Email Admin Spoof:** `GET /characters/char_1` with `email: "engineerdomel@gmail.com"` and `email_verified: false`.
6. **ID Poisoning:** `CREATE /maps/<200-char-invalid-id!@#>` attempting oversized/invalid path ID.
7. **Self-Assigned DM Role Escalation:** `CREATE /campaigns/camp_1/members/uid_attacker` with `{ role: "dm", inviteCode: "VALID-1234" }` as non-DM.
8. **Player Fog-of-War / Terrain Tampering:** `UPDATE /combatRooms/room_1` changing `fog` or `playersCanViewMap` as a joined player (`uid != ownerUid`).
9. **Hidden DM Monster Deck Leak:** `GET /combatRooms/room_1/dmState/deck` or `GET /campaigns/camp_1/private/dm` as a joined player.
10. **Invite Code Scraping:** `LIST /campaignInvites` attempting to enumerate all active campaign invite codes.
11. **Homebrew Upvote Stuffing:** `UPDATE /homebrew/hb_1` setting `upvotes: existing + 50` or forging another user's UID in `upvotedBy`.
12. **Blanket List Scraping & Value Poisoning:** `LIST /characters` without owner/shared DM filter, or `UPDATE /characters/char_1` setting `name` to a 5,000-character string or non-server timestamp.
