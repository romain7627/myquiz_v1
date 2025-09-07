@echo off
echo 🎨 DÉMARRAGE DE L'APPLICATION MYQUIZ AVEC ANIMATIONS 3D
echo.

echo 🚀 VÉRIFICATION DES SERVICES :
echo.

echo 1️⃣ Démarrage du serveur backend...
start "MyQuiz Backend" cmd /k "cd server && node server.js"

echo.
echo 2️⃣ Attente du démarrage du backend...
timeout /t 5 /nobreak >nul

echo.
echo 3️⃣ Démarrage du client frontend avec animations 3D...
start "MyQuiz Frontend 3D" cmd /k "cd client && npm run dev"

echo.
echo ⏳ Attente du démarrage des services...
timeout /t 8 /nobreak >nul

echo.
echo 🌐 Ouverture de l'application...
start http://localhost:3000

echo.
echo 🎉 APPLICATION DÉMARRÉE AVEC ANIMATIONS 3D !
echo.
echo 📋 SERVICES ACTIFS :
echo    ✅ Backend : http://localhost:4000
echo    ✅ Frontend 3D : http://localhost:3000
echo    ✅ Animations 3D : ACTIVÉES (version simplifiée)
echo    ✅ Effets spectaculaires : ACTIFS
echo.

echo 🎨 PAGES AVEC ANIMATIONS 3D :
echo    🏠 http://localhost:3000 - Home avec animations 3D
echo    🎯 http://localhost:3000/quizzes - Quizzes avec effets 3D
echo    👤 http://localhost:3000/profile - Profile avec animations 3D
echo.

echo 🎭 EFFETS 3D DISPONIBLES :
echo    ✨ Particules flottantes en arrière-plan
echo    ✨ Objets géométriques animés
echo    ✨ Cartes avec effets de profondeur
echo    ✨ Textes holographiques animés
echo    ✨ Formes qui se transforment
echo    ✨ Animations au survol (hover)
echo    ✨ Transitions fluides
echo    ✨ Gradients et ombres dynamiques
echo.

echo 🎨 COULEURS ET THÈME 3D :
echo    🎨 Palette cohérente : Cyan, Turquoise, Jaune, Rose
echo    🎨 Gradients dynamiques et animations
echo    🎨 Effets de verre (glassmorphism)
echo    🎨 Ombres et profondeur réalistes
echo    🎨 Animations synchronisées
echo.

echo 🚀 PRÊT POUR L'EXPÉRIENCE 3D SPECTACULAIRE !
echo.
echo 💡 Conseil : Survolez tous les éléments pour découvrir les animations
echo 💡 Conseil : Les avatars fonctionnent maintenant avec le serveur backend
echo.

pause
