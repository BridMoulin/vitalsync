# VitalSync – Chaîne CI/CD conteneurisée

## 📌 Description

VitalSync est une application de suivi médical et sportif composée d’un backend Node.js, d’un frontend statique servi par Nginx, et d’une base de données PostgreSQL.  
L’objectif du projet est de mettre en place une chaîne CI/CD complète avec conteneurisation et automatisation des déploiements.

---

## 🧱 Architecture technique

### Technologies utilisées et justifications

### Backend – Node.js / Express
Le backend est développé avec Node.js et Express car cette stack permet de créer rapidement une API REST simple et performante. Elle est largement utilisée en environnement DevOps et facilement conteneurisable.

### Frontend – HTML + Nginx
Le frontend est une application statique servie via Nginx.  
Nginx a été choisi car il est léger, performant et adapté à la distribution de contenu statique. Il permet également de jouer le rôle de reverse proxy vers le backend.

### Base de données – PostgreSQL
PostgreSQL est utilisé comme base de données relationnelle.  
C’est une solution robuste, open source et largement utilisée en production, offrant de bonnes performances et une grande fiabilité.

### Docker
Docker permet de conteneuriser chaque service (backend, frontend, database) afin d’assurer la portabilité et la reproductibilité de l’environnement.  
Cela facilite le déploiement et évite les problèmes liés aux différences de configuration entre environnements.

### Docker Compose
Docker Compose permet d’orchestrer les différents services de l’application dans un seul fichier.  
Il simplifie le lancement de l’environnement complet en local et simule un environnement de staging.

### Git & GitHub
Git est utilisé pour le versionnement du code avec une stratégie de branches (main, develop, feature).  
GitHub permet d’héberger le projet et d’intégrer facilement la CI/CD.

### GitHub Actions (CI/CD)
GitHub Actions est utilisé pour automatiser :
- les tests (Jest)
- le lint (ESLint)
- la construction des images Docker
- le déploiement en environnement de staging

Cette solution est directement intégrée à GitHub, ce qui simplifie la configuration et la traçabilité.

---

## 🔁 Pipeline CI/CD

La pipeline est composée de trois étapes principales :

1. **Lint & Tests**
   - Installation des dépendances
   - Analyse du code avec ESLint
   - Exécution des tests Jest

2. **Build Docker**
   - Construction des images backend et frontend
   - Tag avec le SHA du commit
   - Push vers le registry (GHCR)

3. **Déploiement Staging**
   - Simulation d’un environnement de test avec Docker Compose
   - Lancement automatique des services

---

## 🏗️ Schéma d’architecture

```mermaid
graph TD

    User[Utilisateur] --> Frontend[Nginx Frontend]

    Frontend -->|HTTP /api| Backend[Node.js API]

    Backend --> Database[(PostgreSQL)]

    subgraph Docker
        Frontend
        Backend
        Database
    end

    subgraph CI/CD
        GitHub[GitHub Repo] --> Actions[GitHub Actions]
        Actions --> Build[Build Docker Images]
        Build --> Registry[GHCR]
        Actions --> Deploy[Docker Compose Staging]
    end
