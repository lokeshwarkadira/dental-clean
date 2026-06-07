/* =============================================
   CLOVE DENTAL – main.js
   All interactivity: navbar, FAQ, scroll effects
   ============================================= */

// ---------- HAMBURGER MENU ----------
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn   = document.getElementById('hamburger');
  menu.classList.toggle('open');
  btn.classList.toggle('open');
}

function closeMenu() {
  const menu = document.getElementById('mobileMenu');
  const btn   = document.getElementById('hamburger');
  menu.classList.remove('open');
  btn.classList.remove('open');
}

// Close mobile menu on outside click
document.addEventListener('click', function(e) {
  const menu = document.getElementById('mobileMenu');
  const btn   = document.getElementById('hamburger');
  if (!menu.contains(e.target) && !btn.contains(e.target)) {
    menu.classList.remove('open');
    btn.classList.remove('open');
  }
});


// ---------- FAQ ACCORDION ----------
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all first
  document.querySelectorAll('.faq-item').forEach(function(el) {
    el.classList.remove('open');
  });

  // Open clicked if it was closed
  if (!isOpen) {
    item.classList.add('open');
  }
}


// ---------- STICKY NAV SHADOW ----------
window.addEventListener('scroll', function() {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 4px 32px rgba(0,0,0,0.35)';
  } else {
    nav.style.boxShadow = 'none';
  }
});


// ---------- ACTIVE NAV LINK ON SCROLL ----------
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
  let current = '';
  sections.forEach(function(section) {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(function(link) {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active-link');
    }
  });
});


// ---------- CLINIC LOCATOR SELECTION ----------
function selectClinic(el) {
  document.querySelectorAll('.clinic-item').forEach(function(item) {
    item.classList.remove('active');
  });
  el.classList.add('active');
}


// ---------- SIMPLE SCROLL REVEAL ----------
(function() {
  const revealTargets = document.querySelectorAll(
    '.treatment-card, .testimonial-card, .doctor-card, .feature-item, .pt-row, .faq-item'
  );

  function revealOnScroll() {
    revealTargets.forEach(function(el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        el.style.opacity    = '1';
        el.style.transform  = 'translateY(0)';
      }
    });
  }

  // Set initial state
  revealTargets.forEach(function(el) {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  window.addEventListener('scroll', revealOnScroll);
  // Run once on load
  revealOnScroll();
})();


// ---------- ACTIVE LINK STYLE (CSS via JS) ----------
(function() {
  const style = document.createElement('style');
  style.textContent = '.nav-links a.active-link { color: #22c55e !important; }';
  document.head.appendChild(style);
})();
