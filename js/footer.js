/* ============================================================
   FOOTER — newsletter form + dynamic copyright year
   No backend wired up: swap the fetch() stub below for a real
   endpoint (Mailchimp, Google Sheets, your own API, etc.) when
   one exists. Until then it just confirms the email looks valid
   and shows a friendly inline message.
   ============================================================ */
(function () {
  var yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var form = document.getElementById("footer-newsletter-form");
  if (!form) return;

  var input = form.querySelector("input[type='email']");
  var button = form.querySelector("button");
  var msg = document.getElementById("footer-form-msg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = (input.value || "").trim();
    var isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      msg.textContent = "Please enter a valid email address.";
      msg.classList.add("is-success");
      return;
    }

    button.disabled = true;
    msg.classList.remove("is-success");
    msg.textContent = "Subscribing…";

    // ---- swap this stub for a real subscribe endpoint ----
    setTimeout(function () {
      msg.textContent = "Thanks — you're on the list!";
      form.reset();
      button.disabled = false;
    }, 500);
  });
})();
