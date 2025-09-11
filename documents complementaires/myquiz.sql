-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : dim. 07 sep. 2025 à 23:36
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `myquiz`
--

-- --------------------------------------------------------

--
-- Structure de la table `badges`
--

CREATE TABLE `badges` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `icon` varchar(50) NOT NULL,
  `color` varchar(20) NOT NULL,
  `criteria_type` enum('quiz_completed','score_achieved','streak','category_master','difficulty_master','total_questions','perfect_score','speed_demon','explorer','social') NOT NULL,
  `criteria_value` int(11) NOT NULL,
  `criteria_extra` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`criteria_extra`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `badges`
--

INSERT INTO `badges` (`id`, `name`, `description`, `icon`, `color`, `criteria_type`, `criteria_value`, `criteria_extra`, `created_at`) VALUES
(1, 'Premier Pas', 'Complétez votre premier quiz', '🎯', 'blue', 'quiz_completed', 1, NULL, '2025-09-02 21:42:25'),
(2, 'Quiz Master', 'Complétez 10 quiz', '🏆', 'gold', 'quiz_completed', 10, NULL, '2025-09-02 21:42:25'),
(3, 'Quiz Legend', 'Complétez 50 quiz', '👑', 'purple', 'quiz_completed', 50, NULL, '2025-09-02 21:42:25'),
(4, 'Quiz God', 'Complétez 100 quiz', '⚡', 'rainbow', 'quiz_completed', 100, NULL, '2025-09-02 21:42:25'),
(5, 'Parfait', 'Obtenez un score parfait (100%)', '💯', 'green', 'perfect_score', 1, NULL, '2025-09-02 21:42:25'),
(6, 'Excellent', 'Obtenez 90% ou plus dans un quiz', '⭐', 'yellow', 'score_achieved', 90, NULL, '2025-09-02 21:42:25'),
(7, 'Très Bien', 'Obtenez 80% ou plus dans un quiz', '👍', 'orange', 'score_achieved', 80, NULL, '2025-09-02 21:42:25'),
(8, 'Série de 3', 'Complétez 3 quiz consécutifs', '🔥', 'red', 'streak', 3, NULL, '2025-09-02 21:42:25'),
(9, 'Série de 5', 'Complétez 5 quiz consécutifs', '🚀', 'red', 'streak', 5, NULL, '2025-09-02 21:42:25'),
(10, 'Série de 10', 'Complétez 10 quiz consécutifs', '💥', 'red', 'streak', 10, NULL, '2025-09-02 21:42:25'),
(11, 'Maître JavaScript', 'Complétez 5 quiz JavaScript', '🟨', 'yellow', 'category_master', 5, '{\"category\": \"JavaScript\"}', '2025-09-02 21:42:25'),
(12, 'Maître Python', 'Complétez 5 quiz Python', '🐍', 'green', 'category_master', 5, '{\"category\": \"Python\"}', '2025-09-02 21:42:25'),
(13, 'Maître React', 'Complétez 5 quiz React', '⚛️', 'blue', 'category_master', 5, '{\"category\": \"React\"}', '2025-09-02 21:42:25'),
(14, 'Maître CSS', 'Complétez 5 quiz CSS', '🎨', 'pink', 'category_master', 5, '{\"category\": \"CSS\"}', '2025-09-02 21:42:25'),
(15, 'Débutant Confirmé', 'Complétez 10 quiz niveau Débutant', '🌱', 'green', 'difficulty_master', 10, '{\"difficulty\": \"beginner\"}', '2025-09-02 21:42:25'),
(16, 'Intermédiaire', 'Complétez 10 quiz niveau Intermédiaire', '🌿', 'orange', 'difficulty_master', 10, '{\"difficulty\": \"intermediate\"}', '2025-09-02 21:42:25'),
(17, 'Expert', 'Complétez 10 quiz niveau Expert', '🌳', 'red', 'difficulty_master', 10, '{\"difficulty\": \"expert\"}', '2025-09-02 21:42:25'),
(18, 'Questionneur', 'Répondez à 100 questions', '❓', 'blue', 'total_questions', 100, NULL, '2025-09-02 21:42:25'),
(19, 'Question Master', 'Répondez à 500 questions', '❓', 'purple', 'total_questions', 500, NULL, '2025-09-02 21:42:25'),
(20, 'Question God', 'Répondez à 1000 questions', '❓', 'gold', 'total_questions', 1000, NULL, '2025-09-02 21:42:25'),
(21, 'Rapide', 'Complétez un quiz en moins de 2 minutes', '⚡', 'yellow', 'speed_demon', 120, NULL, '2025-09-02 21:42:25'),
(22, 'Éclair', 'Complétez un quiz en moins de 1 minute', '💨', 'blue', 'speed_demon', 60, NULL, '2025-09-02 21:42:25'),
(23, 'Explorateur', 'Testez toutes les catégories', '🗺️', 'green', 'explorer', 1, '{\"all_categories\": true}', '2025-09-02 21:42:25'),
(24, 'Découvreur', 'Testez tous les niveaux de difficulté', '🔍', 'purple', 'explorer', 1, '{\"all_difficulties\": true}', '2025-09-02 21:42:25'),
(25, 'Ami', 'Ajoutez votre premier ami', '👥', 'blue', 'social', 1, '{\"action\": \"add_friend\"}', '2025-09-02 21:42:25'),
(26, 'Populaire', 'Ajoutez 10 amis', '🌟', 'gold', 'social', 10, '{\"action\": \"add_friend\"}', '2025-09-02 21:42:25');

