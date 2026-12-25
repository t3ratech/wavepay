# WavePay — mari nemalayisensi ezvirongwa

> Tambira EcoCash, makadhi nePayPal neAPI imwe. Edza nemari yekunyepedzera, wobva waenda pamhepo nemalayisensi nekudzosera mari.

Now with crypto, subscriptions and your own PayPal account

# Bhadharwa zvirongwa zvako kuburikidza *nenzira dzese dzinoshandiswa nevatengi vako*

API imwe yeEcoCash, OneMoney, InnBucks, ZimSwitch, makadhi nePayPal. Edza nemari yekunyepedzera, wobva waenda pamhepo nemalayisensi, zvibhadharo zvenguva nekudzosera mari zvakabatanidzwa.

[Tanga mahara](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [Verenga zvinyorwa](https://wavepay.t3ratech.co.zw/docs.html) [Kumaejenti](https://wavepay.t3ratech.co.zw/skill.md)

- Hurongwa hwemahara, hapana kadhi inodiwa
- A fee that falls as you grow
- REST neMCP

**20**payment methods

**25**zvibhadharo zvemahara pamwedzi

**2%→0.4%**usage fee, falling with volume

**24**mitauro

Nzira dzekubhadhara

## Nzira dzese dzinogona kunge dzine mutengi

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · zvichauya

Zvauchawana

## Kubhadhara ndiko kuri nyore. WavePay ndiyo yese yasara.

### Peji rekubhadhara nechikumbiro chechikwama

Tumira vatengi kupeji rekubhadhara, kana kuti tumira chikumbiro cheEcoCash zvakananga kufoni yavo.

### Malayisensi akabatanidzwa

Kodzero dzakasainwa, makiyi emalayisensi neemail, kuvhura midziyo nekudzorerwa. App yako inongoongorora isina internet.

### Zvibhadharo zvenguva nezvechikamu

Hurongwa hunodzokororwa, tenga zvino bhadhara gare gare nekadhi, uye nguva yakajeka yekunonoka kusati kwapera kupinda.

### Kudzosera mari nekubvisa

Kudzosera mari yese kana chikamu kuburikidza nemupi wesevhisi, nerekodhi yewakazviita uye nei.

### Nzvimbo chaiyo yekuyedza

Kiyi yekuyedza padivi pekiyi yako chaiyo, simulator, nekufamba kwenguva kuti uone kuvandudzwa.

### Yakagadzirirwa maejenti

skill.md, OpenAPI, sevha yeMCP nezvishandiso zveWebMCP, kuti AI igone kugadzirira kubhadhara pamusoro pako.

Zvinoshanda sei

## Matanho matatu kubva pachiro kusvika wabhadharwa

1

### Vhura akaundi

Enderera neGoogle kana GitHub. Akaundi yako inovhurika ipapo ipapo, wogadzira kiyi yako yeAPI imomo. Akaundi yesandbox yemahara inokupa makiyi ekuyedza.

2

### Tengesa

Gadzira kubhadhara uwane lonko repeji, kana kutumira chikumbiro chechikwama kufoni.

3

### Pedzisa

Webhook yakasainwa kana kubvunza zvinosimbisa mari. Kiyi yerayisensi inotumirwa neemail pachayo.

Kuvagadziri

## Tanga necurl. Pedzisa nekiyi yerayisensi.

Muenzaniso wese mumagwaro unotanga wamhanya musandbox nekiyi yekuyedza, kuti ukwanise kukanganisa uchichengeteka.

[Vhura mareferenzi eAPI](https://wavepay.t3ratech.co.zw/docs.html)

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

Mitengo

## Mutengo unotsamira pazvibhadharo, kwete pakucheka

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### Mahara

$0 nekusingaperi

Zvibhadharo 25 mumazuva 30

- Saiti 1
- Nzira yese yekubhadhara iri kushanda
- Webhooks dzakasainwa
- Bhuku rezvibhadharo

[Vhura akaundi mahara](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 pamwedzi

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 pamwedzi

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

Mibvunzo

## Mhinduro usati wabvunza

Ndinogona kutambira nzira dzekubhadhara dzipi?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

Munotora muhuwandu hwekutengesa kwangu here?

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

Ndinogona kuyedza ndisina mari chaiyo here?

Hongu. Kunyoresa kunokupa kiyi yekuyedza inoshandisa simulator. Haimborasa kumupi wesevhisi uye haiverengwi muhurongwa hwako.

Vatengi vanowana sei rayisensi yavo?

Mubhadharo kana wapera, WavePay inotumira kiyi yerayisensi neemail, uye app yako inogona kusimbisa kodzero yakasainwa isina internet.

Ejenti yeAI inogona kushandisa WavePay here?

Hongu. Munhu anovhura account kamwe chete neGoogle kana GitHub. Mushure mezvo ratidza ejenti skill.md, gwaro reOpenAPI kana sevha yeMCP: inogona kubhadharisa nekuenzanisa isina browser.

Nzira dzekutevera

## Mhinduro dzezvauri kuvaka

### Nzira dzekubhadhara

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### Mhando yechirongwa chako

[Zvowedzera zvebrowser](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [Mitambo](https://wavepay.t3ratech.co.zw/payments-for-games.html), [Maapp](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [Maapi](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [Mabot](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### Mibvunzo nenzira dzekutevera

[Mibvunzo](https://wavepay.t3ratech.co.zw/faq.html), [Zvibhadharo zvenguva](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [Tenga zvino, bhadhara gare gare](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [Mararamiro ekuyedza](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [Nzira dzekutevera](https://wavepay.t3ratech.co.zw/learn.html)

## Wagadzirira kutambira mubhadharo wako wekutanga here?

Vhura akaundi neminiti imwe. Hurongwa hwemahara hahudi kadhi.

[Tanga mahara](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[Verenga zvinyorwa](https://wavepay.t3ratech.co.zw/docs.html)
