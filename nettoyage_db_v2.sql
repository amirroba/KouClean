-- ════════════════════════════════════════════════════════════════
--  KOUCLEAN - Base de données v2 (refonte complète)
--  PostgreSQL 16
-- ════════════════════════════════════════════════════════════════

-- ⚠️  À EXÉCUTER DANS pgAdmin (Query Tool sur nettoyage_db)
--     Ou via : psql -U postgres -d nettoyage_db -f nettoyage_db_v2.sql

-- ──────────────────────────────────────────────
-- 1. Nettoyage de l'ancienne base
-- ──────────────────────────────────────────────
DROP TABLE IF EXISTS intervention_produit CASCADE;
DROP TABLE IF EXISTS review CASCADE;
DROP TABLE IF EXISTS facture CASCADE;
DROP TABLE IF EXISTS intervention CASCADE;
DROP TABLE IF EXISTS contrat CASCADE;
DROP TABLE IF EXISTS site CASCADE;
DROP TABLE IF EXISTS devis CASCADE;
DROP TABLE IF EXISTS contact_message CASCADE;
DROP TABLE IF EXISTS produit CASCADE;
DROP TABLE IF EXISTS agent CASCADE;
DROP TABLE IF EXISTS client CASCADE;
DROP TABLE IF EXISTS utilisateur CASCADE;

-- ──────────────────────────────────────────────
-- 2. TABLE : utilisateur (admin login)
-- ──────────────────────────────────────────────
CREATE TABLE utilisateur (
    id          BIGSERIAL PRIMARY KEY,
    username    VARCHAR(50) UNIQUE NOT NULL,
    password    VARCHAR(255)       NOT NULL,
    email       VARCHAR(255),
    nom         VARCHAR(100),
    prenom      VARCHAR(100),
    role        VARCHAR(20)  DEFAULT 'ADMIN',
    actif       BOOLEAN      DEFAULT TRUE,
    created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    last_login  TIMESTAMP
);

-- ──────────────────────────────────────────────
-- 3. TABLE : agent
-- ──────────────────────────────────────────────
CREATE TABLE agent (
    id            BIGSERIAL PRIMARY KEY,
    nom           VARCHAR(100) NOT NULL,
    prenom        VARCHAR(100) NOT NULL,
    email         VARCHAR(255),
    telephone     VARCHAR(20),
    poste         VARCHAR(100),
    taux_horaire  DOUBLE PRECISION,
    date_embauche DATE        DEFAULT CURRENT_DATE,
    actif         BOOLEAN     DEFAULT TRUE
);

-- ──────────────────────────────────────────────
-- 4. TABLE : client
-- ──────────────────────────────────────────────
CREATE TABLE client (
    id            BIGSERIAL PRIMARY KEY,
    nom           VARCHAR(150) NOT NULL,
    email         VARCHAR(255),
    telephone     VARCHAR(20),
    adresse       VARCHAR(255),
    ville         VARCHAR(100),
    code_postal   VARCHAR(10),
    date_creation TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    actif         BOOLEAN     DEFAULT TRUE
);

-- ──────────────────────────────────────────────
-- 5. TABLE : produit
-- ──────────────────────────────────────────────
CREATE TABLE produit (
    id          BIGSERIAL PRIMARY KEY,
    nom         VARCHAR(150) NOT NULL,
    description VARCHAR(1000),
    stock       INTEGER     DEFAULT 0,
    prix        DOUBLE PRECISION,
    unite       VARCHAR(50)
);

