# NairobiX — Phase 01 technical audit

**Date:** 24 December 2026  
**Status:** Preliminary; source audit of one repository only. Implementation is explicitly on hold pending review and reconciliation with the approved NairobiX Master Implementation Blueprint.  
**Scope:** Local `/workspaces/NairobiX` checkout (`origin`: `elkana-nairobix/NairobiX`), static inspection and independent specialist reviews. This report is the only intended workspace change. No production writes, live bookings, CRM submissions, penetration tests, dependency installations, or deployment changes were performed. The second repository, approved blueprint, production configuration and live service state were not available. Only one Git repository was found under `/workspaces`. A statement about this checkout is not proof of deployed behavior.

**Evidence notation:** Paths below are relative to this report. “Observed” means supported by inspected source; “verify” indicates a hypothesis, external configuration, runtime behavior, or inaccessible system. Recommendations are not implementation authorization. No credential values are included.

## Executive assessment

The available repository is a Next.js App Router public website with an extensive authored design system, solution and editorial content, Zoho CRM and Bookings integrations, an Anthropic-backed Nia assistant, analytics and a Zoho-based proposal response flow. Preserve these working foundations. Key priorities before release or expansion are securing OAuth provisioning endpoints, ensuring proposal responses require an explicit human action, controlling abuse and personal-data logging, establishing reliable idempotency, and verifying the actual CRM/Bookings configuration. The public site's existing three groups and six offerings do not directly match the business brief's two pillars and four categories; reconcile with the approved blueprint before changing taxonomy or URLs.

The audit **cannot establish the security or readiness of NairobiX Workspace, Supabase, onboarding, or the complete cross-repository architecture** without the second repository and appropriate read-only evidence. Do not interpret absence in this checkout as absence from the platform.

## 1. Architecture and inventory

| Area | Observed implementation | Disposition |
|---|---|---|
| Web application | Next.js 16.3.1, React 19.2.8, TypeScript, Tailwind 4; App Router pages and route handlers in [`app/`](app/); shared domain logic in [`lib/`](lib/); UI in [`components/`](components/); static assets in [`public/`](public/). Dependencies and scripts: [`package.json`](package.json). | **Keep** structure; **Update** operational documentation and tests. |
| Navigation | Header, responsive menu and footer in [`components/site-header.tsx`](components/site-header.tsx), [`components/site-footer.tsx`](components/site-footer.tsx); link data in [`lib/site-data.ts`](lib/site-data.ts). Workspace is an external portal link. | **Keep**; verify all links and responsive/keyboard behavior. |
| Public pages | Home, growth systems, dynamic solutions, industries, case studies, insights, about, contact, growth audit, booking, partner/partnership, solution request, legal and proposal response under [`app/`](app/). | **Keep**; **Consolidate** overlapping routes only after intent and redirects are approved. |
| Content | Six offerings in three groups in [`lib/site-data.ts`](lib/site-data.ts); industry, article and case datasets in [`lib/industry-contexts.ts`](lib/industry-contexts.ts), [`lib/insights/`](lib/insights/) and [`lib/case-studies/`](lib/case-studies/). Case studies and portal previews are presented as illustrative; retain that distinction. | **Keep** content model; **Update** taxonomy only after blueprint reconciliation. |
| CRM and consultation | Public forms and Nia share validation/submission logic; API handlers call Zoho CRM and Bookings. | **Keep** shared adapters; **Update** abuse protection, observability and reliability. |
| Workspace/Supabase | No portal implementation, Supabase client, migrations or policies identified in this checkout. External link and illustrative previews do not establish portal capabilities. | **Verify** in second repository; no disposition yet. |
| Proposals | Signed response links, CRM stage updates and alternative email/workflow integration in [`app/api/proposal/`](app/api/proposal/) and [`lib/proposal-response.ts`](lib/proposal-response.ts). | **Update** confirmation, idempotency and audit trail; retain existing commercial workflow until reconciled. |

### Business solution taxonomy

| Current website grouping | Current offerings | Relationship to brief |
|---|---|---|
| Acquire & Grow | Digital Marketing; Growth Strategy & Analytics | Marketing category overlaps; strategy placement needs a business decision. |
| Convert & Scale | CRM & Sales Systems; Business Automation | Related to CRM & Business Systems and AI & Automation, but not necessarily equivalent. |
| Build & Innovate | AI Solutions; Web & Digital Solutions | Related to the remaining stated categories. |

