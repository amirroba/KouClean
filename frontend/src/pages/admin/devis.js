import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDevis() {
  const [devis, setDevis] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDevis, setSelectedDevis] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") navigate("/", { replace: true });
  }, [navigate]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:8080/devis");
        setDevis(Array.isArray(res.data) ? res.data : []);
      } catch {
        setDevis([]);
      }
    };
    load();
  }, []);

  const deleteDevis = async (id) => {
    setDeletingId(id);
    try {
      await axios.delete(`http://localhost:8080/devis/${id}`);
      setDevis((prev) => prev.filter((d) => d.id !== id));
      if (selectedDevis?.id === id) setSelectedDevis(null);
    } catch {
      // handled silently
    } finally {
      setDeletingId(null);
    }
  };

  const updateStatut = async (id, statut) => {
    setUpdatingId(id);
    try {
      await axios.put(`http://localhost:8080/devis/${id}/statut?statut=${statut}`);
      setDevis((prev) => prev.map((d) => (d.id === id ? { ...d, statut } : d)));
      if (selectedDevis?.id === id) setSelectedDevis((prev) => ({ ...prev, statut }));
    } catch {
      // handled silently
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = devis.filter((d) => {
    const text = search.toLowerCase();
    return (
      (d.nom || "").toLowerCase().includes(text) ||
      (d.email || "").toLowerCase().includes(text) ||
      (d.service || "").toLowerCase().includes(text)
    );
  });

  const countByStatut = (s) => devis.filter((d) => d.statut === s).length;

  const getInitials = (nom) =>
    (nom || "?").split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);

  const avatarColors = [
    "#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b",
    "#10b981", "#06b6d4", "#f97316", "#6366f1",
  ];
  const getAvatarColor = (nom) =>
    avatarColors[(nom || "").charCodeAt(0) % avatarColors.length];

  const statutConfig = {
    VALIDE:  { bg: "rgba(34,197,94,0.15)",  border: "rgba(34,197,94,0.3)",  text: "#4ade80",  label: "Validé"  },
    REFUSE:  { bg: "rgba(239,68,68,0.15)",  border: "rgba(239,68,68,0.3)",  text: "#f87171",  label: "Refusé"  },
    EN_ATTENTE: { bg: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.3)", text: "#fbbf24", label: "En attente" },
  };

  const getStatut = (s) => statutConfig[s] || statutConfig["EN_ATTENTE"];

  return (
    <div style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }

        .devis-row {
          display: grid;
          grid-template-columns: 2fr 1.2fr 2fr 130px 110px;
          padding: 14px 20px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          align-items: center;
          transition: background 0.2s, border-color 0.2s, transform 0.15s;
          cursor: default;
          gap: 8px;
        }
        .devis-row:hover {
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
          width: 32px;
          height: 32px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          transition: transform 0.15s, filter 0.2s;
          flex-shrink: 0;
        }
        .icon-btn:hover { transform: scale(1.1); filter: brightness(1.15); }
        .icon-btn:active { transform: scale(0.95); }
        .icon-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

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
          grid-template-columns: 2fr 1.2fr 2fr 130px 110px;
          gap: 8px;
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
          width: 420px;
          max-width: 90vw;
          animation: slideUp 0.2s ease;
        }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(16px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }

        .popup-field {
          display: flex;
          align-items: flex-start;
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

        .popup-actions {
          display: flex;
          gap: 10px;
          margin-top: 16px;
        }
        .popup-action-btn {
          flex: 1;
          padding: 10px;
          border: none;
          border-radius: 10px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
        }
        .popup-action-btn:hover { opacity: 0.85; transform: translateY(-1px); }
        .popup-action-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
      `}</style>

      <div style={styles.container}>

        {/* ── HEADER ── */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Gestion des devis</h1>
            <p style={styles.subtitle}>Consultez et traitez les demandes de devis</p>
          </div>
        </div>

        {/* ── STATS ── */}
        <div style={styles.statsRow}>
          <div className="stat-card">
            <p style={styles.statLabel}>Total devis</p>
            <p style={styles.statValue}>{devis.length}</p>
          </div>
          <div className="stat-card">
            <p style={styles.statLabel}>En attente</p>
            <p style={{ ...styles.statValue, color: "#fbbf24" }}>{countByStatut("EN_ATTENTE")}</p>
          </div>
          <div className="stat-card">
            <p style={styles.statLabel}>Validés</p>
            <p style={{ ...styles.statValue, color: "#4ade80" }}>{countByStatut("VALIDE")}</p>
          </div>
          <div className="stat-card">
            <p style={styles.statLabel}>Refusés</p>
            <p style={{ ...styles.statValue, color: "#f87171" }}>{countByStatut("REFUSE")}</p>
          </div>
        </div>

        <hr className="section-divider" />

        {/* ── SEARCH ── */}
        <div className="search-wrap" style={{ marginBottom: "20px" }}>
          <span className="search-icon">🔍</span>
          <input
            className="form-input"
            placeholder="Rechercher par nom, email ou service…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: "40px" }}
          />
        </div>

        {/* ── COLUMN LABELS ── */}
        {filtered.length > 0 && (
          <div className="col-label">
            <span>Client</span>
            <span>Service</span>
            <span>Message</span>
            <span>Statut</span>
            <span style={{ textAlign: "right" }}>Actions</span>
          </div>
        )}

        {/* ── LIST ── */}
        <div style={styles.list}>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <p style={{ fontSize: "32px", marginBottom: "8px" }}>📩</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "white" }}>
                {search ? "Aucun devis ne correspond à la recherche" : "Aucun devis pour le moment"}
              </p>
            </div>
          ) : (
            filtered.map((d) => {
              const cfg = getStatut(d.statut);
              return (
                <div
                  key={d.id}
                  className="devis-row"
                  style={{ opacity: deletingId === d.id ? 0.4 : 1, transition: "opacity 0.3s" }}
                >
                  {/* CLIENT */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
                    <div style={{
                      width: "36px", height: "36px", borderRadius: "10px",
                      background: getAvatarColor(d.nom),
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "12px", fontWeight: "600", color: "white",
                      flexShrink: 0, fontFamily: "'DM Sans', sans-serif"
                    }}>
                      {getInitials(d.nom)}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={styles.clientName}>{d.nom}</div>
                      <div style={styles.clientEmail}>{d.email}</div>
                    </div>
                  </div>

                  {/* SERVICE */}
                  <div style={{
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.75)",
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 500,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}>
                    {d.service || <span style={{ opacity: 0.3 }}>—</span>}
                  </div>

                  {/* MESSAGE */}
                  <div style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.45)",
                    fontFamily: "'DM Sans', sans-serif",
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    lineHeight: "1.5",
                  }}>
                    {d.message || <span style={{ opacity: 0.3 }}>—</span>}
                  </div>

                  {/* STATUT BADGE */}
                  <div>
                    <span style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      background: cfg.bg,
                      border: `1px solid ${cfg.border}`,
                      color: cfg.text,
                      fontSize: "11px",
                      fontWeight: 500,
                      padding: "4px 10px",
                      borderRadius: "20px",
                      fontFamily: "'DM Sans', sans-serif",
                      whiteSpace: "nowrap",
                    }}>
                      <span style={{ fontSize: "8px" }}>●</span>
                      {cfg.label}
                    </span>
                  </div>

                  {/* ACTIONS */}
                  <div style={{ display: "flex", gap: "5px", justifyContent: "flex-end" }}>
                    <button
                      className="icon-btn"
                      onClick={() => setSelectedDevis(d)}
                      title="Voir le détail"
                      style={{ background: "rgba(59,130,246,0.15)", color: "#60a5fa" }}
                    >
                      👁️
                    </button>
                    <button
                      className="icon-btn"
                      onClick={() => updateStatut(d.id, "VALIDE")}
                      disabled={updatingId === d.id || d.statut === "VALIDE"}
                      title="Valider"
                      style={{ background: "rgba(34,197,94,0.15)", color: "#4ade80" }}
                    >
                      ✔
                    </button>
                    <button
                      className="icon-btn"
                      onClick={() => deleteDevis(d.id)}
                      title="Supprimer"
                      style={{ background: "rgba(239,68,68,0.15)", color: "#f87171" }}
                    >
                      🗑
                    </button>
                  </div>

                </div>
              );
            })
          )}
        </div>

      </div>

      {/* ── POPUP DÉTAIL ── */}
      {selectedDevis && (
        <div className="popup-overlay" onClick={() => setSelectedDevis(null)}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>

            {/* En-tête */}
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: "12px",
                background: getAvatarColor(selectedDevis.nom),
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "16px", fontWeight: "600", color: "white",
                fontFamily: "'DM Sans', sans-serif", flexShrink: 0,
              }}>
                {getInitials(selectedDevis.nom)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ margin: 0, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "18px", color: "white" }}>
                  {selectedDevis.nom}
                </h3>
                <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
                  Demande de devis
                </p>
              </div>
              {(() => {
                const cfg = getStatut(selectedDevis.statut);
                return (
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: "5px",
                    background: cfg.bg, border: `1px solid ${cfg.border}`,
                    color: cfg.text, fontSize: "11px", fontWeight: 500,
                    padding: "4px 10px", borderRadius: "20px",
                    fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap",
                  }}>
                    <span style={{ fontSize: "8px" }}>●</span>
                    {cfg.label}
                  </span>
                );
              })()}
            </div>

            {/* Champs */}
            {[
              { icon: "✉️", label: "Email", value: selectedDevis.email },
              { icon: "🛠️", label: "Service", value: selectedDevis.service || "—" },
              { icon: "💬", label: "Message", value: selectedDevis.message || "—" },
            ].map(({ icon, label, value }) => (
              <div key={label} className="popup-field">
                <span style={{ fontSize: "16px", width: "22px", textAlign: "center", flexShrink: 0, marginTop: "2px" }}>{icon}</span>
                <div>
                  <p style={{ margin: 0, fontSize: "11px", fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 500 }}>
                    {label}
                  </p>
                  <p style={{ margin: 0, fontSize: "14px", fontFamily: "'DM Sans', sans-serif", color: "white", lineHeight: 1.5 }}>
                    {value}
                  </p>
                </div>
              </div>
            ))}

            {/* Boutons d'action */}
            <div className="popup-actions">
              <button
                className="popup-action-btn"
                onClick={() => updateStatut(selectedDevis.id, "VALIDE")}
                disabled={updatingId === selectedDevis.id || selectedDevis.statut === "VALIDE"}
                style={{ background: "rgba(34,197,94,0.2)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.3)" }}
              >
                ✔ Valider
              </button>
              <button
                className="popup-action-btn"
                onClick={() => updateStatut(selectedDevis.id, "REFUSE")}
                disabled={updatingId === selectedDevis.id || selectedDevis.statut === "REFUSE"}
                style={{ background: "rgba(239,68,68,0.15)", color: "#f87171", border: "1px solid rgba(239,68,68,0.3)" }}
              >
                ✖ Refuser
              </button>
            </div>

            <button className="close-btn" onClick={() => setSelectedDevis(null)}>Fermer</button>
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
    maxWidth: "1100px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "28px",
  },
  title: {
    margin: 0,
    fontSize: "26px",
    fontWeight: 600,
    letterSpacing: "-0.02em",
    fontFamily: "'DM Sans', sans-serif",
    color: "white",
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
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  clientEmail: {
    fontSize: "12px",
    color: "rgba(255,255,255,0.4)",
    marginTop: "2px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
};