# Astronomers chat-first preview

## Run it

1. Use Node 22 or later and run `npm ci` and `npm run dev`.
2. Open `/chat-preview` or `/hi/chat-preview`. The topic buttons work with saved answers without cloud credentials. Booking and chart buttons lead to the existing site routes.
3. To test generated answers in a staging environment, set `CHAT_PREVIEW_AI=true`, the existing AI API key and both Turnstile keys. Use the same staging data-store configuration as the app. The endpoint uses the shared daily AI request cap. Only a selected topic and an approved reference answer go to the model. Check generated replies in both languages, then disable the flag and check the saved-answer fallback.
4. Run `node scripts/marketing-draft.mjs /tmp/astronomers-drafts` for a local example. The **Weekly social drafts** workflow collects the output as an artifact and schedules Monday runs around 8:47 a.m. India time after it reaches the default branch. The drafts include channel-specific copy and tracked links. Review them and verify the site is serving those destinations before scheduling any posts.

## Production and AWS

The Free Plan in the console ends December 14, 2026 or on credit depletion if earlier. AWS access stops at expiry. AWS documents 90 days of retention with recovery through a Paid plan during that period. Export any test outputs or assets to infrastructure you will keep before expiry.

Keep the domain with GoDaddy and code in GitHub. Verify the active production deployment and its billing or pause status before cutting over the domain. The repository documents Vercel deployment and Firebase data paths. Treat the existing Supabase cutover as a separate data migration. Use its runbook, rehearse against a copy, and verify authentication, bookings, ledger totals and webhook behavior before switching. Keep transactions and charts on the existing engines.

Spend AWS credits on disposable tests only. If Bedrock Playground is available with an eligible model in the account, compare English, Hindi and Hinglish replies with synthetic questions and export the results. Compare latency, factual accuracy against approved answers and expected cost. This branch requires zero AWS services. Long-term hosting, database, model and messaging costs depend on the other providers and their quotas. The saved guide keeps the entry point available if model generation is disabled or unavailable.

## What to connect before launch

| Stage | Work and acceptance check |
| --- | --- |
| Restore serving | Identify the hosting project linked to the domain, resolve its pause, and check the home, pricing and booking routes. Use a staging deployment for the redesign. |
| Chat-first home | Verify the preview on mobile in both languages. Connect chat actions through existing tool, account and booking entry points. Open-ended conversations require stronger evaluation, crisis handling and escalation before activation. |
| Instagram and Facebook | Confirm owned handles, professional account and Page access. Use Meta's publishing APIs with the required permissions. Test on a controlled destination before enabling a publishing queue. |
| YouTube | Confirm channel ownership and OAuth. Upload a private test Short and check API project eligibility for public publishing. Generate or record original video assets with captions. |
| Marketing automation | Add a reviewed content library, persistent job queue with unique publication keys, a dry run, and alerts for failed or ambiguous delivery. Test retry behavior before enabling automatic publishing. |
| Lead and retention | Add opt-in and opt-out records, track chat-to-booking conversion without birth data, and reintroduce notification jobs with per-run caps and idempotency keys. |
| Launch | Verify mobile accessibility, bilingual URLs and redirects, staging payments, backups, monitoring, and recovery with AWS disabled. |

Official references are [AWS Free Plan](https://aws.amazon.com/free/free-tier-faqs/), [Instagram API publishing](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api), [Facebook Page Feed](https://developers.facebook.com/docs/graph-api/reference/page/feed/), and [YouTube uploads](https://developers.google.com/youtube/v3/docs/videos/insert).
