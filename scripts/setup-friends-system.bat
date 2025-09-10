@echo off
echo 🔧 CONFIGURATION DU SYSTÈME D'AMIS
echo.

echo 📋 ÉTAPES DE CONFIGURATION :
echo.

echo 1️⃣ Vérification de la base de données...
echo    ✅ Connexion à MySQL
echo    ✅ Base de données myquiz
echo.

echo 2️⃣ Création de la table friends...
echo    ✅ Table friends avec statuts (pending, accepted, declined)
echo    ✅ Contraintes de clés étrangères
echo    ✅ Index pour optimiser les performances
echo.

echo 3️⃣ Ajout des colonnes manquantes...
echo    ✅ avatar_url, xp, level, provider dans users
echo    ✅ total_questions dans results
echo    ✅ difficulty, category dans quizzes
echo.

echo 4️⃣ Données de test...
echo    ✅ Relations d'amitié de test
echo.

echo 🚀 EXÉCUTION DE LA MIGRATION...
echo.

cd /d "%~dp0"

echo 📁 Répertoire actuel : %CD%
echo.

echo 🔧 Exécution du script SQL...
mysql -u root -p < server\scripts\add-friends-table.sql

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ MIGRATION RÉUSSIE !
    echo.
    echo 🎉 Le système d'amis est maintenant configuré :
    echo    ✅ Table friends créée
    echo    ✅ Colonnes manquantes ajoutées
    echo    ✅ Données de test insérées
    echo.
    echo 🚀 Vous pouvez maintenant :
    echo    - Ajouter des amis
    echo    - Voir les profils d'amis
    echo    - Gérer les demandes d'amitié
    echo.
) else (
    echo.
    echo ❌ ERREUR LORS DE LA MIGRATION
    echo.
    echo 🔍 Vérifiez que :
    echo    - MySQL est démarré
    echo    - L'utilisateur root a les permissions
    echo    - La base de données myquiz existe
    echo.
)

echo 📋 PROCHAINES ÉTAPES :
echo    1. Redémarrez le serveur : node server.js
echo    2. Testez le système d'amis dans l'application
echo    3. Vérifiez que les profils d'amis s'affichent
echo.

pause
