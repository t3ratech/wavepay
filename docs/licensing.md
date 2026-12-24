> Signed entitlements that your software verifies offline. Every licences operation with parameters, responses and a working example.

API reference

# Licences

Signed entitlements that your software verifies offline.

Sell and email a licence key

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | Checkout created; key emailed on settle |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/licensing/checkout
```

Activate a licence key on a device

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { entitlement } — signed, verifiable offline |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/licensing/activate
```

Mail the buyer a fresh licence key

Authentication: None (public)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | Recovery email sent |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/licensing/recover
```

Query unified tier and cross-product unlock across t3rnel-browser, t3rnel-power-testing, and t3rnel-connectors

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `email` | query | no | string |
| `subjectHash` | query | no | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { subjectHash, tier, crossProductUnlocked, unlockedProducts, products, entitlements, grants } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/entitlements/unified \
  -H 'Authorization: Bearer mk_live_…'
```
