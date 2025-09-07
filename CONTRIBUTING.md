# 🤝 Guide de Contribution - MyQuiz

Merci de votre intérêt à contribuer à MyQuiz ! Ce guide vous aidera à comprendre comment contribuer efficacement au projet.

## 📋 Table des Matières

- [Code de Conduite](#code-de-conduite)
- [Comment Contribuer](#comment-contribuer)
- [Processus de Développement](#processus-de-développement)
- [Standards de Code](#standards-de-code)
- [Tests](#tests)
- [Documentation](#documentation)
- [Questions et Support](#questions-et-support)

## 📜 Code de Conduite

### Nos Engagements

Nous nous engageons à créer un environnement accueillant et inclusif pour tous les contributeurs, indépendamment de :

- L'âge, la taille, le handicap, l'ethnicité
- L'identité et l'expression de genre
- Le niveau d'expérience, la nationalité
- L'apparence personnelle, la race, la religion
- L'identité et l'orientation sexuelles

### Comportements Acceptables

- Utilisation d'un langage accueillant et inclusif
- Respect des différents points de vue et expériences
- Acceptation gracieuse des critiques constructives
- Focus sur ce qui est le mieux pour la communauté
- Empathie envers les autres membres de la communauté

### Comportements Inacceptables

- Utilisation de langage ou d'images sexualisés
- Trolling, commentaires insultants ou désobligeants
- Harcèlement public ou privé
- Publication d'informations privées sans permission
- Autres comportements inappropriés dans un contexte professionnel

## 🚀 Comment Contribuer

### 1. Fork et Clone

```bash
# Fork le repository sur GitHub
# Puis clonez votre fork
git clone https://github.com/votre-username/myquiz.git
cd myquiz
```

### 2. Configuration de l'Environnement

```bash
# Installation des dépendances
cd server
npm install

cd ../client
npm install

# Configuration des variables d'environnement
cp env.example .env
# Modifiez le fichier .env selon vos besoins
```

### 3. Création d'une Branche

```bash
# Créez une branche pour votre fonctionnalité
git checkout -b feature/nom-de-votre-fonctionnalite

# Ou pour un bugfix
git checkout -b fix/description-du-bug
```

### 4. Développement

- Écrivez du code propre et bien documenté
- Suivez les standards de code du projet
- Ajoutez des tests pour vos modifications
- Mettez à jour la documentation si nécessaire

### 5. Tests

```bash
# Tests du backend
cd server
npm test

# Tests du frontend
cd ../client
npm test

# Tests de linting
npm run lint
```

### 6. Commit et Push

```bash
# Ajoutez vos modifications
git add .

# Committez avec un message descriptif
git commit -m "feat: ajouter la fonctionnalité X"
# ou
git commit -m "fix: corriger le bug Y"

# Push vers votre fork
git push origin feature/nom-de-votre-fonctionnalite
```

### 7. Pull Request

- Créez une Pull Request depuis votre fork
- Remplissez le template de PR
- Attendez la review et les commentaires
- Effectuez les modifications demandées

## 🔄 Processus de Développement

### Types de Branches

- **main** : Branche principale, code stable
- **develop** : Branche de développement
- **feature/*** : Nouvelles fonctionnalités
- **fix/*** : Corrections de bugs
- **hotfix/*** : Corrections urgentes
- **docs/*** : Documentation

### Workflow Git

```bash
# 1. Synchroniser avec la branche principale
git checkout main
git pull origin main

# 2. Créer une branche de fonctionnalité
git checkout -b feature/nouvelle-fonctionnalite

# 3. Développer et committer
git add .
git commit -m "feat: description de la fonctionnalité"

# 4. Push et créer une PR
git push origin feature/nouvelle-fonctionnalite
```

### Messages de Commit

Utilisez le format conventionnel :

```
type(scope): description

[body optionnel]

[footer optionnel]
```

**Types :**
- `feat` : Nouvelle fonctionnalité
- `fix` : Correction de bug
- `docs` : Documentation
- `style` : Formatage, point-virgules manquants, etc.
- `refactor` : Refactoring de code
- `test` : Ajout de tests
- `chore` : Maintenance, dépendances, etc.

**Exemples :**
```bash
feat(auth): ajouter l'authentification Google
fix(quiz): corriger le calcul des scores
docs(readme): mettre à jour les instructions d'installation
```

## 📏 Standards de Code

### JavaScript/TypeScript

```javascript
// ✅ Bon
const userName = 'john_doe';
const isAuthenticated = true;

function calculateScore(answers, totalQuestions) {
  const correctAnswers = answers.filter(answer => answer.isCorrect).length;
  return Math.round((correctAnswers / totalQuestions) * 100);
}

// ❌ Mauvais
const username = 'john_doe';
const isAuth = true;

function calcScore(a, t) {
  const c = a.filter(x => x.isCorrect).length;
  return Math.round((c / t) * 100);
}
```

### React Components

```jsx
// ✅ Bon
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const QuizCard = ({ quiz, onStart }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = async () => {
    setIsLoading(true);
    try {
      await onStart(quiz.id);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="quiz-card">
      <h3>{quiz.title}</h3>
      <p>{quiz.description}</p>
      <button 
        onClick={handleStart}
        disabled={isLoading}
        className="btn btn-primary"
      >
        {isLoading ? 'Chargement...' : 'Commencer'}
      </button>
    </div>
  );
};

QuizCard.propTypes = {
  quiz: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  onStart: PropTypes.func.isRequired,
};

export default QuizCard;
```

### CSS

```css
/* ✅ Bon */
.quiz-card {
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
  margin-bottom: 1rem;
}

.quiz-card__title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333333;
  margin-bottom: 0.5rem;
}

.quiz-card__button {
  background: #007bff;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.quiz-card__button:hover {
  background: #0056b3;
}

/* ❌ Mauvais */
.quizcard {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  padding: 1.5rem;
  margin-bottom: 1rem;
}
```

## 🧪 Tests

### Tests Unitaires

```javascript
// tests/components/QuizCard.test.js
import { render, screen, fireEvent } from '@testing-library/react';
import QuizCard from '../QuizCard';

describe('QuizCard', () => {
  const mockQuiz = {
    id: '1',
    title: 'Test Quiz',
    description: 'A test quiz',
  };

  const mockOnStart = jest.fn();

  beforeEach(() => {
    mockOnStart.mockClear();
  });

  it('renders quiz information correctly', () => {
    render(<QuizCard quiz={mockQuiz} onStart={mockOnStart} />);
    
    expect(screen.getByText('Test Quiz')).toBeInTheDocument();
    expect(screen.getByText('A test quiz')).toBeInTheDocument();
  });

  it('calls onStart when button is clicked', () => {
    render(<QuizCard quiz={mockQuiz} onStart={mockOnStart} />);
    
    fireEvent.click(screen.getByText('Commencer'));
    
    expect(mockOnStart).toHaveBeenCalledWith('1');
  });
});
```

### Tests d'Intégration

```javascript
// tests/api/quiz.test.js
const request = require('supertest');
const app = require('../../server/server');

describe('Quiz API', () => {
  it('should get all quizzes', async () => {
    const response = await request(app)
      .get('/api/quizzes')
      .expect(200);

    expect(response.body).toHaveProperty('quizzes');
    expect(Array.isArray(response.body.quizzes)).toBe(true);
  });

  it('should create a new quiz', async () => {
    const newQuiz = {
      title: 'New Quiz',
      description: 'A new quiz',
      difficulty: 'beginner'
    };

    const response = await request(app)
      .post('/api/quizzes')
      .send(newQuiz)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe('New Quiz');
  });
});
```

## 📚 Documentation

### Documentation du Code

```javascript
/**
 * Calcule le score d'un quiz basé sur les réponses
 * @param {Array<Object>} answers - Tableau des réponses de l'utilisateur
 * @param {number} totalQuestions - Nombre total de questions
 * @returns {number} Score en pourcentage (0-100)
 * @example
 * const answers = [
 *   { questionId: 1, isCorrect: true },
 *   { questionId: 2, isCorrect: false }
 * ];
 * const score = calculateScore(answers, 2); // 50
 */
function calculateScore(answers, totalQuestions) {
  const correctAnswers = answers.filter(answer => answer.isCorrect).length;
  return Math.round((correctAnswers / totalQuestions) * 100);
}
```

### Documentation des API

```javascript
/**
 * @api {post} /api/quizzes Créer un nouveau quiz
 * @apiName CreateQuiz
 * @apiGroup Quiz
 * 
 * @apiParam {String} title Titre du quiz
 * @apiParam {String} description Description du quiz
 * @apiParam {String} difficulty Niveau de difficulté (beginner|intermediate|expert)
 * 
 * @apiSuccess {String} id ID du quiz créé
 * @apiSuccess {String} title Titre du quiz
 * @apiSuccess {String} description Description du quiz
 * 
 * @apiError {String} error Message d'erreur
 */
```

## 🐛 Signaler un Bug

### Template de Bug Report

```markdown
**Description du Bug**
Une description claire et concise du problème.

**Étapes pour Reproduire**
1. Allez à '...'
2. Cliquez sur '...'
3. Faites défiler vers '...'
4. Voir l'erreur

**Comportement Attendu**
Ce qui devrait se passer.

**Comportement Actuel**
Ce qui se passe réellement.

**Captures d'Écran**
Si applicable, ajoutez des captures d'écran.

**Environnement**
- OS: [ex. Windows 10]
- Navigateur: [ex. Chrome 91]
- Version: [ex. 1.0.0]

**Informations Supplémentaires**
Toute autre information pertinente.
```

## ✨ Proposer une Fonctionnalité

### Template de Feature Request

```markdown
**Fonctionnalité Demandée**
Une description claire et concise de la fonctionnalité souhaitée.

**Problème à Résoudre**
Quel problème cette fonctionnalité résoudrait-elle ?

**Solution Proposée**
Comment aimeriez-vous que cette fonctionnalité fonctionne ?

**Alternatives Considérées**
D'autres solutions que vous avez considérées.

**Contexte Supplémentaire**
Toute autre information ou contexte.
```

## 📞 Questions et Support

### Où Obtenir de l'Aide

- **GitHub Issues** : Pour les bugs et demandes de fonctionnalités
- **Discussions** : Pour les questions générales
- **Email** : support@myquiz.com
- **Discord** : [Serveur Discord MyQuiz](https://discord.gg/myquiz)

### Ressources Utiles

- [Documentation React](https://reactjs.org/docs)
- [Documentation Express](https://expressjs.com/)
- [Documentation MySQL](https://dev.mysql.com/doc/)
- [Documentation MongoDB](https://docs.mongodb.com/)

## 🎉 Reconnaissance

Tous les contributeurs sont reconnus dans le fichier `CONTRIBUTORS.md` et sur la page des contributeurs du projet.

Merci de contribuer à MyQuiz ! 🚀
