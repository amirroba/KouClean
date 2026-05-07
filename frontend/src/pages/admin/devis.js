import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDevis() {
  const [devis, setDevis] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // 🔐 sécurité admin
  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  // 📦 load devis
  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:8080/devis");
        setDevis(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.log(err);
        setDevis([]);
      }
    };

    load();
  }, []);

  // 🗑 delete
  const deleteDevis = async (id) => {
    await axios.delete(`http://localhost:8080/devis/${id}`);
    setDevis((prev) => prev.filter((d) => d.id !== id));
  };

  // ✅ update statut
  const updateStatut = async (id, statut) => {
    await axios.put(
      `http://localhost:8080/devis/${id}/statut?statut=${statut}`
    );

    setDevis((prev) =>
      prev.map((d) => (d.id === id ? { ...d, statut } : d))
    );
  };

  // 🔍 filter
  const filtered = devis.filter((d) => {
    const text = search.toLowerCase();

    return (
      (d.nom || "").toLowerCase().includes(text) ||
      (d.email || "").toLowerCase().includes(text) ||
      (d.service || "").toLowerCase().includes(text)
    );
  });

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h1 style={styles.title}>📩 Gestion des devis</h1>

        {/* SEARCH */}
        <input
          placeholder="🔍 Recherche devis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        {/* TABLE */}
        <div style={styles.table}>
          {filtered.map((d) => (
            <div key={d.id} style={styles.row}>

              <div>
                <b>{d.nom}</b>
                <div style={styles.small}>{d.email}</div>
              </div>

              <div>{d.service}</div>

              <div style={styles.message}>{d.message}</div>

              <span
                style={{
                  ...styles.badge,
                  background:
                    d.statut === "VALIDE"
                      ? "#22c55e"
                      : d.statut === "REFUSE"
                      ? "#ef4444"
                      : "#f59e0b"
                }}
              >
                {d.statut}
              </span>

              <div style={styles.actions}>
                <button onClick={() => updateStatut(d.id, "VALIDE")}>
                  ✔
                </button>
                <button onClick={() => updateStatut(d.id, "REFUSE")}>
                  ✖
                </button>
                <button onClick={() => deleteDevis(d.id)}>
                  🗑
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

/* 🎨 STYLE PRO */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    color: "white",
    padding: "40px"
  },

  container: {
    maxWidth: "1100px",
    margin: "auto"
  },

  title: {
    marginBottom: "20px",
    color: "#9a9696"
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    marginBottom: "20px"
  },

  table: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  row: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 2fr 120px 120px",
    padding: "15px",
    background: "rgba(255,255,255,0.05)",
    borderRadius: "10px",
    alignItems: "center"
  },

  message: {
    fontSize: "13px",
    opacity: 0.8
  },

  small: {
    fontSize: "12px",
    opacity: 0.6
  },

  badge: {
    padding: "5px 10px",
    borderRadius: "8px",
    color: "white",
    textAlign: "center",
    fontSize: "12px"
  },

  actions: {
    display: "flex",
    gap: "5px"
  }
};