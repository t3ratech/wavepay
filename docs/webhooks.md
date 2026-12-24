> Signed settlement webhooks (including v3 48-hour retries, 24-hour dual-secret rotation and exhausted alerts), USD settlement pull, and cursor-paged event streams.

API reference

# Webhooks and the ledger

Signed settlement webhooks (including v3 48-hour retries, 24-hour dual-secret rotation and exhausted alerts), USD settlement pull, and cursor-paged event streams.

Cursor-paged pull API for missed or polling-based merchant events

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `after` | query | no | integer |
| `limit` | query | no | integer |
| `type` | query | no | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { events, nextCursor, hasMore } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/events \
  -H 'Authorization: Bearer mk_live_…'
```

Re-queue specific outbox events onto webhook deliveries

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `sinceSeq` | integer | no |
| `afterSeq` | integer | no |
| `eventId` | string | no |
| `eventIds` | array | no |
| `siteId` | string | no |
| `limit` | integer | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { ok, queued } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/events/replay \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"sinceSeq":0,"afterSeq":0,"eventId":"…","eventIds":"…","siteId":"…","limit":0}'
```

Cursor-paged USD settlement ledger for merchants

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `status` | query | no | string |
| `updatedAfter` | query | no | integer |
| `clientReferenceId` | query | no | string |
| `cursor` | query | no | integer |
| `limit` | query | no | integer |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { payments, cursor, hasMore } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/payments \
  -H 'Authorization: Bearer mk_live_…'
```

Inspect recent webhook delivery attempts and HTTP status excerpts

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { deliveries } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhooks/deliveries \
  -H 'Authorization: Bearer mk_live_…'
```

Inspect recent webhook delivery attempts (alias of /v3/webhooks/deliveries)

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { deliveries } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhook-deliveries \
  -H 'Authorization: Bearer mk_live_…'
```

Re-queue a webhook delivery for immediate redelivery

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { ok, id, status: 'pending' } |
| 404 | NOT_FOUND |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhook-deliveries/<id>/resend \
  -H 'Authorization: Bearer mk_live_…'
```

Send a signed webhook.test delivery immediately to verify your endpoint

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `siteId` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { delivered, webhookUrl, responseStatus } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhooks/test \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"siteId":"…"}'
```

Rotate webhook signing secret with a 24-hour dual-signature overlap window

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `siteId` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { siteId, webhookSecret, previousSecretGraceUntil } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhooks/rotate-secret \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"siteId":"…"}'
```

Trigger due webhook retry deliveries and 24-hour exhausted notifications now

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { delivered, failed, alerted } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/webhooks/retries/run \
  -H 'Authorization: Bearer mk_live_…'
```

Inspect a marketplace creator's 80/20 earnings balance and $50 payout eligibility

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { creatorId, currency: 'USD', availableMinor, paidOutMinor, minPayoutMinor: 5000, canPayout, entries, payouts } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/marketplace/creators/<id>/ledger \
  -H 'Authorization: Bearer mk_live_…'
```
