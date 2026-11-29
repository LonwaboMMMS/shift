# Shift

Shift is a web-first payment platform project designed for deployment on Cloudflare. The initial build lays out the platform's core modules and development foundation.

## Core modules
- Payment API
- Merchant dashboard
- Payment links
- Commission engine
- Merchant onboarding
- Payout interface
- Transaction ledger

## Initial stack
- Cloudflare Workers (application/API runtime)
- Cloudflare D1 (database)
- Static web UI (HTML, CSS, JavaScript)

## Development status
This repository contains an initial scaffold only. No real payments, payout execution, card processing, or merchant funds custody is implemented. These require appropriately licensed/regulated partners, secure operational controls, and compliance review.

## Setup
1. Install Wrangler: `npm install`
2. Configure the Cloudflare account and D1 database in `wrangler.toml`.
3. Run locally: `npm run dev`

See `docs/ARCHITECTURE.md` and `docs/ROADMAP.md`.