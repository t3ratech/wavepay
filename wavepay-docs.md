# WavePay API reference

Base URL: https://t3rnel-wavepay-production.t3ratech.workers.dev; for /v3 routes https://t3rnel-wavepay-v3.t3ratech.workers.dev. Site: https://wavepay.t3ratech.co.zw. Updated 2026-10-31.

One-file version of https://wavepay.t3ratech.co.zw/docs/index.html for language models and for download.

## Get started

1. Open an account at https://t3rnel-wavepay-v3.t3ratech.workers.dev/portal/signup: continue with Google or GitHub, and create your live key (`mk_live_…`) there. It is free and opens at once. Those keys work with the /v3 routes and POST /v2/checkouts at https://t3rnel-wavepay-v3.t3ratech.workers.dev; the /v2/internal routes answer only keys issued before 24 December 2026.
2. For fake money, open a sandbox account at https://t3rnel-wavepay-v3-test.t3ratech.workers.dev/portal/signup and use its `mk_test_…` key at https://t3rnel-wavepay-v3-test.t3ratech.workers.dev; same routes, simulator settlement.
3. `POST /v3/checkout/sessions` (with `Authorization: Bearer mk_…`) creates a hosted session in 24 languages (plus `payme.js` buttons, payment links, coupons, and 48h retried webhooks / `/v3/events` pull). Or use `POST /v2/checkouts` with `Idempotency-Key`.

