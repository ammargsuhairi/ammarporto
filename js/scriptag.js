// scriptag.js
// Combined scripts: page "loaded" animation trigger + Project modal with focus trap
(function () {
  'use strict';

  // -- Page loaded / fade-in trigger
  function triggerLoaded() {
    setTimeout(function () {
      document.body.classList.add('loaded');
    }, 80);
  }

  if (document.readyState === 'complete') triggerLoaded();
  else window.addEventListener('load', triggerLoaded);

  // -- Modal logic for Project link with focus trap and return-focus
  var modal = document.getElementById('projectModal');
  if (!modal) return; // nothing to do if modal not present

  var projectLinks = document.querySelectorAll('a[href="#Segera"]');
  var lastFocused = null;

  function getFocusable(el) {
    return el.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])');
  }

  function openModal(trigger) {
    lastFocused = trigger || document.activeElement;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(function () {
      modal.classList.add('is-open');
      var focusables = getFocusable(modal);
      if (focusables.length) focusables[0].focus();
      // announce to screen reader live region
      var sr = document.getElementById('srAnnounce');
      if (sr) sr.textContent = 'Popup SEGERA HADIR terbuka.';
    }, 10);
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    modal.setAttribute('aria-hidden', 'true');
    // announce close to SR
    var sr = document.getElementById('srAnnounce');
    if (sr) sr.textContent = 'Popup ditutup.';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  projectLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      openModal(link);
    });
  });

  // close handlers (backdrop / close buttons)
  modal.addEventListener('click', function (e) {
    if (e.target && e.target.matches('[data-close]')) closeModal();
  });

  // trap focus inside modal and close on Esc
  modal.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modal.classList.contains('is-open')) closeModal();
    }
    if (e.key === 'Tab' && modal.classList.contains('is-open')) {
      var focusables = Array.prototype.slice.call(getFocusable(modal));
      if (!focusables.length) {
        e.preventDefault();
        return;
      }
      var idx = focusables.indexOf(document.activeElement);
      if (e.shiftKey) {
        if (idx === 0) {
          focusables[focusables.length - 1].focus();
          e.preventDefault();
        }
      } else {
        if (idx === focusables.length - 1) {
          focusables[0].focus();
          e.preventDefault();
        }
      }
    }
  });
})();
