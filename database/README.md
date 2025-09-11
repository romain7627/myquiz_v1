# 🗄️ Base de Données MyQuiz

## 📋 Vue d'Ensemble

Ce dossier contient tous les fichiers SQL pour la gestion de la base de données MyQuiz.

## 📁 Structure des Fichiers

### **🏗️ SCHÉMA ET MIGRATIONS**

#### **schema.sql** - Schéma de base
- **Description** : Schéma initial de la base de données
- **Tables** : users, quizzes, questions, options, results
- **Usage** : Création initiale de la base
- **Exécution** : `mysql -u root -p myquiz < schema.sql`

#### **friends-migration-simple.sql** - Migration système d'amis
- **Description** : Ajout du système social avec amis
- **Nouvelles tables** : friends
- **Nouvelles colonnes** : avatar_url, xp, level, difficulty, category
- **Usage** : Évolution de la base existante
- **Exécution** : `mysql -u root -p myquiz < friends-migration-simple.sql`

#### **add-friends-table.sql** - Table amis avancée
- **Description** : Table friends avec fonctionnalités avancées
- **Fonctionnalités** : Statuts, timestamps, contraintes
- **Usage** : Migration alternative ou complémentaire

### **🔧 CONFIGURATION ET ADMINISTRATION**

#### **create-admin-account.sql** - Compte administrateur
- **Description** : Création du compte admin par défaut
- **Données** : admin@myquiz.com / admin123
- **Usage** : Configuration initiale de l'admin
- **Sécurité** : Mot de passe hashé avec bcrypt

#### **verify-database.sql** - Vérification de la base
- **Description** : Scripts de vérification de l'intégrité
- **Fonctionnalités** : Contrôles, comptages, validations
- **Usage** : Diagnostic et maintenance

### **🎯 FONCTIONNALITÉS AVANCÉES**

#### **create-badges.sql** - Système de badges
- **Description** : Création des badges et achievements
- **Fonctionnalités** : Système de récompenses
- **Usage** : Gamification avancée

#### **enhance-results.sql** - Amélioration des résultats
- **Description** : Ajout de colonnes aux résultats
- **Fonctionnalités** : Statistiques détaillées
- **Usage** : Analytics et reporting

## 🚀 Guide d'Utilisation

### **1. Installation Initiale**
```bash
# Créer la base de données
mysql -u root -p -e "CREATE DATABASE myquiz CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Importer le schéma de base
mysql -u root -p myquiz < database/schema.sql

# Créer le compte admin
mysql -u root -p myquiz < database/create-admin-account.sql
```

### **2. Migrations**
```bash
# Ajouter le système d'amis
mysql -u root -p myquiz < database/friends-migration-simple.sql

# Vérifier l'état de la base
mysql -u root -p myquiz < database/verify-database.sql
```

### **3. Fonctionnalités Avancées**
```bash
# Ajouter les badges
mysql -u root -p myquiz < database/create-badges.sql

# Améliorer les résultats
mysql -u root -p myquiz < database/enhance-results.sql
```

## 📊 Structure de la Base de Données

### **Tables Principales**
- **users** : Utilisateurs et authentification
- **quizzes** : Quiz et métadonnées
- **questions** : Questions des quiz
- **options** : Réponses possibles
- **results** : Résultats des utilisateurs
- **friends** : Système d'amis
- **badges** : Système de récompenses

### **Relations**
- **users** ↔ **results** : Un utilisateur a plusieurs résultats
- **quizzes** ↔ **questions** : Un quiz a plusieurs questions
- **questions** ↔ **options** : Une question a plusieurs options
- **users** ↔ **friends** : Relations d'amitié bidirectionnelles

## 🔒 Sécurité

### **Bonnes Pratiques**
- **Contraintes** : Foreign keys pour l'intégrité
- **Index** : Optimisation des performances
- **Validation** : Types de données appropriés
- **Sécurité** : Mots de passe hashés

### **Sauvegarde**
```bash
# Sauvegarde complète
mysqldump -u root -p myquiz > backup_myquiz_$(date +%Y%m%d).sql

# Restauration
mysql -u root -p myquiz < backup_myquiz_20240910.sql
```

## 🎯 Pour l'Oral

### **Points à Mentionner**
1. **Architecture** : Base de données relationnelle bien structurée
2. **Évolutivité** : Système de migrations pour les mises à jour
3. **Sécurité** : Contraintes et intégrité des données
4. **Performance** : Index pour optimiser les requêtes
5. **Maintenance** : Scripts de vérification et diagnostic

### **Démonstration**
- Montrer la structure des tables
- Expliquer les relations entre les entités
- Démontrer les migrations
- Expliquer les choix de conception

---

**Date de création** : $(date)
**Dernière mise à jour** : $(date)
**Version** : 1.0.0
**Auteur** : Romain Trani
