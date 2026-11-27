# 49 — Jargon

Un glossaire collaboratif des acronymes et du jargon de l'entreprise : recherche par autocomplétion accessible (motif ARIA combobox), plusieurs définitions par terme triées par votes « utile ». Toute contribution passe par un modérateur, qui ne valide jamais la sienne ; les recherches sans résultat sont comptées pour combler les manques.

Application React (TypeScript strict, Vite, React Router, Sass). Les appels à l'API sont **bouchonnés** dans `src/mocks/api.ts` : l'application fonctionne seule, sans backend. Les données de démonstration (`src/mocks/data.ts`) sont en mémoire et réinitialisées à chaque rechargement.

Spécification de l'API : [`project/CLAUDE.md`](../../../CLAUDE.md), §5.49.

## Démarrer

Version de Node : **26.13.1** (fichier `.nvmrc`), avec npm 11.20 ; Vite 8.3, React 19.3 et React Router 8.5.

```bash
nvm use            # lit .nvmrc (nvm install si la version manque)
npm install
npm run dev        # http://localhost:5149
```

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement sur le port 5149 |
| `npm run build` | Vérification TypeScript (strict) puis build Vite dans `dist/` |
| `npm run preview` | Sert le build de `dist/` sur le port 5149 |
| `npm run lint:styles` | Vérifie que la feuille Sass `src/styles/main.scss` compile |

Avec Docker, depuis ce dossier : `docker compose up --build -d` (même port), `docker compose down` pour arrêter.

## Comptes de démonstration

Rappelés sur la page de connexion (bouton « Utiliser »).

| E-mail | Mot de passe | Rôle |
|---|---|---|
| admin@example.com | admin123 | ADMIN — recherches sans résultat |
| mod@example.com | mod123 | USER — MODERATOR, deux contributions en attente |
| alice@example.com | alice123 | USER — contributrice |
| bob@example.com | bob123 | USER — nouvel arrivant |

## Routes

Toutes les routes, sauf `/login`, exigent d'être connecté. Les routes **ADMIN** redirigent un utilisateur simple vers l'accueil.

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

## Endpoints bouchonnés

Mêmes routes, DTO, règles métier et format d'erreur que l'API Spring Boot.

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/jargon/me/roles`
- `GET /api/jargon/suggest?q=&limit=10` — sans résultat : comptée
- `GET /api/jargon/terms?search=&letter=&team=`
- `GET /api/jargon/terms/{id}`
- `POST /api/jargon/terms`
- `POST /api/jargon/terms/{id}/definitions`
- `PUT /api/jargon/definitions/{id}/vote`
- `DELETE /api/jargon/definitions/{id}/vote`
- `GET /api/jargon/moderation` — MODERATOR
- `POST /api/jargon/moderation/{id}/approve`
- `POST /api/jargon/moderation/{id}/reject`
- `GET /api/jargon/me/contributions`
- `GET /api/jargon/admin/missing` — ADMIN

## Organisation

```
src/
├── main.tsx          # point d'entrée
├── App.tsx           # contexte d'authentification, en-tête, routes
├── pages/            # une page par route
├── mocks/api.ts      # API bouchonnée (mockApi)
├── mocks/data.ts     # données de démonstration
└── styles/main.scss  # feuille de style unique
```
