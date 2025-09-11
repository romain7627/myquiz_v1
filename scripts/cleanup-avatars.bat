@echo off
echo 🧹 Nettoyage des fichiers avatar verrouillés...
echo.

cd myquiz\server\uploads\avatars

echo 📁 Fichiers dans le dossier avatars :
dir /b *.webp *.jpg *.png 2>nul

echo.
echo 🗑️ Suppression des fichiers temporaires...
del /f /q *.webp 2>nul
del /f /q *.tmp 2>nul

echo.
echo ✅ Nettoyage terminé !
echo.
echo 💡 Conseil : Redémarrez le serveur après ce nettoyage.
echo.
pause
