# Tapakila — Site public

[![CI](https://github.com/Tickets-management/tickets-management-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/Tickets-management/tickets-management-ui/actions/workflows/ci.yml)

Site public de la billetterie *Tapakila* (« billet » en malgache) : catalogue des événements, réservation de billets
et suivi de ses réservations. Il consomme l'API REST
[`tickets-manage-api`](https://github.com/Tickets-management/tickets-manage-api) (Spring Boot + PostgreSQL).

| Dépôt | Rôle |
|-------|------|
| [`tickets-manage-api`](https://github.com/Tickets-management/tickets-manage-api) | API REST |
| [`tickets-management-ui`](https://github.com/Tickets-management/tickets-management-ui) | Ce site public |
| [`ticket-manage-dashboard`](https://github.com/Tickets-management/ticket-manage-dashboard) | Tableau de bord d'administration |

> Projet réalisé en 2025, refait en 2026 sur une stack à jour et branché sur l'API réelle.
> L'état d'origine est conservé par le tag [`v1-2025`](https://github.com/Tickets-management/tickets-management-ui/tree/v1-2025).

## Fonctionnalités

- **Accueil** : recherche, nombre d'événements à venir et de villes, trois prochains événements.
- **Catalogue** : recherche sans tenir compte des accents, filtres par ville et par période (à venir, passés, tous),
  tri par date ou par prix ; prix « à partir de » en ariary et mention « Complet ».
- **Fiche événement** : date, heure, lieu, organisateur, description ; choix du nombre de billets par type, limité
  au stock et au maximum par réservation, total en direct.
- **Compte** : inscription (connexion automatique ensuite), connexion, déconnexion ; retour à la page d'origine
  après la connexion. Session expirée : déconnexion automatique.
- **Mes réservations** : onglets à venir / passées / annulées / toutes, statut, montant, annulation avec confirmation
  (jusqu'à la veille de l'événement).
- **Mode clair et mode sombre** (choix mémorisé, sinon celui du système), interface en **français**, adaptée au mobile.
- Message d'attente explicite pendant le réveil de l'API hébergée gratuitement.

## Stack

Next.js 16 (App Router, export statique) · React 19 · TypeScript · Tailwind CSS 4 · axios · lucide-react · ESLint ·
GitHub Actions · Render

Le design reprend celui du tableau de bord, inspiré de [Horizon UI](https://github.com/horizon-ui/horizon-ui-chakra)
(licence MIT) : police DM Sans, violet `#422AFB`, fond `#F4F7FE` / bleu nuit `#0B1437`, cartes arrondies.

## Prérequis

- **Node.js 20.9+** (la CI utilise Node 24)
- L'API accessible, avec l'origine du site autorisée dans sa variable `CORS_ALLOWED_ORIGINS`
  (`http://localhost:3000` est autorisée par défaut).

## Lancement en local

```bash
npm install
cp .env.example .env.local   # puis renseigner l'URL de l'API
npm run dev                  # http://localhost:3000
```

| Variable | Rôle | Exemple / défaut |
|----------|------|------------------|
| `NEXT_PUBLIC_API_URL` | URL de l'API, sans `/` final | défaut `http://localhost:8080`, en ligne `https://tickets-manage-api.onrender.com` (`.env.production`) |

> Les variables `NEXT_PUBLIC_*` sont intégrées au code envoyé au navigateur : n'y mettre aucun secret.

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production : site statique dans `out/` |
| `npm run lint` | Analyse statique (ESLint) |
| `npm run typecheck` | Vérification TypeScript |
| `npm run preview` | Sert le dossier `out/` en local |

## Intégration continue

À chaque push et pull request sur `main`, la CI GitHub Actions ([`ci.yml`](.github/workflows/ci.yml)) vérifie les
dépendances (`npm audit`), lance le lint, la vérification TypeScript et le build. Sur `main`, une fois ces étapes
réussies, elle déclenche le déploiement sur Render.

## Déploiement (Render — Static Site)

Mise en place, une seule fois :

1. Sur Render : **New → Static Site**, choisir ce dépôt, branche `main`.
2. **Build Command** : `npm ci && npm run build` — **Publish Directory** : `out`.
3. **Environment** : `NODE_VERSION=24` (l'URL de l'API est déjà dans `.env.production`).
4. **Settings → Auto-Deploy** : `Off` (c'est la CI qui déploie, après le lint et le build), puis copier l'URL du
   **Deploy Hook** et l'ajouter comme secret GitHub `RENDER_DEPLOY_HOOK_URL` :
   `gh secret set RENDER_DEPLOY_HOOK_URL -R Tickets-management/tickets-management-ui`.
5. Côté API, ajouter l'URL du site (ex. `https://tickets-management-ui.onrender.com`) à `CORS_ALLOWED_ORIGINS`.

Tant que le secret n'est pas défini, l'étape de déploiement est ignorée (avec un avertissement) sans faire échouer la CI.

## Structure

```
src/
├── app/            # Pages : accueil, events/, events/detail/?id=, login/, register/, reservations/, about/
├── components/     # En-tête, pied de page, cartes et visuels d'événements, composants d'interface
├── hooks/          # useSession (session partagée entre onglets), useApi (chargement, erreur, rechargement)
└── lib/            # Client API (jeton, erreurs traduites), session, catalogue, formats (ariary, dates), types
```

La fiche d'un événement utilise un paramètre d'URL (`/events/detail/?id=12`) plutôt qu'un segment dynamique :
avec l'export statique, chaque page doit exister au moment du build, alors que les événements changent en continu.
