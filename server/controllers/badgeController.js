const { pool } = require('../config/db_mysql');

// Obtenir tous les badges disponibles
async function getAllBadges(req, res) {
  try {
    const [badges] = await pool.query(`
      SELECT b.*, 
             ub.earned_at,
             ub.progress,
             CASE WHEN ub.user_id IS NOT NULL THEN 1 ELSE 0 END as is_earned
      FROM badges b
      LEFT JOIN user_badges ub ON b.id = ub.badge_id AND ub.user_id = ?
      ORDER BY b.id
    `, [req.user.id]);

    res.json({ badges });
  } catch (error) {
    console.error('Error fetching badges:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
}

// Obtenir les badges d'un utilisateur
async function getUserBadges(req, res) {
  try {
    const [badges] = await pool.query(`
      SELECT b.*, ub.earned_at, ub.progress
      FROM badges b
      INNER JOIN user_badges ub ON b.id = ub.badge_id
      WHERE ub.user_id = ?
      ORDER BY ub.earned_at DESC
    `, [req.user.id]);

    res.json({ badges });
  } catch (error) {
    console.error('Error fetching user badges:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
}

// Vérifier et attribuer les badges après un quiz
async function checkAndAwardBadges(userId, quizData, resultData) {
  try {
    const newBadges = [];

    // Récupérer les statistiques de l'utilisateur
    const [userStats] = await pool.query(`
      SELECT 
        COUNT(DISTINCT r.id) as total_quizzes,
        COUNT(rq.id) as total_questions,
        AVG((r.score / r.total_questions) * 100) as average_score,
        MAX(r.score) as best_score,
        MAX(r.total_questions) as max_questions
      FROM results r
      LEFT JOIN result_questions rq ON r.id = rq.result_id
      WHERE r.user_id = ?
    `, [userId]);

    const stats = userStats[0] || {};

    // Récupérer les badges déjà gagnés
    const [earnedBadges] = await pool.query(`
      SELECT badge_id FROM user_badges WHERE user_id = ?
    `, [userId]);

    const earnedBadgeIds = new Set(earnedBadges.map(b => b.badge_id));

    // Récupérer tous les badges
    const [allBadges] = await pool.query('SELECT * FROM badges');

    for (const badge of allBadges) {
      if (earnedBadgeIds.has(badge.id)) continue;

      let shouldAward = false;
      let progress = 0;

      switch (badge.criteria_type) {
        case 'quiz_completed':
          progress = stats.total_quizzes || 0;
          shouldAward = progress >= badge.criteria_value;
          break;

        case 'score_achieved':
          const currentScore = (resultData.score / resultData.total) * 100;
          shouldAward = currentScore >= badge.criteria_value;
          progress = Math.min(100, currentScore);
          break;

        case 'perfect_score':
          const isPerfect = resultData.score === resultData.total;
          shouldAward = isPerfect;
          progress = isPerfect ? 100 : 0;
          break;

        case 'total_questions':
          progress = stats.total_questions || 0;
          shouldAward = progress >= badge.criteria_value;
          break;

        case 'category_master':
          if (badge.criteria_extra) {
            const extra = JSON.parse(badge.criteria_extra);
            const [categoryCount] = await pool.query(`
              SELECT COUNT(DISTINCT r.id) as count
              FROM results r
              INNER JOIN quizzes q ON r.quiz_id = q.id
              WHERE r.user_id = ? AND q.category = ?
            `, [userId, extra.category]);
            progress = categoryCount[0]?.count || 0;
            shouldAward = progress >= badge.criteria_value;
          }
          break;

        case 'difficulty_master':
          if (badge.criteria_extra) {
            const extra = JSON.parse(badge.criteria_extra);
            const [difficultyCount] = await pool.query(`
              SELECT COUNT(DISTINCT r.id) as count
              FROM results r
              INNER JOIN quizzes q ON r.quiz_id = q.id
              WHERE r.user_id = ? AND q.difficulty = ?
            `, [userId, extra.difficulty]);
            progress = difficultyCount[0]?.count || 0;
            shouldAward = progress >= badge.criteria_value;
          }
          break;

        case 'speed_demon':
          // Calculer le temps de completion (en secondes)
          const timeTaken = resultData.time_taken || 0;
          shouldAward = timeTaken <= badge.criteria_value;
          progress = Math.max(0, 100 - (timeTaken / badge.criteria_value) * 100);
          break;

        case 'explorer':
          if (badge.criteria_extra) {
            const extra = JSON.parse(badge.criteria_extra);
            if (extra.all_categories) {
              const [categories] = await pool.query(`
                SELECT COUNT(DISTINCT q.category) as count
                FROM results r
                INNER JOIN quizzes q ON r.quiz_id = q.id
                WHERE r.user_id = ?
              `, [userId]);
              const [totalCategories] = await pool.query(`
                SELECT COUNT(DISTINCT category) as count FROM quizzes
              `);
              progress = (categories[0]?.count || 0) / (totalCategories[0]?.count || 1) * 100;
              shouldAward = progress >= 100;
            }
          }
          break;
      }

      if (shouldAward) {
        // Attribuer le badge
        await pool.query(`
          INSERT INTO user_badges (user_id, badge_id, progress)
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE progress = VALUES(progress)
        `, [userId, badge.id, progress]);

        newBadges.push(badge);
      } else if (progress > 0) {
        // Mettre à jour le progrès
        await pool.query(`
          INSERT INTO user_badges (user_id, badge_id, progress)
          VALUES (?, ?, ?)
          ON DUPLICATE KEY UPDATE progress = VALUES(progress)
        `, [userId, badge.id, progress]);
      }
    }

    return newBadges;
  } catch (error) {
    console.error('Error checking badges:', error);
    return [];
  }
}

// Obtenir le progrès des badges
async function getBadgeProgress(req, res) {
  try {
    const [progress] = await pool.query(`
      SELECT b.*, 
             COALESCE(ub.progress, 0) as progress,
             CASE WHEN ub.user_id IS NOT NULL THEN 1 ELSE 0 END as is_earned
      FROM badges b
      LEFT JOIN user_badges ub ON b.id = ub.badge_id AND ub.user_id = ?
      ORDER BY b.id
    `, [req.user.id]);

    res.json({ progress });
  } catch (error) {
    console.error('Error fetching badge progress:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
}

module.exports = {
  getAllBadges,
  getUserBadges,
  checkAndAwardBadges,
  getBadgeProgress
};
