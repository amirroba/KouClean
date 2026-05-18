# Dossier complet — Réunion de suivi de stage
> **Amir Roba** — Master 1 Informatique — Université de Bretagne Occidentale (UBO)
> **Entreprise** : Propre & Confort (KOUCLEAN) — 08 29200 BREST FRANCE
> **Date de la réunion** : 11 mai 2026 — Semaine 5 sur 9
> **Participants** : CHAKI Abderrazak (tuteur entreprise, Chef de projet) + Nicolas Valérie Anne (enseignante référente UBO)
> **Convention n°93463** — Période : 13/04/2026 → 15/06/2026 — 294 heures — 35h/semaine

---

## ÉTAT RÉEL DU PROJET (inventaire du code au 11 mai 2026)

### Backend Spring Boot — ce qui existe

**Entités JPA (10 entités — tables PostgreSQL)**

| Entité | Rôle métier |
|---|---|
| `Agent` | Agents de nettoyage (nom, prénom, téléphone, poste) |
| `Client` | Clients de l'entreprise |
| `Site` | Sites d'intervention (adresse, type) |
| `Intervention` | Missions de nettoyage (ManyToOne → Site, Agent) |
| `Contrat` | Contrats clients |
| `Facture` | Factures émises |
| `Produit` | Stock de produits d'entretien |
| `Devis` | Demandes de devis (statut EN_ATTENTE / VALIDE / REFUSE + horodatage automatique) |
| `ContactMessage` | Messages du formulaire de contact |
| `Review` | Avis clients (nom, ville, message, rating, date) — *fonctionnalité bonus* |

**Repositories Spring Data JPA (8 repositories)**
- `AgentRepository`, `ClientRepository`, `SiteRepository`, `InterventionRepository`
- `ContratRepository`, `FactureRepository`, `ProduitRepository`, `DevisRepository`

**Controllers REST (4 controllers — CRUD complet)**
- `AgentController` — `/agents` — GET / POST / PUT / DELETE
- `ClientController` — `/clients` — GET / POST / PUT / DELETE
- `InterventionController` — `/interventions` — GET / POST / PUT / DELETE
- `DevisController` — `/devis` — GET / POST / DELETE + PUT statut (`EN_ATTENTE` → `VALIDE` / `REFUSE`)
- CORS configuré pour `http://localhost:3000`
- Application Spring Boot 3.3.5 / Java 17 opérationnelle sur port 8080

### Frontend React — ce qui existe

**Pages publiques (portail client)**
- `Home.js` — Page d'accueil vitrine (hero section, animations, design responsive)
- `Services.js` — Présentation des prestations
- `Contact.js` — Formulaire de contact
- `Devis.js` — Formulaire de demande de devis connecté à l'API (`POST /devis`)
- `About.js` — Page à propos de l'entreprise
- `Login.js` — Connexion admin (auth simulée : admin@kouclean.com / admin123)
- `Clients.js` — Page publique clients

**Espace administrateur**
- `AdminDashboard.js` — Dashboard complet :
  - Statistiques en temps réel (total devis / en attente / validés)
  - Filtres multicritères : statut + service + tri par date
  - Recherche par nom ou email
  - Actions : valider ✓ / refuser ✕ / supprimer 🗑
  - Design sombre professionnel (Syne + DM Sans)
  - Sidebar responsive avec hamburger mobile + overlay
  - Adaptation mobile / tablette / desktop (media queries complètes)
- `admin/devis.js` — Gestion complète des devis admin
- `admin/clients.js` — Liste et gestion des clients

**Composants**
- `Navbar.js` — Navigation principale responsive
- `Footer.js` — Pied de page
- `Hero.js` — Section héro (home)
- `Services.js` — Bloc services réutilisable
- `Chatbot.js` — **Assistant IA KOUCLEAN** (fonctionnalité bonus) :
  - Interface de chat flottante (FAB bottom-right)
  - Répond aux questions : tarifs, devis, services, urgences, contact, horaires, localisation
  - Animation "en train d'écrire..." avec délai simulé
  - Base de règles NLP légère, réponses variées aléatoirement

**Infrastructure frontend**
- `App.js` — Routing React Router (public + admin, Navbar/Footer conditionnels)
- `ProtectedRoute.js` — Protection des routes admin via localStorage
- `api.js` — Axios base configuration
- `clientService.js` — Service API clients

