@echo off
echo 🔧 CORRECTION DES PERMISSIONS GIT
echo.

echo 📋 Problème détecté : Permissions Git sur Windows
echo.

echo 🔧 Solution 1 : Ajouter le répertoire comme sûr
echo.
git config --global --add safe.directory C:/Users/Etudiant/Documents/myquiz/myquiz

echo.
echo ✅ Répertoire ajouté comme sûr
echo.

echo 🔧 Solution 2 : Vérifier la configuration
echo.
git config --global --list | findstr safe.directory

echo.
echo 🚀 Maintenant, essayez les commandes Git :
echo.
echo 1. git add .
echo 2. git commit -m "Initial commit: MyQuiz platform"
echo 3. git push -u origin main
echo.

echo 📝 Si le problème persiste, essayez :
echo    - Ouvrir PowerShell en tant qu'administrateur
echo    - Ou déplacer le projet vers un autre dossier
echo.

pause
