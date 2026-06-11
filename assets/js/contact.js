/**
 * Gestion de l'envoi du formulaire de contact
 * Utilise Formspree comme service d'envoi d'e-mails
 */

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('contact-form');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Empêche le rechargement de la page

    // Désactive le bouton pendant l'envoi
    submitBtn.disabled = true;
    submitBtn.textContent = 'Envoi en cours...';

    // Envoie les données vers Formspree
    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(response => {
        if (response.ok) {
          alert('Votre message a bien été envoyé ! Merci de nous contacter.');
          form.reset();
        } else {
          throw new Error('Erreur lors de l\'envoi du formulaire.');
        }
      })
      .catch(error => {
        console.error('Erreur d\'envoi :', error);
        alert('Une erreur est survenue. Veuillez réessayer plus tard.');
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Envoyer le message';
      });
  });
});