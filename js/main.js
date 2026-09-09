(function () {
  if (!window.Lenis || !window.gsap || !window.ScrollTrigger) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var lenis = new Lenis({
    duration: 1.2,
    easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
    smooth: true,
    direction: "vertical",
    gestureDirection: "vertical",
    mouseMultiplier: 1,
    smoothTouch: true,
    infinite: false
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ overwrite: "auto" });

  var scroller = document.documentElement;
  ScrollTrigger.scrollerProxy(scroller, {
    scrollTop: function (value) {
      if (arguments.length) {
        lenis.scrollTo(value, { duration: 1.2, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
      }
      return window.pageYOffset || document.documentElement.scrollTop;
    },
    getBoundingClientRect: function () {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: scroller.style.transform ? "transform" : "fixed"
  });

  lenis.on("scroll", ScrollTrigger.update);
  ScrollTrigger.addEventListener("refresh", function () { lenis.update(); });
  requestAnimationFrame(function () { ScrollTrigger.refresh(); });

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      var hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      var target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, {
        offset: -84,
        duration: 1.2,
        easing: function (t) { return 1 - Math.pow(1 - t, 3); }
      });
    });
  });

  if (!reduceMotion) {
    gsap.from(".hero-title .line", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
      delay: 0.2
    });

    gsap.from([".hero-sub", ".hero-tags", ".hero-cta", ".scroll-indicator"], {
      y: 24,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      delay: 0.8
    });

    gsap.to(".scroll-indicator", {
      y: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      duration: 1.5,
      delay: 1.2
    });

    gsap.utils.toArray(".speakers-section .speaker-card").forEach(function (card) {
      gsap.from(card, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none none"
        }
      });
    });

    gsap.utils.toArray(".timeline-section .tl-row").forEach(function (row) {
      gsap.from(row, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: row,
          start: "top 90%",
          toggleActions: "play none none none"
        }
      });
    });

    gsap.utils.toArray(".stats-section .stat-item").forEach(function (item) {
      gsap.from(item, {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 90%",
          toggleActions: "play none none none"
        }
      });
    });

    gsap.utils.toArray(".venue-section .venue-reveal, .sponsors-section, .footer").forEach(function (element) {
      gsap.from(element, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          toggleActions: "play none none none"
        }
      });
    });
  }
})();
