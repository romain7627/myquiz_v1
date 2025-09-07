@echo off
echo 🗄️ CONFIGURATION MONGODB COMPASS POUR CONTACTS
echo.

echo 📋 ÉTAPES À SUIVRE :
echo.
echo 1️⃣ OUVREZ MONGODB COMPASS
echo    - Lancez MongoDB Compass
echo    - Connectez-vous à: mongodb://localhost:27017
echo.
echo 2️⃣ CRÉEZ LA BASE DE DONNÉES
echo    - Cliquez sur "Create Database"
echo    - Nom de la base: myquiz_contact
echo    - Collection: contacts
echo.
echo 3️⃣ VÉRIFIEZ LA CONNEXION
echo    - La base de données doit apparaître dans la liste
echo    - Collection "contacts" doit être créée
echo.
echo 4️⃣ TESTEZ L'APPLICATION
echo    - Utilisez: start-with-mongodb.bat
echo    - Allez sur: http://localhost:5173/contact
echo    - Soumettez un formulaire
echo    - Vérifiez dans Compass que le document apparaît
echo.
echo 📝 STRUCTURE DU DOCUMENT CONTACT :
echo    {
echo      "name": "Nom de l'utilisateur",
echo      "email": "email@example.com",
echo      "subject": "Sujet du message",
echo      "message": "Contenu du message",
echo      "status": "new",
echo      "ip_address": "127.0.0.1",
echo      "user_agent": "Mozilla/5.0...",
echo      "created_at": "2024-01-01T00:00:00.000Z",
echo      "updated_at": "2024-01-01T00:00:00.000Z"
echo    }
echo.
echo 🔧 CONFIGURATION AUTOMATIQUE :
echo    - URI MongoDB: mongodb://localhost:27017/myquiz_contact
echo    - Base de données: myquiz_contact
echo    - Collection: contacts
echo.
pause
