# Inscription & Connexion Form.io — Angular Premium (Design Novi)

Formulaires d'inscription et de connexion Angular utilisant le composant **Form.io** (`@formio/angular`), dans un design Novi sobre et lumineux : palette **blanc / ardoise / vert émeraude**, carte blanche élevée et **background 3D soft en CSS pur** (volumes lumineux dégradés, sans canvas ni WebGL).

## Stack technique

- **Angular 21** (standalone, SCSS, routing, `provideZoneChangeDetection({ eventCoalescing: true })`, sans SSR)
- **@formio/angular 11** + **formiojs 4.21** (rendering dynamique des formulaires)
- **TypeScript 5.9**
- **Inter** auto-hébergée (`src/assets/fonts/inter-latin.woff2`, préchargée dans `index.html`)
- **Icônes SVG inline** (aucune police d'icônes externe)
- **Background 3D soft 100 % CSS** (`SoftBackgroundComponent`, aucune dépendance Three.js / Blender)

## Structure du projet

Le projet est à la racine du dossier `form.io1/` :

```
form.io1/
├── package.json
├── angular.json
├── tsconfig.json / tsconfig.app.json
├── README.md
├── src/
│   ├── index.html                 # Préchargement de la police Inter
│   ├── main.ts
│   ├── styles.scss                # Design System Novi + styles Form.io + fond émeraude
│   ├── assets/fonts/              # Inter (woff2 auto-hébergée)
│   └── app/
│       ├── app.component.ts
│       ├── app.config.ts          # FormioModule + FormioAppConfig local
│       ├── app.routes.ts          # /inscription et /connexion
│       ├── auth/
│       │   └── auth.service.ts         # Comptes locaux (localStorage, SHA-256)
│       ├── shared/
│       │   ├── formio.config.ts        # Options Form.io (français, alertes désactivées)
│       │   ├── navbar.component.ts     # Navbar fixe translucide + retour en haut
│       │   ├── password-toggle.directive.ts  # Bouton œil sur les champs password
│       │   └── soft-background.component.ts  # Volumes 3D soft émeraude (CSS)
│       ├── login/
│       │   ├── login.component.ts / .html / .scss
│       │   └── login.form.ts           # Définition JSON du formulaire de connexion
│       └── registration/
│           ├── registration.component.ts / .html / .scss
│           └── registration.form.ts    # Définition JSON du formulaire d'inscription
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

> 💡 `ng serve` surveille les fichiers en temps réel. Si vous **ajoutez un nouveau fichier `.ts`** à chaud, redémarrez `npm start` pour que le compilateur Angular l'intègre dans son graphe TypeScript.

## Design System Novi

Palette **blanc / ardoise / vert émeraude** :

| Rôle | Code | Usage |
|------|------|-------|
| Vert primaire | `#059669` | Boutons, bordures focus, étoiles requis, marque |
| Vert foncé | `#047857` | Hover, liens, accents |
| Vert clair | `#d1fae5` | Fond des bannières de succès |
| Noir principal | `#0f172a` | Titres, texte principal |
| Texte secondaire | `#334155` | Libellés, sous-textes |
| Blanc | `#ffffff` | Carte, champs de saisie |
| Fond | `#f8fafc` | Base du fond de page (teintée émeraude par le background) |
| Bordure | `#e2e8f0` | Contours des composants |

### Background 3D soft

`src/app/shared/soft-background.component.ts` compose une scène fixe (`position: fixed; inset: 0; z-index: -1; pointer-events: none`) complètement **hors du flux du layout** : elle ne peut donc jamais modifier la hauteur de la page ni créer de scroll infini.

- Quatre volumes lumineux aux dégradés radiaux émeraude (haut-gauche, bas-droite, orbe à droite, horizon) + un halo et une onde qui se dilate derrière la carte, trois lucioles lumineuses et un reflet diagonal
- Ombres **teintées** à la palette (jamais noir pur), bords toujours diffus : aucun cadre visible autour du formulaire
- Animations composées uniquement sur `transform` / `opacity` (dérives avec légère rotation, respiration, pulsation, lucioles en diagonale, cycles de 9 à 19 s), désactivées si `prefers-reduced-motion: reduce`
- `body::before` / `body::after` dans `src/styles.scss` ajoutent les halos émeraude de base et une vignette douce

Pour ajuster l'intensité du vert, modifiez les `rgba(...)` des volumes dans `soft-background.component.ts` et les gradients de `body::before` dans `src/styles.scss`. La carte (`.register-card`) reste blanche à 94 % avec une ombre émeraude diffuse pour préserver la lisibilité des champs.

## Comment ça marche

- **`src/app/app.config.ts`** : fournit `FormioModule` et un `FormioAppConfig` local (`{ apiUrl: '', appUrl: '' }`) pour éviter l'avertissement *« You must provide an AppConfig within your application! »* sans serveur Form.io.
- **`src/app/shared/formio.config.ts`** : `FORMIO_OPTIONS` (`noAlerts: true`, `disableAlerts: true`, messages français) et `FORMIO_RENDER_OPTIONS = { language: 'fr' }`. Pas de liste rouge `<formio-alerts>` : les erreurs s'affichent en ligne sous chaque champ + bannière de statut du projet.
- **`src/app/registration/registration.form.ts`** : `REGISTRATION_FORM`, définition JSON du formulaire (prénom, nom, e-mail, mot de passe, confirmation, CGU, submit).
- **`src/app/registration/registration.component.ts`** : lie le formulaire via `<formio [form]="form" [(submission)]="submission" (submit)="onSubmit($event)">`, valide les champs puis enregistre via `AuthService`, et gère la bannière succès / erreur.
- **`src/app/login/`** : formulaire de connexion (e-mail + mot de passe) avec validation et vérification des comptes enregistrés.
- **`src/app/shared/password-toggle.directive.ts`** : injecte un bouton œil / œil barré (SVG inline) dans les champs `password` de Form.io.
- **`src/app/shared/navbar.component.ts`** : navbar fixe translucide (flou d'arrière-plan), clic sur le logo `Novi` → retour en haut de page.
- **`src/app/auth/auth.service.ts`** : stocke les comptes dans `localStorage` avec empreinte SHA-256 du mot de passe (jamais en clair), pour une démo sans back-end.

## Personnaliser le formulaire

Modifiez `src/app/registration/registration.form.ts` ou `src/app/login/login.form.ts` pour ajouter/supprimer des champs (Form.io supporte textfield, email, password, checkbox, select, etc.) : le rendu se met à jour automatiquement.

## Remplacer par un vrai back-end

`AuthService` utilise `localStorage` pour permettre inscription puis connexion sans serveur. Remplacez `register()` / `login()` par des appels HTTP (`HttpClient`) vers votre API Form.io ou votre propre back-end, et renseignez l'`apiUrl` / `appUrl` dans `FormioAppConfig` (`src/app/app.config.ts`).

## Dépannage

- **Erreur « `soft-background.component.ts` is missing from the TypeScript compilation »** : le `ng serve` en cours a démarré avant la création du fichier ; redémarrez `npm start`.
- **Avertissement VS Code `65536` (schéma JSON)** : ce n'est pas une erreur de code. VS Code ne peut pas télécharger le schéma de validation ; ignorez-le ou activez `json.schemaDownload.enable`.
- **Avertissements CommonJS (`@formio/js`, `lodash`)** : propres à `@formio/angular`, sans impact sur le fonctionnement.
- **Conflit de versions** : `@formio/angular@11` requiert Angular 21 (déjà configuré dans `package.json`).
