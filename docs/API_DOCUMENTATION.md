# 🚀 DOCUMENTATION API MYQUIZ

## 📋 VUE D'ENSEMBLE

L'API MyQuiz est une API REST complète développée avec Node.js et Express.js. Elle permet la communication entre le frontend React et les bases de données MySQL et MongoDB.

## 🏗️ ARCHITECTURE API

### **Base URL**
```
http://localhost:4000/api
```

### **Authentification**
- **Type** : JWT (JSON Web Token)
- **Header** : `Authorization: Bearer <token>`
- **Expiration** : 7 jours

## 📡 ENDPOINTS DISPONIBLES

### **🔐 AUTHENTIFICATION**

#### **POST /api/auth/register**
Inscription d'un nouvel utilisateur
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "captcha": "myquiz2024"
}
```
**Réponse :**
```json
{
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### **POST /api/auth/login**
Connexion utilisateur
```json
{
  "email": "john@example.com",
  "password": "password123",
  "captcha": "myquiz2024"
}
```

#### **POST /api/auth/social**
Connexion via Google/Facebook
```json
{
  "id": "google_123456",
  "name": "John Doe",
  "email": "john@gmail.com",
  "avatar_url": "https://...",
  "provider": "google"
}
```

#### **GET /api/auth/verify**
Vérification du token (authentification requise)

### **👤 PROFIL UTILISATEUR**

#### **GET /api/me**
Récupérer les informations du profil
**Authentification requise**

#### **PUT /api/me**
Mettre à jour le profil
```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "avatar_url": "/uploads/avatars/avatar.jpg"
}
```

#### **PUT /api/me/password**
Changer le mot de passe
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword123"
}
```

#### **DELETE /api/me**
Supprimer le compte
**Authentification requise**

### **📚 QUIZZES**

#### **GET /api/quizzes**
Récupérer la liste des quizzes
**Paramètres de requête :**
- `q` : Recherche par titre/description
- `difficulty` : Filtre par difficulté (debutant, intermediaire, expert)
- `category` : Filtre par catégorie

**Exemple :**
```
GET /api/quizzes?difficulty=expert&category=javascript
```

#### **GET /api/quizzes/:id**
Récupérer un quiz spécifique avec ses questions

#### **POST /api/quizzes**
Créer un nouveau quiz
**Authentification requise**
```json
{
  "title": "Quiz JavaScript Avancé",
  "description": "Questions sur les concepts avancés de JavaScript",
  "is_published": true
}
```

#### **PUT /api/quizzes/:id**
Modifier un quiz
**Authentification requise**

#### **DELETE /api/quizzes/:id**
Supprimer un quiz
**Authentification requise**

### **📊 RÉSULTATS**

#### **POST /api/results**
Enregistrer un résultat de quiz
**Authentification requise**
```json
{
  "quizId": 1,
  "score": 8,
  "total": 10
}
```

#### **GET /api/me/results**
Récupérer mes résultats
**Authentification requise**

#### **GET /api/results/:id/details**
Détails d'un résultat spécifique
**Authentification requise**

### **👥 SYSTÈME SOCIAL**

#### **GET /api/friends**
Liste des amis
**Authentification requise**

#### **GET /api/friends/pending**
Demandes d'amis en attente
**Authentification requise**

#### **POST /api/friends/add**
Ajouter un ami par email
**Authentification requise**
```json
{
  "email": "friend@example.com"
}
```

#### **PUT /api/friends/:id/accept**
Accepter une demande d'ami
**Authentification requise**

#### **GET /api/users/search**
Rechercher des utilisateurs
**Paramètres :**
- `q` : Terme de recherche (nom ou email)

#### **GET /api/friends/:id/profile**
Profil d'un ami
**Authentification requise**

### **🏆 GAMIFICATION**

#### **GET /api/me/badges**
Mes badges obtenus
**Authentification requise**

#### **GET /api/badges**
Tous les badges disponibles
**Authentification requise**

#### **GET /api/objectives**
Objectifs et progression
**Authentification requise**

### **💬 CHAT IA**

#### **POST /api/chat/ask**
Poser une question à l'assistant IA
**Authentification requise**
```json
{
  "question": "Qu'est-ce que React ?"
}
```

### **📁 UPLOAD**

#### **POST /api/upload/avatar**
Upload d'un avatar
**Authentification requise**
**Content-Type :** multipart/form-data
**Champ :** avatar (fichier image)

### **📞 CONTACT**

#### **POST /api/contact**
Envoyer un message de contact
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Question sur MyQuiz",
  "message": "Comment utiliser l'application ?"
}
```

