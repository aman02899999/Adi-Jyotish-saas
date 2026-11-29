# Host Astronomers.in on Google Cloud

Use Firebase App Hosting in the existing Firebase project `ask-astrologer-2c5b5`. The repository uses Next.js server routes, Firebase Auth, Firestore and Storage. App Hosting builds the application from GitHub and runs it on Cloud Run. It requires the Blaze billing plan. The instance settings allow scaling to zero and cap the backend at three instances. Build, storage, traffic and other services can still incur charges.

## Prepare the backend

1. In Firebase Console, confirm the project ID, current billing plan and Firestore location. Choose an available App Hosting region close to the existing database.
2. Create an App Hosting backend connected to `aman02899999/Adi-Jyotish-saas`, with the repository root as the app directory. Select the migration branch for the first rollout. Keep automatic rollouts disabled until verification.
3. Populate the Secret Manager names referenced by `apphosting.yaml` with the existing production values and grant the backend access. For each existing secret use `firebase apphosting:secrets:grantaccess SECRET_NAME --backend BACKEND_ID --project ask-astrologer-2c5b5`. Use the current private Firebase credential exactly as previously configured because the application also uses it in two-factor challenge signing. The three NEXT_PUBLIC Firebase settings are embedded in the client build.
4. Inventory the active deployment settings against `.env.example`. Before rollout, add a Secret Manager reference to the manifest for each enabled integration, including payment and webhook credentials, the existing payout encryption key, AI readings, transactional mail and chat. Preserve the current database and authentication selection and any existing signing keys. Client settings need BUILD availability. Private provider keys need RUNTIME availability. Keep payment bypass and free-reading overrides off.
5. Trigger a rollout. Confirm that the Google build log includes the native chart addon build or load check from the repository build script. Review Cloud Run logs for missing configuration.

## Verify and move traffic

Open the generated backend URL. Verify both homepages, the Kundli chart calculation, account sign-in, a member-only page and existing reading history. Add the preview hostname to approved authentication and challenge-provider domains where required. Exercise payment and webhook delivery in a test environment. Keep live payment and webhook credentials separate from test credentials.

Record the current apex and www DNS records and TTLs. In App Hosting add both domains and follow the displayed ownership, certificate and routing records for each. Preserve unrelated DNS records. Confirm valid HTTPS for both hostnames, that the apex directs visitors to www, and that production sign-in, chart generation and webhook delivery work on the original domain. Verify the scheduled uptime check against the public hostname.

For a bad application revision, roll back to a verified Google rollout. For a DNS rollback, restore the recorded routing values only after confirming the former host serves a healthy deployment. The previous Vercel deployment returned HTTP 402 during migration preparation.
