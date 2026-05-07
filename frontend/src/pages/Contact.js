import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message envoyé !");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* HEADER */}
        <h1 style={styles.title}>Contactez-nous</h1>
        <p style={styles.subtitle}>
          Un besoin ? Une question ? Demandez votre devis gratuitement.
        </p>

        {/* INFOS */}
        <div style={styles.section}>
          <h2 style={styles.h2}>📍 Informations</h2>
          <p>📧 contact@kouclean.fr</p>
          <p>📞 06 00 00 00 00</p>
          <p>📍 Paris et Île-de-France</p>
        </div>

        {/* FORMULAIRE */}
        <div style={styles.section}>
          <h2 style={styles.h2}>✉️ Envoyer un message</h2>

          <form onSubmit={handleSubmit} style={styles.form}>

            <input
              type="text"
              name="name"
              placeholder="Votre nom"
              value={form.name}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Votre email"
              value={form.email}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <textarea
              name="message"
              placeholder="Votre message"
              value={form.message}
              onChange={handleChange}
              style={styles.textarea}
              required
            />

            <button type="submit" style={styles.button}>
              Envoyer
            </button>

          </form>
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
    maxWidth: "800px",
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

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    outline: "none"
  },

  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(255,255,255,0.05)",
    color: "white",
    minHeight: "120px",
    outline: "none"
  },

  button: {
    marginTop: "10px",
    padding: "12px",
    fontSize: "16px",
    background: "linear-gradient(90deg,#38bdf8,#a855f7)",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    transition: "0.3s"
  }
};