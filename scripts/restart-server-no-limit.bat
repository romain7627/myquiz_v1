@echo off
echo 🔄 REDÉMARRAGE SERVEUR SANS RATE LIMIT
echo.

echo 🛑 ARRÊT DU SERVEUR EXISTANT...
taskkill /f /im node.exe 2>nul

echo.
echo ⏳ Attente de l'arrêt...
timeout /t 3 /nobreak >nul

echo.
echo 🚀 DÉMARRAGE DU SERVEUR SANS RATE LIMIT...
cd server
start "MyQuiz Server (No Rate Limit)" cmd /k "npm start"

echo.
echo ⏳ Attente du démarrage...
timeout /t 5 /nobreak >nul

echo.
echo 🎨 DÉMARRAGE DU CLIENT...
cd ../client
start "MyQuiz Client" cmd /k "npm run dev"

echo.
echo ⏳ Attente des services...
timeout /t 8 /nobreak >nul

echo.
echo 🌐 Ouverture de l'application...
start http://localhost:5173

echo.
echo 🎉 SERVEUR REDÉMARRÉ SANS RATE LIMIT !
echo.
echo ✅ CHANGEMENTS APPLIQUÉS :
echo    • Rate limiting désactivé pour /api/auth/login
echo    • Rate limiting désactivé pour /api/auth/register
echo    • Limite générale augmentée à 100 requêtes
echo.
echo 👑 CONNEXION ADMIN :
echo    📧 Email: admin@myquiz.com
echo    🔑 Mot de passe: admin123
echo    🔐 CAPTCHA: myquiz2024
echo.
echo 📋 MAINTENANT VOUS POUVEZ :
echo    1. Vous connecter sans limite de tentatives
echo    2. Tester la connexion admin
echo    3. Créer des comptes utilisateurs
echo    4. Accéder à l'interface d'administration
echo.
echo 🎊 PRÊT POUR LES TESTS !
echo.
pause