The proposed pillars and categories are business requirements, not evidence that the existing six offers are wrong. Map each offer, capability, CTA, CRM picklist and URL to the approved blueprint, preserving SEO redirects and integrations. [`next.config.ts`](next.config.ts) already permanently redirects `/solutions` to `/growth-systems`; individual solution paths remain separately authored.

## 2. Design, UX and content

[`app/globals.css`](app/globals.css) and [`app/layout.tsx`](app/layout.tsx) define a near-black/orange visual language, Geist sans/mono and Fraunces display typography, approximately 1200px content width, card treatments, focus styles and reduced-motion rules. Reusable primitives include [`components/ui/`](components/ui/), with shared button, card, container, section, heading and reveal components. Interactive systems include forms, booking, solution explorers, Nia and consent controls. **Keep** the established visual system and primitives; **Update** accessibility and token documentation, and avoid a wholesale redesign. Audit duplicated component patterns before deciding whether to consolidate. No component is recommended for unconditional retirement.

Source includes a skip link, focus-visible styles, Escape handling, form error semantics, booking announcements and reduced-motion support. However, the native skip-link target is missing on pages including [`app/partner/page.tsx`](app/partner/page.tsx), [`app/partnership/page.tsx`](app/partnership/page.tsx), [`app/request-solution/page.tsx`](app/request-solution/page.tsx) and [`app/proposal/respond/page.tsx`](app/proposal/respond/page.tsx); JavaScript behavior may compensate, but test native fragment behavior. Review [`components/ui/Reveal.tsx`](components/ui/Reveal.tsx) for content and focus behavior with reduced motion, observer failure and keyboard navigation. These are source observations, not a completed WCAG assessment. Test contrast, zoom, mobile layouts, menus, dialogs, forms and screen readers.

## 3. Integration and dependency map

```text
Visitor -> Next.js pages/forms -> /api/leads -> shared lead validation/mapping -> Zoho CRM Leads
Visitor -> booking flow -> /api/bookings -> shared booking logic -> Zoho Bookings
Visitor -> Nia widget -> /api/nia/chat -> Anthropic model -> permitted tools
                                         -> shared lead/booking integrations
Zoho CRM workflow -> proposal webhook/link generation -> Zoho CRM Deals / Tasks
                                                  -> optional Zoho Mail
Recipient -> signed proposal response URL -> response page/API -> Zoho Deal stage
Browser consent + attribution -> analytics tags / Meta CAPI (when configured)
Website footer -> portal.nairobix.com -> Workspace implementation NOT inspected
Workspace <-> Supabase / CRM / Nia: actual connections NOT verified
```

External dependencies include Vercel hosting/configuration, Anthropic model access, separate Zoho CRM and Bookings OAuth grants and data-center endpoints, CRM field/picklist definitions, booking service/staff/custom-field configuration, Zoho Mail/workflows, tracking providers and potentially the uninspected Workspace. Source-level integration is not proof of configured credentials, scopes, deployed versions, delivery, data flow or service availability.

### CRM mapping

[`lib/leads.ts`](lib/leads.ts) validates and maps four form types to Zoho Leads through [`lib/zoho.ts`](lib/zoho.ts) and [`app/api/leads/route.ts`](app/api/leads/route.ts). Common mappings include identity/contact, Company, Industry, Description, Growth_Goal, Business_Challenge, Desired_Timeline, investment, Solution_Needed and partner fields. Attribution is appended to Description; `Marketing_Channel` is separately validated, not used as `Lead_Source`.

| Form | Source / type in code | Other important assignments |
|---|---|---|
| Growth audit | Business Opportunity / Growth Assessment | New audit, Active rating, Not Assessed trial; Growth_Goal set to “I need guidance”. |
| Solution request | Business Opportunity / Other | Active rating. |
| Partner | Network Opportunity / Network Application | Unreviewed qualification, Active rating. |
| Contact | General Inquiry / General Enquiry | Active rating. |

Verify exact field API names, required fields, picklists, ownership, consent and automation against a **non-production** CRM environment. Code comments are historical evidence, not verification of current Zoho configuration. The audit form's fixed Growth_Goal and the solution request's `Other` classification merit explicit business review. CRM payload logging includes personal and business information; upstream response bodies can also be logged. Minimize/redact logs and define retention and access controls.

### Booking

