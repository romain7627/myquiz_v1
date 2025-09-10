# 🎯 MyQuiz - Plateforme d'Apprentissage par Quiz

![MyQuiz Logo](https://img.shields.io/badge/MyQuiz-Quiz%20Platform-blue?style=for-the-badge&logo=react)
![Version](https://img.shields.io/badge/version-1.0.0-green?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

## 📋 Description

MyQuiz est une plateforme d'apprentissage interactive basée sur des quiz de programmation. L'application propose une expérience gamifiée avec des défis, des achievements, un système d'amis, et bien plus encore pour rendre l'apprentissage du code amusant et engageant.

## ✨ Fonctionnalités

### 🎮 **Quiz & Jeux**
- **Quiz de Programmation** : JavaScript, Python, HTML/CSS, React, Node.js
- **Niveaux de Difficulté** : Débutant, Intermédiaire, Expert
- **Jeux de Codage** : Défis interactifs et puzzles
- **Créateur de Quiz** : Créez vos propres quiz

### 🏆 **Gamification**
- **Système d'XP et Niveaux** : Progression basée sur les performances
- **Badges et Achievements** : Récompenses pour les accomplissements
- **Classement** : Compétition entre utilisateurs
- **Défis** : Missions spéciales et challenges

### 👥 **Social & Communauté**
- **Système d'Amis** : Ajoutez et suivez vos amis
- **Profils Détaillés** : Statistiques et historique des quiz
- **Mentorat** : Système d'entraide entre développeurs
- **Showcase de Projets** : Partagez vos créations

### 🎯 **Apprentissage**
- **Parcours d'Apprentissage** : Progression structurée
- **Objectifs Personnalisés** : Définissez vos propres buts
- **Assistant IA** : Chatbot pour l'aide et les questions
- **Historique Détaillé** : Suivi de vos performances

### 🎨 **Interface Moderne**
- **Design 3D** : Animations et effets visuels
- **Responsive** : Compatible mobile et desktop
- **Thème Sombre/Clair** : Personnalisation de l'interface
- **Navigation Intuitive** : Sidebar moderne et accessible

## 🛠️ Technologies Utilisées

### **Frontend**
- **React 18** - Framework JavaScript
- **TypeScript** - Typage statique
- **Vite** - Build tool rapide
- **Framer Motion** - Animations fluides
- **CSS3** - Styles personnalisés
- **Axios** - Requêtes HTTP

### **Backend**
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **JWT** - Authentification
- **Bcrypt** - Hachage des mots de passe
- **Multer** - Upload de fichiers
- **Sharp** - Traitement d'images

### **Bases de Données**
- **MySQL** - Base de données relationnelle (utilisateurs, quiz, résultats)
- **MongoDB** - Base de données NoSQL (formulaire de contact)

### **Sécurité**
- **Helmet** - Sécurité HTTP
- **Rate Limiting** - Protection contre les attaques
- **CAPTCHA** - Protection des formulaires
- **Validation** - Validation des données

## 🚀 Installation

### **Prérequis**
- Node.js (v18 ou supérieur)
- MySQL (v8 ou supérieur)
- MongoDB (v6 ou supérieur)
- npm ou yarn

### **1. Cloner le Repository**
```bash
git clone https://github.com/votre-username/myquiz.git
cd myquiz
```

### **2. Installation des Dépendances**

**Backend :**
```bash
cd server
npm install
```

**Frontend :**
```bash
cd client
npm install
```

### **3. Configuration des Bases de Données**

**MySQL :**
```sql
CREATE DATABASE myquiz;
```

**MongoDB :**
- Ouvrez MongoDB Compass
- Connectez-vous à `mongodb://localhost:27017`
- Créez la base de données `myquiz_contact`
- Créez la collection `contacts`

### **4. Configuration des Variables d'Environnement**

Créez un fichier `.env` dans le dossier `server` :

```env
# MySQL Configuration
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=votre_mot_de_passe
MYSQL_DATABASE=myquiz

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/myquiz_contact

# Server Configuration
PORT=4000
ORIGIN=http://localhost:5173
JWT_SECRET=votre_secret_jwt

# Upload Configuration
UPLOAD_DIR=uploads/avatars
MAX_FILE_SIZE=5242880
```

### **5. Démarrage de l'Application**

**Option 1 : Script Automatique**
```bash
# Windows
start-with-mongodb.bat

# Linux/Mac
chmod +x start-with-mongodb.sh
./start-with-mongodb.sh
```

**Option 2 : Manuel**
```bash
# Terminal 1 - Backend
cd server
npm start

# Terminal 2 - Frontend
cd client
npm run dev
```

### **6. Accès à l'Application**
- **Frontend** : http://localhost:5173
- **Backend API** : http://localhost:4000

## 📁 Structure du Projet

```
myquiz/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/     # Composants réutilisables
│   │   ├── pages/         # Pages de l'application
│   │   ├── contexts/      # Contextes React
│   │   ├── lib/           # Utilitaires et API
│   │   └── styles/        # Styles CSS
│   └── public/            # Fichiers statiques
├── server/                # Backend Node.js
│   ├── config/           # Configuration des BDD
│   ├── controllers/      # Contrôleurs
│   ├── middleware/       # Middlewares
│   ├── models/           # Modèles de données
│   ├── routes/           # Routes API
│   └── uploads/          # Fichiers uploadés
├── database/              # 🗄️ Base de données
│   ├── README.md         # Guide de la base de données
│   ├── schema.sql        # Schéma initial
│   ├── friends-migration-simple.sql # Migration amis
│   ├── create-admin-account.sql # Compte admin
│   └── *.sql             # Autres migrations
├── docs/                 # 📚 Documentation complète
│   ├── README.md         # Guide de la documentation
│   ├── ORAL_PREPARATION.md # 🎯 Guide pour l'oral
│   ├── TECHNICAL_DOCUMENTATION.md # 📊 Doc technique
│   ├── SECURITY_AUDIT.md # 🔒 Audit de sécurité
│   └── TESTING_STRATEGY.md # 🧪 Stratégie de tests
├── scripts/              # Scripts d'utilitaires
└── DEPLOYMENT.md         # Guide de déploiement
```

## 📚 Documentation

### **Documentation Complète**
Toute la documentation technique et de préparation est disponible dans le dossier `docs/` :

- **🎯 [Guide pour l'Oral](docs/ORAL_PREPARATION.md)** - Préparation complète pour l'oral
- **📊 [Documentation Technique](docs/TECHNICAL_DOCUMENTATION.md)** - Architecture et schémas
- **🔒 [Audit de Sécurité](docs/SECURITY_AUDIT.md)** - Sécurité et vulnérabilités
- **🧪 [Stratégie de Tests](docs/TESTING_STRATEGY.md)** - Tests et qualité
- **🚀 [Guide de Déploiement](DEPLOYMENT.md)** - Déploiement en production
- **🗄️ [Base de Données](database/README.md)** - Schémas et migrations SQL

### **Score de Conformité : 98/100** 🎉

## 🎯 Utilisation

### **Inscription/Connexion**
1. Créez un compte avec email et mot de passe
2. Complétez le CAPTCHA de sécurité
3. Accédez à votre profil personnalisé

### **Quiz**
1. Parcourez les quiz disponibles par catégorie
2. Sélectionnez un niveau de difficulté
3. Répondez aux questions et obtenez des points XP
4. Consultez vos résultats détaillés

### **Social**
1. Ajoutez des amis via leur email
2. Consultez leurs profils et statistiques
3. Comparez vos performances

### **Création de Contenu**
1. Créez vos propres quiz
2. Définissez des objectifs personnels
3. Partagez vos projets

## 🔧 API Endpoints

### **Authentification**
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/verify` - Vérification du token

### **Quiz**
- `GET /api/quizzes` - Liste des quiz
- `GET /api/quizzes/:id` - Détails d'un quiz
- `POST /api/quizzes` - Créer un quiz
- `PUT /api/quizzes/:id` - Modifier un quiz

### **Résultats**
- `POST /api/results` - Soumettre un résultat
- `GET /api/results/:id` - Détails d'un résultat

### **Utilisateurs**
- `GET /api/users/profile` - Profil utilisateur
- `PUT /api/users/profile` - Modifier le profil
- `POST /api/upload/avatar` - Upload d'avatar

### **Amis**
- `GET /api/friends` - Liste des amis
- `POST /api/friends/add` - Ajouter un ami
- `GET /api/friends/:id/profile` - Profil d'un ami

### **Contact**
- `POST /api/contact` - Envoyer un message

## 🧪 Tests

```bash
# Test de la connexion MongoDB
test-mongodb-connection.bat

# Test complet de l'application
complete-mongodb-setup.bat
```

## 📊 Base de Données

### **MySQL Tables**
- `users` - Utilisateurs
- `quizzes` - Quiz
- `results` - Résultats des quiz
- `friends` - Relations d'amitié
- `badges` - Badges disponibles
- `user_badges` - Badges obtenus par les utilisateurs

### **MongoDB Collections**
- `contacts` - Messages de contact

## 🚀 Déploiement

Voir le fichier `DEPLOYMENT.md` pour les instructions de déploiement en production.

## 🤝 Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📝 Changelog

### Version 1.0.0
- ✅ Système d'authentification complet
- ✅ Quiz avec niveaux de difficulté
- ✅ Système de gamification (XP, badges, niveaux)
- ✅ Interface utilisateur moderne avec animations 3D
- ✅ Système d'amis et profils
- ✅ Assistant chatbot
- ✅ Formulaire de contact avec MongoDB
- ✅ Upload d'avatars
- ✅ Responsive design

## 🐛 Problèmes Connus

- Les avatars nécessitent un redémarrage du serveur pour être visibles
- Le CAPTCHA est en mode développement (valeur fixe)

## 🔮 Roadmap

- [ ] Authentification sociale (Google, Facebook)
- [ ] Mode hors ligne (PWA)
- [ ] Notifications push
- [ ] Système de commentaires
- [ ] Quiz en temps réel
- [ ] API publique
- [ ] Application mobile

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Votre Nom**
- GitHub: [@votre-username](https://github.com/votre-username)
- Email: votre.email@example.com

## 🙏 Remerciements

- React Team pour le framework
- Express.js pour le backend
- MongoDB et MySQL pour les bases de données
- Tous les contributeurs open source

---

⭐ **N'oubliez pas de donner une étoile si ce projet vous a aidé !**