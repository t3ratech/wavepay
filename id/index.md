# WavePay — pembayaran dan lisensi untuk perangkat lunak

> Terima EcoCash, kartu, dan PayPal dengan satu API. Uji dengan uang palsu, lalu aktifkan lisensi, langganan, dan pengembalian dana.

Now with crypto, subscriptions and your own PayPal account

# Dapatkan bayaran untuk perangkat lunak Anda lewat *setiap metode yang dimiliki pembeli Anda*

Satu API untuk EcoCash, OneMoney, InnBucks, ZimSwitch, kartu, dan PayPal. Uji dengan uang palsu, lalu aktifkan dengan lisensi, langganan, dan pengembalian dana bawaan.

[Mulai gratis](https://wavepay.t3ratech.co.zw/pricing.html#get-started) [Baca dokumentasi](https://wavepay.t3ratech.co.zw/docs.html) [Untuk agen](https://wavepay.t3ratech.co.zw/skill.md)

- Paket gratis, tanpa kartu
- A fee that falls as you grow
- REST dan MCP

**20**payment methods

**25**pembayaran gratis per bulan

**2%→0.4%**usage fee, falling with volume

**24**bahasa

Metode pembayaran

## Setiap metode yang mungkin dimiliki pembeli

Zimbabwean wallets, cards, PayPal and eleven crypto rails. The providers endpoint always says what is live today.

EcoCash OneMoney InnBucks Telecash O'mari ZimSwitch Visa Mastercard PayPal Bitcoin Ethereum Solana BNB Litecoin Dogecoin Tron USDT USDC 2Checkout · segera hadir

Yang Anda dapatkan

## Checkout adalah bagian yang mudah. WavePay mengurus sisanya.

### Checkout terhosting dan dorongan dompet

Arahkan pembeli ke halaman terhosting, atau kirim permintaan EcoCash langsung ke ponsel mereka.

### Lisensi bawaan

Hak bertanda tangan, kunci lisensi lewat email, aktivasi perangkat, dan pemulihan. Aplikasi Anda memverifikasi secara luring.

### Langganan dan cicilan

Paket berulang, beli sekarang bayar nanti dengan kartu, dan masa tunggakan yang jelas sebelum akses berakhir.

### Pengembalian dana dan pembatalan

Pengembalian penuh dan sebagian lewat penyedia, dengan catatan siapa yang melakukannya dan mengapa.

### Lingkungan uji yang nyata

Kunci uji di samping kunci langsung, simulator, dan perjalanan waktu untuk melihat perpanjangan terjadi.

### Dibuat untuk agen

skill.md, OpenAPI, server MCP, dan alat WebMCP, sehingga AI dapat menyiapkan checkout untuk Anda.

Cara kerjanya

## Tiga langkah dari nol hingga terbayar

1

### Buka akun

Lanjutkan dengan Google atau GitHub. Akun Anda langsung terbuka dan Anda membuat kunci API di sana. Akun sandbox gratis memberi kunci uji.

2

### Jual

Buat checkout dan dapatkan URL terhosting, atau kirim permintaan dompet ke ponsel.

3

### Selesaikan

Webhook bertanda tangan atau polling mengonfirmasi uang masuk. Kunci lisensi dikirim otomatis lewat email.

Untuk pengembang

## Mulai dengan curl. Akhiri dengan kunci lisensi.

Setiap contoh dalam dokumentasi dijalankan lebih dulu di sandbox dengan kunci uji, sehingga Anda bisa mencoba dengan aman.

[Buka referensi API](https://wavepay.t3ratech.co.zw/docs.html)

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

Harga

## Harga berdasarkan pembayaran, bukan potongan

A plan for the software, plus a small percentage that falls as your volume grows. Provider fees are paid to the provider at cost.

### Gratis

$0 selamanya

25 pembayaran per 30 hari

- 1 situs
- Semua metode pembayaran aktif
- Webhook bertanda tangan
- Buku pembayaran

[Buka akun gratis](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

Recommended

### Growth

$49 per bulan

500 payments per 30 days included

- Ten sites, coupons and promotions
- Subscriptions and instalments (buy now, pay later, BNPL)
- Then 2.25% a payment, falling with volume

[Get Growth](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

### Scale

$499 per bulan

2,500 payments per 30 days included

- Unlimited sites
- Priority support and a response-time promise
- Then 1.0% a payment, falling to 0.4%

[Get Scale](https://wavepay.t3ratech.co.zw/pricing.html#get-started)

[A plan for the software, plus a small percentage after the included payments that falls as you grow. No quote needed at any volume. See the full price list and the cost chart.](https://wavepay.t3ratech.co.zw/pricing.html)

Pertanyaan

## Jawaban sebelum Anda bertanya

Metode pembayaran apa yang bisa saya terima?

EcoCash, OneMoney, InnBucks, Telecash, O'mari and ZimSwitch through Paynow; Visa, Mastercard and PayPal; and crypto on eleven rails (Bitcoin, Ethereum, Solana, BNB, Litecoin, Dogecoin, Tron, USDT, USDC). 2Checkout is built and switches on when the provider approves our account.

Apakah Anda mengambil persentase dari penjualan saya?

Only after your plan's included payments, and the percentage falls as your volume grows (from 2% down to 0.4%, with a small minimum per payment). Provider fees are paid to the provider at cost with no WavePay markup.

Bisakah saya menguji tanpa uang sungguhan?

Bisa. Pendaftaran memberi Anda kunci uji yang memakai simulator. Kunci itu tidak pernah menjangkau penyedia dan tidak dihitung dalam paket Anda.

Bagaimana pembeli mendapatkan lisensinya?

Saat pembayaran selesai, WavePay mengirim kunci lisensi lewat email, dan aplikasi Anda dapat memverifikasi hak bertanda tangan secara luring.

Bisakah agen AI menggunakan WavePay?

Bisa. Seseorang membuka akun satu kali dengan Google atau GitHub. Setelah itu, arahkan agen ke skill.md, dokumen OpenAPI, atau server MCP: agen dapat membuat pembayaran dan kupon serta merekonsiliasi tanpa peramban.

Panduan

## Jawaban untuk apa yang Anda bangun

### Metode pembayaran

[EcoCash](https://wavepay.t3ratech.co.zw/accept-ecocash-payments.html), [OneMoney, InnBucks, Telecash, O'mari, ZimSwitch](https://wavepay.t3ratech.co.zw/accept-zimbabwe-wallet-payments.html), [Visa, Mastercard, PayPal](https://wavepay.t3ratech.co.zw/accept-card-and-paypal-payments.html)

### Jenis perangkat lunak Anda

[Ekstensi peramban](https://wavepay.t3ratech.co.zw/payments-for-browser-extensions.html), [Gim](https://wavepay.t3ratech.co.zw/payments-for-games.html), [Aplikasi](https://wavepay.t3ratech.co.zw/payments-for-apps.html), [API](https://wavepay.t3ratech.co.zw/payments-for-apis.html), [Bot](https://wavepay.t3ratech.co.zw/payments-for-bots.html)

### Pertanyaan dan panduan

[Tanya jawab](https://wavepay.t3ratech.co.zw/faq.html), [Langganan](https://wavepay.t3ratech.co.zw/guide-recurring-payments.html), [Beli sekarang, bayar nanti](https://wavepay.t3ratech.co.zw/guide-buy-now-pay-later.html), [Mode uji](https://wavepay.t3ratech.co.zw/guide-test-mode.html), [Panduan](https://wavepay.t3ratech.co.zw/learn.html)

## Siap menerima pembayaran pertama Anda?

Buka akun dalam satu menit. Paket gratis tidak memerlukan kartu.

[Mulai gratis](https://wavepay.t3ratech.co.zw/pricing.html#get-started)[Baca dokumentasi](https://wavepay.t3ratech.co.zw/docs.html)
