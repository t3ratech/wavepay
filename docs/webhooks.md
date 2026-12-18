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
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/events \
  -H 'Authorization: Bearer mk_live_…'
```

Re-queue specific outbox events onto webhook deliveries

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `eventId` | string | no |
| `eventIds` | string | no |
| `afterSeq` | integer | no |
| `siteId` | string | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { ok, queued } |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/events/replay \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"eventId":"…","eventIds":"…","afterSeq":0,"siteId":"…"}'
```

Cursor-paged USD settlement ledger for merchants

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `since` | query | no | string |
| `status` | query | no | string |
| `limit` | query | no | integer |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { payments, cursor, hasMore } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/payments \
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
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/webhooks/deliveries \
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

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/webhook-deliveries/<id>/resend \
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
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/webhooks/test \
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
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/webhooks/rotate-secret \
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
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/webhooks/retries/run \
  -H 'Authorization: Bearer mk_live_…'
```
