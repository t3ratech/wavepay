> Open an account, test with fake money and take a payment: the WavePay API reference start page, with conventions for money, idempotency and errors.

API reference

# Get started

[Download the whole reference as Markdown](https://wavepay.t3ratech.co.zw/wavepay-docs.md)

Base URL: `https://t3rnel-wavepay-production.t3ratech.workers.dev`, and `https://t3rnel-wavepay-v3.t3ratech.workers.dev` for routes under `/v3/`. JSON in, JSON out. The `/v3/` routes accept `Authorization: Bearer mk_…` (or `x-wavepay-service-key`) and settle in USD; `/v2/internal/` uses `x-wavepay-service-key`.

## 1. Open an account

Email [support@t3ratech.co.zw](mailto:support@t3ratech.co.zw?subject=Open%20a%20WavePay%20account) with your business name, what you sell and the site it is sold on. We verify the business and send a live key and a test key. Only their hashes are stored, so keep them safe.

## 2. Test with fake money

The `mk_test_…` key uses the same routes and settles through a simulator. It never reaches a provider and never counts against your plan.

## 3. Take a payment (v3 session, payme.js, or v2 checkout)

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout/sessions \
  -H 'Authorization: Bearer mk_test_…' -H 'content-type: application/json' \
  -d '{"productId":"my-product","planId":"growth","locale":"en"}'
```

Send the buyer to `url` (24 localized languages including RTL Arabic, Egyptian Arabic and Urdu), or embed `<script src="https://wavepay.t3ratech.co.zw/payme.js"></script>`, or poll `GET /v3/events` / `GET /v3/payments` alongside 48-hour retried signed webhooks. Providers: `paynow` (including EcoCash, OneMoney, Telecash, InnBucks, O'mari, ZimSwitch, Visa, Mastercard), `paynow-mobile`, `paypal`, `crypto` and `twocheckout` where enabled.

## Conventions

- **Money** is in minor units (USD cents). **Idempotency**: send an `Idempotency-Key` on checkouts, subscriptions, BNPL and refunds; a repeat returns the same record.
- **Errors** are `{"error":{"code":"…"}}` with a meaningful HTTP status; see [Errors](https://wavepay.t3ratech.co.zw/docs/errors.html).
- **One page for models:** [wavepay-docs.md](https://wavepay.t3ratech.co.zw/wavepay-docs.md) is this whole reference as a single Markdown file, and [llms.txt](https://wavepay.t3ratech.co.zw/llms.txt) indexes the site.
- **Security:** Secrets are shown once and stored only as hashes (merchant keys) or sealed with AES-GCM (provider credentials, buyer addresses); they are never logged or returned. [How we protect your keys and data](https://wavepay.t3ratech.co.zw/security.html).
