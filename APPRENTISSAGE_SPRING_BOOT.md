# Guide d'apprentissage Spring Boot — Projet Propre & Confort
> Amir Roba — M1 Informatique UBO — Stage 2026
> Tous les exemples viennent de TON propre code.

---

## C'est quoi Spring Boot en une phrase ?

Spring Boot est un framework Java qui te permet de créer une API REST
(un serveur qui répond à des requêtes HTTP) sans configuration complexe.
React envoie une requête → Spring Boot la reçoit, parle à PostgreSQL, et répond.

```
React (navigateur)
    │  axios.get("http://localhost:8080/agents")
    ▼
Spring Boot (port 8080)
    │  AgentController reçoit → appelle AgentRepository
    ▼
PostgreSQL (port 5432)
    │  SELECT * FROM agent
    ▼
Spring Boot renvoie JSON
    ▼
React affiche les données
```

---

## Les 4 couches de ton projet

```
┌──────────────────────────────────────────────────┐
│  1. ENTITY       → représente une table en BDD   │
│  2. REPOSITORY   → parle à la BDD (SQL auto)     │
│  3. CONTROLLER   → reçoit les requêtes HTTP      │
│  4. application.properties → configuration       │
└──────────────────────────────────────────────────┘
```

---

## COUCHE 1 — L'Entité (Entity)

Une entité = une table dans PostgreSQL.
Chaque attribut = une colonne.

### Ton code : Agent.java

```java
@Entity          // Dit à Spring : "cette classe = une table en BDD"
@Data            // Lombok : génère automatiquement getters, setters, toString
public class Agent {

    @Id                                          // Clé primaire
    @GeneratedValue(strategy = GenerationType.IDENTITY)  // Auto-incrément (1, 2, 3...)
    private Long id;

    private String nom;        // colonne "nom" dans la table
    private String prenom;     // colonne "prenom"
    private String email;      // colonne "email"
    private String telephone;  // colonne "telephone"
}
```

**Ce que Spring fait automatiquement :**
PostgreSQL créera cette table :
```sql
CREATE TABLE agent (
    id       BIGSERIAL PRIMARY KEY,
    nom      VARCHAR(255),
    prenom   VARCHAR(255),
    email    VARCHAR(255),
    telephone VARCHAR(255)
);
```
Tu n'écris JAMAIS ce SQL toi-même. Spring le génère grâce à `@Entity`.

---

### Entité avec relation : Intervention.java

```java
@Entity
@Data
public class Intervention {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String date;
    private String heure;
    private String statut;

    @ManyToOne          // Plusieurs interventions → un même site
    private Site site;

    @ManyToOne          // Plusieurs interventions → un même agent
    private Agent agent;
}
```

**Ce que @ManyToOne signifie :**
```
Agent         Intervention
┌──────┐      ┌─────────────────┐
│ id:1 │◄─────│ agent_id: 1     │
│ Jean │      │ date: 2026-05-11│
└──────┘      └─────────────────┘
              ┌─────────────────┐
              │ agent_id: 1     │  ← le même Jean peut avoir
              │ date: 2026-05-12│    plusieurs interventions
              └─────────────────┘
```

En SQL ça donne une colonne `agent_id` (clé étrangère) dans la table `intervention`.
Spring gère ça tout seul grâce à `@ManyToOne`.

---

### Entité avancée : Devis.java

```java
@Entity
public class Devis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;
    private String email;
    private String service;

    @Column(length = 2000)   // Texte long (par défaut VARCHAR = 255 max)
    private String message;

    private String statut;
    private LocalDateTime createdAt;

    @PrePersist              // Exécuté JUSTE AVANT l'INSERT en BDD
    public void init() {
        if (this.statut == null) {
            this.statut = "EN_ATTENTE";   // valeur par défaut
        }
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();  // horodatage automatique
        }
    }
}
```

`@PrePersist` = un hook qui s'exécute avant la sauvegarde.
Tu n'as pas besoin d'envoyer `statut` depuis React, Spring le met tout seul.

---

## COUCHE 2 — Le Repository

