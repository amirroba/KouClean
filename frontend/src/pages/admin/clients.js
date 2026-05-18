import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [newClient, setNewClient] = useState({ nom: "", email: "", telephone: "", adresse: "" });
  const [selectedClient, setSelectedClient] = useState(null);
  const [adding, setAdding] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") navigate("/login", { replace: true });
  }, [navigate]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:8080/clients");
        setClients(Array.isArray(res.data) ? res.data : []);
      } catch {
        setClients([]);
      }
    };
    load();
  }, []);

  const addClient = async () => {
    if (!newClient.nom || !newClient.email) return;
    setAdding(true);
    try {
      const res = await axios.post("http://localhost:8080/clients", newClient);
      setClients((prev) => [...prev, res.data]);
      setNewClient({ nom: "", email: "", telephone: "", adresse: "" });
    } catch {
      // handled silently
    } finally {
      setAdding(false);
    }
  };

  const deleteClient = async (id) => {
    setDeletingId(id);
    try {
      await axios.delete(`http://localhost:8080/clients/${id}`);
      setClients((prev) => prev.filter((c) => c.id !== id));
    } catch {
      // handled silently
    } finally {
      setDeletingId(null);
    }
  };

  const toggleVIP = (id) => {
    setClients((prev) =>
      prev.map((c) => (c.id === id ? { ...c, vip: !c.vip } : c))
    );
  };

  const filtered = clients.filter((c) => {
    const text = search.toLowerCase();
    return (
      (c.nom || "").toLowerCase().includes(text) ||
      (c.email || "").toLowerCase().includes(text) ||
      (c.telephone || "").toLowerCase().includes(text)
    );
  });

  const vipCount = clients.filter((c) => c.vip).length;

  const getInitials = (nom) =>
    (nom || "?")
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  const avatarColors = [
    "#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b",
    "#10b981", "#06b6d4", "#f97316", "#6366f1",
  ];
  const getAvatarColor = (nom) =>
    avatarColors[(nom || "").charCodeAt(0) % avatarColors.length];

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        * { box-sizing: border-box; }

        .client-row {
          display: grid;
          grid-template-columns: 2.5fr 1.5fr 1.5fr 130px;
          padding: 14px 20px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          align-items: center;
          transition: background 0.2s, border-color 0.2s, transform 0.15s;
          cursor: default;
        }
        .client-row:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.13);
          transform: translateY(-1px);
        }

        .form-input {
          width: 100%;
          padding: 10px 14px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, background 0.2s;
        }
        .form-input::placeholder { color: rgba(255,255,255,0.3); }
        .form-input:focus {
          border-color: #3b82f6;
          background: rgba(59,130,246,0.07);
        }

        .icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 15px;
          transition: transform 0.15s, opacity 0.15s, filter 0.2s;
        }
        .icon-btn:hover { transform: scale(1.1); filter: brightness(1.15); }
        .icon-btn:active { transform: scale(0.95); }

        .add-btn {
          padding: 11px 20px;
          background: #2563eb;
          border: none;
          border-radius: 10px;
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
          box-shadow: 0 4px 16px rgba(37,99,235,0.3);
          white-space: nowrap;
        }
        .add-btn:hover { background: #1d4ed8; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(37,99,235,0.4); }
        .add-btn:active { transform: translateY(0); }
        .add-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

        .stat-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 16px 20px;
          flex: 1;
          transition: background 0.2s;
        }
        .stat-card:hover { background: rgba(255,255,255,0.07); }

        .search-wrap { position: relative; }
        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          opacity: 0.4;
          pointer-events: none;
          font-size: 15px;
        }

        .popup-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(4px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999;
          animation: fadeIn 0.15s ease;
        }
        .popup-box {
          background: #0f172a;
          border: 1px solid rgba(255,255,255,0.12);
          padding: 28px;
          border-radius: 16px;
          min-width: 340px;
          max-width: 90vw;
          animation: slideUp 0.2s ease;
        }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(16px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }

        .badge-vip {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(250,204,21,0.15);
          border: 1px solid rgba(250,204,21,0.3);
          color: #fbbf24;
          font-size: 11px;
          font-weight: 500;
          padding: 2px 8px;
          border-radius: 20px;
          margin-left: 6px;
          vertical-align: middle;
        }

        .section-divider {
          border: none;
          border-top: 1px solid rgba(255,255,255,0.06);
          margin: 28px 0;
        }

        .col-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          padding: 0 20px 10px;
          display: grid;
          grid-template-columns: 2.5fr 1.5fr 1.5fr 130px;
        }

        .popup-field {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 0;
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .popup-field:last-of-type { border-bottom: none; }

        .close-btn {
          width: 100%;
          padding: 10px;
          margin-top: 16px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .close-btn:hover { background: rgba(255,255,255,0.1); }

        .empty-state {
          text-align: center;
          padding: 48px 0;
          opacity: 0.4;
        }
      `}</style>

      <div style={styles.container}>

        {/* ── HEADER ── */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Gestion des clients</h1>
            <p style={styles.subtitle}>Administrez, filtrez et gérez vos clients</p>
          </div>
        </div>

        {/* ── STATS ── */}
        <div style={styles.statsRow}>
          <div className="stat-card">
            <p style={styles.statLabel}>Total clients</p>
            <p style={styles.statValue}>{clients.length}</p>
          </div>
          <div className="stat-card">
            <p style={styles.statLabel}>Clients VIP</p>
            <p style={{ ...styles.statValue, color: "#fbbf24" }}>{vipCount}</p>
          </div>
          <div className="stat-card">
            <p style={styles.statLabel}>Résultats filtrés</p>
            <p style={styles.statValue}>{filtered.length}</p>
          </div>
        </div>

        <hr className="section-divider" />

        {/* ── FORM ── */}
        <p style={styles.sectionLabel}>Ajouter un client</p>
        <div style={styles.formGrid}>
          <input className="form-input" placeholder="Nom complet" value={newClient.nom}
            onChange={(e) => setNewClient({ ...newClient, nom: e.target.value })} />
          <input className="form-input" placeholder="Adresse email" value={newClient.email}
            onChange={(e) => setNewClient({ ...newClient, email: e.target.value })} />
          <input className="form-input" placeholder="Téléphone" value={newClient.telephone}
            onChange={(e) => setNewClient({ ...newClient, telephone: e.target.value })} />
          <input className="form-input" placeholder="Adresse postale" value={newClient.adresse}
            onChange={(e) => setNewClient({ ...newClient, adresse: e.target.value })} />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "12px" }}>
          <button className="add-btn" onClick={addClient} disabled={adding || !newClient.nom || !newClient.email}>
            <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
            {adding ? "Ajout en cours…" : "Ajouter le client"}
          </button>
        </div>

        <hr className="section-divider" />

        {/* ── SEARCH ── */}
        <div className="search-wrap" style={{ marginBottom: "20px" }}>
          <span className="search-icon">🔍</span>
          <input
            className="form-input"
            placeholder="Rechercher par nom, email ou téléphone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: "40px" }}
          />
        </div>

        {/* ── TABLE HEADER ── */}
        {filtered.length > 0 && (
          <div className="col-label">
            <span>Client</span>
            <span>Téléphone</span>
            <span>Adresse</span>
            <span style={{ textAlign: "right" }}>Actions</span>
          </div>
        )}

        {/* ── LIST ── */}
        <div style={styles.list}>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p style={{ fontSize: "32px", marginBottom: "8px" }}>👥</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "white" }}>
                {search ? "Aucun client ne correspond à la recherche" : "Aucun client pour le moment"}
              </p>
            </div>
          ) : (
            filtered.map((c) => (
              <div key={c.id} className="client-row"
                style={{ opacity: deletingId === c.id ? 0.4 : 1, transition: "opacity 0.3s" }}>

                {/* NOM + EMAIL */}
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "38px", height: "38px", borderRadius: "10px",
                    background: getAvatarColor(c.nom),
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "13px", fontWeight: "600", color: "white",
                    flexShrink: 0, fontFamily: "'DM Sans', sans-serif"
                  }}>
                    {getInitials(c.nom)}
                  </div>
                  <div>
                    <div style={styles.clientName}>
                      {c.nom}
                      {c.vip && <span className="badge-vip">★ VIP</span>}
                    </div>
                    <div style={styles.clientEmail}>{c.email}</div>
                  </div>
                </div>

                {/* TEL */}
                <div style={styles.cellText}>{c.telephone || <span style={{ opacity: 0.3 }}>—</span>}</div>

                {/* ADRESSE */}
                <div style={{ ...styles.cellText, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", paddingRight: "10px" }}>
                  {c.adresse || <span style={{ opacity: 0.3 }}>—</span>}
                </div>

                {/* ACTIONS */}
                <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                  <button className="icon-btn" onClick={() => setSelectedClient(c)}
                    title="Voir les détails"
                    style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa" }}>
                    👁️
                  </button>
                  <button className="icon-btn" onClick={() => toggleVIP(c.id)}
                    title={c.vip ? "Retirer le statut VIP" : "Marquer VIP"}
                    style={{ background: c.vip ? "rgba(250,204,21,0.2)" : "rgba(250,204,21,0.08)" }}>
                    ⭐
                  </button>
                  <button className="icon-btn" onClick={() => deleteClient(c.id)}
                    title="Supprimer"
                    style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}>
                    🗑
                  </button>
                </div>

              </div>
            ))
          )}
        </div>

      </div>

      {/* ── POPUP ── */}
      {selectedClient && (
        <div className="popup-overlay" onClick={() => setSelectedClient(null)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: "12px",
                background: getAvatarColor(selectedClient.nom),
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px", fontWeight: "600", color: "white",
                fontFamily: "'DM Sans', sans-serif", flexShrink: 0
              }}>
                {getInitials(selectedClient.nom)}
              </div>
              <div>
                <h3 style={{ margin: 0, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "18px", color: "white" }}>
                  {selectedClient.nom}
                  {selectedClient.vip && <span className="badge-vip">★ VIP</span>}
                </h3>
                <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.45)", fontFamily: "'DM Sans', sans-serif" }}>
                  Fiche client
                </p>
              </div>
            </div>

            {[
              { icon: "✉️", label: "Email", value: selectedClient.email },
              { icon: "📞", label: "Téléphone", value: selectedClient.telephone || "—" },
              { icon: "📍", label: "Adresse", value: selectedClient.adresse || "—" },
            ].map(({ icon, label, value }) => (
              <div key={label} className="popup-field">
                <span style={{ fontSize: "16px", width: "22px", textAlign: "center" }}>{icon}</span>
                <div>
                  <p style={{ margin: 0, fontSize: "11px", fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 500 }}>
                    {label}
                  </p>
                  <p style={{ margin: 0, fontSize: "14px", fontFamily: "'DM Sans', sans-serif", color: "white" }}>
                    {value}
                  </p>
                </div>
              </div>
            ))}

            <button className="close-btn" onClick={() => setSelectedClient(null)}>Fermer</button>
          </div>
        </div>
      )}

    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(160deg, #0f172a 0%, #1e293b 60%, #0f172a 100%)",
    color: "white",
    padding: "48px 40px",
    fontFamily: "'DM Sans', sans-serif",
  },
  container: {
    maxWidth: "1040px",
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "28px",
  },
  title: {
    margin: 0,
    fontSize: "26px",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    fontFamily: "'DM Sans', sans-serif",
  },
  subtitle: {
    margin: "4px 0 0",
    fontSize: "14px",
    color: "rgba(255,255,255,0.4)",
    fontFamily: "'DM Sans', sans-serif",
  },
  statsRow: {
    display: "flex",
    gap: "14px",
    marginBottom: "0",
  },
  statLabel: {
    margin: "0 0 4px",
    fontSize: "12px",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    color: "rgba(255,255,255,0.35)",
  },
  statValue: {
    margin: 0,
    fontSize: "26px",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    color: "white",
  },
  sectionLabel: {
    margin: "0 0 12px",
    fontSize: "12px",
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    color: "rgba(255,255,255,0.35)",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  clientName: {
    fontSize: "14px",
    fontWeight: 500,
    color: "white",
    lineHeight: 1.3,
  },
  clientEmail: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.4)",
    marginTop: "2px",
  },
  cellText: {
    fontSize: "13px",
    color: "rgba(255,255,255,0.6)",
    fontFamily: "'DM Mono', monospace",
  },
};