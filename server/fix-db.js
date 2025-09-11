// Script pour corriger la structure de la base de données
require('dotenv').config();
const { pool } = require('./config/db_mysql');

async function fixDatabase() {
  try {
    console.log('🔧 Correction de la structure de la base de données...');
    
    // Vérifier et ajouter les colonnes manquantes
    const columns = [
      { name: 'social_id', type: 'VARCHAR(100) NULL' },
      { name: 'provider', type: "ENUM('local', 'google', 'facebook') NOT NULL DEFAULT 'local'" },
      { name: 'avatar_url', type: 'VARCHAR(512) NULL' },
      { name: 'xp', type: 'INT NOT NULL DEFAULT 0' },
      { name: 'level', type: 'INT NOT NULL DEFAULT 1' }
    ];
    
    for (const column of columns) {
      try {
        await pool.query(`ALTER TABLE users ADD COLUMN ${column.name} ${column.type}`);
        console.log(`✅ Colonne ${column.name} ajoutée`);
      } catch (error) {
        if (error.code === 'ER_DUP_FIELDNAME') {
          console.log(`ℹ️  Colonne ${column.name} existe déjà`);
        } else {
          console.log(`❌ Erreur pour ${column.name}:`, error.message);
        }
      }
    }
    
    // Modifier la colonne password_hash pour permettre NULL
    try {
      await pool.query('ALTER TABLE users MODIFY COLUMN password_hash VARCHAR(255) NULL');
      console.log('✅ Colonne password_hash modifiée pour permettre NULL');
    } catch (error) {
      console.log('ℹ️  password_hash déjà modifiée ou erreur:', error.message);
    }
    
    // Vérifier la structure finale
    const [columns_info] = await pool.query('DESCRIBE users');
    console.log('\n📋 Structure finale de la table users:');
    columns_info.forEach(col => {
      console.log(`  - ${col.Field}: ${col.Type} ${col.Null === 'YES' ? 'NULL' : 'NOT NULL'} ${col.Default ? `DEFAULT ${col.Default}` : ''}`);
    });
    
    console.log('\n✅ Base de données corrigée avec succès !');
    
  } catch (error) {
    console.error('❌ Erreur lors de la correction:', error);
  } finally {
    await pool.end();
  }
}

fixDatabase();
