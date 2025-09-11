@echo off
echo 🚀 CONFIGURATION COMPLÈTE GIT POUR MYQUIZ
echo.

echo 🔧 Étape 1 : Configuration de l'identité Git
git config --global user.email "romain7627@example.com"
git config --global user.name "Romain"

echo.
echo ✅ Identité configurée
echo.

echo 🔧 Étape 2 : Ajouter les permissions
git config --global --add safe.directory C:/Users/Etudiant/Documents/myquiz/myquiz

echo.
echo ✅ Permissions configurées
echo.

echo 🔧 Étape 3 : Ajouter tous les fichiers
git add .

echo.
echo ✅ Fichiers ajoutés
echo.

echo 🔧 Étape 4 : Premier commit
git commit -m "Initial commit: MyQuiz platform"

echo.
echo ✅ Commit créé
echo.

echo 🔧 Étape 5 : Lier au repository GitHub
git remote add origin https://github.com/romain7627/myquiz_v1.git

echo.
echo ✅ Repository lié
echo.

echo 🔧 Étape 6 : Push vers GitHub
git branch -M main
git push -u origin main

echo.
echo 🎉 PROJET PUSHÉ SUR GITHUB AVEC SUCCÈS !
echo.
echo 📋 Votre repository est disponible sur :
echo    https://github.com/romain7627/myquiz_v1
echo.

echo 📝 Configuration Git actuelle :
echo.
git config --global --list | findstr user

echo.
echo 🔧 Pour changer l'email plus tard :
echo    git config --global user.email "votre-vrai-email@gmail.com"
echo.

pause
