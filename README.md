# English Options — LLCE & AMC

Un site statique d’orientation en français pour aider les lycéen·nes à découvrir les spécialités LLCE et AMC. Aucun framework, aucune compilation et aucun outil payant : le site fonctionne avec `index.html`, `styles.css`, `app.js` et `data.js`.

## Modifier le contenu (sans coder)

**Tous les textes, listes, métiers, œuvres et liens sont centralisés dans `data.js`.** Pour une mise à jour ordinaire, ne modifiez que ce fichier.

1. Ouvrez le dépôt GitHub `fred-kite/spe-anglais` et sélectionnez la branche `testing`. Cette branche sert aux essais et à la préparation des changements ; elle n’est pas la référence publique. La branche `main` est la branche de référence publiée, associée au site `https://fred-kite.github.io/spe-anglais/`.
2. Cliquez sur `data.js`, puis sur l’icône crayon **Edit this file**.
3. Repérez le bloc à modifier : les commentaires en français servent de repères. Les intitulés des clés indiquent à quoi sert chaque liste (par exemple `careers.groups`, `specialties` ou `programme.first`).
4. Remplacez le texte entre guillemets. Pour ajouter un élément à une liste, copiez une ligne/entrée existante et gardez les virgules et accolades. Dans une chaîne de caractères, écrivez `\'` pour une apostrophe si la valeur utilise des apostrophes droites, ou préférez les apostrophes typographiques `’`.
5. Cliquez sur **Commit changes…**, écrivez un court message (ex. « Mise à jour des métiers »), puis confirmez. GitHub conserve l’historique et publie le changement après le déploiement Pages.
6. Avant de mettre à jour des œuvres, vérifiez les années de validité sur le Bulletin officiel et adaptez `years`, `source`, `url` ainsi que les listes. Les liens `wiki` sont les titres de page Wikipédia en anglais, sans préfixe de domaine.

> Évitez d’effacer les virgules entre entrées ou les accolades. En cas d’erreur de syntaxe, le contenu du site ne s’affichera pas : utilisez l’aperçu GitHub Pages et corrigez `data.js`.

## Activer GitHub Pages

1. Dans le dépôt, ouvrez **Settings → Pages**.
2. Sous **Build and deployment**, choisissez **Deploy from a branch**.
3. Pour la publication de référence, choisissez `main` et le dossier **/ (root)**, puis **Save**. `testing` peut être sélectionnée temporairement pour une prévisualisation, mais cela change la branche publiée par Pages : rétablissez `main` après le test.
4. L’adresse de référence de `fred-kite/spe-anglais` est `https://fred-kite.github.io/spe-anglais/` ; vérifiez dans **Settings → Pages** que la source est bien `main` à la racine. Les mises à jour de la branche publiée sont déployées automatiquement (cela peut prendre quelques minutes).
5. Une fois le contenu vérifié dans `testing`, reportez les changements validés dans `main` : c’est `main` qui porte la version de référence du site à `https://fred-kite.github.io/spe-anglais/`. La branche `testing` reste l’espace de test/staging ; publier ou prévisualiser `testing` séparément exige de la sélectionner explicitement dans **Settings → Pages** et ne remplace pas la référence publique tant que `main` est la branche publiée.

## Fichiers

- `data.js` — contenu éditorial à actualiser.
- `index.html` — structure et zones de la page.
- `styles.css` — mise en page, couleurs, typographie et adaptations mobiles.
- `app.js` — affichage des données et interactions (menu, FAQ).

## Sources du programme LLCE

- [Première, années scolaires 2025–2026 et 2026–2027 — Bulletin officiel du 19 juin 2025](https://www.education.gouv.fr/bo/2025/Hebdo25/MENE2504606N)
- [Terminale, années scolaires 2026–2027 et 2027–2028 — Bulletin officiel du 21 mai 2026](https://www.education.gouv.fr/bo/2026/Hebdo21/MENE2611474N)
- [Programmes et ressources LLCE/AMC sur Éduscol](https://eduscol.education.gouv.fr/5814/programmes-et-ressources-en-langues-litteratures-et-cultures-etrangeres-et-regionales-voie-g)

Le programme limitatif LLCE est publié pour des années précises et évolue. Les titres choisis en classe relèvent du professeur. Vérifiez toujours l’année de validité et les consignes de l’établissement. Les débouchés présentés sont des exemples : une spécialité ne garantit pas une profession et les parcours cités nécessitent des études ou concours adaptés.
