# WavePay — pagamentos e licenças para software

> Aceite EcoCash, cartões e PayPal com uma só API. Teste com dinheiro fictício e passe para produção com licenças, subscrições e reembolsos.

Now with crypto, subscriptions and your own PayPal account

# Seja pago pelo seu software em *todos os meios que os seus clientes usam*

Uma API para EcoCash, OneMoney, InnBucks, ZimSwitch, cartões e PayPal. Teste com dinheiro fictício e passe para produção com licenças, subscrições e reembolsos incluídos.

[Começar grátis](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [Ler a documentação](https://wavepay.t3ratech.co.zw/docs.html) [Para agentes](https://wavepay.t3ratech.co.zw/skill.md)

- Plano gratuito, sem cartão
- A fee that falls as you grow
- REST e MCP

**20**payment methods

**25**pagamentos gratuitos por mês

**2%→0.4%**usage fee, falling with volume

**24**idiomas

Meios de pagamento

## Todos os meios que um cliente pode ter

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · em breve

O que recebe

## O checkout é a parte fácil. A WavePay trata do resto.

### Checkout alojado e pedido na carteira

Envie os clientes para uma página alojada ou envie um pedido EcoCash diretamente para o telemóvel.

### Licenciamento integrado

Direitos assinados, chaves de licença por e-mail, ativação de dispositivos e recuperação. A sua aplicação verifica offline.

### Subscrições e prestações

Planos recorrentes, compre agora e pague depois com cartão, e um prazo claro de atraso antes de terminar o acesso.

### Reembolsos e estornos

Reembolsos totais ou parciais através do fornecedor, com registo de quem os fez e porquê.

### Um ambiente de teste real

Uma chave de teste ao lado da chave de produção, um simulador e viagem no tempo para ver uma renovação acontecer.

### Feito para agentes

skill.md, OpenAPI, um servidor MCP e ferramentas WebMCP: uma IA pode configurar o checkout por si.

Como funciona

## Três passos do zero ao pagamento

1

### Abrir conta

Continue com Google ou GitHub. A sua conta abre de imediato e lá cria a sua chave de API. Uma conta sandbox gratuita dá-lhe chaves de teste.

2

### Vender

Crie um checkout e obtenha um URL alojado, ou envie um pedido para um telemóvel.

3

### Liquidar

Um webhook assinado ou uma consulta confirma o dinheiro. A chave de licença é enviada automaticamente.

Para programadores

## Comece com curl. Termine com uma chave de licença.

Todos os exemplos da documentação correm primeiro no ambiente de testes com uma chave de teste, para poder errar em segurança.

[Abrir a referência da API](https://wavepay.t3ratech.co.zw/docs.html)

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

Preços

## Preço por pagamentos processados, não por comissão

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### Grátis

$0 para sempre

25 pagamentos por 30 dias

- 1 site
- Todos os meios de pagamento ativos
- Webhooks assinados
- Registo de pagamentos

[Abrir conta grátis](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 por mês

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 por mês

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

Perguntas

## Respostas antes de perguntar

Que meios de pagamento posso aceitar?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

Cobram uma percentagem das minhas vendas?

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

Posso testar sem dinheiro real?

Sim. O registo dá-lhe uma chave de teste que usa um simulador. Nunca chega a um fornecedor e não conta para o seu plano.

Como recebem os compradores a licença?

Quando um pagamento é liquidado, a WavePay envia uma chave de licença por e-mail e a sua aplicação pode verificar offline o direito assinado.

Um agente de IA pode usar a WavePay?

Sim. Uma pessoa abre a conta uma vez, com Google ou GitHub. Depois, indique ao agente o skill.md, o documento OpenAPI ou o servidor MCP: pode criar pagamentos e cupões e reconciliar sem navegador.

Guias

## Respostas para o que está a construir

### Meios de pagamento

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### O seu tipo de software

[Extensões de navegador](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [Jogos](https://wavepay.t3ratech.co.zw/payments-for-games.html), [Aplicações](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [APIs](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [Bots](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### Perguntas e guias

[Perguntas frequentes](https://wavepay.t3ratech.co.zw/faq.html), [Subscrições](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [Compre agora, pague depois](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [Modo de teste](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [Guias](https://wavepay.t3ratech.co.zw/learn.html)

## Pronto para receber o primeiro pagamento?

Abra a conta num minuto. O plano gratuito não pede cartão.

[Começar grátis](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[Ler a documentação](https://wavepay.t3ratech.co.zw/docs.html)
