# Auth.md — accounts and authentication

T3rnel WavePay authenticates API calls with API keys. There is no OAuth authorization server. A person opens the account with Google or GitHub; an agent then needs only the key.

## Open an account

1. Open https://t3rnel-wavepay-v3.t3ratech.workers.dev/portal/signup and continue with Google or GitHub. The account is free and opens at once.
2. Create a live key (`mk_live_…`) there. It is shown once and only its hash is stored, so keep it as a secret. A lost key is replaced in the same place.
3. For fake money, do the same at https://t3rnel-wavepay-v3-test.t3ratech.workers.dev/portal/signup and create a test key (`mk_test_…`).

Keys from these accounts work with the `/v3` routes and `POST /v2/checkouts` at https://t3rnel-wavepay-v3.t3ratech.workers.dev (test keys at https://t3rnel-wavepay-v3-test.t3ratech.workers.dev). The `/v2/internal` routes answer only keys issued before 24 December 2026.

## Use the key

Send it on every merchant call using `Authorization: Bearer` (recommended on `/v3`) or `x-wavepay-service-key`:

```
Authorization: Bearer mk_test_…
x-wavepay-service-key: mk_test_…
```

Test keys use the simulator and move no money. Live keys take real USD payments within the limits of the merchant's plan.

## Limits

* Checkout creation, polling and recovery are rate limited per client; a 429 carries the wait.
* Subscriptions, instalments, refunds and saved cards are feature flags: test keys can use all of them, live keys only those switched on for the deployment (`GET https://t3rnel-wavepay-production.t3ratech.workers.dev/v2/features`).

## Machine-readable

* Protected-resource metadata: https://wavepay.t3ratech.co.zw/.well-known/oauth-protected-resource
* OpenAPI: https://wavepay.t3ratech.co.zw/openapi.json (v2) and https://wavepay.t3ratech.co.zw/openapi-v3.json (v3)
* MCP: https://t3rnel-wavepay-production.t3ratech.workers.dev/mcp and, for v3, https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/mcp (card at https://wavepay.t3ratech.co.zw/.well-known/mcp/server-card.json)
* Skill: https://wavepay.t3ratech.co.zw/skill.md