Le repository = ton accès à la BDD. Tu n'écris presque pas de SQL.
Spring Data JPA génère les requêtes pour toi.

### Ton code : AgentRepository.java

```java
public interface AgentRepository extends JpaRepository<Agent, Long> {
    // C'est tout. C'est vraiment tout.
}
```

Ce fichier vide te donne GRATUITEMENT :
```java
agentRepository.findAll()           // SELECT * FROM agent
agentRepository.findById(1L)        // SELECT * FROM agent WHERE id = 1
agentRepository.save(agent)         // INSERT ou UPDATE automatique
agentRepository.deleteById(1L)      // DELETE FROM agent WHERE id = 1
agentRepository.count()             // SELECT COUNT(*) FROM agent
```

**Le <Agent, Long> signifie :**
- `Agent` = le type d'objet géré
- `Long` = le type de l'id (ta clé primaire est un Long)

---

### Requête personnalisée (bonus)

Si tu veux chercher un agent par email :
```java
public interface AgentRepository extends JpaRepository<Agent, Long> {
    // Spring lit le nom de la méthode et génère le SQL !
    List<Agent> findByEmail(String email);
    List<Agent> findByNomContaining(String nom);
    List<Agent> findByNomAndPrenom(String nom, String prenom);
}
```

Spring traduit `findByEmail` → `SELECT * FROM agent WHERE email = ?`
Automatiquement. Pas de SQL à écrire.

---

## COUCHE 3 — Le Controller

Le controller = la porte d'entrée de ton API.
Il reçoit les requêtes HTTP de React et renvoie du JSON.

### Ton code : AgentController.java — annoté et expliqué

```java
@RestController                           // 1. Dit : "je réponds du JSON"
@RequestMapping("/agents")                // 2. Toutes mes routes commencent par /agents
@CrossOrigin(origins = "http://localhost:3000")  // 3. Autorise React (port 3000) à appeler
public class AgentController {

    @Autowired                            // 4. Spring injecte le repository automatiquement
    private AgentRepository agentRepository;

    // ── GET ALL ──────────────────────────────────────────────────────
    @GetMapping                           // HTTP GET /agents
    public List<Agent> getAllAgents() {
        return agentRepository.findAll(); // → SQL : SELECT * FROM agent
    }

    // ── GET ONE ──────────────────────────────────────────────────────
    @GetMapping("/{id}")                  // HTTP GET /agents/42
    public Agent getAgentById(@PathVariable Long id) {
        // @PathVariable récupère le "42" dans l'URL
        return agentRepository.findById(id).orElse(null);
    }

    // ── CREATE ───────────────────────────────────────────────────────
    @PostMapping                          // HTTP POST /agents
    public Agent createAgent(@RequestBody Agent agent) {
        // @RequestBody lit le JSON envoyé par React et le convertit en objet Agent
        return agentRepository.save(agent); // → SQL : INSERT INTO agent...
    }

    // ── UPDATE ───────────────────────────────────────────────────────
    @PutMapping("/{id}")                  // HTTP PUT /agents/42
    public Agent updateAgent(@PathVariable Long id, @RequestBody Agent agentDetails) {
        Agent agent = agentRepository.findById(id).orElse(null);
        if (agent != null) {
            agent.setNom(agentDetails.getNom());       // modifie les champs
            agent.setPrenom(agentDetails.getPrenom());
            agent.setEmail(agentDetails.getEmail());
            agent.setTelephone(agentDetails.getTelephone());
            return agentRepository.save(agent);        // → SQL : UPDATE agent SET...
        }
        return null;
    }

    // ── DELETE ───────────────────────────────────────────────────────
    @DeleteMapping("/{id}")               // HTTP DELETE /agents/42
    public void deleteAgent(@PathVariable Long id) {
        agentRepository.deleteById(id);   // → SQL : DELETE FROM agent WHERE id = 42
    }
}
```

---

### Les annotations clés résumées

