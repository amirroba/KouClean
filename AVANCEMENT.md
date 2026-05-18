# Avancement du projet — KouClean

**Période :** 13 avril – 15 juin 2026  
**Stagiaire :** Amir Roba — M1 Informatique, UBO  
**Date du point :** 18 mai 2026  
**Avancement global estimé : ~65 %**

---

## Ce qui est réalisé

### Backend (Spring Boot)

| Composant | Statut |
|-----------|--------|
| Structure du projet Maven | Fait |
| Connexion PostgreSQL + JPA | Fait |
| Entité `Client` + CRUD complet | Fait |
| Entité `Agent` + CRUD complet | Fait |
| Entité `Site` + CRUD complet | Fait |
| Entité `Intervention` + CRUD complet | Fait |
| Entité `Contrat` + CRUD complet | Fait |
| Entité `Facture` + CRUD complet | Fait |
| Entité `Devis` + CRUD + changement de statut | Fait |
| Entité `Produit` + CRUD | Fait |
| Entité `ContactMessage` | Fait |
| Upload photos avant/après (multipart) | Fait |
| Authentification JWT (`/auth/login`, `/auth/verify`) | Fait |
| Spring Security (CORS, sessions stateless) | Fait |
| Service de génération PDF (`PdfService`) | Fait |
| Service de notifications email (`NotificationService`) | Fait |

### Frontend (React)

| Page / Composant | Statut |
|-----------------|--------|
| Site vitrine — Accueil | Fait |
| Site vitrine — Services | Fait |
| Site vitrine — À propos | Fait |
| Site vitrine — Contact | Fait |
| Site vitrine — Demande de devis | Fait |
| Page de connexion admin | Fait |
| Admin — Dashboard (KPIs devis + interventions) | Fait |
| Admin — Gestion des devis | Fait |
| Admin — Gestion des clients | Fait |
| Admin — Gestion des agents | Fait |
| Admin — Gestion des sites | Fait |
| Admin — Gestion des interventions (calendrier + liste) | Fait |
| Admin — Gestion des contrats | Fait |
| Admin — Gestion des factures | Fait |
| Admin — Gestion des produits | Fait |
| Admin — Reporting photos | Fait |
| Sidebar admin responsive (mobile/tablette) | Fait |
| Chatbot d'assistance | Fait |

---

## Ce qui reste à faire

| Tâche | Priorité |
|-------|----------|
| Activer le filtre JWT sur les routes admin backend | Haute |
| Brancher la génération PDF depuis l'interface | Haute |
| Configurer l'envoi d'email (mot de passe SMTP) | Moyenne |
| Recherche avancée sur les interventions | Moyenne |
| Export CSV / Excel des données | Moyenne |
| Tests unitaires (JUnit + Mockito) | Moyenne |
| Déploiement (serveur ou cloud) | Basse |

---

## Technologies apprises durant le stage

- **Spring Boot 3** : injection de dépendances, JPA, REST, Security
- **JWT** : authentification stateless côté API
- **React 18** : hooks, routing, gestion d'état
- **Material UI v9** : composants et design system
- **PostgreSQL** : modélisation relationnelle, requêtes JPA
- **Git** : versionning, branches, commits structurés
