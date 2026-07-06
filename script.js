// Grand Round Partners — shared scripts

// Mobile nav toggle
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
  document.getElementById('hamburger').classList.toggle('open');
}

function closeNav() {
  const links = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  if (links) links.classList.remove('open');
  if (hamburger) hamburger.classList.remove('open');
}

document.addEventListener('click', function (e) {
  const nav = document.querySelector('body > nav');
  if (nav && !nav.contains(e.target)) closeNav();
});

// FAQ accordion
function toggleFaq(btn) {
  const item = btn.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(function (i) {
    i.classList.remove('open');
    const a = i.querySelector('.faq-a');
    if (a) a.style.maxHeight = null;
    i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
  });
  if (!isOpen) {
    item.classList.add('open');
    const panel = item.querySelector('.faq-a');
    panel.style.maxHeight = panel.scrollHeight + 'px';
    btn.setAttribute('aria-expanded', 'true');
  }
}

// Email-gated free guide: requires a valid email, then opens the guide.
// To actually CAPTURE the email, wire the form to a backend (e.g. Formspree):
// give the <form> an action + method="post" and have this return true to submit.
function gateGuide(form) {
  if (!form.checkValidity()) { form.reportValidity(); return false; }
  window.open('guide-selling-your-practice.html', '_blank');
  return false;
}

function initSite() {
  // Hide mobile bar when the footer is visible
  const mobileBar = document.getElementById('mobileBookBar');
  const sentinel = document.querySelector('footer');
  if (mobileBar && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      mobileBar.style.display = entries[0].isIntersecting ? 'none' : '';
    }, { threshold: 0.05 }).observe(sentinel);
  }

  // Forms: build a prefilled email (no backend required).
  // To switch to inline submission later, give the <form> an `action`
  // (e.g. a Formspree endpoint) + method="post" and remove data-mailto.
  document.querySelectorAll('form[data-mailto]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) return; // let the browser show required-field hints
      e.preventDefault();
      const to = form.getAttribute('data-mailto');
      const subject = encodeURIComponent(form.getAttribute('data-subject') || 'Website inquiry');
      const lines = [];
      form.querySelectorAll('input, select, textarea').forEach(function (el) {
        if (!el.name || el.type === 'checkbox') return;
        let label = el.getAttribute('data-label') || el.name;
        lines.push(label + ': ' + (el.value || '—'));
      });
      const body = encodeURIComponent(lines.join('\n') + '\n\n— sent from grandroundpartners.com');
      const note = form.querySelector('.form-success');
      if (note) { note.style.display = 'block'; note.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
    });
  });

  // Smooth scroll for same-page anchors only
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const href = a.getAttribute('href');
      if (href.length < 2) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Run now if the DOM is already parsed; otherwise wait for it.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSite);
} else {
  initSite();
}
