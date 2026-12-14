/* Local prototype: navigation and dismissible notice, no analytics or backend. */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Открыть меню');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu(); toggle.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  window.matchMedia('(min-width:761px)').addEventListener('change', closeMenu);
  const setCurrent = () => {
    const hash = window.location.hash || '#home';
    nav.querySelectorAll('a').forEach((link) => {
      const current = link.getAttribute('href') === hash;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  window.addEventListener('hashchange', setCurrent);
  setCurrent();
  const companyDialog = document.querySelector('#company-info-dialog');
  const infoTriggers = document.querySelectorAll('[data-company-info]');
  let lastInfoTrigger = null;
  infoTriggers.forEach((trigger) => trigger.addEventListener('click', () => {
    lastInfoTrigger = trigger;
    companyDialog.showModal();
    document.documentElement.classList.add('has-company-dialog');
    companyDialog.scrollTop = 0;
    document.querySelector('#company-info-title').focus({ preventScroll: true });
  }));
  const closeCompanyDialog = () => companyDialog.close();
  companyDialog.querySelector('.company-dialog__close').addEventListener('click', closeCompanyDialog);
  companyDialog.querySelector('.company-dialog__done').addEventListener('click', closeCompanyDialog);
  let pointerStartedOnBackdrop = false;
  const isBackdrop = (event) => {
    const box = companyDialog.getBoundingClientRect();
    return event.target === companyDialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom);
  };
  companyDialog.addEventListener('pointerdown', (event) => { pointerStartedOnBackdrop = isBackdrop(event); });
  companyDialog.addEventListener('click', (event) => {
    if (pointerStartedOnBackdrop && isBackdrop(event)) closeCompanyDialog();
    pointerStartedOnBackdrop = false;
  });
  companyDialog.addEventListener('close', () => {
    document.documentElement.classList.remove('has-company-dialog');
    lastInfoTrigger?.focus({ preventScroll: true });
  });
  const notice = document.querySelector('#cookie-notice');
  const key = 'it-consalt-prototype-cookie-dismissed';
  let dismissed = false;
  try { dismissed = localStorage.getItem(key) === 'yes'; } catch { /* Storage is optional. */ }
  notice.hidden = dismissed;
  const dismiss = () => {
    notice.hidden = true;
    try { localStorage.setItem(key, 'yes'); } catch { /* Still dismiss for this view. */ }
  };
  notice.querySelector('.cookie-close').addEventListener('click', dismiss);
  notice.querySelector('.cookie-accept').addEventListener('click', dismiss);
});
