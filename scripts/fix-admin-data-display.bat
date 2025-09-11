@echo off
echo 🔧 CORRECTION DE L'AFFICHAGE DES DONNÉES ADMIN
echo.

cd server
node -e "
const { pool } = require('./config/db_mysql');

async function fixAdminData() {
  try {
    console.log('=== DIAGNOSTIC DES DONNÉES ADMIN ===');
    console.log('');
    
    // 1. Vérifier les utilisateurs
    console.log('1. Vérification des utilisateurs...');
    const [users] = await pool.query('SELECT id, name, email, role, xp, level, is_active FROM users');
    console.log(\`   📊 Total utilisateurs: \${users.length}\`);
    users.forEach(user => {
      console.log(\`   - \${user.name} (\${user.email}) - Rôle: \${user.role} - Actif: \${user.is_active}\`);
    });
    console.log('');
    
    // 2. Vérifier les quizzes
    console.log('2. Vérification des quizzes...');
    const [quizzes] = await pool.query('SELECT id, title, description, difficulty, category, is_published FROM quizzes');
    console.log(\`   📊 Total quizzes: \${quizzes.length}\`);
    quizzes.forEach(quiz => {
      console.log(\`   - \${quiz.title} - Difficulté: \${quiz.difficulty} - Publié: \${quiz.is_published}\`);
    });
    console.log('');
    
    // 3. Vérifier les résultats
    console.log('3. Vérification des résultats...');
    const [results] = await pool.query('SELECT id, user_id, quiz_id, score, total, created_at FROM results');
    console.log(\`   📊 Total résultats: \${results.length}\`);
    results.forEach(result => {
      console.log(\`   - User: \${result.user_id} - Quiz: \${result.quiz_id} - Score: \${result.score}/\${result.total}\`);
    });
    console.log('');
    
    // 4. Vérifier les badges
    console.log('4. Vérification des badges...');
    const [badges] = await pool.query('SELECT id, name, description, icon, color FROM badges');
    console.log(\`   📊 Total badges: \${badges.length}\`);
    badges.forEach(badge => {
      console.log(\`   - \${badge.name} - \${badge.description}\`);
    });
    console.log('');
    
    // 5. Test des statistiques
    console.log('5. Test des statistiques...');
    
    // Statistiques utilisateurs
    const [userStats] = await pool.query(\`
      SELECT 
        COUNT(*) as totalUsers,
        COUNT(CASE WHEN role = 'admin' THEN 1 END) as totalAdmins,
        AVG(COALESCE(xp, 0)) as averageXP,
        AVG(COALESCE(level, 1)) as averageLevel
      FROM users 
      WHERE is_active = 1
    \`);
    console.log('   📊 Statistiques utilisateurs:', userStats[0]);
    
    // Statistiques quizzes
    const [quizStats] = await pool.query(\`
      SELECT 
        COUNT(*) as totalQuizzes,
        COUNT(CASE WHEN is_published = 1 THEN 1 END) as publishedQuizzes,
        AVG(COALESCE(rating, 0)) as averageRating
      FROM quizzes
    \`);
    console.log('   📊 Statistiques quizzes:', quizStats[0]);
    
    // Statistiques résultats
    const [resultStats] = await pool.query(\`
      SELECT 
        COUNT(*) as totalResults,
        AVG(COALESCE(score, 0)) as averageScore,
        COUNT(DISTINCT user_id) as uniqueUsers
      FROM results
    \`);
    console.log('   📊 Statistiques résultats:', resultStats[0]);
    
    // Statistiques badges
    const [badgeStats] = await pool.query(\`
      SELECT COUNT(*) as totalBadges FROM badges
    \`);
    console.log('   📊 Statistiques badges:', badgeStats[0]);
    
    console.log('');
    console.log('✅ DIAGNOSTIC TERMINÉ !');
    console.log('');
    
    if (users.length === 0) {
      console.log('⚠️  PROBLÈME: Aucun utilisateur trouvé');
      console.log('🔧 Création d\\'un utilisateur de test...');
      
      const bcrypt = require('bcrypt');
      const hashedPassword = await bcrypt.hash('test123', 12);
      
      await pool.query(
        'INSERT INTO users (name, email, password_hash, role, xp, level, is_active, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())',
        ['Utilisateur Test', 'test@myquiz.com', hashedPassword, 'user', 100, 2, 1]
      );
      console.log('✅ Utilisateur de test créé');
    }
    
    if (quizzes.length === 0) {
      console.log('⚠️  PROBLÈME: Aucun quiz trouvé');
      console.log('🔧 Création d\\'un quiz de test...');
      
      await pool.query(
        'INSERT INTO quizzes (title, description, difficulty, category, is_published, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
        ['Quiz Test JavaScript', 'Un quiz de test pour JavaScript', 'beginner', 'javascript', 1]
      );
      console.log('✅ Quiz de test créé');
    }
    
    if (results.length === 0) {
      console.log('⚠️  PROBLÈME: Aucun résultat trouvé');
      console.log('🔧 Création d\\'un résultat de test...');
      
      const [userId] = await pool.query('SELECT id FROM users WHERE email = ?', ['test@myquiz.com']);
      const [quizId] = await pool.query('SELECT id FROM quizzes WHERE title = ?', ['Quiz Test JavaScript']);
      
      if (userId.length > 0 && quizId.length > 0) {
        await pool.query(
          'INSERT INTO results (user_id, quiz_id, score, total, created_at) VALUES (?, ?, ?, ?, NOW())',
          [userId[0].id, quizId[0].id, 8, 10]
        );
        console.log('✅ Résultat de test créé');
      }
    }
    
    if (badges.length === 0) {
      console.log('⚠️  PROBLÈME: Aucun badge trouvé');
      console.log('🔧 Création de badges de test...');
      
      const testBadges = [
        ['Premier Quiz', 'Complétez votre premier quiz', '🎯', '#4CAF50'],
        ['Niveau 5', 'Atteignez le niveau 5', '⭐', '#FF9800'],
        ['Expert JavaScript', 'Maîtrisez JavaScript', '🚀', '#2196F3']
      ];
      
      for (const [name, description, icon, color] of testBadges) {
        await pool.query(
          'INSERT INTO badges (name, description, icon, color, created_at) VALUES (?, ?, ?, ?, NOW())',
          [name, description, icon, color]
        );
      }
      console.log('✅ Badges de test créés');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    process.exit(1);
  }
}

fixAdminData();
"

echo.
echo 🎉 CORRECTION TERMINÉE !
echo.
echo 📋 MAINTENANT :
echo    1. Redémarrez le serveur
echo    2. Allez sur l'interface admin
echo    3. Les données devraient s'afficher
echo.
pause