### Avancement réel vs convention

| Activité de la convention | État |
|---|---|
| Tableau de bord de suivi temps réel | ✅ FAIT |
| Portail client + formulaire devis | ✅ FAIT |
| APIs REST CRUD (clients, interventions, devis, agents) | ✅ FAIT (4/8 controllers) |
| Modélisation BDD PostgreSQL (10 entités) | ✅ FAIT |
| Interface de planification calendrier interventions | ❌ À FAIRE |
| Affectation des agents sur planning | ❌ À FAIRE |
| Formulaire reporting qualité + upload photos avant/après | ❌ À FAIRE |
| Système de notifications (rappels + alertes stock) | ❌ À FAIRE |
| Module génération PDF factures et rapports | ❌ À FAIRE |
| Spring Security + authentification JWT | ❌ À FAIRE |
| *Chatbot assistant IA KOUCLEAN (bonus)* | ✅ FAIT |
| *Entité Review / avis clients (bonus)* | ✅ FAIT |

**Avancement global estimé : ~42% — En ligne avec le calendrier prévu**

---

## SPEECH COMPLET

---

### Introduction (30 secondes)

"Bonjour. Je suis Amir Roba, étudiant en Master 1 Informatique à l'UBO.
Je suis en stage chez Propre & Confort depuis le 13 avril, sous la responsabilité
de M. CHAKI Abderrazak.

Aujourd'hui, nous sommes à mi-parcours — semaine 5 sur 9 — et j'ai des
réalisations concrètes à vous présenter, ainsi qu'un plan précis pour
la deuxième partie du stage."

---

### Présentation du projet (1 minute)

"La mission qui m'a été confiée, c'est de développer une application web interne
complète pour digitaliser la gestion de Propre & Confort — deux volets :
un portail public pour les clients, et un espace d'administration pour les gestionnaires.

Techniquement, en accord avec M. CHAKI, j'ai mis en place une architecture full-stack :
React pour le frontend, Spring Boot avec Java 17 pour le backend,
et PostgreSQL comme base de données. Tout est versionné sur Git,
et je suis le suivi des tâches sur Jira comme prévu dans la convention."

---

### Ce que j'ai réalisé jusqu'ici (2 minutes 30)

"Concrètement, voici l'état du projet après cinq semaines de travail.

**Côté base de données**, j'ai modélisé 10 entités métier complètes :
les agents, les clients, les sites d'intervention, les interventions elles-mêmes,
les contrats, les factures, les produits d'entretien, les devis,
les messages de contact, et une entité Review pour les avis clients.
Les relations entre entités sont correctement définies — par exemple,
une intervention est liée à la fois à un site et à un agent, avec une relation ManyToOne.

**Côté backend**, j'ai développé 4 APIs REST complètes avec toutes les opérations CRUD :
gestion des agents, des clients, des interventions, et des devis.
Le module devis est particulièrement abouti — il gère les transitions de statut
EN_ATTENTE, VALIDÉ, REFUSÉ avec horodatage automatique à la création.

**Côté portail public**, le site est complet et fonctionnel :
page d'accueil vitrine, présentation des services, page à propos,
formulaire de contact, et surtout un formulaire de demande de devis
qui envoie directement les données à l'API et déclenche l'enregistrement en base.

**Côté espace administrateur**, j'ai développé un dashboard professionnel
avec statistiques en temps réel — total des devis, nombre en attente, nombre validés.
L'interface permet de filtrer par statut, par service et par date,
de rechercher par nom ou email, et d'effectuer les actions de validation ou refus.
L'interface est entièrement responsive — sidebar desktop, menu hamburger mobile.

**En bonus**, j'ai développé un chatbot assistant KOUCLEAN,
intégré directement sur le site public comme bulle flottante.
Il répond aux questions des visiteurs sur les tarifs, les services,
les horaires, les urgences, la localisation. Cette fonctionnalité
n'était pas dans la convention initiale, mais elle apporte une vraie valeur
pour l'expérience client et la qualité du livrable final."

---

### Les difficultés rencontrées (1 minute)

"Je ne vais pas vous cacher les difficultés — c'est aussi l'intérêt d'un stage.

La première, c'est la configuration CORS entre React et Spring Boot.
Comprendre pourquoi le navigateur bloquait les requêtes et le résoudre
proprement côté backend avec `@CrossOrigin` m'a pris du temps.

