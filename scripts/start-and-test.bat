@echo off
echo 🚀 DÉMARRAGE ET TEST DU SERVEUR
echo.

echo 1. Démarrage du serveur...
cd server
start "Serveur MyQuiz" cmd /k "npm start"

echo 2. Attente de 5 secondes...
timeout /t 5 /nobreak > nul

echo 3. Test des endpoints...
echo.
echo Test du dashboard admin:
curl -v http://localhost:4000/api/admin/dashboard
echo.
echo Test des utilisateurs:
curl -v http://localhost:4000/api/admin/users?limit=5
echo.
echo Test des quizzes:
curl -v http://localhost:4000/api/admin/quizzes?limit=5
echo.

echo 4. Vérifiez la fenêtre du serveur pour voir les logs d'erreur.
echo.
pause
