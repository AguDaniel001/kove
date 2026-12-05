# Backend Integration Readiness & API Architecture

## AI Agent Implementation Instructions

### 1. Project Objective

Prepare the existing React + TypeScript application for seamless backend integration.

The application has already been designed and refactored. Your responsibility is to inspect the existing codebase and implement a structured, scalable and maintainable frontend architecture that supports real API consumption.

The application must operate independently using a mock API during development while maintaining the same service contracts expected from the eventual production backend.

The primary objective is to ensure that connecting a real backend later does not require rewriting existing UI components, forms, pages or application logic.

**Important:** This is an implementation task, not a redesign task.

Preserve the existing UI, styling, layouts, components, navigation, responsiveness and established user experience.

---

## 2. Implementation Principles

Follow these architectural principles throughout the project:

- Feature-based architecture.
- Separation of presentation and business logic.
- Centralized API communication.
- Reusable CRUD operations.
- Type-safe request and response contracts.
- Schema-based form validation.
- Centralized error handling.
- Mock API implementation.
- Consistent loading, success, empty and error states.
- Clear documentation for backend integration.

Avoid unnecessary abstractions, duplicated logic and introducing libraries without a clear purpose.

Do not introduce traditional MVC architecture unnecessarily. Use a service-based frontend architecture with dedicated hooks, schemas, types and components.

---

## 3. Required Technology Stack

Use the following libraries where they are not already present:

| Responsibility | Technology |
|---|---|
| Frontend | Existing React application |
| Language | TypeScript |
| Form management | React Hook Form |
| Validation | Zod |
| Form integration | @hookform/resolvers |
| Server state | TanStack Query |
| HTTP client | Axios |
| API mocking | Mock Service Worker (MSW) |
| Client-side global state | Existing solution or Zustand when necessary |
| Unit testing | Vitest |
| Component testing | React Testing Library |
| End-to-end testing | Playwright |
| API documentation | OpenAPI / Swagger |

Do not replace existing libraries that already serve these responsibilities effectively without a valid technical reason.

---

## 4. Application Architecture

Organize the application around its existing features.

Use the following as the architectural reference, adapting it to the existing project structure:

src/
- app/
  - providers/
  - routes/
- components/
  - ui/
  - shared/
  - forms/
- features/
  - auth/
    - components/
    - hooks/
    - services/
    - schemas/
    - types/
  - users/
    - components/
    - hooks/
    - services/
    - schemas/
    - types/
  - creator/
    - components/
    - hooks/
    - services/
    - schemas/
    - types/
  - affiliate/
    - components/
    - hooks/
    - services/
    - schemas/
    - types/
  - kyc/
    - components/
    - hooks/
    - services/
    - schemas/
    - types/
  - events/
    - components/
    - hooks/
    - services/
    - schemas/
    - types/
  - tickets/
    - components/
    - hooks/
    - services/
    - schemas/
    - types/
- lib/
  - axios.ts
  - query-client.ts
  - utils.ts
- mocks/
  - browser.ts
  - handlers/
  - data/
- types/
  - api.types.ts
  - common.types.ts

The structure is a guideline, not a reason to unnecessarily restructure working code.

### Architectural responsibilities

**Components**
- Display information.
- Handle user interactions.
- Render loading, empty and error states.
- Avoid direct API communication.

**Schemas**
- Define validation rules using Zod.
- Provide reusable validation schemas.
- Support TypeScript type inference.

**Types**
- Define request payloads.
- Define response structures.
- Define application entities and status types.

**Services**
- Handle API requests.
- Encapsulate HTTP communication.
- Provide reusable CRUD operations.

**Hooks**
- Encapsulate TanStack Query queries and mutations.
- Expose loading, error and success states.
- Handle query invalidation where appropriate.

**Mock handlers**
- Simulate real backend endpoints.
- Return realistic responses.
- Simulate success and failure scenarios.

---

## 5. Authentication and Registration

Implement a centralized authentication architecture.

Required operations:

- User registration.
- Login.
- Logout.
- Current authenticated user.
- Session restoration.
- Password recovery.
- Password reset.
- Session expiration handling.
- Authentication error handling.