Money is USD minor units. `/v3` accepts `Authorization: Bearer mk_…` or `x-wavepay-service-key`; `/v2/internal` uses `x-wavepay-service-key`. Providers: paynow (EcoCash, OneMoney, Telecash, InnBucks, O'mari, ZimSwitch, Visa, Mastercard), paynow-mobile, paypal, crypto (method = rail id), twocheckout where enabled.

## Checkouts and payments

Create a checkout or v3 hosted session/link/button, send the buyer to the hosted page (or push a wallet prompt), and read the result.

#### `GET /v2/providers`

Enabled payment rails on this deployment

Authentication: None (public)

Responses: 200 { providers: [{ id, label, methods }] }

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/providers
```

#### `GET /v2/pricing`

Plans, prices and promotions for a product

Authentication: None (public)

Responses: 200 { plans: [{ planId, priceMinor, currency, promotion }] }

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/pricing
```

#### `POST /v2/checkouts`

Create a buyer-facing hosted checkout

Authentication: None (public)

Body (JSON): `productId` (string), `planId` (string), `provider` (string), `email` (string), `amountMinor` (integer), `currency` (string)

Responses: 201 { reference: pay_…, checkoutUrl, provider, amountMinor, currency, test }

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/checkouts \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","provider":"…","email":"…","amountMinor":0,"currency":"…"}'
```

#### `GET /v2/checkouts/{reference}/status`

Poll a checkout's settlement status

Authentication: None (public)

Responses: 200 { reference, state, amountMinor, currency }

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/checkouts/<reference>/status
```

#### `POST /v2/internal/checkouts`

Create a server-side checkout (merchant-scoped)

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `productId` (string), `planId` (string), `provider` (string), `email` (string), `externalSubject` (string), `amountMinor` (integer), `currency` (string)

Responses: 201 { reference, checkoutUrl, provider, amountMinor, currency, test }; 403 MERCHANT_SCOPE — product not bound to this merchant

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/checkouts \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","provider":"…","email":"…","externalSubject":"…","amountMinor":0,"currency":"…"}'
```

#### `POST /v2/internal/checkouts/status`

Poll a checkout's status (merchant)

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { reference, state }

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/checkouts/status \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `POST /v2/internal/payments`

Reconciliation ledger — idempotent drain with since/limit cursors

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { payments: [{ reference, amountMinor, currency, settledAt }], cursor }

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/payments \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `POST /v2/internal/checkouts/otp`

Complete an O'mari payment with the buyer's one-time PIN

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `reference` (string), `otp` (string)

Responses: 200 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/checkouts/otp \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"reference":"…","otp":"…"}'
```

#### `GET /v3/providers`

Enabled payment rails in USD (PayNow, Mobile push, Pesepay, Flutterwave, Paystack, Paddle, Lemon Squeezy, Polar, 2Checkout, SWIFT, PayPal, USDT-BSC, Crypto)

Authentication: None (public)

Responses: 200 { providers, currency: 'USD' }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/providers
```

#### `GET /v3/checkout/sessions`

List merchant checkout sessions

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { sessions }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout/sessions \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/checkout/sessions`

Create a hosted WavePay v3 checkout session (USD, optional merchant coupon and localized buyer UI)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `productId` (string), `planId` (string), `amountMinor` (integer), `currency` (USD), `couponCode` (string), `locale` (string), `buyerCountry` (string), `vatId` (string), `withdrawalWaiverAccepted` (boolean), `successUrl` (string), `cancelUrl` (string)

Responses: 201 { id, url, status, amountMinor, discountMinor, currency }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout/sessions \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","amountMinor":0,"currency":"USD","couponCode":"…","locale":"…","buyerCountry":"…","vatId":"…","withdrawalWaiverAccepted":true,"successUrl":"…","cancelUrl":"…"}'
```

#### `GET /v3/checkout/sessions/{id}`

Fetch a single checkout session

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 CheckoutSession object; 404 NOT_FOUND

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout/sessions/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/checkout/sessions/{id}/expire`

Expire an open checkout session immediately and emit checkout.session.expired

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { ok, id, status: 'expired' }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout/sessions/<id>/expire \
  -H 'Authorization: Bearer mk_live_…'
```

#### `GET /v3/payment-links`

List reusable payment links

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { sessions }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/payment-links \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/payment-links`

Create a reusable payment link

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `productId` (string), `planId` (string), `amountMinor` (integer), `title` (string)

Responses: 201 Reusable Payment Link object

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/payment-links \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","amountMinor":0,"title":"…"}'
```

#### `POST /v3/payment-links/{id}/disable`

Disable a reusable payment link

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { ok, id, status }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/payment-links/<id>/disable \
  -H 'Authorization: Bearer mk_live_…'
```

#### `GET /v3/buttons`

List payme.js embeddable buttons

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { buttons }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/buttons \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/buttons`

Create a payme.js checkout button configuration

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `productId` (string), `planId` (string), `label` (string), `amountMinor` (integer), `theme` (dark|light), `locale` (string)

Responses: 201 Button configuration

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/buttons \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","label":"…","amountMinor":0,"theme":"dark","locale":"…"}'
```

#### `POST /v3/buttons/{id}/disable`

Disable a payme.js button configuration

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { ok, id, active: false }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/buttons/<id>/disable \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/public/button-sessions`

Mint an ephemeral Checkout Session when a buyer clicks a payme.js button

Authentication: None (public)

Body (JSON): `buttonId` (string), `locale` (string), `successUrl` (string), `cancelUrl` (string)

Responses: 201 { id, url, locale, expiresAt }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/public/button-sessions \
  -H 'content-type: application/json' \
  -d '{"buttonId":"…","locale":"…","successUrl":"…","cancelUrl":"…"}'
```

#### `GET /v3/checkout-sessions`

List merchant checkout sessions (hyphenated alias)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { sessions }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout-sessions \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/checkout-sessions`

Create a hosted WavePay v3 checkout session (hyphenated alias)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 201 { id, url, status, amountMinor, discountMinor, currency }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout-sessions \
  -H 'Authorization: Bearer mk_live_…'
```

## Merchants, sites and keys

Manage v3 products, customers and supported languages, bind products to sites, and read what a key can sell.

#### `POST /v2/register`

Retired: answers 410. A person opens the account at https://t3rnel-wavepay-v3.t3ratech.workers.dev/portal/signup

Authentication: None (public)

Responses: 410 MERCHANT_REGISTRATION_RETIRED

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/register
```

#### `GET /v2/internal/merchant/catalog`

Everything this key can sell — sites, plans, live prices. The sign-in check.

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { merchantId, sites: [{ siteId, products, plans }], key: { mode, planId } }; 401 key missing, wrong, or revoked — refused loudly

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/merchant/catalog \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `POST /v2/internal/sites/webhook`

Set or rotate a site's settlement webhook URL+secret (secret shown once)

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { webhookUrl, secret }

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/sites/webhook \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `GET /v3/health`

Shallow process liveness check (database is unchecked unless ?deep=1)

Authentication: None (public)

Responses: 200 { status: 'ok', service: 't3rnel-wavepay', version, environment, database: 'unchecked' }; 503 Database unconfigured or unreachable when ?deep=1

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/health
```

#### `GET /v3/languages`

List all 24 supported buyer checkout, email, and receipt languages including RTL scripts (ar, arz, ur)

Authentication: None (public)

Responses: 200 { version, default, rtl, count: 24, languages }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/languages
```

#### `GET /v3/customers`

List merchant customers

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { customers }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/customers \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/customers`

Create or upsert a customer by normalized email

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `email` (string), `name` (string), `phone` (string), `preferredLocale` (string)

Responses: 201 Customer object

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/customers \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"email":"…","name":"…","phone":"…","preferredLocale":"…"}'
```

#### `GET /v3/customers/{id}`

Fetch a single merchant customer by id

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 Customer object; 404 NOT_FOUND

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/customers/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

#### `GET /v3/products`

List active catalog products

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { products }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/products \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/products`

