@echo off
echo 🚀 COMMANDES GIT CORRIGÉES POUR MYQUIZ
echo.

echo 🔧 Étape 1 : Corriger les permissions
git config --global --add safe.directory C:/Users/Etudiant/Documents/myquiz/myquiz

echo.
echo ✅ Permissions corrigées
echo.

echo 🔧 Étape 2 : Ajouter tous les fichiers
git add .

echo.
echo ✅ Fichiers ajoutés
echo.

echo 🔧 Étape 3 : Premier commit
git commit -m "Initial commit: MyQuiz platform"

echo.
echo ✅ Commit créé
echo.

echo 🔧 Étape 4 : Lier au repository GitHub
git remote add origin https://github.com/romain7627/myquiz_v1.git

echo.
echo ✅ Repository lié
echo.

echo 🔧 Étape 5 : Push vers GitHub
git branch -M main
git push -u origin main

echo.
echo 🎉 PROJET PUSHÉ SUR GITHUB !
echo.
echo 📋 Vérifiez votre repository :
echo    https://github.com/romain7627/myquiz_v1
echo.

pause
