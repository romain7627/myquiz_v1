@echo off
echo 🚀 CONFIGURATION GITHUB POUR MYQUIZ
echo.

echo 📋 ÉTAPES POUR PUSH SUR GITHUB :
echo.

echo 1️⃣ INITIALISER GIT (si pas déjà fait)
echo    git init
echo    git add .
echo    git commit -m "Initial commit: MyQuiz platform"
echo.

echo 2️⃣ CRÉER UN REPOSITORY SUR GITHUB
echo    - Allez sur: https://github.com/new
echo    - Nom: myquiz
echo    - Description: Plateforme d'apprentissage par quiz de programmation
echo    - Visibilité: Public (ou Private selon vos préférences)
echo    - NE PAS cocher "Add a README file"
echo    - NE PAS cocher "Add .gitignore"
echo    - NE PAS cocher "Choose a license"
echo.

echo 3️⃣ LIER LE REPOSITORY LOCAL AU GITHUB
echo    git remote add origin https://github.com/VOTRE-USERNAME/myquiz.git
echo    git branch -M main
echo    git push -u origin main
echo.

echo 4️⃣ VÉRIFIER QUE TOUT EST BIEN PUSHÉ
echo    - Allez sur votre repository GitHub
echo    - Vérifiez que tous les fichiers sont présents
echo    - Vérifiez que le README s'affiche correctement
echo.

echo 📁 FICHIERS IMPORTANTS CRÉÉS :
echo    ✅ README.md - Documentation complète
echo    ✅ .gitignore - Protection des fichiers sensibles
echo    ✅ DEPLOYMENT.md - Guide de déploiement
echo    ✅ CONTRIBUTING.md - Guide de contribution
echo    ✅ LICENSE - Licence MIT
echo    ✅ env.example - Exemple de configuration
echo.

echo 🔒 SÉCURITÉ :
echo    ✅ Fichier .env ignoré (ne sera pas pushé)
echo    ✅ node_modules ignoré
echo    ✅ uploads/ ignoré
echo    ✅ logs/ ignoré
echo    ✅ Fichiers temporaires ignorés
echo.

echo 📝 PROCHAINES ÉTAPES :
echo    1. Exécutez les commandes ci-dessus
echo    2. Vérifiez votre repository GitHub
echo    3. Partagez le lien avec d'autres développeurs
echo    4. Configurez GitHub Actions pour CI/CD (optionnel)
echo    5. Ajoutez des collaborateurs si nécessaire
echo.

echo 🎉 VOTRE PROJET EST PRÊT POUR GITHUB !
echo.
pause