[`components/booking/BookingFlow.tsx`](components/booking/BookingFlow.tsx) uses routes in [`app/api/bookings/`](app/api/bookings/) and shared [`lib/booking.ts`](lib/booking.ts), [`lib/zoho-bookings.ts`](lib/zoho-bookings.ts). One service/staff/workspace and Africa/Nairobi timezone are configured in code. Names are combined; business name, discussion topic, priority, optional website and optional attribution are mapped to Zoho fields. Exact topic labels are coupled to provider configuration, including a documented existing `CRM & Sales Sytem` spelling. Calendar day/future validity and slot availability should be validated independently on the server; the upstream response remains authoritative for races. Failure messaging may describe outages or credential failures as unavailable slots. Verify regional endpoints, provider configuration, daylight/timezone assumptions, cancellation/rescheduling and notifications in a sandbox. No appointment was created during this audit.

### Nia

[`app/api/nia/chat/route.ts`](app/api/nia/chat/route.ts) streams Anthropic SDK responses using configured model string `claude-opus-5`, a 4,096-token output limit, up to 40 submitted messages and four tool iterations. Model availability, entitlement, cost and quality are unverified. Knowledge is assembled from site data and manually maintained statements in [`lib/nia/knowledge.ts`](lib/nia/knowledge.ts), with behavior in [`lib/nia/system-prompt.ts`](lib/nia/system-prompt.ts); no retrieval system or Supabase-backed knowledge is established in this checkout. [`lib/nia/tools.ts`](lib/nia/tools.ts) exposes availability, growth audit, service request, partner application and booking; [`lib/nia/permissions.ts`](lib/nia/permissions.ts) grants the website public scope and denies unknown tools. Portal/staff adapters are future-facing, not verified implementations.

The model supplies a confirmation flag for side-effecting tools; this is not independently bound to a server-verified user confirmation. Availability-before-booking is conveyed through instructions/tool descriptions, not a proven server-side state transition. Add explicit server-enforced confirmation and authorization boundaries, test prompt injection and fabricated history, and ensure any future client/staff identity derives from a trusted server session. Current per-instance in-memory rate limiting resets/scales independently and relies on forwarded-IP trust; it is not a distributed abuse or cost control.

### Proposal, quotation and onboarding

[`lib/proposal-token.ts`](lib/proposal-token.ts) signs 30-day bearer links; [`app/api/proposal/respond/route.ts`](app/api/proposal/respond/route.ts) and [`lib/proposal-response.ts`](lib/proposal-response.ts) update Deal stages. Proceed maps to Verbal Agreement; discuss and request changes both map to Negotiation/Review, so stage alone does not distinguish responses. Response processing is read-then-write and therefore race-prone. Most importantly, [`components/proposal/ProposalResponseClient.tsx`](components/proposal/ProposalResponseClient.tsx) posts the action on page mount from URL parameters: JavaScript-capable link scanners or accidental opens may trigger a CRM change. A non-mutating landing page followed by an explicit confirmation and durable idempotency/audit record should be prioritized. Signed links are bearer credentials until expiry; review leakage through URLs/logs/referrers and revocation. Secret rotation invalidates outstanding links.

[`app/api/proposal/send/route.ts`](app/api/proposal/send/route.ts) offers Zoho Mail delivery and uses a task marker after sending; concurrent retries or failures around marker creation can duplicate mail. A separate native-workflow/link-generation route exists; verify which delivery flow is active before altering either. Restrict caller-supplied link base URLs to approved origins. CRM workflow ordering, actual quotation generation and onboarding handoff cannot be established from this repository. Inventory these in the second repository and Zoho configuration before designing changes.

## 4. Security, reliability and operational findings

Severity is a triage recommendation, not evidence of exploitation or a production incident.

