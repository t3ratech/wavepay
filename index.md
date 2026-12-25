# WavePay — checkout and licensing for software

> Take EcoCash, cards and PayPal with one API. Test with fake money, then go live with licence keys, subscriptions and refunds.

v3 is here: checkout sessions, payme.js buttons, coupons and 24 languages

# Get paid for your software on *every rail your buyers hold*

One API for EcoCash, OneMoney, InnBucks, ZimSwitch, cards and PayPal. Test with fake money, then go live with licence keys, subscriptions and refunds built in.

[Start free](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [Read the docs](https://wavepay.t3ratech.co.zw/docs.html) [For agents](https://wavepay.t3ratech.co.zw/skill.md)

- Free plan, no card needed
- A fee that falls as you grow
- REST and MCP

**20**payment methods

**25**free payments a month

**2%→0.4%**usage fee, falling with volume

**24**languages

Payment rails

## Every rail a buyer might hold

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · coming soon

What you get

## Checkout is the easy part. WavePay is the rest of it.

### Checkout sessions, links and payme.js

Drop a payme.js button on your site, share a payment link, or create a localized v3 checkout session with coupons in 24 languages.

### Licensing built in

Signed entitlements, licence keys by email, device activation and recovery. Your app verifies offline.

### Subscriptions and instalments

Recurring plans, buy now pay later on cards, and a clear past-due period before access ends.

### Reliable webhooks and event pull

Transactional outbox, 48-hour webhook retries, 24-hour key overlap on rotation, and cursor-paged /v3/events & /v3/payments.

### A real test environment

A test key beside your live key, a simulator, and time travel to watch a renewal happen.

### Built for agents

skill.md, OpenAPI, an MCP server (/v3/mcp) and WebMCP tools, so an AI can set up checkout for you.

How it works

## Three steps from nothing to paid

1

### Open an account

Continue with Google or GitHub. Your account opens at once and you create your API key there. A free sandbox account gives you test keys.

2

### Sell

Create a v3 checkout session or payment link, embed payme.js, or push a wallet prompt to a phone.

3

### Settle

A signed webhook (retried for 48 hours) or /v3/events confirms settlement. The licence key is emailed automatically.

For developers

## Start with curl. Finish with a licence key.

Every example in the documentation runs against the sandbox with a test key first, using Authorization: Bearer mk_test_… or x-wavepay-service-key.

[Open the API reference](https://wavepay.t3ratech.co.zw/docs.html)

curl MCP JavaScript

```
# 1. open a free sandbox account and create a test key: https://t3rnel-wavepay-v3-test.t3ratech.workers.dev/portal/signup 

# 2. sell (v3 Checkout Session + coupon + 24 buyer languages) 
curl -sX POST https://t3rnel-wavepay-v3-test.t3ratech.workers.dev/v3/checkout/sessions \
  -H 'Authorization: Bearer mk_test_… ' \
  -H 'content-type: application/json' \
  -d '{"productId":"my-app","planId":"growth","amountMinor":4900,"couponCode":"SAVE20","locale":"auto"}'
```

```
# any MCP client: https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/mcp 
{ "jsonrpc": "2.0", "id": 1, "method": "tools/call",
  "params": {
    "name": "create_checkout_session",
    "arguments": { "productId": "my-app", "planId": "growth",
                   "amountMinor": 4900, "customerEmail": "buyer@example.com" } } }

# tools: get_providers, list_languages,
#        create_checkout_session, create_coupon, list_events, list_payments … 
```

```
// Drop-in payme.js button or v3 Events cursor pull:
// &lt;button data-wavepay-button="btn_…" data-amount="49.00"&gt;Pay $49&lt;/button&gt;
// &lt;script src="https://wavepay.t3ratech.co.zw/payme.js" defer&gt;&lt;/script&gt;
const res = await fetch("https://t3rnel-wavepay-v3.t3ratech.workers.dev/v3/checkout/sessions", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "authorization": `Bearer ${process.env.WAVEPAY_KEY}`,
  },
  body: JSON.stringify({ productId: "my-app", planId: "growth",
                         amountMinor: 4900, customerEmail: "buyer@example.com" }),
});
const { id, url, locale } = await res.json();
```

Pricing

## Priced by payments, not by rake

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### Free

$0 forever

25 payments per 30 days

- 1 site
- Every live rail & 24 languages
- 48h webhook retries & 7d event pull
- payme.js buttons & payment links

[Open a free account](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 per month

500 payments per 30 days included

- 10 sites, percent/fixed coupons & customers
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 per month

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

Questions

## Answers before you ask

Which payment methods can I accept?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

Do you take a percentage of my sales?

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

Can I test without real money?

Yes. Registration gives you a test key that uses a simulator. It never reaches a provider and never counts against your plan.

How do buyers get their licence?

When a payment settles, WavePay emails a licence key, and your app can verify the signed entitlement offline.

Can an AI agent use WavePay?

Yes. A person opens the account once, with Google or GitHub. After that, point the agent at skill.md, the OpenAPI document or the MCP server (/v3/mcp): it can create sessions and coupons, pull events, and reconcile without a browser.

Guides

## Answers for the thing you are building

### Payment rails

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### Your kind of software

[Browser extensions](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [Games](https://wavepay.t3ratech.co.zw/payments-for-games.html), [Apps](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [APIs](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [Bots](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### Questions and guides

[FAQ](https://wavepay.t3ratech.co.zw/faq.html), [Subscriptions](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [Buy now, pay later (BNPL)](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [Test mode](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [Guides](https://wavepay.t3ratech.co.zw/learn.html)

## Ready to take your first payment?

Open an account in a minute. The free plan needs no card.

[Start free](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[Read the docs](https://wavepay.t3ratech.co.zw/docs.html)
