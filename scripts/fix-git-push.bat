@echo off
echo 🔧 CORRECTION DU PUSH GIT
echo.

echo 📋 Problèmes détectés :
echo    - Remote origin existe déjà
echo    - Branche main n'existe pas
echo.

echo 🔧 Étape 1 : Vérifier le statut
git status

echo.
echo 🔧 Étape 2 : Vérifier les branches
git branch

echo.
echo 🔧 Étape 3 : Créer la branche main
git checkout -b main

echo.
echo ✅ Branche main créée
echo.

echo 🔧 Étape 4 : Vérifier le remote
git remote -v

echo.
echo 🔧 Étape 5 : Push vers GitHub
git push -u origin main

echo.
echo 🎉 PROJET PUSHÉ SUR GITHUB !
echo.
echo 📋 Votre repository est disponible sur :
echo    https://github.com/romain7627/myquiz_v1
echo.

pause
