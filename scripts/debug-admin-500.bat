@echo off
echo 🔍 DIAGNOSTIC ERREUR 500 ADMIN
echo.

cd server
node -e "
const { pool } = require('./config/db_mysql');

async function debugAdmin500() {
  try {
    console.log('=== DIAGNOSTIC ERREUR 500 ADMIN ===');
    console.log('');
    
    // 1. Test de connexion MySQL
    console.log('1. Test de connexion MySQL...');
    try {
      await pool.query('SELECT 1');
      console.log('   ✅ Connexion MySQL OK');
    } catch (e) {
      console.log('   ❌ Erreur connexion MySQL:', e.message);
      return;
    }
    
    // 2. Vérifier la structure des tables
    console.log('');
    console.log('2. Vérification des tables...');
    
    const tables = ['users', 'quizzes', 'results', 'badges'];
    for (const table of tables) {
      try {
        const [rows] = await pool.query(\`SELECT COUNT(*) as count FROM \${table}\`);
        console.log(\`   ✅ Table \${table}: \${rows[0].count} enregistrements\`);
      } catch (e) {
        console.log(\`   ❌ Erreur table \${table}: \${e.message}\`);
      }
    }
    
    // 3. Test des requêtes admin spécifiques
    console.log('');
    console.log('3. Test des requêtes admin...');
    
    // Test requête utilisateurs
    try {
      const [userStats] = await pool.query(\`
        SELECT 
          COUNT(*) as totalUsers,
          COUNT(CASE WHEN role = 'admin' THEN 1 END) as totalAdmins,
          AVG(COALESCE(xp, 0)) as averageXP,
          AVG(COALESCE(level, 1)) as averageLevel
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
          AVG(COALESCE(rating, 0)) as averageRating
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
          AVG(COALESCE(score, 0)) as averageScore,
          COUNT(DISTINCT user_id) as uniqueUsers
        FROM results
      \`);
      console.log('   ✅ Requête résultats OK:', resultStats[0]);
    } catch (e) {
      console.log('   ❌ Erreur requête résultats:', e.message);
    }
    
    // Test requête badges
    try {
      const [badgeStats] = await pool.query(\`
        SELECT COUNT(*) as totalBadges FROM badges
      \`);
      console.log('   ✅ Requête badges OK:', badgeStats[0]);
    } catch (e) {
      console.log('   ❌ Erreur requête badges:', e.message);
    }
    
    // 4. Test des colonnes manquantes
    console.log('');
    console.log('4. Vérification des colonnes...');
    
    // Vérifier colonnes users
    try {
      const [userColumns] = await pool.query('DESCRIBE users');
      const userColNames = userColumns.map(col => col.Field);
      const requiredUserCols = ['id', 'name', 'email', 'role', 'xp', 'level', 'is_active'];
      const missingUserCols = requiredUserCols.filter(col => !userColNames.includes(col));
      
      if (missingUserCols.length > 0) {
        console.log('   ⚠️  Colonnes manquantes dans users:', missingUserCols);
      } else {
        console.log('   ✅ Colonnes users OK');
      }
    } catch (e) {
      console.log('   ❌ Erreur vérification colonnes users:', e.message);
    }
    
    // Vérifier colonnes quizzes
    try {
      const [quizColumns] = await pool.query('DESCRIBE quizzes');
      const quizColNames = quizColumns.map(col => col.Field);
      const requiredQuizCols = ['id', 'title', 'description', 'difficulty', 'category', 'is_published', 'rating'];
      const missingQuizCols = requiredQuizCols.filter(col => !quizColNames.includes(col));
      
      if (missingQuizCols.length > 0) {
        console.log('   ⚠️  Colonnes manquantes dans quizzes:', missingQuizCols);
      } else {
        console.log('   ✅ Colonnes quizzes OK');
      }
    } catch (e) {
      console.log('   ❌ Erreur vérification colonnes quizzes:', e.message);
    }
    
    // 5. Créer des données de test si nécessaire
    console.log('');
    console.log('5. Création de données de test...');
    
    const [userCount] = await pool.query('SELECT COUNT(*) as count FROM users WHERE is_active = 1');
    if (userCount[0].count === 0) {
      console.log('   🔧 Création d\\'utilisateurs de test...');
      const bcrypt = require('bcrypt');
      const hashedPassword = await bcrypt.hash('test123', 12);
      
      await pool.query(
        'INSERT INTO users (name, email, password_hash, role, xp, level, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
        ['Utilisateur Test', 'test@myquiz.com', hashedPassword, 'user', 150, 3, 1]
      );
      console.log('   ✅ Utilisateur de test créé');
    }
    
    const [quizCount] = await pool.query('SELECT COUNT(*) as count FROM quizzes');
    if (quizCount[0].count === 0) {
      console.log('   🔧 Création de quizzes de test...');
      
      const testQuizzes = [
        ['Quiz JavaScript Débutant', 'Apprenez les bases de JavaScript', 'beginner', 'javascript', 1],
        ['Quiz Python Avancé', 'Maîtrisez Python', 'expert', 'python', 1]
      ];
      
      for (const [title, description, difficulty, category, is_published] of testQuizzes) {
        await pool.query(
          'INSERT INTO quizzes (title, description, difficulty, category, is_published, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
          [title, description, difficulty, category, is_published]
        );
      }
      console.log('   ✅ Quizzes de test créés');
    }
    
    const [resultCount] = await pool.query('SELECT COUNT(*) as count FROM results');
    if (resultCount[0].count === 0) {
      console.log('   🔧 Création de résultats de test...');
      
      const [userId] = await pool.query('SELECT id FROM users WHERE email = ?', ['test@myquiz.com']);
      const [quizIds] = await pool.query('SELECT id FROM quizzes LIMIT 2');
      
      if (userId.length > 0 && quizIds.length > 0) {
        for (let i = 0; i < quizIds.length; i++) {
          await pool.query(
            'INSERT INTO results (user_id, quiz_id, score, total, created_at) VALUES (?, ?, ?, ?, NOW())',
            [userId[0].id, quizIds[i].id, 8 + i, 10]
          );
        }
        console.log('   ✅ Résultats de test créés');
      }
    }
    
    const [badgeCount] = await pool.query('SELECT COUNT(*) as count FROM badges');
    if (badgeCount[0].count === 0) {
      console.log('   🔧 Création de badges de test...');
      
      const testBadges = [
        ['Premier Quiz', 'Complétez votre premier quiz', '🎯', '#4CAF50'],
        ['Niveau 5', 'Atteignez le niveau 5', '⭐', '#FF9800']
      ];
      
      for (const [name, description, icon, color] of testBadges) {
        await pool.query(
          'INSERT INTO badges (name, description, icon, color, created_at) VALUES (?, ?, ?, ?, NOW())',
          [name, description, icon, color]
        );
      }
      console.log('   ✅ Badges de test créés');
    }
    
    console.log('');
    console.log('🎉 DIAGNOSTIC TERMINÉ !');
    console.log('');
    console.log('📋 RÉSUMÉ:');
    console.log(\`   - Utilisateurs: \${await pool.query('SELECT COUNT(*) as count FROM users WHERE is_active = 1').then(([rows]) => rows[0].count)}\`);
    console.log(\`   - Quizzes: \${await pool.query('SELECT COUNT(*) as count FROM quizzes').then(([rows]) => rows[0].count)}\`);
    console.log(\`   - Résultats: \${await pool.query('SELECT COUNT(*) as count FROM results').then(([rows]) => rows[0].count)}\`);
    console.log(\`   - Badges: \${await pool.query('SELECT COUNT(*) as count FROM badges').then(([rows]) => rows[0].count)}\`);
    console.log('');
    console.log('✅ Les données sont prêtes pour l\\'interface admin !');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    console.error('Stack:', error.stack);
    process.exit(1);
  }
}

debugAdmin500();
"

echo.
echo 🎉 DIAGNOSTIC TERMINÉ !
echo.
echo 📋 MAINTENANT :
echo    1. Redémarrez le serveur: npm start
echo    2. Testez l'interface admin
echo    3. Vérifiez les logs du serveur
echo.
pause
