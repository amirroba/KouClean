// import { useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate, Link } from "react-router-dom";

// export default function AdminDashboard() {
//   const [devis, setDevis] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filterStatut, setFilterStatut] = useState("");

//   const navigate = useNavigate();

//   // 🔐 sécurité admin
//   useEffect(() => {
//     const role = localStorage.getItem("role");

//     if (role !== "admin") {
//       navigate("/", { replace: true });
//     }
//   }, [navigate]);

//   // 📦 load data
//   useEffect(() => {
//     const load = async () => {
//       try {
//         const res = await axios.get("http://localhost:8080/devis");
//         setDevis(Array.isArray(res.data) ? res.data : []);
//       } catch (err) {
//         console.log(err);
//         setDevis([]);
//       }
//     };

//     load();
//   }, []);

//   // 🗑 delete
//   const deleteDevis = async (id) => {
//     await axios.delete(`http://localhost:8080/devis/${id}`);
//     setDevis((prev) => prev.filter((d) => d.id !== id));
//   };

//   // ✅ statut update
//   const updateStatut = async (id, statut) => {
//     await axios.put(
//       `http://localhost:8080/devis/${id}/statut?statut=${statut}`
//     );

//     setDevis((prev) =>
//       prev.map((d) =>
//         d.id === id ? { ...d, statut } : d
//       )
//     );
//   };

//   // 🔍 filter SAFE
//   const filtered = devis.filter((d) => {
//     const nom = d?.nom || "";
//     const email = d?.email || "";
//     const text = search.toLowerCase();

//     return (
//       nom.toLowerCase().includes(text) ||
//       email.toLowerCase().includes(text)
//     ) && (filterStatut === "" || d.statut === filterStatut);
//   });

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>

//         {/* NAV */}
//         <div style={styles.nav}>
//           <Link to="/admin">Dashboard</Link>
//           <Link to="/admin/devis">Devis</Link>
//           <Link to="/admin/clients">Clients</Link>
//         </div>

//         {/* HEADER */}
//         <h1 style={styles.title}>📊 Admin Dashboard</h1>
//         <p style={styles.subtitle}>Gestion des devis clients</p>

//         {/* FILTERS */}
//         <div style={styles.filters}>
//           <input
//             placeholder="🔍 Recherche..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             style={styles.input}
//           />

//           <select
//             value={filterStatut}
//             onChange={(e) => setFilterStatut(e.target.value)}
//             style={styles.input}
//           >
//             <option value="">Tous statuts</option>
//             <option value="EN_ATTENTE">EN_ATTENTE</option>
//             <option value="VALIDE">VALIDE</option>
//             <option value="REFUSE">REFUSE</option>
//           </select>
//         </div>

//         {/* TABLE */}
//         <div style={styles.table}>
//           {filtered.map((d) => (
//             <div key={d.id} style={styles.row}>

//               <div>
//                 <b>{d.nom}</b>
//                 <div style={styles.small}>{d.email}</div>
//               </div>

//               <div>{d.service}</div>

//               <div style={styles.message}>{d.message}</div>

//               <span style={{
//                 ...styles.badge,
//                 background:
//                   d.statut === "VALIDE"
//                     ? "#22c55e"
//                     : d.statut === "REFUSE"
//                     ? "#ef4444"
//                     : "#f59e0b"
//               }}>
//                 {d.statut}
//               </span>

//               <div style={styles.actions}>
//                 <button onClick={() => updateStatut(d.id, "VALIDE")}>✔</button>
//                 <button onClick={() => updateStatut(d.id, "REFUSE")}>✖</button>
//                 <button onClick={() => deleteDevis(d.id)}>🗑</button>
//               </div>

//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     minHeight: "100vh",
//     background: "linear-gradient(135deg,#0f172a,#1e293b)",
//     padding: "40px",
//     color: "white"
//   },

//   card: {
//     maxWidth: "1100px",
//     margin: "auto"
//   },

//   nav: {
//     display: "flex",
//     gap: "20px",
//     marginBottom: "20px"
//   },

//   title: {
//     marginBottom: "5px"
//   },

//   subtitle: {
//     opacity: 0.7,
//     marginBottom: "20px"
//   },

//   filters: {
//     display: "flex",
//     gap: "10px",
//     marginBottom: "20px"
//   },

