require('dotenv').config();
const { pool } = require('./config/db_mysql');

async function checkUsers() {
  try {
    console.log('🔍 Vérification des utilisateurs dans la base de données...');
    
    const [rows] = await pool.query('SELECT id, name, email, role FROM users LIMIT 10');
    
    if (rows.length === 0) {
      console.log('❌ Aucun utilisateur trouvé dans la base de données');
      console.log('💡 Vous devez d\'abord vous inscrire via l\'interface web');
    } else {
      console.log('✅ Utilisateurs trouvés:');
      rows.forEach(user => {
        console.log(`  - ID: ${user.id}, Nom: ${user.name}, Email: ${user.email}, Rôle: ${user.role}`);
      });
    }
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    pool.end();
  }
}

checkUsers();
