# NAJM Landing

Landing page responsive pour la formation NAJM, réalisée avec Vite, React et CSS natif (Sprint 02, Task 01).

**Auteur :** Meriem Idrissi Jouicha
**Groupe :** (G1 ou G2)

## Captures

### Desktop (1440 px)
![Version desktop](docs/desktop.png)

### Mobile (390 px)
![Version mobile](docs/mobile.png)

## Commandes

```bash
npm install     # installer les dépendances
npm run dev     # lancer le projet (http://localhost:5173)
npm run build   # créer la version de production
```

## Structure

```
src/
  components/
    Header.jsx        marque, liens d'ancrage, bouton Rejoindre
    Hero.jsx          titre principal, boutons, statistiques
    Program.jsx       section programme avec 3 cartes
    SectionTitle.jsx  titre de section réutilisable
    FeatureCard.jsx   carte d'une étape du programme
    Project.jsx       présentation du projet
    CTA.jsx           appel à l'action et e-mail
    Footer.jsx        marque, copyright, liens
  data/program.js     les 3 étapes du programme
  App.jsx             assemble les composants
  index.css           couleurs, mise en page, responsive
```

## Notions utilisées

- **Composants :** la page est découpée en petites fonctions qui renvoient du JSX.
- **Props :** `App` transmet `title`, `text` et `email` à `CTA` ; `Program` transmet `number`, `title` et `description` à `FeatureCard`.
- **Listes :** `program.map()` affiche les 3 cartes, avec une `key` unique pour chacune.
- **Réutilisation :** `SectionTitle` sert dans `Program` et dans `Project` (variante sombre `light`).
- **Responsive :** CSS Grid et une media query à 700 px (une colonne, liens du menu masqués).
- **Année dynamique :** `new Date().getFullYear()` dans `Footer`.
