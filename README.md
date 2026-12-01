# YROS — refonte du site

Site vitrine statique (HTML, CSS, JavaScript, sans build) pour Yros, le logiciel de paie 100 % en ligne.

- `index.html` : accueil (hero bento, fonctionnalités en onglets, onboarding en 4 étapes, simulateur, tarifs, FAQ)
- `a-propos.html` : histoire, valeurs, cibles, avantages
- `contact.html` : coordonnées, formulaire message ou démo
- `demo.html` : demande de démo
- `assets/css/style.css` : charte (bleu pétrole #004C5F, orange solaire #EA580C, jaune #EAB308), polices Plus Jakarta Sans + Inter
- `assets/js/main.js` : en-tête, pied de page, tous les liens du site actuel (objet `LINKS`), interactions
- `assets/img/` : photos (Freepik sous licence)

Liens repris de yros.io : connexion (`/connexion`), simulateur (`/simulateur`), démo, contact, SDA Conseils, EXCO Sénégal, Kreston Global, contact@yros.io, +221 33 869 13 00.

Les formulaires ouvrent un email prérempli vers contact@yros.io. Pour les brancher sur l'API Yros, remplacer l'envoi dans `main.js`.

Import Figma : ouvrir le site avec `?capture=1` (toutes les animations d'apparition désactivées) dans le plugin html.to.design.

Aperçu local : `python3 -m http.server` puis http://localhost:8000
