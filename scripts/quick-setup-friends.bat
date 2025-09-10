@echo off
echo 🚀 CONFIGURATION RAPIDE DU SYSTÈME D'AMIS
echo.

echo 📋 OPTIONS DE CONFIGURATION :
echo.
echo 1️⃣ Exécuter le script PowerShell (Recommandé)
echo 2️⃣ Ouvrir phpMyAdmin pour exécution manuelle
echo 3️⃣ Afficher les instructions
echo.

set /p choice="Choisissez une option (1-3): "

if "%choice%"=="1" (
    echo.
    echo 🔧 Exécution du script PowerShell...
    powershell -ExecutionPolicy Bypass -File "setup-friends-powershell.ps1"
) else if "%choice%"=="2" (
    echo.
    echo 🌐 Ouverture de phpMyAdmin...
    start http://localhost/phpmyadmin
    echo.
    echo 📋 Instructions :
    echo    1. Sélectionnez la base de données 'myquiz'
    echo    2. Allez dans l'onglet 'SQL'
    echo    3. Copiez-collez le contenu de 'friends-migration-simple.sql'
    echo    4. Cliquez sur 'Exécuter'
    echo.
    notepad friends-migration-simple.sql
) else if "%choice%"=="3" (
    echo.
    echo 📋 INSTRUCTIONS MANUELLES :
    echo.
    echo 1️⃣ Ouvrez phpMyAdmin (http://localhost/phpmyadmin)
    echo 2️⃣ Sélectionnez la base de données 'myquiz'
    echo 3️⃣ Allez dans l'onglet 'SQL'
    echo 4️⃣ Copiez le contenu du fichier 'friends-migration-simple.sql'
    echo 5️⃣ Collez-le dans l'éditeur SQL
    echo 6️⃣ Cliquez sur 'Exécuter'
    echo.
    echo 📁 Fichier SQL : friends-migration-simple.sql
    echo.
    notepad friends-migration-simple.sql
) else (
    echo.
    echo ❌ Option invalide
)

echo.
echo ✅ Après la migration, redémarrez le serveur :
echo    cd server
echo    node server.js
echo.

pause
