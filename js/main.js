/* =========================================================
   Next Level Learning - main.js (complete)
   ========================================================= */

// ---------- Sticky header shadow ----------
const header = document.getElementById('siteHeader');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ---------- Scroll reveal (safe version) ----------
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  document.documentElement.classList.add('js-ready');
}

// ---------- Counters (count up when visible) ----------
if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const duration = 1800;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(progress * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));
}

// ---------- Close mobile menu after clicking a link ----------
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('mainMenu');
    if (menu && menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// ---------- Highlight active nav link while scrolling ----------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
});

// ---------- Course filter ----------
const filterButtons = document.querySelectorAll('.filter-btn');
const courseItems   = document.querySelectorAll('.course-item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    courseItems.forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hide', !show);
      if (show) {
        item.classList.remove('fade-in');
        void item.offsetWidth;            // restart the animation
        item.classList.add('fade-in');
      }
    });
  });
});

// ---------- App screenshots slider ----------
const track   = document.getElementById('sliderTrack');
const dotsBox = document.getElementById('sliderDots');

if (track && dotsBox) {
  const slides = track.querySelectorAll('.slide');
  const nextBtn = document.getElementById('slideNext');
  const prevBtn = document.getElementById('slidePrev');
  const sliderWrap = document.querySelector('.slider-wrap');

  // build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(dot);
  });
  const dots = dotsBox.querySelectorAll('button');

  function slideWidth() { return slides[0].offsetWidth + 28; }          // slide + gap
  function goTo(index)  { track.scrollTo({ left: index * slideWidth(), behavior: 'smooth' }); }
  function currentIndex() { return Math.round(track.scrollLeft / slideWidth()); }
  function updateDots() {
    const i = Math.min(currentIndex(), dots.length - 1);
    dots.forEach((d, n) => d.classList.toggle('active', n === i));
  }
  track.addEventListener('scroll', updateDots);
  updateDots();

  nextBtn.addEventListener('click', () => {
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
    atEnd ? goTo(0) : goTo(currentIndex() + 1);
  });
  prevBtn.addEventListener('click', () => {
    currentIndex() === 0 ? goTo(slides.length - 1) : goTo(currentIndex() - 1);
  });

  // autoplay (pauses on hover/touch)
  let autoplay = setInterval(() => nextBtn.click(), 4500);
  sliderWrap.addEventListener('mouseenter', () => clearInterval(autoplay));
  sliderWrap.addEventListener('mouseleave', () => {
    autoplay = setInterval(() => nextBtn.click(), 4500);
  });
  sliderWrap.addEventListener('touchstart', () => clearInterval(autoplay), { passive: true });
}

// ---------- Pricing: monthly / yearly switch ----------
const billingToggle = document.getElementById('billingToggle');
if (billingToggle) {
  const amounts = document.querySelectorAll('.amount[data-monthly]');
  const labelMonthly = document.getElementById('labelMonthly');
  const labelYearly  = document.getElementById('labelYearly');

  billingToggle.addEventListener('change', () => {
    const yearly = billingToggle.checked;
    amounts.forEach(el => {
      el.textContent = yearly ? el.dataset.yearly : el.dataset.monthly;
    });
    labelYearly.classList.toggle('active', yearly);
    labelMonthly.classList.toggle('active', !yearly);
  });
}

// ---------- Contact form validation ----------
const contactForm = document.getElementById('contactForm');
const formOk = document.getElementById('formOk');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const checks = [
      { el: document.getElementById('cName'),    test: v => v.trim().length >= 2 },
      { el: document.getElementById('cEmail'),   test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
      { el: document.getElementById('cMessage'), test: v => v.trim().length >= 10 }
    ];

    checks.forEach(({ el, test }) => {
      const ok = test(el.value);
      el.parentElement.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });

    if (valid) {
      formOk.classList.add('show');
      contactForm.reset();
      setTimeout(() => formOk.classList.remove('show'), 5000);
    } else {
      formOk.classList.remove('show');
    }
  });
}

// ---------- Back-to-top button ----------
const toTop = document.getElementById('toTop');
if (toTop) {
  window.addEventListener('scroll', () => {
    toTop.classList.toggle('show', window.scrollY > 500);
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}