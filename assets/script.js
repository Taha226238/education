// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ===== MOBILE NAV =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileNavClose = document.getElementById('mobileNavClose');
const overlay = document.getElementById('overlay');

function openMobileNav() {
  mobileNav.classList.add('open');
  overlay.classList.add('active');
  hamburger.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  mobileNav.classList.remove('open');
  overlay.classList.remove('active');
  hamburger.classList.remove('active');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMobileNav);
mobileNavClose.addEventListener('click', closeMobileNav);
overlay.addEventListener('click', closeMobileNav);

// Close nav on link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-target'));
  const prefix = el.getAttribute('data-prefix') || '';
  const suffix = el.getAttribute('data-suffix') || '';
  const isFloat = target % 1 !== 0;
  const duration = 2000;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;

    if (isFloat) {
      el.textContent = prefix + current.toFixed(1) + suffix;
    } else {
      el.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      if (isFloat) {
        el.textContent = prefix + target.toFixed(1) + suffix;
      } else {
        el.textContent = prefix + target.toLocaleString() + suffix;
      }
    }
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-number').forEach(animateCounter);
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) statsObserver.observe(statsBar);

// ===== PROGRESS BARS =====
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.progress-fill');
      fills.forEach(fill => {
        const width = fill.getAttribute('data-width');
        setTimeout(() => {
          fill.style.width = width + '%';
        }, 200);
      });
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.featured-campaign, .campaigns-grid').forEach(el => {
  progressObserver.observe(el);
});

// ===== FILTER TOGGLE (mobile) =====
const filterToggle = document.getElementById('filterToggle');
const filterRow = document.getElementById('filterRow');

if (filterToggle && filterRow) {
  filterToggle.addEventListener('click', () => {
    filterRow.classList.toggle('open');
    filterToggle.textContent = filterRow.classList.contains('open') ? '✕ Close Filters' : '⚙ Filters';
  });
}

// ===== ACCORDION (benefits mobile) =====
document.querySelectorAll('.acc-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.acc-item');
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('open'));
    // Open clicked
    if (!isOpen) item.classList.add('open');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      e.preventDefault();
      const offset = 80;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== MOBILE STICKY BANNER =====
const mobileStickyBanner = document.getElementById('mobileStickyBanner');
if (mobileStickyBanner) {
  const ctaSection = document.getElementById('cta');
  const heroSection = document.getElementById('hero');

  const stickyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        mobileStickyBanner.style.opacity = '0';
        mobileStickyBanner.style.pointerEvents = 'none';
      } else {
        mobileStickyBanner.style.opacity = '1';
        mobileStickyBanner.style.pointerEvents = 'all';
      }
    });
  }, { threshold: 0.1 });

  if (ctaSection) stickyObserver.observe(ctaSection);
}

// ===== SPOTLIGHT DRAG SCROLL (touch/mouse) =====
const spotlightGrid = document.getElementById('spotlightGrid');
if (spotlightGrid) {
  let isDown = false;
  let startX;
  let scrollLeft;

  spotlightGrid.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - spotlightGrid.offsetLeft;
    scrollLeft = spotlightGrid.scrollLeft;
    spotlightGrid.style.cursor = 'grabbing';
  });
  spotlightGrid.addEventListener('mouseleave', () => { isDown = false; spotlightGrid.style.cursor = ''; });
  spotlightGrid.addEventListener('mouseup', () => { isDown = false; spotlightGrid.style.cursor = ''; });
  spotlightGrid.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - spotlightGrid.offsetLeft;
    const walk = (x - startX) * 2;
    spotlightGrid.scrollLeft = scrollLeft - walk;
  });
}

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(s => navObserver.observe(s));

// ===== HERO PARALLAX =====
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `translateY(${window.scrollY * 0.35}px)`;
  }
}, { passive: true });

// ===== CARD TILT EFFECT (desktop) =====
if (window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('.spotlight-card, .chapter-card, .benefit-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ===== FORM INTERACTIONS =====
const ctaEmail = document.querySelector('.cta-email');
const ctaBtn = document.querySelector('.btn-cta-primary');

if (ctaBtn && ctaEmail) {
  ctaBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = ctaEmail.value.trim();
    if (!email || !email.includes('@')) {
      ctaEmail.style.border = '2px solid #EF4444';
      ctaEmail.style.animation = 'none';
      setTimeout(() => {
        ctaEmail.style.animation = 'shake 0.4s ease';
      }, 10);
      return;
    }
    ctaBtn.textContent = 'Welcome!';
    ctaBtn.style.background = '#16A34A';
    ctaBtn.style.color = '#fff';
    ctaEmail.value = '';
    setTimeout(() => {
      ctaBtn.textContent = 'Get Started';
      ctaBtn.style.background = '';
      ctaBtn.style.color = '';
    }, 3000);
  });
}

// Shake animation for invalid email
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-6px); }
  80% { transform: translateX(6px); }
}
.nav-links a.active {
  color: var(--accent) !important;
  background: var(--accent-light) !important;
}
.navbar:not(.scrolled) .nav-links a.active {
  color: #fff !important;
  background: rgba(255,255,255,0.2) !important;
}
`;
document.head.appendChild(shakeStyle);

// ===== PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
  // Stagger reveal for initially visible elements
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  }, 100);
});
