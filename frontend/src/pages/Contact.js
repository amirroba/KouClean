import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // "success" | "error" | null
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom: form.name, email: form.email, message: form.message })
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>

      {/* BACKGROUND GLOW */}
      <div style={styles.glow1}></div>
      <div style={styles.glow2}></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={styles.card}
      >

        {/* HEADER */}
        <h1 style={styles.title}>Contactez-nous</h1>
        <p style={styles.subtitle}>
          Une question ? Un devis ? On vous répond rapidement ⚡
        </p>

        <div style={styles.grid}>

          {/* INFOS */}
          <div style={styles.infoBox}>
            <h2 style={styles.h2}>📍 Informations</h2>

            <p>📧 contact@kouclean.fr</p>
            <p>📞 06 00 00 00 00</p>
            <p>📍 Paris & Île-de-France</p>

            <div style={styles.badge}>
              ⚡ Réponse sous 24h
            </div>
          </div>

          {/* FORM */}
          <div style={styles.formBox}>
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
                placeholder="Votre message..."
                value={form.message}
                onChange={handleChange}
                style={styles.textarea}
                required
              />

              {status === "success" && (
                <p style={styles.msgSuccess}>Message envoyé ! Nous vous répondrons sous 24h.</p>
              )}
              {status === "error" && (
                <p style={styles.msgError}>Une erreur est survenue. Veuillez réessayer.</p>
              )}

              <button type="submit" style={styles.button} disabled={loading}>
                {loading ? "Envoi en cours..." : "Envoyer 🚀"}
              </button>

            </form>
          </div>

        </div>

      </motion.div>
    </div>
  );
}

/* 🎨 STYLE PREMIUM MODERNE */
const styles = {

  page: {
    minHeight: "100vh",
    padding: "120px 20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#0b1220",
    position: "relative",
    overflow: "hidden"
  },

  glow1: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(56,189,248,0.25), transparent 60%)",
    top: "-150px",
    left: "-150px",
    filter: "blur(50px)"
  },

  glow2: {
    position: "absolute",
    width: "500px",
    height: "500px",
    background: "radial-gradient(circle, rgba(168,85,247,0.25), transparent 60%)",
    bottom: "-150px",
    right: "-150px",
    filter: "blur(50px)"
  },

  card: {
    maxWidth: "1000px",
    width: "100%",
    padding: "40px",
    borderRadius: "24px",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "white",
    boxShadow: "0 30px 80px rgba(0,0,0,0.6)"
  },

  title: {
    fontSize: "40px",
    fontWeight: "800",
    background: "linear-gradient(90deg,#38bdf8,#a855f7,#22c55e)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "10px"
  },

  subtitle: {
    opacity: 0.75,
    marginBottom: "30px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px"
  },

  infoBox: {
    padding: "20px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)"
  },

  formBox: {
    padding: "20px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)"
  },

  h2: {
    marginBottom: "12px",
    color: "#38bdf8"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(0,0,0,0.3)",
    color: "white",
    outline: "none"
  },

  textarea: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid rgba(255,255,255,0.1)",
    background: "rgba(0,0,0,0.3)",
    color: "white",
    minHeight: "120px",
    outline: "none"
  },

  button: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    background: "linear-gradient(90deg,#38bdf8,#a855f7)",
    color: "white",
    transition: "0.3s"
  },

  badge: {
    marginTop: "15px",
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: "999px",
    background: "rgba(34,197,94,0.15)",
    color: "#22c55e",
    fontSize: "12px"
  },

  msgSuccess: {
    padding: "10px 14px",
    borderRadius: "10px",
    background: "rgba(34,197,94,0.15)",
    color: "#22c55e",
    fontSize: "14px"
  },

  msgError: {
    padding: "10px 14px",
    borderRadius: "10px",
    background: "rgba(239,68,68,0.15)",
    color: "#f87171",
    fontSize: "14px"
  }
};