Suggested endpoints:

| Method | Endpoint |
|---|---|
| POST | /auth/register |
| POST | /auth/login |
| POST | /auth/logout |
| POST | /auth/refresh |
| GET | /auth/me |
| POST | /auth/forgot-password |
| POST | /auth/reset-password |

### User registration requirements

Registration should collect only the information necessary to create an account.

Do not require BVN, bank account information, identity documents or other sensitive KYC information during initial registration.

Users should be able to:

1. Create an account.
2. Select their account type.
3. Verify their email where required.
4. Sign in.
5. Access their appropriate dashboard.
6. Explore the platform.
7. Complete their KYC later.

Do not block basic account access because KYC has not been completed.

---

## 6. User Roles and Account Types

The platform supports two primary user categories:

- Creator
- Affiliate

Both account types should share the same authentication infrastructure while maintaining their respective profiles, permissions, onboarding workflows and dashboards.

Use explicit role definitions.

Example:

type UserRole = "creator" | "affiliate";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: "active" | "pending" | "suspended";
  emailVerified: boolean;
  kycStatus:
    | "not_started"
    | "pending"
    | "approved"
    | "rejected";
};

These are proposed frontend types. Adjust them to the existing product requirements and agreed backend contract.

### Creator capabilities

- Manage creator profile.
- Create and manage events.
- Create and manage ticket types.
- View event performance.
- Manage affiliate promotions.
- View sales and transactions.
- Access relevant analytics.

### Affiliate capabilities

- Manage affiliate profile.
- Discover available campaigns and events.
- Generate promotional links.
- Track referrals and conversions.
- View commissions.
- Monitor payout information.

The frontend must display the appropriate interface based on the authenticated user's role.

Actual authorization must always be enforced by the backend.

---

## 7. Critical Requirement: Deferred KYC Onboarding

This is a core business requirement and must be implemented carefully.

**KYC must not be mandatory during initial account registration.**

Users may be uncomfortable submitting their BVN, bank details or identity documents before they understand the platform and trust its services.

Therefore, separate account creation from identity verification and payout setup.

### 7.1 Registration and KYC must be separate processes

The initial registration process should not contain:

- BVN collection.
- Bank account details.
- Government-issued identity documents.
- Identity verification uploads.
- Payout verification requirements.

Only collect these details when the user explicitly enters the relevant verification process or attempts an action that requires verification.

### 7.2 Progressive onboarding

The intended user journey is:

Registration
→ Account creation
→ Email verification (where applicable)
→ Dashboard access
→ Platform exploration
→ KYC prompt when relevant
→ KYC submission
→ Verification review
→ Approval or rejection

Users should not be forced through the entire onboarding process immediately after signing up.

### 7.3 KYC status management

Implement a centralized KYC status system.

Suggested statuses:

- `not_started`: User has not initiated verification.
- `draft`: User has started but not submitted verification.
- `pending`: Verification has been submitted and is awaiting review.
- `approved`: Verification has been approved.
- `rejected`: Verification has been rejected.
- `requires_action`: Additional information or correction is required.

KYC status must come from the backend in production.

### 7.4 Separate identity verification from payout setup

Do not treat KYC and bank account setup as the same operation.

Implement them as separate concerns:

**Identity verification**
- Personal information.
- Date of birth where required.
- BVN or other accepted verification identifier.
- Identity document information.
- Verification document uploads.
- Verification status.

**Payout setup**
- Account holder name.
- Bank selection.
- Bank account number.
- Account verification.
- Payout eligibility.

The exact information required must follow the platform's compliance and payment-provider requirements.

Never assume every KYC submission requires every possible identity field.

### 7.5 Role-specific verification

Support separate verification workflows for creators and affiliates.

A creator may have additional business verification requirements, while an affiliate may have a simpler individual verification process.

Do not force both roles to share identical KYC forms unless the business requirements explicitly demand it.

### 7.6 Feature-based verification requirements

KYC requirements should be enforced according to the action being performed, not merely the existence of an account.

Examples of potential restrictions:

