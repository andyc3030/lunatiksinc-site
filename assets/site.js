/* Lunatiks corporate site behaviour.
   Measurement: elements carry data-event names from docs/sales/website-event-plan.md.
   track() hands them to assets/analytics.js, which is first-party and cookieless and
   does nothing at all until its ENDPOINT is set. See that file for why this is not
   Google Analytics (PECR Sch. A1 para 5, in force 5 February 2026). */
(function () {
  "use strict";

  function track(name) {
    var m = window.LunatiksMeasure;
    if (m && typeof m.send === "function") { m.send(name); }
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-event]") : null;
    if (el) track(el.getAttribute("data-event"));
  });

  /* Break-even calculator: hours per month = monthly support fee / internal cost per hour.
     Source: docs/sales/rate-card.md section 6. Fixed peg 2.00 BBD = 1.00 USD. */
  var calc = document.getElementById("breakeven");
  if (calc) {
    var fee = calc.querySelector("#fee");
    var cost = calc.querySelector("#cost");
    var cur = calc.querySelector("#cur");
    var out = calc.querySelector("#hours");
    var explain = calc.querySelector("#explain");
    var update = function () {
      var feeUsd = parseFloat(fee.value);
      var c = parseFloat(cost.value);
      if (!(feeUsd > 0) || !(c > 0)) {
        out.textContent = "--";
        explain.textContent = "Enter a support fee and a cost per hour above zero.";
        return;
      }
      var feeInCur = cur.value === "BBD" ? feeUsd * 2 : feeUsd;
      var hours = feeInCur / c;
      out.textContent = hours.toFixed(1);
      explain.textContent =
        (cur.value === "BBD" ? "USD " + feeUsd.toLocaleString() + " = BBD " + feeInCur.toLocaleString() + ". " : "") +
        cur.value + " " + feeInCur.toLocaleString() + " / " + cur.value + " " + c.toLocaleString() +
        " per hour = " + hours.toFixed(1) + " staff hours saved per month to break even.";
      track("calc_used");
    };
    [fee, cost, cur].forEach(function (el) { el.addEventListener("input", update); });
    update();
  }

  /* Forms are not connected to any service yet (TODO: founder to choose a processor). */
  document.querySelectorAll("form[data-unconnected]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;
      track(f.getAttribute("data-event-submit") || "form_submit");
      var msg = f.querySelector(".form-status");
      if (msg) {
        msg.hidden = false;
        msg.focus();
      }
    });
  });
})();
