# BIYOU — Bijouterie en ligne (Tunisie)

Projet du module **Développement Web Avancé** — Master E-Business, ESEN.

Réalisé par **Chaima Amri** et **Ryma Mechlaoui**.

**Site en ligne : https://biyou.onrender.com**

(Hébergement gratuit : la première ouverture peut prendre une minute.)

BIYOU est une boutique de bijoux en ligne. Les clients consultent les produits, remplissent un panier et commandent avec paiement à la livraison. Un administrateur gère les produits, les catégories, les commandes et les messages.

## Technologies

| Partie       | Outils                                                               |
| ------------ | -------------------------------------------------------------------- |
| Backend      | Node.js, Express, MongoDB, Mongoose                                  |
| Sécurité     | JWT (`jsonwebtoken`), mots de passe hachés avec `bcryptjs`           |
| Validation   | `express-validator`, plus les validations du schéma Mongoose         |
| Frontend     | React (Vite), React Router, Redux Toolkit (panier), Context API (auth) |

## Structure du projet

```
biyou-app/
├── server/                    API REST (Express)
│   ├── server.js              point d'entrée
│   ├── config/database.js     connexion à MongoDB
│   ├── models/                User, Product, Category, Order, Message
│   ├── controllers/           logique de chaque route
│   ├── routes/                définition des routes
│   ├── middlewares/           logger, authMiddleware, validateMiddleware, errorMiddleware
│   ├── validators/            règles express-validator
│   ├── seed/                  données de démonstration + création de l'admin
│   └── postman/               collection Postman pour tester l'API
└── client/                    site React
    ├── public/images/         logo, photos des produits
    └── src/
        ├── api.js             appels à l'API (ajoute le token JWT)
        ├── redux/             store.js, cartSlice.js (panier : addToCart, removeFromCart, updateQuantity, clearCart)
        ├── context/           AuthContext (connexion)
        ├── components/        Header, Footer, ProductCard...
        └── pages/             pages du site + pages admin
```

## Installation

Prérequis : **Node.js 20+** et **MongoDB**, installé en local ou sur MongoDB Atlas.

### 1. Backend

```bash
cd server
npm install
cp .env.example .env      # puis modifier JWT_SECRET (et MONGODB_URI si besoin)
npm run seed              # ajoute les catégories, les produits et le compte admin
npm run dev               # API sur http://localhost:3000
```

### 2. Frontend (dans un deuxième terminal)

```bash
cd client
npm install
npm run dev               # site sur http://localhost:5173
```

Vite envoie automatiquement les requêtes `/api` vers le serveur (port 3000).

### Compte administrateur

Le compte admin est créé par `npm run seed`, avec les valeurs du fichier `.env` :

- email : `admin@biyou.tn`
- mot de passe : `Admin123`

Une inscription normale crée toujours un compte **client** : le rôle `admin` ne peut pas être choisi à l'inscription.

## Mise en ligne (Render + MongoDB Atlas)

En production, un seul service Render fait tourner Express. Il sert l'API (`/api/...`) et le site React construit (`client/dist`). La configuration est dans `render.yaml`.

### 1. Base de données sur MongoDB Atlas (gratuit)

1. Créer un compte sur https://www.mongodb.com/cloud/atlas, puis un cluster **M0 (Free)**.
2. **Database Access** : créer un utilisateur avec un mot de passe.
3. **Network Access** : ajouter `0.0.0.0/0` (Render n'a pas d'adresse IP fixe).
4. **Connect > Drivers** : copier l'adresse et ajouter le nom de la base `biyou` avant le `?` :
   `mongodb+srv://UTILISATEUR:MOTDEPASSE@cluster0.xxxxx.mongodb.net/biyou?retryWrites=true&w=majority`

### 2. Remplir la base Atlas (depuis son PC)

Dans PowerShell, dans le dossier `server`. Choisir un mot de passe admin **différent** de celui de la version locale :

```powershell
$env:MONGODB_URI="mongodb+srv://...mongodb.net/biyou?retryWrites=true&w=majority"
$env:ADMIN_PASSWORD="UnMotDePasseSolide"
npm run seed
```

### 3. Déploiement sur Render (gratuit)