Create or update a merchant product

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `id` (string), `name` (string), `returnUrl` (string)

Responses: 201 { id, name, active }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/products \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…","name":"…","returnUrl":"…"}'
```

#### `POST /v3/products/{id}/plans`

Create or update a plan and USD price across rails

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `id` (string), `name` (string), `amountMinor` (integer)

Responses: 201 { productId, planId, amountMinor, currency: 'USD' }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/products/<id>/plans \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…","name":"…","amountMinor":0}'
```

## Where the money lands

Connect your own provider account so the provider pays you directly. WavePay never holds your money in this mode.

#### `GET /v2/internal/merchant/settlement`

The provider accounts your key has connected (masked); the secret is never returned

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { accounts: [{ provider, mode: 'own-keys', environment, account, status, connectedAt, verifiedAt }] }; 403 a global key, which has no merchant

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/merchant/settlement \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `PUT /v2/internal/merchant/settlement/{provider}`

Connect your own provider account so the money lands with you (own keys). Credentials are checked with the provider, sealed, and never returned

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `clientId` (string), `clientSecret` (string), `environment` (sandbox|production)

Responses: 200 { account: { provider, mode, environment, account, status, connectedAt, verifiedAt } }; 400 SETTLEMENT_PROVIDER_UNSUPPORTED or INVALID_REQUEST; 403 LIVE_KEY_REQUIRED (a test key cannot hold an account) or a global key; 422 CREDENTIALS_REJECTED (the provider refused them) or ENVIRONMENT_MISMATCH (sandbox keys on a production Worker, or the reverse)

```sh
curl -sX PUT https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/merchant/settlement/<provider> \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"clientId":"…","clientSecret":"…","environment":"sandbox"}'
```

#### `DELETE /v2/internal/merchant/settlement/{provider}`

Disconnect the account; later payments settle through the deployment's account again

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { disconnected: boolean }

```sh
curl -sX DELETE https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/merchant/settlement/<provider> \
  -H 'x-wavepay-service-key: mk_live_…'
```

## Pricing and usage

WavePay's own price list and your usage meter. The same data is at /pricing.json.

#### `GET /v2/price-list`

WavePay's own price list: plans, the usage schedule and the modes (same data as /pricing.json)

Authentication: None (public)

Responses: 200 { currency, plans: [{ id, name, monthlyMinor, annualMinor, includedPayments, sites }], usage: { tiers }, providerFees, modes }

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/price-list
```

#### `GET /v2/internal/merchant/usage`

This month's usage meter for your key: payments, included allowance, usage fee by tier, total due

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { month, plan, payments, includedPayments, nonUsdPayments, usage: { feeMinor, chargedPayments, byTier }, totalDueMinor }; 403 a global key, which has no merchant

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/merchant/usage \
  -H 'x-wavepay-service-key: mk_live_…'
```

## Crypto

Eleven rails quoted in US dollars. The buyer sends the exact amount; the exchange deposit settles the payment.

#### `GET /v2/crypto/rails`

The crypto rails WavePay takes (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC) and which can be quoted right now

Authentication: None (public)

Responses: 200 { rails: [{ id, symbol, network, address, confirmations, quotable }] }

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/crypto/rails
```

#### `POST /v2/internal/crypto/rates`

Global key: store coin prices in US dollars (a checkout refuses a rate older than ten minutes)

Authentication: Global service key (operator only)

Responses: 200 { ok, coins }; 400 unknown coin or a price that is not positive

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/crypto/rates \
  -H 'x-wavepay-service-key: <global key>'
```

#### `POST /v2/internal/crypto/pending`

Global key: open crypto payments with rail, exact base-unit amount and address — what the watcher looks for

Authentication: Global service key (operator only)

Responses: 200 { payments: [{ reference, rail, baseUnits, address, createdAt }] }

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/crypto/pending \
  -H 'x-wavepay-service-key: <global key>'
```

#### `POST /v2/internal/crypto/settle`

Global key: settle a payment from a deposit the exchange credited. Re-verified: rail, address, exact amount, and the transaction never settled a payment before

Authentication: Global service key (operator only)

Responses: 200 the payment's status; 409 TRANSFER_ALREADY_USED; 422 PAYMENT_MISMATCH — not the deposit that was asked for

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/crypto/settle \
  -H 'x-wavepay-service-key: <global key>'
```

## Subscriptions, instalments and refunds

Recurring charges, buy-now-pay-later schedules and refunds.

#### `POST /v2/internal/subscriptions`

Open a subscription (flag: recurring; test keys always)

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `productId` (string), `planId` (string), `provider` (paynow|paynow-mobile|paypal), `email` (string), `phone` (string), `externalSubject` (string), `collection` (automatic|invoice_and_remind), `method` (string)

