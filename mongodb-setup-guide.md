# 🗄️ Configuration MongoDB Compass pour MyQuiz

## 📋 Étapes de Configuration

### 1️⃣ Ouvrir MongoDB Compass
- Lancez MongoDB Compass
- Connectez-vous à: `mongodb://localhost:27017`
- Si MongoDB n'est pas installé, téléchargez-le depuis [mongodb.com](https://www.mongodb.com/try/download/community)

### 2️⃣ Créer la Base de Données
1. Cliquez sur **"Create Database"**
2. **Database Name**: `myquiz_contact`
3. **Collection Name**: `contacts`
4. Cliquez sur **"Create Database"**

### 3️⃣ Vérifier la Structure
La collection `contacts` sera créée avec cette structure :
```json
{
  "name": "String (2-100 caractères)",
  "email": "String (email valide)",
  "subject": "String (3-200 caractères)",
  "message": "String (5-1000 caractères)",
  "status": "String (new/read/replied)",
  "ip_address": "String (adresse IP)",
  "user_agent": "String (navigateur)",
  "created_at": "Date (création)",
  "updated_at": "Date (modification)"
}
```

### 4️⃣ Configuration de l'Application
L'application est configurée pour se connecter à :
- **URI**: `mongodb://localhost:27017/myquiz_contact`
- **Base de données**: `myquiz_contact`
- **Collection**: `contacts`

## 🧪 Test de la Configuration

### Démarrage de l'Application
```bash
# Option 1: Script automatique
start-with-mongodb.bat

# Option 2: Manuel
cd server
npm install
npm start

cd client
npm install
npm run dev
```

### Test du Formulaire
1. Allez sur `http://localhost:5173/contact`
2. Remplissez le formulaire :
   - **Nom**: Votre nom
   - **Email**: votre@email.com
   - **Sujet**: Test de contact
   - **Message**: Ceci est un message de test
   - **CAPTCHA**: myquiz2024
3. Cliquez sur "Envoyer"

### Vérification dans Compass
1. Ouvrez MongoDB Compass
2. Naviguez vers `myquiz_contact` > `contacts`
3. Vous devriez voir le nouveau document avec vos données

## 🔧 Dépannage

### Problème de Connexion
- Vérifiez que MongoDB est démarré
- Vérifiez l'URI de connexion
- Vérifiez que le port 27017 est libre

### Problème de Validation
- Vérifiez les logs du serveur
- Vérifiez que tous les champs sont remplis
- Vérifiez le CAPTCHA (doit être "myquiz2024")

### Problème de Base de Données
- Vérifiez que la base `myquiz_contact` existe
- Vérifiez que la collection `contacts` existe
- Vérifiez les permissions d'accès

## 📊 Monitoring

### Logs du Serveur
Le serveur affichera :
```
✅ MySQL connecté
✅ MongoDB connecté pour les contacts
🚀 API MyQuiz (MySQL + MongoDB Contact) démarrée sur http://localhost:4000
```

### Logs de Contact
Quand un message est envoyé :
```
📧 Nouveau message de contact reçu: { name: '...', email: '...', ... }
✅ Message de contact sauvegardé
```

## 🎯 Fonctionnalités Disponibles

- ✅ Soumission de messages de contact
- ✅ Validation des données
- ✅ Vérification CAPTCHA
- ✅ Stockage MongoDB
- ✅ Capture IP et User-Agent
- ✅ Gestion des statuts
- ✅ Interface de gestion (optionnelle)
