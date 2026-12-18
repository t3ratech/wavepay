> Discounts as data, minted by the merchant. Every coupons and promotions operation with parameters, responses and a working example.

API reference

# Coupons and promotions

Discounts as data, minted by the merchant.

List merchant discount coupons

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { coupons } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/coupons \
  -H 'Authorization: Bearer mk_live_…'
```

Create a percentage or fixed USD merchant coupon

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Body (JSON)

| Field | Type | Required |
| --- | --- | --- |
| `code` | string | yes |
| `kind` | percent \| fixed | yes |
| `percentOff` | integer | no |
| `amountMinor` | integer | no |
| `maxRedemptions` | integer | no |

#### Responses

| Status | Meaning |
| --- | --- |
| 201 | MerchantCoupon object |

#### Example

```
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/coupons \
  -H 'Authorization: Bearer mk_live_…' \
  -H 'content-type: application/json' \
  -d '{"code":"…","kind":"percent","percentOff":0,"amountMinor":0,"maxRedemptions":0}'
```

Inspect a merchant coupon and its redemptions

Authentication: Merchant key in Authorization: Bearer mk_… (or x-wavepay-service-key)

#### Parameters

| Name | In | Required | Type |
| --- | --- | --- | --- |
| `id` | path | yes | string |

#### Responses

| Status | Meaning |
| --- | --- |
| 200 | { coupon, redemptions } |

#### Example

```
curl -sX GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/coupons/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

Disable a merchant coupon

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
curl -sX DELETE https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/coupons/<id> \
  -H 'Authorization: Bearer mk_live_…'
```

Disable a merchant coupon (POST alias)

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
curl -sX POST https://t3rnel-wavepay-production.t3ratech.workers.dev/v3/coupons/<id>/disable \
  -H 'Authorization: Bearer mk_live_…'
```
