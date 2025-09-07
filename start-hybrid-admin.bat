@echo off
echo 🚀 DÉMARRAGE MYQUIZ HYBRIDE (MySQL + MongoDB Admin)
echo.
echo ✨ ARCHITECTURE HYBRIDE :
echo    🗄️ MySQL (phpMyAdmin) : Application principale
echo    🍃 MongoDB : Interface d'administration uniquement
echo    👑 Back-office admin moderne
echo    📊 Tableau de bord complet
echo    🔒 Protection d'accès admin
echo.

echo 🔧 VÉRIFICATION MYSQL...
where mysql >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ MySQL n'est pas installé ou pas dans le PATH
    echo 📥 Installez XAMPP ou MySQL
    pause
    exit /b 1
)

echo ✅ MySQL détecté

echo.
echo 🔧 VÉRIFICATION MONGODB...
where mongod >nul 2>nul
if %errorlevel% neq 0 (
    echo ⚠️  MongoDB non détecté - Mode admin limité
    echo 📥 Téléchargez MongoDB depuis : https://www.mongodb.com/try/download/community
) else (
    echo ✅ MongoDB détecté
    echo.
    echo 🗄️ DÉMARRAGE DE MONGODB (Admin)...
    start "MongoDB Admin Server" mongod --dbpath ./data/db
    echo.
    echo ⏳ Attente du démarrage de MongoDB...
    timeout /t 3 /nobreak >nul
)

echo.
echo 🚀 DÉMARRAGE DU SERVEUR HYBRIDE...
cd server
start "MyQuiz Hybrid Server" cmd /k "npm start"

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
echo 🎉 MYQUIZ HYBRIDE DÉMARRÉ !
echo.
echo 📋 ARCHITECTURE :
echo    ✅ MySQL : Application principale (comme avant)
echo    ✅ MongoDB : Interface d'administration
echo    ✅ phpMyAdmin : Gestion des données principales
echo    ✅ Interface admin : Gestion avancée
echo    ✅ Design 3D et animations
echo.
echo 👑 ACCÈS ADMIN :
echo    • Connectez-vous avec un compte admin existant
echo    • Cliquez sur "Admin" dans la navbar
echo    • Gérez l'application depuis l'interface moderne
echo.
echo 🎭 FONCTIONNALITÉS ADMIN :
echo    📊 Tableau de bord avec statistiques MySQL
echo    👥 Gestion des utilisateurs (CRUD)
echo    🎯 Gestion des quizzes (CRUD)
echo    📈 Visualisation des résultats
echo    🏆 Gestion des badges
echo    🔍 Recherche et filtres avancés
echo    📱 Interface responsive et moderne
echo.
echo 💡 AVANTAGES HYBRIDES :
echo    • Garde la compatibilité avec l'existant
echo    • Interface admin moderne avec MongoDB
echo    • Données principales dans MySQL
echo    • Meilleur des deux mondes
echo.
echo 🎊 L'ADMINISTRATION HYBRIDE EST PRÊTE !
echo.
pause
