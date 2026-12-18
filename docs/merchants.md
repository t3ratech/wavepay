> Register, receive keys, manage v3 products, customers and supported languages, bind products to sites, and read what a key can sell.

API reference

# Merchants, sites and keys

Register, receive keys, manage v3 products, customers and supported languages, bind products to sites, and read what a key can sell.

Register a merchant account — no key required — returns a live key and a test key

Authentication: None (public)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `name` | string | yes |
| `ownerEmail` | string | yes |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { merchantId, key: mk_live_… shown once, planId, paymentsPerMonth } |
| 409 | MERCHANT_ALREADY_REGISTERED |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/register \
  -H 'content-type: application/json' \
  -d '{"name":"…","ownerEmail":"…"}'
```

Everything this key can sell — sites, plans, live prices. The sign-in check.

Authentication: Merchant key in x-wavepay-service-key

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { merchantId, sites: [{ siteId, products, plans }], key: { mode, planId } } |
| 401 | key missing, wrong, or revoked — refused loudly |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/merchant/catalog \
  -H 'x-wavepay-service-key: mk_live_…'
```

Set or rotate a site's settlement webhook URL+secret (secret shown once)

Authentication: Merchant key in x-wavepay-service-key

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { webhookUrl, secret } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/sites/webhook \
  -H 'x-wavepay-service-key: mk_live_…'
```

Database-backed readiness and health check

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { status: 'ok', service: 't3rnel-wavepay', version, environment, database: 'ok' } |
| 503 | Database unconfigured or unreachable |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/health
```

List all 24 supported buyer checkout, email, and receipt languages including RTL scripts (ar, arz, ur)

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { version, default, rtl, count: 24, languages } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/languages
```

List merchant customers

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { customers } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/customers \
  -H 'Authorization: Bearer mk_live_…'
```

Create or upsert a customer by normalized email

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `email` | string | yes |
| `name` | string | no |
| `phone` | string | no |
| `preferredLocale` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | Customer object |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/customers \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"email":"…","name":"…","phone":"…","preferredLocale":"…"}'
```

List active catalog products

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { products } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/products \
  -H 'Authorization: Bearer mk_live_…'
```

Create or update a merchant product

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `returnUrl` | string | yes |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | { id, name, active } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/products \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…","name":"…","returnUrl":"…"}'
```

Create or update a plan and USD price across rails

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `id` | string | yes |
| `name` | string | yes |
| `amountMinor` | integer | yes |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | { productId, planId, amountMinor, currency: 'USD' } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/products/<id>/plans \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"id":"…","name":"…","amountMinor":0}'
```
