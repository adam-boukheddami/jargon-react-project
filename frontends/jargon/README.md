# 49 — Jargon

Un glossaire collaboratif des acronymes et du jargon de l'entreprise : recherche par autocomplétion accessible (motif ARIA combobox), plusieurs définitions par terme triées par votes « utile ». Toute contribution passe par un modérateur, qui ne valide jamais la sienne ; les recherches sans résultat sont comptées pour combler les manques.

Application React (TypeScript strict, Vite, React Router, Sass) **branchée sur l'API Spring Boot** du dossier `backend/`. L'API bouchonnée d'origine (`src/mocks/`) est conservée comme implémentation de test, activable avec `VITE_API_MODE=mock`.

Spécification de l'API : [`project/CLAUDE.md`](../../../CLAUDE.md), §5.49.

## Démarrer

Version de Node : **26.13.1** (fichier `.nvmrc`), avec npm 11.20 ; Vite 8.3, React 19.3 et React Router 8.5.

```bash
# 1. le backend (depuis la racine du dépôt), voir le README racine
cd backend && cp .env.example .env && docker compose up --build -d && cd -

# 2. le front
cd frontends/jargon
nvm use            # lit .nvmrc (nvm install si la version manque)
npm install
npm run seed       # crée les comptes et le glossaire de démonstration dans le backend
npm run dev        # http://localhost:5149
```

Le backend n'autorise (CORS) que les origines `localhost:5101` à `5111`. Le front appelle donc `/api` en relatif : en développement le proxy de Vite (`vite.config.ts`) relaie vers `http://localhost:8080` en réécrivant l'en-tête `Origin`, et dans l'image Docker nginx fait de même (`nginx.conf`). La cible du proxy se change avec `API_PROXY_TARGET`, et `VITE_API_URL` permet d'appeler une API sur une autre origine.

Sans backend : `npm run dev:mock` sert l'application avec l'API bouchonnée en mémoire.

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement sur le port 5149, branché sur le backend |
| `npm run dev:mock` | Idem, avec l'API bouchonnée (aucun backend nécessaire) |
| `npm run seed` | Crée dans le backend les comptes, le rôle MODERATOR et le glossaire de démonstration (rejouable) |
| `npm run build` | Vérification TypeScript (strict) puis build Vite dans `dist/` |
| `npm run preview` | Sert le build de `dist/` sur le port 5149 (même proxy `/api`) |
| `npm run lint:styles` | Vérifie que la feuille Sass globale compile |
| `npm run storybook` | Storybook sur le port 6006 |
| `npm run build-storybook` | Build statique de Storybook |
| `npm run test:stories` | Joue toutes les stories dans Chromium (Vitest) : rendu, fonctions `play`, accessibilité (axe) |
| `npm run test:e2e` | Tests Playwright (lance les serveurs de développement, backend requis) |

Avec Docker, depuis ce dossier : `docker compose up --build -d` (même port, backend joint via `host.docker.internal:8080`), `docker compose down` pour arrêter.

## Comptes de démonstration

Créés par `npm run seed` et rappelés sur la page de connexion (bouton « Utiliser »). Le backend impose 8 caractères minimum ; le mot de passe de l'admin est celui de `backend/.env`.

| E-mail | Mot de passe | Rôle |
|---|---|---|
| admin@example.com | change-me | ADMIN — recherches sans résultat, gestion des utilisateurs |
| mod@example.com | mod12345 | USER — MODERATOR, deux contributions en attente |
| alice@example.com | alice123 | USER — contributrice |
| bob@example.com | bob12345 | USER — nouvel arrivant |

En mode bouchonné, les comptes d'origine restent valables (`admin123`, `mod123`, `alice123`, `bob123`).

## Routes

Toutes les routes, sauf `/login`, exigent d'être connecté ; une page demandée sans session y ramène après la connexion. Les routes **ADMIN** redirigent un utilisateur simple vers l'accueil.

| Route | Page | Accès | Description |
|---|---|---|---|
| `/login` | `LoginPage` | Public | Connexion |
| `/` | `SearchPage` | Connecté | Recherche par autocomplétion (combobox ARIA) |
| `/glossary` | `GlossaryPage` | Connecté | Glossaire de A à Z |
| `/terms/:id` | `TermPage` | Connecté | Fiche d'un terme : définitions votées, termes liés |
| `/propose` | `ProposePage` | Connecté | Proposer un terme |
| `/mine` | `MinePage` | Connecté | Mes contributions et leur statut |
| `/moderation` | `ModerationPage` | Connecté | Contributions en attente (MODERATOR) |
| `/missing` | `MissingPage` | ADMIN | Recherches fréquentes sans résultat |
| `/users` | `UsersPage` | ADMIN | Gestion des utilisateurs (CRUD) ; accès par le badge « admin » de l'en-tête |

