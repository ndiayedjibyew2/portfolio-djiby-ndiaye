// Petits comportements : année du pied de page et bouton « retour en haut ».
export function initUi(yearEl, topBtn) {
  yearEl.textContent = new Date().getFullYear();
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  addEventListener('scroll', () => topBtn.classList.toggle('show', scrollY > 600), { passive: true });
}