Responses: 201 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/subscriptions \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","provider":"paynow","email":"…","phone":"…","externalSubject":"…","collection":"automatic","method":"…"}'
```

#### `GET /v2/internal/subscriptions`

List this merchant's subscriptions

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/subscriptions \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `POST /v2/internal/subscriptions/cancel`

Cancel a subscription now or at period end

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `id` (string), `atPeriodEnd` (boolean)

Responses: 200 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/subscriptions/cancel \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…","atPeriodEnd":true}'
```

#### `POST /v2/internal/bnpl`

Start buy-now-pay-later (flag: bnpl; test keys always)

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `productId` (string), `planId` (string), `provider` (paynow|paypal), `email` (string), `externalSubject` (string), `instalments` (integer), `depositMinor` (integer), `intervalDays` (integer)

Responses: 201 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/bnpl \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","provider":"paynow","email":"…","externalSubject":"…","instalments":0,"depositMinor":0,"intervalDays":0}'
```

#### `GET /v2/internal/bnpl`

List this merchant's BNPL plans

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/bnpl \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `POST /v2/internal/bnpl/cancel`

Cancel a BNPL plan

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `id` (string)

Responses: 200 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/bnpl/cancel \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…"}'
```

#### `POST /v2/internal/refunds`

Refund a settled payment (flag: refunds; test keys always)

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `reference` (string), `amountMinor` (integer), `reason` (string), `revokeAccess` (boolean)

Responses: 201 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/refunds \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"reference":"…","amountMinor":0,"reason":"…","revokeAccess":true}'
```

#### `POST /v2/test/billing/run`

Run the billing engine as if advanceDays had passed (mk_test_ keys only)

Authentication: None (public)

Body (JSON): `advanceDays` (integer)

Responses: 200 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/test/billing/run \
  -H 'content-type: application/json' \
  -d '{"advanceDays":0}'
```

#### `POST /v2/internal/subscriptions/pause`

Pause a subscription: keeps paid access, stops the next renewal (also at 2Checkout)

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `id` (string)

Responses: 200 OK; 403 FEATURE_DISABLED or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/subscriptions/pause \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…"}'
```

#### `POST /v2/internal/subscriptions/resume`

Resume a paused subscription

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `id` (string)

Responses: 200 OK; 403 FEATURE_DISABLED or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/subscriptions/resume \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…"}'
```

#### `POST /v2/internal/subscriptions/price`

Change what the next renewals cost (also at 2Checkout)

Authentication: Merchant key in x-wavepay-service-key

Body (JSON): `id` (string), `amountMinor` (integer)

Responses: 200 OK; 403 FEATURE_DISABLED or MERCHANT_SCOPE

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/subscriptions/price \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…","amountMinor":0}'
```

## Licences

Signed entitlements that your software verifies offline.

#### `POST /v2/licensing/checkout`

Sell and email a licence key

Authentication: None (public)

Responses: 201 Checkout created; key emailed on settle

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/licensing/checkout
```

#### `POST /v2/licensing/activate`

Activate a licence key on a device

Authentication: None (public)

Responses: 200 { entitlement } — signed, verifiable offline

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/licensing/activate
```

#### `POST /v2/licensing/recover`

Mail the buyer a fresh licence key

Authentication: None (public)

Responses: 200 Recovery email sent

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/licensing/recover
```

#### `GET /v3/entitlements/unified`

Query unified tier and cross-product unlock across t3rnel-browser, t3rnel-power-testing, and t3rnel-connectors

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { subjectHash, tier, crossProductUnlocked, unlockedProducts, products, entitlements, grants }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/entitlements/unified \
  -H 'Authorization: Bearer mk_live_…'
```

## Coupons and promotions

Discounts as data, minted by the merchant.

#### `GET /v3/coupons`

List merchant discount coupons

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { coupons }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/coupons \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/coupons`

Create a percentage or fixed USD merchant coupon

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `code` (string), `kind` (percent|fixed), `percentOff` (integer), `amountMinor` (integer), `maxRedemptions` (integer)

Responses: 201 MerchantCoupon object

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/coupons \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"code":"…","kind":"percent","percentOff":0,"amountMinor":0,"maxRedemptions":0}'
```

#### `GET /v3/coupons/{id}`

Inspect a merchant coupon and its redemptions

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { coupon, redemptions }; 404 NOT_FOUND

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/coupons/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

#### `DELETE /v3/coupons/{id}`

Disable a merchant coupon

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { ok, id, active: false }

```sh
curl -sX DELETE https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/coupons/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/coupons/{id}/disable`

Disable a merchant coupon (POST alias)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { ok, id, active: false }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/coupons/<id>/disable \
  -H 'Authorization: Bearer mk_live_…'
```

