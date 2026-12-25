# WavePay — ソフトウェアの決済とライセンス

> 1つのAPIでEcoCash、カード、PayPalに対応。擬似資金でテストして、ライセンス・定期課金・返金とともに本番へ。

Now with crypto, subscriptions and your own PayPal account

# あなたのソフトウェアの代金を *購入者が持つあらゆる決済手段で受け取る*

EcoCash、OneMoney、InnBucks、ZimSwitch、カード、PayPalを1つのAPIで。擬似資金でテストし、ライセンス・定期課金・返金が組み込まれた状態で本番へ。

[無料で始める](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [ドキュメントを読む](https://wavepay.t3ratech.co.zw/docs.html) [エージェント向け](https://wavepay.t3ratech.co.zw/skill.md)

- 無料プラン、カード不要
- A fee that falls as you grow
- RESTとMCP

**20**payment methods

**25**毎月の無料決済数

**2%→0.4%**usage fee, falling with volume

**24**言語

決済手段

## 購入者が持ちうるあらゆる手段に対応

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · 近日対応

できること

## 決済は簡単な部分です。残りはWavePayが担います。

### ホスト型チェックアウトとウォレット請求

購入者をホスト型ページへ誘導するか、EcoCashの請求を直接スマートフォンへ送信します。

### ライセンス管理を内蔵

署名付き権利、メールでのライセンスキー送付、デバイス認証と復旧。アプリはオフラインで検証できます。

### 定期課金と分割払い

継続課金プラン、カードでの後払い、アクセス終了前の明確な猶予期間。

### 返金と取消

プロバイダー経由で全額・一部返金を行い、誰がなぜ実施したかを記録します。

### 本物のテスト環境

本番キーの隣にテストキー、シミュレーター、そして更新を確認できるタイムトラベル機能。

### エージェント向けに設計

skill.md、OpenAPI、MCPサーバー、WebMCPツールにより、AIがチェックアウトを設定できます。

仕組み

## 3つのステップで、ゼロから入金まで

1

### アカウント開設

Google または GitHub で続行します。アカウントはすぐに開設され、その場で API キーを作成できます。テストキーは無料のサンドボックスアカウントで発行できます。

2

### 販売

チェックアウトを作成してホスト型URLを取得するか、スマートフォンへウォレット請求を送ります。

3

### 精算

署名付きWebhookまたはポーリングで入金を確認し、ライセンスキーは自動でメール送信されます。

開発者向け

## curlで始めて、ライセンスキーで終える。

ドキュメントのすべての例は、まずテストキーを使ってサンドボックスで動作するため、安心して試せます。

[APIリファレンスを開く](https://wavepay.t3ratech.co.zw/docs.html)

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

料金

## 手数料ではなく、決済件数で決まる料金

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### 無料

$0 ずっと

30日あたり25件の決済

- 1サイト
- 有効なすべての決済手段
- 署名付きWebhook
- 決済台帳

[無料アカウントを開設](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 月額

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 月額

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

よくある質問

## 聞かれる前にお答えします

どの決済手段を受け付けられますか？

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

売上の何パーセントかを受け取りますか？

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

本物のお金なしでテストできますか？

はい。登録するとシミュレーターを使うテストキーが発行されます。プロバイダーには届かず、プランの件数にも数えられません。

購入者はどうやってライセンスを受け取りますか？

決済が完了すると、WavePayがライセンスキーをメールで送信し、アプリは署名付き権利をオフラインで検証できます。

AIエージェントはWavePayを使えますか？

はい。最初に一度だけ、人がGoogleまたはGitHubでアカウントを開設します。その後はskill.md、OpenAPIドキュメント、MCPサーバーを案内すれば、エージェントはブラウザなしで決済やクーポンの作成、照合ができます。

ガイド

## 作っているものに合わせた答え

### 決済手段

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### あなたのソフトウェアの種類

[ブラウザ拡張機能](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [ゲーム](https://wavepay.t3ratech.co.zw/payments-for-games.html), [アプリ](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [API](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [ボット](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### 質問とガイド

[よくある質問](https://wavepay.t3ratech.co.zw/faq.html), [定期課金](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [後払い](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [テストモード](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [ガイド](https://wavepay.t3ratech.co.zw/learn.html)

## 最初の支払いを受け取る準備はできましたか？

1分でアカウント開設。無料プランにカードは不要です。

[無料で始める](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[ドキュメントを読む](https://wavepay.t3ratech.co.zw/docs.html)
