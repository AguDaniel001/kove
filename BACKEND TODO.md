# KOVE Backend Integration TODO

Implementation checklist derived from [`BACKEND READINESS.md`](./BACKEND%20READINESS.md) and tailored to the actual KOVE codebase.

**Status legend:** `[ ]` not started · `[~]` in progress · `[x]` complete

> Do not mark an item complete until it is implemented **and** verified. Preserve the existing UI, navigation, styling, and responsiveness throughout.

---

## 0. Codebase audit snapshot

Completed inspection of the current project. Findings drive the tasks below.

- [x] Framework and tooling identified: React 19, TypeScript, Vite 8, Tailwind CSS 4.
- [x] Path aliases confirmed: `@` → repo root, `@/lib` → `src/lib`, `@/layout` → `src/layout`.
- [x] Client state identified: one controller hook, `src/app/useAppController.ts`, using `useState` only.
- [x] Routing identified: `src/app/DashboardRoutes.tsx`, `src/app/StandaloneRoutes.tsx`, `ViewMode` in `src/types.ts`.
- [x] Hard-coded datasets identified: `src/data/*` plus feature-level `*.data.ts` files (see inventory).
- [x] Auth/role logic identified: mock signup/login flows, fake JWT strings, `UserRole = "creator" | "affiliate" | "buyer"`.
- [x] Forms identified: signup, login, create-product, settings, checkout, affiliate apply-to-promote, payout request.
- [x] Existing reusable UI identified: `src/components/ui/`, `src/components/composite/`, `src/layout/`.
- [x] Missing dependencies confirmed: no Axios, TanStack Query, React Hook Form, Zod, MSW, Vitest, React Testing Library, or Playwright.
- [x] Test coverage confirmed: none.
- [x] Environment config confirmed: `.env.example` only has Gemini/App URL variables; no `VITE_API_URL`.

### Audit risks / blockers found

- [x] **KYC is currently mandatory at signup.** *(resolved: signup collects account + role only; `SignUpKycStep` removed)*
- [x] **Auth is fully mocked.** *(resolved: `useSignUpFlow` / `useLoginFlow` call the auth services; `OTP_ACCEPT_ANY_CODE` removed)*
- [x] **No session restoration.** `currentUser` is in-memory only; a refresh logs the user out. *(fixed: `/auth/refresh` restores in mock mode and boot-time restore is wired)*
- [ ] **Business vocabulary mismatch.** The readiness doc uses **events/tickets**; the app uses **products** with `format` (Course, eBook, Music, Software, Event Ticket). Needs a confirmed mapping before service design.
- [ ] **Role ambiguity.** App has a `buyer` role; the doc defines `creator` and `affiliate` only. Confirm whether buyers are a role or just customers.
- [~] **Payment is simulated.** Checkout uses a timeout and fake card defaults; confirm Paystack (or other provider) contract. *(now calls `initialize` + `verify`; prefilled card data still local)*

### Feature inventory to migrate

