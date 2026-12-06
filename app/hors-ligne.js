// Enregistre la copie hors ligne de Biathlaim (sw.js). Sans effet si le navigateur ne la gère pas.
// Modèle : outils/publier-web.sh y inscrit le préfixe d'adresse de la version web.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/biathlaim-confidentialite/app/sw.js', { scope: '/biathlaim-confidentialite/app/' }).catch(() => {});
  });
}
