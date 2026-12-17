(function () {
  "use strict";

  var config = window.PATTAYA_CONFIG || {};
  var bookingEmail = config.bookingEmail || "hello@pattayapulse.com";
  var bookingAid = (config.bookingAid || "").trim();

  /* Affiliate tagging: only Booking.com has a confirmed AID parameter format.
     Add your AID in site-config.js to tag stay links automatically. */
  if (bookingAid) {
    document.querySelectorAll('a[data-affiliate="booking"]').forEach(function (link) {
      try {
        var url = new URL(link.href, window.location.href);
        url.searchParams.set("aid", bookingAid);
        link.href = url.toString();
      } catch (error) {
        /* Leave the direct link if the URL cannot be parsed. */
      }
    });
  }

  var affiliateStatus = document.querySelector("[data-affiliate-status]");
  if (affiliateStatus) {
    affiliateStatus.textContent = bookingAid
      ? "Affiliate links active: Booking.com AID set in site-config.js."
      : "Direct links only. No Booking.com AID is set in site-config.js.";
  }

  /* Listing filters */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var filterItems = Array.prototype.slice.call(document.querySelectorAll(".listing-card, .listing-feature"));

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (item) {
        item.setAttribute("aria-pressed", item === button ? "true" : "false");
      });
      filterItems.forEach(function (item) {
        var show = filter === "all" || item.getAttribute("data-category") === filter;
        item.hidden = !show;
      });
    });
  });

  /* Booking request form: validates locally, then opens a prefilled email. */
  var form = document.getElementById("booking-form");
  var formError = document.getElementById("form-error");
  var formStatus = document.getElementById("form-status");
  var submitButton = form ? form.querySelector('button[type="submit"]') : null;

  function showError(message) {
    if (!formError) return;
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearError() {
    if (!formError) return;
    formError.hidden = true;
    formError.textContent = "";
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      clearError();
      if (formStatus) {
        formStatus.hidden = true;
        formStatus.textContent = "";
      }

      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var checkin = form.elements.checkin.value;
      var checkout = form.elements.checkout.value;
      var pax = form.elements.pax.value;
      var interests = Array.prototype.slice.call(form.querySelectorAll('input[name="interests"]:checked')).map(function (item) {
        return item.value;
      });
      var budget = form.elements.budget.value;
      var notes = form.elements.notes.value.trim();

      var firstInvalid = null;

      function mark(field, valid, message) {
        if (valid) {
          field.removeAttribute("aria-invalid");
          field.removeAttribute("title");
        } else {
          field.setAttribute("aria-invalid", "true");
          field.setAttribute("title", message);
          if (!firstInvalid) firstInvalid = field;
        }
      }

      mark(form.elements.name, name.length > 0, "Enter your name.");
      mark(form.elements.email, /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), "Enter a valid email address.");
      mark(form.elements.checkin, !!checkin, "Choose a check-in date.");
      mark(form.elements.checkout, !!checkout, "Choose a check-out date.");
      if (checkin && checkout && checkout <= checkin) {
        mark(form.elements.checkout, false, "Check-out must be after check-in.");
      }

      if (firstInvalid) {
        showError("Please fix the highlighted field before opening your email app.");
        firstInvalid.focus();
        return;
      }

      if (!interests.length) {
        showError("Choose at least one thing you want to do.");
        var firstInterest = form.querySelector('input[name="interests"]');
        if (firstInterest) firstInterest.focus();
        return;
      }

      var lines = [
        "Pattaya visit plan request",
        "",
        "Name: " + name,
        "Email: " + email,
        "Check-in: " + checkin,
        "Check-out: " + checkout,
        "Party size: " + pax,
        "Interests: " + interests.join(", "),
        "Budget per day: " + budget,
        "Notes: " + (notes || "—")
      ];

      var subject = "Pattaya visit plan request - " + name;
      var mailto = "mailto:" + encodeURIComponent(bookingEmail) +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Opening your email app…";
      }

      if (formStatus) {
        formStatus.hidden = false;
        formStatus.textContent = "If your email app did not open, check your default mail app or email the address in site-config.js.";
      }

      window.location.href = mailto;
    });
  }

  /* Quick trip math */
  var daysInput = document.getElementById("days");
  var paxInput = document.getElementById("pax-calc");
  var styleInput = document.getElementById("style");
  var calcRange = document.getElementById("calc-range");
  var calcNote = document.getElementById("calc-note");
  var calcReset = document.getElementById("calc-reset");

  var budgets = {
    budget: { min: 1000, max: 1500, label: "Budget" },
    mid: { min: 2000, max: 4500, label: "Mid-range" },
    comfort: { min: 5000, max: 10000, label: "Comfort" }
  };

  var numberFormat = new Intl.NumberFormat("en-US");

  function updateCalculator() {
    if (!daysInput || !paxInput || !styleInput || !calcRange || !calcNote) return;

    var days = Math.max(1, Math.min(30, parseInt(daysInput.value, 10) || 3));
    var pax = Math.max(1, Math.min(20, parseInt(paxInput.value, 10) || 2));
    var style = budgets[styleInput.value] || budgets.mid;

    var min = style.min * days * pax;
    var max = style.max * days * pax;

    calcRange.textContent = "THB " + numberFormat.format(min) + "–" + numberFormat.format(max);
    calcNote.textContent = "for " + pax + (pax === 1 ? " person" : " people") +
      " / " + days + (days === 1 ? " day" : " days") + ", " + style.label.toLowerCase() +
      " (per person, before flights, alcohol and shopping).";

    daysInput.value = days;
    paxInput.value = pax;
  }

  if (daysInput && paxInput && styleInput) {
    daysInput.addEventListener("input", updateCalculator);
    paxInput.addEventListener("input", updateCalculator);
    styleInput.addEventListener("change", updateCalculator);
  }

  if (calcReset) {
    calcReset.addEventListener("click", function () {
      daysInput.value = 3;
      paxInput.value = 2;
      styleInput.value = "mid";
      updateCalculator();
    });
  }

  updateCalculator();
})();