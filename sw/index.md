# WavePay — malipo na leseni kwa programu

> Pokea EcoCash, kadi na PayPal kwa API moja. Jaribu kwa pesa bandia, kisha anza kutumia leseni, usajili na marejesho.

Now with crypto, subscriptions and your own PayPal account

# Lipwa kwa programu yako kupitia *kila njia ambayo wateja wako wanatumia*

API moja kwa EcoCash, OneMoney, InnBucks, ZimSwitch, kadi na PayPal. Jaribu kwa pesa bandia, kisha anza na leseni, usajili na marejesho vilivyojengwa ndani.

[Anza bila malipo](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [Soma nyaraka](https://wavepay.t3ratech.co.zw/docs.html) [Kwa mawakala](https://wavepay.t3ratech.co.zw/skill.md)

- Mpango bure, bila kadi
- A fee that falls as you grow
- REST na MCP

**20**payment methods

**25**malipo ya bure kwa mwezi

**2%→0.4%**usage fee, falling with volume

**24**lugha

Njia za malipo

## Kila njia ambayo mnunuzi anaweza kuwa nayo

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · inakuja

Unachopata

## Malipo ni sehemu rahisi. WavePay ni yote yaliyobaki.

### Malipo ya ukurasa na ombi la pochi

Wapeleke wanunuzi kwenye ukurasa wa malipo, au tuma ombi la EcoCash moja kwa moja kwenye simu yao.

### Leseni zimejengwa ndani

Haki zilizotiwa saini, funguo za leseni kwa barua pepe, uwezeshaji wa vifaa na urejeshaji. Programu yako inathibitisha bila mtandao.

### Usajili na malipo ya awamu

Mipango ya kujirudia, nunua sasa lipa baadaye kwa kadi, na muda wazi wa kuchelewa kabla ya ufikiaji kuisha.

### Marejesho na ubatilishaji

Marejesho kamili na sehemu kupitia mtoa huduma, pamoja na kumbukumbu ya nani alifanya na kwa nini.

### Mazingira halisi ya majaribio

Ufunguo wa majaribio kando ya ufunguo wako halisi, kiigaji, na kusafiri wakati kuona upyaishaji ukitokea.

### Imejengwa kwa mawakala

skill.md, OpenAPI, seva ya MCP na zana za WebMCP, ili AI iweze kuweka malipo kwa ajili yako.

Jinsi inavyofanya kazi

## Hatua tatu kutoka sifuri hadi kulipwa

1

### Fungua akaunti

Endelea kwa Google au GitHub. Akaunti yako inafunguka papo hapo na unatengeneza ufunguo wako wa API humo. Akaunti ya sandbox ya bure inakupa funguo za majaribio.

2

### Uza

Unda malipo upate kiungo cha ukurasa, au tuma ombi la pochi kwenye simu.

3

### Kamilisha

Webhook iliyotiwa saini au uchunguzi unathibitisha pesa. Ufunguo wa leseni hutumwa kiotomatiki.

Kwa wasanidi

## Anza na curl. Malizia na ufunguo wa leseni.

Kila mfano katika nyaraka unaendeshwa kwanza kwenye mazingira ya majaribio na ufunguo wa majaribio, ili uweze kukosea salama.

[Fungua marejeo ya API](https://wavepay.t3ratech.co.zw/docs.html)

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

Bei

## Bei kwa malipo yaliyochakatwa, si kwa makato

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### Bure

$0 milele

Malipo 25 kwa siku 30

- Tovuti 1
- Kila njia ya malipo iliyo hai
- Webhooks zilizotiwa saini
- Daftari la malipo

[Fungua akaunti bure](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 kwa mwezi

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 kwa mwezi

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

Maswali

## Majibu kabla hujauliza

Ninaweza kupokea njia gani za malipo?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

Mnachukua asilimia ya mauzo yangu?

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

Naweza kujaribu bila pesa halisi?

Ndiyo. Usajili hukupa ufunguo wa majaribio unaotumia kiigaji. Haufiki kwa mtoa huduma wala haujumuishwi kwenye mpango wako.

Wanunuzi wanapataje leseni yao?

Malipo yakikamilika, WavePay hutuma ufunguo wa leseni kwa barua pepe, na programu yako inaweza kuthibitisha haki iliyotiwa saini bila mtandao.

Wakala wa AI anaweza kutumia WavePay?

Ndiyo. Mtu hufungua akaunti mara moja kwa Google au GitHub. Baada ya hapo mwelekeze wakala kwenye skill.md, hati ya OpenAPI au seva ya MCP: anaweza kuunda malipo na kuponi na kulinganisha bila kivinjari.

Miongozo

## Majibu kwa unachojenga

### Njia za malipo

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### Aina yako ya programu

[Viendelezi vya kivinjari](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [Michezo](https://wavepay.t3ratech.co.zw/payments-for-games.html), [Programu](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [API](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [Boti](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### Maswali na miongozo

[Maswali](https://wavepay.t3ratech.co.zw/faq.html), [Usajili](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [Nunua sasa, lipa baadaye](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [Hali ya majaribio](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [Miongozo](https://wavepay.t3ratech.co.zw/learn.html)

## Tayari kupokea malipo yako ya kwanza?

Fungua akaunti kwa dakika moja. Mpango wa bure hauhitaji kadi.

[Anza bila malipo](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[Soma nyaraka](https://wavepay.t3ratech.co.zw/docs.html)
