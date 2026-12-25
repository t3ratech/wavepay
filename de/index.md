# WavePay — Zahlungen und Lizenzen für Software

> Nehmen Sie EcoCash, Karten und PayPal mit einer API an. Mit Spielgeld testen und dann mit Lizenzen, Abos und Erstattungen live gehen.

Now with crypto, subscriptions and your own PayPal account

# Lassen Sie sich für Ihre Software bezahlen auf *jedem Weg, den Ihre Kunden nutzen*

Eine API für EcoCash, OneMoney, InnBucks, ZimSwitch, Karten und PayPal. Mit Spielgeld testen und mit eingebauten Lizenzen, Abos und Erstattungen live gehen.

[Kostenlos starten](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [Dokumentation lesen](https://wavepay.t3ratech.co.zw/docs.html) [Für Agenten](https://wavepay.t3ratech.co.zw/skill.md)

- Kostenloser Tarif, keine Karte nötig
- A fee that falls as you grow
- REST und MCP

**20**payment methods

**25**kostenlose Zahlungen pro Monat

**2%→0.4%**usage fee, falling with volume

**24**Sprachen

Zahlungsarten

## Jede Zahlungsart, die ein Käufer haben könnte

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · demnächst

Was Sie bekommen

## Der Checkout ist der leichte Teil. WavePay ist der Rest.

### Gehosteter Checkout und Wallet-Anfrage

Schicken Sie Käufer auf eine gehostete Seite oder senden Sie eine EcoCash-Anfrage direkt aufs Handy.

### Lizenzierung eingebaut

Signierte Berechtigungen, Lizenzschlüssel per E-Mail, Geräteaktivierung und Wiederherstellung. Ihre App prüft offline.

### Abos und Ratenzahlung

Wiederkehrende Pläne, Kartenzahlung später und eine klare Verzugsfrist, bevor der Zugang endet.

### Erstattungen und Rückbuchungen

Volle und teilweise Erstattungen über den Anbieter, mit Nachweis, wer sie warum veranlasst hat.

### Eine echte Testumgebung

Ein Testschlüssel neben Ihrem Live-Schlüssel, ein Simulator und Zeitreise, um eine Verlängerung zu beobachten.

### Für Agenten gebaut

skill.md, OpenAPI, ein MCP-Server und WebMCP-Werkzeuge: Eine KI kann den Checkout für Sie einrichten.

So funktioniert es

## Drei Schritte von null bis bezahlt

1

### Konto eröffnen

Weiter mit Google oder GitHub. Ihr Konto ist sofort offen und Sie erstellen dort Ihren API-Schlüssel. Testschlüssel gibt es in einem kostenlosen Sandbox-Konto.

2

### Verkaufen

Erstellen Sie einen Checkout und erhalten Sie eine gehostete URL oder senden Sie eine Wallet-Anfrage ans Handy.

3

### Abwickeln

Ein signierter Webhook oder eine Abfrage bestätigt das Geld. Der Lizenzschlüssel geht automatisch per E-Mail raus.

Für Entwickler

## Mit curl anfangen. Mit einem Lizenzschlüssel enden.

Jedes Beispiel der Dokumentation läuft zuerst mit einem Testschlüssel in der Sandbox, damit Sie gefahrlos ausprobieren können.

[API-Referenz öffnen](https://wavepay.t3ratech.co.zw/docs.html)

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

Preise

## Preis nach Zahlungen, nicht nach Provision

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### Kostenlos

$0 für immer

25 Zahlungen pro 30 Tage

- 1 Website
- Jede aktive Zahlungsart
- Signierte Webhooks
- Zahlungsjournal

[Kostenloses Konto eröffnen](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 pro Monat

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 pro Monat

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

Fragen

## Antworten, bevor Sie fragen

Welche Zahlungsarten kann ich annehmen?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

Nehmen Sie einen Prozentsatz meiner Umsätze?

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

Kann ich ohne echtes Geld testen?

Ja. Die Registrierung gibt Ihnen einen Testschlüssel mit Simulator. Er erreicht nie einen Anbieter und zählt nicht auf Ihren Plan.

Wie erhalten Käufer ihre Lizenz?

Sobald eine Zahlung abgewickelt ist, sendet WavePay einen Lizenzschlüssel per E-Mail, und Ihre App kann die signierte Berechtigung offline prüfen.

Kann ein KI-Agent WavePay nutzen?

Ja. Ein Mensch eröffnet das Konto einmal mit Google oder GitHub. Danach verweisen Sie den Agenten auf skill.md, das OpenAPI-Dokument oder den MCP-Server: Er kann Zahlungen und Gutscheine anlegen und abgleichen, ganz ohne Browser.

Anleitungen

## Antworten für das, was Sie bauen

### Zahlungsarten

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### Ihre Art von Software

[Browser-Erweiterungen](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [Spiele](https://wavepay.t3ratech.co.zw/payments-for-games.html), [Apps](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [APIs](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [Bots](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### Fragen und Anleitungen

[FAQ](https://wavepay.t3ratech.co.zw/faq.html), [Abonnements](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [Jetzt kaufen, später zahlen](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [Testmodus](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [Anleitungen](https://wavepay.t3ratech.co.zw/learn.html)

## Bereit für Ihre erste Zahlung?

Konto in einer Minute eröffnen. Der kostenlose Tarif braucht keine Karte.

[Kostenlos starten](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[Dokumentation lesen](https://wavepay.t3ratech.co.zw/docs.html)
