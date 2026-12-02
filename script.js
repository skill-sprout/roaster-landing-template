// Roaster Landing Template — Loop & Lumen
// 1. Reveal sections as they enter the viewport (IntersectionObserver).
// 2. Filter roast cards by roast level.
// 3. Subscription frequency toggle updates plan prices.
// 4. Brew calculator: cups -> coffee grams and water grams (1:16 ratio).
// Respects prefers-reduced-motion via CSS. No dependencies.
(function () {
  'use strict';

  // Reveal sections
  var sections = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    sections.forEach(function (s) { io.observe(s); });
  } else {
    sections.forEach(function (s) { s.classList.add('visible'); });
  }

  // Roast filter
  var filterButtons = document.querySelectorAll('.filters button');
  var cards = document.querySelectorAll('#roasts .card[data-level]');
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      var level = btn.getAttribute('data-filter');
      cards.forEach(function (card) {
        var show = level === 'all' || card.getAttribute('data-level') === level;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // Subscription frequency toggle
  var freqButtons = document.querySelectorAll('.toggle button');
  var prices = document.querySelectorAll('.plan .price');
  freqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      freqButtons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      var freq = btn.getAttribute('data-freq');
      prices.forEach(function (p) {
        var amount = p.getAttribute('data-' + freq);
        if (amount) {
          var label = freq === 'weekly' ? 'every week'
            : freq === 'fortnightly' ? 'every 2 weeks' : 'monthly';
          p.innerHTML = amount + ' <span>/ ' + label + '</span>';
        }
      });
    });
  });

  // Brew calculator: 1 cup = 240 g water; coffee = water / 16
  var cupsInput = document.getElementById('cups');
  var result = document.getElementById('brew-result');
  function updateBrew() {
    var cups = parseInt(cupsInput.value, 10);
    if (!cups || cups < 1) cups = 1;
    if (cups > 12) cups = 12;
    var water = cups * 240;
    var coffee = Math.round(water / 16);
    var word = cups === 1 ? 'cup' : 'cups';
    result.textContent = cups + ' ' + word + ' \u2192 ' + coffee +
      ' g coffee, ' + water + ' g water.';
  }
  if (cupsInput) {
    cupsInput.addEventListener('input', updateBrew);
    updateBrew();
  }
})();
