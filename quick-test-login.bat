@echo off
echo 🔧 TEST RAPIDE DE CONNEXION
echo.

echo 🚀 DÉMARRAGE DU SERVEUR...
cd server
start "MyQuiz Server" cmd /k "npm start"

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
echo 🎉 APPLICATION DÉMARRÉE !
echo.
echo 📋 TEST DE CONNEXION :
echo    1. Allez sur http://localhost:5173
echo    2. Cliquez sur "Connexion"
echo    3. Créez un compte ou connectez-vous
echo    4. Vérifiez que la connexion fonctionne
echo.
echo 🔧 SI ERREUR 500 :
echo    • Vérifiez que MySQL/XAMPP est démarré
echo    • Vérifiez que la base 'myquiz' existe
echo    • Regardez les logs du serveur
echo.
echo 🎊 PRÊT POUR LE TEST !
echo.
pause
