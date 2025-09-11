@echo off
echo 🚀 DÉMARRAGE MYQUIZ AVEC MONGODB + ADMIN
echo.
echo ✨ NOUVELLES FONCTIONNALITÉS :
echo    🗄️ Base de données MongoDB (NoSQL)
echo    👑 Interface d'administration complète
echo    📊 Tableau de bord avec statistiques
echo    👥 Gestion des utilisateurs
echo    🎯 Gestion des quizzes
echo    📈 Gestion des résultats
echo    🏆 Gestion des badges
echo    🔒 Protection d'accès admin
echo.

echo 🔧 VÉRIFICATION MONGODB...
where mongod >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ MongoDB n'est pas installé ou pas dans le PATH
    echo 📥 Téléchargez MongoDB depuis : https://www.mongodb.com/try/download/community
    echo 🔧 Ou installez avec : winget install MongoDB.Server
    pause
    exit /b 1
)

echo ✅ MongoDB détecté

echo.
echo 🗄️ DÉMARRAGE DE MONGODB...
start "MongoDB Server" mongod --dbpath ./data/db

echo.
echo ⏳ Attente du démarrage de MongoDB...
timeout /t 3 /nobreak >nul

echo.
echo 🔧 CRÉATION DE L'ADMINISTRATEUR...
cd server
node scripts/createAdmin.js

echo.
echo 🏆 CRÉATION DES BADGES...
node scripts/seedBadges.js

echo.
echo 🚀 DÉMARRAGE DU SERVEUR BACKEND...
start "MyQuiz Backend Server (MongoDB)" cmd /k "npm start"

echo.
echo ⏳ Attente du démarrage du backend...
timeout /t 4 /nobreak >nul

echo.
echo 🎨 DÉMARRAGE DU CLIENT FRONTEND...
cd ../client
start "MyQuiz Frontend Client" cmd /k "npm run dev"

echo.
echo ⏳ Attente du démarrage des services...
timeout /t 8 /nobreak >nul

echo.
echo 🌐 Ouverture de l'application...
start http://localhost:5173

echo.
echo 🎉 MYQUIZ MONGODB + ADMIN DÉMARRÉ !
echo.
echo 📋 FONCTIONNALITÉS DISPONIBLES :
echo    ✅ Base de données MongoDB (NoSQL)
echo    ✅ Interface d'administration moderne
echo    ✅ Tableau de bord avec statistiques
echo    ✅ Gestion complète des utilisateurs
echo    ✅ Gestion des quizzes et résultats
echo    ✅ Système de badges avancé
echo    ✅ Protection d'accès admin
echo    ✅ Design 3D et animations
echo.
echo 👑 COMPTE MODÉRATEUR :
echo    📧 Email: moderateur@myquiz.com
echo    🔑 Mot de passe: moderateur2024
echo    👑 Vous êtes le modérateur de MyQuiz !
echo.
echo 🎭 PAGES D'ADMINISTRATION :
echo    📊 Tableau de bord avec statistiques
echo    👥 Gestion des utilisateurs (CRUD)
echo    🎯 Gestion des quizzes (CRUD)
echo    📈 Visualisation des résultats
echo    🏆 Gestion des badges
echo    🔍 Recherche et filtres
echo    📱 Interface responsive
echo.
echo 💡 ACCÈS MODÉRATEUR :
echo    • Connectez-vous avec votre compte modérateur
echo    • Cliquez sur "Admin" dans la navbar
echo    • Gérez tous les utilisateurs et contenus
echo    • Modérez la plateforme MyQuiz
echo.
echo 🎊 L'ADMINISTRATION EST PRÊTE !
echo.
pause
