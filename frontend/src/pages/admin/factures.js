import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminSidebar, { ADMIN_CSS } from "../../components/AdminSidebar";

const API     = "http://localhost:8080/factures";
const API_CLI = "http://localhost:8080/clients";

const STATUT_STYLE = {
  EN_ATTENTE: { bg: "rgba(245,158,11,0.12)", color: "#fbbf24", border: "rgba(245,158,11,0.25)" },
  PAYEE:      { bg: "rgba(34,197,94,0.12)",  color: "#4ade80", border: "rgba(34,197,94,0.25)"  },
  EN_RETARD:  { bg: "rgba(239,68,68,0.12)",  color: "#f87171", border: "rgba(239,68,68,0.25)"  },
};

export default function AdminFactures() {
  const [factures, setFactures]   = useState([]);
  const [clients, setClients]     = useState([]);
  const [search, setSearch]       = useState("");
  const [filterStatut, setFilter] = useState("");
  const [sidebarOpen, setSidebar] = useState(false);
  const [showForm, setShowForm]   = useState(false);
  const [form, setForm]           = useState({ montant: "", date: "", statut: "EN_ATTENTE", description: "", clientId: "" });
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") navigate("/login");
    axios.get(API).then(r => setFactures(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    axios.get(API_CLI).then(r => setClients(Array.isArray(r.data) ? r.data : [])).catch(() => {});
  }, [navigate]);

  const save = async () => {
    if (!form.montant || !form.clientId) return;
    const payload = { montant: Number(form.montant), date: form.date || null, statut: form.statut, description: form.description, client: { id: Number(form.clientId) } };
    const r = await axios.post(API, payload);
    setFactures(prev => [...prev, r.data]);
    setShowForm(false);
    setForm({ montant: "", date: "", statut: "EN_ATTENTE", description: "", clientId: "" });
  };

  const updateStatut = async (id, statut) => {
    await axios.put(`${API}/${id}/statut?statut=${statut}`);
    setFactures(prev => prev.map(f => f.id === id ? { ...f, statut } : f));
  };

  const del = async (id) => { await axios.delete(`${API}/${id}`); setFactures(prev => prev.filter(f => f.id !== id)); };

  const downloadPdf = (id) => {
    window.open(`${API}/${id}/pdf`, "_blank");
  };

  const filtered = factures.filter(f => {
    const txt = `${f.client?.nom || ""} ${f.description || ""}`.toLowerCase();
    return txt.includes(search.toLowerCase()) && (!filterStatut || f.statut === filterStatut);
  });

  const total = factures.reduce((sum, f) => sum + (f.montant || 0), 0);
  const payees = factures.filter(f => f.statut === "PAYEE").reduce((s, f) => s + (f.montant || 0), 0);

  return (
    <>
      <style>{ADMIN_CSS}</style>
      <div className="adm-page">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebar} />
        <main className="adm-main">
          <div className="adm-header">
            <div className="adm-title"><div className="adm-title-icon">◷</div> Gestion des Factures</div>
            <p className="adm-subtitle">{factures.length} facture(s)</p>
          </div>

          {/* STATS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 28 }}>
            {[
              { label: "Total facturé", value: total.toFixed(2) + " €", color: "#f1f5f9" },
              { label: "Total encaissé", value: payees.toFixed(2) + " €", color: "#4ade80" },
              { label: "En attente", value: (total - payees).toFixed(2) + " €", color: "#fbbf24" },
            ].map(s => (
              <div key={s.label} className="adm-card" style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Syne", fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* FORMULAIRE */}
          {showForm && (
            <div className="adm-card" style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc", marginBottom: 16 }}>Nouvelle facture</p>
              <div className="adm-form">
                <div className="adm-form-row">
                  <input className="adm-input" type="number" step="0.01" placeholder="Montant (€) *" value={form.montant} onChange={e => setForm(p => ({ ...p, montant: e.target.value }))} />
                  <div>
                    <label style={{ fontSize: 11, color: "#64748b", display: "block", marginBottom: 4 }}>Date</label>
                    <input type="date" className="adm-input" style={{ width: "100%" }} value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                  </div>
                </div>
                <div className="adm-form-row">
                  <select className="adm-input" value={form.clientId} onChange={e => setForm(p => ({ ...p, clientId: e.target.value }))}>
                    <option value="">Sélectionner un client *</option>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
                  </select>
                  <select className="adm-input" value={form.statut} onChange={e => setForm(p => ({ ...p, statut: e.target.value }))}>
                    <option value="EN_ATTENTE">En attente</option>
                    <option value="PAYEE">Payée</option>
                    <option value="EN_RETARD">En retard</option>
                  </select>
                </div>
                <input className="adm-input" placeholder="Description de la prestation" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="adm-btn-primary" onClick={save}>Créer la facture</button>
                  <button className="adm-btn-primary" style={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)" }} onClick={() => setShowForm(false)}>Annuler</button>
                </div>
              </div>
            </div>
          )}

          <div className="adm-filters">
            <input className="adm-input" style={{ flex: 1, minWidth: 200 }} placeholder="🔍 Rechercher..." value={search} onChange={e => setSearch(e.target.value)} />
            <select className="adm-input" value={filterStatut} onChange={e => setFilter(e.target.value)}>
              <option value="">Tous les statuts</option>
              <option value="EN_ATTENTE">En attente</option>
              <option value="PAYEE">Payée</option>
              <option value="EN_RETARD">En retard</option>
            </select>
            {!showForm && <button className="adm-btn-primary" onClick={() => setShowForm(true)}>+ Nouvelle facture</button>}
          </div>

          <div className="adm-table">
            {filtered.length === 0 && <div className="adm-empty">Aucune facture trouvée</div>}
            {filtered.map(f => {
              const s = STATUT_STYLE[f.statut] || STATUT_STYLE.EN_ATTENTE;
              return (
                <div key={f.id} className="adm-row">
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>
                      FACT-{String(f.id).padStart(4, "0")} — {f.client?.nom || "Client inconnu"}
                    </div>
                    <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>
                      {f.date || "—"} {f.description && `· ${f.description}`}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 16, color: "#f1f5f9" }}>{f.montant?.toFixed(2)} €</span>
                    <span className="adm-badge" style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>{f.statut}</span>
                    <select value={f.statut} onChange={e => updateStatut(f.id, e.target.value)}
                      style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8", borderRadius: 8, padding: "5px 8px", fontSize: 12 }}>
                      <option value="EN_ATTENTE">En attente</option>
                      <option value="PAYEE">Payée</option>
                      <option value="EN_RETARD">En retard</option>
                    </select>
                    <button className="adm-btn-sm" style={{ background: "rgba(99,102,241,0.15)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }} title="Télécharger PDF" onClick={() => downloadPdf(f.id)}>📄</button>
                    <button className="adm-btn-sm adm-btn-del" onClick={() => del(f.id)}>🗑</button>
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