La deuxième, c'est la gestion des relations JPA — notamment le mapping ManyToOne
entre Intervention, Site et Agent. Les erreurs de sérialisation JSON
m'ont obligé à bien réfléchir à la structure des données échangées avec le frontend.

La troisième, c'est le design responsive de l'interface admin.
Faire fonctionner la sidebar sur mobile avec overlay, hamburger et transition CSS
a demandé plusieurs itérations. J'ai finalement opté pour une approche
avec media queries pures, sans dépendance externe.

Ces trois points m'ont beaucoup appris, et je suis maintenant à l'aise sur ces sujets."

---

### Répartition du travail sur Git (30 secondes)

"Concernant le dépôt Git que M. CHAKI a créé, voici la répartition que je propose :

M. CHAKI dépose la base structurelle du projet — les entités JPA et les repositories,
ainsi que le frontend public complet et les composants partagés.
Ce sont les fondations de l'application.

De mon côté, je prends en charge toute la logique métier :
les controllers REST, le chatbot, le dashboard admin complet,
et toutes les fonctionnalités avancées à venir — authentification,
planning, reporting, notifications, et génération PDF."

---

### Ce qui reste à faire — les 4 semaines (1 minute 30)

"Pour la deuxième moitié du stage, j'ai un plan structuré sur 4 semaines,
directement aligné sur les activités de la convention.

**Semaine 6 (18-22 mai)** — Interface de planification :
Je développe le calendrier interactif pour planifier les interventions
et affecter les agents sur les créneaux. C'est l'une des fonctionnalités
centrales de la convention. En parallèle, je mets en place la vraie
authentification sécurisée avec Spring Security et JWT.

**Semaine 7 (25-29 mai)** — Reporting qualité :
Je développe le module d'upload de photos avant/après intervention,
et le système de notifications pour les rappels d'interventions
et les alertes de stock produits.

**Semaine 8 (1-5 juin)** — Documents métier :
Je génère automatiquement les factures en PDF et les rapports d'activité —
les deux derniers modules majeurs de la convention.

**Semaine 9 (8-15 juin)** — Finition :
Tests complets, corrections, documentation technique,
et préparation de la démo finale.

Je suis confiant sur ce planning — la base technique est solide,
et les briques manquantes sont clairement identifiées."

---

### Conclusion (20 secondes)

"Pour conclure : le projet est en bonne voie.
La base de données est modélisée, le backend est opérationnel,
le frontend public et l'espace admin sont fonctionnels.
Au 15 juin, l'application sera une vraie valeur ajoutée pour Propre & Confort.

Je reste disponible pour toutes vos questions,
et je suis preneur de vos retours pour orienter la suite du travail."

---

---

## DIAGRAMME DE GANTT

```
STAGE PROPRE & CONFORT — Amir Roba — M1 Informatique UBO
Convention n°93463 — 13 avril → 15 juin 2026 — 294h
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SEMAINE       TÂCHE                                 AVR          MAI          JUIN
                                               13 20 27     4 11 18 25     1   8
──────────────────────────────────────────────────────────────────────────────────

── PHASE 1 : FONDATIONS (semaines 1-4) ── TERMINÉ ✅ ──────────────────────────

S1  13-17 avr  Analyse, setup environnement          [==]
               Config Maven, PostgreSQL, React

S2  20-24 avr  Modélisation BDD                          [==]
               10 entités JPA + relations

S3  27avr-1mai Repositories Spring Data                       [==]
               Config connexion PostgreSQL

S4   4-8 mai   Frontend React complet                             [==]
               Pages publiques + Chatbot + Admin

── PHASE 2 : LOGIQUE MÉTIER (semaine 5) ── EN COURS ← ──────────────────────

S5  11-15 mai  Controllers REST CRUD                                  [--]
               Admin Dashboard + filtres + auth simul.    ← MAINTENANT

── PHASE 3 : FONCTIONNALITÉS AVANCÉES (semaines 6-8) ── À VENIR ─────────────

S6  18-22 mai  Planning calendrier interventions                          [--]
               Affectation agents + Spring Security JWT

S7  25-29 mai  Upload photos avant/après                                       [--]
               Notifications rappels + alertes stock

S8   1-5 juin  Génération PDF factures                                              [--]
               Rapports d'activité

── PHASE 4 : FINALISATION (semaine 9) ───────────────────────────────────────

S9   8-15 juin Tests, corrections, documentation                                        [--]
               Démo finale + rapport de stage

──────────────────────────────────────────────────────────────────────────────────
LÉGENDE :  [==] Terminé ✅     [--] En cours / À venir
           ← Position actuelle : semaine 5, 11 mai 2026
           Avancement global : ~42% réalisé
```

