/* ============================================================
   VENUE SECTION — scroll reveal
   Toggles .in-view on each .venue-reveal element as it enters the
   viewport. Same pattern as js/timeline.js and js/speakers.js.
   ============================================================ */
(function () {
  var els = document.querySelectorAll(".venue-section .venue-reveal");
  if (!els.length) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    els.forEach(function (el) { el.classList.add("in-view"); });
    return;
  }

  if (!("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in-view"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.2
    }
  );

  els.forEach(function (el) { observer.observe(el); });
})();
