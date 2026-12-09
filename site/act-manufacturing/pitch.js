/* Blackstone Tech demo pitch: banner + #get-this-website section. Added after React hydrates (in the DOM, not the HTML) so it never causes a hydration mismatch. Remove this script tag from the pages at launch. */
(function () {
  var BASE = 5500, MONTHLY = 299, ORDER_EMAIL = "marketing@blackstone-tech.co.za", WORKER = "https://mail.blackstone-tech.co.za/contact";
  var EXTRAS = [
    { id: "datasheets", name: "Datasheet library", desc: "Downloadable TDS and SDS PDFs on every product page.", once: 1200, month: 0 },
    { id: "enquiry", name: "Smart enquiry form", desc: "Pick a product range and application; the enquiry lands in your inbox with the details filled in.", once: 1200, month: 0 },
    { id: "manager", name: "Product manager", desc: "Add or edit products, specs and datasheets yourself, no developer needed.", once: 1500, month: 100 },
    { id: "gbp", name: "Google Business Profile", desc: "Set up and optimised so ACT shows on Google Maps and local search.", once: 750, month: 0 }
  ];
  function totals(sel) {
    var once = BASE, month = MONTHLY;
    EXTRAS.forEach(function (e) { if (sel.indexOf(e.id) > -1) { once += e.once; month += e.month; } });
    var deposit = Math.ceil(once / 2); // odd amounts round the deposit up
    return { once: once, month: month, deposit: deposit, balance: once - deposit };
  }
  window.__actPitchTotals = totals; // used by the test
  var R = function (n) { return "R" + n.toLocaleString("en-ZA").replace(/\s| /g, ","); };

  var css = "\
#bt-pill{position:fixed;left:12px;bottom:12px;z-index:9999;display:inline-flex;align-items:center;gap:8px;background:#111821;color:#eef2f6;border:1px solid #2b3540;font:600 12px/1.3 Inter,system-ui,sans-serif;padding:9px 14px;border-radius:999px;box-shadow:0 10px 30px -10px rgba(0,0,0,.6);text-decoration:none}\
#bt-pill b{color:#ff9a52;font-weight:700}\
#bt-pill:hover{border-color:#ff7a2f}\
#get-this-website{background:radial-gradient(60% 50% at 85% 0%,rgba(255,122,47,.14),transparent 70%),radial-gradient(50% 50% at 0% 100%,rgba(56,182,214,.10),transparent 70%),#07090d;color:#eef2f6;border-top:1px solid #232b34;padding:88px 20px 110px;font-family:Inter,system-ui,sans-serif;scroll-margin-top:80px}\
#get-this-website *{box-sizing:border-box}\
.btp-wrap{max-width:72rem;margin:0 auto}\
.btp-eyebrow{color:#ff7a2f;font:700 12px/1 Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase}\
.btp-h{font-family:var(--font-display),Inter,sans-serif;font-size:clamp(30px,4.4vw,48px);line-height:1.08;font-weight:700;margin:14px 0 12px;letter-spacing:-.02em}\
.btp-lead{color:#a7b2bd;max-width:42rem;font-size:17px;line-height:1.65;margin:0}\
.btp-grid{display:grid;gap:24px;margin-top:44px;align-items:start}\
@media(min-width:900px){.btp-grid{grid-template-columns:1.1fr .9fr}}\
.btp-card{background:#0c1015;border:1px solid #232b34;border-radius:22px;padding:28px;box-shadow:0 18px 40px -28px rgba(0,0,0,.9)}\
.btp-card h3{margin:0 0 16px;font:700 18px/1.3 var(--font-display),Inter,sans-serif}\
.btp-inc{list-style:none;margin:0;padding:0;display:grid;gap:10px;color:#cfd6de;font-size:15px}\
.btp-inc li{display:flex;gap:10px}\
.btp-inc li:before{content:'';flex:none;width:18px;height:18px;margin-top:2px;border-radius:50%;background:#241611 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%23ff7a2f' stroke-width='2.4'%3E%3Cpath d='M5 10.5l3.2 3L15 7'/%3E%3C/svg%3E\") center/12px no-repeat;border:1px solid #ff7a2f55}\
.btp-price{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin:22px 0 6px}\
.btp-price strong{font:700 34px/1 var(--font-display),Inter,sans-serif}\
.btp-price span{color:#a7b2bd}\
.btp-terms{color:#a7b2bd;font-size:14px;line-height:1.6;margin:0}\
.btp-x{display:flex;gap:14px;align-items:flex-start;padding:14px;border:1px solid #232b34;border-radius:16px;margin-bottom:10px;cursor:pointer;transition:border-color .2s,background .2s}\
.btp-x:hover{border-color:#3a4652}\
.btp-x input{margin-top:3px;width:18px;height:18px;accent-color:#ff7a2f;flex:none}\
.btp-x.on{border-color:#ff7a2f;background:#241611}\
.btp-x b{display:block;font-size:15px}\
.btp-x small{display:block;color:#a7b2bd;font-size:13px;line-height:1.5;margin-top:3px}\
.btp-x em{font-style:normal;color:#ff9a52;font-weight:600;font-size:13px;white-space:nowrap;margin-left:auto}\
.btp-label{display:block;font-size:13px;color:#a7b2bd;margin:16px 0 6px}\
.btp-in{width:100%;background:#07090d;color:#eef2f6;border:1px solid #2b3540;border-radius:12px;padding:12px 14px;font:15px Inter,sans-serif}\
.btp-in:focus{outline:2px solid #ff7a2f;outline-offset:1px}\
.btp-tot{margin-top:18px;padding-top:18px;border-top:1px solid #232b34}\
.btp-row{display:flex;justify-content:space-between;gap:12px;font-size:15px;margin:6px 0;color:#cfd6de}\
.btp-row.big{font-size:20px;font-weight:700;color:#eef2f6}\
.btp-split{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}\
.btp-split div{border:1px solid #232b34;border-radius:14px;padding:12px;font-size:12px;color:#a7b2bd}\
.btp-split strong{display:block;color:#eef2f6;font-size:17px;margin-top:4px}\
.btp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:18px;border:0;border-radius:999px;padding:15px 22px;background:#ff7a2f;color:#0b0d10;font:700 15px Inter,sans-serif;cursor:pointer;box-shadow:0 0 0 1px #ff7a2f40,0 20px 60px -18px #ff7a2f73;animation:btpGlow 3.2s ease-in-out infinite}\
.btp-btn:hover{background:#ff9a52}\
.btp-btn.alt{background:transparent;color:#eef2f6;border:1px solid #2b3540;box-shadow:none;animation:none;margin-top:10px}\
@keyframes btpGlow{50%{box-shadow:0 0 0 1px #ff7a2f60,0 20px 70px -10px #ff7a2fa0}}\
@media(prefers-reduced-motion:reduce){.btp-btn{animation:none}}\
.btp-msg{font-size:14px;color:#a7b2bd;margin:12px 0 0;min-height:1em}\
.btp-err{color:#ff9a52}";

  function build() {
    if (document.getElementById("get-this-website")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    var pill = document.createElement("a");
    pill.id = "bt-pill"; pill.href = "/act-manufacturing#get-this-website";
    pill.innerHTML = "Demo by Blackstone Tech · <b>Get this website →</b>";
    pill.addEventListener("click", function (e) {
      var s = document.getElementById("get-this-website");
      if (s) { e.preventDefault(); s.scrollIntoView({ behavior: "smooth" }); }
    });

    var sec = document.createElement("section");
    sec.id = "get-this-website"; sec.setAttribute("aria-labelledby", "btp-title");
    sec.innerHTML =
      '<div class="btp-wrap">' +
      '<p class="btp-eyebrow">Made for ACT Manufacturing</p>' +
      '<h2 class="btp-h" id="btp-title">Get this website</h2>' +
      '<p class="btp-lead">This is a working demo built by Blackstone Tech. Like it? We finish it with your photos, documents and final wording, connect it to act-manufacturing.com and keep it running for you.</p>' +
      '<div class="btp-grid">' +
      '<div class="btp-card"><h3>What\'s included</h3><ul class="btp-inc">' +
      '<li>This full site: home, about, three product ranges, quality assurance and contact</li>' +
      '<li>Your real photos, logo and wording, with up to two rounds of changes</li>' +
      '<li>Fast, secure hosting on act-manufacturing.com with SSL</li>' +
      '<li>Works on phones, tablets and desktops</li>' +
      '<li>Set up for Google search (titles, descriptions, business details)</li>' +
      '<li>Monthly care: updates, backups, small text and photo changes</li></ul>' +
      '<div class="btp-price"><strong>' + R(BASE) + '</strong><span>once-off</span><strong style="font-size:24px">+ ' + R(MONTHLY) + '</strong><span>per month</span></div>' +
      '<p class="btp-terms">Pay 50% to get started and 50% when your site goes live. Monthly care starts at launch.</p></div>' +
      '<div class="btp-card"><h3>Add extras</h3><div id="btp-extras"></div>' +
      '<label class="btp-label" for="btp-else">Looking for something else?</label>' +
      '<textarea class="btp-in" id="btp-else" rows="2" placeholder="e.g. a client login, an online price list…"></textarea>' +
      '<label class="btp-label" for="btp-name">Your name</label><input class="btp-in" id="btp-name" autocomplete="name">' +
      '<label class="btp-label" for="btp-contact">Email or phone</label><input class="btp-in" id="btp-contact" autocomplete="email">' +
      '<div class="btp-tot" aria-live="polite">' +
      '<div class="btp-row big"><span>Once-off</span><span id="btp-once"></span></div>' +
      '<div class="btp-row"><span>Monthly from launch</span><span id="btp-month"></span></div>' +
      '<div class="btp-split"><div>50% deposit to start<strong id="btp-dep"></strong></div><div>50% when your site goes live<strong id="btp-bal"></strong></div></div></div>' +
      '<button type="button" class="btp-btn" id="btp-order">I want this website →</button>' +
      '<p class="btp-msg" id="btp-msg" role="status"></p></div>' +
      '</div></div>';

    document.body.appendChild(sec);
    document.body.appendChild(pill);

    var box = sec.querySelector("#btp-extras");
    EXTRAS.forEach(function (e) {
      var l = document.createElement("label"); l.className = "btp-x";
      l.innerHTML = '<input type="checkbox" value="' + e.id + '"><span><b>' + e.name + '</b><small>' + e.desc + '</small></span><em>+' + R(e.once) + (e.month ? "<br>+" + R(e.month) + "/m" : "") + "</em>";
      box.appendChild(l);
    });
    function sel() { return [].slice.call(box.querySelectorAll("input:checked")).map(function (i) { return i.value; }); }
    function render() {
      var t = totals(sel());
      [].forEach.call(box.querySelectorAll(".btp-x"), function (l) { l.classList.toggle("on", l.querySelector("input").checked); });
      sec.querySelector("#btp-once").textContent = R(t.once);
      sec.querySelector("#btp-month").textContent = R(t.month) + "/m";
      sec.querySelector("#btp-dep").textContent = R(t.deposit);
      sec.querySelector("#btp-bal").textContent = R(t.balance);
    }
    box.addEventListener("change", render); render();

    var msg = sec.querySelector("#btp-msg");
    sec.querySelector("#btp-order").addEventListener("click", function () {
      var name = sec.querySelector("#btp-name").value.trim(), contact = sec.querySelector("#btp-contact").value.trim();
      if (!name || !contact) { msg.className = "btp-msg btp-err"; msg.textContent = "Please add your name and an email or phone number."; return; }
      var t = totals(sel()), picked = EXTRAS.filter(function (e) { return sel().indexOf(e.id) > -1; });
      var other = sec.querySelector("#btp-else").value.trim();
      var body = "Website order: ACT Manufacturing\n\nName: " + name + "\nContact: " + contact +
        "\n\nWebsite: " + R(BASE) + " + " + R(MONTHLY) + "/m" +
        "\nExtras: " + (picked.length ? picked.map(function (e) { return e.name + " (+" + R(e.once) + (e.month ? " + " + R(e.month) + "/m" : "") + ")"; }).join(", ") : "none") +
        (other ? "\nSomething else: " + other : "") +
        "\n\nTotal: " + R(t.once) + " once-off + " + R(t.month) + "/m" +
        "\nPayment: " + R(t.deposit) + " deposit to start, " + R(t.balance) + " when the site goes live";
      var isEmail = /@/.test(contact);
      msg.className = "btp-msg"; msg.textContent = "Sending…";
      fetch(WORKER, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: isEmail ? contact : "", phone: isEmail ? "" : contact, message: body, site: "ACT Manufacturing demo" }) })
        .then(function (r) { if (!r.ok) throw 0; msg.textContent = "Sent to Blackstone Tech. We'll be in touch shortly."; })
        .catch(function () {
          var href = "mailto:" + ORDER_EMAIL + "?subject=" + encodeURIComponent("Website order: ACT Manufacturing") + "&body=" + encodeURIComponent(body);
          msg.innerHTML = 'Couldn\'t send automatically. <a href="' + href + '" style="color:#ff9a52">Email your order to ' + ORDER_EMAIL + '</a> or <button type="button" id="btp-copy" style="background:none;border:0;color:#ff9a52;text-decoration:underline;cursor:pointer;font:inherit;padding:0">copy it</button>.';
          location.href = href;
          sec.querySelector("#btp-copy").onclick = function () { navigator.clipboard && navigator.clipboard.writeText(body); this.textContent = "copied"; };
        });
    });

    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { pill.style.display = en[0].isIntersecting ? "none" : ""; }).observe(sec);

    if (location.hash === "#get-this-website") setTimeout(function () { sec.scrollIntoView(); }, 300);
  }
  // wait until React has hydrated the page, then add the pitch
  function go() { setTimeout(build, 400); }
  if (document.readyState === "complete") go(); else window.addEventListener("load", go);
})();