## Webhooks and the ledger

Signed settlement webhooks (including v3 48-hour retries, 24-hour dual-secret rotation and exhausted alerts), USD settlement pull, and cursor-paged event streams.

#### `GET /v3/events`

Cursor-paged pull API for missed or polling-based merchant events

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { events, nextCursor, hasMore }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/events \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/events/replay`

Re-queue specific outbox events onto webhook deliveries

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `sinceSeq` (integer), `afterSeq` (integer), `eventId` (string), `eventIds` (array), `siteId` (string), `limit` (integer)

Responses: 200 { ok, queued }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/events/replay \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"sinceSeq":0,"afterSeq":0,"eventId":"…","eventIds":"…","siteId":"…","limit":0}'
```

#### `GET /v3/payments`

Cursor-paged USD settlement ledger for merchants

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { payments, cursor, hasMore }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/payments \
  -H 'Authorization: Bearer mk_live_…'
```

#### `GET /v3/webhooks/deliveries`

Inspect recent webhook delivery attempts and HTTP status excerpts

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { deliveries }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhooks/deliveries \
  -H 'Authorization: Bearer mk_live_…'
```

#### `GET /v3/webhook-deliveries`

Inspect recent webhook delivery attempts (alias of /v3/webhooks/deliveries)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { deliveries }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhook-deliveries \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/webhook-deliveries/{id}/resend`

Re-queue a webhook delivery for immediate redelivery

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { ok, id, status: 'pending' }; 404 NOT_FOUND

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhook-deliveries/<id>/resend \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/webhooks/test`

Send a signed webhook.test delivery immediately to verify your endpoint

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `siteId` (string)

Responses: 200 { delivered, webhookUrl, responseStatus }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhooks/test \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"siteId":"…"}'
```

#### `POST /v3/webhooks/rotate-secret`

Rotate webhook signing secret with a 24-hour dual-signature overlap window

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `siteId` (string)

Responses: 200 { siteId, webhookSecret, previousSecretGraceUntil }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhooks/rotate-secret \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"siteId":"…"}'
```

#### `POST /v3/webhooks/retries/run`

Trigger due webhook retry deliveries and 24-hour exhausted notifications now

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { delivered, failed, alerted }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhooks/retries/run \
  -H 'Authorization: Bearer mk_live_…'
```

#### `GET /v3/marketplace/creators/{id}/ledger`

Inspect a marketplace creator's 80/20 earnings balance and $50 payout eligibility

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { creatorId, currency: 'USD', availableMinor, paidOutMinor, minPayoutMinor: 5000, canPayout, entries, payouts }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/marketplace/creators/<id>/ledger \
  -H 'Authorization: Bearer mk_live_…'
```

## MCP and agents

The same API as MCP tools, plus the machine-readable files agents read.

#### `POST /mcp`

MCP endpoint — JSON-RPC 2.0 over HTTP. Tools: wavepay_register (retired), wavepay_providers, wavepay_pricing, wavepay_checkout, wavepay_checkout_status, wavepay_features, wavepay_subscribe, wavepay_bnpl, wavepay_refund, wavepay_test_billing_run, wavepay_catalog

Authentication: None (public)

Responses: 200 JSON-RPC response

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/mcp
```

#### `POST /v3/mcp`

Model Context Protocol (JSON-RPC 2.0) server covering v3 checkout sessions, coupons, events, and 24-language discovery

Authentication: None (public)

Responses: 200 JSON-RPC 2.0 response

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/mcp
```

## Test mode

A test key uses the same routes with fake money.

#### `POST /v2/test/settle`

Settle a test checkout end-to-end — exercises the webhook without touching a provider (mk_test_* keys only)

Authentication: None (public)

Responses: 200 Settled in test mode

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/test/settle
```

#### `GET /v2/test/pay/{reference}`

Hosted page for a test checkout: Approve or Decline (test payments only)

Authentication: None (public)

Responses: 200 HTML; 409 NOT_A_TEST_PAYMENT

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/test/pay/<reference>
```

## Everything else

Routes that fit no other resource.

#### `GET /v2/site/providers`

Providers the public website may describe

Authentication: None (public)

Responses: 200 { view: 'all'|'real', providers: [{ id, name, accepts, instruments, live }] }

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/site/providers
```

#### `GET /v2/mail/unsubscribe`

Unsubscribe confirmation page

Authentication: None (public)

Responses: 200 HTML confirmation page; 400 Link altered or incomplete

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/mail/unsubscribe
```

#### `POST /v2/mail/unsubscribe`

Unsubscribe (or resubscribe)

Authentication: None (public)

