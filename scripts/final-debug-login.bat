@echo off
echo 🔍 DIAGNOSTIC FINAL DE CONNEXION
echo.

echo 🔧 VÉRIFICATION COMPLÈTE...
cd server
node -e "
const { pool } = require('./config/db_mysql');
const bcrypt = require('bcrypt');

async function finalDebug() {
  try {
    console.log('1. Test de connexion MySQL...');
    await pool.query('SELECT 1 as test');
    console.log('✅ Connexion MySQL OK');
    
    console.log('2. Vérification de la structure de la table users...');
    const [columns] = await pool.query('DESCRIBE users');
    console.log('📋 Colonnes de la table users:');
    columns.forEach(col => console.log(\`   - \${col.Field} (\${col.Type})\`));
    
    console.log('3. Vérification des utilisateurs existants...');
    const [users] = await pool.query('SELECT id, name, email, role, is_active FROM users');
    console.log(\`📊 Total utilisateurs: \${users.length}\`);
    
    if (users.length > 0) {
      console.log('👥 Utilisateurs:');
      users.forEach(u => console.log(\`   - ID:\${u.id} \${u.name} (\${u.email}) Role:\${u.role} Actif:\${u.is_active}\`));
    }
    
    console.log('4. Vérification spécifique de l\\'admin...');
    const [adminUsers] = await pool.query('SELECT * FROM users WHERE email = \"admin@myquiz.com\"');
    console.log(\`👑 Admins avec cet email: \${adminUsers.length}\`);
    
    if (adminUsers.length > 0) {
      const admin = adminUsers[0];
      console.log('👑 Admin trouvé:');
      console.log(\`   - ID: \${admin.id}\`);
      console.log(\`   - Nom: \${admin.name}\`);
      console.log(\`   - Email: \${admin.email}\`);
      console.log(\`   - Rôle: \${admin.role}\`);
      console.log(\`   - Actif: \${admin.is_active}\`);
      console.log(\`   - Hash: \${admin.password_hash ? admin.password_hash.substring(0, 20) + '...' : 'NULL'}\`);
      
      console.log('5. Test de vérification du mot de passe...');
      if (admin.password_hash) {
        const isValid = await bcrypt.compare('admin123', admin.password_hash);
        console.log(\`🔐 Mot de passe 'admin123' valide: \${isValid}\`);
        
        if (!isValid) {
          console.log('🔧 Recréation du hash du mot de passe...');
          const newHash = await bcrypt.hash('admin123', 12);
          await pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [newHash, admin.id]);
          console.log('✅ Hash du mot de passe mis à jour');
          
          // Test à nouveau
          const isValidNew = await bcrypt.compare('admin123', newHash);
          console.log(\`🔐 Nouveau hash valide: \${isValidNew}\`);
        }
      } else {
        console.log('❌ Aucun hash de mot de passe trouvé');
      }
    } else {
      console.log('🔧 Création de l\\'administrateur...');
      const hashedPassword = await bcrypt.hash('admin123', 12);
      
      const [result] = await pool.query(
        'INSERT INTO users (name, email, password_hash, role, xp, level, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
        ['Administrateur MyQuiz', 'admin@myquiz.com', hashedPassword, 'admin', 5000, 50, 1]
      );
      
      console.log('✅ Admin créé avec ID:', result.insertId);
    }
    
    console.log('6. Test final de connexion...');
    const [finalAdmin] = await pool.query('SELECT * FROM users WHERE email = \"admin@myquiz.com\" AND is_active = 1');
    if (finalAdmin.length > 0) {
      const admin = finalAdmin[0];
      const isValidFinal = await bcrypt.compare('admin123', admin.password_hash);
      console.log(\`🎯 Test final - Admin actif: \${admin.is_active}, Mot de passe valide: \${isValidFinal}\`);
      
      if (isValidFinal) {
        console.log('🎉 TOUT EST PRÊT POUR LA CONNEXION !');
        console.log('📧 Email: admin@myquiz.com');
        console.log('🔑 Mot de passe: admin123');
        console.log('🔐 CAPTCHA: myquiz2024');
      } else {
        console.log('❌ Problème avec le mot de passe');
      }
    } else {
      console.log('❌ Aucun admin actif trouvé');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

finalDebug();
"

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
echo 🎉 DIAGNOSTIC TERMINÉ !
echo.
echo 📋 RÉSULTATS :
echo    • Vérifiez les logs ci-dessus
echo    • Si tout est OK, testez la connexion
echo    • Si erreur, suivez les instructions
echo.
echo 👑 IDENTIFIANTS FINAUX :
echo    📧 Email: admin@myquiz.com
echo    🔑 Mot de passe: admin123
echo    🔐 CAPTCHA: myquiz2024
echo.
pause
