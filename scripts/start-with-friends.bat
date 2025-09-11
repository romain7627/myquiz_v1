@echo off
echo 🚀 DÉMARRAGE COMPLET AVEC SYSTÈME D'AMIS
echo.

echo 📋 CONFIGURATION AUTOMATIQUE :
echo.

echo 1️⃣ Vérification de la base de données...
mysql -u root -p -e "USE myquiz;" 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo    ❌ Base de données myquiz non trouvée
    echo    🔧 Création de la base de données...
    mysql -u root -p < server\scripts\schema.sql
    if %ERRORLEVEL% NEQ 0 (
        echo    ❌ Erreur lors de la création de la base
        pause
        exit /b 1
    )
    echo    ✅ Base de données créée
) else (
    echo    ✅ Base de données myquiz existe
)

echo.
echo 2️⃣ Configuration du système d'amis...
mysql -u root -p -e "USE myquiz; DESCRIBE friends;" 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo    🔧 Création de la table friends...
    mysql -u root -p < server\scripts\add-friends-table.sql
    if %ERRORLEVEL% NEQ 0 (
        echo    ❌ Erreur lors de la création de la table friends
        pause
        exit /b 1
    )
    echo    ✅ Table friends créée
) else (
    echo    ✅ Table friends existe
)

echo.
echo 3️⃣ Démarrage du serveur backend...
cd /d "%~dp0"
start "MyQuiz Backend" cmd /k "cd server && node server.js"

echo.
echo 4️⃣ Démarrage du client frontend...
start "MyQuiz Frontend" cmd /k "cd client && npm run dev"

echo.
echo ⏳ Attente du démarrage des services...
timeout /t 5 /nobreak >nul

echo.
echo 🌐 Ouverture de l'application...
start http://localhost:3000

echo.
echo ✅ SYSTÈME DÉMARRÉ AVEC SUCCÈS !
echo.
echo 📋 SERVICES ACTIFS :
echo    ✅ Backend : http://localhost:4000
echo    ✅ Frontend : http://localhost:3000
echo    ✅ Base de données : MySQL (myquiz)
echo    ✅ Système d'amis : Configuré
echo.
echo 🧪 POUR TESTER :
echo    1. Connectez-vous avec test@gmail.com / test123
echo    2. Allez dans "Amis"
echo    3. Ajoutez des amis
echo    4. Consultez les profils d'amis
echo.
echo 🎉 Bon test !
echo.

pause
