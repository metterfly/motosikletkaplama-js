
/* motosikletkaplama.com – SEO düzeltmeleri (mk-seo, 25 Ara 2026). Kaynak: arsiv/aralik25/mk-seo.js
   1) Ürün JSON-LD: boş marka/sku/priceValidUntil düzeltilir, kargo + iade bilgisi eklenir (Google ürün sonuçları).
   2) Breadcrumb ilk adı "Ana Sayfa". 3) Yakınlaştırma açılır (user-scalable=no kaldırılır).
   4) Sayfadaki 2. ve sonraki h1'ler ekran okuyucuya h2 olarak bildirilir (etiket değişmez, React bozulmaz).
   Kargo kuralı değişirse ESIK/KARGO güncellenmeli (mk-ux ile aynı). */
(function () {
  if (window.__mkSeo) return; window.__mkSeo = true;
  var ESIK = 3000, KARGO = 100;
  var IADE = { "@type": "MerchantReturnPolicy", applicableCountry: "TR", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: 14, returnMethod: "https://schema.org/ReturnByMail", returnFees: "https://schema.org/FreeReturn" };
  function kargo(fiyat) {
    return { "@type": "OfferShippingDetails", shippingDestination: { "@type": "DefinedRegion", addressCountry: "TR" },
      shippingRate: { "@type": "MonetaryAmount", value: fiyat >= ESIK ? 0 : KARGO, currency: "TRY" },
      deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 3, unitCode: "DAY" }, transitTime: { "@type": "QuantitativeValue", minValue: 2, maxValue: 11, unitCode: "DAY" } } };
  }
  function urun(d) {
    if (!d.brand || !d.brand.name) d.brand = { "@type": "Brand", name: "Fly Garage" };
    if (!d.sku && d.productId) d.sku = d.productId;
    if (!d.mpn) delete d.mpn;
    (Array.isArray(d.offers) ? d.offers : d.offers ? [d.offers] : []).forEach(function (o) {
      if (!o.priceValidUntil) delete o.priceValidUntil;
      o.seller = { "@id": "https://motosikletkaplama.com/#org" };
      o.shippingDetails = kargo(parseFloat(o.price) || 0);
      o.hasMerchantReturnPolicy = IADE;
    });
  }
  function duzelt() {
    var el = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i = 0; i < el.length; i++) {
      var s = el[i]; if (s.__mk === s.textContent) continue;
      try {
        var d = JSON.parse(s.textContent), t = d && d["@type"], deg = false;
        if (t === "Product") { urun(d); deg = true; }
        if (t === "BreadcrumbList" && d.itemListElement && d.itemListElement[0] && d.itemListElement[0].position === 1) { d.itemListElement[0].name = "Ana Sayfa"; deg = true; }
        if (t === "Store" && d.name === "motosikletkaplama") { d.name = "Fly Garage | motosikletkaplama.com"; deg = true; }
        if (deg) s.textContent = JSON.stringify(d);
      } catch (e) {}
      s.__mk = s.textContent;
    }
    // site içi arama sonuçları dizine girmesin, bağlantılar izlensin
    if (location.pathname === "/search" && !document.querySelector('meta[name="robots"][content*="noindex"]')) {
      var r = document.querySelector('meta[name="robots"]') || document.head.appendChild(document.createElement("meta"));
      r.setAttribute("name", "robots"); r.setAttribute("content", "noindex, follow");
    }
    var v = document.querySelector('meta[name="viewport"]');
    if (v && /user-scalable=no|maximum-scale/.test(v.content)) v.setAttribute("content", "width=device-width, initial-scale=1");
    var h = document.querySelectorAll("main h1");
    for (var j = 1; j < h.length; j++) if (!h[j].hasAttribute("aria-level")) { h[j].setAttribute("role", "heading"); h[j].setAttribute("aria-level", "2"); }
  }
  // hidrasyondan sonra çalış (SSR DOM'una erken dokunmak React'i yeniden çizdirir); sayfa geçişleri için head izlenir
  function bas() { duzelt(); var z; new MutationObserver(function () { clearTimeout(z); z = setTimeout(duzelt, 300); }).observe(document.head, { childList: true, subtree: true, characterData: true }); }
  if (document.readyState === "complete") setTimeout(bas, 500); else window.addEventListener("load", function () { setTimeout(bas, 500); });
})();
