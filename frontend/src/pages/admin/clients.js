import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  // 🔐 sécurité admin
  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // 📦 load clients
  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:8080/clients");
        setClients(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.log(err);
        setClients([]);
      }
    };

    load();
  }, []);

  // 🗑 delete client
  const deleteClient = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/clients/${id}`);
      setClients((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  // 🔍 filter
  const filtered = clients.filter((c) => {
    const text = search.toLowerCase();

    return (
      (c.nom || "").toLowerCase().includes(text) ||
      (c.email || "").toLowerCase().includes(text) ||
      (c.telephone || "").toLowerCase().includes(text)
    );
  });

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <h1 style={styles.title}>👥 Gestion des clients</h1>

        {/* SEARCH */}
        <input
          placeholder="🔍 Recherche client..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        {/* TABLE */}
        <div style={styles.table}>
          {filtered.map((c) => (
            <div key={c.id} style={styles.row}>

              <div>
                <b>{c.nom}</b>
                <div style={styles.small}>{c.email}</div>
              </div>

              <div>{c.telephone || "—"}</div>

              <div>{c.adresse || "—"}</div>

              <button
                onClick={() => deleteClient(c.id)}
                style={styles.deleteBtn}
              >
                🗑 Supprimer
              </button>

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
    maxWidth: "1000px",
    margin: "auto"
  },

  title: {
    marginBottom: "20px",
    color: "#d5d5d5"
    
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
    gridTemplateColumns: "1fr 1fr 1fr 120px",
    padding: "15px",
    background: "rgba(237, 223, 223, 0.05)",
    borderRadius: "10px",
    alignItems: "center"
  },

  small: {
    fontSize: "12px",
    opacity: 0.6
  },

  deleteBtn: {
    background: "#ef4444",
    border: "none",
    padding: "8px",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer"
  }
};