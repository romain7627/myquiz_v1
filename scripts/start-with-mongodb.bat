@echo off
echo 🚀 DÉMARRAGE MYQUIZ AVEC MONGODB POUR CONTACTS
echo.

echo 📦 Installation des dépendances serveur...
cd server
npm install

echo.
echo 📦 Installation des dépendances client...
cd ..
cd client
npm install

echo.
echo 🗄️ Vérification des bases de données...
cd ..
cd server
node -e "
const { pool } = require('./config/db_mysql');
const { connectMongoDB } = require('./config/db_mongo');

async function checkDatabases() {
  try {
    // Test MySQL
    await pool.query('SELECT 1');
    console.log('✅ MySQL connecté');
    
    // Test MongoDB
    await connectMongoDB();
    console.log('✅ MongoDB connecté pour les contacts');
    
    console.log('');
    console.log('🎉 Toutes les bases de données sont prêtes !');
    process.exit(0);
  } catch (e) {
    console.error('❌ Erreur:', e.message);
    process.exit(1);
  }
}
checkDatabases();
"

echo.
echo 🎯 Démarrage du serveur...
start "MyQuiz Server" cmd /k "cd server && npm start"

echo.
echo 🌐 Démarrage du client...
start "MyQuiz Client" cmd /k "cd client && npm run dev"

echo.
echo 🎉 MYQUIZ DÉMARRÉ AVEC MONGODB !
echo.
echo 📋 ACCÈS :
echo    - Frontend: http://localhost:5173
echo    - Backend: http://localhost:4000
echo.
echo 📝 FONCTIONNALITÉS :
echo    - MySQL: Utilisateurs, quizzes, résultats, amis, badges
echo    - MongoDB: Formulaire de contact uniquement
echo.
echo 📧 TEST CONTACT :
echo    1. Allez sur: http://localhost:5173/contact
echo    2. Remplissez le formulaire
echo    3. Le message sera stocké dans MongoDB
echo.
pause
