/* ============================================================
   TIMELINE SECTION — scroll reveal
   Toggles .in-view on each .tl-row as it enters the viewport.
   The actual "slide in from left / slide in from right" motion
   lives in css/timeline.css (.tl-left / .tl-right transforms);
   this script only decides *when* that transition fires.
   ============================================================ */
(function () {
  var rows = document.querySelectorAll(".timeline-section .tl-row");
  if (!rows.length) return;

  // Respect reduced-motion users: just show everything, no observer needed.
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    rows.forEach(function (row) { row.classList.add("in-view"); });
    return;
  }

  if (!("IntersectionObserver" in window)) {
    rows.forEach(function (row) { row.classList.add("in-view"); });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target); // reveal once, don't re-trigger on scroll-up
        }
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.25
    }
  );

  rows.forEach(function (row) { observer.observe(row); });
})();
