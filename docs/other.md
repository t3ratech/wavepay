> Routes that fit no other resource. Every everything else operation with parameters, responses and a working example.

API reference

# Everything else

Routes that fit no other resource.

Providers the public website may describe

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { view: 'all'\|'real', providers: [{ id, name, accepts, instruments, live }] } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/site/providers
```

Unsubscribe confirmation page

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | HTML confirmation page |
| 400 | Link altered or incomplete |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/mail/unsubscribe
```

Unsubscribe (or resubscribe)

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | HTML result page |
| 400 | Link altered or incomplete |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/mail/unsubscribe
```

Import another product's registrants onto the mailing list

Authentication: Merchant key in x-wavepay-service-key

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { received, added, existing, invalid } |
| 400 | Invalid source or addresses |
| 401 | Not the global service key |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/mailing/import \
  -H 'x-wavepay-service-key: mk_live_…'
```

Which flagged capabilities are on for live money (test keys can use all)

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { features: [{flag, live, test}] } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/features
```

Saved payment methods (never the token)

Authentication: Merchant key in x-wavepay-service-key

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | OK |
| 403 | FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/payment-methods \
  -H 'x-wavepay-service-key: mk_live_…'
```

PayPal disputes (operator key, flag: disputes)

Authentication: Merchant key in x-wavepay-service-key

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | OK |
| 403 | FEATURE_DISABLED (flag off for live money) or MERCHANT_SCOPE |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/paypal/disputes \
  -H 'x-wavepay-service-key: mk_live_…'
```

2Checkout IPN: signed order, renewal, refund and chargeback notification

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | Acknowledged |
| 202 | Acknowledged, nothing to do |
| 401 | PROVIDER_SIGNATURE_INVALID |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/twocheckout/ipn
```

2Checkout IPN endpoint liveness (2Checkout checks a URL with a GET when it is saved)

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | {ok, endpoint} |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/twocheckout/ipn
```

2Checkout LCN: signed subscription change notification

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | Acknowledged |
| 202 | Acknowledged, nothing to do |
| 401 | PROVIDER_SIGNATURE_INVALID |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/twocheckout/lcn
```

2Checkout LCN endpoint liveness (2Checkout checks a URL with a GET when it is saved)

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | {ok, endpoint} |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/twocheckout/lcn
```

Your usage invoices (month, amount, status)

Authentication: Merchant key in x-wavepay-service-key

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { invoices: [{ id, month, planId, payments, chargedPayments, amountMinor, status, createdAt, dueAt, paidAt }] } |
| 403 | a global key, which has no merchant |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/merchant/invoices \
  -H 'x-wavepay-service-key: mk_live_…'
```

Global key: invoice a month's usage now (default last month); dryRun lists who would be invoiced. Idempotent

Authentication: Global service key (operator only)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `month` | string | no |
| `dryRun` | boolean | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { month, created: [{ merchantId, invoiceId, amountMinor, emailed }], skipped } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/internal/invoices/run \
  -H 'x-wavepay-service-key: <global key>' \
  -H 'content-type: application/json' \
  -d '{"month":"…","dryRun":true}'
```

The emailed pay link for a usage invoice: needs its token (?t=), opens a checkout for the invoice amount and redirects to it

Authentication: None (public)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |
| `provider` | path | yes | string |
| `t` | query | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 302 | redirect to the provider's checkout |
| 401 | wrong token |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/invoices/<id>/pay/<provider>
```

Database-backed readiness check (queries Neon SELECT 1)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { status: 'ok', service: 't3rnel-wavepay', version, environment, database: 'ok' } |
| 503 | Database unconfigured or unreachable |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/ready \
  -H 'Authorization: Bearer mk_live_…'
```

Unified T3ratech USD pricing matrix across Browser, Power Testing, and Connectors (15% annual discount, 20% reseller/affiliate, $100 restore fee, $50 min payout)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { currency: 'USD', tiers, products, annualDiscountPct, resellerDiscountPct, affiliateCommissionPct, unarchiveFeeMinor, minCreatorPayoutMinor } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/pricing/unified \
  -H 'Authorization: Bearer mk_live_…'
```

Evaluate A9.3 regional payment routing and BD61 EU/EEA/UK withdrawal-waiver requirements before checkout

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `buyerCountry` | string | no |
| `vatId` | string | no |
| `mode` | subscription \| one_time \| marketplace \| enterprise | no |
| `planId` | string | no |
| `provider` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { decision, withdrawalWaiverVersion, withdrawalWaiverStatement, noRefundPolicyStatement } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout/route \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"buyerCountry":"…","vatId":"…","mode":"subscription","planId":"…","provider":"…"}'
```

List Enterprise SWIFT wire / B2B purchase-order invoices

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { invoices } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/invoices/swift \
  -H 'Authorization: Bearer mk_live_…'
```

Issue a Net-30 Enterprise SWIFT wire / Purchase Order invoice in USD

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `productId` | string | no |
| `planId` | string | no |
| `seatCount` | integer | no |
| `buyerName` | string | yes |
| `buyerEmail` | string | yes |
| `amountMinor` | integer | yes |
| `purchaseOrder` | string | no |
| `billingAddress` | string | no |
| `vatId` | string | no |
| `dueDays` | integer | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | { invoice, bankDetails } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/invoices/swift \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"productId":"…","planId":"…","seatCount":0,"buyerName":"…","buyerEmail":"…","amountMinor":0,"purchaseOrder":"…","billingAddress":"…","vatId":"…","dueDays":0}'
```

Fetch a single SWIFT wire invoice

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { invoice } |
| 404 | NOT_FOUND |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/invoices/swift/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

Mark a SWIFT wire invoice settled and grant cross-product Enterprise entitlement

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { ok, invoiceId, entitlementId, paymentReference, status: 'paid' } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/invoices/swift/<id>/mark-paid \
  -H 'Authorization: Bearer mk_live_…'
```

List marketplace creator payouts

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `creatorId` | query | no | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { payouts } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/marketplace/payouts \
  -H 'Authorization: Bearer mk_live_…'
```

Create a marketplace creator payout (>= $50.00 / 5000 minor units across paypal, payoneer, ecocash, usdc)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `creatorId` | string | yes |
| `rail` | paypal \| payoneer \| ecocash \| usdc | yes |
| `destination` | string | yes |
| `amountMinor` | integer | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | MarketplacePayout object |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/marketplace/payouts \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"creatorId":"…","rail":"paypal","destination":"…","amountMinor":0}'
```

Mark a pending marketplace creator payout settled

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { ok, id, status: 'paid' } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/marketplace/payouts/<id>/mark-paid \
  -H 'Authorization: Bearer mk_live_…'
```
