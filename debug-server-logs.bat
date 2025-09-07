@echo off
echo 🔍 DEBUG DES LOGS SERVEUR
echo.

echo 🚀 DÉMARRAGE DU SERVEUR EN MODE DEBUG...
cd server
start "MyQuiz Server Debug" cmd /k "npm start"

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
echo 📋 INSTRUCTIONS DE DEBUG :
echo    1. Allez sur http://localhost:5173
echo    2. Cliquez sur "Connexion"
echo    3. Saisissez les identifiants :
echo       - Email: admin@myquiz.com
echo       - Mot de passe: admin123
echo       - CAPTCHA: myquiz2024
echo    4. Cliquez sur "Se connecter"
echo    5. REGARDEZ LA CONSOLE DU SERVEUR (fenêtre "MyQuiz Server Debug")
echo    6. Notez l'erreur exacte qui s'affiche
echo.
echo 🔍 ERREURS POSSIBLES :
echo    • "Email invalide" - Problème de validation email
echo    • "Mot de passe requis" - Champ password vide
echo    • "CAPTCHA requis" - Champ captcha vide
echo    • "CAPTCHA invalide" - CAPTCHA incorrect
echo    • "Invalid credentials" - Identifiants incorrects
echo    • "Server error" - Erreur de base de données
echo.
echo 📊 APRÈS LE TEST :
echo    • Copiez l'erreur exacte du serveur
echo    • Notez le code d'erreur (400, 401, 500)
echo    • Vérifiez que l'admin existe dans la base
echo.
echo 🎊 PRÊT POUR LE DEBUG !
echo.
pause
