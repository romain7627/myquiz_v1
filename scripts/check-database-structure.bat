@echo off
echo 🔍 VÉRIFICATION DE LA STRUCTURE DE LA BASE DE DONNÉES
echo.

cd server
node -e "
const { pool } = require('./config/db_mysql');

async function checkStructure() {
  try {
    console.log('=== STRUCTURE DES TABLES ===');
    console.log('');
    
    // 1. Table users
    console.log('1. Table USERS:');
    const [userColumns] = await pool.query('DESCRIBE users');
    userColumns.forEach(col => {
      console.log(\`   - \${col.Field}: \${col.Type} \${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} \${col.Key ? '[' + col.Key + ']' : ''}\`);
    });
    
    const [userCount] = await pool.query('SELECT COUNT(*) as count FROM users');
    console.log(\`   📊 Total utilisateurs: \${userCount[0].count}\`);
    console.log('');
    
    // 2. Table quizzes
    console.log('2. Table QUIZZES:');
    const [quizColumns] = await pool.query('DESCRIBE quizzes');
    quizColumns.forEach(col => {
      console.log(\`   - \${col.Field}: \${col.Type} \${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} \${col.Key ? '[' + col.Key + ']' : ''}\`);
    });
    
    const [quizCount] = await pool.query('SELECT COUNT(*) as count FROM quizzes');
    console.log(\`   📊 Total quizzes: \${quizCount[0].count}\`);
    console.log('');
    
    // 3. Table results
    console.log('3. Table RESULTS:');
    const [resultColumns] = await pool.query('DESCRIBE results');
    resultColumns.forEach(col => {
      console.log(\`   - \${col.Field}: \${col.Type} \${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} \${col.Key ? '[' + col.Key + ']' : ''}\`);
    });
    
    const [resultCount] = await pool.query('SELECT COUNT(*) as count FROM results');
    console.log(\`   📊 Total résultats: \${resultCount[0].count}\`);
    console.log('');
    
    // 4. Table badges
    console.log('4. Table BADGES:');
    const [badgeColumns] = await pool.query('DESCRIBE badges');
    badgeColumns.forEach(col => {
      console.log(\`   - \${col.Field}: \${col.Type} \${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} \${col.Key ? '[' + col.Key + ']' : ''}\`);
    });
    
    const [badgeCount] = await pool.query('SELECT COUNT(*) as count FROM badges');
    console.log(\`   📊 Total badges: \${badgeCount[0].count}\`);
    console.log('');
    
    // 5. Table contact
    console.log('5. Table CONTACT:');
    const [contactColumns] = await pool.query('DESCRIBE contact');
    contactColumns.forEach(col => {
      console.log(\`   - \${col.Field}: \${col.Type} \${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} \${col.Key ? '[' + col.Key + ']' : ''}\`);
    });
    
    const [contactCount] = await pool.query('SELECT COUNT(*) as count FROM contact');
    console.log(\`   📊 Total contacts: \${contactCount[0].count}\`);
    console.log('');
    
    // 6. Test des requêtes admin
    console.log('6. TEST DES REQUÊTES ADMIN:');
    
    // Test requête utilisateurs
    try {
      const [userStats] = await pool.query(\`
        SELECT 
          COUNT(*) as totalUsers,
          COUNT(CASE WHEN role = 'admin' THEN 1 END) as totalAdmins,
          AVG(xp) as averageXP,
          AVG(level) as averageLevel
        FROM users 
        WHERE is_active = 1
      \`);
      console.log('   ✅ Requête utilisateurs OK:', userStats[0]);
    } catch (e) {
      console.log('   ❌ Erreur requête utilisateurs:', e.message);
    }
    
    // Test requête quizzes
    try {
      const [quizStats] = await pool.query(\`
        SELECT 
          COUNT(*) as totalQuizzes,
          COUNT(CASE WHEN is_published = 1 THEN 1 END) as publishedQuizzes,
          AVG(rating) as averageRating
        FROM quizzes
      \`);
      console.log('   ✅ Requête quizzes OK:', quizStats[0]);
    } catch (e) {
      console.log('   ❌ Erreur requête quizzes:', e.message);
    }
    
    // Test requête résultats
    try {
      const [resultStats] = await pool.query(\`
        SELECT 
          COUNT(*) as totalResults,
          AVG(score) as averageScore,
          COUNT(DISTINCT user_id) as uniqueUsers
        FROM results
      \`);
      console.log('   ✅ Requête résultats OK:', resultStats[0]);
    } catch (e) {
      console.log('   ❌ Erreur requête résultats:', e.message);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

checkStructure();
"

echo.
echo 🎯 VÉRIFICATION TERMINÉE !
echo.
pause
