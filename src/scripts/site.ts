// Mobile menus
for (const btn of document.querySelectorAll<HTMLButtonElement>('.menu-boton')) {
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  });
}

// Entrance animations: the element stays hidden until it enters the viewport and its delay has passed.
const io = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    io.unobserve(target);
    const el = target as HTMLElement;
    setTimeout(() => {
      el.style.animationName = el.dataset.anim!;
      el.classList.add('animado');
    }, Number(el.dataset.delay ?? 0));
  }
});
document.querySelectorAll('[data-anim]').forEach((el) => io.observe(el));

// Cookie notice. Analytics only loads after "Aceptar"; the cross just hides the notice.
const KEY = 'cookie_notice_accepted';
const notice = document.getElementById('cookies');

function loadAnalytics() {
  const id = notice?.dataset.ga;
  if (!id) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
  const w = window as unknown as { dataLayer?: unknown[] };
  const layer = (w.dataLayer ??= []);
  // gtag.js expects the `arguments` object itself, not an array.
  function gtag(..._args: unknown[]) {
    layer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', id);
}

function saved() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function answer(value: 'true' | 'false') {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    /* Private mode: the notice will show again. */
  }
  if (value === 'true') loadAnalytics();
  notice?.classList.add('sale');
  setTimeout(() => notice?.setAttribute('hidden', ''), 400);
}

if (notice) {
  if (saved() === null) notice.hidden = false;
  else if (saved() === 'true') loadAnalytics();
  notice.querySelector('.aceptar')?.addEventListener('click', () => answer('true'));
  notice.querySelector('.cerrar')?.addEventListener('click', () => answer('false'));
}
