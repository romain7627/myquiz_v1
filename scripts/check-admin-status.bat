@echo off
echo 🔍 VÉRIFICATION DU STATUT DE L'ADMIN
echo.

cd server
node -e "
const { pool } = require('./config/db_mysql');

async function checkAdmin() {
  try {
    console.log('1. Vérification de l\\'admin dans la base de données...');
    const [admin] = await pool.query('SELECT id, name, email, role, is_active, xp, level FROM users WHERE email = ?', ['admin@myquiz.com']);
    
    if (admin.length === 0) {
      console.log('❌ Aucun admin trouvé avec cet email');
      console.log('🔧 Création de l\\'admin...');
      
      const bcrypt = require('bcrypt');
      const hashedPassword = await bcrypt.hash('admin123', 12);
      
      const [result] = await pool.query(
        'INSERT INTO users (name, email, password_hash, role, xp, level, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
        ['Administrateur MyQuiz', 'admin@myquiz.com', hashedPassword, 'admin', 5000, 50, 1]
      );
      
      console.log('✅ Admin créé avec ID:', result.insertId);
    } else {
      console.log('👑 Admin trouvé:');
      console.log(\`   - ID: \${admin[0].id}\`);
      console.log(\`   - Nom: \${admin[0].name}\`);
      console.log(\`   - Email: \${admin[0].email}\`);
      console.log(\`   - Rôle: \${admin[0].role}\`);
      console.log(\`   - Actif: \${admin[0].is_active}\`);
      console.log(\`   - XP: \${admin[0].xp}\`);
      console.log(\`   - Niveau: \${admin[0].level}\`);
      
      if (admin[0].is_active !== 1) {
        console.log('⚠️  PROBLÈME: L\\'admin n\\'est pas actif !');
        console.log('🔧 Activation de l\\'admin...');
        await pool.query('UPDATE users SET is_active = 1 WHERE email = ?', ['admin@myquiz.com']);
        console.log('✅ Admin activé');
      }
    }
    
    console.log('2. Test de vérification du mot de passe...');
    const [hashData] = await pool.query('SELECT password_hash FROM users WHERE email = ?', ['admin@myquiz.com']);
    
    if (hashData.length > 0) {
      const bcrypt = require('bcrypt');
      const isValid = await bcrypt.compare('admin123', hashData[0].password_hash);
      console.log(\`🔐 Test du mot de passe 'admin123': \${isValid ? '✅ VALIDE' : '❌ INVALIDE'}\`);
      
      if (!isValid) {
        console.log('🔧 Correction du hash du mot de passe...');
        const newHash = await bcrypt.hash('admin123', 12);
        await pool.query('UPDATE users SET password_hash = ?, updated_at = NOW() WHERE email = ?', [newHash, 'admin@myquiz.com']);
        console.log('✅ Hash corrigé');
        
        // Test final
        const finalTest = await bcrypt.compare('admin123', newHash);
        console.log(\`🔐 Test final: \${finalTest ? '✅ VALIDE' : '❌ INVALIDE'}\`);
      }
    }
    
    console.log('3. Vérification finale...');
    const [finalAdmin] = await pool.query('SELECT id, name, email, role, is_active FROM users WHERE email = ?', ['admin@myquiz.com']);
    if (finalAdmin.length > 0) {
      console.log('✅ Admin final prêt:');
      console.log(\`   - Email: \${finalAdmin[0].email}\`);
      console.log(\`   - Rôle: \${finalAdmin[0].role}\`);
      console.log(\`   - Actif: \${finalAdmin[0].is_active}\`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

checkAdmin();
"

echo.
echo 🎉 VÉRIFICATION TERMINÉE !
echo.
pause