## Organisation

```
src/
├── main.tsx                 # point d'entrée
├── App.tsx                  # routes et layout (aucune logique d'authentification)
├── api/                     # couche d'accès au backend
│   ├── http.ts              #   fetch, jeton Bearer, timeout 70 s, refresh sur 401, erreurs normalisées
│   ├── session.ts           #   jetons (accès en mémoire, refresh en sessionStorage), expiration
│   ├── auth.ts, jargon.ts, users.ts   # un module par domaine
│   ├── mockUsers.ts         #   gestion des utilisateurs en mémoire pour le mode bouchonné
│   ├── errors.ts            #   isApiError, errorMessage, splitErrors (erreurs par champ)
│   ├── types.ts             #   DTO de l'API
│   └── index.ts             #   `api` : backend ou bouchon selon VITE_API_MODE
├── auth/                    # AuthProvider, useAuth, useUser, RequireAuth
├── hooks/                   # useResource (chargement + erreur + réessai), useSuggestions
├── components/
│   ├── ui/                  # librairie générique : Button, Field, Table, Dialog…
│   ├── layout/              # AppLayout, AppHeader, AuthLayout
│   ├── search/ glossary/ term/ contribution/ moderation/ auth/ users/   # composants métier
│   └── <Composant>/         #   Composant.tsx + Composant.module.scss + Composant.stories.tsx
├── pages/                   # une page par route : état, appels API, composition — aucun CSS
├── mocks/                   # API bouchonnée d'origine (inchangée)
└── styles/                  # _tokens.scss (couleurs, espacements…) et main.scss (reset global)
e2e/                         # Playwright : specs, données de démonstration (seed), captures de référence
.storybook/                  # configuration Storybook et setup Vitest
```

## Démarche

Les contraintes étaient de ne pas toucher au backend et de ne pas changer le visuel. Toute la démarche part de là : **poser d'abord un filet de sécurité qui détecte le moindre changement visuel ou fonctionnel, puis refactorer par petits pas vérifiés**, et seulement ensuite ajouter des fonctionnalités. L'historique git suit cet ordre, un commit par pas (`test:`, `refactor:`, `feat:`, `fix:`).

### 1. Le filet de sécurité avant tout refactoring

Les premiers commits extrayaient des composants sans filet (`LoginField`, `DefinitionCard`, `ModerationCard`…) et ont introduit une régression, corrigée ensuite par `fix: repair ModerationCard state and list keys`. Le refactoring a donc été mis en pause pour poser des tests :

