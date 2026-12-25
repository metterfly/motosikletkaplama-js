
/* motosikletkaplama.com – Ana sayfa v3 eklentisi (yalnızca .mk3 olan sayfada çalışır; seçici mantığına dokunmaz) */
(function () {
  if (window.__mk3) return; window.__mk3 = true;
  var CSS = ".mk3 h1{font-size:clamp(36px,2.6vw + 1.25rem,56px);letter-spacing:-.032em}.mk3 .mk2-lead{margin-top:14px !important}.mk3 #mk-secici{margin-top:24px}.mk3 .mk2-fields{counter-reset:mk3s}.mk3 .mk2-l{display:flex;align-items:center;gap:8px}.mk3 .mk2-l::before{counter-increment:mk3s;content:counter(mk3s);display:inline-flex;align-items:center;justify-content:center;flex:none;width:22px;height:22px;border-radius:50%;background:var(--panel);color:var(--muted);font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;transition:background .15s,color .15s}.mk3 .mk2-f.is-next .mk2-l::before{background:var(--acc);color:var(--accink)}.mk3 .mk2-f.is-done .mk2-l::before{background:var(--ink);color:#fff}.mk3 .mk2-f.is-next select{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}.mk3 .mk2-saved a,.mk3 .mk2-ask a{display:inline-block;padding:12px 2px;margin:-12px 0}.mk3 .mk3-foryou{margin:0 0 20px !important;padding:14px 16px;border-radius:6px;background:#fff;border:1px solid var(--line);font-size:15px;line-height:1.5;color:var(--muted)}.mk3-foryou:empty{display:none}.mk3-foryou a{color:var(--ink);font-weight:600;text-decoration:underline;text-underline-offset:3px;display:inline-block;padding:10px 0;margin:-10px 0}.mk3 .mk2-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.mk3 .mk2-model{color:var(--ink)}.mk3-u{color:var(--muted)}.mk3 .mk3-facts{margin:0 0 28px;row-gap:20px}.mk3 .mk2-sec{padding-top:clamp(36px,5vw,72px);padding-bottom:clamp(36px,5vw,72px)}.mk3-facts h3{margin-bottom:6px}.mk3-inline{display:inline-block;color:var(--ink);font-weight:600;text-decoration:underline;text-underline-offset:3px;padding:10px 0;margin:-10px 0}.mk3-info h2{margin-bottom:24px}.mk3 .mk2-more{display:inline-flex;align-items:center;min-height:44px;padding:0}.mk3 .mk2-more-q a{display:inline-block;padding:12px 0;margin:-12px 0}@media (max-width:1000px){.mk3 .mk2-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media (max-width:760px){.mk3 .mk3-facts{gap:20px}}@media (max-width:520px){.mk3 h1{font-size:32px;letter-spacing:-.028em}.mk3 .mk2-hero{padding-top:20px}.mk3 .mk2-lead{font-size:16px}.mk3 .mk2-form{padding:14px}.mk3 .mk2-fields{gap:12px}.mk3 .mk2-s select{height:48px}}";
  function st(root) {
    var b = root.querySelector("#mk-b"), m = root.querySelector("#mk-m"), y = root.querySelector("#mk-y");
    if (!b || !m || !y) return;
    var fs = root.querySelectorAll(".mk2-f"), s = [b.value ? "is-done" : "is-next", !b.value ? "" : (m.value ? "is-done" : "is-next"), y.value ? "is-done" : ""];
    Array.prototype.forEach.call(fs, function (f, i) { f.classList.remove("is-next", "is-done"); if (s[i]) f.classList.add(s[i]); });
  }
  function foryou(root) {
    var fy = document.getElementById("mk3-foryou"); if (!fy) return;
    var s = null; try { s = JSON.parse(localStorage.getItem("mk_motor") || "null"); } catch (e) {}
    var b = root.querySelector("#mk-b"), m = root.querySelector("#mk-m"), go = root.querySelector("#mk-go");
    if (!s || !b || b.value !== s.b || m.value !== s.m || !go || go.disabled) { fy.textContent = ""; return; }
    if (fy.getAttribute("data-k") === JSON.stringify(s)) return;
    fy.setAttribute("data-k", JSON.stringify(s));
    fy.textContent = "Aşağıdaki örnekler farklı modeller içindir. ";
    var a = document.createElement("a"); a.href = "#mk-secici";
    a.textContent = [s.b, s.m, s.y].filter(Boolean).join(" ") + " için uygun setleri gör →";
    a.onclick = function (e) { e.preventDefault(); go.click(); };
    fy.appendChild(a);
  }
  function scan() {
    var r = document.querySelector(".mk3 #mk-secici"); if (!r || !r.querySelector("#mk-b")) return;
    if (!document.getElementById("mk3-css")) { var c = document.createElement("style"); c.id = "mk3-css"; c.textContent = CSS; document.head.appendChild(c); }
    if (!r.getAttribute("data-mk3")) {
      r.setAttribute("data-mk3", "1");
      r.addEventListener("change", function () { setTimeout(function () { st(r); }, 0); });
      r.addEventListener("click", function (e) { if (e.target && e.target.id === "mk-clr") setTimeout(function () { st(r); foryou(r); }, 0); });
    }
    st(r); foryou(r);
  }
  scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();
