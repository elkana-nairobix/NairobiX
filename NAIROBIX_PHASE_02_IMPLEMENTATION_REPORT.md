# NairobiX Phase 02 — implementation report

Date: 24 December 2026  
Branch: `feature/phase-02-security-reliability`  
Scope: public website only. No production deployment, CRM records, provider configuration, or live integrations were modified.

## Changes and decisions

- Proposal response landing (`components/proposal/ProposalResponseClient.tsx`): opening a signed link no longer submits. A named action must be explicitly confirmed by clicking the button; invalid actions do not submit. Existing signed links and response API remain compatible. This is a human-intent safeguard, not a durable replay or concurrency guarantee.
- OAuth callback routes (`app/api/auth/zoho/callback/route.ts`, `app/api/bookings/callback/route.ts`): public bootstrap exchanges and token display are disabled (410, no-store). Existing configured refresh-token grants and their normal adapters were not changed. Future provisioning must happen through a controlled offline/admin process, not these endpoints; existing operators relying on these endpoints need a replacement process before reauthorization.
- Nia (`lib/nia/tools.ts`): all model-invoked mutations fail closed; availability remains available. Visitors must use existing website forms to review and submit. This is a deliberate temporary loss of in-chat submission/booking, not a completed server-bound in-chat confirmation flow. A secure, expiring, single-use server-held action proposal with an explicit user confirmation UI and durable replay protection is needed before restoring writes. Model-generated flags and client-supplied history cannot establish consent.
- Logging (`lib/leads.ts`, `lib/zoho.ts`, `lib/zoho-bookings.ts`, `lib/booking.ts`, `lib/meta-capi.ts`, and API routes): removed CRM payloads, provider response bodies, records and exception objects from application logs. Fixed event messages trade diagnostic detail for privacy; operational monitoring and log retention still require review.
- Public boundaries (`lib/public-request.ts`, lead, appointment, proposal and Nia routes): bound request bodies to 32 KiB and added best-effort per-process request limits. Lead references now reject simultaneous same-process requests while the first is pending. Booking rejects invalid calendar dates and past Nairobi dates. Existing provider mappings were retained.
- Configuration (`.env.example`): added empty server-only integration variable names. Never commit credentials; provision separate least-privilege grants and secrets per environment, verify data-center URLs and rotate via the secret store. The callbacks are not a provisioning mechanism. Public tracking identifiers are not secrets; GA4 has an existing source default.
- Tests (`tests/security.test.mjs`, `package.json`): added dependency-free Node tests using synthetic input covering body bounds, local rate limit, proposal landing structure and disabled OAuth callbacks. No provider calls are made.

## Verification results

- `npm test`: passed (four checks in one test file).
- `npx tsc --noEmit`: passed after changes.
- `npm run lint`: failed on existing `react-hooks/set-state-in-effect` at `components/nia/NiaLauncher.tsx:45`; no remaining warnings from the changed files.
- `npm run build`: sandboxed attempt failed fetching the existing Google Fonts. Network-enabled retry failed because Turbopack could not bind a port (operation not permitted). A successful build has not been established.
- No live provider, browser end-to-end, load, accessibility, security penetration, or staging tests were run. Tests of proposal interaction and OAuth are structural, not full browser/route integration tests; Nia rejection and mocked provider paths need behavioral coverage.

## Remaining risks and work

1. This is **not a complete implementation** of all requested guarantees. In-chat consequential actions are disabled, not supported through a server-enforced confirmation flow. Restore only after building and testing a trusted action-specific confirmation protocol.
2. Rate limits and lead duplicate tracking are process-local, reset on restart, can be bypassed across instances, and forwarded headers depend on trusted proxy configuration. The unknown-address fallback can group legitimate users. Configure a trusted distributed edge limiter and monitor false positives before release.
3. Lead reference tracking is neither durable nor payload-bound; retries after timeouts and cross-instance requests can duplicate records. Booking and proposal updates have no durable atomic idempotency; proposal send/marker races remain. A durable shared store and provider reconciliation strategy are needed, including uncertain upstream outcomes. Do not assume exactly-once behavior.
4. Proposal tokens remain bearer credentials in URLs; no new revocation, referrer protection, atomic stage transition, or durable audit trail was added. Scanner-resistant explicit click is not proof of identity.
5. Request bounds and booking date validation are incremental; option allowlists, booking slot revalidation, stronger schema validation, trusted origins and distributed bot controls need further work. Verify legitimate traffic impacts.
6. Existing live Zoho configuration, callback exposure, grant scopes, logs and outstanding links were not inspected. Review exposure and rotate credentials if compromise is suspected, without sharing secrets. Validate all integrations with synthetic data in a separate sandbox before release.
7. Run a successful build, fix the pre-existing lint error separately, and add behavioral tests with mocked integrations, concurrent retries, malicious Nia history and explicit-confirmation cases.

## Rollback

Do not deploy this branch until outstanding issues and release checks are resolved. If deployed later, revert the Phase 02 commit(s) in the deployment pipeline and redeploy the prior known-good revision; do not reset shared history. Reverting reintroduces the automatic proposal submission and public token-displaying OAuth callbacks, so separately block those endpoints and proposal mutation at the edge before rollback. Existing refresh-token configuration was not changed. Review any submissions or partial provider operations using authorized operational procedures; source rollback cannot undo CRM writes.
