# WavePay — платежи и лицензии для программ

> Принимайте EcoCash, карты и PayPal через один API. Проверьте на тестовых деньгах и запускайтесь с лицензиями, подписками и возвратами.

Now with crypto, subscriptions and your own PayPal account

# Получайте деньги за свою программу через *любой способ оплаты ваших покупателей*

Один API для EcoCash, OneMoney, InnBucks, ZimSwitch, карт и PayPal. Тесты на условных деньгах и запуск со встроенными лицензиями, подписками и возвратами.

[Начать бесплатно](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [Читать документацию](https://wavepay.t3ratech.co.zw/docs.html) [Для агентов](https://wavepay.t3ratech.co.zw/skill.md)

- Бесплатный тариф, без карты
- A fee that falls as you grow
- REST и MCP

**20**payment methods

**25**бесплатных платежей в месяц

**2%→0.4%**usage fee, falling with volume

**24**языков

Способы оплаты

## Все способы, которые могут быть у покупателя

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · скоро

Что вы получаете

## Оплата — самая простая часть. Остальное — WavePay.

### Страница оплаты и запрос в кошелёк

Отправляйте покупателей на страницу оплаты или присылайте запрос EcoCash прямо на телефон.

### Лицензирование встроено

Подписанные права, лицензионные ключи по почте, активация устройств и восстановление. Приложение проверяет всё офлайн.

### Подписки и рассрочка

Регулярные тарифы, «заплатить позже» по карте и понятный срок просрочки до окончания доступа.

### Возвраты и отмены

Полные и частичные возвраты через провайдера с записью о том, кто и почему их сделал.

### Настоящая тестовая среда

Тестовый ключ рядом с боевым, симулятор и перемотка времени, чтобы увидеть продление.

### Создано для агентов

skill.md, OpenAPI, MCP-сервер и инструменты WebMCP: ИИ может настроить оплату за вас.

Как это работает

## Три шага от нуля до оплаты

1

### Открыть аккаунт

Войдите через Google или GitHub. Аккаунт откроется сразу, и в нём вы создадите ключ API. Тестовые ключи выдаёт бесплатный аккаунт-песочница.

2

### Продажа

Создайте платёж и получите ссылку на страницу оплаты или отправьте запрос в кошелёк на телефон.

3

### Расчёт

Подписанный вебхук или опрос подтверждает поступление. Лицензионный ключ отправляется автоматически.

Разработчикам

## Начните с curl. Закончите лицензионным ключом.

Каждый пример в документации сначала запускается в песочнице с тестовым ключом, так что можно безопасно экспериментировать.

[Открыть справочник API](https://wavepay.t3ratech.co.zw/docs.html)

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

Цены

## Цена за обработанные платежи, а не процент

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### Бесплатный

$0 навсегда

25 платежей за 30 дней

- 1 сайт
- Все включённые способы оплаты
- Подписанные вебхуки
- Журнал платежей

[Открыть бесплатный аккаунт](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 в месяц

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 в месяц

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

Вопросы

## Ответы, пока вы не спросили

Какие способы оплаты я могу принимать?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

Вы берёте процент с моих продаж?

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

Можно ли тестировать без реальных денег?

Да. При регистрации вы получаете тестовый ключ, работающий через симулятор. Он никогда не обращается к провайдеру и не учитывается в тарифе.

Как покупатели получают лицензию?

Когда платёж проведён, WavePay отправляет лицензионный ключ по почте, а ваше приложение может проверить подписанное право офлайн.

Может ли ИИ-агент пользоваться WavePay?

Да. Человек один раз открывает аккаунт через Google или GitHub. После этого укажите агенту skill.md, документ OpenAPI или MCP-сервер: он может создавать платежи и купоны и сверять данные без браузера.

Руководства

## Ответы для того, что вы создаёте

### Способы оплаты

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### Ваш тип программы

[Расширения браузера](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [Игры](https://wavepay.t3ratech.co.zw/payments-for-games.html), [Приложения](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [API](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [Боты](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### Вопросы и руководства

[Вопросы и ответы](https://wavepay.t3ratech.co.zw/faq.html), [Подписки](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [Купить сейчас, заплатить позже](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [Тестовый режим](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [Руководства](https://wavepay.t3ratech.co.zw/learn.html)

## Готовы принять первый платёж?

Откройте аккаунт за минуту. Для бесплатного тарифа карта не нужна.

[Начать бесплатно](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[Читать документацию](https://wavepay.t3ratech.co.zw/docs.html)
