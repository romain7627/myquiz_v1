@echo off
echo 🚀 Démarrage complet de MyQuiz...
echo.

echo 📊 Démarrage du serveur backend...
start "MyQuiz Server" cmd /k "cd myquiz\server && node server.js"

echo ⏳ Attente de 3 secondes...
timeout /t 3 /nobreak > nul

echo 🎨 Démarrage du client frontend...
start "MyQuiz Client" cmd /k "cd myquiz\client && npm run dev"

echo.
echo ✅ MyQuiz est en cours de démarrage !
echo 🌐 Client: http://localhost:5173
echo 🔧 Serveur: http://localhost:4000
echo.
echo Appuyez sur une touche pour fermer cette fenêtre...
pause > nul