| Feature | Current location | Mock data source | Target service/hook area |
|---|---|---|---|
| Registration + OTP | `src/pages/sign-up-page/`, `src/components/sections/auth/signup/` | `useSignUpFlow`, `useSignUpOtp`, `auth.data.ts` | `features/auth` |
| Login + OTP | `src/pages/login-page/`, `src/components/sections/auth/login/` | `useLoginFlow` | `features/auth` |
| Current user / session | `src/app/useAppController.ts` | in-memory `AuthUser` | `features/auth`, `features/users` |
| Profile & preferences | `src/pages/settings-view/` | `useSettingsState`, `settings.data.ts` | `features/users` |
| Creator studio | `src/pages/creator-studio/`, `src/components/sections/creator/` | `creator.data.ts`, `Products` | `features/creator` |
| Affiliate dashboard | `src/pages/affiliate-dashboard/`, `src/components/sections/affiliate/` | `affiliate.data.ts`, `applications` | `features/affiliate` |
| Products (events/tickets) | `src/pages/marketplace/`, `src/pages/product-detail/`, `src/components/create-product-modal/` | `src/data/products*`, `createProduct.data.ts` | `features/products` |
| Affiliate applications / campaigns | `src/pages/marketplace/components/ApplyToPromoteModal.tsx` | `applications.data.ts` | `features/affiliate` |
| Promotional links / tracking | `src/pages/tracking-links-view/` | hard-coded referral URL | `features/tracking` |
| Commissions / earnings | `src/components/sections/affiliate/` | `applications.data.ts`, `affiliate.data.ts` | `features/affiliate` |
| Payouts | affiliate payout modal/sections, creator payouts | `affiliate.data.ts` | `features/payouts` |
| Checkout / purchases | `src/pages/checkout-view/` | simulated | `features/checkout` |
| Buyer library | `src/pages/buyer-library/` | `library.data.ts` | `features/library` |
| Notifications | `src/pages/notifications-view/` | `src/data/notifications.ts` | `features/notifications` |
| KYC | `SignUpKycStep` (inside signup) | none | `features/kyc` (new, deferred) |
| Plans / subscription | `CreateProductModal`, `CreatorPlanModal` | `createProduct.data.ts` | `features/creator` |
| Invitations | not wired to UI | `invitations.data.ts` | `features/affiliate` |

---

## 1. Decisions to confirm before implementation

- [ ] Agree the API response envelope (`success`, `message`, `data`, `errors`) with the backend.
- [ ] Agree auth strategy: httpOnly refresh cookie vs. bearer token; define where access tokens live.
- [ ] Confirm role model (`creator`, `affiliate`, optional `buyer`).
- [ ] Confirm terminology: are products the same domain object as events/tickets, or separate resources?
- [ ] Confirm which actions require KYC (create product, publish, join campaign, withdraw).
- [ ] Confirm OTP delivery provider and whether email or phone (or both) is primary.
- [ ] Confirm payment provider and webhook/verification flow.
- [ ] Confirm KYC provider and required fields per role.

---

## 2. Phase 1 — Dependencies and architecture setup

> **Progress note:** all Phase 1 items are implemented and verified. The
> dependency tree installs cleanly and `tsc --noEmit` plus `vite build` both
> pass (verified on a Node 22 environment, Vite 8.3.5).

### Dependencies

- [x] Install runtime deps: `axios`, `@tanstack/react-query`, `react-hook-form`, `zod`, `@hookform/resolvers`. (verified in `node_modules`)
- [x] Install dev/test deps: `msw`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, `@playwright/test`. (verified in `node_modules`)
- [x] Add scripts: `test`, `test:ui`, `test:e2e`, `msw:init` (as applicable). (present in `package.json`)

### Environment

- [x] Add `VITE_API_URL` to `.env.example` (e.g. `VITE_API_URL=/api/v1`).
- [x] Add a mock toggle (e.g. `VITE_USE_MOCKS=true`) and document it.
- [x] Extend `src/config.ts` to read typed env values; keep existing `AUTH_GATES_ENABLED` / `OTP_ACCEPT_ANY_CODE` only until real auth lands, then remove.
- [x] Ensure no secrets are exposed via `VITE_*`.

### Core architecture

- [x] Create centralized Axios client in `src/lib/axios.ts` (base URL, timeout, JSON + multipart support).
- [x] Add request interceptor for auth and response interceptor for normalized errors and 401/session-expiry handling.
- [x] Create `src/lib/query-client.ts` and a `QueryClientProvider` (e.g. `src/app/providers/AppProviders.tsx`).
- [x] Create shared API types `src/types/api.types.ts` (`ApiResponse`, `ApiError`, `Paginated<T>`).
- [x] Create shared/common types `src/types/common.types.ts`.
- [x] Create a centralized query-key registry (`src/lib/query/keys.ts`).
- [x] Add a reusable normalized error mapper and toast integration.
- [x] Establish the feature folder convention under `src/features/<domain>/{components,hooks,services,schemas,types}`.
- [x] Document that components must never call the API directly.

