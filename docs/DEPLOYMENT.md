# 🚀 Guide de Déploiement MyQuiz

## 📋 Vue d'Ensemble

Ce document décrit les différentes options de déploiement pour l'application MyQuiz, une plateforme d'apprentissage par quiz de programmation.

## 🎯 Objectifs de Déploiement

- **Disponibilité** : 99.9% de temps de fonctionnement
- **Performance** : Temps de réponse < 2 secondes
- **Sécurité** : HTTPS, authentification sécurisée
- **Scalabilité** : Support de 1000+ utilisateurs simultanés
- **Monitoring** : Surveillance en temps réel

## 🏗️ Architecture de Production

### **Frontend (React)**
- **Hébergement** : Vercel, Netlify, ou AWS S3 + CloudFront
- **CDN** : CloudFlare pour la distribution mondiale
- **Build** : Vite pour la compilation optimisée

### **Backend (Node.js)**
- **Hébergement** : AWS EC2, DigitalOcean, ou Heroku
- **Load Balancer** : Nginx ou AWS ALB
- **Process Manager** : PM2 pour la gestion des processus

### **Bases de Données**
- **MySQL** : AWS RDS, DigitalOcean Managed Database
- **MongoDB** : MongoDB Atlas (cloud) ou self-hosted

### **Services Additionnels**
- **Storage** : AWS S3 pour les avatars
- **Email** : SendGrid, Mailgun, ou AWS SES
- **Monitoring** : Sentry, LogRocket, ou DataDog

## 🌐 Options de Déploiement

### **Option 1 : Déploiement Simple (Recommandé pour débuter)**

#### **Frontend - Vercel**
```bash
# Installation de Vercel CLI
npm i -g vercel

# Déploiement
cd client
vercel --prod

# Configuration des variables d'environnement
vercel env add REACT_APP_API_URL
```

**Avantages :**
- ✅ Déploiement automatique depuis GitHub
- ✅ HTTPS automatique
- ✅ CDN global
- ✅ Gratuit pour les projets personnels

#### **Backend - Railway**
```bash
# Installation de Railway CLI
npm i -g @railway/cli

# Déploiement
cd server
railway login
railway init
railway up
```

**Avantages :**
- ✅ Configuration automatique des bases de données
- ✅ Déploiement continu
- ✅ Monitoring intégré
- ✅ Pricing simple

### **Option 2 : Déploiement Avancé (Production)**

#### **Infrastructure AWS**

**Frontend - S3 + CloudFront**
```bash
# Build de production
cd client
npm run build

# Upload vers S3
aws s3 sync dist/ s3://myquiz-frontend
aws s3 website s3://myquiz-frontend --index-document index.html
```

**Backend - EC2 + RDS**
```bash
# Configuration EC2
sudo apt update
sudo apt install nodejs npm nginx

# Installation PM2
npm i -g pm2

# Déploiement
pm2 start server.js --name myquiz-api
pm2 startup
pm2 save
```

**Base de Données - RDS + MongoDB Atlas**
- MySQL : AWS RDS (t3.micro pour commencer)
- MongoDB : MongoDB Atlas (M0 Sandbox gratuit)

### **Option 3 : Déploiement Docker (Conteneurisé)**

#### **Dockerfile Frontend**
```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### **Dockerfile Backend**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 4000
CMD ["node", "server.js"]
```

#### **Docker Compose**
```yaml
version: '3.8'
services:
  frontend:
    build: ./client
    ports:
      - "80:80"
    depends_on:
      - backend

  backend:
    build: ./server
    ports:
      - "4000:4000"
    environment:
      - MYSQL_HOST=mysql
      - MONGODB_URI=mongodb://mongo:27017/myquiz_contact
    depends_on:
      - mysql
      - mongo

  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: myquiz
    volumes:
      - mysql_data:/var/lib/mysql

  mongo:
    image: mongo:6.0
    volumes:
      - mongo_data:/data/db

volumes:
  mysql_data:
  mongo_data:
```

## 🔧 Configuration de Production

### **Variables d'Environnement**

**Frontend (.env.production)**
```env
REACT_APP_API_URL=https://api.myquiz.com
REACT_APP_ENVIRONMENT=production
```

