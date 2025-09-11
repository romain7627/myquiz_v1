@echo off
echo 🔄 Reset complet de Vite...
echo.

echo 🗑️ Suppression du cache Vite...
if exist "node_modules\.vite" (
    rmdir /s /q "node_modules\.vite"
    echo ✅ Cache Vite supprimé
)

echo 🗑️ Suppression du dossier dist...
if exist "dist" (
    rmdir /s /q "dist"
    echo ✅ Dossier dist supprimé
)

echo 🗑️ Suppression du cache npm...
if exist "node_modules\.cache" (
    rmdir /s /q "node_modules\.cache"
    echo ✅ Cache npm supprimé
)

echo.
echo 🔄 Redémarrage de Vite...
echo.
npm run dev
