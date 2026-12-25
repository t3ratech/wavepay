# WavePay — pagamenti e licenze per il software

> Accetta EcoCash, carte e PayPal con una sola API. Prova con denaro finto e vai in produzione con licenze, abbonamenti e rimborsi.

Now with crypto, subscriptions and your own PayPal account

# Fatti pagare il tuo software su *ogni metodo che i tuoi clienti usano*

Una sola API per EcoCash, OneMoney, InnBucks, ZimSwitch, carte e PayPal. Prova con denaro finto e vai live con licenze, abbonamenti e rimborsi già inclusi.

[Inizia gratis](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [Leggi la documentazione](https://wavepay.t3ratech.co.zw/docs.html) [Per gli agenti](https://wavepay.t3ratech.co.zw/skill.md)

- Piano gratuito, senza carta
- A fee that falls as you grow
- REST e MCP

**20**payment methods

**25**pagamenti gratuiti al mese

**2%→0.4%**usage fee, falling with volume

**24**lingue

Metodi di pagamento

## Ogni metodo che un acquirente può avere

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · in arrivo

Cosa ottieni

## Il checkout è la parte facile. WavePay è tutto il resto.

### Checkout ospitato e richiesta al portafoglio

Manda gli acquirenti a una pagina ospitata, oppure invia una richiesta EcoCash direttamente al loro telefono.

### Licenze integrate

Diritti firmati, chiavi di licenza via e-mail, attivazione dei dispositivi e recupero. La tua app verifica offline.

### Abbonamenti e rate

Piani ricorrenti, paga dopo con carta e un periodo di ritardo chiaro prima che l'accesso termini.

### Rimborsi e storni

Rimborsi totali e parziali tramite il fornitore, con traccia di chi li ha fatti e perché.

### Un vero ambiente di prova

Una chiave di prova accanto a quella live, un simulatore e un viaggio nel tempo per vedere un rinnovo.

### Pensato per gli agenti

skill.md, OpenAPI, un server MCP e strumenti WebMCP: un'IA può configurare il checkout per te.

Come funziona

## Tre passi da zero a pagato

1

### Apri un account

Continua con Google o GitHub. Il tuo account si apre subito e lì crei la tua chiave API. Un account sandbox gratuito ti dà le chiavi di prova.

2

### Vendi

Crea un checkout e ottieni un URL ospitato, oppure invia una richiesta a un telefono.

3

### Incassa

Un webhook firmato o un controllo conferma il denaro. La chiave di licenza arriva via e-mail in automatico.

Per gli sviluppatori

## Inizia con curl. Finisci con una chiave di licenza.

Ogni esempio della documentazione gira prima nella sandbox con una chiave di prova, così puoi sbagliare senza rischi.

[Apri il riferimento API](https://wavepay.t3ratech.co.zw/docs.html)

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

Prezzi

## Prezzo per pagamenti elaborati, non per commissione

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### Gratis

$0 per sempre

25 pagamenti ogni 30 giorni

- 1 sito
- Ogni metodo attivo
- Webhook firmati
- Registro dei pagamenti

[Apri un account gratuito](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 al mese

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 al mese

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

Domande

## Risposte prima che tu chieda

Quali metodi di pagamento posso accettare?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

Prendete una percentuale sulle mie vendite?

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

Posso provare senza denaro reale?

Sì. La registrazione ti dà una chiave di prova che usa un simulatore. Non raggiunge mai un fornitore e non conta nel tuo piano.

Come ricevono la licenza gli acquirenti?

Quando un pagamento è regolato, WavePay invia una chiave di licenza via e-mail e la tua app può verificare offline il diritto firmato.

Un agente IA può usare WavePay?

Sì. Una persona apre l'account una volta, con Google o GitHub. Poi indica all'agente skill.md, il documento OpenAPI o il server MCP: può creare pagamenti e coupon e riconciliare senza browser.

Guide

## Risposte per ciò che stai costruendo

### Metodi di pagamento

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### Il tuo tipo di software

[Estensioni del browser](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [Giochi](https://wavepay.t3ratech.co.zw/payments-for-games.html), [App](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [API](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [Bot](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### Domande e guide

[Domande frequenti](https://wavepay.t3ratech.co.zw/faq.html), [Abbonamenti](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [Compra ora, paga dopo](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [Modalità di prova](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [Guide](https://wavepay.t3ratech.co.zw/learn.html)

## Pronto a incassare il tuo primo pagamento?

Apri un account in un minuto. Il piano gratuito non richiede carta.

[Inizia gratis](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[Leggi la documentazione](https://wavepay.t3ratech.co.zw/docs.html)
