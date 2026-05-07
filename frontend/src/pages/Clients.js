export default function Clients() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* HEADER */}
        <h1 style={styles.title}>Nos clients</h1>

        <p style={styles.subtitle}>
          Ils nous font confiance pour un nettoyage impeccable et professionnel.
        </p>

        {/* TÉMOIGNAGES */}
        <div style={styles.section}>
          <h2 style={styles.h2}>⭐ Témoignages</h2>

          <div style={styles.testimonial}>
            <p>"Service impeccable, équipe très professionnelle."</p>
            <span>— Marie, Paris</span>
          </div>

          <div style={styles.testimonial}>
            <p>"Résultat parfait, rapide et efficace."</p>
            <span>— Karim, Boulogne</span>
          </div>

          <div style={styles.testimonial}>
            <p>"Je recommande à 100%, appartement comme neuf."</p>
            <span>— Sophie, Issy</span>
          </div>
        </div>

        {/* TYPES CLIENTS */}
        <div style={styles.section}>
          <h2 style={styles.h2}>👥 Nos clients</h2>
          <ul>
            <li>✔ Particuliers</li>
            <li>✔ Entreprises</li>
            <li>✔ Airbnb</li>
            <li>✔ Commerces</li>
          </ul>
        </div>

        {/* STATS */}
        <div style={styles.section}>
          <h2 style={styles.h2}>📊 Nos chiffres</h2>

          <div style={styles.stats}>
            <div style={styles.statBox}>
              <h3>+50</h3>
              <p>Clients satisfaits</p>
            </div>

            <div style={styles.statBox}>
              <h3>100%</h3>
              <p>Satisfaction</p>
            </div>

            <div style={styles.statBox}>
              <h3>24h</h3>
              <p>Intervention</p>
            </div>
          </div>
        </div>

        {/* AVANT / APRÈS */}
        <div style={styles.section}>
          <h2 style={styles.h2}>✨ Avant / Après</h2>

          <div style={styles.gallery}>

            <div style={styles.imageCard}>
              <img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952" style={styles.image}/>
              <span style={styles.label}>Avant</span>
            </div>

            <div style={styles.imageCard}>
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" style={styles.image}/>
              <span style={styles.labelAfter}>Après</span>
            </div>

            <div style={styles.imageCard}>
              <img src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac" style={styles.image}/>
              <span style={styles.label}>Avant</span>
            </div>

            <div style={styles.imageCard}>
              <img src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0" style={styles.image}/>
              <span style={styles.labelAfter}>Après</span>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div style={styles.cta}>
          <h2>Rejoignez nos clients satisfaits</h2>
          <button style={styles.button}>Demander un devis</button>
        </div>

      </div>
    </div>
  );
}

/* 🎨 STYLE PREMIUM */
const styles = {
  page: {
    minHeight: "100vh",
    padding: "100px 20px",
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    maxWidth: "900px",
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "20px",
    padding: "40px",
    color: "white",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)"
  },

  title: {
    fontSize: "34px",
    marginBottom: "10px",
    background: "linear-gradient(90deg,#38bdf8,#a855f7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
  },

  subtitle: {
    opacity: 0.75,
    marginBottom: "30px"
  },

  section: {
    marginBottom: "30px"
  },

  h2: {
    marginBottom: "10px",
    color: "#38bdf8"
  },

  testimonial: {
    background: "rgba(255,255,255,0.05)",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "10px",
    border: "1px solid rgba(255,255,255,0.08)"
  },

  stats: {
    display: "flex",
    gap: "15px",
    flexWrap: "wrap"
  },

  statBox: {
    flex: 1,
    minWidth: "120px",
    background: "rgba(255,255,255,0.05)",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center"
  },

  gallery: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px"
  },

  imageCard: {
    position: "relative",
    overflow: "hidden",
    borderRadius: "12px"
  },

  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    transition: "0.3s"
  },

  label: {
    position: "absolute",
    top: "10px",
    left: "10px",
    background: "#ef4444",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "12px"
  },

  labelAfter: {
    position: "absolute",
    top: "10px",
    left: "10px",
    background: "#22c55e",
    padding: "5px 10px",
    borderRadius: "6px",
    fontSize: "12px"
  },

  cta: {
    textAlign: "center",
    marginTop: "40px"
  },

  button: {
    marginTop: "15px",
    padding: "12px 25px",
    fontSize: "16px",
    background: "linear-gradient(90deg,#38bdf8,#a855f7)",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer"
  }
};