Responses: 200 HTML result page; 400 Link altered or incomplete

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/mail/unsubscribe
```

#### `POST /v2/internal/mailing/import`

Import another product's registrants onto the mailing list

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { received, added, existing, invalid }; 400 Invalid source or addresses; 401 Not the global service key

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/mailing/import \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `GET /v2/features`

Which flagged capabilities are on for live money (test keys can use all)

Authentication: None (public)

Responses: 200 { features: [{flag, live, test}] }

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/features
```

#### `GET /v2/internal/payment-methods`

Saved payment methods (never the token)

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/payment-methods \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `GET /v2/internal/paypal/disputes`

PayPal disputes (operator key, flag: disputes)

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 OK; 403 FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/paypal/disputes \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `POST /v2/twocheckout/ipn`

2Checkout IPN: signed order, renewal, refund and chargeback notification

Authentication: None (public)

Responses: 200 Acknowledged; 202 Acknowledged, nothing to do; 401 PROVIDER_SIGNATURE_INVALID

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/twocheckout/ipn
```

#### `GET /v2/twocheckout/ipn`

2Checkout IPN endpoint liveness (2Checkout checks a URL with a GET when it is saved)

Authentication: None (public)

Responses: 200 {ok, endpoint}

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/twocheckout/ipn
```

#### `POST /v2/twocheckout/lcn`

2Checkout LCN: signed subscription change notification

Authentication: None (public)

Responses: 200 Acknowledged; 202 Acknowledged, nothing to do; 401 PROVIDER_SIGNATURE_INVALID

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/twocheckout/lcn
```

#### `GET /v2/twocheckout/lcn`

2Checkout LCN endpoint liveness (2Checkout checks a URL with a GET when it is saved)

Authentication: None (public)

Responses: 200 {ok, endpoint}

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/twocheckout/lcn
```

#### `GET /v2/internal/merchant/invoices`

Your usage invoices (month, amount, status)

Authentication: Merchant key in x-wavepay-service-key

Responses: 200 { invoices: [{ id, month, planId, payments, chargedPayments, amountMinor, status, createdAt, dueAt, paidAt }] }; 403 a global key, which has no merchant

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/merchant/invoices \
  -H 'x-wavepay-service-key: mk_live_…'
```

#### `POST /v2/internal/invoices/run`

Global key: invoice a month's usage now (default last month); dryRun lists who would be invoiced. Idempotent

Authentication: Global service key (operator only)

Body (JSON): `month` (string), `dryRun` (boolean)

Responses: 200 { month, created: [{ merchantId, invoiceId, amountMinor, emailed }], skipped }

```sh
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/invoices/run \
  -H 'x-wavepay-service-key: <global key>' \
  -H 'content-type: application/json' \
  -d '{"month":"…","dryRun":true}'
```

#### `GET /v2/invoices/{id}/pay/{provider}`

The emailed pay link for a usage invoice: needs its token (?t=), opens a checkout for the invoice amount and redirects to it

Authentication: None (public)

Responses: 302 redirect to the provider's checkout; 401 wrong token

```sh
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/invoices/<id>/pay/<provider>
```

#### `GET /v3/ready`

Database-backed readiness check (queries Neon SELECT 1)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { status: 'ok', service: 't3rnel-wavepay', version, environment, database: 'ok' }; 503 Database unconfigured or unreachable

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/ready \
  -H 'Authorization: Bearer mk_live_…'
```

#### `GET /v3/pricing/unified`

Unified T3ratech USD pricing matrix across Browser, Power Testing, and Connectors (15% annual discount, 20% reseller/affiliate, $100 restore fee, $50 min payout)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { currency: 'USD', tiers, products, annualDiscountPct, resellerDiscountPct, affiliateCommissionPct, unarchiveFeeMinor, minCreatorPayoutMinor }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/pricing/unified \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/checkout/route`

Evaluate A9.3 regional payment routing and BD61 EU/EEA/UK withdrawal-waiver requirements before checkout

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `buyerCountry` (string), `vatId` (string), `mode` (subscription|one_time|marketplace|enterprise), `planId` (string), `provider` (string)

Responses: 200 { decision, withdrawalWaiverVersion, withdrawalWaiverStatement, noRefundPolicyStatement }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout/route \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"buyerCountry":"…","vatId":"…","mode":"subscription","planId":"…","provider":"…"}'
```

#### `GET /v3/invoices/swift`

List Enterprise SWIFT wire / B2B purchase-order invoices

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { invoices }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/invoices/swift \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/invoices/swift`

Issue a Net-30 Enterprise SWIFT wire / Purchase Order invoice in USD

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `productId` (string), `planId` (string), `seatCount` (integer), `buyerName` (string), `buyerEmail` (string), `amountMinor` (integer), `purchaseOrder` (string), `billingAddress` (string), `vatId` (string), `dueDays` (integer)

Responses: 201 { invoice, bankDetails }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/invoices/swift \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","seatCount":0,"buyerName":"…","buyerEmail":"…","amountMinor":0,"purchaseOrder":"…","billingAddress":"…","vatId":"…","dueDays":0}'
```