### Répartition par phase

| Phase | Semaines | Avancement |
|---|---|---|
| Phase 1 — Fondations | S1 → S4 | ✅ 100% |
| Phase 2 — Logique métier | S5 | ⚙️ En cours |
| Phase 3 — Fonctionnalités avancées | S6 → S8 | ❌ 0% |
| Phase 4 — Finalisation | S9 | ❌ 0% |

---

---

## RÉPARTITION DU CODE — TUTEUR / AMIR

### Ce que le tuteur (CHAKI Abderrazak) dépose sur Git

```
backend/
├── pom.xml                                     ← config Maven + dépendances
├── src/main/resources/
│   └── application.properties                  ← connexion PostgreSQL
└── src/main/java/com/nettoyage/backend/
    ├── BackendApplication.java                  ← point d'entrée Spring Boot
    ├── entity/                                  ← 10 entités JPA (tables BDD)
    │   ├── Agent.java
    │   ├── Client.java
    │   ├── Site.java
    │   ├── Intervention.java
    │   ├── Contrat.java
    │   ├── Facture.java
    │   ├── Produit.java
    │   ├── Devis.java
    │   ├── ContactMessage.java
    │   └── Review.java                         ← avis clients (bonus)
    └── repository/                              ← 8 repositories Spring Data
        ├── AgentRepository.java
        ├── ClientRepository.java
        ├── SiteRepository.java
        ├── InterventionRepository.java
        ├── ContratRepository.java
        ├── FactureRepository.java
        ├── ProduitRepository.java
        └── DevisRepository.java

frontend/
├── package.json
├── public/
└── src/
    ├── App.js                                  ← routing complet
    ├── index.js / index.css / App.css
    ├── api.js                                  ← config Axios
    ├── components/
    │   ├── Navbar.js
    │   ├── Footer.js
    │   ├── Hero.js
    │   └── Services.js
    └── pages/                                  ← toutes les pages publiques
        ├── Home.js
        ├── Services.js
        ├── Contact.js
        ├── Devis.js
        ├── About.js
        ├── Login.js
        └── Clients.js
```

### Ce qu'Amir développe (réalisé + à venir)

```
backend/
└── controller/                                 ← logique métier complète
    ├── AgentController.java                    ✅ CRUD + CORS
    ├── ClientController.java                   ✅ CRUD + CORS
    ├── InterventionController.java             ✅ CRUD + CORS
    ├── DevisController.java                    ✅ CRUD + statut + CORS
    ├── SiteController.java                     ❌ à créer
    ├── ContratController.java                  ❌ à créer
    ├── FactureController.java                  ❌ à créer + PDF
    └── ProduitController.java                  ❌ à créer
    + config/SecurityConfig.java                ❌ Spring Security + JWT (S6)
    + service/NotificationService.java          ❌ notifications (S7)
    + service/PdfService.java                   ❌ génération PDF (S8)
    + service/PhotoService.java                 ❌ upload photos (S7)

frontend/
├── components/
│   └── Chatbot.js                              ✅ assistant IA KOUCLEAN (bonus)
├── pages/
│   └── ProtectedRoute.js                      ✅ sécurisation routes admin
└── pages/admin/
    ├── index.js                                ✅ layout admin partagé
    ├── AdminDashboard.js                       ✅ dashboard complet responsive
    ├── devis.js                                ✅ gestion devis
    ├── clients.js                              ✅ gestion clients
    ├── interventions.js                        ❌ calendrier planification (S6)
    ├── agents.js                               ❌ gestion agents (S6)
    ├── sites.js                                ❌ gestion sites (S6)
    ├── factures.js                             ❌ factures + PDF (S8)
    └── reporting.js                            ❌ upload photos avant/après (S7)
    + services/
        └── clientService.js                   ✅ service API clients
```

---

---

## CONTENU DES 10 SLIDES CANVA — RÉUNION DE SUIVI

---

