
/* motosikletkaplama.com – arama düzeltme, son baktıkların, kargo dahil toplam, ikon etiketleri. Kaynak: arsiv/ux, uret.py ile üretilir. */
(function () {
  if (window.__mkUx) return; window.__mkUx = true;
  var ESIK = 3000, KARGO = 100; // ikas kargo kuralıyla aynı olmalı
  var M = {"mt25":"mt 25","mt07":"mt 07","rtr200":"rtr 200","r250":"r 250","rs200":"rs 200","xt660":"xt660","r25":"r25","r125":"r 125","mt125":"mt 125","mt09":"mt 09","srk125r":"srk 125r","rc125":"rc 125","duke125":"duke 125","cbr650r":"cbr650r","cbr650f":"cbr 650f","cbr600rr":"cbr 600rr","crf1000l":"crf1000l","crf1000":"crf1000","s1000":"s 1000","wr125r":"wr125r","wr125":"wr125","voge250rr":"voge 250rr","pcx125":"pcx 125","cbr125r":"cbr125r","mm93":"mm93","m1000rr":"m1000rr","m1000":"m 1000","ns200":"ns 200","n250":"n 250","xmax":"x max","srk125":"srk 125","duke250":"duke 250","cbr250r":"cbr250r","cbr250":"cbr250","cbr500r":"cbr 500r","cb250r":"cb 250r","cbr125":"cbr125","cbr500":"cbr 500","vr46":"vr 46","crf250":"crf250","vale46":"vale 46","crf250l":"crf250l","msx125":"msx 125","cbr1000rr":"cbr1000rr","cbr1000":"cbr1000","srk250rr":"srk 250rr","maxx200i":"maxx 200i","ninja300":"ninja 300","klx250":"klx 250","z400":"z400","ninja650":"ninja 650","bn251":"bn 251","tnt25":"tnt 25","race125":"race 125","nr200":"nr200","rt250":"rt250","mt10":"mt 10","wr250r":"wr250r","wr250":"wr250","xmax300":"xmax 300","r600":"r600","z1000":"z1000","z900":"z900","z800":"z800","z750":"z750","z650":"z650","z300":"z300","cbr650":"cbr 650","cb650r":"cb650r","cb650":"cb 650","r1300":"r 1300","ninja400":"ninja 400","ktm1290":"ktm 1290","mt03":"mt 03","nmax":"nmax","cfmoto":"cfmoto","qjmotor":"qj","yamaha":"yamaha","ktm":"ktm"};
  var V = "kaplama sticker set yamaha cfmoto 250 honda bajaj 200 mt yzf pulsar sr rs r25 07 nk 125 nmax rks venom cbr250r crimson 25 monster rr 450 kirmizi violet srk 125r design shark 400 ktm shadow cbr ns hyper siyah cracked mondial race naked kawasaki black sari treme maxx 200i blue r250 390 bmw benelli mor ember r6 duke rush apex dominar wr125r bull strike gri tvs joker 1000 v2 neon sport n250 racing 125s punisher max r1 velocity white stripe cbr125r hornet scarlet fracture pulse lines voltage lightning cobalt shatter kitty red tracer carbon r7 rc beyaz mcqueen shard ninja tricolor surge slash toxic storm midnight lime stealth simsek hello azure aqua 650f africa twin raider yesil drift cbr650r turkuaz claw super blaze rally redbull rossi street 300 pembe apache rtr 700 torque fang mavi tiger heritage suzuki gsx riot qj motor pink fox volt golden edge adventure series road symbiote acid dragon wolf repsol 150 reflektif reflektor blade camo asphalt crf250 46 cbr1000rr kuba katana girl ronin grin slipstream magenta wr petronas movistar samurai panther ride skull crackle grid racer thunder factory chrome edition adv the grenzgaenger bn 251 tnt xmax r600 cipher ducati panigale deadpool graphite paddock redline riptide monochrome 09 fury 650r lacivert pcx turuncu gta magma teal turquoise sky ridge wedge vector orange 500r harley grey purple crf250l vr green urban flow 900 1300 gs 1290 hjc bomb tenere hive indigo royal tangerine emerald vanguard talon shred ink vortex hologram 250rr ferrari lion floral cartoon veins wave bloom streak night amber grit facet forza hrc space mperformance mpower man metal grand prix cyber kinetic mono sector performance splash anime phantom velvet maw havoc tempest shear inferno 600rr yildirim ice fluo pikachu polygon dio san andreas bolt rage razor sapphire crack rockstar halftone sprint ruby fuchsia sweep chevron yellow mayhem solar arctic rift lemon tri desert star onyx replica cbr500r turbo queen tt dakar isle of energy mulisha rtech nr200 rt250 vds style predator wr250r glitch nova core spirit 8s bumblebee z1000 z300 pure cizgili galaxy xt660 charge ridgeline pitlane sunburst orchid noir clown xr transformers r6s color shift voge pata mm93 650 v1 powerpuff girls m1000rr hp4 die effect splatter ghost fissure hex circuit mint tide cyan abyss jolt reaper glacier overdrive gilded gold stream splinter slant steel ocean ladder flame iron static valentino ready lattice web trail peak horizon scratch jaw rider jester cackle sakura squad turkish sportlines texture dog hunter nomad grom msx zebra signature dark 400rr eagle rock wsbk klx china brush batman precision trace rebel tech dash lucid obsidian sonic block linear nostalgia aero fragment prime retro force line z900 z800 z650 cb650r v4 good vibes ucgen hexline jagged abyssal r125 hysteria reef matador arachnid tifosi prince raging crf1000l frontier fire hawaii rose sirin baba reflektorlu matrix itachi spartan ironman besiktas ciglik scream or light medusa gojo mat haki arc silver mamba ashen stormcrack fault honeycomb pertamina gray fork shredder saffron stardust sentinel lone track podium dagger tribal chicane coral checkers bastion vantage pitwall striker cascade serpent grinder snarl fangstorm minion shiv shockwave brainfeast baroque kaleido gunmetal ultraviolet ironclad starburst perforate scorch cerulean checker electric flare radiant sunrise hexfire bands ignition tidal flash halo rungs stencil olympus hunger horn grave shattered marquez stripeline razorwing cb 250r vermilion petrol script summit citrus blackout starfall trackline fallout spatter stormrider blazing scuderia sand sandstone ripple lagoon verdant trigon frost ash ambush slate tuned shoei chalk haha smiling hamlet sketch mosaic sheath catlak chaos rainbow candy bubble blitz barracuda cosmos kanji eclipse jive burst pop wanted nebula vr46 crocodile grazie vale frenzy darth vader matter grunge goat vice city hinson wasp suicide yume stripes adac cup zx3r z400 italy glow hilson leon malboro killer structure impulse axon stroke mg4 dmorel bike colorful alien solo turk raceline s1000 10 spectre global navigator gytr zenith wrx racelines perros blancos carton outlaw troy lee impact typeface friction burn rhythm flux polar aerostreak data code hydro rip zen bushido runner syndicate division spark digital spec prism prestige beast nippon yoshi dream bold le mans plasma gear soul kawa alpine reverse pro fusion flag forest guard hybrid z750 ops wing arrow synth nitro neo dynamic master gravity deep full motorsport power punk legacy premium motul go fast don cyberpunk grafiti agresif tropical gp graphic kit spider barbie 03 800 goku hulk".split(' ');
  var VS = {}; V.forEach(function (v) { VS[v] = 1; });
  var ATLA = { motosiklet: 1, motor: 1, motoru: 1, icin: 1, folyo: 1, cikartma: 1, cikartmasi: 1, grenaj: 1, model: 1, modeli: 1 };

  function sade(s) {
    return s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
  function uzak(a, b) { // harf ekleme/silme/değiştirme ve yan yana yer değiştirme
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) {
      d[i][j] = i ? Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : j;
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    } }
    return d[a.length][b.length];
  }
  function kelime(t) {
    var m = /^([a-z]{2,})(\d{2,4})$/.exec(t); // duke390 -> duke 390
    if (m && !V.some(function (v) { return v.indexOf(t) === 0; })) return kelime(m[1]) + ' ' + m[2];
    if (VS[t] || t.length < 4 || /\d/.test(t) || V.some(function (v) { return v.indexOf(t) === 0; })) return t;
    var en = t.length < 7 ? 1 : 2, iyi = t;
    V.forEach(function (v) { // V sıklığa göre dizili: eşitlikte yaygın olan kazanır
      if (Math.abs(v.length - t.length) > en || v.length < 4 || /\d/.test(v)) return;
      var u = uzak(t, v); if (u < en || (u === en && iyi === t)) { en = u; iyi = v; }
    });
    return iyi;
  }
  function duzelt(q) {
    var t = sade(q).split(/[^a-z0-9]+/).filter(Boolean), o = [], i = 0, n, k;
    var kisa = t.filter(function (x) { return !ATLA[x]; }); if (kisa.length) t = kisa;
    while (i < t.length) {
      for (n = 3; n > 0; n--) { k = t.slice(i, i + n).join(''); if (i + n <= t.length && M.hasOwnProperty(k)) { o.push(M[k]); break; } }
      if (n) i += n; else o.push(kelime(t[i++]));
    }
    return o.join(' ');
  }
  window.__mkDuzelt = duzelt;

  var param = function () { return location.pathname === '/search' ? (new URLSearchParams(location.search).get('s') || '').trim() : ''; };
  var sakla = function (st, k, v) { try { if (v === undefined) return JSON.parse(st.getItem(k)); st.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  function git(yeni, asil) { sakla(sessionStorage, 'mk_ara', { q: asil, y: yeni }); location.replace('/search?s=' + encodeURIComponent(yeni)); }

  function arama() {
    var q = param(); if (!q) return true;
    var a = sakla(sessionStorage, 'mk_ara') || {};
    if (a.y === q) return true; // bizim düzelttiğimiz sorgu
    var y = duzelt(q);
    if (y && y !== sade(q).split(/[^a-z0-9]+/).filter(Boolean).join(' ')) { git(y, q); return false; }
    return true;
  }
  if (!arama()) return;

  var CSS =
    '#mk-kisisel-btn{background:#fff!important;border:1.5px solid #111!important;color:#111!important}' +
    '.mk-kg{font-size:14px;line-height:1.5;color:#44403c;margin:-8px 0 12px}.mk-kg b{color:#166534}' +
    '.mk-st{margin:12px 0 16px;font-size:14px;line-height:1.5}.mk-st div{display:flex;justify-content:space-between;gap:12px}.mk-st .mk-t{font-weight:700;font-size:16px;margin-top:6px}.mk-st p{margin:6px 0 0;color:#44403c}' +
    '.basket-summary.mk-v>span.text-sm,.basket-summary.mk-v>.final-total{display:none!important}' +
    '.mk-ab{margin:12px 16px;font-size:15px;line-height:1.5}.mk-ab a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;margin:12px 8px 0 0;border:1.5px solid #111;border-radius:6px;font-weight:600}.mk-ab a:first-of-type{background:#111;color:#fff}' +
    '.mk-son{max-width:1280px;margin:32px auto;padding:0 16px}.mk-son h2{font-size:20px;font-weight:700;margin:0 0 12px}' +
    '.mk-son ul{display:flex;gap:12px;overflow-x:auto;list-style:none;margin:0;padding:0 0 8px;scroll-snap-type:x proximity}.mk-son li{flex:0 0 148px;scroll-snap-align:start}' +
    '.mk-son a{display:block;font-size:13.5px;line-height:1.35;color:#1c1917}.mk-son img{width:148px;height:148px;object-fit:contain;background:#f5f5f4;border-radius:8px;margin-bottom:8px}.mk-son span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.mk-son b{display:block;margin-top:4px}' +
    // WhatsApp düğmesi ilk ekranda Sepete Ekle'nin üstüne biniyor: sabit çubuk çıkınca görünsün
    '@media(max-width:767px){body:has(.product-detail-page-detail-box):not(.mk-sbv) #mk-wa{display:none!important}}' +
    '@media(max-width:767px){.header-icons-main li,.header-icons-main li.account-icon a,.header .mobile-menu{display:flex!important;flex-direction:column;align-items:center;justify-content:center;min-height:44px;min-width:44px}' +
    '.header-icons-main li:first-child:after,.header-icons-main .account-icon a:after,.header-icons-main .basket-bag:after,.header .mobile-menu:after{font-size:11px;line-height:1.2;font-weight:500;color:#031c37;margin-top:2px}' +
    '.header-icons-main li:first-child:after{content:"Ara"}.header-icons-main .account-icon a:after{content:"Hesap"}.header-icons-main .basket-bag:after{content:"Sepet"}.header .mobile-menu:after{content:"Menü"}}';

  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  var sayi = function (s) { return parseFloat(s.replace(/[^\d,]/g, '').replace(',', '.')); };
  var tl = function (n) { return n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ₺'; };
  // içerik değişmediyse DOM'a dokunma: gözlemci döngüye girmesin
  function koy(e, anahtar, cocuklar) { if (e.dataset.k === anahtar) return; e.dataset.k = anahtar; e.textContent = ''; cocuklar.forEach(function (c) { e.appendChild(c); }); }

  function urun() {
    var h = document.querySelector('.product-detail-page-detail-box h1'), kutu = document.querySelector('.product-detail-page-detail-price-box');
    if (!h || !kutu) return;
    var fe = kutu.querySelector('.discount-price-main span:last-child, .discount-price-main') || kutu.querySelector('.sell-price');
    var f = fe ? sayi(fe.textContent) : NaN; if (!(f > 0)) return;
    var k = document.querySelector('.mk-kg'); if (!k) { k = el('p', 'mk-kg'); kutu.insertAdjacentElement('afterend', k); }
    koy(k, String(f), f >= ESIK ? [el('b', '', 'Kargo ücretsiz'), document.createTextNode(' · Ödeyeceğin toplam ' + tl(f))]
      : [document.createTextNode('+ ' + KARGO + ' TL kargo · Ödeyeceğin toplam ' + tl(f + KARGO) + ' (' + ESIK + ' TL üzeri ücretsiz)')]);
    var ad = h.textContent.trim(), g = [].filter.call(document.querySelectorAll('main img[src*="cdn.myikas.com/images/"]'), function (i) { return !/theme-images/.test(i.src) && !i.closest('.mk-son'); })[0];
    var l = sakla(localStorage, 'mk_son') || [];
    if (!g || (l[0] && l[0].u === location.pathname && l[0].n === ad && l[0].f === f)) return;
    l = l.filter(function (x) { return x.u !== location.pathname && x.n !== ad; });
    l.unshift({ u: location.pathname, n: ad, f: f, g: g.src.replace(/image_\d+\.webp/, 'image_360.webp') });
    sakla(localStorage, 'mk_son', l.slice(0, 9));
  }

  function sepet() {
    var b = document.querySelector('.basket-summary'); if (!b) return;
    var t = b.querySelector('.final-total span:last-child'), link = b.querySelector('a[href*="checkout"]'); if (!t || !link) return;
    var f = sayi(t.textContent); if (!(f > 0)) return;
    var s = b.querySelector('.mk-st'); if (!s) { s = el('div', 'mk-st'); b.insertBefore(s, link); }
    var ucretsiz = f >= ESIK, satir = function (a, c, cls) { var d = el('div', cls); d.appendChild(el('span', '', a)); d.appendChild(el('span', '', c)); return d; };
    var c = [satir('Kargo', ucretsiz ? 'Ücretsiz' : tl(KARGO)), satir('Kargo dahil toplam', tl(ucretsiz ? f : f + KARGO), 'mk-t')];
    if (!ucretsiz) c.push(el('p', '', tl(ESIK - f) + ' daha eklersen kargo ücretsiz.'));
    koy(s, String(f), c); b.classList.add('mk-v');
  }

  function aramaSayfasi() {
    var q = param(), m = document.querySelector('.category-products-main'), n = document.querySelector('.mk-ab');
    if (!q || !m) { if (n) n.remove(); return; }
    var bos = /Aradığınız ürün bulunamadı/.test(m.textContent), a = sakla(sessionStorage, 'mk_ara') || {}, asil = a.y === q ? a.q : '';
    if (bos) { // önce yılı, olmazsa hacmi bırakıp yeniden dene
      var dar = function (r) { return q.replace(r, ' ').replace(/\s+/g, ' ').trim(); }, az = dar(/\b(19|20)\d\d\b/g);
      if (az === q) az = dar(/ \d+$/);
      if (az && az !== q) { git(az, asil || q); return; }
    }
    if (!bos && !asil) { if (n) n.remove(); return; }
    if (!n) { n = el('div', 'mk-ab'); n.setAttribute('role', 'status'); m.parentElement.insertBefore(n, m); }
    if (!bos) { koy(n, 's' + q, [document.createTextNode('“' + asil + '” için “' + q.toUpperCase() + '” sonuçları gösteriliyor.')]); return; }
    var bag = function (t, h) { var x = el('a', '', t); x.href = h; return x; };
    koy(n, 'b' + q, [document.createTextNode('“' + (asil || q) + '” için hazır set bulamadık. Markana göre bakabilir ya da motorunu yazıp sorabilirsin.'), el('br'),
      bag('Markalara bak', '/pages/markalar'), bag('WhatsApp’tan sor', 'https://wa.me/908503073221?text=' + encodeURIComponent('Merhaba, sitede "' + (asil || q) + '" aradım, bulamadım. Bu model için kaplama yapıyor musunuz?'))]);
  }

  function sonlar() {
    var p = location.pathname, yer = document.querySelector('footer'), s = document.querySelector('.mk-son');
    var l = (sakla(localStorage, 'mk_son') || []).filter(function (x) { return x.u !== p; }).slice(0, 8);
    var uygun = p === '/' || p === '/cart' || p === '/search' || document.querySelector('.product-detail-page-detail-box');
    if (!uygun || !yer || !l.length) { if (s) s.remove(); return; }
    if (!s) { s = el('section', 'mk-son'); s.setAttribute('aria-label', 'Son baktıkların'); yer.parentElement.insertBefore(s, yer); }
    var ul = el('ul');
    l.forEach(function (x) {
      var li = el('li'), a = el('a'), i = el('img'); a.href = x.u; i.src = x.g; i.alt = ''; i.loading = 'lazy'; i.width = i.height = 148;
      a.appendChild(i); a.appendChild(el('span', '', x.n)); a.appendChild(el('b', '', tl(x.f))); li.appendChild(a); ul.appendChild(li);
    });
    koy(s, l.map(function (x) { return x.u + x.f; }).join(), [el('h2', '', 'Son baktıkların'), ul]);
  }

  function calis() {
    if (!document.getElementById('mk-ux-css')) { var c = el('style'); c.id = 'mk-ux-css'; c.textContent = CSS; document.head.appendChild(c); }
    if (!arama()) return;
    [urun, sepet, aramaSayfasi, sonlar].forEach(function (f) { try { f(); } catch (e) { console.warn('mk-ux', e); } });
  }
  // React hidrasyonu bitmeden DOM'a eleman ekleme
  function basla() { var t; calis(); new MutationObserver(function () { clearTimeout(t); t = setTimeout(calis, 200); }).observe(document.body, { childList: true, subtree: true, characterData: true }); }
  if (document.readyState === 'complete') basla(); else window.addEventListener('load', basla);
})();
