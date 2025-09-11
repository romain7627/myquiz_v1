@echo off
echo 🔍 Vérification du serveur MyQuiz...
echo.

echo 📡 Test de connexion au serveur...
curl -s http://localhost:4000/api/auth/me > nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Serveur accessible sur http://localhost:4000
) else (
    echo ❌ Serveur non accessible
    echo 💡 Assurez-vous que le serveur est démarré
)

echo.
echo 🌐 URLs disponibles :
echo    - API: http://localhost:4000/api
echo    - Client: http://localhost:5173
echo.
echo 🔑 Pour tester l'historique détaillé :
echo    1. Connectez-vous avec test@gmail.com / test123
echo    2. Allez sur votre profil
echo    3. Cliquez sur "Historique"
echo    4. Cliquez sur un résultat pour voir les détails
echo.
pause
