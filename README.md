# KouClean — Application de gestion d'une entreprise de nettoyage

> Application web full-stack développée dans le cadre d'un stage de M1 Informatique à l'Université de Bretagne Occidentale (UBO).
> Elle couvre la gestion complète des opérations d'une société de nettoyage professionnel.

---

## Stack technique

| Couche | Technologie |
|--------|-------------|
| Frontend | React 18, React Router v7, MUI v9, Tailwind CSS v4, Framer Motion |
| Backend | Spring Boot 3.3.5, Java 17 |
| Base de données | PostgreSQL 14+ |
| ORM | Spring Data JPA / Hibernate |
| Sécurité | Spring Security + JWT (JJWT 0.11.5) |
| PDF | iTextPDF 5.5 |
| Email | Spring Mail (SMTP) |
| HTTP | Axios |

---

## Architecture

```
nettoyage/
├── backend/                   # API REST Spring Boot (port 8080)
│   ├── controller/            # Points d'entrée REST (11 controllers)
│   ├── entity/                # Modèles JPA (9 entités)
│   ├── repository/            # Accès données Spring Data
│   ├── service/               # Services métier (PDF, notifications)
│   └── security/              # JWT + Spring Security
└── frontend/                  # Application React (port 3000)
    ├── pages/                 # Pages publiques + espace admin
    └── components/            # Composants réutilisables
```

---

## Fonctionnalités

### Site vitrine (public)
- Présentation des services de l'entreprise
- Formulaire de demande de devis en ligne
- Formulaire de contact
- Page À propos et équipe

### Espace administrateur (protégé par JWT)

| Module | Fonctionnalités |
|--------|----------------|
| **Dashboard** | KPIs en temps réel — devis, interventions planifiées/terminées |
| **Devis** | Liste, recherche, filtres, validation / refus / suppression |
| **Clients** | CRUD complet avec recherche et marquage VIP |
| **Agents** | Gestion du personnel de nettoyage |
| **Sites** | Sites clients associés à leurs propriétaires |
| **Interventions** | Planification avec vue calendrier et vue liste, gestion des statuts |
| **Contrats** | Création et suivi des contrats clients |
| **Factures** | Gestion de la facturation avec statuts de paiement |
| **Produits** | Gestion du stock de produits |
| **Reporting** | Upload et visualisation de photos avant/après intervention |

---

## Installation

### Prérequis

- Java 17+
- Maven 3.8+
- Node.js 18+
- PostgreSQL 14+

### 1. Base de données

```sql
CREATE DATABASE nettoyage_db;
```

```bash
psql -U postgres -d nettoyage_db -f base_donnee.sql
```

### 2. Backend

```bash
cd backend
mvn spring-boot:run
```

L'API démarre sur `http://localhost:8080`.

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

L'application démarre sur `http://localhost:3000`.

---

## Accès administrateur

| Champ | Valeur |
|-------|--------|
| URL | `http://localhost:3000/login` |
| Email | `admin@kouclean.com` |
| Mot de passe | `admin123` |

---

## Modèle de données

```
Client ──< Site ──< Intervention >── Agent
Client ──< Contrat
Client ──< Facture
Devis        (demandes publiques)
Produit      (stock)
ContactMessage
```

---

## Auteur

**Amir Roba** — Stagiaire M1 Informatique  
Université de Bretagne Occidentale (UBO)  
Période de stage : 13 avril – 15 juin 2026  
Entreprise : KouClean / Propre & Confort
