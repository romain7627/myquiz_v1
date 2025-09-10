@echo off
echo 🚀 CONFIGURATION SIMPLE DU SYSTÈME D'AMIS
echo.

echo 📋 INSTRUCTIONS :
echo.
echo 1️⃣ Ouvrez phpMyAdmin dans votre navigateur
echo 2️⃣ Sélectionnez la base de données 'myquiz'
echo 3️⃣ Allez dans l'onglet 'SQL'
echo 4️⃣ Copiez le contenu du fichier SQL qui va s'ouvrir
echo 5️⃣ Collez-le dans l'éditeur SQL
echo 6️⃣ Cliquez sur 'Exécuter'
echo.

echo 🌐 Ouverture de phpMyAdmin...
start http://localhost/phpmyadmin

echo.
echo 📁 Ouverture du fichier SQL...
notepad friends-migration-simple.sql

echo.
echo ✅ Après avoir exécuté le SQL :
echo    1. Fermez phpMyAdmin
echo    2. Redémarrez le serveur : cd server && node server.js
echo    3. Testez le système d'amis
echo.

pause
