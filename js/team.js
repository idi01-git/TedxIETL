(function () {
  'use strict';

  // Navigation burger menu toggle
  var burger = document.querySelector('.nav-burger');
  var links = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });

    links.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3D Magnetic Tilt Effect for Figma Licensee Cards
  var figmaCards = document.querySelectorAll('.figma-reference-card');
  if (figmaCards.length > 0 && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    figmaCards.forEach(function (figmaCard) {
      var isHovered = false;
      var rafId = null;
      var targetRotateX = 0;
      var targetRotateY = 0;
      var currentRotateX = 0;
      var currentRotateY = 0;

      figmaCard.addEventListener('mouseenter', function () {
        isHovered = true;
        if (!rafId) rafId = requestAnimationFrame(updateTilt);
      });

      figmaCard.addEventListener('mousemove', function (e) {
        var rect = figmaCard.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;

        // Subtle tilt: up to 5 degrees
        targetRotateX = ((centerY - y) / centerY) * 5;
        targetRotateY = ((x - centerX) / centerX) * 5;
      });

      figmaCard.addEventListener('mouseleave', function () {
        isHovered = false;
        targetRotateX = 0;
        targetRotateY = 0;
      });

      function updateTilt() {
        currentRotateX += (targetRotateX - currentRotateX) * 0.12;
        currentRotateY += (targetRotateY - currentRotateY) * 0.12;

        var transformStr = 'perspective(1000px) rotateX(' + currentRotateX.toFixed(2) + 'deg) rotateY(' + currentRotateY.toFixed(2) + 'deg)';
        if (isHovered) {
          transformStr += ' translateY(-4px)';
        }
        figmaCard.style.transform = transformStr;

        if (isHovered || Math.abs(currentRotateX) > 0.05 || Math.abs(currentRotateY) > 0.05) {
          rafId = requestAnimationFrame(updateTilt);
        } else {
          figmaCard.style.transform = '';
          rafId = null;
        }
      }
    });
  }



  // Carousel arrow scroll for department cards
  var carouselBtns = document.querySelectorAll('.carousel-arrow');
  carouselBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-target');
      if (!targetId) return;
      var carousel = document.getElementById(targetId);
      if (carousel) {
        var isPrev = btn.classList.contains('prev-btn');
        var scrollAmount = 300;
        if (isPrev) {
          if (carousel.scrollLeft <= 10) {
            var maxScroll = carousel.scrollWidth - carousel.clientWidth;
            carousel.scrollTo({ left: maxScroll, behavior: 'smooth' });
          } else {
            carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
          }
        } else {
          var maxScroll = carousel.scrollWidth - carousel.clientWidth;
          if (carousel.scrollLeft >= maxScroll - 20) {
            carousel.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
          }
        }
      }
    });
  });

  // Dynamic copyright year
  var yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ==========================================================================
  // CACHE & PRELOAD TEAM IMAGES
  // Pre-caches in CacheStorage and decodes in GPU memory for instant 0ms loads
  // ==========================================================================
  var TEAM_IMAGES = [
    'assets/Team Members/Sumit Bw.png',
    'assets/Team Members/Sumit Clr.png',
    'assets/Team Members/Aditya Bw.png',
    'assets/Team Members/Adittya Bhargav Clr.png',
    'assets/Team Members/Maynak BW.png',
    'assets/Team Members/Mayank Clr.png',
    'assets/Team Members/Swarnima BW.png',
    'assets/Team Members/Swarnima clr.png',
    'assets/Team Members/Vani BW.png',
    'assets/Team Members/Vani Clr.png',
    'assets/Team Members/Akriti BW.png',
    'assets/Team Members/Akriti Clr.png',
    'assets/Team Members/Shrestha BW.png',
    'assets/Team Members/Shrestha Clr.png',
    'assets/Team Members/Shruti Singh BW.png',
    'assets/Team Members/Shruti Singh Clr.png',
    'assets/Team Members/Shani BW.png',
    'assets/Team Members/Shani Clr.png',
    'assets/Team Members/Jaya BW.png',
    'assets/Team Members/Jaya Clr.png',
    'assets/Team Members/Anjali BW.png',
    'assets/Team Members/Anjali Clr.png',
    'assets/Team Members/Piyush BW.png',
    'assets/Team Members/Piyush Clr.png',
    'assets/Team Members/Trishala BW.png',
    'assets/Team Members/Trishala Clr.png',
    'assets/Team Members/Ankit Yadav BW.png',
    'assets/Team Members/Ankit Yadav Clr.png',
    'assets/Team Members/VVP BW.png',
    'assets/Team Members/VVP Clr.png',
    'assets/Team Members/Aditya Pal BW.png',
    'assets/Team Members/Aditya Pal clr.png',
    'assets/Team Members/Harsh BW.png',
    'assets/Team Members/Harsh Clr.png',
    'assets/Team Members/Aditya Pandey BW.png',
    'assets/Team Members/Aditya Pandey Clr.png',
    'assets/Team Members/SSY BW.png',
    'assets/Team Members/SSy Clr.png',
    'assets/Team Members/Ark bw.png',
    'assets/Team Members/Ark Clr.png',
    'assets/Team Members/SKS BW.png',
    'assets/Team Members/SKS clr.png',
    'assets/Team Members/Shivang bw.png',
    'assets/Team Members/Shivang clr.png',
    'assets/Team Members/Gnana BW.png',
    'assets/Team Members/Ayan Sir BW.png',
    'assets/Team Members/ayan sir clr.png',
    'assets/figma-team/card/portrait-color.png',
    'assets/Team Members/Gnana Vardhan.png',
    'assets/Team Members/Ayan Khan.png',
    'assets/Team Members/Licensee BG.png'
  ];

  // Register Service Worker
  if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        console.log('[SW] Registered successfully with scope:', reg.scope);
      }).catch(function (err) {
        console.warn('[SW] Registration failed:', err);
      });
    });
  }

  // Pre-cache into Cache Storage and decode in memory
  function cacheAndPreloadTeamImages() {
    // 1. Direct CacheStorage caching (if available)
    if ('caches' in window) {
      caches.open('tedx-team-cache-v1').then(function (cache) {
        TEAM_IMAGES.forEach(function (src) {
          cache.match(src).then(function (matched) {
            if (!matched) {
              fetch(src).then(function (res) {
                if (res && res.ok) cache.put(src, res);
              }).catch(function () {});
            }
          });
        });
      }).catch(function () {});
    }

    // 2. Pre-decode images into browser GPU bitmap memory for smooth scrolling
    TEAM_IMAGES.forEach(function (src) {
      var img = new Image();
      img.src = src;
      if (img.decode) {
        img.decode().catch(function () {});
      }
    });
  }

  if (window.requestIdleCallback) {
    window.requestIdleCallback(cacheAndPreloadTeamImages);
  } else {
    setTimeout(cacheAndPreloadTeamImages, 150);
  }

  // Interactive 3D subtle tilt for all team image cards on desktop with smooth easing
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var teamCards = document.querySelectorAll('.team-card-wrapper');
    teamCards.forEach(function (card) {
      var rafId = null;
      card.addEventListener('mouseenter', function () {
        card.style.transition = 'transform 0.2s cubic-bezier(0.25, 1, 0.5, 1), filter 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      });

      card.addEventListener('mousemove', function (e) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(function () {
          var rect = card.getBoundingClientRect();
          var x = e.clientX - rect.left;
          var y = e.clientY - rect.top;
          var centerX = rect.width / 2;
          var centerY = rect.height / 2;
          var rotateX = ((centerY - y) / centerY) * 6;
          var rotateY = ((x - centerX) / centerX) * 6;
          card.style.transform = 'perspective(800px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-8px) scale(1.02)';
        });
      });

      card.addEventListener('mouseleave', function () {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        card.style.transform = '';
      });
    });
  }
})();