# Interface Web de Social Services

Cette interface Next.js fait partie du [projet de stage de fin d’études](../README.md). Les pages du dossier [app](app) utilisent des composants React en TypeScript et des styles Tailwind CSS.

## Démarrage

Lancer au préalable l’API Spring Boot sur le port 8080 avec une base MySQL de test. Dans le dossier `frontend`, exécuter les commandes suivantes.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000). Utiliser `npm run build` pour vérifier la compilation. La configuration actuelle de Next.js désactive les contrôles de types et de lint pendant cette étape.

## Navigation

| Dossier | Parcours |
|---|---|
| [app/auth](app/auth) | Inscription et connexion. |
| [app/client](app/client) | Tableau de bord, profil, demande d’appareillage et suivi. |
| [app/admin](app/admin) | Catalogue, événements, bénéficiaires et traitement des demandes. |

Utiliser uniquement des données de démonstration. Les contrôles d’accès côté serveur doivent être complétés avant un usage réel.

## Licence

La documentation d’origine de cette interface indique une licence MIT. L’archive ne comporte pas de fichier `LICENSE` séparé.