- **Tests E2E Playwright** sur les parcours principaux (connexion, recherche au clavier, glossaire, vote, proposition, modération, droits). Les sélecteurs passent par les rôles et noms accessibles (`getByRole`, `getByLabel`) : ils survivent au refactoring et vérifient l'accessibilité au passage.
- **Tests de non-régression visuelle** : 20 captures pleine page de référence (chaque page, ses états vides, d'erreur, de succès, de chargement), avec horloge, fuseau et langue figés pour qu'elles soient reproductibles. Chaque pas de refactoring devait les garder **identiques au pixel près**.
- **Storybook** installé dès le départ, avec l'addon d'accessibilité.
- Ces tests ont tout de suite payé : un test instable a révélé une condition de course (une réponse ancienne écrasait une plus récente quand on changeait vite de filtre), corrigée par un garde « stale » dans les effets (`fix: ignore stale api responses in pages`).

À chaque pas : `lint:styles`, `build` (TypeScript strict), Playwright complet et build Storybook.

### 2. Extraire une librairie UI sans changer un pixel

- La feuille unique `main.scss` a d'abord été découpée : variables dans `_tokens.scss`, puis chaque bloc de règles déplacé dans le module CSS du composant qui l'utilise. Il ne reste dans `main.scss` que le reset global.
- Composants génériques (`components/ui/`) extraits un par un des pages : `Button`/`LinkButton`, `Badge`, `Alert`, `Card`, `Field` (+ `TextField`, `TextAreaField`, `SelectField`), `Loading`, `Empty`, `Pagination`, `Table`, `Text`, `Page`, `PageHeader`, `Row`, puis plus tard `LoadError`, `Dialog`, `ConfirmDialog`, `CheckboxField`.
- Un bug CSS d'origine a été volontairement **conservé** : `.num` (alignement à droite des nombres) était écrasé par `.table td`. Le corriger aurait changé l'affichage de la page Manques.

### 3. Des composants métier, des pages sans CSS

Les pages ont été vidées de leur balisage stylé au profit de composants métier (`SearchCombobox`, `LetterFilter`, `GlossaryList`, `TermHeader`, `DefinitionList`, `DefinitionForm`, `RelatedTerms`, `TermForm`, `ContributionCard`, `ModerationCard`, `LoginForm`, `DemoAccounts`, `AppHeader`…). **Aucune page ne contient de `className`** : une page ne fait que lire l'URL, appeler l'API, tenir l'état et composer des composants.

### 4. Brancher le backend

- `src/api/http.ts` : un seul point d'appel réseau. Il sérialise le JSON, ajoute le jeton, coupe à **70 s** (la simulation de latence du backend va jusqu'à 60 s), et transforme toute erreur, y compris réseau, timeout ou réponse non JSON, au format d'erreur unique de l'API (`ApiError`).
- Un module par domaine (`auth`, `jargon`, `users`) avec les mêmes signatures que l'ancien bouchon : les pages ont changé d'import, pas de logique.
- L'API bouchonnée est **conservée** derrière `VITE_API_MODE=mock`, et le typage impose qu'elle ait exactement la même interface. Les tests de non-régression visuelle tournent sur elle pour garder des données parfaitement stables ; les tests fonctionnels tournent sur le vrai backend.
- Le backend démarre sans données : `npm run seed` (et le projet Playwright `seed`) recrée par l'API les comptes, le rôle MODERATOR et le glossaire. Le script est rejouable.

### 5. Authentification, expiration et refresh

- Le **jeton d'accès** reste en mémoire uniquement. Le **jeton de rafraîchissement** est en `sessionStorage` : la session survit à un rechargement mais pas à la fermeture de l'onglet.
- Sur un **401**, le client appelle `/api/auth/refresh` **une seule fois pour toutes les requêtes en échec simultanées** (promesse partagée), puis rejoue chaque requête avec le nouveau jeton. Si un autre appel a déjà renouvelé le jeton, la requête est simplement rejouée.
- Si le refresh est refusé, la session est effacée, l'utilisateur est renvoyé à la connexion avec le message « Votre session a expiré », puis ramené à la page qu'il consultait. Une coupure réseau pendant le refresh ne déconnecte pas.
- Au chargement, une session enregistrée est restaurée (« Restauration de la session… ») via `/api/auth/me`.
- Vérifié aussi avec un vrai jeton de 8 s (`JWT_ACCESS_TTL=PT8S`, réglage du backend sans toucher à son code) : deux requêtes en 401, un seul refresh, deux requêtes rejouées.

### 6. Les bonnes pratiques UX/UI

- **Chargement / erreur / réessai** uniformes grâce au hook `useResource`, qui ignore aussi les réponses périmées. Toute erreur de chargement propose « Réessayer » (`LoadError`).
- **Pas de double envoi** : boutons désactivés avec libellé d'attente (« Envoi… », « Publication… », « Enregistrement… ») sur tous les formulaires, votes et décisions de modération.
- **Erreurs par champ** : les `fields` des erreurs de validation de l'API s'affichent sous le champ concerné (`aria-invalid` + `aria-describedby`). Les autres erreurs restent dans l'alerte du formulaire.
- Corrections : il y avait deux `autoFocus` sur la connexion (le focus va maintenant sur Email) ; une erreur réseau sur la modération affichait « Réservé aux modérateurs » ; une erreur du glossaire ne disparaissait jamais ; une carte modérée restait affichée jusqu'au rechargement.
- Vérifié avec la **simulation de latence et de pannes** du backend (`/api/simulation`) : le projet Playwright `resilience` couvre une panne 503 puis le réessai, un 401 persistant (pas de boucle de refresh ni de déconnexion) et 1 s de latence (chargement visible, vote désactivé).
- Deux captures de référence ont été mises à jour, et uniquement pour ces corrections : la position du focus sur la page de connexion, et la carte modérée qui disparaît.

### 7. La gestion des utilisateurs (CRUD)

