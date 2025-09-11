@echo off
echo 🚀 DÉMARRAGE COMPLET - MyQuiz Application
echo.
echo ✨ NOUVELLES FONCTIONNALITÉS AJOUTÉES :
echo    🏆 Classement Global (Leaderboard)
echo    🎨 Créateur de Quiz (Quiz Creator)
echo    🎯 Système de Défis (Challenges)
echo    🎮 Jeux de Coding (Coding Games)
echo    📚 Parcours d'Apprentissage (Learning Path)
echo    🏆 Système d'Achievements
echo    🤝 Système de Mentorat
echo    🎨 Galerie de Projets
echo    ✨ Animations 3D sur toutes les pages
echo.

echo 🔧 DÉMARRAGE DU SERVEUR BACKEND...
start "MyQuiz Backend Server" cmd /k "cd server && npm start"

echo.
echo ⏳ Attente du démarrage du backend...
timeout /t 4 /nobreak >nul

echo.
echo 🎨 DÉMARRAGE DU CLIENT FRONTEND...
start "MyQuiz Frontend Client" cmd /k "cd client && npm run dev"

echo.
echo ⏳ Attente du démarrage des services...
timeout /t 8 /nobreak >nul

echo.
echo 🌐 Ouverture de l'application...
start http://localhost:5173

echo.
echo 🎉 APPLICATION COMPLÈTE DÉMARRÉE !
echo.
echo 📋 SERVICES DISPONIBLES :
echo    ✅ Backend API : http://localhost:4000
echo    ✅ Frontend 3D : http://localhost:5173
echo    ✅ Base de données : MySQL (phpMyAdmin)
echo.
echo 🎨 NOUVELLES PAGES À EXPLORER :
echo    🏠 http://localhost:5173 - Accueil avec animations 3D
echo    🎯 http://localhost:5173/quizzes - Quizzes traditionnels
echo    🎮 http://localhost:5173/coding-games - Jeux de coding alternatifs
echo    📚 http://localhost:5173/learning-path - Parcours d'apprentissage
echo    🏆 http://localhost:5173/leaderboard - Classement global
echo    🎨 http://localhost:5173/projects - Galerie de projets
echo    🤝 http://localhost:5173/mentorship - Système de mentorat
echo    🎯 http://localhost:5173/challenges - Défis et missions
echo    🏆 http://localhost:5173/achievements - Achievements et trophées
echo    🎨 http://localhost:5173/create-quiz - Créateur de quiz
echo.
echo 🎭 EFFETS 3D DISPONIBLES :
echo    ✨ Particules flottantes en arrière-plan
echo    ✨ Objets géométriques animés
echo    ✨ Cartes avec effets de profondeur
echo    ✨ Textes holographiques
echo    ✨ Formes qui se transforment
echo    ✨ Animations au survol et interactions
echo.
echo 🚀 FONCTIONNALITÉS INNOVANTES :
echo    🎮 Alternatives aux quizzes (jeux de coding)
echo    📚 Parcours d'apprentissage structurés
echo    🤝 Système de mentorat communautaire
echo    🎨 Galerie de projets utilisateurs
echo    🏆 Système d'achievements avancé
echo    🎯 Défis quotidiens et hebdomadaires
echo    🏆 Classement et compétition
echo    🎨 Créateur de quiz pour la communauté
echo.
echo 💡 CONSEILS D'UTILISATION :
echo    • Explorez toutes les nouvelles pages
echo    • Testez les animations 3D sur chaque page
echo    • Créez votre propre quiz dans le créateur
echo    • Découvrez les jeux de coding alternatifs
echo    • Suivez un parcours d'apprentissage
echo    • Partagez vos projets dans la galerie
echo    • Trouvez un mentor pour progresser
echo.
echo 🎊 BONNE EXPLORATION DE L'APPLICATION COMPLÈTE !
echo.
pause
