# Studs

Application mobile React Native de gestion des étudiants, connectée à une API REST Node.js/Express avec une base MySQL.

## Prérequis

- Node.js >= 20
- MySQL
- Android Studio (avec un émulateur ou un appareil physique connecté)

## 1. Backend

```bash
cd backend
npm install
```

Configurer la connexion MySQL dans le fichier `.env` :

```bash
cp .env.example .env
```

Puis remplir les identifiants MySQL :

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe
DB_NAME=studmanager
PORT=3000
JWT_SECRET=a6NmfkjNbwk7WBsf9Knw
```

## 2. Base de données

Le script crée automatiquement la base, les tables et les données de test :

```bash
npm run setup-db
```

## 3. Lancer le backend

```bash
npm start
```

L'API tourne sur http://localhost:3000.

## 4. Application mobile

```bash
cd mobile
npm install
```

**Configurer l'adresse du backend** dans `mobile/api.js` : modifier `API_URL` selon votre cas.

- Émulateur Android : `http://10.0.2.2:3000/api`
- Appareil physique : `http://<IP_DE_VOTRE_PC>:3000/api`

Lancer l'application :

```bash
npx react-native start
```

Dans un autre terminal :

```bash
npx react-native run-android
```

## Démonstration

[Voir la vidéo de démonstration](video_demo.mp4)

## Fonctionnalités

- Inscription / Connexion (authentification JWT)
- Afficher la liste des étudiants
- Afficher le détail d'un étudiant
- Ajouter un étudiant
- Modifier un étudiant
- Supprimer un étudiant

## Structure du projet

```
StudManager/
├── backend/          # API REST (Node.js / Express / MySQL)
├── mobile/           # Application React Native
└── database.sql      # Script SQL de création de la base
```