| Annotation | Rôle |
|---|---|
| `@RestController` | Cette classe gère des requêtes HTTP et renvoie du JSON |
| `@RequestMapping("/agents")` | Préfixe de toutes les routes de ce controller |
| `@CrossOrigin(...)` | Autorise les appels depuis React (CORS) |
| `@Autowired` | Spring injecte automatiquement le repository |
| `@GetMapping` | Répond aux requêtes HTTP GET |
| `@PostMapping` | Répond aux requêtes HTTP POST |
| `@PutMapping("/{id}")` | Répond aux requêtes HTTP PUT avec un id dans l'URL |
| `@DeleteMapping("/{id}")` | Répond aux requêtes HTTP DELETE |
| `@PathVariable` | Récupère une valeur dans l'URL (`/agents/42` → id = 42) |
| `@RequestBody` | Lit le JSON du corps de la requête et le convertit en objet Java |
| `@RequestParam` | Récupère un paramètre de query string (`?statut=VALIDE`) |

---

### Exemple du DevisController : @RequestParam

```java
// HTTP PUT /devis/5/statut?statut=VALIDE
@PutMapping("/{id}/statut")
public Devis updateStatut(@PathVariable Long id, @RequestParam String statut) {
    //                                            ↑ récupère ?statut=VALIDE
    Devis d = repository.findById(id).orElse(null);
    if (d != null) {
        d.setStatut(statut);
        return repository.save(d);
    }
    return null;
}
```

Côté React, tu appelles :
```js
axios.put(`http://localhost:8080/devis/${id}/statut?statut=VALIDE`)
//                                                  ↑ @RequestParam récupère ça
```

---

## COUCHE 4 — application.properties

```properties
# URL de connexion PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/nettoyage_db

# Identifiants PostgreSQL
spring.datasource.username=postgres
spring.datasource.password=admin123

# "create" = supprime et recrée les tables au démarrage (pratique en dev)
# Attention : en production, mettre "update" pour ne pas perdre les données
spring.jpa.hibernate.ddl-auto=create

# Affiche les requêtes SQL dans la console (utile pour déboguer)
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

**Les valeurs de ddl-auto :**
| Valeur | Comportement |
|---|---|
| `create` | Supprime et recrée les tables à chaque démarrage |
| `update` | Ajoute les colonnes manquantes sans supprimer les données |
| `validate` | Vérifie que le schéma correspond aux entités, ne modifie rien |
| `none` | Ne touche pas à la BDD |

---

## Le flux complet — de React à PostgreSQL

Quand React envoie un devis :

```
// React — Devis.js
axios.post("http://localhost:8080/devis", {
    nom: "Dupont",
    email: "dupont@mail.com",
    service: "Bureaux",
    message: "Nettoyage hebdomadaire"
})
```

**Étape 1 — Spring reçoit la requête**
```
HTTP POST /devis
Body: { "nom": "Dupont", "email": "...", ... }
```

**Étape 2 — @RequestBody convertit le JSON en objet Java**
```java
@PostMapping
public Devis create(@RequestBody Devis devis) {
    // devis.getNom()    → "Dupont"
    // devis.getEmail()  → "dupont@mail.com"
    // devis.getStatut() → null (pas encore défini)
```

**Étape 3 — @PrePersist complète l'objet**
```java
public void init() {
    this.statut = "EN_ATTENTE";           // ajouté automatiquement
    this.createdAt = LocalDateTime.now(); // ajouté automatiquement
}
```

**Étape 4 — repository.save() insère en BDD**
```sql
INSERT INTO devis (nom, email, service, message, statut, created_at)
VALUES ('Dupont', 'dupont@mail.com', 'Bureaux', '...', 'EN_ATTENTE', NOW());
```

**Étape 5 — Spring renvoie l'objet sauvegardé en JSON**
```json
{
  "id": 7,
  "nom": "Dupont",
  "email": "dupont@mail.com",
  "service": "Bureaux",
  "message": "Nettoyage hebdomadaire",
  "statut": "EN_ATTENTE",
  "createdAt": "2026-05-11T10:30:00"
}
```

**Étape 6 — React affiche la confirmation**
```js
setSuccess("✅ Demande envoyée avec succès !");
```

---

## Ce qui manque dans ton projet (à faire)

### 1. SiteController (exemple à créer)