| Priority | Finding and evidence | Recommendation |
|---|---|---|
| P0 | Proposal response can be submitted automatically on mounting a link-driven page. [`components/proposal/ProposalResponseClient.tsx`](components/proposal/ProposalResponseClient.tsx) | Require explicit confirmation before any mutation; make GET/landing non-mutating and test scanners, retries and concurrent responses. Assess existing links and workflow with owner. |
| P0 | OAuth bootstrap callbacks exchange codes and render refresh tokens in HTML; no state validation or authenticated administrator gate is evident: [`app/api/auth/zoho/callback/route.ts`](app/api/auth/zoho/callback/route.ts), [`app/api/bookings/callback/route.ts`](app/api/bookings/callback/route.ts). They use no-store/CSP, but token disclosure remains a risk. | Verify deployment and exposure; restrict or disable bootstrap after secure provisioning, implement state and authorized administration where needed, and rotate credentials if exposure is suspected. Do not disclose tokens in reports or tickets. |
| P1 | Public lead/booking writes lack evident application-level distributed abuse control; Nia's in-memory limiter is a soft per-instance limit. [`app/api/leads/route.ts`](app/api/leads/route.ts), [`app/api/nia/chat/route.ts`](app/api/nia/chat/route.ts) | Apply deployment-appropriate rate limits, request size limits, abuse monitoring and bot controls; test legitimate-user impact and trusted proxy configuration. |
| P1 | CRM payload and provider errors can contain personal/business data in logs. [`lib/leads.ts`](lib/leads.ts), [`lib/zoho.ts`](lib/zoho.ts) | Redact data and secrets; use structured, minimal events and retention/access policies. |
| P1 | Lead deduplication is in-memory, post-success and non-atomic; proposal updates and email markers are also non-atomic. | Design durable, scoped idempotency and retry/reconciliation semantics; test concurrent calls and partial failures without disrupting existing flows. |
| P1 | Nia write confirmation depends on model output; public tool calls can cause CRM/booking writes. | Enforce explicit, server-bound user confirmation and validate authorization and inputs independent of the model. |
| P1 | The portal, Supabase RLS, roles, service-role use, tenant isolation, migrations and backups cannot be assessed. | Obtain second repository and read-only schema/policy evidence; treat production readiness as unverified, not failed or passed. |
| P2 | `.env.example` documents tracking but omits several CRM/Bookings/proposal credentials and other requirements; documentation is split. | Maintain a complete, secret-free per-environment matrix, ownership, scopes, region, validation and rotation runbook. [`README.md`](README.md), [`.env.example`](.env.example). |
| P2 | Accessibility, analytics consent, performance, SEO and integration outcomes have not been verified end-to-end. | Execute the release checks below against a controlled deployment. |

## 5. Analytics, SEO and performance

[`lib/seo.ts`](lib/seo.ts), [`app/sitemap.ts`](app/sitemap.ts), [`app/robots.ts`](app/robots.ts), [`lib/structured-data.ts`](lib/structured-data.ts) and [`components/JsonLd.tsx`](components/JsonLd.tsx) implement canonical/metadata, sitemap, robots and structured data. Review canonical and redirect coverage, dynamic paths, social previews and indexing of protected/token-bearing URLs in the deployed environment.

[`components/privacy/CookieConsent.tsx`](components/privacy/CookieConsent.tsx), [`components/AttributionTracker.tsx`](components/AttributionTracker.tsx), [`lib/tracking-config.ts`](lib/tracking-config.ts), [`lib/analytics.ts`](lib/analytics.ts) and [`lib/meta-capi.ts`](lib/meta-capi.ts) implement consent, attribution, analytics and server events. GA4 has a source default; do not assume blank environment configuration disables it. Verify deployed tag IDs, consent/GPC behavior, revocation, event deduplication, ad platform configuration, privacy notices and server/browser network requests. Legal compliance is not established by source review.

Next image/font facilities and motion controls are present. Large photography and interactive client components warrant asset sizing, bundle and Core Web Vitals measurement on representative mobile devices. No Lighthouse, field metrics, browser accessibility or performance measurements were performed.

## 6. Environment and deployment readiness

Server-only configuration referenced in source includes Zoho CRM OAuth (`ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN`, optional regional URLs), separate Bookings OAuth and regional URLs, proposal signing/internal/webhook secrets, Zoho Mail account/endpoint, Meta CAPI token and Anthropic SDK credential (`ANTHROPIC_API_KEY` as documented). Public tracking, verification and advertising identifiers use `NEXT_PUBLIC_` names; they are intentionally browser-visible, not secret storage. The optional bookings attribution field requires a matching provider field. Consult [`.env.example`](.env.example) and [`README.md`](README.md) for names, but neither alone is a complete verified deployment inventory. Never copy values into the audit.

Vercel is stated infrastructure, not independently verified. Confirm project-to-repository mapping, production/preview environment isolation, build/runtime version, secrets and least-privilege scopes, deployment protections, domains, logs, monitoring, backups, rollback and ownership. No deployment or live integration readiness claim can be made from source alone. [`package.json`](package.json) supplies build and lint scripts but no test script; existing [`test_forms.js`](test_forms.js) and [`test-crm-forms.sh`](test-crm-forms.sh) are integration-oriented and were not run because they may submit real records. No CI configuration was identified in the inspected checkout. Lint was started but did not return a result during the audit; it is not reported as passing. No build or vulnerability scan was run.

## 7. Prioritized implementation backlog — subject to blueprint approval

