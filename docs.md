# Docs — WavePay

> WavePay developer documentation: merchant registration, checkouts on every rail, wallet push, licensing, webhooks, the payments ledger and MCP tools for agents.

Developer docs

# The whole API in one page

Base URL: `https://t3rnel-wavepay-production.t3ratech.workers.dev`. Public endpoints are rate-limited per client. Merchant endpoints accept `Authorization: Bearer mk_live_…` (or `x-wavepay-service-key`). Agents: [skill.md](https://wavepay.t3ratech.co.zw/skill.md) is the same reference shaped for autonomous clients; `POST /v3/mcp` and `POST /mcp` speak JSON-RPC tools.

### 0 · Open an account

[Continue with Google or GitHub](https://t3rnel-wavepay-v3.t3ratech.workers.dev/portal/signup). The account opens at once and you create your live key (`mk_live_…`) there. For fake money, open a [sandbox account](https://t3rnel-wavepay-v3-test.t3ratech.workers.dev/portal/signup) the same way and create a test key (`mk_test_…`).

The free plan covers 25 payments per 30 days. Only the hashes of your keys are stored; a lost key is replaced in the portal. These keys work with the `/v3` routes and `POST /v2/checkouts` at `https://t3rnel-wavepay-v3.t3ratech.workers.dev`. Keys issued before 24 December 2026 keep working on the older routes, and sign in at the [earlier portal](https://t3rnel-wavepay-production.t3ratech.workers.dev/portal/login).

### 1 · Start a v3 checkout session

```
POST /v3/checkout/sessions
Authorization: Bearer mk_live_…
{
  "productId": "your-product",
  "planId": "growth",
  "couponCode": "SAVE20",
  "locale": "sn",
  "customerEmail": "buyer@x.com",
  "clientReferenceId": "ord_1001"
}
// 201 → { "id": "cs_…", "url": "…/pay/cs_…", "discountMinor": … }
```

Hand the buyer `url` (localized in 24 languages, RTL for `ar`/`arz`/`ur`), create reusable `POST /v3/payment-links`, embed `payme.js`, or call `POST /v2/checkouts` directly.

### 2 · Watch it settle

```
GET /v3/checkout/sessions/<id>
GET /v3/events?after=<seq>         // pull missed events
GET /v3/payments?since=<iso>       // USD payments cursor

// Push delivery + 48h retries + 24h key rotation:
POST /v3/webhooks/test
POST /v3/webhooks/rotate-secret    // 24h dual-secret overlap
```

### 3 · Catalogue, coupons and languages

```
GET /v3/providers                   // live USD rails
GET /v3/languages                   // 24 buyer languages + RTL
POST /v3/coupons                    // percent or fixed USD off
GET /v3/customers                   // customer directory
GET /v2/internal/merchant/catalog   // sites, plans and pricing
```

### WavePay v3 Merchant Platform (`/v3`)

All new merchant APIs live under `/v3` (USD-only) and accept either `Authorization: Bearer mk_…` or `x-wavepay-service-key: mk_…`. Mobile wallet express push routes EcoCash, OneMoney, Telecash, InnBucks and O'mari through PayNow.

| Endpoint | What it does |
| --- | --- |
| `POST /v3/checkout/sessions` | Create a localized hosted checkout session at `/pay/:id` (supports `couponCode`, `locale`, `clientReferenceId`, `successUrl`, `cancelUrl`) |
| `GET /v3/checkout/sessions` · `/:id` · `/:id/expire` | List, inspect, or immediately expire checkout sessions (emits `checkout.session.expired`) |
| `POST /v3/payment-links` · `/:id/disable` | Reusable shareable USD payment links |
| `POST /v3/buttons` · `/:id/disable` | Configure embeddable `payme.js` buttons (`<script src="https://wavepay.t3ratech.co.zw/payme.js"></script>`) + open-amount `POST /v3/public/button-sessions` |
| `GET/POST /v3/customers` | Upsert and list merchant customers with preferred buyer locale |
| `GET/POST /v3/coupons` · `GET /v3/coupons/:id` · `DELETE /v3/coupons/:id` | Create percent or fixed USD discount coupons, inspect redemptions, and disable codes (`POST /v3/coupons/:id/disable`) |
| `GET /v3/events` · `POST /v3/events/replay` | Monotonic sequence-cursor event pull API (7 / 90 / 365 day retention by plan) plus delivery replay |
| `GET /v3/payments` | Cursor-paged USD settlement ledger for merchants |
| `GET /v3/webhooks/deliveries` · `POST /v3/webhook-deliveries/:id/resend` | Inspect outbox delivery attempts and resend failed deliveries |
| `POST /v3/webhooks/test` · `POST /v3/webhooks/rotate-secret` | Fire signed `webhook.test` events and rotate HMAC secrets with a 24h dual-signature overlap; failed deliveries retry for 48h (8 attempts) and alert by email at 24h |
| `GET /v3/languages` · `GET /v3/providers` · `GET /v3/health` | 24 buyer checkout & email languages (RTL for `ar`, `arz`, `ur`), live USD rails, and Postgres readiness |

### MCP — tools for agents

```
POST /v3/mcp                    // v3 sessions, coupons, events, payments, languages
POST /mcp                       // JSON-RPC 2.0 (v2 checkout, licensing, billing)
{"jsonrpc":"2.0","id":1,"method":"tools/list"}
// Merchant tools read Authorization: Bearer mk_… or
// x-wavepay-service-key on the HTTP request, same as REST.
```

### Licensing (optional, built in)

```
POST /v2/licensing/checkout    // sells + emails a licence key
POST /v2/licensing/activate    // { "licenseKey", "deviceId" } → signed entitlement
POST /v2/licensing/recover     // mails the buyer a fresh key
GET  /v2/licensing/public-key  // Ed25519 trust root — verify entitlements offline
```

T3rnel Browser sells Pro on this exact flow in production.

### v2 Merchant endpoints

| Endpoint | What it does |
| --- | --- |
| `POST /v2/internal/payments` | Your settlement ledger — idempotent drain with `since`/`limit` cursors |
| `POST /v2/internal/coupons/mint` | Mint discount codes on your products (Basic+) |
| `GET /v2/internal/merchant/catalog` | Everything your key can sell: sites, plans, live prices |
| `GET/PUT/DELETE /v2/internal/merchant/settlement[/{provider}]` | Connect your own PayPal account so payments land with you; credentials are checked, sealed and never returned |
| `GET /v2/price-list` | WavePay's own price list: plans, usage schedule, modes (also [/pricing.json](https://wavepay.t3ratech.co.zw/pricing.json)) |
| `GET /v2/internal/merchant/invoices` | Your usage invoices: month, amount, status |
| `GET /v2/crypto/rails` | The crypto rails and which can be quoted right now; pay with `provider: "crypto"` and `method` set to a rail id |
| `GET /v2/internal/merchant/usage` | Your usage meter for the month and the total due |
| `POST /v2/internal/sites/webhook` | Set the settlement webhook for a site (secret returned once) |
| `POST /v2/test/settle` | Test-mode settlement — exercise the webhook end-to-end, no money moves |
| `POST /v2/test/billing/run` | Test key only — run the billing engine as if `advanceDays` had passed, to exercise renewals, instalments and dunning |
| `GET /v2/features` | Which flagged capabilities are on for live money (test keys can use all of them) |
| `POST /v2/internal/subscriptions` | Open a subscription (needs `Idempotency-Key`); `GET` lists, `/cancel` ends |
| `POST /v2/internal/bnpl` | Buy now, pay later on a card: deposit now, instalments until the total is paid |
| `POST /v2/internal/refunds` | Refund a settled PayPal or test payment, in part or in full |
| `POST /v2/internal/subscriptions/pause` | Pause a subscription (also at 2Checkout); `/resume` undoes it, `/price` changes the renewal price |
| `POST /v2/twocheckout/ipn` | 2Checkout's signed order, renewal, refund and chargeback notifications (and `/lcn` for subscription changes) — called by 2Checkout, not by you |
| `POST /v2/internal/checkouts/otp` | Complete an O'mari payment with the buyer's one-time PIN |

### Test mode

A free [sandbox account](https://t3rnel-wavepay-v3-test.t3ratech.workers.dev/portal/signup) gives you test keys (`mk_test_…`). A test key calls the same routes but settles through a simulator that never contacts a provider and never counts against your cap. Choose the outcome with Paynow's test phones: `0771111111` paid, `0772222222` paid after ten seconds, `0773333333` cancelled, `0774444444` failed; or tag the email (`+decline`, `+cancel`, `+delay`). A test checkout's URL is a hosted page with Approve and Decline buttons. Read [the test-mode guide](https://wavepay.t3ratech.co.zw/guide-test-mode.html).

### Subscriptions, instalments and refunds

**Automatic** collection charges a saved card (Paynow card tokens, once Paynow has approved them for the deployment) or a PayPal subscription. **invoice_and_remind** sends a payment request each period and is the only mode for EcoCash, OneMoney, InnBucks and O'mari, which cannot be debited unattended. **BNPL** takes a deposit and collects the rest from a non-prepaid card until the total is paid; WavePay collects, it does not lend. **Refunds** work for PayPal and test payments; Paynow documents no refund API. These are switched on per deployment — check `GET /v2/features`. See [recurring payments](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html) and [buy now, pay later](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html).

### Rails and rules

**paynow** — hosted PayNow checkout: Visa, Mastercard, ZimSwitch, EcoCash, OneMoney, Telecash, InnBucks, O'mari. **paynow-mobile** — express wallet push to a phone (all five Zimbabwe wallets via PayNow). **twocheckout** — Verifone's 2Checkout: international cards and PayPal, merchant of record, 2Checkout-billed subscriptions, refunds, signed IPN/LCN notifications. **paypal** — international buyers, USD. Money is minor units in USD (900 = $9.00). Free tier caps at 25 payments/30 days — the cap refuses checkouts as `MERCHANT_LIMIT_REACHED`, never mid-payment. Idempotency-Key retries return the same checkout; `mk_test_…` keys run every route with fake money.
