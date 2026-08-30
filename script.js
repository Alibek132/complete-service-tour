const header = document.querySelector('#site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
const backToTop = document.querySelector('.back-to-top');
const navLinks = [...document.querySelectorAll('.main-nav a')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const setMenu = (open) => {
  menuToggle?.classList.toggle('is-open', open);
  mainNav?.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  menuToggle?.setAttribute('aria-expanded', String(open));
  menuToggle?.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
};

menuToggle?.addEventListener('click', () => {
  setMenu(!mainNav.classList.contains('is-open'));
});

navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

const onScroll = () => {
  const scrolled = window.scrollY > 20;
  header?.classList.toggle('is-scrolled', scrolled);
  backToTop?.classList.toggle('is-visible', window.scrollY > 650);
};

onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const revealItems = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((item) => item.classList.add('is-visible'));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -35px' });
  revealItems.forEach((item) => revealObserver.observe(item));
}

const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => link.classList.remove('is-active'));
    const target = `#${visible.target.id}`;
    const matches = navLinks.filter((link) => link.getAttribute('href') === target);
    const preferred = visible.target.id === 'destinations'
      ? matches.find((link) => link.textContent.trim() === 'Страны')
      : matches[0];
    preferred?.classList.add('is-active');
  }, { rootMargin: '-25% 0px -60%', threshold: [0, .2, .5] });
  sections.forEach((section) => sectionObserver.observe(section));
}

const filterButtons = document.querySelectorAll('.filter__button');
const destinationCards = document.querySelectorAll('.destination-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('is-active', item === button));
    destinationCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
    });
  });
});

const hero = document.querySelector('.hero');
const heroOrbs = document.querySelectorAll('.hero__orb');
if (hero && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    heroOrbs.forEach((orb, index) => {
      const distance = index === 0 ? 20 : -28;
      orb.style.transform = `translate(${x * distance}px, ${y * distance}px)`;
    });
  });
  hero.addEventListener('pointerleave', () => {
    heroOrbs.forEach((orb) => { orb.style.transform = ''; });
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();