```java
@RestController
@RequestMapping("/sites")
@CrossOrigin(origins = "http://localhost:3000")
public class SiteController {

    @Autowired
    private SiteRepository siteRepository;

    @GetMapping
    public List<Site> getAll() {
        return siteRepository.findAll();
    }

    @PostMapping
    public Site create(@RequestBody Site site) {
        return siteRepository.save(site);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        siteRepository.deleteById(id);
    }
}
```

### 2. FactureController (avec génération future)

```java
@RestController
@RequestMapping("/factures")
@CrossOrigin(origins = "http://localhost:3000")
public class FactureController {

    @Autowired
    private FactureRepository factureRepository;

    @GetMapping
    public List<Facture> getAll() {
        return factureRepository.findAll();
    }

    @PostMapping
    public Facture create(@RequestBody Facture facture) {
        return factureRepository.save(facture);
    }

    // À venir : @GetMapping("/{id}/pdf") → génération PDF
}
```

### 3. Spring Security (authentification réelle — à venir)

Actuellement ton login est hardcodé dans React :
```js
// Login.js — VERSION PROVISOIRE (à remplacer)
if (email === "admin@kouclean.com" && password === "admin123") {
    localStorage.setItem("role", "admin");
}
```

Avec Spring Security, ça deviendra :
```
React → POST /auth/login { email, password }
         ↓
Spring vérifie en BDD
         ↓
Renvoie un token JWT
         ↓
React stocke le token et l'envoie dans chaque requête
```

---

## Questions types à la réunion — avec tes réponses

**Q : Pourquoi Spring Boot et pas Node.js ?**
> "Spring Boot est imposé dans la convention de stage. De plus, il offre une intégration native avec JPA et PostgreSQL, ce qui accélère la modélisation de la BDD."

**Q : C'est quoi JPA ?**
> "JPA est une spécification Java pour mapper des objets Java sur des tables SQL. Hibernate en est l'implémentation. Spring Data JPA me permet de ne jamais écrire de SQL manuellement pour les opérations de base."

**Q : Pourquoi @CrossOrigin ?**
> "Par sécurité, les navigateurs bloquent les requêtes vers un domaine différent (React tourne sur :3000, Spring sur :8080). @CrossOrigin dit à Spring d'ajouter l'en-tête HTTP `Access-Control-Allow-Origin` pour autoriser React."

**Q : Différence entre @PathVariable et @RequestParam ?**
> "@PathVariable récupère une valeur dans le chemin de l'URL : `/agents/42` → id=42. @RequestParam récupère un paramètre après `?` : `/devis/5/statut?statut=VALIDE` → statut='VALIDE'."

**Q : Que fait @PrePersist ?**
> "C'est un callback JPA exécuté automatiquement juste avant qu'Hibernate insère l'objet en BDD. Je l'utilise pour initialiser le statut à EN_ATTENTE et enregistrer la date de création sans que React ait à les envoyer."

---

## Résumé visuel de l'architecture complète

```
┌─────────────────────────────────────────────────────────┐
│                    REACT (port 3000)                    │
│  Home · Services · Devis · Contact · Admin Dashboard    │
│              axios.get/post/put/delete                  │
└────────────────────────┬────────────────────────────────┘
                         │  HTTP + JSON
┌────────────────────────▼────────────────────────────────┐
│               SPRING BOOT (port 8080)                   │
│                                                         │
│  @RestController  @CrossOrigin  @RequestMapping         │
│                                                         │
│  AgentController     → /agents                          │
│  ClientController    → /clients                         │
│  InterventionController → /interventions                │
│  DevisController     → /devis                           │
│  [à créer] SiteController, FactureController...         │
│                                                         │
│  @Autowired → Repository → JPA / Hibernate              │
└────────────────────────┬────────────────────────────────┘
                         │  SQL
┌────────────────────────▼────────────────────────────────┐
│               POSTGRESQL (port 5432)                    │
│  Tables : agent · client · site · intervention          │
│           contrat · facture · produit · devis           │
└─────────────────────────────────────────────────────────┘
```

---

*Fichier créé le 11 mai 2026 — à consulter avant la réunion et pendant le développement*
