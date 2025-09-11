@echo off
echo 🧹 Nettoyage du cache Vite...
echo.

echo 📁 Suppression du dossier node_modules/.vite...
if exist "node_modules\.vite" (
    rmdir /s /q "node_modules\.vite"
    echo ✅ Cache Vite supprimé
) else (
    echo ℹ️  Aucun cache Vite trouvé
)

echo.
echo 📁 Suppression du dossier dist...
if exist "dist" (
    rmdir /s /q "dist"
    echo ✅ Dossier dist supprimé
) else (
    echo ℹ️  Aucun dossier dist trouvé
)

echo.
echo 🔄 Redémarrage du serveur de développement...
echo.
npm run dev
