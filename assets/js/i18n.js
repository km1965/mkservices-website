/**
 * Gestion du changement de langue pour MK-Services
 */

const LANG_KEY = 'mkservices_lang';
let currentLang = localStorage.getItem(LANG_KEY) || 'fr';

/**
 * Charge les traductions depuis le fichier JSON
 */
async function loadTranslations(lang) {
  try {
    const response = await fetch(`lang/${lang}.json`);
    return await response.json();
  } catch (error) {
    console.error('Erreur chargement traductions:', error);
    return {};
  }
}

/**
 * Applique les traductions à la page
 */
function applyTranslations(translations) {
  document.querySelectorAll('[data-key]').forEach(element => {
    const key = element.getAttribute('data-key');
    const keys = key.split('.');
    let text = translations;

    for (const k of keys) {
      text = text?.[k];
    }

    if (text) {
      element.innerHTML = text;
    }
  });

  document.getElementById('lang-select').value = currentLang;
  document.getElementById('year').textContent = new Date().getFullYear();
}

/**
 * Change la langue
 */
async function changeLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  const translations = await loadTranslations(lang);
  applyTranslations(translations);
}

/**
 * Initialise le sélecteur de langue
 */
function initLanguageSelector() {
  const select = document.getElementById('lang-select');
  select.addEventListener('change', (e) => {
    changeLanguage(e.target.value);
  });
}

// Initialisation
document.addEventListener('DOMContentLoaded', async () => {
  await changeLanguage(currentLang);
  initLanguageSelector();
});