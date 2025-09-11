@echo off
echo 🎨 Démarrage de MyQuiz avec la nouvelle page d'accueil !
echo.

echo 🚀 Démarrage du serveur backend...
start "MyQuiz Server" cmd /k "cd myquiz\server && node server.js"

echo ⏳ Attente de 3 secondes...
timeout /t 3 /nobreak > nul

echo 🎨 Démarrage du client frontend...
start "MyQuiz Client" cmd /k "cd myquiz\client && npm run dev"

echo.
echo ✅ MyQuiz est en cours de démarrage !
echo.
echo 🎯 Nouvelles fonctionnalités de la page d'accueil :
echo    - 📊 Statistiques visuelles en temps réel
echo    - 🎨 Design moderne avec dégradés
echo    - 📋 Raccourcis vers l'historique détaillé
echo    - 🔥 Top catégories avec graphiques
echo    - 🏆 Cartes de progression colorées
echo.
echo 🌐 URLs :
echo    - Client: http://localhost:5173
echo    - Serveur: http://localhost:4000
echo.
echo 🔑 Connexion :
echo    - Email: test@gmail.com
echo    - Mot de passe: test123
echo    - CAPTCHA: myquiz2024
echo.
echo 💡 Testez la nouvelle page d'accueil avec ses statistiques !
echo.
pause
