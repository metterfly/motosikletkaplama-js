
/* motosikletkaplama.com – Kaplamanı kişiselleştir. Sayfada #mk-kisisel varsa çalışır. Ürün listesi sayfadaki data-katalog alanından gelir (katalog.py üretir); kod ağ isteği yapmaz. */
(function () {
  var WA = "908503073221", CDN = "https://cdn.myikas.com/images/77b4b5f5-a8b7-4bc6-83af-df1145f5110f/";
  var PALET = [["Siyah", "#111111"], ["Beyaz", "#f5f5f5"], ["Gri", "#8a8d91"], ["Kırmızı", "#d8121b"], ["Turuncu", "#ff6a00"], ["Sarı", "#ffd400"],
    ["Yeşil", "#1faa3c"], ["Turkuaz", "#00b8c4"], ["Mavi", "#1450d2"], ["Mor", "#7a1fd0"], ["Pembe", "#ff3d9a"]];

  /* ---- renk işleme ---- */
  function hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2, h = 0;
    if (d) { h = mx === r ? (g - b) / d : mx === g ? 2 + (b - r) / d : 4 + (r - g) / d; h = (h * 60 + 360) % 360; }
    return [h, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l];
  }
  function rgb(h, s, l) {
    var a = s * Math.min(l, 1 - l);
    function f(n) { var k = (n + h / 30) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }
    return [f(0), f(8), f(4)];
  }
  function hexRgb(x) { var n = parseInt(x.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function fark(a, b) { return (a - b + 540) % 360 - 180; }
  function kroma(d, i) { return Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]); }
  function renkAdi(h) {
    return [[15, "Kırmızı"], [45, "Turuncu"], [70, "Sarı"], [165, "Yeşil"], [200, "Turkuaz"], [255, "Mavi"], [290, "Mor"], [345, "Pembe"], [361, "Kırmızı"]]
      .filter(function (x) { return h < x[0]; })[0][1];
  }
  /* Tasarımdaki en fazla 4 baskın rengi bulur: [{h, l, hex}] */
  function gruplar(d) {
    var bin = new Array(36).fill(0), top = 0, i, j;
    for (i = 0; i < d.length; i += 4) if (kroma(d, i) > 60) { bin[Math.floor(hsl(d[i], d[i + 1], d[i + 2])[0] / 10)]++; top++; }
    var out = [], esik = Math.max(top * 0.05, d.length / 4 * 0.001);
    while (out.length < 4) {
      var p = bin.indexOf(Math.max.apply(null, bin)), n = 0;
      for (j = -2; j <= 2; j++) { n += bin[(p + j + 36) % 36]; bin[(p + j + 36) % 36] = 0; }
      if (!n || n < esik) break;
      out.push({ h: p * 10 + 5 });
    }
    var t = out.map(function () { return [0, 0, 0, 0]; });
    for (i = 0; i < d.length; i += 4) if (kroma(d, i) > 60) {
      j = hangi(hsl(d[i], d[i + 1], d[i + 2])[0], out);
      if (j >= 0) { t[j][0] += d[i]; t[j][1] += d[i + 1]; t[j][2] += d[i + 2]; t[j][3]++; }
    }
    out.forEach(function (g, k) {
      var c = t[k].slice(0, 3).map(function (x) { return Math.round(x / t[k][3]); });
      g.l = hsl(c[0], c[1], c[2])[2];
      g.hex = "#" + c.map(function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
    });
    out.sort(function (a, b) { return a.h - b.h; });
    out.forEach(function (g, k) {
      var ayni = out.filter(function (x) { return renkAdi(x.h) === renkAdi(g.h); });
      g.ad = renkAdi(g.h) + (ayni.length > 1 ? " " + (ayni.indexOf(g) + 1) : "");
    });
    return out;
  }
  function hangi(h, gs) {
    var iyi = -1, m = 40;
    gs.forEach(function (g, k) { var f = Math.abs(fark(h, g.h)); if (f < m) { m = f; iyi = k; } });
    return iyi;
  }
  /* hedef[k] = "#rrggbb" veya boş. Gölge ve parlama korunur; siyah/beyaz/gri zemine dokunulmaz. */
  function boya(d, gs, hedef) {
    var H = hedef.map(function (x) { return x ? hsl.apply(null, hexRgb(x)) : null; });
    for (var i = 0; i < d.length; i += 4) {
      var k = kroma(d, i); if (k < 18) continue;
      var p = hsl(d[i], d[i + 1], d[i + 2]), j = hangi(p[0], gs); if (j < 0 || !H[j]) continue;
      var g = gs[j], t = H[j], a = Math.min(1, (k - 18) / 24);
      var l = p[2] <= g.l ? p[2] * t[2] / g.l : 1 - (1 - p[2]) * (1 - t[2]) / (1 - g.l);
      var c = rgb(t[0], t[1], l);
      for (var n = 0; n < 3; n++) d[i + n] += (c[n] - d[i + n]) * a;
    }
  }
  if (window.__mkKisisel) return; window.__mkKisisel = true;

  /* ---- sitedeki girişler: ana sayfa vitrini + ürün sayfası düğmesi ---- */
  var SAYFA = "/pages/kisisellestir";
  var VITRIN = { slug: "yamaha-yzf-r1-2015-2019-sticker-set-kaplama-cobalt-fracture", img: "bbef5c51-7bb4-4c6c-8f79-7721cb6357e3" };
  function adres(slug, img, renk, yazi) {
    var g = new URLSearchParams({ u: slug }); if (img) g.set("i", img);
    if ((renk || []).some(Boolean)) g.set("r", Array.from(renk, function (x) { return x ? x.slice(1) : ""; }).join("_"));
    if ((yazi || []).some(function (t) { return t.s; })) yazi.forEach(function (t) { g.append("y", [t.x, t.y, t.z, t.c.slice(1), t.s].join("_")); });
    return SAYFA + "#" + g;
  }
  function vitrin(hero) {
    var el = document.createElement("section"); el.className = "mk2-sec"; el.id = "mk-vitrin"; el.setAttribute("aria-labelledby", "mk-vitrin-h");
    el.innerHTML = "<style>#mk-vitrin{padding-top:0}.vz{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);background:#141414;border-radius:6px;overflow:hidden}.vz canvas{display:block;width:100%;height:100%;object-fit:cover;min-height:240px;background:#e9ebed}.vz-m{padding:clamp(24px,4vw,56px);align-self:center}#mk-vitrin h2{color:#fff;margin:0 0 12px}#mk-vitrin p{color:#cfcac2;margin:0 0 20px}.vz-r{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:24px}.vz-r button{width:44px;height:44px;padding:0;border-radius:50%;border:2px solid #555;cursor:pointer}.vz-r button[aria-pressed=true]{box-shadow:0 0 0 2px #141414,0 0 0 5px #fff}@media(max-width:800px){#mk-vitrin{padding-bottom:8px}.vz{grid-template-columns:1fr}.vz-r{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;justify-items:center}}</style>" +
      '<div class="vz"><canvas width="985" height="563" role="img" aria-label="Renkleri değiştirilebilen kaplama örneği"></canvas><div class="vz-m"><h2 id="mk-vitrin-h">Rengini sen seç</h2><p>Beğendiğin tasarımın renklerini değiştir, adını ve yarış numaranı ekle. Dene:</p><div class="vz-r"></div><a class="mk2-btn">Kaplamanı kişiselleştir</a></div></div>';
    hero.after(el);
    var cv = el.querySelector("canvas"), cx = cv.getContext("2d"), a = el.querySelector("a"), kutu = el.querySelector(".vz-r"), im = new Image();
    a.href = adres(VITRIN.slug, VITRIN.img); im.crossOrigin = "anonymous"; kutu.style.minHeight = "44px";
    // motoru boyamak telefonda ~1 sn sürüyor; kutu ekrana yaklaşınca başla
    new Promise(function (ok) { if (!window.IntersectionObserver) return ok(); new IntersectionObserver(function (e, o) { if (e[0].isIntersecting) { o.disconnect(); ok(); } }, { rootMargin: "60px" }).observe(el); }).then(function () {
      im.src = CDN + VITRIN.img + "/image_1296.webp"; return im.decode();
    }).then(function () {
      var w = im.naturalWidth, h = im.naturalHeight; cv.width = w * .76 | 0; cv.height = h * .435 | 0; cx.drawImage(im, -(w * .12 | 0), -(h * .285 | 0));
      var ham = cx.getImageData(0, 0, cv.width, cv.height), gs = gruplar(ham.data);
      ["#1450d2", "#d8121b", "#ffd400", "#1faa3c", "#ff6a00", "#7a1fd0"].forEach(function (x, i) {
        var b = document.createElement("button"); b.type = "button"; b.style.background = x; b.setAttribute("aria-pressed", !i);
        b.setAttribute("aria-label", PALET.filter(function (p) { return p[1] === x; })[0][0]);
        b.onclick = function () {
          var renk = i ? gs.map(function () { return x; }) : [], k = new ImageData(new Uint8ClampedArray(ham.data), ham.width);
          boya(k.data, gs, gs.map(function (_, n) { return renk[n]; })); cx.putImageData(k, 0, 0); a.href = adres(VITRIN.slug, VITRIN.img, renk);
          kutu.querySelectorAll("button").forEach(function (y) { y.setAttribute("aria-pressed", y === b); });
        };
        kutu.append(b);
      });
    }).catch(function (e) { console.error(e); el.remove(); });
  }
  function urunDugmesi(wa) {
    var b = document.createElement("button"); b.type = "button"; b.id = "mk-kisisel-btn"; b.textContent = "BU TASARIMI KİŞİSELLEŞTİR";
    b.style.cssText = "width:100%;height:56px;margin-bottom:8px;border:0;border-radius:1px;background:#f2c200;color:#141414;font:inherit;font-weight:900;cursor:pointer";
    b.onclick = function () {
      // seçili renk varyantı, ekrandaki büyük ürün görselinden anlaşılır
      var im = Array.prototype.filter.call(document.images, function (x) { return x.width > 250 && x.src.indexOf(CDN) === 0; })[0];
      location.href = adres(location.pathname.slice(1), im && im.src.slice(CDN.length).split("/")[0]);
    };
    wa.before(b);
  }

  var CSS = "#mk-kisisel{--ink:#141414;--line:#d9d5ce;--muted:#5c5852;--acc:#f2c200;color:var(--ink);max-width:1200px;margin:0 auto;padding:24px 16px 48px;font-size:16px;line-height:1.5;text-align:left}" +
    "#mk-kisisel *{box-sizing:border-box}#mk-kisisel h1{font-size:clamp(26px,4vw,40px);line-height:1.1;font-weight:700;letter-spacing:-.02em;margin:0 0 8px}#mk-kisisel h2{font-size:17px;font-weight:600;margin:0 0 10px}#mk-kisisel p{margin:0 0 14px;color:var(--muted)}" +
    ".kz-secim{border:1px solid var(--line);border-radius:8px;margin-bottom:14px;background:#fff}.kz-secim summary{min-height:48px;padding:12px 14px;font-weight:600;cursor:pointer}.kz-ic{padding:0 14px 14px}.kz-sec{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:560px}.kz-f{display:block;font-size:13px;font-weight:600;min-width:0}#mk-kisisel select,.kz-f input[type=text]{display:block;width:100%;height:48px;margin-top:6px;padding:0 12px;font:inherit;font-size:16px;font-weight:400;color:var(--ink);background:#fff;border:1px solid var(--line);border-radius:8px}" +
    ".kz-liste{display:flex;gap:10px;overflow-x:auto;padding:4px 4px 10px;margin-top:16px;scroll-snap-type:x proximity}.kz-liste:empty{display:none}.kz-liste button{flex:0 0 140px;padding:0;background:#fff;border:1px solid var(--line);border-radius:8px;cursor:pointer;font:inherit;font-size:13px;line-height:1.3;color:var(--ink);text-align:left;overflow:hidden;scroll-snap-align:start}.kz-liste button[aria-pressed=true]{outline:3px solid var(--acc)}.kz-kare{aspect-ratio:4/3;overflow:hidden;background:#eceef0}.kz-kare img{display:block;width:150%;max-width:none;margin:-32% 0 0 -25%}.kz-ad{display:block;padding:8px}" +
    ".kz-ed{display:grid;gap:18px;grid-template-columns:minmax(0,1fr);scroll-margin-top:80px}.kz-ed[hidden]{display:none}.kz-tuval{position:sticky;top:60px;z-index:2;align-self:start;margin:0 -16px;background:#fff;border-bottom:1px solid var(--line);overflow:hidden}.kz-tuval canvas{display:block;width:100%;height:auto;touch-action:pan-y;cursor:pointer}.kz-tuval canvas.yazi{touch-action:none}" +
    ".kz-panel{display:grid;gap:22px;align-content:start;min-width:0}.kz-arac{display:flex;gap:8px;overflow-x:auto}.kz-d{flex:0 0 auto;min-height:44px;padding:0 14px;border:1px solid var(--line);border-radius:22px;background:#fff;font:inherit;font-size:14px;font-weight:600;color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:8px}.kz-d[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}.kz-d i{width:20px;height:20px;border-radius:50%;border:1px solid rgba(0,0,0,.2)}" +
    ".kz-tab{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}.kz-pal{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;max-width:420px;justify-items:center}.kz-s{width:44px;height:44px;padding:0;border-radius:50%;border:1px solid rgba(0,0,0,.25);cursor:pointer}.kz-s[aria-pressed=true]{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--ink)}input.kz-s{appearance:none;-webkit-appearance:none;background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)}input.kz-s::-webkit-color-swatch-wrapper,input.kz-s::-webkit-color-swatch{opacity:0}" +
    ".kz-yazi{display:grid;grid-template-columns:minmax(0,1fr) 96px 48px;gap:10px;align-items:end;margin-bottom:10px}.kz-yazi input[type=range]{width:100%;height:48px;margin:6px 0 0;accent-color:var(--ink)}.kz-yazi input[type=color]{width:48px;height:48px;padding:2px;border:1px solid var(--line);border-radius:8px;background:#fff}" +
    ".kz-son{position:fixed;left:0;right:0;bottom:0;z-index:30;display:flex;align-items:center;gap:14px;padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line)}#mk-kisisel .kz-fiyat{margin:0;font-size:19px;font-weight:700;color:var(--ink);white-space:nowrap}.kz-wa{flex:1;display:flex;align-items:center;justify-content:center;min-height:52px;padding:0 12px;border-radius:8px;background:var(--acc);color:#141414!important;font-weight:700;text-decoration:none!important;text-align:center;line-height:1.2}#mk-kisisel small{display:block;font-size:13px;color:var(--muted)}#mk-kisisel :focus-visible{outline:3px solid #1450d2;outline-offset:2px}" +
    "body:has(.kz-ed:not([hidden])){padding-bottom:84px}body:has(.kz-ed:not([hidden])) #mk-wa{display:none}" +
    "@media(min-width:900px){.kz-ed{grid-template-columns:minmax(0,1.5fr) minmax(320px,1fr);gap:32px}.kz-tuval{top:96px;margin:0;border:1px solid var(--line);border-radius:8px}.kz-son{position:static;padding:16px 0 0}body:has(.kz-ed:not([hidden])){padding-bottom:0}}";

  function kur(kok) {
    var KAT; kok.setAttribute("data-mk", "1");
    try { KAT = JSON.parse(kok.getAttribute("data-katalog")); } catch (e) { console.error(e); }
    kok.innerHTML = "<style>" + CSS + "</style><h1>Kaplamanı kişiselleştir</h1><p>Tasarımını seç, renklerini değiştir, adını ya da yarış numaranı ekle.</p>" +
      '<details class="kz-secim" data-k="secim" open><summary data-k="baslik">Motorunu ve tasarımını seç</summary><div class="kz-ic"><div class="kz-sec"><label class="kz-f">Marka<select data-k="marka"><option value="">Marka seç</option></select></label><label class="kz-f">Model<select data-k="model" disabled><option value="">Model seç</option></select></label></div>' +
      '<div class="kz-liste" data-k="liste"></div></div></details><p data-k="durum" role="status"></p>' +
      '<div class="kz-ed" data-k="ed" hidden><div class="kz-tuval"><canvas tabindex="0" role="img" aria-label="Kaplama önizlemesi"></canvas></div><div class="kz-panel">' +
      '<div class="kz-arac"><button type="button" class="kz-d" data-k="sasirt">Şaşırt beni</button><button type="button" class="kz-d" data-k="sifirla">Sıfırla</button><button type="button" class="kz-d" data-k="kaydet">Görseli kaydet</button></div>' +
      '<div><h2>Renkler</h2><div data-k="renkler"></div></div><div><h2>İsim ve numara</h2><div data-k="yazilar"></div><p style="font-size:14px;margin:0">Yazıyı motorun üstünde sürükleyerek yerleştir.</p></div>' +
      '<div class="kz-son"><p class="kz-fiyat" data-k="fiyat"></p><a class="kz-wa" data-k="wa" target="_blank" rel="noopener">WhatsApp\'tan sipariş ver</a></div>' +
      '<small>Gösterilen set fiyatıdır; kesin fiyat ve kişiselleştirme ücreti WhatsApp\'ta onaylanır. Önizleme temsilidir: jant, şasi ve motor parçalarının rengi değişmez. Baskıdan önce son tasarım sana gönderilir.</small></div></div>';
    function q(k) { return kok.querySelector('[data-k="' + k + '"]'); }
    var cv = kok.querySelector("canvas"), cx = cv.getContext("2d", { willReadFrequently: true });
    var S, ham, gs = [], boyali, tik = 0, aktif = 0, secili = 0, gecikme;
    function yeniYazi() { return [{ s: "", x: .5, y: .5, z: 6, c: "#ffffff" }, { s: "", x: .5, y: .65, z: 10, c: "#ffffff" }]; }
    function durum(x) { q("durum").textContent = x; }
    function hata(e) { console.error(e); durum("Şu an yüklenemedi. Sayfayı yenile ya da WhatsApp'tan yaz: 0850 307 3221"); }

    /* seçim */
    function urun(x, img) { return { slug: x[0], ad: x[1], fiyat: x[2], img: img }; }
    function sec(el, ilk, arr) {
      el.innerHTML = ""; el.add(new Option(ilk, ""));
      arr.sort(function (a, b) { return a.localeCompare(b, "tr", { numeric: true }); }).forEach(function (c) { el.add(new Option(c, c)); });
    }
    if (!KAT) { hata(new Error("katalog yok")); return; }
    sec(q("marka"), "Marka seç", Object.keys(KAT.m));
    q("marka").onchange = function () { sec(q("model"), "Model seç", this.value ? Object.keys(KAT.m[this.value]) : []); q("model").disabled = !this.value; q("liste").innerHTML = ""; durum(""); };
    q("model").onchange = function () {
      q("liste").innerHTML = ""; durum(""); if (!this.value) return;
      var us = []; KAT.m[q("marka").value][this.value].forEach(function (n) { KAT.u[n][3].forEach(function (img) { us.push(urun(KAT.u[n], img)); }); });
      durum(us.length + " tasarım bulundu, birini seç.");
      us.forEach(function (u) {
        var b = document.createElement("button"), kare = document.createElement("div"), im = new Image(), sp = document.createElement("span");
        b.type = "button"; b.setAttribute("aria-pressed", "false"); im.loading = "lazy"; im.alt = ""; im.src = CDN + u.img + "/image_360.webp";
        kare.className = "kz-kare"; kare.append(im); sp.className = "kz-ad"; sp.textContent = u.ad.split(" - ").pop(); b.append(kare, sp);
        b.onclick = function () {
          q("liste").querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
          ac(u, [], yeniYazi());
        };
        q("liste").append(b);
      });
    };

    /* düzenleyici */
    function ac(u, renk, yazi) {
      var no = ++tik, im = new Image(); im.crossOrigin = "anonymous"; im.src = CDN + u.img + "/image_1296.webp"; durum("Tasarım yükleniyor…");
      return Promise.all([im.decode(), document.fonts.load("italic 900 40px Inter")]).then(function () {
        if (no !== tik) return;
        S = { u: u, renk: renk, yazi: yazi }; aktif = secili = 0;
        cv.width = im.naturalWidth; cv.height = im.naturalHeight; cx.drawImage(im, 0, 0);
        // Stüdyo şablonu (üstte sarı şerit): yalnızca motorun olduğu alanı göster
        var w = cv.width, h = cv.height, s = cx.getImageData(w * .25 | 0, h * .008 | 0, 1, 1).data;
        if (s[0] > 200 && s[1] > 170 && s[2] < 140) {
          var kx = w * .12 | 0, ky = h * .285 | 0; cv.width = w * .76 | 0; cv.height = h * .435 | 0; cx.drawImage(im, -kx, -ky);
        }
        ham = cx.getImageData(0, 0, cv.width, cv.height); gs = gruplar(ham.data);
        durum(""); q("baslik").textContent = u.ad + " · değiştir"; q("secim").open = false; q("ed").hidden = false;
        yaziPaneli(); boyaCiz();
        q("fiyat").textContent = u.fiyat ? u.fiyat.toLocaleString("tr-TR") + " TL" : "";
        q("ed").scrollIntoView({ block: "start" });
      }).catch(hata);
    }
    function boyaCiz() { boyali = new ImageData(new Uint8ClampedArray(ham.data), ham.width); boya(boyali.data, gs, gs.map(function (_, k) { return S.renk[k]; })); renkPaneli(); ciz(); }
    function ciz() {
      cx.putImageData(boyali, 0, 0); cx.lineJoin = "round"; cx.textBaseline = "middle";
      cx.font = "600 " + cv.width / 55 + "px Inter,Arial,sans-serif"; cx.textAlign = "right"; cx.fillStyle = "rgba(20,20,20,.45)"; cx.fillText("motosikletkaplama.com", cv.width * .985, cv.height * .965);
      cx.textAlign = "center";
      S.yazi.forEach(function (t) {
        if (!t.s) return;
        cx.font = "italic 900 " + cv.width * t.z / 100 + "px Inter,Arial,sans-serif";
        cx.lineWidth = cv.width * t.z / 700; cx.strokeStyle = hsl.apply(null, hexRgb(t.c))[2] > .5 ? "#111" : "#fff"; cx.strokeText(t.s, t.x * cv.width, t.y * cv.height);
        cx.fillStyle = t.c; cx.fillText(t.s, t.x * cv.width, t.y * cv.height);
      });
      cv.classList.toggle("yazi", S.yazi.some(function (t) { return t.s; }));
      // Safari 30 saniyede 100'den fazla replaceState çağrısında hata verir
      clearTimeout(gecikme); gecikme = setTimeout(baglanti, 300);
    }
    function baglanti() {
      var hash = adres(S.u.slug, S.u.img, S.renk, S.yazi).split("#")[1];
      history.replaceState(history.state, "", "#" + hash);
      var m = ["Merhaba, bu kaplamayı kişiselleştirdim:", S.u.ad, location.origin + "/" + S.u.slug];
      gs.forEach(function (g, k) { if (S.renk[k]) m.push("Renk: " + g.ad + " → " + ((PALET.filter(function (p) { return p[1] === S.renk[k]; })[0] || [])[0] || S.renk[k])); });
      if (S.yazi[0].s) m.push("İsim: " + S.yazi[0].s); if (S.yazi[1].s) m.push("Numara: " + S.yazi[1].s);
      m.push("Tasarımım: " + location.origin + location.pathname + "#" + hash);
      q("wa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(m.join("\n"));
    }
    q("wa").addEventListener("click", function () { clearTimeout(gecikme); baglanti(); });
    q("sifirla").onclick = function () { S.renk = []; boyaCiz(); };
    q("sasirt").onclick = function () {
      var r = PALET.slice().sort(function () { return Math.random() - .5; }); S.renk = gs.map(function (_, k) { return r[k][1]; }); boyaCiz();
    };
    q("kaydet").onclick = function () {
      cv.toBlob(function (bl) {
        var f = new File([bl], "kaplamam.jpg", { type: "image/jpeg" });
        if (matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(function () {}); // vazgeçme
        else { var a = document.createElement("a"); a.href = URL.createObjectURL(bl); a.download = f.name; a.click(); }
      }, "image/jpeg", .92);
    };

    function renkPaneli() {
      var kutu = q("renkler"), odak = kutu.contains(document.activeElement) && document.activeElement.getAttribute("aria-label"), tab = document.createElement("div"), pal = document.createElement("div");
      q("sasirt").disabled = !gs.length;
      if (!gs.length) { kutu.innerHTML = "<p>Bu tasarım siyah-beyaz; değiştirilecek renk yok.</p>"; return; }
      kutu.innerHTML = '<p style="font-size:14px">Değiştireceğin rengi seç ya da motorun üstünde ona dokun.</p>'; tab.className = "kz-tab"; pal.className = "kz-pal";
      gs.forEach(function (g, k) {
        var b = document.createElement("button"); b.type = "button"; b.className = "kz-d"; b.setAttribute("aria-pressed", k === secili); b.setAttribute("aria-label", g.ad + " rengini değiştir");
        b.innerHTML = "<i style='background:" + g.hex + "'></i>" + (S.renk[k] ? "→ <i style='background:" + S.renk[k] + "'></i>" : g.ad);
        b.onclick = function () { secili = k; renkPaneli(); }; tab.append(b);
      });
      function koy(x) { S.renk[secili] = x; boyaCiz(); }
      PALET.forEach(function (p) {
        var b = document.createElement("button"); b.type = "button"; b.className = "kz-s"; b.title = p[0]; b.setAttribute("aria-label", p[0]);
        b.setAttribute("aria-pressed", S.renk[secili] === p[1]); b.style.background = p[1]; b.onclick = function () { koy(p[1]); }; pal.append(b);
      });
      var c = document.createElement("input"); c.type = "color"; c.className = "kz-s"; c.title = "Başka renk"; c.setAttribute("aria-label", "Başka renk"); c.value = S.renk[secili] || gs[secili].hex; c.onchange = function () { koy(c.value); };
      pal.append(c); kutu.append(tab, pal);
      // panel yeniden çizilince klavye odağı kaybolmasın
      if (odak) kutu.querySelectorAll("[aria-label]").forEach(function (x) { if (x.getAttribute("aria-label") === odak) x.focus({ preventScroll: true }); });
    }
    function yaziPaneli() {
      var kutu = q("yazilar"); kutu.innerHTML = "";
      S.yazi.forEach(function (t, k) {
        var d = document.createElement("div"); d.className = "kz-yazi";
        d.innerHTML = '<label class="kz-f">' + (k ? "Yarış numarası" : "İsim") + '<input type="text" autocomplete="off" maxlength="' + (k ? 3 : 20) + '"' + (k ? ' inputmode="numeric"' : "") + '></label><label class="kz-f">Boyut<input type="range" min="2" max="20" step="0.5"></label><input type="color" aria-label="Yazı rengi">';
        var a = d.querySelectorAll("input"); a[0].value = t.s; a[1].value = t.z; a[2].value = t.c;
        a[0].oninput = function () { t.s = k ? a[0].value.replace(/\D/g, "") : a[0].value; a[0].value = t.s; aktif = k; ciz(); };
        a[1].oninput = function () { t.z = +a[1].value; ciz(); }; a[2].oninput = function () { t.c = a[2].value; ciz(); };
        kutu.append(d);
      });
    }
    function tasi(x, y) { var t = S.yazi[aktif]; t.x = +Math.min(1, Math.max(0, x)).toFixed(3); t.y = +Math.min(1, Math.max(0, y)).toFixed(3); ciz(); }
    var off = null;
    cv.onpointerdown = function (e) {
      off = null;
      S.yazi.forEach(function (t, k) {
        // yazının kapladığı kutu + parmak payı
        cx.font = "italic 900 " + cv.width * t.z / 100 + "px Inter,Arial,sans-serif";
        var ox = cv.width / cv.clientWidth, dx = Math.abs(t.x * cv.width - e.offsetX * ox), dy = Math.abs(t.y * cv.height - e.offsetY * ox);
        if (t.s && dx < cx.measureText(t.s).width / 2 + 20 * ox && dy < cv.width * t.z / 200 + 20 * ox) { aktif = k; off = [t.x - e.offsetX / cv.clientWidth, t.y - e.offsetY / cv.clientHeight]; cv.setPointerCapture(e.pointerId); }
      });
    };
    cv.onpointermove = function (e) { if (off) tasi(e.offsetX / cv.clientWidth + off[0], e.offsetY / cv.clientHeight + off[1]); };
    cv.onclick = function (e) {
      if (off) { off = null; return; }
      var o = cv.width / cv.clientWidth, i = ((e.offsetY * o | 0) * ham.width + (e.offsetX * o | 0)) * 4, d = ham.data;
      if (kroma(d, i) > 30) { var j = hangi(hsl(d[i], d[i + 1], d[i + 2])[0], gs); if (j >= 0) { secili = j; renkPaneli(); } }
    };
    cv.onkeydown = function (e) {
      var y = { ArrowLeft: [-.01, 0], ArrowRight: [.01, 0], ArrowUp: [0, -.01], ArrowDown: [0, .01] }[e.key];
      if (y && S.yazi[aktif].s) { e.preventDefault(); tasi(S.yazi[aktif].x + y[0], S.yazi[aktif].y + y[1]); }
    };

    /* paylaşılan bağlantıdan aç; bağlantı dışarıdan gelir, her alan denetlenir */
    var g = new URLSearchParams(location.hash.slice(1));
    if (g.get("u")) {
      var yz = yeniYazi(), RX = /^[0-9a-f]{6}$/i;
      yz.forEach(function (t, i) {
        var a = g.getAll("y")[i]; if (!a) return; a = a.split("_");
        if (RX.test(a[3])) t.c = "#" + a[3];
        [["x", 0, 0, 1], ["y", 1, 0, 1], ["z", 2, 2, 20]].forEach(function (f) { var n = +a[f[1]]; if (n >= f[2] && n <= f[3]) t[f[0]] = n; });
        t.s = a.slice(4).join("_").slice(0, i ? 3 : 20);
      });
      var rk = (g.get("r") || "").split("_").map(function (x) { return RX.test(x) ? "#" + x : null; });
      var x = KAT.u.filter(function (x) { return x[0] === g.get("u"); })[0];
      if (x) ac(urun(x, x[3].indexOf(g.get("i")) >= 0 ? g.get("i") : x[3][0]), rk, yz); else durum("Bu tasarım listede yok, yukarıdan başka bir tasarım seçebilirsin.");
    }
  }
  function tara() {
    var r = document.querySelector("#mk-kisisel:not([data-mk])"); if (r) kur(r);
    var hero = document.querySelector(".mk2-hero:not([data-vz])"); if (hero) { hero.setAttribute("data-vz", "1"); vitrin(hero); }
    // React sayfayı devralmadan eklenirse silinebilir; yüklenmesi beklenir
    var wa = document.readyState === "complete" && document.querySelector(".buy-now-button.wp-button");
    if (wa && wa.closest("a") && /sticker set/i.test(document.title) && !document.getElementById("mk-kisisel-btn")) urunDugmesi(wa.closest("a"));
  }
  tara(); addEventListener("load", tara);
  // ikas sayfalar arası geçişi yenilemeden yapıyor
  new MutationObserver(tara).observe(document.documentElement, { childList: true, subtree: true });
})();
