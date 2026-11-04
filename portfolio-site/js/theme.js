// Mode clair/sombre persistant. Le thème initial est appliqué dans le <head> pour éviter le flash.
const KEY = 'theme';
const root = document.documentElement;
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);

export function initTheme(button) {
  const paint = () => {
    const dark = isDark();
    button.innerHTML = dark
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z"/></svg>';
    button.setAttribute('aria-label', dark ? 'Activer le thème clair' : 'Activer le thème sombre');
  };
  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try {
      localStorage.setItem(KEY, root.dataset.theme);
    } catch (error) {
      console.warn('Le thème ne peut pas être enregistré dans ce navigateur.', error);
    }
    paint();
  });
  systemDark.addEventListener('change', paint);
  paint();
}
