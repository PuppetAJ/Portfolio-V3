const socialSidebar = document.querySelector('.social-sidebar');
const footer = document.querySelector('.site-footer');
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (socialSidebar) {
  const readyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        socialSidebar.classList.toggle('is-ready', entry.isIntersecting);
      });
    },
    { threshold: 0.15 }
  );

  document
    .querySelectorAll('.content-body')
    .forEach((el) => readyObserver.observe(el));
}

if (socialSidebar && footer) {
  const footerObserver = new IntersectionObserver(
    ([entry]) => {
      socialSidebar.classList.toggle('is-hidden', entry.isIntersecting);
    },
    { threshold: 0.12 }
  );

  footerObserver.observe(footer);
}

const revealItem = (el, animate, delay = 0) => {
  if (!animate || prefersReducedMotion) {
    el.classList.add('is-visible', 'is-instant');
    return;
  }
  el.style.animationDelay = `${delay}ms`;
  el.classList.add('is-visible');
};

const revealGroup = (group, animate) => {
  const items = [...group.querySelectorAll('[data-reveal]')];
  const blocks = items.filter(
    (el) => el.getAttribute('data-reveal') === 'block'
  );
  const rest = items.filter((el) => el.getAttribute('data-reveal') !== 'block');
  [...blocks, ...rest].forEach((el, index) => {
    revealItem(el, animate, index * 140);
  });
};

const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const enteredWhileScrollingUp = entry.boundingClientRect.top < 64;
      revealGroup(entry.target, !enteredWhileScrollingUp);
      obs.unobserve(entry.target);
    });
  },
  { threshold: 0.14, rootMargin: '0px 0px -12% 0px' }
);

document.querySelectorAll('[data-reveal-group]').forEach((group) => {
  // Already in view on load: show instantly so nothing animates in behind the reader.
  if (group.getBoundingClientRect().top < window.innerHeight * 0.38) {
    revealGroup(group, false);
    return;
  }
  revealObserver.observe(group);
});
