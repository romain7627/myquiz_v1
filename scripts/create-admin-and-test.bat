@echo off
echo 🔐 CRÉATION ADMIN + TEST DE CONNEXION
echo.
echo 📋 ÉTAPES :
echo    1. Créer un compte administrateur dans MySQL
echo    2. Démarrer l'application
echo    3. Tester la connexion admin
echo.

echo 🔧 CRÉATION DU COMPTE ADMIN DANS MYSQL...
cd server
node scripts/createAdminMySQL.js

echo.
echo ⏳ Attente de la création...
timeout /t 3 /nobreak >nul

echo.
echo 🚀 DÉMARRAGE DU SERVEUR...
start "MyQuiz Server" cmd /k "npm start"

echo.
echo ⏳ Attente du démarrage du backend...
timeout /t 5 /nobreak >nul

echo.
echo 🎨 DÉMARRAGE DU CLIENT...
cd ../client
start "MyQuiz Client" cmd /k "npm run dev"

echo.
echo ⏳ Attente du démarrage des services...
timeout /t 8 /nobreak >nul

echo.
echo 🌐 Ouverture de l'application...
start http://localhost:5173

echo.
echo 🎉 APPLICATION DÉMARRÉE !
echo.
echo 👑 COMPTE ADMIN CRÉÉ :
echo    📧 Email: admin@myquiz.com
echo    🔑 Mot de passe: admin123
echo    👑 Rôle: Administrateur
echo.
echo 📋 TEST DE CONNEXION :
echo    1. Allez sur http://localhost:5173
echo    2. Cliquez sur "Connexion"
echo    3. Email: admin@myquiz.com
echo    4. Mot de passe: admin123
echo    5. CAPTCHA: myquiz2024
echo    6. Cliquez sur "Se connecter"
echo.
echo ✅ VÉRIFICATIONS :
echo    • La connexion devrait fonctionner
echo    • Vous devriez voir "Bonjour, Administrateur MyQuiz"
echo    • Le lien "Admin" devrait apparaître dans la navbar
echo    • Cliquez sur "Admin" pour accéder au tableau de bord
echo.
echo 🔒 SÉCURITÉ :
echo    • Seuls les comptes avec role='admin' peuvent accéder à /admin
echo    • Les comptes normaux sont redirigés vers l'accueil
echo    • Les utilisateurs non connectés sont redirigés vers /login
echo.
echo 🎊 PRÊT POUR LE TEST !
echo.
pause