---

## 3. Phase 2 — Authentication, session, and users

> **Progress note:** the API layer and UI cutover are implemented. Signup and
> login use the feature services; MSW handlers back them in dev. Refresh-on-boot
> now restores the session in mock mode (stand-in refresh cookie) and new mock
> accounts persist across reloads.

### Services, schemas, types

- [~] Create `features/auth/types` (`LoginPayload`, `RegisterPayload`, `AuthSession`, `AuthUser` aligned with backend).
- [~] Create `features/auth/schemas` (`loginSchema`, `registerSchema`, `forgotPasswordSchema`, `resetPasswordSchema`, `otpSchema`).
- [~] Create `features/auth/services/auth.service.ts` for `/auth/register`, `/login`, `/logout`, `/refresh`, `/me`, `/forgot-password`, `/reset-password`.
- [~] Create `features/users/services/user.service.ts` for get/update profile.
- [~] Create `features/users/schemas` (`profileSchema`, `publicProfileSchema`, `preferencesSchema`).

### Hooks

- [~] `useRegister`, `useLogin`, `useLogout`, `useVerifyOtp`, `useResendOtp`.
- [~] `useCurrentUser` with query key `["auth", "me"]`.
- [x] `useRestoreSession` / refresh-on-boot handling. *(wired in `useAppController`; `/auth/refresh` succeeds in mock mode)*
- [~] `useForgotPassword`, `useResetPassword`.
- [~] `useUpdateProfile` with cache invalidation of `["auth", "me"]` and `["users", "profile"]`.

### Integration

- [x] Replace fabricated `AuthUser` objects in `useSignUpFlow` / `useLoginFlow` with service calls. *(register → verify OTP / email login; token stored in memory via `applyAuthSession`)*
- [~] Remove `OTP_ACCEPT_ANY_CODE` and fake JWT creation paths. *(flag removed; the unused `auth-modal` still fabricates a demo user but is never opened by the app shell)*
- [x] Persist session according to agreed strategy; restore on app start. *(access token in memory; mock refresh marker in `localStorage` stands in for the httpOnly refresh cookie; mock accounts created in-app are persisted across reloads)*
- [~] Handle 401, expired session, suspended account, and unauthorized errors centrally. (401 + normalized errors + session-expired event in `src/lib/axios.ts`)
- [x] Keep role-based redirects (`creator` → creator studio, `affiliate` → affiliate dashboard). *(existing logic untouched)*
- [x] Preserve all existing auth UI and copy; add loading/error states only.

---

## 4. Phase 3 — Deferred KYC and separate payouts (critical)

### Registration cleanup

- [x] Remove KYC from registration: drop `SignUpKycStep` from the signup flow and step 4 from `SIGNUP_STEP_LABELS` / progress. *(verified: signup has only Account → OTP → Role; no KYC step exists)*
- [x] Registration must collect only account fields + role (no BVN, no bank details, no documents). *(verified in `useSignUpFlow` / `SignUpAccountStep`)*
- [x] After signup + OTP, send users straight to their dashboard. *(existing `handleSignUpSuccess` redirects by role)*
- [x] Remove bank/BVN state from `useSignUpFlow` and `auth.data.ts` banks list where no longer needed. *(removed unused `SIGNUP_BANKS`)*

### KYC feature