| Platform action | KYC requirement |
|---|---|
| Create an account | Not required |
| Sign in | Not required |
| View dashboard | Not required |
| Explore platform | Not required |
| Update basic profile | Not required |
| Create an event | Based on agreed creator policy |
| Publish an event | Based on agreed verification policy |
| Join promotional campaigns | Based on agreed affiliate policy |
| Receive payouts | Required verification and payout setup |
| Withdraw commissions | Required verification and payout setup |

These are proposed product rules, not assumptions about legal requirements.

Document any unclear restriction rather than inventing business logic.

### 7.7 KYC user experience

When KYC is incomplete:

- Show an appropriate verification status.
- Allow access to permitted dashboard features.
- Display contextual prompts explaining why verification is needed.
- Provide a clear route to start or resume verification.
- Do not repeatedly interrupt users with aggressive mandatory popups.
- Preserve progress when users leave an unfinished KYC form.
- Clearly explain why sensitive information is being requested.

When KYC is pending:

- Show a pending verification state.
- Prevent duplicate submissions where appropriate.
- Allow access to permitted features.

When KYC is rejected:

- Display the rejection reason returned by the backend.
- Allow corrections and resubmission where permitted.

When KYC is approved:

- Update the interface based on the backend verification response.

### 7.8 KYC security requirements

- Never store BVN, identity documents or bank details in localStorage.
- Never expose sensitive identity information in application logs.
- Do not store sensitive documents in publicly accessible storage.
- Use secure file upload mechanisms.
- Never treat frontend validation as actual identity verification.
- Ensure sensitive operations are authorized by the backend.
- Use secure session management and HTTPS.

For mock development, use synthetic identity information only. Never use real BVNs or actual bank account information in mock datasets.

---

## 8. Form Management and Validation

Use React Hook Form and Zod for all relevant forms.

Each feature should have dedicated validation schemas.

Examples:

- Login schema.
- Registration schema.
- Creator profile schema.
- Affiliate profile schema.
- Creator KYC schema.
- Affiliate KYC schema.
- Bank account schema.
- Event creation schema.
- Ticket creation schema.
- Profile update schema.

Requirements:

1. Use Zod for validation.
2. Infer TypeScript types from schemas where appropriate.
3. Use React Hook Form for form state.
4. Use `zodResolver` to connect validation.
5. Display field-level validation errors.
6. Display server-side validation errors.
7. Handle pending submissions.
8. Prevent accidental duplicate submissions.
9. Preserve entered data when appropriate.
10. Use multipart FormData for file uploads.

Use React Hook Form's `Controller` for custom controlled components such as date pickers, select components and custom upload controls.

Do not duplicate validation rules unnecessarily between components.

The backend must independently validate all submitted information.

---

## 9. Centralized API Architecture

Create a centralized Axios instance.

The API base URL must be configurable using environment variables.

Example:

VITE_API_URL=/api/v1

Production example:

VITE_API_URL=https://api.example.com/api/v1

Implement:

- Request configuration.
- Response handling.
- Consistent error normalization.
- Authentication headers or secure session handling.
- Timeout handling.
- Session expiration handling.
- File upload support.

Do not hard-code API URLs inside components.

Do not expose secret keys or private credentials through frontend environment variables.

### Service architecture

Each feature should have its own service file.

Examples:

- auth.service.ts
- user.service.ts
- creator.service.ts
- affiliate.service.ts
- kyc.service.ts
- event.service.ts
- ticket.service.ts

Services should expose clear operations for fetching and modifying data.

---

## 10. CRUD Implementation

Implement reusable CRUD patterns for all applicable resources.

| Operation | HTTP method | Purpose |
|---|---|---|
| Create | POST | Create a resource |
| Read | GET | Retrieve resources |
| Read one | GET | Retrieve a specific resource |
| Update | PATCH | Modify an existing resource |
| Delete | DELETE | Remove a resource |

Relevant resources include:

- User profiles.
- Creator profiles.
- Affiliate profiles.
- Events.
- Ticket types.
- Promotional campaigns.
- Promotional links.
- Payout information.

Use TanStack Query for queries and mutations.

