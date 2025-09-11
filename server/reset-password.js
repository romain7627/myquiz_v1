require('dotenv').config();
const bcrypt = require('bcrypt');
const { pool } = require('./config/db_mysql');

async function resetPassword() {
  try {
    console.log('🔧 Réinitialisation du mot de passe...');
    
    const email = 'test@gmail.com';
    const newPassword = 'test123';
    
    // Hacher le nouveau mot de passe
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    
    console.log('🔐 Mot de passe haché généré');
    
    // Mettre à jour dans la base de données
    const [result] = await pool.query(
      'UPDATE users SET password_hash = ? WHERE email = ?',
      [hashedPassword, email]
    );
    
    if (result.affectedRows > 0) {
      console.log('✅ Mot de passe mis à jour pour:', email);
      console.log('🔑 Nouveau mot de passe:', newPassword);
    } else {
      console.log('❌ Aucun utilisateur trouvé avec l\'email:', email);
    }
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    pool.end();
  }
}

resetPassword();