- [x] Create `features/kyc` with status types: `not_started | draft | pending | approved | rejected | requires_action`.
- [x] Create `kyc.service.ts` for status, start, save draft, submit, upload document, result, resubmit.
- [x] Create separate creator and affiliate KYC schemas.
- [x] Create `useKYCStatus` (`["kyc", "status"]`), `useKYCDraft`, `useSaveKYCDraft`, `useSubmitKYC`, `useUploadKYCDocument`. (plus `useStartKYC`, `useResubmitKYC`)
- [x] Build/repurpose KYC screens using existing design-system components. (`KycModal` + `KycForm`)
- [x] Implement draft save/resume using the backend (never sensitive localStorage). (`KycModal` loads `useKYCDraft` and saves via `useSaveKYCDraft`; store is UI-only)
- [x] Use `FormData` for document uploads. (`kycService.uploadDocument` → `apiUpload`; modal uploads before submit)
- [x] Implement status-aware UX: incomplete prompt, pending state, rejected reason + resubmit, approved update.
- [~] Add contextual, non-aggressive verification prompts in the dashboard/sidebar. (`KycBanner` on creator + affiliate dashboards; sidebar pending)
- [ ] Enforce action-level KYC gating per confirmed policy.
- [x] Add security guardrails: no BVN/bank in localStorage or logs; synthetic mock data only. *(verified: `features/kyc/store.ts` is memory-only)*

### Payout setup (separate from identity)

- [~] Create `features/payouts` with bank-account schema and service.
- [x] Add payout account CRUD + verification endpoints/hooks.
- [x] Add payout history + withdrawal request hooks.
- [x] Keep identity verification and payout setup as independent workflows in the UI. *(payout modal creates/reuses an account without touching KYC state)*

---

## 5. Phase 4 — Feature API integration

For each domain: types → schemas → service → hooks → mock handlers → wire UI.

### Products (events/tickets)

- [x] Types for product/event and ticket type per agreed contract.
- [x] `product.service.ts`: list, get, create, update, delete, publish, file/cover upload.
- [x] `ticket.service.ts` if tickets are separate resources.
- [x] Schemas: `createProductSchema`, `updateProductSchema`, `ticketTypeSchema`, upload validation.
- [x] Hooks: `useProducts`, `useProduct`, `useCreateProduct`, `useUpdateProduct`, `useDeleteProduct` (+ publish & ticket hooks).
- [x] Migrate `Marketplace`, `ProductDetail`, `CreateProductModal`, `CreatorProductsSection`. *(controller supplies API products; create-product posts through `useCreateProduct`)*

### Affiliate applications / campaigns

- [x] `affiliate.service.ts`: profile, available campaigns, apply, application list/status, invitations, commissions.
- [x] Schemas for apply-to-promote and affiliate profile.
- [x] Hooks: `useAffiliateProfile`, `useAvailableCampaigns`, `useApplications`, `useApplyToCampaign` (+ invitations & commissions).
- [x] Migrate `Marketplace` apply flow and `AffiliateDashboard`. *(apply uses `useApplyToCampaign`; dashboard applications come from the API query)*
- [x] Replace `applications.data.ts` and `affiliates.data.ts` usage. *(no remaining imports)*

### Promotional links / tracking

- [x] `tracking.service.ts`: generate link, list links, referral stats/clicks/conversions.
- [x] Types + query keys (`["affiliate", "links"]`).
- [x] Hooks: `useReferralLinks`, `useCreateReferralLink`.
- [ ] Migrate `TrackingLinksView` off the hard-coded `referralUrl`.
- [ ] Keep QR modal; feed it real link data.

### Payouts and commissions

- [x] Wire payout account, history, and withdrawal request to services. *(creator + affiliate dashboards read balance/history from the API; the payout modal creates/reuses an account and posts a withdrawal)*
- [~] Replace `INITIAL_AFFILIATE_PAYOUT_HISTORY`, fee/tariff logic assumptions with backend-provided values where applicable. *(history now API-driven; tiered fee helper remains and is mirrored by the mock backend)*
- [x] Invalidate balances and history after successful withdrawal. *(`useRequestWithdrawal` updates the balance cache and invalidates history)*

### Checkout / purchases / library

