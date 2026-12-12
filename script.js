/* ==========================================================
   SKY Civil Works — behaviour (vanilla JS, no dependencies)
   ========================================================== */
(function () {
  'use strict';

  var WA_NUMBER = '919082939474';           // WhatsApp number (country code + number)
  var DISPLAY_NUMBER = '+91 90829 39474';   // Shown in the modal / copied

  /* Build a wa.me link with a pre-filled message */
  function waLink(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  /* ---------- WhatsApp links ----------
     data-wa="general" -> the exact enquiry text from the brief
     data-wa="quote"   -> hero quote request
     anything else     -> treated as a service name */
  var GENERAL = 'Hello Shyam ji, I visited the SKY Civil Works website and want to enquire about flat renovation.';
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    var key = el.getAttribute('data-wa');
    var msg;
    if (key === 'general') msg = GENERAL;
    else if (key === 'quote') msg = 'Hello Shyam ji, I would like a quote for my flat renovation. Please contact me.';
    else msg = 'Hello Shyam ji, I visited the SKY Civil Works website and want a quote for ' + key + '.';
    el.href = waLink(msg);
  });

  /* ---------- Mobile menu (☰ / ✕ drawer) ---------- */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobileMenu');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    burger.textContent = open ? '\u2715' : '\u2630';   // ✕ or ☰
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () {
    setMenu(!menu.classList.contains('is-open'));
  });
  // Tapping any link or button inside the drawer closes it
  menu.querySelectorAll('a, button').forEach(function (el) {
    el.addEventListener('click', function () { setMenu(false); });
  });
  // Close on Escape, on a tap outside the header, or when resized to desktop width
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav')) setMenu(false);
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 768) setMenu(false); });

  /* ---------- Phone modal ---------- */
  var modal = document.getElementById('modal');
  var copyBtn = document.getElementById('copyBtn');
  var lastFocus = null;

  function openModal() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setMenu(false);
    document.getElementById('modalClose').focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (b) {
    b.addEventListener('click', openModal);
  });
  document.getElementById('modalClose').addEventListener('click', closeModal);
  // Click on the blurred backdrop (outside the box) closes the modal
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* ---------- Copy number with "Copied!" state ---------- */
  function fallbackCopy(text) {
    var t = document.createElement('textarea');
    t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); } catch (err) { /* ignore */ }
    document.body.removeChild(t);
  }
  copyBtn.addEventListener('click', function () {
    var text = DISPLAY_NUMBER;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
    copyBtn.textContent = 'Copied!';
    setTimeout(function () { copyBtn.textContent = 'Copy Number'; }, 2000);
  });

  /* ---------- Lead form -> WhatsApp (no backend) ---------- */
  var form = document.getElementById('leadForm');
  var errorEl = document.getElementById('formError');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var phone = form.phone.value.replace(/[\s-]/g, '');
    var flat = form.flat.value;
    var work = form.work.value.trim();

    // Basic validation: show a plain message explaining the fix
    if (!name || !work) { errorEl.textContent = 'Please enter your name and the work you need.'; return; }
    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) { errorEl.textContent = 'Enter a valid 10-digit Indian mobile number.'; return; }
    errorEl.textContent = '';

    var msg = 'Hello Shyam ji, I want a renovation quote.\n\n' +
              'Name: ' + name + '\n' +
              'Phone: ' + phone + '\n' +
              'Flat type: ' + flat + '\n' +
              'Work required: ' + work;
    window.open(waLink(msg), '_blank', 'noopener');
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
