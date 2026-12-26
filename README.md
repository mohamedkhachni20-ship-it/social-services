# Social Services

**Stage de fin d’études pour l’obtention du diplôme universitaire de technologie (DUT)**

**Mohamed Khachni**

Durant mon stage de fin d’études, j’ai travaillé sur une plateforme de gestion des demandes d’appareillage médical. Elle permet aux bénéficiaires de déposer un dossier avec des justificatifs et aux administrateurs d’examiner les demandes depuis un espace dédié.

**Next.js 14** · **React 18** · **TypeScript** · **Tailwind CSS** · **Spring Boot 3.2** · **MySQL**

## Le parcours d’une demande

1. Le bénéficiaire crée un compte, consulte les appareillages proposés et sélectionne un équipement.
2. Il précise la quantité, complète ses informations et joint les documents demandés.
3. Le serveur enregistre la demande avec le statut `EN_ATTENTE`.
4. L’administrateur consulte le dossier, examine les justificatifs et met à jour le statut.
5. Le bénéficiaire retrouve la décision dans son espace de suivi.

Le portail comprend également une liste d’événements et des écrans d’administration pour gérer les bénéficiaires, les équipements et les événements.

## Architecture

```mermaid
flowchart LR
    A[Espace bénéficiaire] --> C[Next.js et React]
    B[Espace administrateur] --> C
    C -->|JSON ou formulaire multipart| D[API Spring Boot]
    D --> E[Services métier]
    E --> F[Spring Data JPA]
    F --> G[(MySQL)]
    E --> H[Stockage local des fichiers]
```

Le navigateur échange des objets JSON avec les contrôleurs REST. Pour un dossier accompagné de pièces jointes, il envoie les champs et les fichiers dans une requête `multipart/form-data`. Le serveur sépare la gestion des données relationnelles et l’écriture des documents sur disque.

| Composant | Responsabilité |
|---|---|
| [Espace bénéficiaire](frontend/app/client) | Profil, formulaire de demande et suivi des décisions. |
| [Espace administrateur](frontend/app/admin) | Gestion du catalogue, des événements et des dossiers. |
| [Contrôleurs REST](backend/src/main/java/com/example/socialservices/controller) | Réception des requêtes, des champs et des fichiers. |
| [Services](backend/src/main/java/com/example/socialservices/service) | Traitement des demandes et gestion des pièces jointes. |
| [Entités JPA](backend/src/main/java/com/example/socialservices/entity) | Utilisateurs, bénéficiaires, administrateurs, demandes, appareillages et événements. |

## Lancer une démonstration locale

Prévoir un JDK 17, Maven, MySQL, Node.js et npm. Le serveur et l’interface se lancent dans deux terminaux distincts à partir de la racine du dépôt.

### Serveur Spring Boot

Préparer une base de démonstration `services_sociaux_db` dans MySQL. Configurer les variables dans l’environnement du processus Java. Le fichier [backend/.env.example](backend/.env.example) sert de référence et doit rester sans secret.

| Variables | Usage |
|---|---|
| `DB_USERNAME`, `DB_PASSWORD` | Compte MySQL de développement autorisé à mettre à jour le schéma. |
| `ADMIN_CIN`, `ADMIN_PHONE`, `ADMIN_PASSWORD` | Facultatif. Les trois valeurs permettent de créer un premier administrateur quand la table est vide. Utiliser un identifiant et un numéro fictifs. |

```sh
cd backend
mvn -DskipTests package
mvn spring-boot:run
```

L’API écoute sur le port 8080. Les documents sont enregistrés dans `social-services/uploads` sous le dossier personnel du compte qui lance le serveur. La configuration limite chaque fichier à 10 Mo et la requête complète à 15 Mo.

### Interface Next.js

```sh
cd frontend
npm ci --legacy-peer-deps
npm run dev
```

Ouvrir [localhost:3000](http://localhost:3000). Les appels de l’interface ciblent `http://localhost:8080`. L’option `--legacy-peer-deps` permet de réinstaller les versions de `date-fns` et `react-day-picker` conservées dans le verrouillage npm de ce projet.

### Scénario de démonstration

Avec le compte administrateur initial, ajouter un équipement au catalogue. Créer ensuite un bénéficiaire fictif et déposer une demande pour cet équipement avec des documents de test. Revenir dans l’espace administrateur pour changer le statut et vérifier le résultat dans le suivi du bénéficiaire.

## Limites et données personnelles

Cette version de stage est destinée à la démonstration locale. La configuration de sécurité laisse les routes de l’API accessibles. La séparation des écrans ne suffit donc pas à protéger les dossiers. Avant tout déploiement, il faut notamment vérifier les droits sur chaque requête et restreindre l’accès aux pièces jointes. Ne déposer aucun document réel d’identité ou de santé.

## Autres projets du DUT

[Projet de fin d’études · LaundryApp](https://github.com/mohamedkhachni20-ship-it/laundry-app) · [Stage d’initiation · Gestion d’établissement](https://github.com/mohamedkhachni20-ship-it/gestion-etablissement)