1. Créer un compte sur https://render.com avec GitHub.
2. **New > Blueprint**, choisir le dépôt `biyou` : Render lit `render.yaml`.
3. Coller l'adresse Atlas dans la variable `MONGODB_URI`, puis **Apply**.
4. Après le build (quelques minutes), le site est disponible sur `https://biyou-xxxx.onrender.com`.

Le plan gratuit de Render met le service en veille après 15 minutes sans visite. La première ouverture prend alors environ une minute.

### Version GitHub Pages

Une vitrine statique est aussi publiée sur https://chaymaamri.github.io/biyou/ (`.github/workflows/deploy.yml`). Elle n'a pas de serveur : la boutique y est vide.

## Routes de l'API

Base : `http://localhost:3000/api`

| Méthode | Route                       | Accès          | Description                                  |
| ------- | --------------------------- | -------------- | -------------------------------------------- |
| POST    | `/auth/register`            | Public         | Inscription (renvoie un token)               |
| POST    | `/auth/login`               | Public         | Connexion (renvoie un token)                 |
| GET     | `/users/profile`            | Connecté       | Voir son profil                              |
| PUT     | `/users/profile`            | Connecté       | Modifier son profil                          |
| GET     | `/users`                    | Admin          | Liste des clients                            |
| GET     | `/products`                 | Public         | Liste avec filtres, tri et pagination        |
| GET     | `/products/:id`             | Public         | Un produit                                   |
| POST    | `/products`                 | Admin          | Créer un produit                             |
| PUT     | `/products/:id`             | Admin          | Modifier un produit (complet)                |
| PATCH   | `/products/:id`             | Admin          | Modifier une partie (ex. le stock)           |
| DELETE  | `/products/:id`             | Admin          | Supprimer un produit                         |
| GET     | `/categories`               | Public         | Liste des catégories                         |
| POST    | `/categories`               | Admin          | Créer une catégorie                          |
| PUT     | `/categories/:id`           | Admin          | Modifier une catégorie                       |
| DELETE  | `/categories/:id`           | Admin          | Supprimer (refusé si elle contient des produits) |
| POST    | `/orders`                   | Connecté       | Passer une commande                          |
| GET     | `/orders/mine`              | Connecté       | Mes commandes                                |
| GET     | `/orders/:id`               | Propriétaire ou admin | Une commande                          |
| GET     | `/orders`                   | Admin          | Toutes les commandes (`?status=en attente`)  |
| PATCH   | `/orders/:id/status`        | Admin          | Changer le statut                            |
| GET     | `/orders/stats`             | Admin          | Chiffres du tableau de bord                  |
| POST    | `/messages`                 | Public         | Formulaire de contact                        |
| GET     | `/messages`                 | Admin          | Liste des messages                           |
| DELETE  | `/messages/:id`             | Admin          | Supprimer un message                         |

Exemples de filtres sur les produits :

```
GET /api/products?category=Bagues&minPrice=50&maxPrice=300
GET /api/products?sort=-price
GET /api/products?page=2&limit=6
GET /api/products?search=collier
```

Pour les routes protégées, il faut envoyer le token dans le header :

```
Authorization: Bearer <token>
```

### Codes HTTP utilisés

| Code | Signification                                                        |
| ---- | -------------------------------------------------------------------- |
| 200  | OK                                                                   |
| 201  | Ressource créée                                                      |
| 400  | Données invalides (express-validator, Mongoose, id invalide)         |
| 401  | Pas de token ou token invalide                                       |
| 403  | Rôle non autorisé (ex. un client qui supprime un produit)            |
| 404  | Ressource ou route introuvable                                       |
| 409  | Valeur déjà existante (email déjà utilisé)                           |
| 500  | Erreur du serveur                                                    |

## Tester avec Postman

1. Dans Postman, ouvrir **Import** et choisir `server/postman/BIYOU.postman_collection.json`.
2. Lancer **Auth > Login admin** puis **Auth > Register**. Les tokens sont enregistrés automatiquement dans les variables `adminToken` et `token`.
3. Copier l'`_id` d'un produit dans la variable `productId` de la collection, puis tester les autres requêtes.

## Règles métier

- Les prix d'une commande sont recalculés par le serveur à partir de la base de données. Le navigateur envoie seulement l'id du produit et la quantité.
- La livraison coûte 8 DT. Elle est gratuite à partir de 150 DT.
- Le stock est vérifié puis diminué à chaque commande. Il est remis à jour si l'admin annule la commande.
- Paiement à la livraison uniquement.
