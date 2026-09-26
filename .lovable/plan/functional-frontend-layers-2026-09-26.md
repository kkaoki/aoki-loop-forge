# Functional Frontend Layers

## Forms and submission states
- Build a shared, accessible form-status pattern covering exactly `IDLE → VALIDATING → SUBMITTING → SUCCESS` or `ERROR`, with clear live status text, disabled controls while submitting, retry behavior, and reset after success.
- Add client-side Zod schemas with trimmed values, required fields, format checks, and length limits before any request is sent.
- Expand `/contact` with Name, Email, Company, Workflow / Problem, and Additional Details fields.
- Expand `/complaints` with Issue Type, Description, and an optional attachment, including file type and size validation.

## API boundaries
- Add `lib/api/contact.ts` and `lib/api/complaints.ts` as typed request boundaries using `POST /contact` and `POST /complaints`.
- Send JSON for contact and `FormData` for complaints attachments, encode data through browser request APIs, and normalize non-success responses into safe user-facing errors.
- Do not add a mock endpoint or manufacture success; until a real service accepts these POST requests, the forms will enter the honest `ERROR` state.

## Legal and compliance documentation
- Rework `/privacy`, `/cookies`, `/terms`, and `/security` into a shared Aoki documentation layout with document identifiers, status, version placeholders, effective-date placeholders, section navigation, and readable policy sections.
- Preserve the interactive privacy/control architecture on `/security` and frame it as part of the security document rather than replacing it.

## Cookie consent
- Add a site-wide, non-intrusive consent banner with Necessary, Analytics, and Marketing preferences.
- Keep Necessary enabled, allow optional categories independently, support Accept All, Reject Optional, and Save Preferences, persist the choice locally, and expose a way to reopen preferences from the Cookies page.
- Do not activate analytics or marketing tools; the saved preferences are ready for those integrations later.

## Verification
- Verify validation failures, unsuccessful API submission states, attachment checks, consent persistence, preference reopening, legal-page navigation, mobile layout, accessibility labels, and current build/runtime health.
