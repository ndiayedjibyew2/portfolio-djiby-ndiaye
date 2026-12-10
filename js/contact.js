// Le formulaire ouvre le client mail avec le message pré-rempli (aucun serveur nécessaire).
const EMAIL = 'Ndiayedjibyew2@gmail.com';

export function initContactForm(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nom = form.nom.value.trim();
    const message = form.message.value.trim();
    const subject = encodeURIComponent('Message depuis ton portfolio – ' + nom);
    const body = encodeURIComponent(`${message}\n\n${nom}`);
    location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  });
}
