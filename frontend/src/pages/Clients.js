import { color, motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" }
  })
};

export default function Clients() {
  return (
    <div style={styles.page}>

      <div style={styles.card}>

        {/* HEADER */}
        <motion.h1 custom={0} variants={fadeUp} initial="hidden" animate="show" style={styles.title}>
          Nos clients
        </motion.h1>

        <motion.p custom={1} variants={fadeUp} initial="hidden" animate="show" style={styles.subtitle}>
          Ils nous font confiance pour un nettoyage impeccable et professionnel.
        </motion.p>

        {/* TESTIMONIALS */}
        <div style={styles.section}>
          <h2 style={{ ...styles.h2, color: "#38bdf8" }}>⭐ Témoignages</h2>

          {[
            ["Service impeccable, équipe très professionnelle.", "Marie, Paris"],
            ["Résultat parfait, rapide et efficace.", "Karim, Boulogne"],
            ["Appartement comme neuf, je recommande à 100%.", "Sophie, Issy"]
          ].map((t, i) => (
            <motion.div
              key={i}
              custom={i + 2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              whileHover={{ scale: 1.02 }}
              style={styles.testimonial}
            >
              <p>“{t[0]}”</p>
              <span style={{ opacity: 0.7 }}>— {t[1]}</span>
            </motion.div>
          ))}
        </div>

        {/* STATS */}
        <div style={styles.section}>
          <h2 style={{ ...styles.h2, color: "#a855f7" }}>📊 Nos chiffres</h2>

          <div style={styles.stats}>
            {[
              ["50+", "Clients satisfaits"],
              ["100%", "Satisfaction"],
              ["24h", "Intervention"]
            ].map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                style={styles.statBox}
              >
                <h3 style={styles.statNumber}>{s[0]}</h3>
                <p>{s[1]}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* BEFORE / AFTER */}
        <div style={styles.section}>
          <h2 style={{ ...styles.h2, color: "#22c55e" }}>✨ Avant / Après</h2>

          <div style={styles.gallery}>

            {[
              ["https://images.unsplash.com/photo-1581578731548-c64695cc6952", "Avant", "#ef4444"],
              ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c", "Après", "#22c55e"],
              ["https://images.unsplash.com/photo-1527515637462-cff94eecc1ac", "Avant", "#ef4444"],
              ["https://images.unsplash.com/photo-1560185007-cde436f6a4d0", "Après", "#22c55e"]
            ].map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                style={styles.imageCard}
              >
                <img src={img[0]} style={styles.image} />
                <span style={{ ...styles.label, background: img[2] }}>
                  {img[1]}
                </span>
              </motion.div>
            ))}

          </div>
        </div>

        {/* CTA */}
        <motion.div whileHover={{ scale: 1.03 }} style={styles.cta}>
          <h2>Rejoignez nos clients satisfaits</h2>
          <button style={styles.button}>Demander un devis</button>
        </motion.div>

      </div>
    </div>
  );
}

/* 🎨 STYLE CLEAN + PREMIUM */
const styles = {

  page: {
    minHeight: "100vh",
    padding: "100px 20px",
    background: "#0b1220",
    display: "flex",
    justifyContent: "center"
  },

  card: {
    maxWidth: "950px",
    width: "100%",
    color: "white"
  },

  title: {
    fontSize: "38px",
    fontWeight: "800",
    marginBottom: "10px",
    background: "linear-gradient(90deg,#38bdf8,#a855f7,#22c55e)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },

  subtitle: {
    opacity: 0.7,
    marginBottom: "40px"
  },

  section: {
    marginBottom: "35px"
  },

  h2: {
    marginBottom: "12px",
    fontSize: "18px",
    
  },

  testimonial: {
    background: "rgba(255,255,255,0.04)",
    padding: "16px",
    borderRadius: "14px",
    marginBottom: "10px",
    border: "1px solid rgba(255,255,255,0.08)",
    transition: "0.3s"
  },

  stats: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap"
  },

  statBox: {
    flex: 1,
    minWidth: "140px",
    background: "rgba(255,255,255,0.04)",
    padding: "20px",
    borderRadius: "14px",
    textAlign: "center",
    border: "1px solid rgba(255,255,255,0.08)"
  },

  statNumber: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#fff"
  },

  gallery: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px"
  },

  imageCard: {
    position: "relative",
    borderRadius: "14px",
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.08)"
  },

  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover"
  },

  label: {
    position: "absolute",
    top: "10px",
    left: "10px",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    color: "white"
  },

  cta: {
    marginTop: "40px",
    textAlign: "center",
    padding: "25px",
    borderRadius: "16px",
    background: "rgba(235, 242, 245, 0.08)",
    border: "1px solid rgba(177, 182, 184, 0.2)"
  },

  button: {
    marginTop: "12px",
    padding: "12px 22px",
    background: "linear-gradient(90deg,#38bdf8,#a855f7)",
    border: "none",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer"
  }
};