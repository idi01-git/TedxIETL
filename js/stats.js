/* ============================================================
   STATS SECTION — scroll reveal + count-up
   Toggles .in-view on each .stat-item as it enters the viewport
   (css/stats.css handles the fade/slide via the --i stagger delay,
   set inline on each .stat-item, same pattern as the timeline).
   Also animates each .stat-number from 0 up to its data-target
   value once the section comes into view.
   ============================================================ */
(function () {
  var items = document.querySelectorAll(".stats-section .stat-item");
  if (!items.length) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function formatNumber(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function setFinalValue(numEl) {
    var target = parseFloat(numEl.getAttribute("data-target") || "0");
    var accent = numEl.querySelector(".accent");
    numEl.firstChild.textContent = formatNumber(target);
    if (accent) accent.textContent = numEl.getAttribute("data-suffix") || "";
  }

  // Respect reduced-motion / missing IntersectionObserver support:
  // just show the real numbers immediately, no animation.
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (item) {
      item.classList.add("in-view");
      var numEl = item.querySelector(".stat-number");
      if (numEl) setFinalValue(numEl);
    });
    return;
  }

  function animateCount(numEl) {
    var target = parseFloat(numEl.getAttribute("data-target") || "0");
    var suffix = numEl.getAttribute("data-suffix") || "";
    var accent = numEl.querySelector(".accent");
    if (accent) accent.textContent = suffix;

    var duration = 1400; // ms
    var start = null;

    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

      numEl.firstChild.textContent = formatNumber(target * eased);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        numEl.firstChild.textContent = formatNumber(target);
      }
    }
    requestAnimationFrame(tick);
  }

  // Zero the numbers out up front so there's no flash of the final
  // value before the count-up starts. The real numbers stay in the
  // HTML as a no-JS / crawler fallback (this only runs once JS is live).
  items.forEach(function (item) {
    var numEl = item.querySelector(".stat-number");
    if (numEl) numEl.firstChild.textContent = "0";
  });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");

          var numEl = entry.target.querySelector(".stat-number");
          if (numEl && !numEl.dataset.animated) {
            numEl.dataset.animated = "true";
            animateCount(numEl);
          }
          observer.unobserve(entry.target); // reveal + count up once only
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.3
    }
  );

  items.forEach(function (item) { observer.observe(item); });
})();
