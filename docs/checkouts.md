> Create a checkout or v3 hosted session/link/button, send the buyer to the hosted page (or push a wallet prompt), and read the result.

API reference

# Checkouts and payments

Create a checkout or v3 hosted session/link/button, send the buyer to the hosted page (or push a wallet prompt), and read the result.

Enabled payment rails on this deployment

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { providers: [{ id, label, methods }] } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/providers
```

Plans, prices and promotions for a product

Authentication: None (public)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `productId` | query | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { plans: [{ planId, priceMinor, currency, promotion }] } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/pricing
```

Create a buyer-facing hosted checkout

Authentication: None (public)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `productId` | string | yes |
| `planId` | string | yes |
| `provider` | string | no |
| `email` | string | no |
| `amountMinor` | integer | no |
| `currency` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | { reference: pay_…, checkoutUrl, provider, amountMinor, currency, test } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/checkouts \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","provider":"…","email":"…","amountMinor":0,"currency":"…"}'
```

Poll a checkout's settlement status

Authentication: None (public)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `reference` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { reference, state, amountMinor, currency } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/checkouts/<reference>/status
```

Create a server-side checkout (merchant-scoped)

Authentication: Merchant key in x-wavepay-service-key

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `idempotency-key` | header | yes | string |

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `productId` | string | yes |
| `planId` | string | yes |
| `provider` | string | yes |
| `email` | string | no |
| `externalSubject` | string | no |
| `amountMinor` | integer | no |
| `currency` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | { reference, checkoutUrl, provider, amountMinor, currency, test } |
| 403 | MERCHANT_SCOPE — product not bound to this merchant |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/checkouts \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","provider":"…","email":"…","externalSubject":"…","amountMinor":0,"currency":"…"}'
```

Poll a checkout's status (merchant)

Authentication: Merchant key in x-wavepay-service-key

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { reference, state } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/checkouts/status \
  -H 'x-wavepay-service-key: mk_live_…'
```

Reconciliation ledger — idempotent drain with since/limit cursors

Authentication: Merchant key in x-wavepay-service-key

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { payments: [{ reference, amountMinor, currency, settledAt }], cursor } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/payments \
  -H 'x-wavepay-service-key: mk_live_…'
```

Complete an O'mari payment with the buyer's one-time PIN

Authentication: Merchant key in x-wavepay-service-key

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `reference` | string | yes |
| `otp` | string | yes |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | OK |
| 403 | FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/checkouts/otp \
  -H 'x-wavepay-service-key: mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"reference":"…","otp":"…"}'
```

Enabled payment rails in USD (PayNow with EcoCash, OneMoney, Telecash, InnBucks, O'mari, ZimSwitch, Cards; PayPal; 2Checkout; USDT-BSC; 11 Crypto rails)

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { providers, currency: 'USD' } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/providers
```

List merchant checkout sessions

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { sessions } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/checkout/sessions \
  -H 'Authorization: Bearer mk_live_…'
```

Create a hosted WavePay v3 checkout session (USD, optional merchant coupon and localized buyer UI)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `productId` | string | yes |
| `planId` | string | no |
| `amountMinor` | integer | no |
| `currency` | USD | no |
| `couponCode` | string | no |
| `locale` | string | no |
| `customerEmail` | string | no |
| `clientReferenceId` | string | no |
| `successUrl` | string | no |
| `cancelUrl` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | { id, url, status, amountMinor, discountMinor, currency } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/checkout/sessions \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","amountMinor":0,"currency":"USD","couponCode":"…","locale":"…","customerEmail":"…","clientReferenceId":"…","successUrl":"…","cancelUrl":"…"}'
```

List merchant checkout sessions (hyphenated alias)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { sessions } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/checkout-sessions \
  -H 'Authorization: Bearer mk_live_…'
```

Create a hosted WavePay v3 checkout session (hyphenated alias)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | { id, url, status, amountMinor, discountMinor, currency } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/checkout-sessions \
  -H 'Authorization: Bearer mk_live_…'
```

Fetch a single checkout session

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | CheckoutSession object |
| 404 | NOT_FOUND |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/checkout/sessions/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

Expire an open checkout session immediately and emit checkout.session.expired

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { ok, id, status: 'expired' } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/checkout/sessions/<id>/expire \
  -H 'Authorization: Bearer mk_live_…'
```

List reusable payment links

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { sessions } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/payment-links \
  -H 'Authorization: Bearer mk_live_…'
```

Create a reusable payment link

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `productId` | string | yes |
| `planId` | string | no |
| `amountMinor` | integer | no |
| `title` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | Reusable Payment Link object |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/payment-links \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","amountMinor":0,"title":"…"}'
```

Disable a reusable payment link

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { ok, id, status } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/payment-links/<id>/disable \
  -H 'Authorization: Bearer mk_live_…'
```

List payme.js embeddable buttons

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { buttons } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/buttons \
  -H 'Authorization: Bearer mk_live_…'
```

Create a payme.js checkout button configuration

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `productId` | string | yes |
| `planId` | string | no |
| `label` | string | no |
| `amountMinor` | integer | no |
| `theme` | dark \| light | no |
| `locale` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | Button configuration |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/buttons \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","label":"…","amountMinor":0,"theme":"dark","locale":"…"}'
```

Disable a payme.js button configuration

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { ok, id, active: false } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/buttons/<id>/disable \
  -H 'Authorization: Bearer mk_live_…'
```

Mint an ephemeral Checkout Session when a buyer clicks a payme.js button (supports open-amount donations)

Authentication: None (public)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `buttonId` | string | yes |
| `amountMinor` | integer | no |
| `customerEmail` | string | no |
| `clientReferenceId` | string | no |
| `locale` | string | no |
| `successUrl` | string | no |
| `cancelUrl` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | { id, url, locale, expiresAt } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/public/button-sessions \
  -H 'content-type: application/json' \
  -d '{"buttonId":"…","amountMinor":0,"customerEmail":"…","clientReferenceId":"…","locale":"…","successUrl":"…","cancelUrl":"…"}'
```