**Slide 1 — Page de garde**
- Titre : Développement d'outils numériques internes
- Sous-titre : Gestion des interventions et équipes de nettoyage — Point d'étape
- Amir Roba — Master 1 Informatique — UBO — UFR Sciences et Techniques
- Entreprise : Propre & Confort (KOUCLEAN)
- Tuteur : CHAKI Abderrazak | Référente : Nicolas Valérie Anne
- Période : 13 avril → 15 juin 2026 — Semaine 5/9

---

**Slide 2 — Présentation de l'entreprise**
- Propre & Confort — Services de nettoyage professionnel à Brest
- Domaines : Bureaux · Industrie · Résidentiel · Airbnb · Fin de chantier · Remise en état
- Besoin identifié : digitaliser la gestion manuelle des plannings et des interventions
- Tuteur : CHAKI Abderrazak — Chef de projet
- Fondatrice : kouceila djebbab

---

**Slide 3 — Contexte et objectifs (convention)**
- Sujet officiel : "Outils numériques internes pour optimiser la gestion des interventions et des équipes"
- 2 volets : portail public client + espace administration interne
- Stack technique : React · Spring Boot 3.3 / Java 17 · PostgreSQL · Git · Jira
- Durée : 294h · 9 semaines · 100% à distance · Réunion matin Google Meet
- Compétences visées : conception BDD · back-end · front-end full-stack

---

**Slide 4 — Architecture technique**
- Frontend : React.js · React Router · Axios · CSS responsive pur
- Backend : Spring Boot 3.3 / Java 17 · API REST JSON
- Base de données : PostgreSQL avec Spring Data JPA · 10 entités modélisées
- Patterns : MVC · Repository · CRUD REST · CORS
- Versioning : Git · Suivi : Jira

---

**Slide 5 — Réalisations : Base de données et Backend**
- 10 entités JPA (Agent, Client, Site, Intervention, Contrat, Facture, Produit, Devis, ContactMessage, Review)
- Relations ManyToOne : Intervention → Site · Intervention → Agent
- 8 repositories Spring Data JPA
- 4 controllers REST opérationnels : `/agents` · `/clients` · `/interventions` · `/devis`
- Gestion des statuts devis : EN_ATTENTE · VALIDÉ · REFUSÉ avec horodatage

---

**Slide 6 — Réalisations : Portail public**
- Page d'accueil vitrine (Hero, animations, design responsive)
- Page Services · Page À propos · Formulaire de contact
- Formulaire de devis → connecté directement à l'API REST
- Chatbot assistant KOUCLEAN : répond aux questions clients en temps réel (bonus)
- Design mobile-first responsive sur toutes les pages

---

**Slide 7 — Réalisations : Espace Administrateur**
- Dashboard : stats en temps réel (total · en attente · validés)
- Filtres multicritères : statut + service + tri chronologique + recherche texte
- Actions sur les devis : valider · refuser · supprimer
- Interface responsive : sidebar desktop · hamburger mobile + overlay
- Design sombre professionnel (Syne + DM Sans · thème dark)

---

**Slide 8 — Avancement vs Convention**
```
✅ Modélisation BDD (10 entités)          100%
✅ APIs REST CRUD (4 controllers)          50%
✅ Portail public + devis                 100%
✅ Tableau de bord temps réel             100%
❌ Planning calendrier interventions         0%
❌ Authentification Spring Security          0%
❌ Reporting photos avant/après              0%
❌ Notifications (rappels + stock)           0%
❌ Génération PDF factures + rapports        0%
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Avancement global                      ~42%
```

---

**Slide 9 — Diagramme de Gantt**
*(voir section Gantt ci-dessus — à reproduire visuellement dans Canva)*

9 semaines · Phase 1 terminée · Phase 2 en cours · Phases 3-4 à venir

---

**Slide 10 — Planning des 4 semaines restantes**
- **S6 (18-22 mai)** : Calendrier planification · Affectation agents · Spring Security + JWT
- **S7 (25-29 mai)** : Upload photos avant/après · Notifications rappels + alertes stock
- **S8 (1-5 juin)** : Génération PDF factures · Rapports d'activité
- **S9 (8-15 juin)** : Tests · Documentation · Rapport de stage · Démo finale
- Objectif : application complète et fonctionnelle au 15 juin 2026

---

*Fichier mis à jour le 11 mai 2026 — basé sur inspection complète du code source*
*Convention de stage n°93463 — UBO / Propre & Confort*
