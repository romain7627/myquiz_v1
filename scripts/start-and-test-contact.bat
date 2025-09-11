@echo off
echo 🚀 DÉMARRAGE ET TEST CONTACT
echo.

echo 📦 Installation des dépendances...
cd server
npm install

echo.
echo 🚀 Démarrage du serveur...
start "MyQuiz Server" cmd /k "cd server && npm start"

echo.
echo ⏳ Attente du démarrage...
timeout /t 8 /nobreak > nul

echo.
echo 🌐 Démarrage du client...
cd ..
cd client
npm run dev

echo.
echo 📋 TEST DU CONTACT :
echo    1. Ouvrez: test-contact-simple.html dans votre navigateur
echo    2. Remplissez le formulaire
echo    3. Cliquez sur "Envoyer"
echo    4. Vérifiez la console du navigateur et les logs du serveur
echo.
echo 🔍 LOGS À VÉRIFIER :
echo    - Console du navigateur (F12)
echo    - Logs du serveur dans la fenêtre "MyQuiz Server"
echo.
pause
