@echo off
echo 🔍 DIAGNOSTIC DE CONNEXION
echo.

echo 🔧 VÉRIFICATION DE LA BASE DE DONNÉES...
cd server
node -e "
const { pool } = require('./config/db_mysql');
const bcrypt = require('bcrypt');

async function debugLogin() {
  try {
    console.log('1. Test de connexion MySQL...');
    await pool.query('SELECT 1 as test');
    console.log('✅ Connexion MySQL OK');
    
    console.log('2. Vérification des utilisateurs...');
    const [users] = await pool.query('SELECT id, name, email, role, is_active FROM users');
    console.log(\`📊 Total utilisateurs: \${users.length}\`);
    
    if (users.length > 0) {
      console.log('👥 Utilisateurs existants:');
      users.forEach(u => console.log(\`   - \${u.name} (\${u.email}) - Role: \${u.role} - Actif: \${u.is_active}\`));
    }
    
    console.log('3. Vérification des admins...');
    const [admins] = await pool.query('SELECT id, name, email, role FROM users WHERE role = \"admin\"');
    console.log(\`👑 Admins trouvés: \${admins.length}\`);
    
    if (admins.length === 0) {
      console.log('🔧 Création de l\\'administrateur...');
      const hashedPassword = await bcrypt.hash('admin123', 12);
      
      const [result] = await pool.query(
        'INSERT INTO users (name, email, password_hash, role, xp, level, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
        ['Administrateur', 'admin@myquiz.com', hashedPassword, 'admin', 5000, 50, 1]
      );
      
      console.log('✅ Admin créé avec ID:', result.insertId);
      console.log('📧 Email: admin@myquiz.com');
      console.log('🔑 Mot de passe: admin123');
    } else {
      console.log('👑 Admins existants:');
      admins.forEach(a => console.log(\`   - \${a.name} (\${a.email})\`));
    }
    
    console.log('4. Test de vérification du mot de passe...');
    const [adminUser] = await pool.query('SELECT password_hash FROM users WHERE email = \"admin@myquiz.com\"');
    if (adminUser.length > 0) {
      const isValid = await bcrypt.compare('admin123', adminUser[0].password_hash);
      console.log(\`🔐 Mot de passe valide: \${isValid}\`);
    } else {
      console.log('❌ Aucun admin trouvé avec cet email');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

debugLogin();
"

echo.
echo 🚀 DÉMARRAGE DU SERVEUR...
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
echo 🎉 DIAGNOSTIC TERMINÉ !
echo.
echo 📋 RÉSULTATS :
echo    • Vérifiez les logs ci-dessus
echo    • Si l'admin a été créé, testez la connexion
echo    • Si erreur, vérifiez MySQL/XAMPP
echo.
echo 👑 IDENTIFIANTS À TESTER :
echo    📧 Email: admin@myquiz.com
echo    🔑 Mot de passe: admin123
echo    🔐 CAPTCHA: myquiz2024
echo.
pause