-- --------------------------------------------------------

--
-- Structure de la table `friends`
--

CREATE TABLE `friends` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `friend_id` int(11) NOT NULL,
  `status` enum('pending','accepted','blocked') NOT NULL DEFAULT 'pending',
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `friends`
--

INSERT INTO `friends` (`id`, `user_id`, `friend_id`, `status`, `created_at`) VALUES
(1, 2, 1, 'accepted', '2025-09-02 22:06:00'),
(2, 3, 2, 'pending', '2025-09-02 22:06:51'),
(3, 2, 3, 'pending', '2025-09-03 02:45:14');

-- --------------------------------------------------------

--
-- Structure de la table `messages`
--

CREATE TABLE `messages` (
  `id` int(11) NOT NULL,
  `room_id` varchar(100) NOT NULL,
  `user_id` int(11) NOT NULL,
  `text` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `options`
--

CREATE TABLE `options` (
  `id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `text` varchar(255) NOT NULL,
  `is_correct` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `options`
--

INSERT INTO `options` (`id`, `question_id`, `text`, `is_correct`) VALUES
(1, 1, 'Paris', 1),
(2, 1, 'Lyon', 0),
(3, 1, 'Marseille', 0),
(4, 2, '3', 0),
(5, 2, '4', 1),
(6, 2, '5', 0),
(7, 3, 'Réponse A', 1),
(8, 3, 'Réponse B', 0),
(9, 3, 'Réponse C', 0),
(10, 4, 'Réponse A', 1),
(11, 4, 'Réponse B', 0),
(12, 4, 'Réponse C', 0),
(13, 5, 'Réponse A', 1),
(14, 5, 'Réponse B', 0),
(15, 5, 'Réponse C', 0),
(16, 6, 'Réponse A', 1),
(17, 6, 'Réponse B', 0),
(18, 6, 'Réponse C', 0),
(19, 7, 'Réponse A', 1),
(20, 7, 'Réponse B', 0),
(21, 7, 'Réponse C', 0),
(22, 8, 'Réponse A', 1),
(23, 8, 'Réponse B', 0),
(24, 8, 'Réponse C', 0),
(25, 9, 'Réponse A', 0),
(26, 9, 'Réponse B', 1),
(27, 9, 'Réponse C', 0),
(28, 10, 'Réponse A', 1),
(29, 10, 'Réponse B', 0),
(30, 10, 'Réponse C', 0),
(31, 11, 'Réponse A', 0),
(32, 11, 'Réponse B', 1),
(33, 11, 'Réponse C', 0),
(34, 12, 'Réponse A', 0),
(35, 12, 'Réponse B', 0),
(36, 12, 'Réponse C', 1),
(37, 13, 'Réponse A', 1),
(38, 13, 'Réponse B', 0),
(39, 13, 'Réponse C', 0),
(40, 14, 'Réponse A', 0),
(41, 14, 'Réponse B', 1),
(42, 14, 'Réponse C', 0),
(43, 15, 'Réponse A', 0),
(44, 15, 'Réponse B', 0),
(45, 15, 'Réponse C', 1),
(46, 16, 'Réponse A', 1),
(47, 16, 'Réponse B', 0),
(48, 16, 'Réponse C', 0),
(49, 17, 'Réponse A', 0),
(50, 17, 'Réponse B', 1),
(51, 17, 'Réponse C', 0),
(52, 18, 'Réponse A', 0),
(53, 18, 'Réponse B', 0),
(54, 18, 'Réponse C', 1),
(55, 19, 'Réponse A', 1),
(56, 19, 'Réponse B', 0),
(57, 19, 'Réponse C', 0),
(58, 20, 'Réponse A', 0),
(59, 20, 'Réponse B', 1),
(60, 20, 'Réponse C', 0);

-- --------------------------------------------------------

--
-- Structure de la table `questions`
--

CREATE TABLE `questions` (
  `id` int(11) NOT NULL,
  `quiz_id` int(11) NOT NULL,
  `text` varchar(500) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `questions`
--

INSERT INTO `questions` (`id`, `quiz_id`, `text`) VALUES
(1, 1, 'Capitale de la France ?'),
(2, 1, '2 + 2 = ?'),
(3, 2, 'Question 1 ?'),
(4, 3, 'Question 1 ?'),
(5, 4, 'Question 1 ?'),
(6, 5, 'Question 1 ?'),
(7, 6, 'Question 1 ?'),
(8, 2, 'Question 1 ?'),
(9, 2, 'Question 2 ?'),
(10, 3, 'Question 1 ?'),
(11, 3, 'Question 2 ?'),
(12, 3, 'Question 3 (avancée) ?'),
(13, 4, 'Question 1 ?'),
(14, 4, 'Question 2 ?'),
(15, 4, 'Question 3 (avancée) ?'),
(16, 5, 'Question 1 ?'),
(17, 5, 'Question 2 ?'),
(18, 5, 'Question 3 (avancée) ?'),
(19, 6, 'Question 1 ?'),
(20, 6, 'Question 2 ?');

-- --------------------------------------------------------

--
-- Structure de la table `question_explanations`
--

CREATE TABLE `question_explanations` (
  `id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `explanation` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `question_explanations`
--

INSERT INTO `question_explanations` (`id`, `question_id`, `explanation`, `created_at`) VALUES
(1, 1, 'La méthode `map()` crée un nouveau tableau avec les résultats de l\'appel d\'une fonction fournie sur chaque élément du tableau appelant. Elle ne modifie pas le tableau original.', '2025-09-02 21:42:26'),
(2, 2, 'Les variables déclarées avec `let` ont une portée de bloc, ce qui signifie qu\'elles ne sont accessibles que dans le bloc où elles sont déclarées.', '2025-09-02 21:42:26'),
(3, 3, 'Les fonctions fléchées n\'ont pas leur propre `this`. Le `this` dans une fonction fléchée fait référence au `this` du contexte lexical parent.', '2025-09-02 21:42:26'),
(4, 4, '`const` permet de déclarer des constantes qui ne peuvent pas être réassignées après leur déclaration initiale.', '2025-09-02 21:42:26'),
(5, 5, '`JSON.stringify()` convertit une valeur JavaScript en chaîne JSON, tandis que `JSON.parse()` fait l\'inverse.', '2025-09-02 21:42:26'),
(6, 6, 'Les promesses permettent de gérer les opérations asynchrones de manière plus élégante que les callbacks, évitant le \"callback hell\".', '2025-09-02 21:42:26'),
(7, 7, '`localStorage` stocke les données de manière persistante dans le navigateur, même après la fermeture de l\'onglet.', '2025-09-02 21:42:26'),
(8, 8, 'Les modules ES6 permettent d\'importer et d\'exporter des fonctions, classes et variables entre différents fichiers JavaScript.', '2025-09-02 21:42:26'),
(9, 9, 'Les destructurations permettent d\'extraire des valeurs d\'objets ou de tableaux et de les assigner à des variables distinctes.', '2025-09-02 21:42:26'),
(10, 10, 'Les template literals (backticks) permettent d\'interpoler des expressions et de créer des chaînes multi-lignes facilement.', '2025-09-02 21:42:26');

-- --------------------------------------------------------

--
-- Structure de la table `quizzes`
--

CREATE TABLE `quizzes` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `is_published` tinyint(1) NOT NULL DEFAULT 1,
  `created_by` int(11) DEFAULT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `difficulty` enum('debutant','intermediaire','expert') NOT NULL DEFAULT 'debutant',
  `category` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `quizzes`
--

INSERT INTO `quizzes` (`id`, `title`, `description`, `is_published`, `created_by`, `created_at`, `difficulty`, `category`) VALUES
(1, 'Culture G – Basique', 'Quiz d\'exemple', 1, NULL, '2025-08-26 18:04:15', 'debutant', NULL),
(2, 'JavaScript – Bases', 'Variables, types, conditions', 1, NULL, '2025-09-02 14:59:04', 'debutant', 'JavaScript'),
(3, 'TypeScript – Types', 'Types, interfaces, generics', 1, NULL, '2025-09-02 14:59:04', 'intermediaire', 'TypeScript'),
(4, 'React – Hooks', 'useState, useEffect, memo', 1, NULL, '2025-09-02 14:59:04', 'intermediaire', 'React'),
(5, 'Node.js – API', 'Express, middlewares, JWT', 1, NULL, '2025-09-02 14:59:04', 'expert', 'Node'),
(6, 'SQL – Requêtes', 'SELECT, JOIN, GROUP BY', 1, NULL, '2025-09-02 14:59:04', 'debutant', 'SQL');

-- --------------------------------------------------------

--
-- Structure de la table `results`
--

CREATE TABLE `results` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `quiz_id` int(11) NOT NULL,
  `score` int(11) NOT NULL,
  `total` int(11) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `time_taken` int(11) DEFAULT 0,
  `started_at` timestamp NULL DEFAULT NULL,
  `completed_at` timestamp NULL DEFAULT NULL,
  `total_questions` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `results`
--

INSERT INTO `results` (`id`, `user_id`, `quiz_id`, `score`, `total`, `created_at`, `time_taken`, `started_at`, `completed_at`, `total_questions`) VALUES
(1, 2, 2, 2, 3, '2025-09-02 23:30:20', 0, NULL, NULL, 3),
(2, 2, 5, 2, 4, '2025-09-03 02:41:42', 0, NULL, NULL, 0),
(3, 2, 6, 1, 3, '2025-09-03 18:55:56', 0, NULL, NULL, 0),
(4, 2, 6, 1, 3, '2025-09-03 19:08:08', 0, NULL, NULL, 0),
(5, 2, 6, 2, 3, '2025-09-07 14:59:42', 0, NULL, NULL, 0),
(6, 2, 6, 2, 3, '2025-09-07 20:24:01', 0, NULL, NULL, 0);

-- --------------------------------------------------------

--
-- Structure de la table `result_questions`
--

CREATE TABLE `result_questions` (
  `id` int(11) NOT NULL,
  `result_id` int(11) NOT NULL,
  `question_id` int(11) NOT NULL,
  `user_answer` text DEFAULT NULL,
  `correct_answer` text DEFAULT NULL,
  `is_correct` tinyint(1) DEFAULT 0,
  `time_spent` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) DEFAULT NULL,
  `name` varchar(100) DEFAULT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `avatar_url` varchar(512) DEFAULT NULL,
  `xp` int(11) NOT NULL DEFAULT 0,
  `level` int(11) NOT NULL DEFAULT 1,
  `social_id` varchar(100) DEFAULT NULL,
  `provider` enum('local','google','facebook') NOT NULL DEFAULT 'local',
  `is_active` tinyint(1) DEFAULT 1,
  `last_login` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `email`, `password_hash`, `name`, `role`, `created_at`, `avatar_url`, `xp`, `level`, `social_id`, `provider`, `is_active`, `last_login`, `updated_at`) VALUES
(2, 'rt27@gmail.com', '$2b$10$HR4rZlq6CqNxcfWh87Q0O.zADWHAQ6G78CDMIlDrJ3SoIlDOw5JxC', 'trani', 'user', '2025-09-02 14:32:00', '/uploads/avatars/avatar-1757249732893-833294705.jpg', 42, 1, NULL, 'local', 1, NULL, '2025-09-07 20:24:01'),
(3, 'test@gmail.com', '$2b$10$HJD6dkqxGjvawrBQrRKOO.IDG6Rh/JiVdN7CR7fx/ejKhCS/CPEF.', 'test', 'admin', '2025-09-02 22:06:34', '/uploads/avatars/avatar-1756848017838-704692349.jpg', 0, 1, NULL, 'local', 1, NULL, '2025-09-04 16:44:40'),
(7, 'admin@myquiz.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J7Qz8QK2u', 'Administrateur MyQuiz', 'admin', '2025-09-04 13:59:17', NULL, 5000, 50, NULL, 'local', 1, NULL, '2025-09-04 13:59:17');

-- --------------------------------------------------------

--
-- Structure de la table `user_badges`
--

CREATE TABLE `user_badges` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `badge_id` int(11) NOT NULL,
  `earned_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `progress` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `badges`
--
ALTER TABLE `badges`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `friends`
--
ALTER TABLE `friends`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_friendship` (`user_id`,`friend_id`);

--
-- Index pour la table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `options`
--
ALTER TABLE `options`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_options_question` (`question_id`);

--
-- Index pour la table `questions`
--
ALTER TABLE `questions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_questions_quiz` (`quiz_id`);

--
-- Index pour la table `question_explanations`
--
ALTER TABLE `question_explanations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `question_id` (`question_id`);

--
-- Index pour la table `quizzes`
--
ALTER TABLE `quizzes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_quizzes_created_by` (`created_by`);

--
-- Index pour la table `results`
--
ALTER TABLE `results`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_results_user` (`user_id`),
  ADD KEY `idx_results_quiz` (`quiz_id`);

--
-- Index pour la table `result_questions`
--
ALTER TABLE `result_questions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `result_id` (`result_id`),
  ADD KEY `question_id` (`question_id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Index pour la table `user_badges`
--
ALTER TABLE `user_badges`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_badge` (`user_id`,`badge_id`),
  ADD KEY `badge_id` (`badge_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `badges`
--
ALTER TABLE `badges`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT pour la table `friends`
--
ALTER TABLE `friends`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `messages`
--
ALTER TABLE `messages`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `options`
--
ALTER TABLE `options`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=61;

--
-- AUTO_INCREMENT pour la table `questions`
--
ALTER TABLE `questions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT pour la table `question_explanations`
--
ALTER TABLE `question_explanations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT pour la table `quizzes`
--
ALTER TABLE `quizzes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `results`
--
ALTER TABLE `results`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT pour la table `result_questions`
--
ALTER TABLE `result_questions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `user_badges`
--
ALTER TABLE `user_badges`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `options`
--
ALTER TABLE `options`
  ADD CONSTRAINT `fk_options_question` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `questions`
--
ALTER TABLE `questions`
  ADD CONSTRAINT `fk_questions_quiz` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `question_explanations`
--
ALTER TABLE `question_explanations`
  ADD CONSTRAINT `question_explanations_ibfk_1` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `quizzes`
--
ALTER TABLE `quizzes`
  ADD CONSTRAINT `fk_quizzes_created_by` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Contraintes pour la table `results`
--
ALTER TABLE `results`
  ADD CONSTRAINT `fk_results_quiz` FOREIGN KEY (`quiz_id`) REFERENCES `quizzes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_results_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `result_questions`
--
ALTER TABLE `result_questions`
  ADD CONSTRAINT `result_questions_ibfk_1` FOREIGN KEY (`result_id`) REFERENCES `results` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `result_questions_ibfk_2` FOREIGN KEY (`question_id`) REFERENCES `questions` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `user_badges`
--
ALTER TABLE `user_badges`
  ADD CONSTRAINT `user_badges_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `user_badges_ibfk_2` FOREIGN KEY (`badge_id`) REFERENCES `badges` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