-- ──────────────────────────────────────────────
-- 6. TABLE : site (lieu d'intervention)
-- ──────────────────────────────────────────────
CREATE TABLE site (
    id          BIGSERIAL PRIMARY KEY,
    nom         VARCHAR(150),
    adresse     VARCHAR(255),
    ville       VARCHAR(100),
    code_postal VARCHAR(10),
    surface     DOUBLE PRECISION,
    client_id   BIGINT REFERENCES client(id) ON DELETE SET NULL
);

-- ──────────────────────────────────────────────
-- 7. TABLE : contrat
-- ──────────────────────────────────────────────
CREATE TABLE contrat (
    id              BIGSERIAL PRIMARY KEY,
    date_debut      DATE,
    date_fin        DATE,
    montant_mensuel DOUBLE PRECISION,
    statut          VARCHAR(20) DEFAULT 'ACTIF',
    created_at      TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    client_id       BIGINT      REFERENCES client(id)      ON DELETE CASCADE,
    cree_par_id     BIGINT      REFERENCES utilisateur(id) ON DELETE SET NULL
);

-- ──────────────────────────────────────────────
-- 8. TABLE : devis
-- ──────────────────────────────────────────────
CREATE TABLE devis (
    id              BIGSERIAL PRIMARY KEY,
    nom             VARCHAR(150),
    email           VARCHAR(255),
    telephone       VARCHAR(20),
    service         VARCHAR(150),
    message         VARCHAR(2000),
    montant_estime  DOUBLE PRECISION,
    statut          VARCHAR(20) DEFAULT 'EN_ATTENTE',
    created_at      TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    client_id       BIGINT      REFERENCES client(id)      ON DELETE SET NULL,
    traite_par_id   BIGINT      REFERENCES utilisateur(id) ON DELETE SET NULL
);

-- ──────────────────────────────────────────────
-- 9. TABLE : intervention
-- ──────────────────────────────────────────────
CREATE TABLE intervention (
    id              BIGSERIAL PRIMARY KEY,
    date            DATE,
    heure           TIME,
    duree_prevue    INTEGER,
    description     VARCHAR(1000),
    statut          VARCHAR(20) DEFAULT 'PLANIFIEE',
    notes           VARCHAR(2000),
    created_at      TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    agent_id        BIGINT      REFERENCES agent(id)       ON DELETE SET NULL,
    site_id         BIGINT      REFERENCES site(id)        ON DELETE SET NULL,
    contrat_id      BIGINT      REFERENCES contrat(id)     ON DELETE SET NULL,
    planifie_par_id BIGINT      REFERENCES utilisateur(id) ON DELETE SET NULL
);

-- ──────────────────────────────────────────────
-- 10. TABLE : intervention_produit (jointure)
-- ──────────────────────────────────────────────
CREATE TABLE intervention_produit (
    id              BIGSERIAL PRIMARY KEY,
    quantite        INTEGER NOT NULL DEFAULT 1,
    intervention_id BIGINT  REFERENCES intervention(id) ON DELETE CASCADE,
    produit_id      BIGINT  REFERENCES produit(id)      ON DELETE CASCADE
);

-- ──────────────────────────────────────────────
-- 11. TABLE : facture
-- ──────────────────────────────────────────────
CREATE TABLE facture (
    id              BIGSERIAL PRIMARY KEY,
    numero_facture  VARCHAR(50) UNIQUE,
    montant_ht      DOUBLE PRECISION,
    tva             DOUBLE PRECISION DEFAULT 20.0,
    montant_ttc     DOUBLE PRECISION,
    date_emission   DATE        DEFAULT CURRENT_DATE,
    date_echeance   DATE,
    date_paiement   DATE,
    statut          VARCHAR(20) DEFAULT 'IMPAYEE',
    created_at      TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
    client_id       BIGINT      REFERENCES client(id)       ON DELETE SET NULL,
    intervention_id BIGINT      REFERENCES intervention(id) ON DELETE SET NULL,
    contrat_id      BIGINT      REFERENCES contrat(id)      ON DELETE SET NULL,
    cree_par_id     BIGINT      REFERENCES utilisateur(id)  ON DELETE SET NULL
);

-- ──────────────────────────────────────────────
-- 12. TABLE : contact_message
-- ──────────────────────────────────────────────
CREATE TABLE contact_message (
    id            BIGSERIAL PRIMARY KEY,
    nom           VARCHAR(150),
    email         VARCHAR(255),
    telephone     VARCHAR(20),
    sujet         VARCHAR(200),
    message       VARCHAR(2000),
    traite        BOOLEAN   DEFAULT FALSE,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    traite_par_id BIGINT    REFERENCES utilisateur(id) ON DELETE SET NULL
);

-- ──────────────────────────────────────────────
-- 13. TABLE : review (avis clients)
-- ──────────────────────────────────────────────
CREATE TABLE review (
    id              BIGSERIAL PRIMARY KEY,
    nom             VARCHAR(150),
    ville           VARCHAR(100),
    rating          INTEGER CHECK (rating BETWEEN 1 AND 5),
    message         VARCHAR(2000),
    valide          BOOLEAN   DEFAULT FALSE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    client_id       BIGINT    REFERENCES client(id)       ON DELETE SET NULL,
    intervention_id BIGINT    REFERENCES intervention(id) ON DELETE SET NULL,
    valide_par_id   BIGINT    REFERENCES utilisateur(id)  ON DELETE SET NULL
);

-- ──────────────────────────────────────────────
-- 14. INDEX (performance)
-- ──────────────────────────────────────────────
CREATE INDEX idx_site_client          ON site(client_id);
CREATE INDEX idx_contrat_client       ON contrat(client_id);
CREATE INDEX idx_devis_client         ON devis(client_id);
CREATE INDEX idx_intervention_agent   ON intervention(agent_id);
CREATE INDEX idx_intervention_site    ON intervention(site_id);
CREATE INDEX idx_intervention_contrat ON intervention(contrat_id);
CREATE INDEX idx_facture_client       ON facture(client_id);
CREATE INDEX idx_facture_intervention ON facture(intervention_id);
CREATE INDEX idx_review_client        ON review(client_id);
CREATE INDEX idx_devis_traite_par     ON devis(traite_par_id);
CREATE INDEX idx_contact_traite_par   ON contact_message(traite_par_id);
CREATE INDEX idx_facture_cree_par     ON facture(cree_par_id);
CREATE INDEX idx_intervention_planifie_par ON intervention(planifie_par_id);
CREATE INDEX idx_review_valide_par    ON review(valide_par_id);
CREATE INDEX idx_contrat_cree_par     ON contrat(cree_par_id);

-- ──────────────────────────────────────────────
-- 15. DONNÉES DE DÉMO
-- ──────────────────────────────────────────────

-- Admin par défaut (mot de passe : admin123)
INSERT INTO utilisateur (username, password, email, nom, prenom, role)
VALUES ('admin', 'admin123', 'admin@kouclean.fr', 'Admin', 'KouClean', 'ADMIN');

-- Quelques clients
INSERT INTO client (nom, email, telephone, adresse, ville, code_postal) VALUES
('Société Dupont SAS',  'contact@dupont.fr',  '0123456789', '15 rue de Rivoli',     'Paris',         '75001'),
('Restaurant Le Bistrot','info@lebistrot.fr',   '0145678912', '8 avenue Foch',         'Neuilly',       '92200'),
('Clinique Saint-Louis', 'gestion@cliniquesl.fr','0143218765', '42 boulevard Voltaire', 'Saint-Denis',   '93200');

-- Sites
INSERT INTO site (nom, adresse, ville, code_postal, surface, client_id) VALUES
('Siège Paris',         '15 rue de Rivoli',     'Paris',       '75001', 350.0, 1),
('Salle Restaurant',    '8 avenue Foch',         'Neuilly',     '92200', 180.0, 2),
('Aile A - Clinique',   '42 boulevard Voltaire', 'Saint-Denis', '93200', 800.0, 3);

-- Agents
INSERT INTO agent (nom, prenom, email, telephone, poste, taux_horaire) VALUES
('Martin',  'Lucie',  'l.martin@kouclean.fr',  '0611111111', 'Agent de propreté', 15.0),
('Bernard', 'Karim',  'k.bernard@kouclean.fr', '0622222222', 'Chef d''équipe',    18.5),
('Garcia',  'Sofia',  's.garcia@kouclean.fr',  '0633333333', 'Spécialiste vitres',16.0);

-- Produits
INSERT INTO produit (nom, description, stock, prix, unite) VALUES
('Détergent multi-surfaces écologique', 'Produit certifié écolabel', 50, 8.50,  'litre'),
('Lingettes microfibres',                'Pack de 20',                120, 12.00, 'pack'),
('Aspirateur pro Karcher',              'Modèle T 7/1',                5, 350.0, 'unité');

-- Contrats (créés par admin id=1)
INSERT INTO contrat (date_debut, date_fin, montant_mensuel, statut, client_id, cree_par_id) VALUES
('2025-01-01', '2025-12-31', 850.00, 'ACTIF', 1, 1),
('2025-03-15', '2026-03-14', 1200.00, 'ACTIF', 3, 1);

-- Interventions (planifiées par admin id=1)
INSERT INTO intervention (date, heure, duree_prevue, description, statut, agent_id, site_id, contrat_id, planifie_par_id) VALUES
('2026-05-18', '08:00', 120, 'Nettoyage hebdomadaire bureaux', 'PLANIFIEE', 1, 1, 1, 1),
('2026-05-19', '14:00', 90,  'Lavage vitres extérieures',      'PLANIFIEE', 3, 1, 1, 1),
('2026-05-20', '06:00', 240, 'Nettoyage approfondi clinique',  'PLANIFIEE', 2, 3, 2, 1);

-- Devis (le 2ème a été traité par admin id=1)
INSERT INTO devis (nom, email, telephone, service, message, statut, traite_par_id) VALUES
('Marie Dubois', 'marie.dubois@email.fr', '0712345678', 'Nettoyage résidentiel', 'Bonjour, je souhaite un devis pour ménage hebdomadaire de mon appartement 80m².', 'EN_ATTENTE', NULL),
('SARL TechCorp','rh@techcorp.fr',       '0198765432', 'Nettoyage de bureaux',   'Demande pour 200m² de bureaux, intervention 2x/semaine.',                       'EN_COURS',    1);

-- Avis clients (validés par admin id=1)
INSERT INTO review (nom, ville, rating, message, valide, client_id, valide_par_id) VALUES
('Société Dupont SAS', 'Paris',       5, 'Service impeccable, équipe ponctuelle et professionnelle.', TRUE, 1, 1),
('Clinique Saint-Louis','Saint-Denis', 5, 'Très satisfaits de la qualité du nettoyage médical.',       TRUE, 3, 1),
('Restaurant Le Bistrot','Neuilly',    4, 'Bon service, juste un petit retard une fois.',             TRUE, 2, 1);

-- Factures (créées par admin id=1)
INSERT INTO facture (numero_facture, montant_ht, montant_ttc, date_echeance, statut, client_id, contrat_id, cree_par_id) VALUES
('FAC-2026-001',  850.00,  1020.00, '2026-06-15', 'IMPAYEE', 1, 1, 1),
('FAC-2026-002', 1200.00,  1440.00, '2026-06-20', 'PAYEE',   3, 2, 1);

-- ──────────────────────────────────────────────
-- 16. VÉRIFICATION
-- ──────────────────────────────────────────────
SELECT 'utilisateur'      AS table_name, COUNT(*) FROM utilisateur
UNION ALL SELECT 'client',          COUNT(*) FROM client
UNION ALL SELECT 'agent',           COUNT(*) FROM agent
UNION ALL SELECT 'site',            COUNT(*) FROM site
UNION ALL SELECT 'produit',         COUNT(*) FROM produit
UNION ALL SELECT 'contrat',         COUNT(*) FROM contrat
UNION ALL SELECT 'intervention',    COUNT(*) FROM intervention
UNION ALL SELECT 'devis',           COUNT(*) FROM devis
UNION ALL SELECT 'review',          COUNT(*) FROM review
UNION ALL SELECT 'facture',         COUNT(*) FROM facture
UNION ALL SELECT 'contact_message', COUNT(*) FROM contact_message;