#### `GET /v3/invoices/swift/{id}`

Fetch a single SWIFT wire invoice

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { invoice }; 404 NOT_FOUND

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/invoices/swift/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/invoices/swift/{id}/mark-paid`

Mark a SWIFT wire invoice settled and grant cross-product Enterprise entitlement

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { ok, invoiceId, entitlementId, paymentReference, status: 'paid' }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/invoices/swift/<id>/mark-paid \
  -H 'Authorization: Bearer mk_live_…'
```

#### `GET /v3/marketplace/payouts`

List marketplace creator payouts

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { payouts }

```sh
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/marketplace/payouts \
  -H 'Authorization: Bearer mk_live_…'
```

#### `POST /v3/marketplace/payouts`

Create a marketplace creator payout (>= $50.00 / 5000 minor units across paypal, payoneer, ecocash, usdc)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Body (JSON): `creatorId` (string), `rail` (paypal|payoneer|ecocash|usdc), `destination` (string), `amountMinor` (integer)

Responses: 201 MarketplacePayout object

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/marketplace/payouts \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"creatorId":"…","rail":"paypal","destination":"…","amountMinor":0}'
```

#### `POST /v3/marketplace/payouts/{id}/mark-paid`

Mark a pending marketplace creator payout settled

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

Responses: 200 { ok, id, status: 'paid' }

```sh
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/marketplace/payouts/<id>/mark-paid \
  -H 'Authorization: Bearer mk_live_…'