- [~] Define checkout/purchase contract with payment provider. *(Initial contract in `features/checkout/types`; provider TBD.)*
- [x] `checkout.service.ts` + purchase mutation; `library.service.ts` for owned items.
- [~] Replace simulated `handlePay` and default card data. *(handlePay now calls `initialize` + `verify`; prefilled card fields remain UI-only)*
- [x] Migrate `CheckoutView` and `BuyerLibrary`; keep UI.

### Notifications

- [x] `notification.service.ts` + `useNotifications`, `useMarkNotificationRead`, `useMarkAllRead`.
- [x] Remove `src/data/notifications.ts` from controller.

### Plans / invitations

- [x] `useCreatorPlan` / subscription service if plans are backend-owned.
- [~] Wire invitations if the feature is kept; otherwise delete dead data. *(Affiliate invitation service/hooks ready; UI not migrated.)*

> Phase 4 API/hook layer is in place for products, tickets, affiliate, tracking, checkout, library, notifications, creator plans, KYC, and payouts. The controller, checkout, KYC, and payout sub-flows now use these hooks; page-level loading/empty states remain.


---

## 6. Phase 5 — Forms: React Hook Form + Zod

- [ ] Signup (account) → `registerSchema` + `zodResolver`.
- [ ] Login (email/password and phone/OTP) → schemas + hooks.
- [ ] Create product → `createProductSchema`; use `Controller` for `DaSelect` and custom uploads.
- [ ] Settings profile / public profile / preferences → schemas.
- [x] Checkout customer + payment → schemas.
- [ ] Affiliate apply-to-promote → schema.
- [ ] Payout request → schema; validate against available balance.
- [ ] KYC (creator/affiliate) → role-specific schemas.
- [ ] Payout account setup → bank account schema.
- [ ] Display field-level and server-side errors consistently.
- [ ] Handle pending submissions and prevent duplicate submits.
- [ ] Preserve entered values where appropriate; remove duplicated manual validation.

---

## 7. Phase 6 — MSW mock API

- [x] Initialize MSW and `src/mocks/browser.ts`. *(worker copied to `public/mockServiceWorker.js`; re-run `npm run msw:init` after a fresh install.)*
- [x] Start the worker conditionally in `src/main.tsx` when mocks are enabled. *(`USE_MOCKS` defaults to `import.meta.env.DEV`.)*
- [x] Handlers per domain: auth, users, kyc, creator, affiliate, products, tickets, campaigns, links, payouts, checkout, library, notifications.
- [~] Move seed data from `src/data/*` into `src/mocks/data/*` (synthetic only). *(synthetic seeds live in `src/mocks/db.ts`; `src/data/*` not yet removed)*
- [x] Add persistent in-memory mock state for creates/updates/deletes during a session. *(`src/mocks/db.ts`)*
- [~] Simulate success, validation errors, 401, 403, 404, pending/approved/rejected KYC, network failure, empty datasets, pagination, and delays. *(success, 401, 404, 422, pending KYC, pagination and delays implemented; 403/network-failure/empty-set toggles pending)*
- [x] Create synthetic creator and affiliate accounts. *(`creator@kove.test`, `affiliate@kove.test`, `buyer@kove.test`; password `password`)*
- [x] Ensure all app requests still go through the service layer in mock mode. *(handlers mirror the service endpoints; UI cutover next)*

> Mock accounts: `creator@kove.test`, `affiliate@kove.test`, `buyer@kove.test` (password `password`) and `tayo@kove.network` (password `password123`). OTP is `123456` (any 6-digit code works). Mocks default to on in `vite dev`; set `VITE_USE_MOCKS=false` to disable. If `public/mockServiceWorker.js` is missing after a fresh install, run `npm run msw:init`. Mock sessions survive reload via a `localStorage` refresh marker; logout clears it.

---

## 8. Phase 7 — Remove hard-coded data and wire pages

