export const THEME_STORAGE_KEY = 'theme';
export const LIGHT_THEME_COLOR = '#fafbfc';
export const DARK_THEME_COLOR = '#0c0d0f';

export function isLightTheme() {
  return document.documentElement.classList.contains('light');
}

export function applyTheme(light) {
  document.documentElement.classList.toggle('light', light);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, light ? 'light' : 'dark');
  } catch {
    // private mode
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', light ? LIGHT_THEME_COLOR : DARK_THEME_COLOR);
  }
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function originFromEvent(event) {
  const el = event?.currentTarget;
  if (el && typeof el.getBoundingClientRect === 'function') {
    const rect = el.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }
  return { x: window.innerWidth / 2, y: 0 };
}

export function toggleTheme(event) {
  const next = !isLightTheme();
  const apply = () => applyTheme(next);

  if (
    typeof document.startViewTransition !== 'function' ||
    prefersReducedMotion()
  ) {
    apply();
    return next;
  }

  const { x, y } = originFromEvent(event);
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const transition = document.startViewTransition(apply);
  transition.ready
    .then(() => {
      document.documentElement.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` },
        ],
        {
          duration: 720,
          easing: 'cubic-bezier(0.22, 0.08, 0.25, 1)',
          fill: 'both',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {});

  return next;
}

export function subscribeTheme(callback) {
  const root = document.documentElement;
  const emit = () => callback(root.classList.contains('light'));
  emit();
  const observer = new MutationObserver(emit);
  observer.observe(root, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}
