/* ==============================
   Slide Deck Navigation Engine
   ============================== */

(function () {
  'use strict';

  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsContainer = document.getElementById('dots');
  const counter = document.getElementById('counter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const catHeader = document.getElementById('catHeader');
  const catName = document.getElementById('catName');
  const nextCatBtn = document.getElementById('nextCatBtn');
  let current = 0;
  let animating = false;

  // Build dot indicators
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot-indicator' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  // Handle Agenda clicks
  document.querySelectorAll('.agenda-item.clickable').forEach(item => {
    item.addEventListener('click', function() {
      const targetIndex = parseInt(this.getAttribute('data-target'), 10);
      if (!isNaN(targetIndex)) goTo(targetIndex);
    });
  });

  // Handle Skip Category click
  nextCatBtn.addEventListener('click', () => {
    const currentCat = slides[current].getAttribute('data-category');
    // Find the first slide with a different category ahead of us
    for (let i = current + 1; i < slides.length; i++) {
      if (slides[i].getAttribute('data-category') !== currentCat) {
        goTo(i);
        return;
      }
    }
  });

  function updateCounter() {
    counter.textContent = (current + 1) + ' / ' + slides.length;
    
    // Update category header
    const currentCat = slides[current].getAttribute('data-category');
    if (currentCat && currentCat !== 'Intro' && currentCat !== 'End') {
      catHeader.style.opacity = '1';
      catName.textContent = currentCat;
    } else {
      catHeader.style.opacity = '0';
    }
  }

  function cleanAllTransitions() {
    slides.forEach(function (s) {
      s.classList.remove('exit-left', 'exit-right');
    });
  }

  function goTo(index) {
    if (index < 0 || index >= slides.length || index === current || animating) return;
    animating = true;

    var direction = index > current ? 'forward' : 'backward';

    // Clean up any lingering exit classes on ALL slides first
    cleanAllTransitions();

    // Remove active from current slide and add exit animation
    slides[current].classList.remove('active');
    if (direction === 'forward') {
      slides[current].classList.add('exit-left');
    } else {
      slides[current].classList.add('exit-right');
    }

    // Activate new slide
    current = index;
    slides[current].classList.add('active');

    // Update dots
    var dots = document.querySelectorAll('.dot-indicator');
    dots.forEach(function (d, i) {
      if (i === current) {
        d.classList.add('active');
      } else {
        d.classList.remove('active');
      }
    });

    updateCounter();

    // Clean up exit classes after animation completes
    setTimeout(function () {
      cleanAllTransitions();
      animating = false;
    }, 550);
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  // Button clicks
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  // Keyboard navigation
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); next(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    if (e.key === 'End') { e.preventDefault(); goTo(slides.length - 1); }
  });

  // Touch / swipe support
  var touchStartX = 0;
  document.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].clientX; });
  document.addEventListener('touchend', function (e) {
    var diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); }
  });

  // Initialize
  updateCounter();
})();
