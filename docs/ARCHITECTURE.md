# Shift architecture (initial)

- **Frontend:** static HTML/CSS/JavaScript served through Cloudflare Assets.
- **Runtime:** Cloudflare Worker (`src/worker.js`).
- **API:** API routing under `/api/`.
- **Database:** Cloudflare D1; schema begins in `database/schema.sql`.
- **Future modules:** merchant identity and onboarding, API keys, hosted payment links, payment provider integrations, ledger, commissions, payouts, reporting, audit trails.

## Principles
1. Monetary amounts use integer minor units (for ZAR, cents), never floating-point arithmetic.
2. Ledger records should be immutable; corrections should use reversing entries.
3. Payment and webhook handling must be idempotent.
4. Secrets must be stored in Cloudflare secrets, not source code.
5. Separate merchant-facing and internal administrative permissions.
6. Real processing and custody must rely on lawful, approved arrangements and compliant partners.