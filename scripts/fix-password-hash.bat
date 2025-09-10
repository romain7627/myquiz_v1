@echo off
echo 🔧 CORRECTION DU HASH DU MOT DE PASSE
echo.

echo 🔧 Mise à jour du hash du mot de passe pour l'admin...
cd server
node -e "
const { pool } = require('./config/db_mysql');
const bcrypt = require('bcrypt');

async function fixPasswordHash() {
  try {
    console.log('1. Vérification de l\\'admin existant...');
    const [admin] = await pool.query('SELECT id, name, email, role FROM users WHERE email = ?', ['admin@myquiz.com']);
    
    if (admin.length === 0) {
      console.log('❌ Aucun admin trouvé avec cet email');
      console.log('🔧 Création de l\\'admin...');
      
      const hashedPassword = await bcrypt.hash('admin123', 12);
      const [result] = await pool.query(
        'INSERT INTO users (name, email, password_hash, role, xp, level, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
        ['Administrateur MyQuiz', 'admin@myquiz.com', hashedPassword, 'admin', 5000, 50, 1]
      );
      
      console.log('✅ Admin créé avec ID:', result.insertId);
    } else {
      console.log('👑 Admin trouvé, mise à jour du hash...');
      console.log(\`   - ID: \${admin[0].id}\`);
      console.log(\`   - Nom: \${admin[0].name}\`);
      console.log(\`   - Email: \${admin[0].email}\`);
      
      // Créer un nouveau hash pour 'admin123'
      const newHash = await bcrypt.hash('admin123', 12);
      console.log('🔐 Nouveau hash généré');
      
      // Mettre à jour le hash
      await pool.query('UPDATE users SET password_hash = ?, updated_at = NOW() WHERE email = ?', [newHash, 'admin@myquiz.com']);
      console.log('✅ Hash mis à jour');
    }
    
    console.log('2. Test de vérification du mot de passe...');
    const [hashData] = await pool.query('SELECT password_hash FROM users WHERE email = ?', ['admin@myquiz.com']);
    
    if (hashData.length > 0) {
      const isValid = await bcrypt.compare('admin123', hashData[0].password_hash);
      console.log(\`🔐 Test du mot de passe 'admin123': \${isValid}\`);
      
      if (isValid) {
        console.log('🎉 MOT DE PASSE CORRIGÉ !');
        console.log('📧 Email: admin@myquiz.com');
        console.log('🔑 Mot de passe: admin123');
        console.log('🔐 CAPTCHA: myquiz2024');
        console.log('');
        console.log('✅ MAINTENANT VOUS POUVEZ VOUS CONNECTER !');
      } else {
        console.log('❌ Problème persistant avec le mot de passe');
      }
    } else {
      console.log('❌ Aucun hash trouvé pour cet email');
    }
    
    console.log('3. Vérification finale de l\\'admin...');
    const [finalAdmin] = await pool.query('SELECT id, name, email, role, is_active FROM users WHERE email = ?', ['admin@myquiz.com']);
    if (finalAdmin.length > 0) {
      console.log('👑 Admin final:');
      console.log(\`   - ID: \${finalAdmin[0].id}\`);
      console.log(\`   - Nom: \${finalAdmin[0].name}\`);
      console.log(\`   - Email: \${finalAdmin[0].email}\`);
      console.log(\`   - Rôle: \${finalAdmin[0].role}\`);
      console.log(\`   - Actif: \${finalAdmin[0].is_active}\`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

fixPasswordHash();
"

echo.
echo 🎉 HASH DU MOT DE PASSE CORRIGÉ !
echo.
echo 📋 MAINTENANT TESTEZ LA CONNEXION :
echo    1. Allez sur http://localhost:5173
echo    2. Cliquez sur "Connexion"
echo    3. Email: admin@myquiz.com
echo    4. Mot de passe: admin123
echo    5. CAPTCHA: myquiz2024
echo    6. Cliquez sur "Se connecter"
echo.
echo ✅ Cette fois-ci, la connexion devrait fonctionner !
echo.
pause
