LIA — PREMIÈRE VERSION HYBRIDE
===============================

CE QUI EST DÉJÀ PRÉVU
- Interface mobile installable comme une application (PWA).
- Carnet SDQ enregistré localement dans le navigateur du téléphone.
- Historique récent de discussion enregistré localement.
- Assistant IA en ligne via le serveur et l'API Responses.
- Instructions scientifiques : distinguer faits, hypothèses et spéculations.

IMPORTANT
Le carnet et l'interface peuvent fonctionner hors ligne après le premier chargement.
Les réponses intelligentes nécessitent Internet et un serveur configuré.
Cette archive est le code source : elle n'est pas encore publiée sur Internet.

SÉCURITÉ
Ne colle JAMAIS une clé API dans public/app.js, index.html ou dans un message.
La clé doit être une variable d'environnement sur le serveur uniquement.
Ne partage pas cette archive avec une clé secrète ajoutée dedans.
L'utilisation d'une API peut entraîner des frais. Avant toute activation ou dépense,
vérifie les conditions et fais-toi accompagner par un adulte responsable si nécessaire.

LANCEMENT SUR UN SERVEUR NODE.JS
1. Installer Node.js 20 ou plus récent sur l'environnement d'hébergement.
2. Décompresser ce dossier.
3. Dans le dossier, exécuter : npm install
4. Configurer OPENAI_API_KEY dans les variables secrètes de l'hébergeur.
5. Facultatif : définir OPENAI_MODEL (par défaut gpt-6.3-astra).
6. Exécuter : npm start
7. Ouvrir l'adresse HTTPS fournie par l'hébergeur sur Android.
8. Dans le navigateur, menu ⋮ > Ajouter à l'écran d'accueil / Installer.

SUR TÉLÉPHONE
Une fois l'application publiée en HTTPS et ouverte une première fois,
utilise le menu du navigateur pour l'ajouter à l'écran d'accueil.
Les notes sont conservées dans le stockage du navigateur : évite d'effacer
les données du site si tu veux les garder. Fais régulièrement une copie de tes notes.

LIMITES
- Pas de navigation web autonome dans cette première version.
- Pas encore d'import de documents ni d'analyse d'images.
- Les notes ne sont pas synchronisées entre appareils.
- Le concept de portail SDQ reste spéculatif et n'est pas une technologie démontrée.
