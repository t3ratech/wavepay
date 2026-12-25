# WavePay — مدفوعات وتراخيص للبرمجيات

> اقبل EcoCash والبطاقات وPayPal عبر واجهة برمجية واحدة. جرّب بأموال وهمية، ثم انطلق مع التراخيص والاشتراكات والمبالغ المستردة.

Now with crypto, subscriptions and your own PayPal account

# احصل على أجر برنامجك عبر *كل وسيلة دفع يملكها عملاؤك*

واجهة برمجية واحدة لـ EcoCash وOneMoney وInnBucks وZimSwitch والبطاقات وPayPal. جرّب بأموال وهمية، ثم انطلق مع تراخيص واشتراكات ومبالغ مستردة مدمجة.

[ابدأ مجانًا](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [اقرأ الوثائق](https://wavepay.t3ratech.co.zw/docs.html) [للوكلاء](https://wavepay.t3ratech.co.zw/skill.md)

- خطة مجانية دون بطاقة
- A fee that falls as you grow
- REST وMCP

**20**payment methods

**25**دفعات مجانية شهريًا

**2%→0.4%**usage fee, falling with volume

**24**لغة

وسائل الدفع

## كل وسيلة قد يملكها المشتري

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · قريبًا

ما تحصل عليه

## الدفع هو الجزء السهل. وWavePay هو كل ما عداه.

### دفع مُستضاف وطلب على المحفظة

أرسل المشترين إلى صفحة مُستضافة، أو أرسل طلب EcoCash مباشرة إلى هواتفهم.

### تراخيص مدمجة

استحقاقات موقّعة ومفاتيح ترخيص بالبريد وتفعيل للأجهزة واستعادة. يتحقق تطبيقك دون اتصال.

### الاشتراكات والتقسيط

خطط متكررة، واشترِ الآن وادفع لاحقًا بالبطاقة، ومهلة تأخير واضحة قبل انتهاء الوصول.

### المبالغ المستردة والعكس

استرداد كامل أو جزئي عبر المزود، مع سجل بمن أجراه ولماذا.

### بيئة اختبار حقيقية

مفتاح اختبار بجانب مفتاحك الفعلي، ومحاكي، وسفر عبر الزمن لرؤية التجديد يحدث.

### مصمم للوكلاء

skill.md وOpenAPI وخادم MCP وأدوات WebMCP، ليتمكن الذكاء الاصطناعي من إعداد الدفع نيابةً عنك.

كيف يعمل

## ثلاث خطوات من الصفر إلى الدفع

1

### افتح حسابًا

تابع بحساب Google أو GitHub. يُفتح حسابك فورًا وتنشئ مفتاح API فيه. ويمنحك حساب تجريبي مجاني مفاتيح اختبار.

2

### بِع

أنشئ عملية دفع واحصل على رابط مُستضاف، أو أرسل طلبًا إلى هاتف.

3

### سوِّ

يؤكد webhook موقّع أو استعلام وصول المال. يُرسل مفتاح الترخيص تلقائيًا.

للمطورين

## ابدأ بـ curl. وانتهِ بمفتاح ترخيص.

يُشغَّل كل مثال في الوثائق أولًا في بيئة الاختبار بمفتاح اختبار، فيمكنك التجربة بأمان.

[افتح مرجع الواجهة البرمجية](https://wavepay.t3ratech.co.zw/docs.html)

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

الأسعار

## التسعير حسب المدفوعات لا حسب العمولة

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### مجاني

$0 للأبد

25 دفعة كل 30 يومًا

- موقع واحد
- كل وسيلة دفع مفعّلة
- Webhooks موقّعة
- سجل المدفوعات

[افتح حسابًا مجانيًا](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 شهريًا

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 شهريًا

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

أسئلة

## إجابات قبل أن تسأل

ما وسائل الدفع التي يمكنني قبولها؟

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

هل تأخذون نسبة من مبيعاتي؟

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

هل يمكنني الاختبار دون مال حقيقي؟

نعم. يمنحك التسجيل مفتاح اختبار يستخدم محاكيًا. لا يصل إلى أي مزود ولا يُحتسب ضمن خطتك.

كيف يحصل المشترون على ترخيصهم؟

عند تسوية الدفعة ترسل WavePay مفتاح ترخيص بالبريد، ويمكن لتطبيقك التحقق من الاستحقاق الموقّع دون اتصال.

هل يمكن لوكيل ذكاء اصطناعي استخدام WavePay؟

نعم. يفتح شخص الحساب مرة واحدة عبر Google أو GitHub. بعد ذلك وجّه الوكيل إلى skill.md أو مستند OpenAPI أو خادم MCP، فيستطيع إنشاء المدفوعات والقسائم والمطابقة دون متصفح.

الأدلة

## إجابات لما تبنيه

### وسائل الدفع

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### نوع برنامجك

[إضافات المتصفح](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [الألعاب](https://wavepay.t3ratech.co.zw/payments-for-games.html), [التطبيقات](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [الواجهات البرمجية](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [الروبوتات](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### أسئلة وأدلة

[الأسئلة الشائعة](https://wavepay.t3ratech.co.zw/faq.html), [الاشتراكات](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [اشترِ الآن وادفع لاحقًا](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [وضع الاختبار](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [الأدلة](https://wavepay.t3ratech.co.zw/learn.html)

## هل أنت مستعد لقبول أول دفعة؟

افتح حسابك في دقيقة. الخطة المجانية لا تحتاج إلى بطاقة.

[ابدأ مجانًا](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[اقرأ الوثائق](https://wavepay.t3ratech.co.zw/docs.html)
