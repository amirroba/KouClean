import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      if (email === "admin@kouclean.com" && password === "admin123") {
        localStorage.setItem("role", "admin");
        navigate("/admin");
      } else {
        alert("❌ Identifiants incorrects");
      }

      setLoading(false);
    }, 800);
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>

        {/* HEADER */}
        <h1 style={styles.title}>🔐 Admin Portal</h1>
        <p style={styles.subtitle}>
          Connexion à l’espace administrateur KouClean
        </p>

        {/* FORM */}
        <form onSubmit={handleLogin} style={styles.form}>

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.btn}>
            {loading ? "Connexion..." : "Se connecter"}
          </button>

        </form>

        {/* FOOTER */}
        <p style={styles.footer}>
          Accès réservé aux administrateurs
        </p>

      </div>

    </div>
  );
}

/* 🎨 STYLE MODERNE */
const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "radial-gradient(circle at top,#1e293b,#0f172a)",
    color: "white"
  },

  card: {
    width: "380px",
    padding: "40px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255,255,255,0.1)",
    boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
    textAlign: "center"
  },

  title: {
    marginBottom: "5px"
  },

  subtitle: {
    fontSize: "13px",
    opacity: 0.7,
    marginBottom: "25px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    background: "#0f172a",
    color: "white"
  },

  btn: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(90deg,#22c55e,#16a34a)",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.2s"
  },

  footer: {
    marginTop: "15px",
    fontSize: "12px",
    opacity: 0.5
  }
};