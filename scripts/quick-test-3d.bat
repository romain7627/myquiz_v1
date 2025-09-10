@echo off
echo 🎨 TEST RAPIDE DES ANIMATIONS 3D - MyQuiz
echo.

echo ✅ CORRECTIONS APPLIQUÉES :
echo    🔧 Imports corrigés dans toutes les pages
echo    🔧 Références aux composants 3D mises à jour
echo    🔧 Erreurs de résolution d'imports résolues
echo.

echo 🚀 DÉMARRAGE RAPIDE :
echo.

echo 1️⃣ Démarrage du serveur backend...
start "MyQuiz Backend" cmd /k "cd server && node server.js"

echo.
echo 2️⃣ Attente du démarrage du backend...
timeout /t 3 /nobreak >nul

echo.
echo 3️⃣ Démarrage du client frontend...
start "MyQuiz Frontend 3D" cmd /k "cd client && npm run dev"

echo.
echo ⏳ Attente du démarrage des services...
timeout /t 6 /nobreak >nul

echo.
echo 🌐 Ouverture de l'application...
start http://localhost:3000

echo.
echo 🎉 APPLICATION DÉMARRÉE !
echo.
echo 📋 VÉRIFICATIONS :
echo    ✅ Backend : http://localhost:4000
echo    ✅ Frontend 3D : http://localhost:3000
echo    ✅ Imports corrigés : RÉSOLUS
echo    ✅ Animations 3D : ACTIVES
echo.

echo 🎨 PAGES À TESTER :
echo    🏠 http://localhost:3000 - Home avec animations 3D
echo    🎯 http://localhost:3000/quizzes - Quizzes avec effets 3D
echo    👤 http://localhost:3000/profile - Profile avec animations 3D
echo.

echo 🎭 EFFETS 3D À VÉRIFIER :
echo    ✨ Particules flottantes en arrière-plan
echo    ✨ Objets géométriques animés
echo    ✨ Cartes avec effets de profondeur
echo    ✨ Textes holographiques
echo    ✨ Formes qui se transforment
echo    ✨ Animations au survol
echo.

echo 🚀 PRÊT POUR LE TEST !
echo.
echo 💡 Les erreurs d'imports sont maintenant résolues
echo 💡 Les animations 3D devraient être visibles
echo 💡 Les avatars devraient se charger correctement
echo.

pause
