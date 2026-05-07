export default function About() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* HEADER */}
        <h1 style={styles.title}>À propos de KOUCLEAN</h1>

        <p style={styles.subtitle}>
          Votre partenaire de confiance pour un environnement propre, sain et professionnel.
        </p>

        {/* SECTION 1 */}
        <div style={styles.section}>
          <h2 style={styles.h2}>🏢 Qui sommes-nous ?</h2>
          <p>
            KOUCLEAN est une entreprise spécialisée dans le nettoyage professionnel :
            bureaux, industries, résidences et remises en état.
            Nous mettons l’accent sur la qualité, la rapidité et la satisfaction client.
          </p>
        </div>

        {/* SECTION 2 */}
        <div style={styles.section}>
          <h2 style={styles.h2}>🎯 Notre mission</h2>
          <p>
            Offrir un service de nettoyage fiable, efficace et adapté aux besoins
            de chaque client, avec des équipes formées et du matériel professionnel.
          </p>
        </div>

        {/* SECTION 3 */}
        <div style={styles.section}>
          <h2 style={styles.h2}>💡 Nos valeurs</h2>
          <ul>
            <li>✔ Qualité et rigueur</li>
            <li>✔ Respect des délais</li>
            <li>✔ Satisfaction client</li>
            <li>✔ Éco-responsabilité</li>
          </ul>
        </div>

        {/* SECTION 4 */}
        <div style={styles.section}>
          <h2 style={styles.h2}>🚀 Pourquoi nous choisir ?</h2>
          <p>
            Nous combinons expérience, technologie et professionnalisme pour garantir
            des résultats impeccables à chaque intervention.
          </p>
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
    marginBottom: "30px",
    fontSize: "16px"
  },

  section: {
    marginBottom: "25px",
    lineHeight: "1.6"
  },

  h2: {
    marginBottom: "8px",
    color: "#38bdf8"
  }
};