
/* motosikletkaplama.com – Ürün sayfası + genel UI düzeltmeleri (v1). Diğer mk betiklerine dokunmaz. */
(function () {
  if (window.__mkUrun) return; window.__mkUrun = true;
  var KARGO_ESIK = '3000'; // ücretsiz kargo eşiği: ikas kargo kuralıyla aynı
  var WA = 'https://wa.me/908503073221';
  var CSS =
    /* çerez bandı: satın alma düğmelerini kapatmasın, altta ince şerit */
    '.cookie-bar{left:12px!important;right:12px!important;bottom:12px!important;top:auto!important;max-width:560px!important;width:auto!important;border-radius:12px!important;padding:12px 14px!important;font-size:12.5px!important;line-height:1.45!important;z-index:10000!important}' +
    '@media(min-width:768px){.cookie-bar{right:auto!important}}' +
    'body.mk-ck #mk-wa{bottom:calc(var(--mk-ck,0px) + 24px)!important;transition:bottom .2s}' +
    /* ürün başlığı */
    '.product-detail-page-detail-box h1{font-weight:600!important;font-size:clamp(20px,1.2vw + 14px,26px)!important;line-height:1.25!important;letter-spacing:-.01em}' +
    /* bilgi kutusu */
    '.mk-info{margin:20px 0 4px;border-top:1px solid #e7e5e0}' +
    '.mk-info details{border-bottom:1px solid #e7e5e0}' +
    '.mk-info summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:48px;padding:12px 0;font-weight:600;font-size:15px}' +
    '.mk-info summary::-webkit-details-marker{display:none}' +
    '.mk-info summary:after{content:"+";font-size:20px;font-weight:400;transition:transform .2s}' +
    '.mk-info details[open] summary:after{transform:rotate(45deg)}' +
    '.mk-info summary:focus-visible{outline:2px solid #111;outline-offset:2px}' +
    '.mk-info .mk-b{padding:0 0 14px;font-size:14.5px;line-height:1.6;color:#44403c}' +
    '.mk-info .mk-b a{text-decoration:underline;font-weight:600;color:#111}' +
    /* güven kartları ve SSS başlığı */
    '.mk-trust{width:100%;border-collapse:collapse}' +
    '.mk-trust td{padding:20px!important;vertical-align:top;text-align:left!important}' +
    '.mk-trust .mk-tt{font-size:18px!important;font-weight:700;line-height:1.3;margin:0 0 8px!important;text-align:left!important}' +
    '.mk-trust td,.mk-trust td *:not(.mk-tt){font-size:14.5px!important;line-height:1.6!important;text-align:left!important}' +
    '.mk-trust td p:empty,.mk-trust td br{display:none}.mk-trust td p{margin:0!important}' +
    '@media(max-width:767px){.mk-trust tr{display:flex;flex-direction:column}.mk-trust td{width:100%!important;border-left:0!important}}' +
    '.mk-faq-h{font-size:22px!important;font-weight:700!important;letter-spacing:-.01em!important}' +
    /* mobil: 44px dokunma alanı, iOS yakınlaştırmasını önleyen 16px form yazısı */
    '@media(max-width:767px){' +
      '.footer-links a{display:inline-flex;align-items:center;min-height:44px;font-size:14px!important}.footer-links li{margin:0!important}' +
      '.social-links a,li.account-icon a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px}' +
      'input,select,textarea{font-size:16px!important}.quantity-input{min-height:44px}' +
      '.cookie-close{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;font-weight:600}' +
      '.mk-sb{position:fixed;left:0;right:0;bottom:0;z-index:9998;display:flex;align-items:center;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #e7e5e0;box-shadow:0 -6px 20px rgba(0,0,0,.08);transform:translateY(110%);transition:transform .2s ease-out}' +
      'body.mk-sbv .mk-sb{transform:none}' +
      '.mk-sb .mk-sp{font-weight:700;font-size:17px;white-space:nowrap}' +
      '.mk-sb button{flex:1;min-height:48px;background:#111;color:#fff;font-weight:700;letter-spacing:.02em;border-radius:6px}' +
      '.mk-sb button:disabled{opacity:.45}' +
      'body.mk-sbv #mk-wa{bottom:84px!important}body.mk-sbv .cookie-bar{bottom:80px!important}body.mk-sbv footer{padding-bottom:72px}' +
      'body.mk-sbv.mk-ck #mk-wa{bottom:calc(var(--mk-ck,0px) + 80px)!important}' +
    '}' +
    '@media(min-width:768px){.mk-sb{display:none}}' +
    '@media(prefers-reduced-motion:reduce){.mk-sb{transition:none}}';

  function css() {
    if (document.getElementById('mk-urun-css')) return;
    var s = document.createElement('style'); s.id = 'mk-urun-css'; s.textContent = CSS; document.head.appendChild(s);
  }

  // h1 -> başka etiket (sayfada tek H1 kalsın), içerik ve sınıflar korunur
  function retag(el, tag, cls) {
    var n = document.createElement(tag);
    n.innerHTML = el.innerHTML; n.className = el.className + ' ' + cls;
    el.replaceWith(n); return n;
  }

  function info(box) {
    if (box.querySelector('.mk-info')) return;
    var anchor = box.querySelector('.product-detail-page-easy-refund');
    if (!anchor) return;
    var a = function (t) { return '<a href="' + WA + '" target="_blank" rel="noopener">' + t + '</a>'; };
    var items = [
      ['Uyumluluk', 'Bu set, ürün adında yazan model ve yıllar için ölçülerine göre kesilir. Kenarlarda yaklaşık 1 cm boşluk kalabilir. Emin değilsen motorunun fotoğrafını ' + a('WhatsApp\'tan gönder') + ', kontrol edelim.'],
      ['Set içeriği', 'Motosikletinin ölçülerine göre kesilmiş hazır sticker parçaları. Setin kapsadığı parçalar ürün görsellerinde gösterilir; emin olmak için ' + a('WhatsApp\'tan sor') + '.'],
      ['Teslimat ve kargo', 'Türkiye\'nin her yerine 3–14 günde kargo. ' + KARGO_ESIK + ' TL ve üzeri siparişlerde kargo ücretsiz.'],
      ['Ankara\'da uygulama', 'Ankara\'daysan seti Fly Garage atölyesinde uygulatabilirsin. ' + a('WhatsApp\'tan randevu al') + '.']
    ];
    var d = document.createElement('div'); d.className = 'mk-info';
    d.innerHTML = items.map(function (x, i) {
      return '<details' + (i === 0 ? ' open' : '') + '><summary>' + x[0] + '</summary><div class="mk-b">' + x[1] + '</div></details>';
    }).join('');
    anchor.insertAdjacentElement('afterend', d);
  }

  function label(sel, txt) {
    [].forEach.call(document.querySelectorAll(sel), function (e) { if (!e.getAttribute('aria-label')) e.setAttribute('aria-label', txt); });
  }

  // mobil sabit satın alma çubuğu: asıl "Sepete Ekle" ekrandan çıkınca görünür, tıklamayı asıl düğmeye iletir
  var io, watched;
  function sticky(box) {
    var btn = box.querySelector('button.add-to-cart');
    if (!btn || !('IntersectionObserver' in window)) return;
    var bar = document.querySelector('.mk-sb');
    if (!bar) {
      bar = document.createElement('div'); bar.className = 'mk-sb';
      bar.innerHTML = '<span class="mk-sp"></span><button type="button">SEPETE EKLE</button>';
      bar.querySelector('button').addEventListener('click', function () {
        var b = document.querySelector('.product-detail-page-detail-box button.add-to-cart'); if (b) b.click();
      });
      document.body.appendChild(bar);
    }
    var p = box.querySelector('.discount-price-main span:last-child') || box.querySelector('.discount-price-main') || box.querySelector('.sell-price');
    var pt = p ? p.textContent.trim() : '', ps = bar.querySelector('.mk-sp'); if (ps.textContent !== pt) ps.textContent = pt;
    bar.querySelector('button').disabled = btn.disabled;
    if (watched === btn) return;
    if (io) io.disconnect();
    watched = btn;
    io = new IntersectionObserver(function (en) {
      // çubuk yalnızca düğme ekranın üstünde kaldığında (aşağı kaydırılınca) görünür
      document.body.classList.toggle('mk-sbv', !en[0].isIntersecting && en[0].boundingClientRect.top < 0);
    });
    io.observe(btn);
  }

  function fix() {
    if (!document.querySelector('.product-detail-page-detail-box')) document.body.classList.remove('mk-sbv');
    var box = document.querySelector('.product-detail-page-detail-box');
    if (box) {
      // bilgi kutusu React sayfayı devraldıktan sonra eklenir; erken eklenirse React onu kendi sekmesi sanıyor
      if (document.readyState === 'complete') info(box);
      sticky(box);
    }
    label('.logo a[href="/"]', 'Fly Garage ana sayfa');
    label('a[href^="https://wa.me/?text="]', "WhatsApp'ta paylaş");
    label('a[href*="facebook.com/sharer"]', "Facebook'ta paylaş");
    label('.quantity-input', 'Adet');
    [].forEach.call(document.querySelectorAll('table h1'), function (h) {
      var t = h.closest('table'); if (t) t.classList.add('mk-trust');
      retag(h, 'p', 'mk-tt');
    });
    [].forEach.call(document.querySelectorAll('.faq-container h1'), function (h) { retag(h, 'h2', 'mk-faq-h'); });
    var ck = document.querySelector('.cookie-bar');
    var vis = !!(ck && ck.getClientRects().length && getComputedStyle(ck).visibility !== "hidden"); // fixed öğede offsetParent hep null
    document.body.classList.toggle('mk-ck', vis);
    if (vis) document.body.style.setProperty('--mk-ck', ck.offsetHeight + 12 + 'px');
  }

  function run() { css(); fix(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  addEventListener('load', fix);
  // Next.js sayfa geçişleri ve çerez bandı kapanışı için
  var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(fix, 150); })
    .observe(document.documentElement, { childList: true, subtree: true });
})();
