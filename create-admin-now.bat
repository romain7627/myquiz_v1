@echo off
echo 👑 CRÉATION DU COMPTE ADMIN
echo.

echo 🔧 Création de l'administrateur dans la base de données...
cd server
node -e "
const { pool } = require('./config/db_mysql');
const bcrypt = require('bcrypt');

async function createAdmin() {
  try {
    console.log('🔍 Vérification de la connexion...');
    await pool.query('SELECT 1 as test');
    console.log('✅ Connexion MySQL réussie');
    
    console.log('🔍 Vérification des utilisateurs existants...');
    const [users] = await pool.query('SELECT id, name, email, role FROM users');
    console.log(\`📊 Utilisateurs existants: \${users.length}\`);
    
    if (users.length > 0) {
      console.log('👥 Utilisateurs:');
      users.forEach(u => console.log(\`   - \${u.name} (\${u.email}) - \${u.role}\`));
    }
    
    console.log('🔧 Création de l\\'administrateur...');
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash, role, xp, level, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
      ['Administrateur MyQuiz', 'admin@myquiz.com', hashedPassword, 'admin', 5000, 50, 1]
    );
    
    console.log('🎉 Administrateur créé avec succès !');
    console.log('📧 Email: admin@myquiz.com');
    console.log('🔑 Mot de passe: admin123');
    console.log('👑 Rôle: admin');
    console.log('⭐ XP: 5000 (Niveau 50)');
    console.log('🆔 ID:', result.insertId);
    
    console.log('🔍 Vérification finale...');
    const [newAdmin] = await pool.query('SELECT id, name, email, role FROM users WHERE email = ?', ['admin@myquiz.com']);
    if (newAdmin.length > 0) {
      console.log('✅ Admin trouvé:', newAdmin[0]);
    } else {
      console.log('❌ Erreur: Admin non trouvé après création');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

createAdmin();
"

if %errorlevel% neq 0 (
    echo ❌ Erreur lors de la création de l'admin
    echo 💡 Vérifiez que MySQL/XAMPP est démarré
    pause
    exit /b 1
)

echo.
echo ✅ ADMIN CRÉÉ AVEC SUCCÈS !
echo.
echo 🚀 DÉMARRAGE DE L'APPLICATION...
start "MyQuiz Server" cmd /k "npm start"

echo.
echo ⏳ Attente du démarrage...
timeout /t 5 /nobreak >nul

echo.
echo 🎨 DÉMARRAGE DU CLIENT...
cd ../client
start "MyQuiz Client" cmd /k "npm run dev"

echo.
echo ⏳ Attente des services...
timeout /t 8 /nobreak >nul

echo.
echo 🌐 Ouverture de l'application...
start http://localhost:5173

echo.
echo 🎉 APPLICATION DÉMARRÉE !
echo.
echo 👑 CONNEXION ADMIN :
echo    📧 Email: admin@myquiz.com
echo    🔑 Mot de passe: admin123
echo    🔐 CAPTCHA: myquiz2024
echo.
echo 📋 MAINTENANT VOUS POUVEZ :
echo    1. Vous connecter avec les identifiants ci-dessus
echo    2. Accéder à l'interface d'administration
echo    3. Gérer les utilisateurs et quizzes
echo.
echo 🎊 PRÊT POUR LA CONNEXION !
echo.
pause
