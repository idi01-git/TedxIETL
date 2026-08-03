/* ============================================================
   SPEAKERS SECTION — scroll reveal
   Toggles .in-view on each .speaker-card as it enters the viewport,
   staggered via the --i custom property set inline on each card.
   Same pattern as js/timeline.js.
   ============================================================ */
(function () {
  var cards = document.querySelectorAll(".speakers-section .speaker-card");
  if (!cards.length) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    cards.forEach(function (card) { card.classList.add("in-view"); });
    return;
  }

  if (!("IntersectionObserver" in window)) {
    cards.forEach(function (card) { card.classList.add("in-view"); });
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

  cards.forEach(function (card) { observer.observe(card); });
})();
