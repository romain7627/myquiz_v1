const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupBadges() {
  let connection;
  
  try {
    // Configuration de la base de données
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'myquiz'
    });

    console.log('🔗 Connexion à la base de données établie');

    // Lire et exécuter le script create-badges.sql
    const badgesScript = fs.readFileSync(path.join(__dirname, 'scripts', 'create-badges.sql'), 'utf8');
    console.log('📄 Exécution du script create-badges.sql...');
    
    const statements = badgesScript.split(';').filter(stmt => stmt.trim());
    for (const statement of statements) {
      if (statement.trim()) {
        await connection.execute(statement);
      }
    }

    // Lire et exécuter le script enhance-results.sql
    const resultsScript = fs.readFileSync(path.join(__dirname, 'scripts', 'enhance-results.sql'), 'utf8');
    console.log('📄 Exécution du script enhance-results.sql...');
    
    const resultStatements = resultsScript.split(';').filter(stmt => stmt.trim());
    for (const statement of resultStatements) {
      if (statement.trim()) {
        await connection.execute(statement);
      }
    }

    console.log('✅ Scripts SQL exécutés avec succès !');
    console.log('🏆 Tables badges et user_badges créées');
    console.log('📊 Tables result_questions et question_explanations créées');
    console.log('🎯 Badges insérés dans la base de données');

  } catch (error) {
    console.error('❌ Erreur lors de l\'exécution des scripts:', error.message);
  } finally {
    if (connection) {
      await connection.end();
      console.log('🔌 Connexion fermée');
    }
  }
}

setupBadges();
