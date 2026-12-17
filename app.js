/* =====================================================================
   WINJO DIGITAL — AIRPORT TRANSFERS & EXECUTIVE CHAUFFEUR TEMPLATE
   app.js · Renders content from site-config.js and runs the quote form.
   You shouldn't need to edit this file to launch a new client.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var B = C.business || {};
  var F = C.features || {};

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o && o[k] !== undefined ? o[k] : undefined; }, C);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Colours -> CSS variables ---------- */
  var colours = C.colours || {};
  Object.keys(colours).forEach(function (k) {
    document.documentElement.style.setProperty("--" + k, colours[k]);
  });

  /* ---------- Simple text bindings ---------- */
  $$("[data-cfg]").forEach(function (el) {
    var v = get(el.getAttribute("data-cfg"));
    if (v !== undefined && v !== null) el.textContent = v;
  });

  /* ---------- Links ---------- */
  $$("[data-phone]").forEach(function (a) { if (B.phoneDial) a.href = "tel:" + B.phoneDial; });
  $$("[data-email]").forEach(function (a) { if (B.email) a.href = "mailto:" + B.email; });
  var waBase = "https://wa.me/" + (B.whatsappIntl || "");
  $$("[data-whatsapp]").forEach(function (a) {
    a.href = waBase + "?text=" + encodeURIComponent("Hi " + (B.shortName || B.name || "") + ", I'd like a quote for an airport transfer.");
  });
  $$("[data-whatsapp-corporate]").forEach(function (a) {
    if (F.whatsapp !== false && B.whatsappIntl) {
      a.href = waBase + "?text=" + encodeURIComponent("Hi " + (B.shortName || B.name || "") + ", I'd like to open a corporate account.");
      a.target = "_blank"; a.rel = "noopener";
    }
  });

  /* ---------- Feature toggles ---------- */
  $$("[data-feature]").forEach(function (el) {
    if (F[el.getAttribute("data-feature")] === false) el.hidden = true;
  });

  /* ---------- Template notice ---------- */
  var notice = $("#template-notice");
  if (notice) {
    if (C.templateNotice && C.templateNotice.show === false) notice.hidden = true;
    if (C.templateNotice && C.templateNotice.text) $("#template-notice-text").textContent = C.templateNotice.text;
  }

  /* ---------- Hero photo ---------- */
  var heroImg = $("#hero-photo");
  if (heroImg && C.hero && C.hero.image) {
    heroImg.src = C.hero.image;
    if (C.hero.imageAlt) heroImg.alt = C.hero.imageAlt;
  }

  /* ---------- Hero points ---------- */
  var hp = $("#hero-points");
  if (hp && C.hero && C.hero.points) {
    hp.innerHTML = C.hero.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
  }

  /* ---------- Icons ---------- */
  var ICONS = {
    plane: '<svg viewBox="0 0 24 24"><path d="M21 15.5l-8-3V6.5a1.5 1.5 0 00-3 0v6l-8 3V17l8-2v4l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-4l8 2z"/></svg>',
    greet: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M12 15v5M8 20h8M7.5 8h9M7.5 11h6"/></svg>',
    shield: '<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };
  var ICONS_FILL = { plane: true };

  /* ---------- Trust bar ---------- */
  var tg = $("#trust-grid");
  if (tg && C.trustBar) {
    tg.innerHTML = C.trustBar.map(function (t) {
      var icon = ICONS[t.icon] || ICONS.shield;
      if (ICONS_FILL[t.icon]) icon = icon.replace("<svg ", '<svg style="fill:var(--gold);stroke:none" ');
      return '<div class="trust-item"><div class="trust-icon">' + icon + '</div><div><strong>' + esc(t.label) +
        "</strong><span>" + esc(t.note) + "</span></div></div>";
    }).join("");
  }

  /* ---------- Vehicle SVGs (inline, no images) ---------- */
  function wheel(cx) {
    return '<circle cx="' + cx + '" cy="86" r="14" fill="#0B0E14" stroke="#D4AF37" stroke-width="3"/>' +
      '<circle cx="' + cx + '" cy="86" r="5" fill="#D4AF37"/>';
  }
  var VEHICLES = {
    saloon: '<svg viewBox="0 0 320 110" role="img" aria-label="Executive saloon silhouette">' +
      '<path d="M18 80 C18 66 30 60 52 58 L92 54 L128 32 C136 27 146 25 160 25 L206 25 C220 25 232 30 242 40 L262 56 C286 58 302 64 302 78 L302 86 L18 86 Z" fill="#1C2230" stroke="#D4AF37" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M104 52 L132 36 C138 32 146 31 156 31 L168 31 L168 52 Z" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<path d="M176 31 L204 31 C216 31 226 35 234 44 L242 52 L176 52 Z" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<path d="M172 54 L172 82" stroke="#D4AF37" stroke-width="1.2" opacity=".6"/>' +
      '<rect x="20" y="70" width="14" height="5" rx="2" fill="#F4F6F9" opacity=".8"/>' +
      wheel(84) + wheel(240) + '</svg>',
    mpv: '<svg viewBox="0 0 320 110" role="img" aria-label="Luxury MPV silhouette">' +
      '<path d="M22 84 L22 46 C22 32 32 24 48 24 L236 24 C252 24 264 30 274 42 L296 64 C302 70 302 78 302 84 L302 88 L22 88 Z" fill="#1C2230" stroke="#D4AF37" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M34 50 L34 40 C34 34 38 32 44 32 L78 32 L78 50 Z" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<rect x="86" y="32" width="46" height="18" rx="2" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<rect x="140" y="32" width="46" height="18" rx="2" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<rect x="194" y="32" width="42" height="18" rx="2" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<path d="M244 32 L252 32 C258 34 264 40 270 48 L274 50 L244 50 Z" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<path d="M190 54 L190 84" stroke="#D4AF37" stroke-width="1.2" opacity=".6"/>' +
      wheel(78) + wheel(246) + '</svg>',
    electric: '<svg viewBox="0 0 320 110" role="img" aria-label="Electric executive car silhouette">' +
      '<path d="M18 80 C18 68 30 62 52 60 L96 56 L140 30 C150 24 162 22 176 22 L204 22 C222 22 236 30 248 42 L266 57 C288 59 302 65 302 78 L302 86 L18 86 Z" fill="#1C2230" stroke="#D4AF37" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M110 54 L142 34 C150 30 160 28 172 28 L184 28 L184 54 Z" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<path d="M192 28 L204 28 C218 28 230 34 240 45 L248 54 L192 54 Z" fill="#2B3447" stroke="#D4AF37" stroke-width="1.5"/>' +
      '<path d="M166 60 L156 74 L166 74 L162 84 L178 68 L168 68 L172 60 Z" fill="#D4AF37"/>' +
      '<rect x="20" y="70" width="14" height="4" rx="2" fill="#F4F6F9" opacity=".8"/>' +
      wheel(84) + wheel(240) + '</svg>'
  };
  var PERSON = '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/></svg>';
  var CASE = '<svg viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V4h6v3M9 11v5M15 11v5"/></svg>';
  var BAG = '<svg viewBox="0 0 24 24"><path d="M6 9h12l1 11H5z"/><path d="M9 9V6a3 3 0 016 0v3"/></svg>';

  /* ---------- Fleet ---------- */
  var fg = $("#fleet-grid");
  if (fg && C.fleet) {
    fg.innerHTML = C.fleet.map(function (v) {
      return '<article class="fleet-card">' +
        '<div class="fleet-visual">' + (v.image
          ? '<img src="' + esc(v.image) + '" alt="' + esc(v.imageAlt || v.name) + '" width="1600" height="900" loading="lazy" decoding="async">'
          : (VEHICLES[v.type] || VEHICLES.saloon)) + "</div>" +
        '<div class="fleet-body">' +
        "<h3>" + esc(v.name) + "</h3>" +
        (v.example ? '<p class="fleet-example">' + esc(v.example) + "</p>" : "") +
        '<p class="desc">' + esc(v.desc) + "</p>" +
        '<div class="capacity">' +
        '<span class="badge">' + PERSON + "Up to " + esc(v.passengers) + " passengers</span>" +
        '<span class="badge">' + CASE + esc(v.suitcases) + " suitcases</span>" +
        (v.handLuggage ? '<span class="badge">' + BAG + esc(v.handLuggage) + " cabin bags</span>" : "") +
        "</div>" +
        '<ul class="fleet-features">' + (v.features || []).map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        '<a class="btn btn-outline" href="#quote" data-vehicle="' + esc(v.name) + '">Quote This Vehicle</a>' +
        "</div></article>";
    }).join("");
  }

  /* ---------- Routes ---------- */
  var rn = $("#routes-note");
  if (rn && C.routesNote) rn.textContent = C.routesNote;
  var rg = $("#routes-grid");
  if (rg && C.routes) {
    rg.innerHTML = C.routes.map(function (r) {
      return '<article class="route-card">' +
        '<div class="route-path"><span class="dot"></span><span class="line"></span>' + ICONS.plane.replace("<svg ", '<svg style="fill:var(--gold)" ') + "</div>" +
        '<div class="route-names"><span>' + esc(r.from) + "</span><span>" + esc(r.to) + "</span></div>" +
        '<div class="route-meta"><small>' + esc(r.time) + '</small><span class="route-fare">' + esc(r.fare) + "</span></div>" +
        '<a href="#quote" data-route-to="' + esc(r.to) + '" data-route-from="' + esc(r.from) + '">Get an exact quote →</a>' +
        "</article>";
    }).join("");
  }

  /* ---------- Process ---------- */
  var pg = $("#process-grid");
  if (pg && C.process) {
    pg.innerHTML = C.process.map(function (s, i) {
      return '<li class="process-step"><span class="num">0' + (i + 1) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>";
    }).join("");
  }

  /* ---------- Corporate ---------- */
  var cb = $("#corporate-benefits");
  if (cb && C.corporate && C.corporate.benefits) {
    cb.innerHTML = C.corporate.benefits.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("");
  }

  /* ---------- Reviews ---------- */
  var rvn = $("#reviews-note");
  if (rvn && C.reviewsNote) rvn.textContent = C.reviewsNote;
  var rv = $("#reviews-grid");
  if (rv && C.reviews) {
    rv.innerHTML = C.reviews.map(function (r) {
      var n = Math.max(0, Math.min(5, r.rating || 5));
      return '<figure class="review-card"><div class="stars" aria-label="' + n + ' out of 5 stars">' + "★".repeat(n) + "☆".repeat(5 - n) + "</div>" +
        "<blockquote>“" + esc(r.text) + "”</blockquote>" +
        "<figcaption><strong>" + esc(r.name) + "</strong><span>" + esc(r.trip) + "</span></figcaption></figure>";
    }).join("");
  }

  /* ---------- Areas ---------- */
  function pills(sel, arr) {
    var el = $(sel);
    if (el && arr) el.innerHTML = arr.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");
  }
  pills("#airports-list", C.airportsCovered);
  pills("#areas-list", C.areas);

  /* ---------- FAQ ---------- */
  var fl = $("#faq-list");
  if (fl && C.faq) {
    fl.innerHTML = C.faq.map(function (f) {
      return '<details class="faq-item"><summary>' + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
    }).join("");
    var ld = $("#ld-faq");
    if (ld) {
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: C.faq.map(function (f) {
          return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } };
        })
      });
    }
  }

  /* ---------- Footer year ---------- */
  var yr = $("#year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var toggle = $("#nav-toggle"), nav = $("#nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  /* =====================================================================
     QUOTE FORM
     ===================================================================== */
  var form = $("#quote-form");
  if (!form) return;
  var QF = C.quoteForm || {};

  function fillSelect(sel, items, placeholder) {
    var el = $(sel);
    if (!el) return;
    el.innerHTML = (placeholder ? '<option value="">' + esc(placeholder) + "</option>" : "") +
      items.map(function (i) { return '<option value="' + esc(i.value) + '">' + esc(i.label) + "</option>"; }).join("");
  }
  fillSelect("#airport", (QF.airports || []).map(function (a) { return { value: a, label: a }; }), "Choose an airport");
  fillSelect("#vehicle", [{ value: "No preference", label: "No preference" }].concat((QF.vehicles || []).map(function (v) { return { value: v, label: v }; })));
  var nums = function (max, zero) {
    var out = [];
    for (var i = zero ? 0 : 1; i <= max; i++) out.push({ value: String(i), label: String(i) });
    return out;
  };
  fillSelect("#passengers", nums(8, false));
  fillSelect("#luggage", nums(8, true));

  // Default date = tomorrow
  var dateEl = $("#date");
  var today = new Date();
  var iso = function (d) { return d.toISOString().slice(0, 10); };
  if (dateEl) {
    dateEl.min = iso(today);
    var tmr = new Date(today.getTime() + 86400000);
    dateEl.value = iso(tmr);
  }

  var journeyInputs = $$('input[name="journey"]');
  function isReturn() { return (form.elements.journey.value === "Return"); }
  function syncConditional() {
    $("#return-wrap").hidden = !isReturn();
    var ap = $("#airport").value;
    $("#custom-dest-wrap").hidden = !/custom|other/i.test(ap);
  }
  journeyInputs.forEach(function (r) { r.addEventListener("change", syncConditional); });
  $("#airport").addEventListener("change", syncConditional);
  syncConditional();

  function showStep(n) {
    $$(".form-step").forEach(function (s) { s.classList.toggle("is-active", s.getAttribute("data-step") === String(n)); });
    $$("[data-step-dot]").forEach(function (d) {
      var i = Number(d.getAttribute("data-step-dot"));
      d.classList.toggle("is-active", i === n);
      d.classList.toggle("is-done", i < n);
    });
    if (n === 3) renderSummary();
  }

  function err(step, msg) {
    var e = $('[data-error-for="' + step + '"]');
    if (e) e.textContent = msg || "";
  }

  function validate(step) {
    var f = form.elements;
    if (step === 1) {
      if (!f.pickup.value.trim()) { err(1, "Please enter your pickup postcode or address."); f.pickup.focus(); return false; }
      if (!f.airport.value) { err(1, "Please choose your destination airport."); f.airport.focus(); return false; }
      if (/custom|other/i.test(f.airport.value) && !f.customDest.value.trim()) { err(1, "Please tell us where you're going."); f.customDest.focus(); return false; }
    }
    if (step === 2) {
      if (!f.date.value) { err(2, "Please choose a pickup date."); f.date.focus(); return false; }
      if (!f.time.value) { err(2, "Please choose a pickup time."); f.time.focus(); return false; }
      if (isReturn() && !f.returnDate.value) { err(2, "Please choose a return date."); f.returnDate.focus(); return false; }
    }
    if (step === 3) {
      if (!f.name.value.trim()) { err(3, "Please enter your name."); f.name.focus(); return false; }
      if (f.phone.value.replace(/\D/g, "").length < 10) { err(3, "Please enter a valid mobile number."); f.phone.focus(); return false; }
    }
    err(step, "");
    return true;
  }

  $$("[data-next]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = Number(b.getAttribute("data-next"));
      if (validate(next - 1)) showStep(next);
    });
  });
  $$("[data-back]").forEach(function (b) {
    b.addEventListener("click", function () { showStep(Number(b.getAttribute("data-back"))); });
  });

  function ukDate(v) {
    if (!v) return "";
    var p = v.split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : v;
  }

  function collect() {
    var f = form.elements;
    var dest = /custom|other/i.test(f.airport.value) ? f.customDest.value.trim() : f.airport.value;
    var rows = [
      ["Journey", f.journey.value],
      ["Pickup", f.pickup.value.trim()],
      ["Destination", dest],
      ["Date & time", (ukDate(f.date.value) + " " + f.time.value).trim()]
    ];
    if (isReturn()) rows.push(["Return", (ukDate(f.returnDate.value) + " " + f.returnTime.value).trim()]);
    rows.push(["Passengers", f.passengers.value]);
    rows.push(["Suitcases", f.luggage.value]);
    rows.push(["Vehicle", f.vehicle.value]);
    if (f.flight.value.trim()) rows.push(["Flight no.", f.flight.value.trim().toUpperCase()]);
    if (f.name.value.trim()) rows.push(["Name", f.name.value.trim()]);
    if (f.phone.value.trim()) rows.push(["Mobile", f.phone.value.trim()]);
    if (f.email.value.trim()) rows.push(["Email", f.email.value.trim()]);
    return rows;
  }

  function renderSummary() {
    $("#summary-list").innerHTML = collect().map(function (r) {
      return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>";
    }).join("");
  }
  form.addEventListener("input", function () {
    if ($('.form-step[data-step="3"]').classList.contains("is-active")) renderSummary();
  });

  function ukDateIso(v) { return ukDate(v); }

  function payload() {
    var f = form.elements;
    var dest = /custom|other/i.test(f.airport.value) ? f.customDest.value.trim() : f.airport.value;
    return {
      _hp: f._hp ? f._hp.value : "",
      journey: f.journey.value,
      pickup: f.pickup.value.trim(),
      destination: dest,
      date: ukDateIso(f.date.value),
      time: f.time.value,
      returnDate: isReturn() ? ukDateIso(f.returnDate.value) : "",
      returnTime: isReturn() ? f.returnTime.value : "",
      passengers: f.passengers.value,
      luggage: f.luggage.value,
      vehicle: f.vehicle.value,
      flight: f.flight.value.trim().toUpperCase(),
      name: f.name.value.trim(),
      phone: f.phone.value.trim(),
      email: f.email.value.trim()
    };
  }

  function whatsappUrl() {
    var lines = ["*Airport Transfer Quote Request*", ""].concat(collect().map(function (r) { return r[0] + ": " + r[1]; }));
    lines.push("", "Sent from " + (B.name || "the website"));
    return waBase + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function checkAllSteps() {
    if (!validate(1)) { showStep(1); return false; }
    if (!validate(2)) { showStep(2); return false; }
    if (!validate(3)) { showStep(3); return false; }
    return true;
  }

  function status(kind, html) {
    var el = $("#quote-status");
    if (!el) return;
    el.hidden = !html;
    el.className = "quote-status" + (kind ? " is-" + kind : "");
    el.innerHTML = html || "";
  }

  function fallbackLinks() {
    var bits = [];
    if (B.phoneDial) bits.push('<a href="tel:' + esc(B.phoneDial) + '">Call ' + esc(B.phone) + "</a>");
    if (F.whatsapp !== false && B.whatsappIntl) bits.push('<a href="' + esc(whatsappUrl()) + '" target="_blank" rel="noopener">Send via WhatsApp</a>');
    return bits.length ? '<div class="quote-status-links">' + bits.join("") + "</div>" : "";
  }

  var waBtn = $("#quote-whatsapp");
  if (waBtn) {
    waBtn.addEventListener("click", function () {
      if (!checkAllSteps()) return;
      window.open(whatsappUrl(), "_blank", "noopener");
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!checkAllSteps()) return;
    var btn = $("#quote-submit");
    var label = btn.querySelector("span");
    var original = label ? label.textContent : "";
    btn.disabled = true;
    if (label) label.textContent = "Sending…";
    status("", "");

    fetch(QF.endpoint || "/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload())
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok && data.ok, data: data }; });
    }).then(function (r) {
      if (r.ok) {
        status("success", "<strong>" + esc(QF.successTitle || "Thank you — your quote request has been received.") + "</strong><span>" +
          esc(QF.successText || "We'll confirm your fixed fare shortly.") + "</span>" + fallbackLinks());
        form.reset();
      } else {
        var msg = (r.data && r.data.errors && r.data.errors.join(" ")) || (r.data && r.data.error) || "Sorry, we couldn't send your request.";
        status("error", "<strong>" + esc(msg) + "</strong>" + fallbackLinks());
      }
    }).catch(function () {
      status("error", "<strong>Sorry, we couldn't send your request. Please call or WhatsApp us.</strong>" + fallbackLinks());
    }).then(function () {
      btn.disabled = false;
      if (label) label.textContent = original;
    });
  });

  // Pre-fill vehicle / destination from fleet & route cards
  document.addEventListener("click", function (e) {
    var v = e.target.closest("[data-vehicle]");
    if (v) {
      var sel = $("#vehicle");
      Array.prototype.forEach.call(sel.options, function (o) { if (o.value === v.getAttribute("data-vehicle")) sel.value = o.value; });
    }
    var r = e.target.closest("[data-route-to]");
    if (r) {
      $("#pickup").value = r.getAttribute("data-route-from");
      var to = r.getAttribute("data-route-to").toLowerCase().split(" ")[0];
      var ap = $("#airport");
      Array.prototype.forEach.call(ap.options, function (o) { if (o.value.toLowerCase().indexOf(to) !== -1) ap.value = o.value; });
      syncConditional();
    }
  });
})();