After successful create, update or delete operations, invalidate or update the relevant query cache.

Handle loading, success, empty and error states consistently.

---

## 11. Mock API Implementation

Implement Mock Service Worker (MSW).

The mock API must simulate actual HTTP communication.

Do not implement mock data by directly importing arrays into pages or components.

All application requests should go through the same service layer regardless of whether the application is using mock or production data.

Create organized mock handlers for:

- Authentication.
- Users.
- Creators.
- Affiliates.
- KYC.
- Events.
- Tickets.
- Campaigns.
- Promotional links.
- Payouts.

### Mock API requirements

Simulate:

- Successful requests.
- Failed requests.
- Validation errors.
- Unauthorized responses.
- Forbidden responses.
- Not-found responses.
- Pending KYC.
- Approved KYC.
- Rejected KYC.
- Incomplete KYC.
- Network failures.
- Empty datasets.
- Pagination.
- Delayed responses.

Create synthetic mock accounts for both creator and affiliate roles.

Use persistent mock state where useful so that creating an event or updating a profile is reflected in subsequent requests during a development session.

Clearly distinguish simulated data from real backend data.

Mock authentication must never be mistaken for production authentication.

---

## 12. TanStack Query Implementation

Use TanStack Query for server-state management.

Create dedicated hooks for each feature.

Examples:

- useLogin
- useRegister
- useCurrentUser
- useLogout
- useCreatorProfile
- useAffiliateProfile
- useKYCStatus
- useSubmitKYC
- useEvents
- useEvent
- useCreateEvent
- useUpdateEvent
- useDeleteEvent

Implement consistent query keys.

Example:

- `["auth", "me"]`
- `["users", "profile"]`
- `["kyc", "status"]`
- `["events"]`
- `["events", eventId]`
- `["affiliate", "campaigns"]`

Do not use TanStack Query as a replacement for form state or ordinary local UI state.

---

## 13. API Response Contracts

Establish a consistent API response structure.

Example success response:

{
  "success": true,
  "message": "Operation completed successfully",
  "data": {}
}

Example error response:

{
  "success": false,
  "message": "Request could not be completed",
  "errors": {
    "email": ["Email is already registered"]
  }
}

These are proposed conventions and must be agreed upon with the backend engineer.

Ensure that frontend types accurately represent the agreed response contracts.

Use appropriate HTTP status codes.

Document:

- Request fields.
- Response fields.
- Required fields.
- Optional fields.
- Validation constraints.
- Error formats.
- Authentication requirements.
- Role permissions.
- Pagination.
- File upload specifications.

---

## 14. Backend API Documentation

Create a `docs/API-CONTRACT.md` document.

Include proposed endpoint specifications for:

### Authentication
- Registration.
- Login.
- Logout.
- Session refresh.
- Current user.
- Password recovery.

### Users
- Retrieve profile.
- Update profile.

### Creators
- Creator profile.
- Creator dashboard data.
- Creator events.
- Creator ticket management.

### Affiliates
- Affiliate profile.
- Available campaigns.
- Promotional links.
- Referral tracking.
- Commissions.

### KYC
- Get KYC status.
- Start KYC.
- Save KYC draft.
- Submit KYC.
- Upload verification documents.
- Get verification result.
- Resubmit rejected verification where permitted.

### Payouts
- Add payout account.
- Retrieve payout account.
- Verify payout account.
- Retrieve payout history.
- Request withdrawal.

### Events and tickets
- Create event.
- Retrieve events.
- Retrieve event details.
- Update event.
- Delete event.
- Create ticket type.
- Update ticket type.
- Delete ticket type.

For each endpoint, document the HTTP method, proposed route, payload, response, authorization requirements and relevant business rules.

Clearly identify assumptions requiring backend confirmation.

---

## 15. UI Preservation Requirements

This is extremely important.

The existing application has already undergone UI development and refactoring.

Do not:

- Redesign pages.
- Change established colors or typography.
- Replace existing layouts.
- Change navigation unnecessarily.
- Remove existing functionality.
- Replace custom components with generic alternatives.
- Introduce unnecessary visual elements.
- Change the existing responsive behavior.

