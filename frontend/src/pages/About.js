import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" }
  })
};

const hover = {
  scale: 1.02,
  transition: { duration: 0.3 }
};

export default function About() {
  return (
    <div style={styles.page}>

      <div style={styles.glow1} />
      <div style={styles.glow2} />

      <motion.div initial="hidden" animate="show" style={styles.card}>

        {/* TITLE */}
        <motion.h1 custom={0} variants={fadeUp} style={styles.title}>
          À propos de KOUCLEAN
        </motion.h1>

        <motion.p custom={1} variants={fadeUp} style={styles.subtitle}>
          Nettoyage professionnel moderne pour entreprises, industries et résidences.
        </motion.p>

        {/* QUI SOMMES-NOUS */}
        <motion.div custom={2} variants={fadeUp} whileHover={hover} style={styles.row}>
          <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952" style={styles.image} />
          <div style={styles.textBox}>
            <h2 style={{ ...styles.h2, color: "#38bdf8" }}>🏢 Qui sommes-nous</h2>
            <p>KOUCLEAN est une entreprise spécialisée dans le nettoyage professionnel avec une approche moderne et efficace.</p>
          </div>
        </motion.div>

        {/* MISSION */}
        <motion.div custom={3} variants={fadeUp} whileHover={hover} style={{ ...styles.row, flexDirection: "row-reverse" }}>
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" style={styles.image} />
          <div style={styles.textBox}>
            <h2 style={{ ...styles.h2, color: "#a855f7" }}>🎯 Notre mission</h2>
            <p>Fournir un service fiable et rapide avec des standards élevés adaptés à chaque client.</p>
          </div>
        </motion.div>

        {/* VALEURS */}
        <motion.div custom={4} variants={fadeUp} whileHover={hover} style={styles.row}>
          <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80" style={styles.image} />
          <div style={styles.textBox}>
            <h2 style={{ ...styles.h2, color: "#22c55e" }}>💡 Nos valeurs</h2>
            <ul>
              <li>Qualité premium</li>
              <li>Respect des délais</li>
              <li>Professionnalisme</li>
              <li>Éco-responsabilité</li>
            </ul>
          </div>
        </motion.div>

        {/* WHY US */}
        <motion.div
          custom={5}
          variants={fadeUp}
          whileHover={{ scale: 1.03 }}
          style={styles.highlight}
        >
          <h2 style={{ ...styles.h2, color: "#fbbf24" }}>🚀 Pourquoi nous choisir</h2>
          <p>
            Une équipe formée, des outils modernes et une exigence qualité
            digne des standards les plus élevés.
          </p>
        </motion.div>

      </motion.div>
    </div>
  );
}

/* 🎨 STYLE */
const styles = {

  page: {
    minHeight: "100vh",
    padding: "120px 20px",
    background: "#0b1220",
    display: "flex",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden"
  },

  glow1: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(56,189,248,0.2), transparent 60%)",
    top: "-150px",
    left: "-150px",
    filter: "blur(40px)"
  },

  glow2: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(168,85,247,0.2), transparent 60%)",
    bottom: "-150px",
    right: "-150px",
    filter: "blur(40px)"
  },

  card: {
    maxWidth: "1000px",
    width: "100%",
    color: "white",
    zIndex: 2
  },

  title: {
    fontSize: "42px",
    fontWeight: "800",
    marginBottom: "10px",
    background: "linear-gradient(90deg,#38bdf8,#a855f7,#22c55e)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },

  subtitle: {
    opacity: 0.7,
    marginBottom: "50px"
  },

  row: {
    display: "flex",
    gap: "24px",
    alignItems: "center",
    marginBottom: "40px",
    flexWrap: "wrap",
    transition: "0.3s"
  },

  image: {
    width: "420px",
    height: "260px",
    objectFit: "cover",
    borderRadius: "16px",
    border: "1px solid rgba(255,255,255,0.1)"
  },

  textBox: {
    flex: 1,
    minWidth: "280px"
  },

  h2: {
    marginBottom: "10px",
    fontSize: "18px",
    transition: "0.3s"
  },

  highlight: {
    padding: "24px",
    borderRadius: "16px",
    background: "rgba(56,189,248,0.08)",
    border: "1px solid rgba(56,189,248,0.2)",
    transition: "0.3s"
  }
};