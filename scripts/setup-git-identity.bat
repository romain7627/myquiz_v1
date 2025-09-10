@echo off
echo 🔧 CONFIGURATION DE L'IDENTITÉ GIT
echo.

echo 📋 Configuration de votre identité Git...
echo.

echo 🔧 Étape 1 : Configuration de l'email
git config --global user.email "romain7627@example.com"

echo.
echo 🔧 Étape 2 : Configuration du nom
git config --global user.name "Romain"

echo.
echo ✅ Identité Git configurée
echo.

echo 🔧 Étape 3 : Vérification de la configuration
echo.
git config --global --list | findstr user

echo.
echo 🚀 Maintenant, essayez le commit :
echo.
echo git commit -m "Initial commit: MyQuiz platform"
echo git push -u origin main
echo.

echo 📝 Note : Vous pouvez changer l'email plus tard avec :
echo    git config --global user.email "votre-vrai-email@gmail.com"
echo.

pause