You may connect existing components to the new data architecture and add missing interaction states where necessary.

Any necessary UI additions should follow the existing design system.

---

## 16. Testing and Quality Assurance

After implementation:

- Test registration and login.
- Test both account roles.
- Test session restoration.
- Test profile updates.
- Test all existing forms.
- Test KYC deferral after registration.
- Test starting and resuming KYC.
- Test KYC pending, approved and rejected states.
- Test CRUD operations.
- Test file uploads.
- Test validation errors.
- Test API failures.
- Test loading and empty states.
- Test role-based navigation.
- Test access restrictions.
- Test application behavior with mock API disabled.

Ensure there are no TypeScript errors, broken routes, unnecessary console errors or regressions in the existing UI.

Do not claim an operation is complete unless it has actually been implemented and tested.

---

## 17. Implementation Workflow

Work in the following order.

### Phase 1: Codebase Audit

Before modifying anything:

- Inspect the existing project structure.
- Identify the framework and installed dependencies.
- Identify existing state management solutions.
- Identify every hard-coded dataset.
- Identify every form.
- Identify existing authentication and role logic.
- Identify existing CRUD-like interactions.
- Identify missing API integrations.
- Identify existing reusable components.

Produce an implementation plan based on the actual codebase.

Do not assume the application uses a particular structure without inspecting it.

### Phase 2: Architecture Setup

- Establish the feature-based architecture.
- Configure Axios.
- Configure TanStack Query.
- Configure React Hook Form and Zod.
- Establish shared API types.
- Configure environment variables.

### Phase 3: Authentication and User Management

- Implement registration.
- Implement login and logout.
- Implement session management.
- Implement role handling.
- Implement user profile operations.

Ensure KYC is not required during registration.

### Phase 4: Deferred KYC

- Implement separate creator and affiliate verification workflows.
- Implement KYC status management.
- Implement draft persistence.
- Implement document upload handling.
- Implement contextual verification prompts.
- Implement verification restrictions for relevant actions.
- Separate identity verification from payout setup.

### Phase 5: Feature API Integration

Implement service files, hooks, schemas and mock handlers for the existing platform features.

Prioritize events, tickets, affiliate campaigns, promotional links, commissions and payouts where these features exist in the application.

### Phase 6: Replace Hard-Coded Data

Connect existing pages and components to the service and query layers.

Remove direct dependencies on hard-coded datasets.

### Phase 7: Testing

Test all workflows using the mock API.

Ensure that the application remains functional and visually consistent.

### Phase 8: Backend Handoff

Complete the API documentation and identify all outstanding backend decisions.

---

## 18. Final Deliverables

At the end of the implementation, provide:

1. A properly structured frontend architecture.
2. A centralized HTTP client.
3. Feature-specific API services.
4. React Hook Form and Zod integration.
5. TanStack Query integration.
6. A working MSW mock API.
7. TypeScript request and response contracts.
8. Functional CRUD operations.
9. Authentication and role handling.
10. Deferred KYC onboarding.
11. Separate identity verification and payout setup.
12. API documentation.
13. Environment configuration examples.
14. Testing coverage for critical workflows.
15. A summary of completed work and outstanding issues.

### Final Acceptance Criteria

The project is considered ready for backend integration when:

- Existing UI and navigation remain intact.
- Hard-coded application datasets have been replaced with API-driven data.
- Forms use centralized schemas and consistent submission patterns.
- All API operations pass through the service layer.
- Mock endpoints behave like real backend endpoints.
- Both creator and affiliate workflows are supported.
- Users can register and access their dashboards without submitting KYC.
- KYC can be started, saved, submitted and resumed independently.
- Payout setup is separate from initial registration and identity verification.
- Relevant platform actions respect backend-defined verification requirements.
- CRUD operations work against the mock API.
- API contracts are documented for the backend engineer.
- Switching from mock to real API mode does not require rewriting UI components.

**Final instruction:** Inspect first, plan second, implement incrementally and test continuously. Preserve the existing application. Do not rebuild what already works. Prioritize maintainability, predictable API contracts, security and a smooth eventual backend integration.