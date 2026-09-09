/**
 * TEDxIET Lucknow 2026 — Speakers Page JavaScript
 * Provides 3D tilt interaction, mobile menu toggle, and asset caching
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // 1. Mobile Menu Toggle
  var burgerBtn = document.querySelector('.speaker-nav-burger');
  var mobileMenu = document.getElementById('speaker-mobile-menu');

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('open');
      burgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileMenu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

      // Animate burger icon
      var spans = burgerBtn.querySelectorAll('span');
      if (spans.length === 3) {
        if (isOpen) {
          spans[0].style.transform = 'translateY(9px) rotate(45deg)';
          spans[1].style.opacity = '0';
          spans[2].style.transform = 'translateY(-9px) rotate(-45deg)';
        } else {
          spans[0].style.transform = 'none';
          spans[1].style.opacity = '1';
          spans[2].style.transform = 'none';
        }
      }
    });

    // Close mobile menu on link click
    var mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        burgerBtn.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        var spans = burgerBtn.querySelectorAll('span');
        if (spans.length === 3) {
          spans[0].style.transform = 'none';
          spans[1].style.opacity = '1';
          spans[2].style.transform = 'none';
        }
      });
    });
  }

  // 2. 3D Magnetic Tilt Effect (Exact physics & inertia from team cards)
  var speakerCards = document.querySelectorAll('.speaker-card-figma');
  if (speakerCards.length > 0 && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    speakerCards.forEach(function (card) {
      var isHovered = false;
      var rafId = null;
      var targetRotateX = 0;
      var targetRotateY = 0;
      var currentRotateX = 0;
      var currentRotateY = 0;

      card.addEventListener('mouseenter', function () {
        isHovered = true;
        if (!rafId) rafId = requestAnimationFrame(updateTilt);
      });

      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;

        // Smooth magnetic tilt: up to 5.5 degrees
        targetRotateX = ((centerY - y) / centerY) * 5.5;
        targetRotateY = ((x - centerX) / centerX) * 5.5;
      });

      card.addEventListener('mouseleave', function () {
        isHovered = false;
        targetRotateX = 0;
        targetRotateY = 0;
      });

      function updateTilt() {
        // Inertia damping lerp (factor 0.12)
        currentRotateX += (targetRotateX - currentRotateX) * 0.12;
        currentRotateY += (targetRotateY - currentRotateY) * 0.12;

        var transformStr = 'perspective(1000px) rotateX(' + currentRotateX.toFixed(2) + 'deg) rotateY(' + currentRotateY.toFixed(2) + 'deg)';
        if (isHovered) {
          transformStr += ' translateY(-8px) scale(1.02)';
        }
        card.style.transform = transformStr;

        if (isHovered || Math.abs(currentRotateX) > 0.05 || Math.abs(currentRotateY) > 0.05) {
          rafId = requestAnimationFrame(updateTilt);
        } else {
          card.style.transform = '';
          rafId = null;
        }
      }
    });
  }

  // 3. Register Service Worker and Pre-cache Speaker Assets
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {
        // Fallback silently if offline or restricted
      });
    });
  }

  // Pre-cache speaker assets in CacheStorage if available
  if ('caches' in window) {
    var speakerAssets = [
      'assets/speakers/hero-kaalchakra-cosmic.png',
      'assets/speakers/Speakers Card.png',
      'assets/speakers/cta-banner-wave.png',
      'assets/speakers/hero-metric-circle.png'
    ];

    caches.open('tedx-speakers-cache-v1').then(function (cache) {
      cache.addAll(speakerAssets).catch(function () {});
    });
  }

  // Pre-decode hero and card images for zero jank
  var preloadImgs = document.querySelectorAll('.hero-kaalchakra-img, .card-rendered-img');
  preloadImgs.forEach(function (img) {
    if (img.complete) {
      if (img.decode) img.decode().catch(function () {});
    } else {
      img.addEventListener('load', function () {
        if (img.decode) img.decode().catch(function () {});
      });
    }
  });

  // Dynamic copyright year
  var footerYear = document.querySelector('.copy-text');
  if (footerYear) {
    var currentYear = new Date().getFullYear();
    footerYear.innerHTML = '&copy; ' + currentYear + ' TEDxIET Lucknow. All Rights Reserved.';
  }
});