1. **P0 — Audit completion and safety:** obtain second repository, blueprint, architecture diagrams and read-only environment/configuration evidence; establish owners and current production baselines. Review exposed OAuth bootstrap routes and proposal auto-submit immediately with the system owner; preserve existing service while planning remediation.
2. **P0 — Proposal intent:** explicit confirmation, non-mutating link landing, replay protection and audited response semantics; test real workflow in a sandbox and plan outstanding link handling.
3. **P1 — Secure public boundaries:** secure provisioning, distributed rate/abuse limits, request limits, minimal logs, Nia confirmation and prompt-injection controls. Review bearer-token handling, CORS/origin and webhook authentication against deployment architecture.
4. **P1 — Reliable integrations:** durable idempotency and reconciliation for leads, bookings, proposal updates and email; classify provider errors and preserve actionable user messaging; verify CRM field/picklist contracts and service configuration.
5. **P1 — Workspace/Supabase:** assess authentication, authorization, tenant isolation, RLS for every exposed table, migration history, service-role paths, storage, audit logs and restore procedures in the missing repository and read-only project evidence.
6. **P2 — Product and information architecture:** map the two pillars/four categories to existing offerings, Nia knowledge, forms, Zoho picklists, booking topics, navigation, URLs and analytics. Preserve search equity and current contracts; approve a transition plan before changes.
7. **P2 — Quality and operations:** complete environment matrix, automated checks, error monitoring, accessibility fixes, analytics consent validation, SEO and performance baselines, dependency and release controls.
8. **P3 — Consolidation:** remove duplicate or obsolete routes/components only after usage, redirects, external dependencies and blueprint alignment are demonstrated. No retirements are justified solely by this audit.

## 8. Testing and release requirements

- Establish an isolated staging deployment and Zoho sandbox/test accounts; use synthetic data and non-deliverable/test mail. Verify exact provider fields, scopes and region. No automated test should touch production records by default.
- Add meaningful unit/contract tests for validation, CRM mappings, booking date/time/option handling, Nia permissions and explicit confirmation, signed-token expiry/tampering, proposal stage transitions and error classification. Test distributed duplicate/retry and concurrency cases and provider timeouts/partial failure.
- Exercise public journeys end-to-end: navigation, all lead forms, attribution/consent, booking availability and confirmed appointment, Nia tool use and refusal, proposal landing and explicit response, email delivery and CRM state. Include negative tests, scanner/prefetch behavior, retry and rollback scenarios.
- Once available, test portal authentication/session lifecycle, role and organization isolation, direct API access, Supabase RLS including anonymous/authenticated/service-role paths, storage and migration/restore procedures.
- Run lint, type/build and relevant automated tests in CI; review dependencies and lockfile against an approved advisory source; capture accessible keyboard/screen-reader/contrast/reduced-motion checks and mobile performance/SEO baselines. Resolve findings or record signed-off exceptions.
- Verify environment variables without displaying values, provider webhooks and OAuth scopes, observability/redaction, alerting, deployment preview and rollback. Release only after blueprint reconciliation, responsible-owner acceptance and documented staging evidence.

## 9. Blockers and unresolved questions

1. Where is the second repository and which branch/commit is authoritative for Workspace? Provide read-only access and the approved Master Implementation Blueprint.
2. What is the actual Workspace architecture, authentication/role model, tenant isolation, Supabase project/schema/migrations/RLS, and Nia/CRM connectivity? Are quotation and onboarding flows there or in Zoho?
3. Which Zoho proposal delivery workflow is active, what are the precise Deal stage transitions and field definitions, and are outstanding response links in circulation? Who owns the workflow and approval semantics?
4. Are OAuth callback routes reachable in production, and how were grants provisioned? What scopes, data centers, rotation and monitoring are in use? Do not share secret values.
5. Which Vercel projects/domains/commits and environment settings are deployed? What are the current provider IDs, consent rules, tracking events and baseline metrics?
6. What is the desired mapping of the six existing offerings into two pillars/four categories, and which URLs and commercial terms must remain stable?
7. What model access, usage budget, Nia knowledge ownership, retention and human handoff requirements apply? What user confirmation is required for writes?
8. What are the required booking cancellation/rescheduling, lead ownership, duplicate handling, proposal acceptance, quotation, onboarding and audit-trail policies?

**Next gate:** Review this preliminary report, provide the missing repository and blueprint, complete the remaining read-only audit, and reconcile the backlog with the approved blueprint before implementation.
