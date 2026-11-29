# Astronomers.in zero-AWS rollout

Adi Jyotish Guru serves customers interested in Vedic astrology in English, Hindi and Hinglish. The goal is ₹50,000 in gross monthly membership billings. The deployment target is the existing stack after hosting is verified.

## Audit

| Area | Verified | Open |
| --- | --- | --- |
| Domain and hosting | GoDaddy screenshot shows different apex and www targets. In the last live check, www returned Vercel DEPLOYMENT_DISABLED and apex returned 404. | Confirm the production project, billing status, canonical domain and redirect before any DNS change. |
| Product | Repository contains Next.js tools, bookings, Razorpay, subscriptions, administration and deterministic chart generation. | Live booking and renewal, accessibility, performance, SEO indexation and profitability are unverified. |
| Data and identity | Repository documents Firebase Auth, Firestore and Storage. Supabase migrations coexist behind a cutover flag. | Confirm the running configuration. Rehearse data and authentication recovery before any cutover. |
| Social | Instagram handle supplied by owner. Weekly draft generator exists. | Verify account type and access, establish Facebook and YouTube, then verify OAuth and publishing permissions. |
| AI | Guided preview has approved answers and a fallback without credentials. Its optional AI path uses the existing daily cap. | Validate a staging provider, build a replaceable provider interface before expanding, and evaluate multilingual support and escalation. |
| Acquisition | Admin planner and campaign-tagged links exist in the proposed changes. | Measure attributable tool starts, checkout starts, verified subscriptions and renewals after restoration. Competitor research and live analytics are pending. |

## Runtime and automation

```mermaid
flowchart TD
  Domain["GoDaddy domain"] --> Site["Next.js hosting"]
  Site --> Data["Existing Firebase data and identity"]
  Site --> Checkout["Razorpay checkout"]
  Site --> Chat["Saved guide and optional AI"]
  GitHub["GitHub Actions"] --> Drafts["Reviewable social drafts"]
  Drafts --> Channels["Authorized Meta and YouTube publishing"]
```

Publishing remains a future integration. The draft workflow can be paused with the repository variable `MARKETING_DRAFTS_PAUSED=true`. It emits one dated draft per run and performs no publication. Use run history to monitor it. The AI preview uses its own feature flag and the existing daily cap.

## Cost and AWS exit

| Service | Initial usage | Cost boundary |
| --- | --- | --- |
| GitHub Actions | One draft job per week, with optional manual runs | Use current included usage. Pause drafts when unnecessary. |
| Hosting and data | Existing Next.js, Firebase and GoDaddy | Confirm actual plans, quotas and renewal charges before launch. |
| AI | Saved answers by default. Optional capped model calls for approved reference copy | Treat free quotas as limited. Keep private customer data out of free AI prompts. |
| Payments | Existing Razorpay checkout | Transaction fees, taxes and refunds affect realized revenue. |
| Meta and YouTube | No automated publishing at launch | Require owned accounts, authorized scopes, provider quota and successful controlled tests. |
| AWS | Zero production calls and zero credit usage in this implementation | Free Plan ends December 14, 2026 or when credits are exhausted. No upgrade. |

If the AWS account offers an eligible Bedrock Playground model, use a small batch of synthetic English, Hindi and Hinglish questions only. Check model, regional eligibility and token pricing in the AWS console before running a batch. Track usage against the credit balance and save prompts, model comparisons and selected outputs outside AWS as Markdown or CSV. The existing AI provider, approved answer library and local templates are permanent alternatives. No AWS workload has been provisioned for this branch.

## Delivery order

1. Confirm the hosting project and restore staging. Test apex, www, TLS and primary routes before any production cutover.
2. Review the bilingual guide and test booking and subscriptions in the emulator and payment test mode. Verify backups by restoring into a separate environment.
3. Verify the Meta and YouTube destinations with the connection script. Start with a reviewed draft and controlled publishing test. Add a persistent queue with unique publication keys, bounded retries, dated approval, logs and a stop control before activating automation.
4. Add consent-based lead follow-up and attributed conversions. At a hypothetical 2% qualified-visitor-to-member conversion, 120 new subscribers require 6,000 qualified visits. Track paid renewals and churn separately. This is planning arithmetic and requires measured conversion data.
5. Validate the public routes, saved chat, staging payments and draft generator with AWS configuration absent. Export any experiments before expiry and confirm there are no AWS runtime calls or schedules. Document the approved deployment and recovery path.

See [preview setup and API checks](chat-first-automation.md) and the [Supabase migration runbook](supabase-migration.md).

## Rebuilt homepage and local operations

The English and Hindi homepages now use the same chat-first hero as the preview. English retains the configured CMS hero copy and links. Hindi uses localized hero copy. The free chart, practitioner directory, bookings, pricing and the other existing home sections continue to use the repository’s data paths.

Membership checkout starts and payment verification emit separate events through the existing analytics integration when configured. Reserving a consultation no longer emits a purchase event. Use verified gateway reports as the financial record.

The marketing workflow now exports copy, a 1080 × 1350 PNG, a vertical cover and an eight-second 1080 × 1920 silent video draft. To reproduce locally, install FFmpeg and the Noto fonts for Latin and Devanagari, run `npm ci`, then run:

```sh
draft="$(node scripts/marketing-draft.mjs /tmp/astronomers-drafts)"
node scripts/marketing-media.mjs "$draft"
```

The uptime workflow can be run manually now. Set `UPTIME_MONITOR_ENABLED=true` after confirming the production host to run it daily at about 9:07 a.m. India time. It checks the configured canonical host (or defaults to www), fails for redirects, non-success responses, platform error headers and network failures, and covers booking, pricing, discovery and crawler endpoints.