> **Progress note:** `useAppController` now sources products, campaigns,
> applications, affiliate profile, notifications, library, and creator plan from
> feature hooks, and routes actions through mutations (apply, create product,
> profile update, notification read, plan changes, logout). Checkout now calls
> `initialize` + `verify`; guest purchases are mirrored into local state only.
> Creator/affiliate payout requests now post through the payouts service. KYC
> status/draft/submit and document upload now use the KYC hooks; the store only
> tracks modal open/role. Full page-level loading/empty states remain.

- [x] Remove direct imports of `src/data/*` from components, pages, and controller.
- [x] Replace `useAppController` mock mutations with query/mutation hooks (or reduce it to UI orchestration only).
- [~] Migrate each page/component in the inventory to API-driven props/hooks. *(controller, checkout, KYC, and payout cutovers done; page-level states pending)*
- [~] Remove/retire obsolete `*.data.ts` files once mocks own the fixtures. *(imports removed; files not yet deleted)*
- [ ] Add consistent loading, empty, and error states to every data surface.
- [~] Verify role-based navigation and access restrictions.

---

## 9. Phase 8 — Testing and QA

### Setup

- [ ] Configure Vitest + jsdom + React Testing Library.
- [ ] Add `@testing-library/jest-dom` setup file.
- [ ] Configure Playwright.

### Tests

- [ ] Registration and login (both roles).
- [ ] OTP verify/resend and failure paths.
- [ ] Session restoration and logout.
- [ ] Profile updates.
- [ ] KYC deferral after registration.
- [ ] Start/save/resume/submit KYC.
- [ ] KYC pending, approved, rejected, requires-action states.
- [ ] Payout setup separate from KYC.
- [ ] Product CRUD and file upload.
- [ ] Affiliate apply, tracking links, commissions, payouts.
- [ ] Checkout and library.
- [ ] Validation errors, API failures, loading and empty states.
- [ ] Role-based navigation and restrictions.
- [ ] App behavior with mocks disabled.

### Quality gates

- [x] `tsc --noEmit` passes. *(verified: 0 errors after fixing mock-layer typings)*
- [x] `vite build` passes. *(verified: `vite v8.3.5`, 2276 modules, ~21s; only chunk-size warning)*
- [ ] No new console errors; no regressions in existing UI.

---

## 10. Phase 9 — Documentation and handoff

- [ ] Create `docs/API-CONTRACT.md` covering auth, users, creators, affiliates, KYC, payouts, products/events, tickets, campaigns, links, checkout, library, notifications.
- [ ] For each endpoint: method, route, payload, response, auth, role permissions, errors, pagination, file uploads.
- [ ] Identify assumptions needing backend confirmation.
- [ ] Document env vars and mock vs. real mode switching.
- [ ] Summarize completed work and outstanding issues.

---

## 11. Definition of done (adapted acceptance criteria)

- [ ] Existing UI, navigation, and responsive behavior remain intact.
- [ ] Hard-coded datasets are replaced with API-driven data.
- [ ] All forms use centralized schemas and consistent submission patterns.
- [ ] All API calls go through the service layer.
- [ ] Mock endpoints behave like real backend endpoints.
- [ ] Creator and affiliate workflows both work.
- [ ] Users can register and reach their dashboard without KYC.
- [ ] KYC can be started, saved, submitted, and resumed independently.
- [ ] Payout setup is separate from registration and identity verification.
- [ ] Action-level verification requirements are respected.
- [ ] CRUD works against the mock API.
- [ ] API contracts are documented for backend handoff.
- [ ] Switching from mock to real API requires no UI rewrite.

---

## 12. Notes / open questions

- Events/tickets vs. products terminology must be resolved early; it affects service and folder names.
- Decide whether `buyer` is a first-class role or an unauthenticated customer flow.
- Confirm whether plans/subscriptions are backend-owned or remain local prototype state.
- Confirm KYC gating policy per action before implementing restrictions.
- Payment and KYC provider selection may change payload and webhook design.
