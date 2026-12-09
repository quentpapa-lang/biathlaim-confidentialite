// Biathlaim hors ligne. Modèle : outils/publier-web.sh y inscrit la version et la liste des fichiers.
// À la première visite, le navigateur garde une copie des fichiers de l'app pour pouvoir l'ouvrir
// ensuite sans réseau (au stand de tir, par exemple). Aucune donnée personnelle dans ce cache :
// les séances restent dans le stockage du navigateur.
const CACHE = 'biathlaim-ff8f73163c0f';
const FICHIERS = ["_expo/static/js/web/+not-found-c4d3760767eebe25d898e31f66f6feec.js","_expo/static/js/web/[cle]-19e9127b0dfe4bb79235b190d0a39e0f.js","_expo/static/js/web/[cle]-72085450182ee5ebd4159a883a69674e.js","_expo/static/js/web/[cle]-856a6c08bcefa36e68c7300d26401fe1.js","_expo/static/js/web/[cle]-951a38a4fa004ca3477b4e9c2fafccba.js","_expo/static/js/web/[cle]-a0eb614749b003099dbae09d2b621c87.js","_expo/static/js/web/__common-653e6e6a33d1d2d2db977e8593050272.js","_expo/static/js/web/__expo-metro-runtime-58e8f654586b3f72ac39054d221562bd.js","_expo/static/js/web/_layout-569eafe5580f55ff3dcaad6029ad283f.js","_expo/static/js/web/_layout-5c63d8fc650f69f41b805e4599c0fbda.js","_expo/static/js/web/a-propos-8c7413d31590c7d25fb638595fd25b60.js","_expo/static/js/web/accueil-d5d2c44220163e9b6e57f1609ef92ae0.js","_expo/static/js/web/appareils-0a7d83d8953d78de6edf9afda20c1bc2.js","_expo/static/js/web/bienvenue-225db3aab176a5da34e026bb153afa03.js","_expo/static/js/web/code-6373ba4d6ddcf9cf2e3a6765d1ffa9c9.js","_expo/static/js/web/confidentialite-03523e594614fffdd97adbae63a2d09e.js","_expo/static/js/web/connexion-01cb070c7d20acfec312a6358982607f.js","_expo/static/js/web/demo-seance-f24c90d70f6f5095793815719c2b6b01.js","_expo/static/js/web/entree-f3d35be20003ceba51b88bd609c61eb9.js","_expo/static/js/web/entry-6db540ccdaf63244cfa3c1ede8f2a2e1.js","_expo/static/js/web/index-997d3f402426adf537fa45cc3e660a33.js","_expo/static/js/web/inscription-9d5291bbbacb19586242437a980d0cba.js","_expo/static/js/web/mot-de-passe-8200029f54b54887547e81536aed7cee.js","_expo/static/js/web/perfs-355bcd3a728fa0a24ecae9c650aa8299.js","_expo/static/js/web/profil-556d546b188b09319e1f6560fb99617f.js","_expo/static/js/web/seance-ac4caa391d75f06e7aaaefb0e91f5148.js","assets/assets/fonts/Archivo-Bold.52703e2a5683f90edd755d43745f72d2.ttf","assets/assets/fonts/Archivo-ExtraBold.360d1ec3bd994efd38f12dc4b5c29713.ttf","assets/assets/fonts/Archivo-Medium.e0e558b6841a60816fd41e265c78731e.ttf","assets/assets/fonts/Archivo-Regular.42787d5a4b0b2b29375f7b03f57a4c09.ttf","assets/assets/fonts/Archivo-SemiBold.70b366082fe5155743155409bfbb7fe4.ttf","assets/assets/fonts/ArchivoLarge-BlackItalic.f982896e49b2ba785040208c2504e58b.ttf","assets/assets/fonts/ArchivoLarge-Bold.dead73e24e1fb0d168c858acdddf8a76.ttf","assets/assets/fonts/ArchivoLarge-ExtraBold.34525e602d1b0a32d1aeabe11675c1e0.ttf","assets/assets/fonts/ArchivoLarge-ExtraBoldItalic.03f803a4d77a0c5b62a9bae0feacbe89.ttf","assets/assets/fonts/ArchivoLarge-SemiBoldItalic.526141306d61cb93c7207797f0635cea.ttf","assets/assets/fonts/MartianMono-Regular.c2541163dc19cf4b177905fb43a2b12d.ttf","assets/assets/images/logo-biathlaim-negatif.07d244707521b9123850cb358617754e.png","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","favicon.ico","fonts/archivo-variable.woff2","fonts/martian-mono-variable.woff2","hors-ligne.js","icone-180.png","icone-192.png","icone-512.png","./","manifest.json"];
const ACCUEIL = new URL('./', self.location).href;
const copie = (requete) => caches.open(CACHE).then((c) => c.match(requete));

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FICHIERS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((cles) => Promise.all(cles.filter((k) => k.startsWith('biathlaim-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const requete = e.request;
  if (requete.method !== 'GET' || !requete.url.startsWith(ACCUEIL)) return;
  if (requete.mode === 'navigate') {
    // Page : la version en ligne si le réseau répond ; la copie s'il est absent ou trop lent (4 s).
    const reseau = fetch(requete);
    const secours = reseau.catch(() => copie(ACCUEIL));
    const lent = new Promise((ok) => setTimeout(ok, 4000)).then(() => copie(ACCUEIL)).then((r) => r || secours);
    e.respondWith(Promise.race([secours, lent]));
    return;
  }
  // Fichiers de l'app : la copie d'abord (leurs noms changent à chaque version).
  e.respondWith(copie(requete).then((r) => r || fetch(requete)));
});
