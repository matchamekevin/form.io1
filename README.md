# Inscription & Connexion Form.io — Angular Premium (Design Novi)

Formulaires d'inscription et de connexion Angular utilisant le composant **Form.io** (`@formio/angular`), avec un design premium sobre et professionnel (palette **blanc / noir / vert**, sans dégradés).

## Stack technique

- **Angular 21** (standalone, SCSS, routing, sans SSR)
- **@formio/angular 11** + **formiojs 4.21** (rendering de formulaire dynamique)
- **TypeScript 5.9**
- **Inter** (auto-hébergée dans `src/assets/fonts/`, préchargée)
- **Icônes SVG inline** (sans police externe)

## Structure du projet

Le projet est à la racine du dossier `form.io1/` :

```
form.io1/
├── package.json
├── angular.json
├── tsconfig.json / tsconfig.app.json
├── README.md
├── src/
│   ├── index.html
│   ├── main.ts
│   └── styles.scss            # Design System Novi (SCSS)
│   └── app/
│       ├── app.component.ts
│       ├── app.config.ts      # FormioModule importé ici
│       ├── app.routes.ts      # /inscription et /connexion
│       ├── auth/
│       │   └── auth.service.ts       # Vérification des comptes (localStorage, SHA-256)
│       ├── shared/
│       │   ├── formio.config.ts      # Options Form.io (français, alertes désactivées)
│       │   ├── navbar.component.ts
│       │   └── password-toggle.directive.ts  # Bouton œil sur les champs password
│       ├── login/
│       │   ├── login.component.ts / .html / .scss
│       │   └── login.form.ts         # Définition JSON du formulaire de connexion
│       └── registration/
│           ├── registration.component.ts
│           ├── registration.component.html
│           ├── registration.component.scss
│           └── registration.form.ts   # Définition JSON du formulaire d'inscription
```

## Prérequis

- Node.js >= 18
- npm

## Installation & lancement

Depuis le dossier **`form.io1/`** (machine connectée à internet pour `npm install`) :

```bash
cd "/home/kev/Bureau/new year - new me/form.io1"
npm install
npm start
# ou : ng serve

# Puis ouvrir http://localhost:4200
```

L'inscription s'affiche sur `/inscription` (redirigée depuis `/`) et la connexion sur `/connexion`.

> 💡 `ng serve` surveille les fichiers en temps réel : toute modification enregistrée dans le code se reflète immédiatement dans le navigateur (hot-reload natif).

## Design System Novi

Palette stricte **blanc / noir / vert**, aucun dégradé :

| Rôle | Code | Usage |
|------|------|-------|
| Vert primaire | `#059669` | Boutons, bordures focus, étoiles requis |
| Vert foncé | `#047857` | Hover, liens, accents |
| Vert clair | `#d1fae5` | Fond alertes succès |
| Noir principal | `#0f172a` | Titres, texte principal |
| Texte secondaire | `#334155` | Libellés, sous-textes |
| Blanc | `#ffffff` | Carte, inputs |
| Fond | `#f8fafc` | Fond de page |
| Bordure | `#e2e8f0` | Contours des composants |

## Comment ça marche

- **`src/app/registration/registration.form.ts`** : contient `REGISTRATION_FORM`, la définition JSON du formulaire Form.io (prénom, nom, e-mail, mot de passe, confirmation, case CGU, bouton submit).
- **`src/app/registration/registration.component.ts`** : lie le formulaire via `<formio [form]="form" [(submission)]="submission" (submit)="onSubmit($event)">`, vérifie la validité Form.io puis les identifiants via `AuthService`, et gère les bannières succès / erreur.
- **`src/app/login/`** : formulaire de connexion (e-mail + mot de passe) avec validation des champs et vérification des identifiants enregistrés.
- **`src/app/auth/auth.service.ts`** : enregistre les comptes localement avec empreinte SHA-256 du mot de passe (démonstration sans back-end).
- **`src/styles.scss`** : Design System Novi complet avec styles ciblés pour les classes Form.io (`.form-control`, `.btn.btn-primary`, `.form-check`, `.formio-errors`, etc.).

## Personnaliser le formulaire

Modifiez `src/app/registration/registration.form.ts` pour ajouter/supprimer des champs (Form.io supporte textfield, email, password, checkbox, select, etc.), puis le composant se met à jour automatiquement.

## Remplacer par un vrai back-end

`AuthService` stocke actuellement les comptes dans `localStorage` (mot de passe haché en SHA-256, jamais en clair) pour permettre l'inscription puis la connexion sans serveur. Remplacez ses méthodes `register()` / `login()` par des appels HTTP (`HttpClient`) vers votre API Form.io ou votre propre back-end.

## Dépannage

- **Avertissement VS Code `65536` (schéma JSON)** : ce n'est pas une erreur de code. C'est VS Code qui ne peut pas télécharger le schéma de validation. Vous pouvez l'ignorer ou activer `json.schemaDownload.enable` dans les paramètres VS Code.
- **Conflit de versions** : `@formio/angular@11` requiert Angular 21 (déjà configuré dans le `package.json`).
