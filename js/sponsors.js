/* ============================================================
   SPONSORS SECTION — header reveal
   The logo marquee itself is pure CSS (see sponsors.css); this
   just fades the header in on scroll, same pattern as the other
   sections' js files.
   ============================================================ */
(function () {
  var header = document.querySelector(".sponsors-section .sponsors-header");
  if (!header) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    header.classList.add("in-view");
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
    { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.2 }
  );

  observer.observe(header);
})();
