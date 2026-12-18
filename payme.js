(function (global) {
  "use strict";
  var API_BASE =
    (typeof global.WAVEPAY_API === "string" && global.WAVEPAY_API) ||
    "https://t3rnel-wavepay-production.t3ratech.workers.dev";

  var LABELS = {
    en: "Pay with WavePay",
    ar: "ادفع عبر WavePay",
    arz: "ادفع عبر WavePay",
    bn: "WavePay দিয়ে পেমেন্ট করুন",
    de: "Mit WavePay bezahlen",
    es: "Pagar con WavePay",
    fr: "Payer avec WavePay",
    ha: "Biya da WavePay",
    hi: "WavePay से भुगतान करें",
    id: "Bayar dengan WavePay",
    it: "Paga con WavePay",
    ja: "WavePayで支払う",
    mr: "WavePay ने पैसे द्या",
    nd: "Bhadala nge-WavePay",
    pcm: "Pay with WavePay",
    pt: "Pagar com WavePay",
    ru: "Оплатить через WavePay",
    sn: "Bhadhara neWavePay",
    sw: "Lipa kwa WavePay",
    te: "WavePay తో చెల్లించండి",
    ur: "WavePay کے ذریعے ادائیگی کریں",
    vi: "Thanh toán bằng WavePay",
    zh: "使用 WavePay 支付",
    zu: "Khokha nge-WavePay"
  };

  function pickLocale(explicit) {
    var raw = (explicit || (global.navigator && global.navigator.language) || "en")
      .toLowerCase()
      .split("-")[0];
    return LABELS[raw] ? raw : "en";
  }

  function parseUsdMinor(raw) {
    if (!raw) return null;
    var num = Number(raw);
    if (!Number.isFinite(num) || num <= 0) return null;
    return Math.round(num * 100);
  }

  function enhanceButton(el) {
    if (el.getAttribute("data-wp-mounted") === "1") return;
    var buttonId = el.getAttribute("data-wavepay-button");
    if (!buttonId) return;
    el.setAttribute("data-wp-mounted", "1");

    var locale = pickLocale(el.getAttribute("data-locale"));
    var theme = el.getAttribute("data-theme") || "dark";
    var btn = global.document.createElement("button");
    btn.type = "button";
    btn.textContent = el.getAttribute("data-label") || LABELS[locale];
    btn.style.cssText =
      "display:inline-flex;align-items:center;justify-content:center;gap:8px;" +
      "padding:11px 20px;border-radius:8px;font:600 15px/1.2 system-ui,sans-serif;" +
      "cursor:pointer;border:1px solid " +
      (theme === "light" ? "#cbd5e1;background:#ffffff;color:#0f172a;" : "#0f172a;background:#0f172a;color:#ffffff;");

    btn.addEventListener("click", function () {
      btn.disabled = true;
      var payload = { buttonId: buttonId, locale: locale };
      var sUrl = el.getAttribute("data-success-url");
      var cUrl = el.getAttribute("data-cancel-url");
      var ref = el.getAttribute("data-reference");
      var email = el.getAttribute("data-email");
      var amtMinor = parseUsdMinor(el.getAttribute("data-amount"));
      if (sUrl) payload.successUrl = sUrl;
      if (cUrl) payload.cancelUrl = cUrl;
      if (ref) payload.clientReferenceId = ref;
      if (email) payload.customerEmail = email;
      if (amtMinor) payload.amountMinor = amtMinor;

      fetch(API_BASE.replace(/\/$/, "") + "/v3/public/button-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && data.url) {
            global.location.href = data.url;
          } else {
            btn.disabled = false;
          }
        })
        .catch(function () {
          btn.disabled = false;
        });
    });

    el.appendChild(btn);
  }

  function mountAll() {
    var nodes = global.document.querySelectorAll("[data-wavepay-button]");
    for (var i = 0; i < nodes.length; i++) enhanceButton(nodes[i]);
  }

  global.WavePay = { mount: mountAll };
  if (global.document.readyState === "loading") {
    global.document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }
})(window);
