# AGENTS.md — WavePay

> What this service is, and the rules for operating it autonomously. Canonical
> machine onboarding lives at https://wavepay.t3ratech.co.zw/skill.md.

## What this is

WavePay is a checkout, licensing and settlement API for software. One
integration reaches Zimbabwean wallet rails (EcoCash, OneMoney, InnBucks,
Telecash, O'mari, ZimSwitch) and international rails (Visa, Mastercard,
PayPal). A person opens the account with Google or GitHub; an agent then needs only the key.

This site is the human surface; the API is at
`https://t3rnel-wavepay-production.t3ratech.workers.dev`.

## Interfaces (in preference order)

| Interface | Where | Auth |
|---|---|---|
| MCP, v3 (Streamable HTTP) | `POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/mcp` | key; public reads need none |
| REST, v3 | `https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/*` and `POST /v2/checkouts` | `Authorization: Bearer mk_live_…` |
| MCP, v2 | `POST https://t3rnel-wavepay-production.t3ratech.workers.dev/mcp` | key; public reads need none |
| REST, v2 | `https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/*` | `x-wavepay-service-key: mk_live_…` issued before 24 December 2026 |
| OpenAPI | `https://wavepay.t3ratech.co.zw/openapi.json` | — |
| Agent card | `https://wavepay.t3ratech.co.zw/.well-known/agent-card.json` | — |
| WebMCP tools | `/portal` and `/admin` register read-only tools via `document.modelContext` (Chrome 149+); JSON mirrors at `/portal/api/*` and `/admin/api/*` | session cookie |

Getting a key: a person opens https://t3rnel-wavepay-v3.t3ratech.workers.dev/portal/signup,
continues with Google or GitHub, and creates a live key. It is free and opens at once. For fake
money they do the same at https://t3rnel-wavepay-v3-test.t3ratech.workers.dev/portal/signup and
create a test key, which works at that address only.

## Permissions

- Allowed: every public read (`/v2/providers`, `/v2/pricing`,
  `/v2/checkouts`, status polls), every merchant-scoped call once keyed.
- Never: create checkouts against sites not bound to your merchant
  (`MERCHANT_SCOPE`), or poll status faster than your checkout's lifecycle needs —
  `GET /v2/checkouts/:ref/status` is cheap; abuse is not free.

## Sequences that matter

- Before writing, call `GET /v2/internal/merchant/catalog` — it is the
  sign-in check and it returns the live prices you may sell.
- Webhooks: verify `x-wavepay-signature` as `hex_hmac_sha256(secret,
  t.raw_body)` and enforce the 300s replay window — the spec is in
  `docs.html` and `openapi.json`.
- `mk_test_*` keys settle through a simulator and never touch a provider — use
  them for every integration test, never live keys. Pick the outcome with
  Paynow's test phones (`0771111111` paid, `0772222222` delayed, `0773333333`
  cancelled, `0774444444` failed); `POST /v2/test/billing/run` advances time for
  subscriptions and instalments.
- Subscriptions, BNPL and refunds are feature-flagged: read `GET /v2/features`
  before relying on one for live money. EcoCash, OneMoney, InnBucks and O'mari
  cannot be debited unattended — never promise auto-renewal on a wallet.

## Identity and errors

- Errors are JSON `{ error: "<CODE>", message: "<what happened>" }` and carry
  the right status — 401 bad key, 403 scope, 409 duplicate, 422 invalid input.
- A bad key is refused loudly, never silently downgraded to anonymous.
- Payment references (`pay_…`) are your reconciliation handles — persist them.

## What we will never do

Hold card numbers (providers do), auto-extend a quota after settlement
fails, or log a plaintext key — keys are SHA-256 stored and shown once.
