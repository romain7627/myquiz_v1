@echo off
echo ========================================
echo    PUSH VERS GITHUB - MYQUIZ
echo ========================================
echo.

echo [1/4] Verification du statut Git...
git status
echo.

echo [2/4] Ajout de tous les fichiers...
git add .
echo.

echo [3/4] Creation du commit...
git commit -m "feat: Amélioration responsive complète de toutes les pages

- Page Contact : Header, formulaire et layout responsive
- Page Challenges : Statistiques et cartes adaptatives  
- Page Chat : Interface et badges responsive
- Page Friends : Tabs et layout mobile optimisé
- Page Objectives : Grille et cartes adaptatives
- Navbar : Scroll masqué avec gradient de fin
- Header : Bouton déconnexion responsive
- Design system : Classes responsive ajoutées

Toutes les pages sont maintenant 100% responsive sur mobile, tablette et desktop"
echo.

echo [4/4] Push vers GitHub...
git push origin main
echo.

echo ========================================
echo    PUSH TERMINE AVEC SUCCES !
echo ========================================
echo.
echo Votre projet est maintenant a jour sur :
echo https://github.com/romain7627/myquiz_v1
echo.
pause