## 🔒 SÉCURITÉ

### **Mesures de Sécurité Implémentées**

1. **JWT Authentication** : Tokens sécurisés avec expiration
2. **Password Hashing** : Bcrypt avec salt automatique
3. **Input Validation** : Express-validator pour toutes les entrées
4. **CORS Protection** : Configuration sécurisée
5. **Rate Limiting** : Protection contre les attaques DDoS
6. **File Upload Security** : Validation des types de fichiers
7. **SQL Injection Protection** : Requêtes préparées
8. **CAPTCHA** : Protection des formulaires

### **Headers de Sécurité**
- **Helmet.js** : Headers de sécurité automatiques
- **CORS** : Configuration restrictive
- **Content-Type** : Validation des types de contenu

## 📊 CODES DE RÉPONSE

| Code | Signification |
|------|---------------|
| 200  | Succès        |
| 201  | Créé          |
| 400  | Requête invalide |
| 401  | Non autorisé  |
| 403  | Interdit      |
| 404  | Non trouvé    |
| 409  | Conflit       |
| 429  | Trop de requêtes |
| 500  | Erreur serveur |

## 🧪 EXEMPLES D'UTILISATION

### **1. Inscription et Connexion**
```javascript
// Inscription
const response = await fetch('/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    captcha: 'myquiz2024'
  })
});

// Connexion
const loginResponse = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123',
    captcha: 'myquiz2024'
  })
});
```

### **2. Récupérer les Quizzes**
```javascript
const quizzes = await fetch('/api/quizzes?difficulty=expert');
const data = await quizzes.json();
```

### **3. Enregistrer un Résultat**
```javascript
const result = await fetch('/api/results', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    quizId: 1,
    score: 8,
    total: 10
  })
});
```

## 🔧 CONFIGURATION

### **Variables d'Environnement**
```env
PORT=4000
JWT_SECRET=your-secret-key
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=password
MYSQL_DATABASE=myquiz
MONGODB_URI=mongodb://localhost:27017/myquiz
CORS_ORIGIN=http://localhost:5173
```

### **Dépendances Principales**
```json
{
  "express": "^4.18.2",
  "jsonwebtoken": "^9.0.2",
  "bcrypt": "^5.1.1",
  "express-validator": "^7.0.1",
  "multer": "^1.4.5",
  "cors": "^2.8.5",
  "helmet": "^7.1.0",
  "express-rate-limit": "^7.1.5"
}
```

## 📈 PERFORMANCE

### **Optimisations Implémentées**
1. **Connection Pooling** : MySQL avec pool de connexions
2. **Middleware Caching** : Cache des requêtes fréquentes
3. **Image Optimization** : Sharp pour l'optimisation des avatars
4. **Rate Limiting** : Protection contre la surcharge
5. **Error Handling** : Gestion d'erreurs robuste

## 🚀 DÉPLOIEMENT

L'API est prête pour le déploiement sur :
- **Vercel** (recommandé)
- **Railway**
- **Heroku**
- **AWS EC2**
- **Docker**

Voir `DEPLOYMENT.md` pour les instructions détaillées.

## 📝 NOTES IMPORTANTES

1. **Tous les endpoints nécessitant une authentification** retournent une erreur 401 si le token est manquant ou invalide
2. **La validation des données** est effectuée côté serveur pour tous les inputs
3. **Les mots de passe** sont hachés avec bcrypt (salt rounds: 10-12)
4. **Les fichiers uploadés** sont validés et optimisés automatiquement
5. **Les erreurs** sont loggées et retournent des messages explicites

---

**Cette API est entièrement fonctionnelle et prête pour la production ! 🚀**
