@echo off
echo ========================================
echo    CONFIGURATION GIT ET PUSH
echo ========================================
echo.

echo [1/6] Verification des remotes existants...
git remote -v
echo.

echo [2/6] Suppression de l'ancien remote (si existe)...
git remote remove origin 2>nul
echo.

echo [3/6] Ajout du remote origin...
git remote add origin https://github.com/romain7627/myquiz_v1.git
echo.

echo [4/6] Verification du remote...
git remote -v
echo.

echo [5/6] Creation de la branche main...
git branch -M main
echo.

echo [6/6] Push vers GitHub...
git push -u origin main
echo.

echo ========================================
echo    PUSH TERMINE AVEC SUCCES !
echo ========================================
echo.
echo Votre projet est maintenant a jour sur :
echo https://github.com/romain7627/myquiz_v1
echo.
pause
