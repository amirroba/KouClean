import { motion } from "framer-motion";

export default function Services() {
  return (
    <div style={styles.page}>

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={styles.header}
      >
        <h1 style={styles.title}>Nos Services</h1>
        <p style={styles.subtitle}>
          Des solutions professionnelles pour un environnement propre et sain
        </p>
      </motion.div>

      {/* GRID */}
      <div style={styles.grid}>
        {services.map((s, i) => (
          <motion.div
            key={i}
            style={styles.card}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 15px 30px rgba(0,0,0,0.15)"
            }}
            transition={{ duration: 0.2 }}
          >
            <div style={styles.icon}>{s.icon}</div>
            <h3 style={styles.cardTitle}>{s.title}</h3>
            <p style={styles.text}>{s.desc}</p>
          </motion.div>
        ))}
      </div>

    </div>
  );
}

const services = [
  {
    icon: "🏢",
    title: "Nettoyage de bureaux",
    desc: "Entretien complet des espaces professionnels pour un environnement propre et productif."
  },
  {
    icon: "🏠",
    title: "Nettoyage maisons",
    desc: "Service de nettoyage pour particuliers avec soin et efficacité."
  },
  {
    icon: "🧽",
    title: "Fin de chantier",
    desc: "Nettoyage après travaux pour rendre les lieux propres et prêts à l’usage."
  },
  {
    icon: "🪟",
    title: "Vitres",
    desc: "Nettoyage professionnel des vitres intérieures et extérieures."
  },
  {
    icon: "🧹",
    title: "Entretien régulier",
    desc: "Contrats de nettoyage hebdomadaire ou mensuel."
  },
];

const styles = {
  page: {
    padding: "60px 20px",
    background: "#f5f7fb",
    minHeight: "100vh",
    fontFamily: "Arial"
  },

  header: {
    textAlign: "center",
    marginBottom: "40px"
  },

  title: {
    fontSize: "36px",
    marginBottom: "10px",
    color: "#111"
  },

  subtitle: {
    color: "#666",
    maxWidth: "600px",
    margin: "0 auto"
  },

  grid: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap"
  },

  card: {
    background: "white",
    width: "260px",
    padding: "25px",
    borderRadius: "15px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  },

  icon: {
    fontSize: "40px",
    marginBottom: "10px"
  },

  cardTitle: {
    marginBottom: "10px",
    fontSize: "18px"
  },

  text: {
    fontSize: "14px",
    color: "#666",
    lineHeight: "1.4"
  }
};