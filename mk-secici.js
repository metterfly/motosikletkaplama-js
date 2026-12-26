
/* motosikletkaplama.com – Motosiklet seçici + WhatsApp butonu (v3)
   Yalnızca sayfada #mk-yeni-tema işareti varsa çalışır.
   Sayfada #mk-ana-v2 varsa yeni ana sayfa görünümü (mk2) kullanılır; yoksa v2 görünümü aynen korunur.
   Seçim mantığı, veri ve /search yönlendirmesi v2 ile birebir aynıdır. */
(function () {
  if (window.__mkSecici) return; window.__mkSecici = true;
  var DATA = {"BMW":[{"m":"R 1300 GS Adventure","q":"BMW R 1300 GS Adventure","r":[[2024,2024]],"n":5,"noyear":0},{"m":"S 1000 RR","q":"BMW S 1000 RR","r":[[2015,2016],[2019,2022],[2023,2024]],"n":18,"noyear":0},{"m":"S 1000 XR","q":"BMW S 1000 XR","r":[[2020,2025]],"n":1,"noyear":0}],"Bajaj":[{"m":"Dominar 250 / 400","q":"Bajaj Dominar","r":[],"n":23,"noyear":23},{"m":"Pulsar N 250","q":"Bajaj Pulsar N250","r":[],"n":19,"noyear":19},{"m":"Pulsar NS 200","q":"Bajaj Pulsar NS 200","r":[],"n":33,"noyear":33},{"m":"Pulsar RS 200","q":"Bajaj Pulsar RS 200","r":[[2015,2023]],"n":100,"noyear":99}],"Benelli":[{"m":"125 S","q":"Benelli 125 S","r":[[2020,2024]],"n":19,"noyear":18,"u":"125-s"},{"m":"BN 251 / TNT 25","q":"Benelli BN 251 / TNT 25","r":[[2015,2021]],"n":6,"noyear":0}],"CFMOTO":[{"m":"150 NK","q":"CFMOTO 150 NK","r":[],"n":7,"noyear":7},{"m":"250 NK","q":"CFMOTO 250 NK","r":[[2017,2022],[2020,2022],[2022,2025],[2023,2024],[2023,2025]],"n":63,"noyear":35},{"m":"250 SR","q":"CFMOTO 250 SR","r":[[2020,2023],[2020,2025]],"n":104,"noyear":71},{"m":"400 NK","q":"CFMOTO 400 NK","r":[],"n":8,"noyear":8},{"m":"450 MT","q":"CFMOTO 450 MT","r":[],"n":2,"noyear":2},{"m":"450 NK","q":"CFMOTO 450 NK","r":[],"n":7,"noyear":7},{"m":"450 SR","q":"CFMOTO 450 SR","r":[[2022,2024]],"n":36,"noyear":29},{"m":"650 NK","q":"CFMOTO 650 NK","r":[],"n":1,"noyear":1},{"m":"800 MT","q":"CFMOTO 800 MT","r":[],"n":1,"noyear":1}],"Ducati":[{"m":"Panigale V2","q":"Ducati Panigale V2","r":[],"n":4,"noyear":4},{"m":"Panigale V4","q":"Ducati Panigale V4","r":[],"n":2,"noyear":2}],"Honda":[{"m":"ADV","q":"Honda ADV","r":[],"n":6,"noyear":6,"u":"adv"},{"m":"Africa Twin","q":"Honda Africa Twin","r":[],"n":11,"noyear":11},{"m":"CB250R","q":"Honda CB250R","r":[],"n":1,"noyear":1,"u":"cb-250r"},{"m":"CB650R","q":"Honda CB650R","r":[],"n":2,"noyear":2},{"m":"CBR 600RR","q":"Honda CBR 600RR","r":[[2013,2017]],"n":3,"noyear":0},{"m":"CBR 650F","q":"Honda CBR 650F","r":[[2014,2018]],"n":11,"noyear":6},{"m":"CBR125R","q":"Honda CBR125R","r":[[2011,2017]],"n":26,"noyear":9,"u":"125-r-1"},{"m":"CBR250R","q":"Honda CBR250R","r":[[2011,2013],[2014,2018]],"n":49,"noyear":6},{"m":"CBR500R","q":"Honda CBR500R","r":[[2013,2015]],"n":8,"noyear":7,"u":"cbr-500r"},{"m":"CBR650R","q":"Honda CBR650R","r":[[2019,2022],[2019,2023]],"n":16,"noyear":0,"u":"cbr-650r"},{"m":"CBR1000RR","q":"Honda CBR1000RR","r":[[2017,2019],[2017,2020]],"n":7,"noyear":0},{"m":"CRF250 Rally","q":"Honda CRF250 Rally","r":[[2017,2020],[2021,2025]],"n":7,"noyear":0},{"m":"CRF250L","q":"Honda CRF250L","r":[[2021,2024]],"n":5,"noyear":0},{"m":"Dio","q":"Honda Dio","r":[],"n":3,"noyear":3},{"m":"Forza","q":"Honda Forza","r":[],"n":4,"noyear":4},{"m":"Grom / MSX 125","q":"Honda Grom / MSX 125","r":[[2013,2016]],"n":2,"noyear":0},{"m":"Hornet","q":"Honda Hornet","r":[],"n":11,"noyear":11},{"m":"PCX 125","q":"Honda PCX 125","r":[[2018,2018],[2021,2024]],"n":5,"noyear":0}],"KTM":[{"m":"1290 Super Duke","q":"KTM 1290 Super Duke","r":[],"n":5,"noyear":5},{"m":"Duke 125 / 200","q":"KTM Duke 125 / 200","r":[[2017,2023]],"n":15,"noyear":7},{"m":"Duke 250 / 390","q":"KTM Duke 250 / 390","r":[[2017,2023]],"n":11,"noyear":3},{"m":"RC 125 / 200 / 390","q":"KTM RC 125 / 200 / 390","r":[[2014,2016],[2015,2021],[2017,2021],[2022,2025]],"n":14,"noyear":0}],"Kawasaki":[{"m":"KLX 250","q":"Kawasaki KLX 250","r":[[2008,2022]],"n":2,"noyear":0},{"m":"Ninja 300","q":"Kawasaki Ninja 300","r":[[2012,2016]],"n":4,"noyear":0},{"m":"Ninja 400","q":"Kawasaki Ninja 400","r":[[2018,2024]],"n":8,"noyear":1},{"m":"Ninja 650","q":"Kawasaki Ninja 650","r":[[2012,2016]],"n":1,"noyear":0},{"m":"Z300","q":"Kawasaki Z300","r":[],"n":3,"noyear":3},{"m":"Z400","q":"Kawasaki Z400","r":[[2017,2023]],"n":1,"noyear":0},{"m":"Z650","q":"Kawasaki Z650","r":[],"n":2,"noyear":2},{"m":"Z750","q":"Kawasaki Z750","r":[],"n":1,"noyear":1},{"m":"Z800","q":"Kawasaki Z800","r":[],"n":2,"noyear":2},{"m":"Z900","q":"Kawasaki Z900","r":[],"n":2,"noyear":2},{"m":"Z1000","q":"Kawasaki Z1000","r":[],"n":3,"noyear":3}],"Kuba":[{"m":"Race 125","q":"Kuba Race 125","r":[],"n":7,"noyear":7}],"Mondial":[{"m":"125 Drift L","q":"Mondial 125 Drift L","r":[[2019,2025]],"n":6,"noyear":0},{"m":"X-Treme Maxx 200i","q":"Mondial X-Treme Maxx 200i","r":[[2016,2022],[2023,2025]],"n":26,"noyear":0}],"QJ Motor":[{"m":"SRK 125R","q":"QJ Motor SRK 125R","r":[],"n":8,"noyear":8}],"RKS":[{"m":"NR200 / RT250","q":"RKS NR200 / RT250","r":[[2020,2023]],"n":3,"noyear":0},{"m":"R250","q":"RKS R250","r":[[2023,2023]],"n":25,"noyear":18},{"m":"SRK 125R","q":"RKS SRK 125","r":[[2022,2025]],"n":30,"noyear":24},{"m":"SRK 250RR / 400RR","q":"RKS SRK 250RR / 400RR","r":[[2023,2025]],"n":2,"noyear":0}],"Suzuki":[{"m":"GSX-8S","q":"Suzuki GSX-8S","r":[[2023,2024]],"n":3,"noyear":0},{"m":"GSX-R600","q":"Suzuki GSX-R600","r":[],"n":6,"noyear":6}],"TVS":[{"m":"Apache RTR 200","q":"TVS Apache RTR 200","r":[[2017,2023]],"n":9,"noyear":8},{"m":"Raider 125","q":"TVS Raider 125","r":[],"n":11,"noyear":11}],"Voge":[{"m":"250RR","q":"Voge 250RR","r":[],"n":2,"noyear":2}],"Yamaha":[{"m":"MT-03","q":"Yamaha MT-03","r":[[2021,2024]],"n":1,"noyear":0},{"m":"MT-07","q":"Yamaha MT-07","r":[[2014,2017],[2018,2020],[2021,2023],[2021,2024]],"n":96,"noyear":54},{"m":"MT-09","q":"Yamaha MT-09","r":[[2013,2016],[2017,2020],[2021,2023],[2021,2024]],"n":5,"noyear":0},{"m":"MT-10","q":"Yamaha MT-10","r":[[2015,2021]],"n":1,"noyear":0},{"m":"MT-25","q":"Yamaha MT-25","r":[[2015,2019],[2019,2024],[2020,2023]],"n":40,"noyear":9},{"m":"MT-125","q":"Yamaha MT-125","r":[[2014,2019]],"n":10,"noyear":8},{"m":"NMAX","q":"Yamaha NMAX","r":[[2015,2020],[2021,2024]],"n":71,"noyear":62},{"m":"Tenere 700","q":"Yamaha Tenere 700","r":[[2017,2023],[2019,2023]],"n":4,"noyear":0},{"m":"Tracer 7","q":"Yamaha Tracer 7","r":[[2020,2025]],"n":2,"noyear":0,"u":"tracer-7"},{"m":"Tracer 9","q":"Yamaha Tracer 9","r":[],"n":1,"noyear":1},{"m":"Tracer 700","q":"Yamaha Tracer 700","r":[],"n":5,"noyear":5},{"m":"Tracer 900","q":"Yamaha Tracer 900","r":[],"n":5,"noyear":5},{"m":"WR125R","q":"Yamaha WR125R","r":[[2009,2016]],"n":22,"noyear":8},{"m":"WR250R","q":"Yamaha WR250R","r":[[2008,2015]],"n":3,"noyear":0},{"m":"XMAX 300","q":"Yamaha XMAX 300","r":[],"n":22,"noyear":22,"u":"xmax"},{"m":"XT660","q":"Yamaha XT660","r":[],"n":2,"noyear":2},{"m":"YZF-R1","q":"Yamaha YZF-R1","r":[[2015,2019],[2020,2024]],"n":18,"noyear":0},{"m":"YZF-R6","q":"Yamaha YZF-R6","r":[[2017,2024]],"n":26,"noyear":11},{"m":"YZF-R7","q":"Yamaha YZF-R7","r":[[2021,2023],[2021,2024]],"n":14,"noyear":5},{"m":"YZF-R25","q":"Yamaha YZF-R25","r":[[2013,2018],[2014,2018],[2015,2018],[2019,2023],[2019,2024],[2025,2025]],"n":97,"noyear":28},{"m":"YZF-R125","q":"Yamaha YZF-R125","r":[],"n":1,"noyear":1}]};
  var WA = "908503073221";
  // 26 Ara: kategori sayfası olan modeller (marka|model -> slug); kaynak arsiv/aralik25/kat_esle.json
  var CAT = {"BMW|S 1000 RR":"s1000rr","BMW|R 1300 GS Adventure":"bmw-gs-1300-advanture","BMW|S 1000 XR":"bmw-s-1000-xr-sticker-set","Bajaj|Dominar 250 / 400":"dominar-250-400","Bajaj|Pulsar N 250":"n-250","Bajaj|Pulsar NS 200":"ns-200","Bajaj|Pulsar RS 200":"rs-200","CFMOTO|250 NK":"nk-250","CFMOTO|250 SR":"250-sr","CFMOTO|450 NK":"nk-450","CFMOTO|450 SR":"450-sr","CFMOTO|450 MT":"450-mt","CFMOTO|800 MT":"800-mt","CFMOTO|150 NK":"cfmoto-150-nk-sticker-set","CFMOTO|400 NK":"cfmoto-400-nk-sticker-set","CFMOTO|650 NK":"cfmoto-650-nk-sticker-set","Ducati|Panigale V2":"v2-","Ducati|Panigale V4":"v4-","Honda|Africa Twin":"africa-twin","Honda|CB650R":"cb-650r","Honda|CBR 650F":"honda-cbr-650f-sticker-set","Honda|CBR 600RR":"honda-cbr-600rr-sticker-set","Honda|CBR250R":"cbr-250r","Honda|CRF250 Rally":"crf250-rally","Honda|CRF250L":"crf-250l","Honda|Dio":"honda-dio-sticker-set","Honda|Forza":"forza","Honda|Grom / MSX 125":"grom-msx-125","Honda|Hornet":"hornet","Honda|PCX 125":"pcx-125","KTM|1290 Super Duke":"superduke-1290","KTM|Duke 125 / 200":"duke-125-200","KTM|Duke 250 / 390":"duke-250-390","Kawasaki|KLX 250":"klx-250","Kawasaki|Ninja 300":"ninja-300","Kawasaki|Ninja 650":"ninja-650","Kawasaki|Z400":"z-400","Kawasaki|Z650":"z-650","Kawasaki|Z750":"z-750","Kawasaki|Z800":"z-800","Kawasaki|Z900":"z-900","Kawasaki|Z1000":"z-1000","Kuba|Race 125":"race-125","Mondial|125 Drift L":"125-drift-l","QJ Motor|SRK 125R":"qj-motor-srk-125r-sticker-set","RKS|R250":"r-250","RKS|SRK 125R":"srk-125","Voge|250RR":"voge-250rr-sticker-set","Suzuki|GSX-8S":"gsx-8s","Suzuki|GSX-R600":"r-600","TVS|Apache RTR 200":"apache-rtr-200","TVS|Raider 125":"tvs-raider-125-sticker-set","Yamaha|MT-03":"mt-03","Yamaha|MT-07":"mt-07","Yamaha|MT-09":"mt-09","Yamaha|MT-10":"mt-10","Yamaha|MT-25":"mt-25","Yamaha|MT-125":"mt-125","Yamaha|NMAX":"nmax","Yamaha|Tenere 700":"tenere-700","Yamaha|Tracer 9":"tracer-9","Yamaha|Tracer 700":"tracer-700","Yamaha|Tracer 900":"tracer-900","Yamaha|WR125R":"wr-125r","Yamaha|WR250R":"wr-250r","Yamaha|XT660":"yamaha-xt660-sticker-set","Yamaha|YZF-R1":"yzf-r1","Yamaha|YZF-R6":"r6-","Yamaha|YZF-R7":"r7-","Yamaha|YZF-R25":"r25","Yamaha|YZF-R125":"yamaha-yzf-r125-sticker-set"};
  var KEY = "mk_motor";

  function css() {
    if (document.getElementById("mk-css")) return;
    var s = document.createElement("style"); s.id = "mk-css";
    s.textContent =
      "#mk-secici{max-width:980px;margin:40px auto;padding:0 16px;font-family:inherit}" +
      ".mk-card{background:#0f0f10;color:#fff;border-radius:20px;padding:32px 28px;box-shadow:0 20px 50px rgba(0,0,0,.18)}" +
      ".mk-card h2{margin:0 0 6px;font-size:26px;font-weight:700;letter-spacing:-.01em;color:#fff}" +
      ".mk-card p{margin:0 0 22px;color:#b9b9bf;font-size:15px}" +
      ".mk-row{display:grid;grid-template-columns:1fr 1fr 1fr auto;gap:12px}" +
      ".mk-sel{appearance:none;-webkit-appearance:none;width:100%;height:52px;border-radius:12px;border:1px solid #2c2c30;background:#1a1a1d url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23999' stroke-width='1.6' fill='none'/%3E%3C/svg%3E\") no-repeat right 16px center;color:#fff;padding:0 40px 0 16px;font-size:15px;cursor:pointer}" +
      ".mk-sel:disabled{opacity:.45;cursor:not-allowed}" +
      ".mk-sel:focus{outline:2px solid #f5c400;outline-offset:1px}" +
      ".mk-btn{height:52px;border:0;border-radius:12px;background:#f5c400;color:#111;font-weight:700;font-size:15px;padding:0 26px;cursor:pointer;white-space:nowrap}" +
      ".mk-btn:disabled{opacity:.45;cursor:not-allowed}" +
      ".mk-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;font-size:13px;color:#9a9aa0;flex-wrap:wrap}" +
      ".mk-foot a{color:#f5c400;text-decoration:none}" +
      ".mk-saved{color:#fff}" +
      "@media(max-width:760px){.mk-row{grid-template-columns:1fr}.mk-card{padding:24px 18px}.mk-card h2{font-size:22px}}" +
      "#mk-wa{position:fixed;right:18px;bottom:18px;z-index:9999;width:56px;height:56px;border-radius:50%;background:#25d366;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.25)}" +
      "#mk-wa svg{width:30px;height:30px;fill:#fff}";
    document.head.appendChild(s);
  }

  /* ---------- Yeni ana sayfa (mk2) stilleri ---------- */
  function css2() {
    if (document.getElementById("mk2-css")) return;
    var s = document.createElement("style"); s.id = "mk2-css";
    s.textContent = "html.mk2-on body{overflow-x:clip}.rich-text-content:has(#mk-ana-v2){margin-top:0 !important;margin-bottom:0 !important;padding-top:0 !important;padding-bottom:0 !important}.mk2{--ink:#141414;--paper:#f4f2ee;--panel:#ebe9e5;--line:#d9d5ce;--muted:#5c5852;--acc:#f2c200;--accink:#141414;width:calc(100vw - var(--mk2-sbw,0px));margin-left:calc(50% - 50vw + var(--mk2-sbw,0px) / 2);margin-right:calc(50% - 50vw + var(--mk2-sbw,0px) / 2);background:var(--paper);color:var(--ink);font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased;text-align:left;font-feature-settings:\"kern\" 1,\"calt\" 1}.mk2 *,.mk2 *::before,.mk2 *::after{box-sizing:border-box}.mk2 h1,.mk2 h2,.mk2 h3,.mk2 p,.mk2 ul,.mk2 ol{margin:0;padding:0}.mk2 ul,.mk2 ol{list-style:none}.mk2 a{color:inherit}.mk2 img{max-width:none}.mk2 :focus-visible{outline:3px solid var(--ink);outline-offset:3px;border-radius:4px}.mk2-hero{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(24px,4vw,64px);align-items:center;max-width:1360px;margin:0 auto;padding:clamp(28px,5vw,72px) clamp(16px,4vw,48px) clamp(32px,5vw,72px)}.mk2-eyebrow{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}.mk2 h1{font-size:clamp(40px,3.2vw + 1.25rem,64px);line-height:1.02;padding-bottom:.04em;font-weight:700;letter-spacing:-.034em;color:var(--ink);text-wrap:balance}.mk2-lead{font-size:clamp(17px,.5vw + .9rem,19px);color:var(--muted);max-width:32em;margin-top:18px !important;line-height:1.55;font-weight:400;text-wrap:pretty}.mk2-hero-media{position:relative;display:block;background:var(--panel);border-radius:6px;overflow:hidden;text-decoration:none;aspect-ratio:4/3}.mk2-caption{position:absolute;left:20px;bottom:18px;right:20px;display:flex;flex-direction:column;gap:2px;font-size:13px;color:var(--ink);line-height:1.4}.mk2-caption b{font-weight:600;font-size:15px;letter-spacing:-.01em}.mk2-caption span{color:var(--muted)}.mk2-hero-media:hover .mk2-caption span{color:var(--ink)}.mk2-crop{position:relative;display:block;overflow:hidden;background:#efefef;aspect-ratio:3/2}.mk2-crop img{position:absolute;left:50%;top:50%;width:160%;height:auto;transform:translate(-53%,-52%);display:block}.mk2-crop-tall img{width:146%;transform:translate(-53%,-50%)}.mk2-crop-hero{position:absolute;inset:0;aspect-ratio:auto;background:transparent}.mk2-crop-hero img{width:150%;transform:translate(-53%,-55%)}.mk2 #mk-secici{max-width:none;margin:28px 0 0;padding:0}.mk2-form{background:#fff;border:1px solid var(--line);border-radius:8px;padding:18px}.mk2-fields{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}.mk2-f{display:flex;flex-direction:column;gap:6px;min-width:0}.mk2-l{font-size:13px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--ink)}.mk2-l em{font-style:normal;font-weight:400;text-transform:none;letter-spacing:0;color:var(--muted)}.mk2-s{position:relative;display:block}.mk2-s svg{position:absolute;right:14px;top:50%;margin-top:-4px;pointer-events:none;color:var(--ink)}.mk2-s select{appearance:none;-webkit-appearance:none;width:100%;height:50px;border:1px solid var(--line);border-radius:6px;background:var(--paper);color:var(--ink);font:inherit;font-size:16px;padding:0 38px 0 14px;cursor:pointer;text-overflow:ellipsis;font-weight:500;letter-spacing:-.005em}.mk2-s select:hover:not(:disabled){border-color:var(--ink)}.mk2-s select:focus-visible{outline:3px solid var(--acc);outline-offset:1px;border-color:var(--ink)}.mk2-s select:disabled{color:#9a958e;background:#f7f6f3;cursor:not-allowed}.mk2-go{display:block;width:100%;height:54px;margin-top:12px;border:0;border-radius:6px;background:var(--acc);color:var(--accink);font:inherit;font-size:16px;font-weight:600;letter-spacing:-.006em;cursor:pointer;transition:background .15s}.mk2-go:hover:not(:disabled){background:#ffd21a}.mk2-go:focus-visible{outline:3px solid var(--ink);outline-offset:2px}.mk2-go:disabled{background:#e9e6df;color:#8f8a82;cursor:not-allowed}.mk2-hint{min-height:1.4em;margin-top:10px !important;font-size:14px;color:var(--muted)}.mk2-saved{font-size:14px;color:var(--ink)}.mk2-saved:empty{display:none}.mk2-saved a,.mk2-ask a{color:var(--ink);font-weight:700;text-decoration:underline;text-underline-offset:3px}.mk2-ask{margin-top:6px !important;font-size:14px;color:var(--muted)}.mk2-sec{max-width:1360px;margin:0 auto;padding:clamp(40px,6vw,88px) clamp(16px,4vw,48px)}.mk2 h2{font-size:clamp(28px,1.6vw + 1.3rem,40px);line-height:1.1;font-weight:700;letter-spacing:-.026em;text-wrap:balance}.mk2-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin-bottom:24px;border-top:1px solid var(--ink);padding-top:18px}.mk2-more{font-weight:600;text-decoration:none;white-space:nowrap;padding:10px 0;font-size:15px}.mk2-more:hover{text-decoration:underline;text-underline-offset:4px}.mk2-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2vw,28px)}.mk2-card{display:block;text-decoration:none;color:var(--ink)}.mk2-card .mk2-crop{border-radius:6px;transition:background .2s}.mk2-card:hover .mk2-crop{background:#e6e4e0}.mk2-card img{transition:transform .35s ease}.mk2-card:hover img{transform:translate(-53%,-52%) scale(1.03)}.mk2-card:hover .mk2-crop-tall img{transform:translate(-53%,-50%) scale(1.03)}.mk2-meta{display:flex;flex-direction:column;gap:2px;padding:14px 2px 0}.mk2-model{font-size:13px;color:var(--muted);line-height:1.4;font-weight:400}.mk2-name{font-size:17px;font-weight:600;letter-spacing:-.012em;line-height:1.3}.mk2-row{display:flex;justify-content:space-between;align-items:center;margin-top:6px}.mk2-price{font-weight:600;font-size:16px;font-variant-numeric:tabular-nums;letter-spacing:-.005em}.mk2-cta{font-size:14px;font-weight:600}.mk2-card:hover .mk2-cta{text-decoration:underline;text-underline-offset:3px}.mk2-note{margin-top:20px !important;font-size:13px;color:var(--muted);line-height:1.5}.mk2-how h2{border-top:1px solid var(--ink);padding-top:18px;margin-bottom:28px}.mk2-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,48px)}.mk2-n{display:inline-flex;width:34px;height:34px;align-items:center;justify-content:center;border-radius:50%;background:var(--acc);font-weight:700;margin-bottom:14px;font-size:15px}.mk2 h3{font-size:18px;font-weight:600;letter-spacing:-.012em;margin-bottom:8px;line-height:1.3}.mk2-steps p{color:var(--muted);font-size:15px;line-height:1.6;max-width:34em}.mk2-band{background:var(--ink);color:#f4f2ee}.mk2-band-in{max-width:1360px;margin:0 auto;padding:clamp(36px,5vw,64px) clamp(16px,4vw,48px);display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap}.mk2-band h2{color:#fff}.mk2-band p{color:#c9c5be;margin-top:8px;max-width:36em;font-size:16px;line-height:1.55}.mk2-band-cta{display:flex;align-items:center;gap:20px;flex-wrap:wrap}.mk2-btn{display:inline-flex;align-items:center;min-height:52px;padding:0 24px;border-radius:6px;background:var(--acc);color:var(--accink) !important;font-weight:800;text-decoration:none}.mk2-btn:hover{background:#ffd21a}.mk2-btn:focus-visible,.mk2-link:focus-visible{outline-color:#fff}.mk2-link{color:#fff !important;font-weight:700;text-decoration:none;padding:12px 0}.mk2-link:hover{text-decoration:underline;text-underline-offset:4px}.mk2-faq h2{border-top:1px solid var(--ink);padding-top:18px;margin-bottom:12px}.mk2-qa{max-width:880px}.mk2-qa details{border-bottom:1px solid var(--line)}.mk2-qa summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:60px;padding:14px 0;font-size:17px;font-weight:600;line-height:1.4;letter-spacing:-.01em}.mk2-qa summary::-webkit-details-marker{display:none}.mk2-qa summary::after{content:\"+\";font-size:26px;font-weight:400;line-height:1;transition:transform .2s}.mk2-qa details[open] summary::after{transform:rotate(45deg)}.mk2-qa details p{padding:0 0 18px;color:var(--muted);max-width:62ch;font-size:16px;line-height:1.65}.mk2-qa a,.mk2-more-q a{font-weight:700;text-decoration:underline;text-underline-offset:3px}.mk2-more-q{margin-top:22px !important;color:var(--muted);font-size:15px}.mk2-hint,.mk2-ask,.mk2-saved{font-size:14px;line-height:1.5}.mk2-btn,.mk2-link{font-size:15px;font-weight:600}@media (max-width:1000px){.mk2-hero{grid-template-columns:1fr}.mk2-hero-media{aspect-ratio:16/9}.mk2-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:760px){.mk2-fields{grid-template-columns:1fr}.mk2-steps{grid-template-columns:1fr}.mk2-hero-media{aspect-ratio:4/3}.mk2-caption{left:14px;bottom:12px}.mk2-band-in{flex-direction:column;align-items:flex-start}.mk2-btn{width:100%;justify-content:center}}@media (max-width:520px){.mk2-grid{grid-template-columns:1fr 1fr;gap:14px}.mk2-name{font-size:15px}.mk2-model{font-size:12px}.mk2-row{flex-direction:column;align-items:flex-start;gap:2px}.mk2-qa summary{font-size:16px}.mk2 h1{font-size:36px;letter-spacing:-.03em}.mk2 h2{font-size:27px}.mk2-price{font-size:15px}}@media (prefers-reduced-motion:reduce){.mk2 *{transition:none !important}}";
    document.head.appendChild(s);
  }

  function opt(sel, v, t) { var o = document.createElement("option"); o.value = v; o.textContent = t; sel.appendChild(o); }
  function years(m) {
    var ys = {};
    m.r.forEach(function (r) { for (var y = r[0]; y <= r[1]; y++) ys[y] = 1; });
    return Object.keys(ys).map(Number).sort(function (a, b) { return b - a; });
  }
  function query(m, y) {
    if (y && m.noyear === 0) {
      var hit = m.r.filter(function (r) { return y >= r[0] && y <= r[1]; });
      if (hit.length === 1) return m.q + " (" + hit[0][0] + (hit[0][1] !== hit[0][0] ? "-" + hit[0][1] : "") + ")";
    }
    return m.q;
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }

  var CHEV = "<svg aria-hidden='true' viewBox='0 0 12 8' width='12' height='8'><path d='M1 1l5 5 5-5' stroke='currentColor' stroke-width='1.6' fill='none'/></svg>";

  function markupV2() {
    return '<div class="mk-card"><h2>Motosikletine uygun kaplamayı bul</h2>' +
      "<p>Markanı, modelini ve yılını seç; sana uyan setleri gösterelim.</p>" +
      '<div class="mk-row">' +
      '<select class="mk-sel" id="mk-b" aria-label="Marka"></select>' +
      '<select class="mk-sel" id="mk-m" aria-label="Model" disabled></select>' +
      '<select class="mk-sel" id="mk-y" aria-label="Yıl" disabled></select>' +
      '<button class="mk-btn" id="mk-go" disabled>Kaplamaları Göster</button></div>' +
      '<div class="mk-foot"><span class="mk-saved" id="mk-saved"></span>' +
      '<span>Modelin listede yok mu? <a id="mk-ask" target="_blank" rel="noopener" href="https://wa.me/' + WA + '">WhatsApp\'tan sor</a></span></div></div>';
  }
  function markupMk2() {
    return '<form class="mk2-form" onsubmit="return false" aria-label="Motosikletine uygun kaplama setini bul">' +
      '<div class="mk2-fields">' +
      '<label class="mk2-f"><span class="mk2-l">Marka</span><span class="mk2-s"><select id="mk-b"></select>' + CHEV + '</span></label>' +
      '<label class="mk2-f"><span class="mk2-l">Model</span><span class="mk2-s"><select id="mk-m" disabled></select>' + CHEV + '</span></label>' +
      '<label class="mk2-f"><span class="mk2-l">Yıl <em>isteğe bağlı</em></span><span class="mk2-s"><select id="mk-y" disabled></select>' + CHEV + '</span></label>' +
      '</div>' +
      '<button type="button" class="mk2-go" id="mk-go" disabled>Motoruna uygun tasarımları bul</button>' +
      '<p class="mk2-hint" id="mk-hint" aria-live="polite"></p>' +
      '<p class="mk2-saved" id="mk-saved"></p>' +
      '<p class="mk2-ask">Modelin listede yok mu? <a id="mk-ask" target="_blank" rel="noopener" href="https://wa.me/' + WA + '">WhatsApp\'tan sor</a></p>' +
      '</form>';
  }

  function mount(root, v2) {
    if (root.getAttribute("data-mk")) return; root.setAttribute("data-mk", "1");
    if (v2) { css(); css2(); root.innerHTML = markupMk2(); } else { css(); root.innerHTML = markupV2(); }
    var b = root.querySelector("#mk-b"), m = root.querySelector("#mk-m"), y = root.querySelector("#mk-y"),
      go = root.querySelector("#mk-go"), sv = root.querySelector("#mk-saved"), ask = root.querySelector("#mk-ask"),
      hint = root.querySelector("#mk-hint");

    function setHint() {
      if (!hint) return;
      var x = model();
      if (!b.value) hint.textContent = "Önce markanı seç.";
      else if (!x) hint.textContent = "Şimdi modelini seç.";
      else if (y.disabled) hint.textContent = "Bu model için yıl seçimi yok; tüm setler listelenir.";
      else if (!y.value) hint.textContent = "Yıl seçmezsen bu modelin tüm setleri listelenir.";
      else hint.textContent = "";
    }

    opt(b, "", "Marka seç");
    Object.keys(DATA).sort().forEach(function (k) { opt(b, k, k); });

    function model() { var list = DATA[b.value] || []; return list.filter(function (x) { return x.m === m.value; })[0]; }
    function fillModels() {
      m.innerHTML = ""; opt(m, "", "Model seç");
      (DATA[b.value] || []).forEach(function (x) { opt(m, x.m, x.m); });
      m.disabled = !b.value; fillYears();
    }
    function fillYears() {
      y.innerHTML = ""; var x = model();
      if (!x) { opt(y, "", "Yıl seç"); y.disabled = true; go.disabled = true; setHint(); return; }
      var ys = years(x);
      opt(y, "", ys.length ? "Yıl seç" : "Tüm yıllar");
      ys.forEach(function (v) { opt(y, String(v), String(v)); });
      y.disabled = !ys.length; go.disabled = false; updAsk(); setHint();
    }
    function updAsk() {
      var t = "Merhaba, " + (b.value ? b.value + " " : "") + (m.value ? m.value + " " : "") + (y.value ? y.value + " " : "") + "için kaplama seti hakkında bilgi almak istiyorum.";
      ask.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
    }
    b.onchange = function () { ev("brand_select", { brand: b.value }); fillModels(); };
    m.onchange = function () { ev("model_select", { brand: b.value, model: m.value }); fillYears(); };
    y.onchange = function () { ev("year_select", { brand: b.value, model: m.value, year: y.value }); updAsk(); setHint(); };
    go.onclick = function () {
      var x = model(); if (!x) return;
      ev("compatible_products_view", { brand: b.value, model: m.value, year: y.value || "", has_category: x.u ? 1 : 0 });
      save({ b: b.value, m: m.value, y: y.value });
      var c = !y.value && CAT[b.value + "|" + m.value]; // yıl seçilmediyse modelin kategori sayfası; yıl seçildiyse yıla göre süzülmüş arama
      location.href = x.u ? "/" + x.u : c ? "/" + c : "/search?s=" + encodeURIComponent(query(x, y.value ? Number(y.value) : 0));
    };
    var s = load();
    if (s && DATA[s.b]) {
      b.value = s.b; fillModels();
      if ((DATA[s.b] || []).some(function (x) { return x.m === s.m; })) { m.value = s.m; fillYears(); if (s.y) y.value = s.y; updAsk(); setHint(); }
      sv.innerHTML = "Motosikletin: <b>" + [s.b, s.m, s.y].filter(Boolean).join(" ") + '</b> · <a href="#" id="mk-clr">Temizle</a>';
      var clr = root.querySelector("#mk-clr");
      if (clr) clr.onclick = function (e) { e.preventDefault(); try { localStorage.removeItem(KEY); } catch (er) {} b.value = ""; fillModels(); sv.textContent = ""; };
    } else { fillModels(); }
  }

  // GA4 olayı: gtag yoksa (izin yok / yüklenmedi) hiçbir şey gönderilmez
  function ev(n, p) { try { if (typeof gtag === "function") gtag("event", n, p); } catch (e) {} }
  if (!window.__mkWaEv) {
    window.__mkWaEv = 1;
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href*="wa.me/90"]');
      if (a) ev("whatsapp_click", { link_id: a.id || a.className || "link", page_path: location.pathname });
    }, true);
  }

  function wa() {
    if (document.getElementById("mk-wa")) return; css();
    var a = document.createElement("a"); a.id = "mk-wa"; a.href = "https://wa.me/" + WA; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", "WhatsApp ile destek al");
    a.innerHTML = '<svg viewBox="0 0 32 32"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.5.7 4.8 2 6.8L3 29l6.8-2.2c1.9 1 4 1.6 6.2 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-2 0-3.9-.6-5.6-1.6l-.4-.2-4 1.3 1.3-3.9-.3-.4c-1.1-1.7-1.7-3.7-1.7-5.7C5.3 9.8 10.1 5.1 16 5.1s10.7 4.7 10.7 10.5S21.9 26.1 16 26.1zm5.9-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';
    document.body.appendChild(a);
  }

  function scan() {
    if (!document.getElementById("mk-yeni-tema")) return;
    wa();
    var v2 = !!document.getElementById("mk-ana-v2");
    if (v2) { css2(); var de = document.documentElement; de.classList.add("mk2-on"); if (!window.__mk2rs) { window.__mk2rs = 1; var sb = function () { de.style.setProperty("--mk2-sbw", (window.innerWidth - de.clientWidth) + "px"); }; sb(); window.addEventListener("resize", sb); window.addEventListener("load", sb); } }
    var r = document.getElementById("mk-secici"); if (r) mount(r, v2);
  }
  scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();

