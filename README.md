# Reminders.work

Turn finalized trips, events, and team plans into one calendar link people can
review, subscribe to, and share.

[![Verify](https://github.com/fulln/reminder-work/actions/workflows/verify.yml/badge.svg)](https://github.com/fulln/reminder-work/actions/workflows/verify.yml)
[![Deploy](https://github.com/fulln/reminder-work/actions/workflows/deploy.yml/badge.svg)](https://github.com/fulln/reminder-work/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

[Reminders.work](https://reminders.work/) is a shared-calendar service for plans
that are already settled. Use the Calendar Skill, a browser helper, or the web tool
to turn an AI conversation, itinerary, or schedule into a standard `.ics` calendar
and a subscription link that stays useful across Apple Calendar, Google Calendar,
and Outlook.

The same application also provides install-free email reminders as a separate,
focused capability. Email reminders are activated immediately; recipients retain
an address-wide opt-out that reminder creators cannot reverse.

## Capabilities

- Convert finalized AI itineraries and schedules into standard `.ics` calendars
- Review events, tasks, time zones, and alerts before sharing
- Create one subscribable calendar link for a trip, event, or team schedule
- Use the service from the Calendar Skill, Chrome/Edge helper, userscript, or web
  tool
- Subscribe with Apple Calendar, Google Calendar, or Outlook

### Email reminders

- One-time email reminders without installing an app
- Daily, weekly, and monthly recurrence
- Meeting, deadline, and follow-up presets
- Complete, snooze, reschedule, cancel, and unsubscribe flows
- Direct email scheduling with Turnstile, privacy-preserving rate limits, and
  recipient-controlled suppression
- Account-owned Slack channels and signed HTTPS webhooks as optional fan-out
  destinations
- IANA time-zone and daylight-saving-time handling
- Paired English and Chinese public pages with `/zh/*` language routes
- Keyboard, reduced-motion, mobile, and WCAG-oriented interaction coverage

## Architecture

The application is a Cloudflare-native modular monolith:

- React Router and TypeScript for server rendering and UI
- Cloudflare Workers and Static Assets for the application runtime
- D1 as the source of truth
- Workflows for durable scheduling
- Queues for delivery retries and idempotency
- Cloudflare Email Service for reminder delivery, with hard-bounce and complaint
  events synchronized back into D1 recipient suppression
- Slack Incoming Webhooks installed through OAuth v2 and generic webhooks signed
  with HMAC-SHA256
- Turnstile for abuse prevention
- `fl-user-auth` through a Cloudflare Worker Service Binding for Google and
  GitHub OAuth, site-bound sessions, and logout revocation

Google AdSense is limited to the public capability pages. The reminder composer,
account, management, verification, unsubscribe, calendar, and trust pages do not
load the advertising runtime. The publisher declaration lives in `public/ads.txt`;
consent messaging for regulated regions is configured in the AdSense console.

Google Analytics 4 is optional and limited to public information and capability
pages on the production hosts `reminders.work` / `www.reminders.work`. Set
`GOOGLE_ANALYTICS_ID` to a valid GA4 web-stream measurement ID to enable it.
Local, preview, and other non-production origins never receive the measurement
ID, so development and E2E traffic cannot pollute the production property.
Operational pages and URLs containing reminder or account tokens are excluded.

Domain, application, infrastructure, and presentation boundaries are enforced in CI.
The detailed technical design is available in [docs/architecture.md](docs/architecture.md),
the UI/UX and design system rules live in [docs/design-and-uiux-specification.md](docs/design-and-uiux-specification.md),
and the implementation specification lives in
[specs/001-reminder-web-foundation](specs/001-reminder-web-foundation).

## Local development

Requirements:

- Node.js 22 or newer
- npm

```bash
git clone https://github.com/fulln/reminder-work.git
cd reminder-work
npm ci
cp .dev.vars.example .dev.vars
npm run db:migrate:local
npm run dev
```

The local application is served at `http://127.0.0.1:5173` by default. Local
development uses Cloudflare's test Turnstile configuration and local Wrangler
resources; it does not send production email.

To exercise OAuth locally, also run the sibling
[`fl-user-auth`](https://github.com/fulln/fl-user-auth) Worker. Wrangler connects
the two processes through the configured `AUTH_SERVICE` binding:

```bash
cd ../fl-user-auth
npx wrangler d1 migrations apply fl_user_auth --local
npx wrangler dev --port 8787
```

The relying-site contract uses `reminder-work` and accepts only the exact
`/auth/callback` URLs registered by the authentication service. Session tokens
are validated server-side and stored only in an HttpOnly, SameSite=Lax cookie.

## Quality gates

```bash
npm run verify
```

The verification pipeline runs formatting, linting, dependency-boundary checks,
TypeScript, unit and integration tests, a production build, performance budgets, D1
migrations, accessibility checks, and Playwright browser tests.

Install the repository hooks with:

```bash
./scripts/install-git-hooks.sh
```

## Cloudflare deployment

Before the first deployment, provision D1, Queue, Workflow, Email, and Turnstile
resources, deploy `fl-user-auth`, confirm the D1 database ID in `wrangler.jsonc`,
and configure Worker secrets:

```bash
npx wrangler secret put CONTENT_ENCRYPTION_KEY
npx wrangler secret put TURNSTILE_SECRET_KEY
```

### Automatic deploys from `main`

Pushes and merges to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):
build the app, apply remote D1 migrations, then deploy the Worker with the
repository's pinned Wrangler version. Manual runs are available via
**Actions → deploy → Run workflow**. Concurrent production deploys are serialized
(`concurrency.group: deploy-main`, `cancel-in-progress: false`).

Configure these GitHub Actions repository secrets
(**Settings → Secrets and variables → Actions**):

| Secret | Purpose |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | API token with permission to deploy Workers Scripts and manage D1, Queues, and Workflows for this account |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID that owns the `reminder-work` Worker |

The workflow fails early with a clear error if either secret is missing.

For a one-off local production deploy after secrets are set:

```bash
npm run deploy
```

To enable GA4, create a Web data stream, put its `G-...` measurement ID in the
`GOOGLE_ANALYTICS_ID` Wrangler variable, and disable enhanced measurement's
history-based page-change tracking. The application sends its own page views so
that only the public route allowlist is measured, and only when the request
host is the production site.

Slack delivery is optional. Create a Slack app from
[`docs/integrations/slack-app-manifest.yml`](docs/integrations/slack-app-manifest.yml),
then set the app credentials before deploying:

```bash
npx wrangler secret put SLACK_CLIENT_ID
npx wrangler secret put SLACK_CLIENT_SECRET
```

Webhook destinations need no provider credentials. Their URL and signing secret
are encrypted with `CONTENT_ENCRYPTION_KEY`.

Remote D1 migrations are applied automatically by the deploy workflow. For a
manual remote apply, use Wrangler's `--remote` flag. Review
[the verification notes](specs/001-reminder-web-foundation/verification.md) for
the remaining production-release checks.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a
pull request. Security issues should follow [SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).