- `/users` (ADMIN) : liste paginée avec recherche côté serveur, création et modification dans une boîte de dialogue modale native (`<dialog>` : focus piégé, Échap), suppression avec confirmation.
- Les erreurs métier du backend sont expliquées dans la boîte de dialogue : `EMAIL_ALREADY_USED`, `LAST_ADMIN_REQUIRED`, erreurs de validation par champ.
- **Son propre compte est protégé** : on ne peut ni le supprimer, ni changer son rôle, ni le désactiver, et l'interface explique pourquoi. Si on modifie son nom ou son email, l'en-tête se met à jour.
- **Accès** : ajouter « Utilisateurs » dans la navigation la faisait passer sur deux lignes chez un admin à 1280 px, ce qui changeait le visuel de toutes les pages admin. Le badge « admin » existant est donc devenu le lien vers `/users`. Au repos, l'en-tête est identique au pixel près ; le badge prend un contour au survol, au focus et sur la page active.

### 8. Jouer les stories comme des tests

`npm run test:stories` (addon Vitest de Storybook, Chromium) rend chaque story, exécute ses fonctions `play` et passe chaque rendu à axe. Ces tests ont trouvé et fait corriger :
- des en-têtes de colonne vides : nouvelle option `hideHeader` de `Table`, avec un texte lu par les lecteurs d'écran ;
- le nom accessible du badge admin, qui ne contenait pas son texte visible.

**Dette connue** : le vert « succès » et l'option active de l'autocomplétion ont un contraste de 4,48:1 et 4,34:1, sous le seuil WCAG AA de 4,5:1. Les corriger changerait les couleurs du site : la règle `color-contrast` est donc désactivée **seulement sur les stories concernées**, de façon explicite.

## Contrat des composants

- **Composant autonome** : un dossier par composant avec `Composant.tsx`, `Composant.module.scss` (qui importe `styles/tokens`) et `Composant.stories.tsx`, avec un cas par état (vide, erreur, envoi en cours, désactivé…) et des fonctions `play` pour les interactions.
- **Aucune prop `className` ni `style`** : l'apparence se choisit par des props typées (`variant`, `size`, `tone`, `gap`, `justify`…). Un composant ne peut pas être restylé de l'extérieur, et une page ne peut pas porter de CSS.
- Les composants UI ne connaissent pas le métier ; les composants métier reçoivent des DTO typés et remontent des intentions (`onApprove`, `onReject(reason)`, `onToggleVote`, `onSubmit(values)`). Ils n'appellent jamais l'API eux-mêmes.
- Les actions asynchrones sont des callbacks qui **renvoient une promesse** : le composant gère seul son état d'envoi (bouton désactivé) et la page gère le résultat.
- Les formulaires gardent leur propre état. Pour pré-remplir un formulaire, on le recrée avec une `key` plutôt que de synchroniser des props.
- Accessibilité dans le contrat : `Field` relie label, aide et erreur ; `Alert` choisit `role="alert"` ou `role="status"` selon sa variante ; `Table` gère les en-têtes masqués visuellement ; `Dialog` est nommé par son titre.

Exemples de réutilisation et de spécialisation :
- `Field` sert de base à `TextField`, `TextAreaField` et `SelectField` ;
- `Alert` sert de base à `LoadError` ;
- `Dialog` sert de base à `ConfirmDialog` ;
- `Table` sert à `DemoAccounts`, à la page Manques et à `UserTable` ;
- `Card` (polymorphe : `div`, `li`, `article`, `form`…) sert à toutes les cartes métier ;
- `useResource` sert à toutes les pages qui chargent des données.

## Tests

| Commande | Projet | Contenu |
|---|---|---|
| `npm run test:e2e` | `seed` | Remplit le backend (comptes, rôle, glossaire) |
| | `backend` | Parcours fonctionnels sur le vrai backend : connexion, recherche, glossaire, vote, proposition, modération, session (restauration, refresh, expiration), utilisateurs (CRUD, compte désactivé, doublon, dernier admin, droits) |
| | `resilience` | Simulation de pannes et de latence du backend, en série après `backend` |
| | `mock` | 23 captures de non-régression visuelle sur l'API bouchonnée (port 5199) |
| `npm run test:stories` | `storybook` | 169 stories : rendu, interactions (`play`), accessibilité axe |

Les tests créent des données aux noms uniques et peuvent être rejoués sur le même backend.