//   input: {
//     padding: "10px",
//     borderRadius: "10px",
//     border: "none"
//   },

//   table: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "10px"
//   },

//   row: {
//     display: "grid",
//     gridTemplateColumns: "1fr 1fr 2fr 120px 120px",
//     padding: "15px",
//     background: "rgba(255,255,255,0.05)",
//     borderRadius: "12px",
//     alignItems: "center"
//   },

//   message: {
//     opacity: 0.8,
//     fontSize: "14px"
//   },

//   small: {
//     fontSize: "12px",
//     opacity: 0.6
//   },

//   badge: {
//     padding: "5px 10px",
//     borderRadius: "8px",
//     fontSize: "12px",
//     textAlign: "center",
//     color: "white"
//   },

//   actions: {
//     display: "flex",
//     gap: "5px"
//   }
// };





















import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function AdminDashboard() {
  const [devis, setDevis] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatut, setFilterStatut] = useState("");
  const [filterService, setFilterService] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") navigate("/login");
  }, [navigate]);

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

  const deleteDevis = async (id) => {
    await axios.delete(`http://localhost:8080/devis/${id}`);
    setDevis((prev) => prev.filter((d) => d.id !== id));
  };

  const updateStatut = async (id, statut) => {
    await axios.put(`http://localhost:8080/devis/${id}/statut?statut=${statut}`);
    setDevis((prev) => prev.map((d) => (d.id === id ? { ...d, statut } : d)));
  };

  const services = [...new Set(devis.map((d) => d.service).filter(Boolean))];

  let filtered = devis.filter((d) => {
    const nom = d?.nom || "";
    const email = d?.email || "";
    const text = search.toLowerCase();
    return (
      (nom.toLowerCase().includes(text) || email.toLowerCase().includes(text)) &&
      (filterStatut === "" || d.statut === filterStatut) &&
      (filterService === "" || d.service === filterService)
    );
  });

  if (filterDate === "recent") {
    filtered = [...filtered].sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0));
  } else if (filterDate === "ancien") {
    filtered = [...filtered].sort((a, b) => new Date(a.createdAt || a.date || 0) - new Date(b.createdAt || b.date || 0));
  }

  const formatDate = (d) => {
    const raw = d.createdAt || d.date;
    if (!raw) return "—";
    const dt = new Date(raw);
    return dt.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" }) +
      " · " + dt.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  };

  const statutCount = (s) => devis.filter((d) => d.statut === s).length;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #080c14; }

        .adm-page {
          min-height: 100vh;
          background: #080c14;
          font-family: 'DM Sans', sans-serif;
          color: #e2e8f0;
        }

        /* ── OVERLAY ── */
        .adm-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.6);
          z-index: 99;
          backdrop-filter: blur(2px);
        }
        .adm-overlay.open { display: block; }

        /* ── SIDEBAR ── */
        .adm-sidebar {
          position: fixed;
          top: 0; left: 0;
          width: 220px;
          height: 100vh;
          background: #0d1117;
          border-right: 1px solid rgba(255,255,255,0.06);
          display: flex;
          flex-direction: column;
          padding: 32px 20px;
          gap: 4px;
          z-index: 100;
          transition: transform 0.28s cubic-bezier(.4,0,.2,1);
        }

        .adm-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 20px;
          color: #fff;
          margin-bottom: 32px;
          letter-spacing: -0.5px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .adm-logo-dot {
          width: 8px; height: 8px;
          background: #6366f1;
          border-radius: 50%;
          box-shadow: 0 0 10px #6366f1aa;
          flex-shrink: 0;
        }

        .adm-nav-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border-radius: 10px;
          text-decoration: none;
          color: #94a3b8;
          font-size: 14px;
          font-weight: 500;
          transition: background 0.2s, color 0.2s;
        }
        .adm-nav-link:hover { background: rgba(99,102,241,0.1); color: #c7d2fe; }
        .adm-nav-link.active { background: rgba(99,102,241,0.15); color: #a5b4fc; }
        .adm-nav-icon { font-size: 16px; width: 20px; text-align: center; }

        /* ── TOPBAR (hidden on desktop) ── */
        .adm-topbar {
          display: none;
          position: sticky;
          top: 0; z-index: 98;
          background: #0d1117;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 14px 20px;
          align-items: center;
          justify-content: space-between;
        }

        .adm-hamburger {
          background: none;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 8px;
        }
        .adm-hamburger span {
          display: block;
          width: 18px; height: 2px;
          background: #94a3b8;
          border-radius: 2px;
        }

        .adm-topbar-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 17px;
          color: #fff;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* ── MAIN ── */
        .adm-main {
          margin-left: 220px;
          padding: 40px 48px;
        }

        .adm-header { margin-bottom: 36px; }

        .adm-title {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: #f1f5f9;
          letter-spacing: -0.5px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .adm-title-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #6366f1, #8b5cf6);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          box-shadow: 0 4px 16px rgba(99,102,241,0.4);
          flex-shrink: 0;
        }

        .adm-subtitle { color: #64748b; font-size: 14px; margin-top: 4px; }

        /* ── STATS ── */
        .adm-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 32px;
        }

        .adm-stat {
          background: #0d1117;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 14px;
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .adm-stat-label { font-size: 12px; color: #475569; text-transform: uppercase; letter-spacing: 0.08em; }
        .adm-stat-value { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 700; color: #f1f5f9; }
        .adm-stat-sub { font-size: 12px; color: #64748b; }

        /* ── FILTERS ── */
        .adm-filters {
          display: flex;
          gap: 10px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .adm-filter {
          padding: 9px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255,255,255,0.08);
          background: #0d1117;
          color: #94a3b8;
          font-size: 13px;
          font-family: 'DM Sans', sans-serif;
          outline: none;
          transition: border-color 0.2s;
          min-width: 150px;
        }
        .adm-filter:focus { border-color: rgba(99,102,241,0.5); color: #e2e8f0; }
        .adm-search { flex: 1; min-width: 200px; }

        /* ── DESKTOP TABLE ── */
        .adm-col-header {
          display: grid;
          grid-template-columns: 1.2fr 1fr 1.8fr 130px 110px 140px;
          padding: 8px 20px;
          gap: 12px;
          margin-bottom: 4px;
        }

        .adm-col-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #334155;
          font-weight: 600;
        }

        .adm-table { display: flex; flex-direction: column; gap: 8px; }

        .adm-row {
          display: grid;
          grid-template-columns: 1.2fr 1fr 1.8fr 130px 110px 140px;
          padding: 16px 20px;
          background: #0d1117;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 14px;
          align-items: center;
          gap: 12px;
          transition: border-color 0.2s, transform 0.15s;
        }
        .adm-row:hover { border-color: rgba(99,102,241,0.2); transform: translateY(-1px); }

        .adm-row-name { font-weight: 600; font-size: 14px; color: #e2e8f0; }
        .adm-row-email { font-size: 12px; color: #475569; margin-top: 2px; }

        .adm-row-service {
          font-size: 13px; color: #94a3b8;
          background: rgba(255,255,255,0.04);
          padding: 4px 10px; border-radius: 6px;
          width: fit-content;
        }

        .adm-row-msg {
          font-size: 13px; color: #64748b; line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .adm-row-date { font-size: 11px; color: #475569; display: flex; align-items: center; gap: 5px; }

        /* ── BADGES ── */
        .adm-badge {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 5px 12px; border-radius: 8px;
          font-size: 11px; font-weight: 600; letter-spacing: 0.04em;
          width: fit-content;
        }
        .adm-badge-dot { width: 6px; height: 6px; border-radius: 50%; }
        .adm-badge-valide { background: rgba(34,197,94,0.12); color: #4ade80; border: 1px solid rgba(34,197,94,0.2); }
        .adm-badge-refuse { background: rgba(239,68,68,0.12); color: #f87171; border: 1px solid rgba(239,68,68,0.2); }
        .adm-badge-attente { background: rgba(245,158,11,0.12); color: #fbbf24; border: 1px solid rgba(245,158,11,0.2); }

        /* ── BUTTONS ── */
        .adm-actions { display: flex; gap: 6px; align-items: center; }

        .adm-btn {
          width: 32px; height: 32px;
          border-radius: 8px; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px;
          transition: opacity 0.15s, transform 0.1s;
        }
        .adm-btn:hover { opacity: 0.8; transform: scale(0.95); }
        .adm-btn-accept { background: rgba(34,197,94,0.15); color: #4ade80; border: 1px solid rgba(34,197,94,0.25); }
        .adm-btn-refuse { background: rgba(239,68,68,0.15); color: #f87171; border: 1px solid rgba(239,68,68,0.25); }
        .adm-btn-delete { background: rgba(100,116,139,0.12); color: #64748b; border: 1px solid rgba(100,116,139,0.2); }

        .adm-empty { text-align: center; padding: 60px 0; color: #334155; font-size: 14px; }

        /* ── MOBILE CARDS (hidden by default) ── */
        .adm-card { display: none; }

        /* ══════════════════════════════════════
           RESPONSIVE
        ══════════════════════════════════════ */

        /* Tablet ≤1024px: sidebar slides off-screen, topbar appears */
        @media (max-width: 1024px) {
          .adm-sidebar { transform: translateX(-100%); }
          .adm-sidebar.open { transform: translateX(0); }
          .adm-topbar { display: flex; }
          .adm-main { margin-left: 0; padding: 24px 24px; }
          .adm-title { font-size: 22px; }
        }

        /* Mobile ≤768px: card layout replaces table */
        @media (max-width: 768px) {
          .adm-main { padding: 20px 16px; }

          /* Stats: 2 col */
          .adm-stats { grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 24px; }

          /* Filters: full width */
          .adm-filters { gap: 8px; }
          .adm-filter { min-width: 0; width: 100%; }
          .adm-search { width: 100%; }

          /* Hide desktop table */
          .adm-col-header { display: none; }
          .adm-row { display: none; }

          /* Show mobile cards */
          .adm-card {
            display: flex;
            flex-direction: column;
            gap: 12px;
            background: #0d1117;
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 14px;
            padding: 16px;
            transition: border-color 0.2s;
          }
          .adm-card:hover { border-color: rgba(99,102,241,0.2); }

          .adm-card-top {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 12px;
          }

          .adm-card-bottom {
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 8px;
          }

          .adm-card-sep {
            height: 1px;
            background: rgba(255,255,255,0.04);
          }
        }

        /* Small mobile ≤480px: 1 col stats */
        @media (max-width: 480px) {
          .adm-stats { grid-template-columns: 1fr; }
          .adm-stat { padding: 14px 18px; }
          .adm-stat-value { font-size: 24px; }
          .adm-title { font-size: 19px; }
          .adm-title-icon { width: 30px; height: 30px; font-size: 15px; }
        }
      `}</style>

      {/* OVERLAY */}
      <div className={`adm-overlay ${sidebarOpen ? "open" : ""}`} onClick={() => setSidebarOpen(false)} />

      <div className="adm-page">

        {/* TOPBAR */}
        <div className="adm-topbar">
          <button className="adm-hamburger" onClick={() => setSidebarOpen(true)} aria-label="Menu">
            <span /><span /><span />
          </button>
          <div className="adm-topbar-logo">
            <div className="adm-logo-dot" />
            AdminPanel
          </div>
          <div style={{ width: 38 }} />
        </div>

        {/* SIDEBAR */}
        <aside className={`adm-sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="adm-logo">
            <div className="adm-logo-dot" />
            AdminPanel
          </div>
          <Link to="/admin" className="adm-nav-link active" onClick={() => setSidebarOpen(false)}>
            <span className="adm-nav-icon">▤</span> Dashboard
          </Link>
          <Link to="/admin/devis" className="adm-nav-link" onClick={() => setSidebarOpen(false)}>
            <span className="adm-nav-icon">◈</span> Devis
          </Link>
          <Link to="/admin/clients" className="adm-nav-link" onClick={() => setSidebarOpen(false)}>
            <span className="adm-nav-icon">◎</span> Clients
          </Link>
        </aside>

        {/* MAIN */}
        <main className="adm-main">

          <div className="adm-header">
            <div className="adm-title">
              <div className="adm-title-icon">⬡</div>
              Admin Dashboard
            </div>
            <p className="adm-subtitle">Gestion des demandes de devis clients</p>
          </div>

          <div className="adm-stats">
            <div className="adm-stat">
              <span className="adm-stat-label">Total devis</span>
              <span className="adm-stat-value">{devis.length}</span>
              <span className="adm-stat-sub">toutes demandes</span>
            </div>
            <div className="adm-stat">
              <span className="adm-stat-label">En attente</span>
              <span className="adm-stat-value" style={{ color: "#fbbf24" }}>{statutCount("EN_ATTENTE")}</span>
              <span className="adm-stat-sub">à traiter</span>
            </div>
            <div className="adm-stat">
              <span className="adm-stat-label">Validés</span>
              <span className="adm-stat-value" style={{ color: "#4ade80" }}>{statutCount("VALIDE")}</span>
              <span className="adm-stat-sub">acceptés</span>
            </div>
          </div>

          <div className="adm-filters">
            <input
              className="adm-filter adm-search"
              placeholder="🔍  Rechercher par nom ou email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select className="adm-filter" value={filterStatut} onChange={(e) => setFilterStatut(e.target.value)}>
              <option value="">Tous les statuts</option>
              <option value="EN_ATTENTE">En attente</option>
              <option value="VALIDE">Validé</option>
              <option value="REFUSE">Refusé</option>
            </select>
            <select className="adm-filter" value={filterService} onChange={(e) => setFilterService(e.target.value)}>
              <option value="">Tous les services</option>
              <option value="INDUSTRIE">Industrie</option>
              <option value="REMISE_ETAT">Remise en état</option>
              <option value="RESIDENTIEL">Résidentiel</option>
              {services.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="adm-filter" value={filterDate} onChange={(e) => setFilterDate(e.target.value)}>
              <option value="">Trier par date</option>
              <option value="recent">Plus récents</option>
              <option value="ancien">Plus anciens</option>
            </select>
          </div>

          {/* DESKTOP: col headers */}
          <div className="adm-col-header">
            <span className="adm-col-label">Client</span>
            <span className="adm-col-label">Service</span>
            <span className="adm-col-label">Message</span>
            <span className="adm-col-label">Date</span>
            <span className="adm-col-label">Statut</span>
            <span className="adm-col-label">Actions</span>
          </div>

          <div className="adm-table">
            {filtered.length === 0 && (
              <div className="adm-empty">Aucun devis trouvé</div>
            )}

            {filtered.map((d) => {
              const badgeClass = d.statut === "VALIDE" ? "adm-badge-valide"
                : d.statut === "REFUSE" ? "adm-badge-refuse"
                : "adm-badge-attente";
              const badgeColor = d.statut === "VALIDE" ? "#4ade80"
                : d.statut === "REFUSE" ? "#f87171" : "#fbbf24";
              const badgeLabel = d.statut === "VALIDE" ? "Validé"
                : d.statut === "REFUSE" ? "Refusé" : "En attente";

              const actionBtns = (
                <div className="adm-actions">
                  <button className="adm-btn adm-btn-accept" title="Valider" onClick={() => updateStatut(d.id, "VALIDE")}>✓</button>
                  <button className="adm-btn adm-btn-refuse" title="Refuser" onClick={() => updateStatut(d.id, "REFUSE")}>✕</button>
                  <button className="adm-btn adm-btn-delete" title="Supprimer" onClick={() => deleteDevis(d.id)}>🗑</button>
                </div>
              );

              const badge = (
                <span className={`adm-badge ${badgeClass}`}>
                  <span className="adm-badge-dot" style={{ background: badgeColor }} />
                  {badgeLabel}
                </span>
              );

              return (
                <div key={d.id}>
                  {/* DESKTOP ROW */}
                  <div className="adm-row">
                    <div>
                      <div className="adm-row-name">{d.nom}</div>
                      <div className="adm-row-email">{d.email}</div>
                    </div>
                    <div><span className="adm-row-service">{d.service}</span></div>
                    <div className="adm-row-msg">{d.message}</div>
                    <div className="adm-row-date">🕐 {formatDate(d)}</div>
                    {badge}
                    {actionBtns}
                  </div>

                  {/* MOBILE CARD */}
                  <div className="adm-card">
                    <div className="adm-card-top">
                      <div>
                        <div className="adm-row-name">{d.nom}</div>
                        <div className="adm-row-email">{d.email}</div>
                        <div style={{ marginTop: 8 }}>
                          <span className="adm-row-service">{d.service}</span>
                        </div>
                      </div>
                      {badge}
                    </div>
                    <div className="adm-card-sep" />
                    <div className="adm-row-msg">{d.message}</div>
                    <div className="adm-card-bottom">
                      <div className="adm-row-date">🕐 {formatDate(d)}</div>
                      {actionBtns}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </main>
      </div>
    </>
  );
}
