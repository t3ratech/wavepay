# WavePay FAQ · WavePay

> WavePay is the checkout, licensing and settlement API for software — apps, browser extensions, games, APIs and bots.

QUESTIONS

# Frequently asked questions

WavePay is the checkout, licensing and settlement API for software — apps, browser extensions, games, APIs and bots. One integration reaches Zimbabwean wallets (EcoCash, OneMoney, InnBucks, Telecash, O'mari, ZimSwitch) and international rails (Visa, Mastercard, PayPal).

[Start free](https://wavepay.t3ratech.co.zw/pricing.html)[API reference](https://wavepay.t3ratech.co.zw/docs/index.html)

Updated 2026-12-17 · by T3raTech · Free: 25 payments per 30 days, $0; Growth (recommended): 500 payments per 30 days for $49/month; Scale: 2,500 payments per 30 days for $499/month

## What is WavePay?

WavePay is the checkout, licensing and settlement API for software — apps, browser extensions, games, APIs and bots. One integration reaches Zimbabwean wallets (EcoCash, OneMoney, InnBucks, Telecash, O'mari, ZimSwitch) and international rails (Visa, Mastercard, PayPal).

## How do I start accepting payments?

Open an account at https://t3rnel-wavepay-v3.t3ratech.workers.dev/portal/signup with Google or GitHub and create your live key (mk_live_…) there; it is free and opens at once. Then POST /v3/checkout/sessions (with Authorization: Bearer) or POST /v2/checkouts returns a hosted checkout URL in USD. You can also embed payme.js or share POST /v3/payment-links. The free tier covers 25 payments per 30 days.

## Does WavePay take a percentage of my sales?

Only after your plan's included payments, and the percentage falls as your volume grows (2% down to 0.4%, with a small minimum per payment). The plan fee covers the software: Free: 25 payments per 30 days, $0; Growth (recommended): 500 payments per 30 days for $49/month; Scale: 2,500 payments per 30 days for $499/month. Provider fees are paid to the provider at cost with no WavePay markup. Full schedule: /pricing.html and /pricing.json.

## Which payment methods can my customers use?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch for Zimbabwean buyers; Visa, Mastercard and PayPal for international buyers, plus eleven crypto rails. Which are enabled on a deployment is reported live by GET /v3/providers and GET /v2/providers.

## Can an AI agent set up and run payments by itself?

Yes, once a person has opened the account with Google or GitHub, which takes a minute. skill.md is the whole integration in one markdown file, and POST /v3/mcp (plus POST /mcp) exposes JSON-RPC tools (create_checkout_session, create_coupon, list_events, list_payments, list_languages, wavepay_providers, wavepay_pricing, wavepay_checkout, wavepay_checkout_status, wavepay_catalog). The agent needs only the API key: no browser and no OAuth.

## How do I know a payment landed?

Poll GET /v3/checkout/sessions/<id> or GET /v2/checkouts/<reference>/status (pending, collected or expired), drain cursor-paged events from GET /v3/events?after=<seq> or GET /v3/payments, or receive an HMAC-signed webhook retried across 48 hours with 24-hour dual-secret key rotation.

## Can a retry charge a customer twice?

No. POST /v2/checkouts takes an Idempotency-Key; repeating a request with the same key returns the same checkout instead of creating a second one.

## Does WavePay issue licence keys?

Yes. Licensing is built in: a paid checkout emails a licence key, devices activate it for an Ed25519-signed entitlement, and your app verifies that entitlement offline against the public key at GET /v2/licensing/public-key.

## Which languages do hosted checkouts and emails support?

WavePay supports twenty-four buyer languages across checkout pages, receipts and emails, including right-to-left Arabic (ar), Egyptian Arabic (arz) and Urdu (ur), plus Shona, Ndebele, Zulu, Swahili, Hausa, Nigerian Pidgin and major European and Asian languages. Query GET /v3/languages for the live list.

## Can I charge someone without a browser?

Yes, for EcoCash, OneMoney, InnBucks and O'mari: use provider paynow-mobile with the buyer's phone number and the wallet prompt is pushed straight to the handset to approve with a PIN. The wallet a deployment pushes to is part of its configuration — GET /v2/providers shows it. Games and bots, where a hosted page cannot open, use this.

## Can I test without moving money?

Yes. A free sandbox account gives test keys (mk_test_…). A test key uses the same routes, settles through a simulator that never contacts a provider, and never counts against your payment cap. Paynow's own test phone numbers choose the outcome: 0771111111 pays, 0772222222 pays after ten seconds, 0773333333 cancels, 0774444444 fails. POST /v2/test/billing/run advances time so renewals and instalments can be tested without waiting, and POST /v2/test/settle exercises your webhook end to end.

## Can I charge customers every month?

Yes, as subscriptions. A saved card (where Paynow has approved card tokens for the deployment) or a PayPal subscription is charged automatically. EcoCash, OneMoney, InnBucks and O'mari cannot be debited without the customer, so each period the customer is sent a fresh payment prompt and their access follows what they actually pay. GET /v2/features reports which of these a deployment has switched on for live money; a test key can use all of them today.

## Can customers buy now and pay later?

Yes, on cards. The customer pays a deposit, the rest is collected from that card on a schedule, and collection continues until the total is paid. Prepaid cards and virtual cards are refused because they can be emptied or closed after delivery. WavePay collects; it does not lend, so the merchant carries the risk that a card stops working, which is why access is suspended after a grace period of missed payments and restored when payment resumes. Mobile wallets are not offered BNPL because they cannot be debited unattended.

## Does WavePay work with 2Checkout (Verifone)?

Yes. Provider twocheckout is Verifone's 2Checkout: international cards and PayPal with 2Checkout as merchant of record, so it handles tax and invoicing. A one-time checkout is a signed 2Checkout link settled by signed IPN; a subscription with collection=automatic is billed by 2Checkout itself, and WavePay records each renewal, refund and chargeback from its signed notifications. GET /v2/providers lists it wherever it is enabled.

## Can I refund a payment?

Yes for PayPal payments and for test payments: POST /v2/internal/refunds with an Idempotency-Key refunds all or part of a settled payment, never more than was paid. Paynow documents no refund API, so a Paynow payment is refused with REFUND_UNSUPPORTED rather than recorded as refunded; refund those from the Paynow dashboard.

## What happens when I hit my plan's payment cap?

New checkouts are refused with MERCHANT_LIMIT_REACHED. A buyer who is already mid-payment is never blocked or double-charged.

## Who runs WavePay?

WavePay is built by T3raTech (TeraTech Solutions (Private) Limited). T3rnel Browser sells its Pro tier on this rail in production.

## On this page

## At a glance

- Free to start: 25 payments a month
- A test key with fake money
- Provider fees paid at cost, no markup
- Your own account: the money lands with you

## Start in one request

Register, get a live key and a test key, and take a test payment in minutes.

[See plans](https://wavepay.t3ratech.co.zw/pricing.html)

## Share this page

## Keep going

- [Guides, rails and comparisons](https://wavepay.t3ratech.co.zw/learn.html)
- [The whole API in one page](https://wavepay.t3ratech.co.zw/docs.html)
- [Pricing](https://wavepay.t3ratech.co.zw/pricing.html)
- [skill.md — for agents](https://wavepay.t3ratech.co.zw/skill.md)
