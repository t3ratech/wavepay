# Payment infrastructure for AI agents: MCP payment tools and a…

> WavePay is payment infrastructure for AI agents: skill.md is the whole onboarding, POST /mcp exposes registration, providers, pricing, checkout and status as MCP…

USE CASE

# Payment infrastructure for AI agents: MCP payment tools and a one-file onboarding

WavePay is payment infrastructure for AI agents: skill.md is the whole onboarding, POST /mcp exposes registration, providers, pricing, checkout and status as MCP tools, and an agent can register, check out and reconcile with no browser, OAuth flow or email round-trip.

[Start free](https://wavepay.t3ratech.co.zw/pricing.html)[API reference](https://wavepay.t3ratech.co.zw/docs/index.html)

Updated 2026-12-17 · by T3raTech · Free: 25 payments per 30 days, $0; Growth (recommended): 500 payments per 30 days for $49/month; Scale: 2,500 payments per 30 days for $499/month

## The flow

1. MCP payment tools: wavepay_providers, wavepay_pricing, wavepay_checkout, wavepay_checkout_status, wavepay_catalog at POST /mcp.
2. Machine-readable: /llms.txt, /llms-full.txt, /skill.md, /openapi.json, /pricing.json and /.well-known/ai-catalog.json.
3. A person opens the account once with Google or GitHub; after that an agent needs only the key, and a sandbox test key runs the whole flow with fake money.
4. Agents can pay too: crypto rails (GET /v2/crypto/rails) need no account, only a wallet.

## Questions

## Can an agent open an account by itself?

No. A person continues with Google or GitHub once, which opens the account at once, and creates a key. With the key, an agent can do the rest.

## Where is the machine-readable price list?

/pricing.json, also served live at GET /v2/price-list.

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

- [How to charge for a browser extension](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html)
- [How to take payments in a game](https://wavepay.t3ratech.co.zw/payments-for-games.html)
- [Accept EcoCash payments in your software](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html)
- [FAQ](https://wavepay.t3ratech.co.zw/faq.html)
