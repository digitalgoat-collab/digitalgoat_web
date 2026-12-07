# Security Specification – THE DIGITAL GOAT Firestore Rules

## 1. Data Invariants
1. **Default Deny**: All unspecified paths under `/databases/{database}/documents` are denied by default.
2. **PII Isolation**: `/enquiries/{enquiryId}` holds personal contact data (`name`, `mobile`, `email`). Public visitors can only `create` a validated enquiry with `status == 'New'`, `consentAccepted == true`, and server timestamps (`createdAt == request.time`, `updatedAt == request.time`). Reading (`get`, `list`), updating, or deleting enquiries is strictly limited to verified administrators (`isAdmin()`).
3. **Zero Unverified Admin Spoofing**: `isAdmin()` requires `request.auth != null && request.auth.token.email_verified == true` AND either the bootstrapped owner email (`sai615kutty@gmail.com`) or an existing record in `/admins/$(request.auth.uid)`.
4. **CMS Integrity**: All public showcase collections (`campaigns`, `campaignScreenshots`, `clients`, `portfolioVideos`, `portfolioCreatives`, `teamInfo`, `siteSettings`) are publicly readable (`get`, `list`), while all writes (`create`, `update`, `delete`) require `isAdmin()`, strict `isValidId()`, full schema blueprint checks (`hasAll`, `hasOnly`, type & `.size()` limits), and `affectedKeys().hasOnly(...)` on updates.
5. **Immutable Audit Timestamps**: `createdAt` is immutable on update (`incoming().createdAt == existing().createdAt`) and `updatedAt` must equal `request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated CMS Write**: Anonymous user attempts `create` on `/campaigns/camp-1` -> DENIED.
2. **Email Spoofing Attack**: Signed-in user with `email: "sai615kutty@gmail.com"` and `email_verified: false` attempts `list` on `/enquiries` -> DENIED.
3. **PII Blanket Read**: Non-admin authenticated user attempts `get` or `list` on `/enquiries/enq-1` -> DENIED.
4. **Shadow Field Injection on Enquiry**: Public visitor submits enquiry with extra ghost field `isAdmin: true` -> DENIED by `hasOnly`.
5. **Status Tampering on Enquiry Create**: Public visitor submits enquiry with `status: "Converted"` instead of `"New"` -> DENIED.
6. **Consent Bypass**: Public visitor submits enquiry with `consentAccepted: false` -> DENIED.
7. **Invalid Indian Mobile Format**: Public visitor submits `mobile: "12345"` -> DENIED by regex guard.
8. **Backdated Timestamp Spoofing**: Visitor or client sends past `createdAt` instead of `request.time` -> DENIED.
9. **Resource Poisoning via Oversized ID**: Attacker sends 250-char document ID with special characters on `/enquiries/{id}` -> DENIED by `isValidId`.
10. **Denial of Wallet Payload**: Attacker sends 50KB `companyName` string -> DENIED by `.size() <= 140`.
11. **Array Explosion on Screenshots**: Admin or attacker attempts `imageUrls` array with 25 items -> DENIED by `imageUrls.size() <= 10`.
12. **Self-Assigned Admin Escalation**: Regular signed-in user attempts `create` on `/admins/{theirUid}` -> DENIED.
