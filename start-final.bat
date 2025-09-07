@echo off
echo 🎉 Démarrage final de MyQuiz avec système de badges !
echo.

echo 📊 Vérification de la configuration...
node check-setup.js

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
echo 🏆 Fonctionnalités disponibles :
echo    - Système de badges complet (20+ badges)
echo    - Historique détaillé avec explications
echo    - Interface moderne et responsive
echo    - Progression visible des badges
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
echo Appuyez sur une touche pour fermer cette fenêtre...
pause > nul