```

## Errors

| Code | HTTP | Meaning |
|---|---|---|
| CURRENCY_UNSUPPORTED | 400 | WavePay v3 settles exclusively in USD. |
| INVALID_AMOUNT | 400 | See the operation that returned it. |
| INVALID_COUPON | 400 | The coupon code does not exist, is inactive, or does not meet the minimum amount. |
| INVALID_CURRENCY | 400 | See the operation that returned it. |
| INVALID_OTP | 400 | See the operation that returned it. |
| INVALID_REQUEST | 400 | The request is malformed or a field is missing or not allowed. |
| PROMO_CODE_INVALID | 400 | See the operation that returned it. |
| PROOF_EXPIRED | 400 | See the operation that returned it. |
| SETTLEMENT_PROVIDER_UNSUPPORTED | 400 | That provider cannot be connected as your own account. |
| INVALID_DEVICE_PROOF | 401 | See the operation that returned it. |
| PROVIDER_SIGNATURE_INVALID | 401 | See the operation that returned it. |
| SERVICE_UNAUTHORIZED | 401 | The x-wavepay-service-key or Authorization Bearer header is missing, wrong or revoked. |
| UNAUTHORIZED | 401 | Missing or wrong credentials. |
| CHARGE_DECLINED | 402 | See the operation that returned it. |
| CHECKOUT_ASSOCIATION_DENIED | 403 | See the operation that returned it. |
| FEATURE_DISABLED | 403 | See the operation that returned it. |
| LICENSE_REVOKED | 403 | See the operation that returned it. |
| LIVE_KEY_REQUIRED | 403 | A test key cannot do this; use your live key. |
| MERCHANT_SCOPE | 403 | Your key may not touch this resource (it belongs to another merchant, or the route needs the global key). |
| MERCHANT_SCOPE_REQUIRED | 403 | This route needs a merchant key, not the global key. |
| NOT_A_TEST_KEY | 403 | See the operation that returned it. |
| RESERVATION_ASSOCIATION_DENIED | 403 | See the operation that returned it. |
| TEST_DISABLED | 403 | See the operation that returned it. |
| ACTIVATION_NOT_FOUND | 404 | See the operation that returned it. |
| BNPL_NOT_FOUND | 404 | See the operation that returned it. |
| COUPON_NOT_FOUND | 404 | See the operation that returned it. |
| KEY_NOT_FOUND | 404 | See the operation that returned it. |
| LICENSE_NOT_FOUND | 404 | See the operation that returned it. |
| MERCHANT_NOT_FOUND | 404 | See the operation that returned it. |
| PAYMENT_NOT_FOUND | 404 | See the operation that returned it. |
| PLAN_NOT_FOUND | 404 | See the operation that returned it. |
| PRODUCT_NOT_FOUND | 404 | See the operation that returned it. |
| PROMOTION_NOT_FOUND | 404 | See the operation that returned it. |
| RECOVERY_NOT_FOUND | 404 | See the operation that returned it. |
| SITE_NOT_FOUND | 404 | See the operation that returned it. |
| SUBSCRIPTION_NOT_FOUND | 404 | See the operation that returned it. |
| UNKNOWN_CHECKOUT | 404 | See the operation that returned it. |
| UNKNOWN_LICENSE | 404 | See the operation that returned it. |
| COLLECTION_NOT_SUPPORTED | 409 | See the operation that returned it. |
| COUPON_ALREADY_REDEEMED | 409 | See the operation that returned it. |
| COUPON_EXHAUSTED | 409 | The coupon has reached its maximum redemptions. |
| COUPON_NOT_REDEEMABLE | 409 | See the operation that returned it. |
| ENTITLEMENT_UNAVAILABLE | 409 | See the operation that returned it. |
| IDEMPOTENCY_CONFLICT | 409 | The same Idempotency-Key was used with a different request. |
| LICENSE_ACTIVATION_LIMIT_REACHED | 409 | See the operation that returned it. |
| LICENSE_NOT_READY | 409 | See the operation that returned it. |
| LICENSING_DISABLED | 409 | See the operation that returned it. |
| MERCHANT_ALREADY_REGISTERED | 409 | That owner email already has a merchant. |
| NO_CONTACT | 409 | See the operation that returned it. |
| NOT_A_TEST_PAYMENT | 409 | See the operation that returned it. |
| OTP_UNSUPPORTED | 409 | See the operation that returned it. |
| PAYMENT_NOT_APPROVED | 409 | See the operation that returned it. |
| PAYMENT_NOT_READY | 409 | See the operation that returned it. |
| PAYMENT_NOT_REFUNDABLE | 409 | See the operation that returned it. |
| PAYMENT_REPLAY | 409 | See the operation that returned it. |
| PLAN_NOT_RECURRING | 409 | See the operation that returned it. |
| PROMO_CODE_EXHAUSTED | 409 | See the operation that returned it. |
| PROMO_CODE_REVOKED | 409 | See the operation that returned it. |
| PROMOTION_NOT_ACTIVE | 409 | See the operation that returned it. |
| PROVIDER_DISABLED | 409 | That provider is not enabled on this deployment, or the merchant's account for it cannot be used. |
| REFUND_EXCEEDS_PAYMENT | 409 | See the operation that returned it. |
| REFUND_REFUSED | 409 | See the operation that returned it. |
| REFUND_UNSUPPORTED | 409 | See the operation that returned it. |
| RESERVATION_STATE_CONFLICT | 409 | See the operation that returned it. |
| RESERVATION_UNAVAILABLE | 409 | See the operation that returned it. |
| SUBSCRIPTION_NOT_ACTIVE | 409 | See the operation that returned it. |
| TRANSFER_ALREADY_USED | 409 | That transaction already settled a payment. |
| COUPON_EXPIRED | 410 | The coupon expiration time has passed. |
| CREDENTIALS_REJECTED | 422 | The provider refused the credentials you connected. |
| ENVIRONMENT_MISMATCH | 422 | Sandbox credentials on a live deployment, or the reverse. |
| PAYMENT_MISMATCH | 422 | The payment, amount or address does not match what was asked for. |
| MERCHANT_LIMIT_REACHED | 429 | The Free plan's monthly allowance is used. Paid plans are never refused: they are charged by usage. |
| RATE_LIMITED | 429 | Too many requests; wait and retry. |
| PROVIDER_AUTH_FAILED | 502 | See the operation that returned it. |
| PROVIDER_RESPONSE_INVALID | 502 | See the operation that returned it. |
| PROVIDER_UNAVAILABLE | 502 | The provider could not be reached; retry. |
| CONFIGURATION_ERROR | 503 | See the operation that returned it. |
| CRYPTO_BUSY | 503 | Every payable amount for that coin is taken by open payments; retry shortly. |
| RATE_UNAVAILABLE | 503 | No crypto price newer than ten minutes for that coin; retry shortly. |
| SETTLEMENT_ACCOUNT_UNUSABLE | 503 | Your connected account's credentials stopped working; reconnect it. The payment is refused, never paid to anyone else. |

## Security

- Secrets are shown once and stored only as hashes (merchant keys) or sealed with AES-GCM (provider credentials, buyer addresses); they are never logged or returned.
- Card numbers never touch WavePay: card entry is on the provider's hosted page, so WavePay stays out of PCI card-data scope.
- Settlement webhooks carry an HMAC signature (X-WavePay-Signature); licences are Ed25519-signed and verify offline.
- Every checkout takes an Idempotency-Key, so a retry returns the same checkout, never a second charge.
- Details and how to report a vulnerability: /security.html and /.well-known/security.txt.