**Backend (.env.production)**
```env
# Database
MYSQL_HOST=your-rds-endpoint.amazonaws.com
MYSQL_USER=myquiz_user
MYSQL_PASSWORD=secure_password
MYSQL_DATABASE=myquiz

MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/myquiz_contact

# Server
PORT=4000
NODE_ENV=production
ORIGIN=https://myquiz.com

# Security
JWT_SECRET=your_super_secure_jwt_secret_here
BCRYPT_ROUNDS=12

# Upload
UPLOAD_DIR=/var/uploads/avatars
MAX_FILE_SIZE=5242880

# Email (optionnel)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### **Configuration Nginx**

```nginx
server {
    listen 80;
    server_name myquiz.com www.myquiz.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name myquiz.com www.myquiz.com;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    # Frontend
    location / {
        root /var/www/myquiz-frontend;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Uploads
    location /uploads {
        alias /var/uploads/avatars;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## 📊 Monitoring et Logs

### **Outils de Monitoring**

**Application Monitoring**
- **Sentry** : Gestion des erreurs
- **LogRocket** : Session replay
- **New Relic** : Performance monitoring

**Infrastructure Monitoring**
- **AWS CloudWatch** : Métriques et logs
- **Uptime Robot** : Surveillance de disponibilité
- **Pingdom** : Tests de performance

### **Configuration des Logs**

```javascript
// server/config/logging.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});

module.exports = logger;
```

## 🔒 Sécurité

### **Mesures de Sécurité**

1. **HTTPS** : Certificats SSL/TLS
2. **Rate Limiting** : Protection contre les attaques DDoS
3. **CORS** : Configuration appropriée
4. **Helmet** : Headers de sécurité
5. **Validation** : Validation stricte des données
6. **Sanitization** : Nettoyage des entrées utilisateur

### **Configuration de Sécurité**

```javascript
// server/middleware/security.js
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// Helmet pour les headers de sécurité
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limite de 100 requêtes par IP
  message: 'Trop de requêtes depuis cette IP'
});
app.use('/api/', limiter);
```

## 📈 Optimisation des Performances

### **Frontend**
- **Code Splitting** : Chargement à la demande
- **Lazy Loading** : Images et composants
- **Caching** : Service Workers
- **Compression** : Gzip/Brotli

### **Backend**
- **Caching** : Redis pour les sessions
- **Database Indexing** : Index optimisés
- **Connection Pooling** : Pool de connexions MySQL
- **Compression** : Gzip middleware

### **Base de Données**
- **MySQL** : Index sur les colonnes fréquemment utilisées
- **MongoDB** : Index composés pour les requêtes complexes
- **Query Optimization** : Requêtes optimisées

## 🚀 Processus de Déploiement

### **1. Préparation**
```bash
# Tests
npm run test
npm run build

# Vérification de sécurité
npm audit
npm audit fix
```

### **2. Déploiement Frontend**
```bash
cd client
npm run build
# Upload vers Vercel/S3/etc.
```

### **3. Déploiement Backend**
```bash
cd server
npm run build
# Déploiement vers Railway/EC2/etc.
```

### **4. Configuration des Bases de Données**
- Migration des données de développement
- Configuration des connexions de production
- Tests de connectivité

### **5. Tests de Production**
- Tests de charge
- Tests de sécurité
- Tests de fonctionnalités

## 💰 Estimation des Coûts

### **Option Simple (Vercel + Railway)**
- **Frontend** : Gratuit (Vercel)
- **Backend** : $5-20/mois (Railway)
- **Total** : ~$5-20/mois

### **Option Avancée (AWS)**
- **EC2** : $10-50/mois
- **RDS** : $15-100/mois
- **S3** : $1-10/mois
- **CloudFront** : $1-20/mois
- **Total** : ~$30-200/mois

### **Option Docker (VPS)**
- **VPS** : $5-50/mois
- **Domaine** : $10-15/an
- **SSL** : Gratuit (Let's Encrypt)
- **Total** : ~$5-50/mois

## 📋 Checklist de Déploiement

### **Pré-déploiement**
- [ ] Tests unitaires passent
- [ ] Tests d'intégration passent
- [ ] Build de production réussi
- [ ] Variables d'environnement configurées
- [ ] Bases de données configurées
- [ ] Certificats SSL obtenus

### **Déploiement**
- [ ] Frontend déployé
- [ ] Backend déployé
- [ ] Bases de données migrées
- [ ] DNS configuré
- [ ] HTTPS activé
- [ ] Monitoring configuré

### **Post-déploiement**
- [ ] Tests de fonctionnalités
- [ ] Tests de performance
- [ ] Tests de sécurité
- [ ] Documentation mise à jour
- [ ] Backup configuré

## 🔄 Maintenance

### **Mises à Jour**
- **Sécurité** : Mises à jour mensuelles
- **Fonctionnalités** : Mises à jour trimestrielles
- **Dépendances** : Mises à jour hebdomadaires

### **Backup**
- **Base de données** : Sauvegardes quotidiennes
- **Fichiers** : Sauvegardes hebdomadaires
- **Configuration** : Sauvegardes à chaque changement

### **Monitoring**
- **Uptime** : Surveillance 24/7
- **Performance** : Alertes automatiques
- **Erreurs** : Notifications immédiates

## 📞 Support

Pour toute question concernant le déploiement :
- **Email** : support@myquiz.com
- **GitHub Issues** : [Issues](https://github.com/votre-username/myquiz/issues)
- **Documentation** : [Wiki](https://github.com/votre-username/myquiz/wiki)

---

**Note** : Ce guide est fourni à titre informatif. Adaptez les configurations selon vos besoins spécifiques et votre budget.
