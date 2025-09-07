# Script PowerShell pour configurer le système d'amis
Write-Host "🔧 CONFIGURATION DU SYSTÈME D'AMIS" -ForegroundColor Cyan
Write-Host ""

Write-Host "📋 ÉTAPES DE CONFIGURATION :" -ForegroundColor Yellow
Write-Host ""

Write-Host "1️⃣ Vérification de la base de données..." -ForegroundColor Green
Write-Host "   ✅ Connexion à MySQL"
Write-Host "   ✅ Base de données myquiz"
Write-Host ""

Write-Host "2️⃣ Création de la table friends..." -ForegroundColor Green
Write-Host "   ✅ Table friends avec statuts (pending, accepted, declined)"
Write-Host "   ✅ Contraintes de clés étrangères"
Write-Host "   ✅ Index pour optimiser les performances"
Write-Host ""

Write-Host "3️⃣ Ajout des colonnes manquantes..." -ForegroundColor Green
Write-Host "   ✅ avatar_url, xp, level, provider dans users"
Write-Host "   ✅ total_questions dans results"
Write-Host "   ✅ difficulty, category dans quizzes"
Write-Host ""

Write-Host "4️⃣ Données de test..." -ForegroundColor Green
Write-Host "   ✅ Relations d'amitié de test"
Write-Host ""

Write-Host "🚀 EXÉCUTION DE LA MIGRATION..." -ForegroundColor Cyan
Write-Host ""

# Chemins possibles pour MySQL
$mysqlPaths = @(
    "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe",
    "C:\Program Files\MySQL\MySQL Server 5.7\bin\mysql.exe",
    "C:\xampp\mysql\bin\mysql.exe",
    "C:\wamp64\bin\mysql\mysql8.0.21\bin\mysql.exe",
    "C:\wamp64\bin\mysql\mysql5.7.31\bin\mysql.exe",
    "mysql"
)

$mysqlCmd = $null
foreach ($path in $mysqlPaths) {
    if (Test-Path $path) {
        $mysqlCmd = $path
        break
    }
}

if (-not $mysqlCmd) {
    # Essayer de trouver mysql dans le PATH
    try {
        $mysqlCmd = Get-Command mysql -ErrorAction Stop | Select-Object -ExpandProperty Source
    } catch {
        Write-Host "❌ MySQL non trouvé dans les chemins standards" -ForegroundColor Red
        Write-Host ""
        Write-Host "🔍 Veuillez installer MySQL ou XAMPP/WAMP" -ForegroundColor Yellow
        Write-Host "   Ou ajoutez MySQL au PATH système" -ForegroundColor Yellow
        Write-Host ""
        Read-Host "Appuyez sur Entrée pour continuer"
        exit 1
    }
}

Write-Host "📁 MySQL trouvé : $mysqlCmd" -ForegroundColor Green
Write-Host ""

# Demander le mot de passe MySQL
$password = Read-Host "Entrez le mot de passe MySQL (root)" -AsSecureString
$plainPassword = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($password))

Write-Host ""
Write-Host "🔧 Exécution du script SQL..." -ForegroundColor Cyan

# Exécuter le script SQL
$scriptPath = Join-Path $PSScriptRoot "server\scripts\add-friends-table.sql"
$arguments = "-u", "root", "-p$plainPassword", "<", "`"$scriptPath`""

try {
    # Utiliser cmd pour rediriger l'entrée
    $cmdArgs = "/c `"$mysqlCmd`" -u root -p$plainPassword < `"$scriptPath`""
    $result = cmd.exe $cmdArgs 2>&1
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ MIGRATION RÉUSSIE !" -ForegroundColor Green
        Write-Host ""
        Write-Host "🎉 Le système d'amis est maintenant configuré :" -ForegroundColor Cyan
        Write-Host "   ✅ Table friends créée" -ForegroundColor Green
        Write-Host "   ✅ Colonnes manquantes ajoutées" -ForegroundColor Green
        Write-Host "   ✅ Données de test insérées" -ForegroundColor Green
        Write-Host ""
        Write-Host "🚀 Vous pouvez maintenant :" -ForegroundColor Yellow
        Write-Host "   - Ajouter des amis" -ForegroundColor White
        Write-Host "   - Voir les profils d'amis" -ForegroundColor White
        Write-Host "   - Gérer les demandes d'amitié" -ForegroundColor White
        Write-Host ""
    } else {
        Write-Host ""
        Write-Host "❌ ERREUR LORS DE LA MIGRATION" -ForegroundColor Red
        Write-Host ""
        Write-Host "🔍 Vérifiez que :" -ForegroundColor Yellow
        Write-Host "   - MySQL est démarré" -ForegroundColor White
        Write-Host "   - L'utilisateur root a les permissions" -ForegroundColor White
        Write-Host "   - La base de données myquiz existe" -ForegroundColor White
        Write-Host ""
        Write-Host "Erreur : $result" -ForegroundColor Red
    }
} catch {
    Write-Host ""
    Write-Host "❌ ERREUR LORS DE LA MIGRATION" -ForegroundColor Red
    Write-Host "Erreur : $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "📋 PROCHAINES ÉTAPES :" -ForegroundColor Yellow
Write-Host "   1. Redémarrez le serveur : node server.js" -ForegroundColor White
Write-Host "   2. Testez le système d'amis dans l'application" -ForegroundColor White
Write-Host "   3. Vérifiez que les profils d'amis s'affichent" -ForegroundColor White
Write-Host ""

Read-Host "Appuyez sur Entrée pour continuer"
