import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminSidebar, { ADMIN_CSS } from "../../components/AdminSidebar";

const API     = "http://localhost:8080/contrats";
const API_CLI = "http://localhost:8080/clients";

export default function AdminContrats() {
  const [contrats, setContrats]   = useState([]);
  const [clients, setClients]     = useState([]);
  const [search, setSearch]       = useState("");
  const [sidebarOpen, setSidebar] = useState(false);
  const [showForm, setShowForm]   = useState(false);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState({ dateDebut: "", dateFin: "", type: "", montant: "", clientId: "" });
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") navigate("/login");
    axios.get(API).then(r => setContrats(Array.isArray(r.data) ? r.data : [])).catch(() => setContrats([]));
    axios.get(API_CLI).then(r => setClients(Array.isArray(r.data) ? r.data : [])).catch(() => setClients([]));
  }, [navigate]);

  const save = async () => {
    if (!form.dateDebut || !form.clientId) return;
    const payload = { dateDebut: form.dateDebut, dateFin: form.dateFin, type: form.type, montant: Number(form.montant), client: { id: Number(form.clientId) } };
    if (editing) {
      const r = await axios.put(`${API}/${editing}`, payload);
      setContrats(prev => prev.map(c => c.id === editing ? r.data : c));
    } else {
      const r = await axios.post(API, payload);
      setContrats(prev => [...prev, r.data]);
    }
    resetForm();
  };

  const del = async (id) => { await axios.delete(`${API}/${id}`); setContrats(prev => prev.filter(c => c.id !== id)); };

  const edit = (c) => {
    setEditing(c.id);
    setForm({ dateDebut: c.dateDebut || "", dateFin: c.dateFin || "", type: c.type || "", montant: c.montant || "", clientId: c.client?.id || "" });
    setShowForm(true);
  };

  const resetForm = () => { setShowForm(false); setEditing(null); setForm({ dateDebut: "", dateFin: "", type: "", montant: "", clientId: "" }); };

  const actif = (c) => { if (!c.dateFin) return true; return new Date(c.dateFin) >= new Date(); };

  const filtered = contrats.filter(c =>
    `${c.type} ${c.client?.nom || ""}`.toLowerCase().includes(search.toLowerCase())
  );

  const TYPES = ["Mensuel", "Trimestriel", "Semestriel", "Annuel", "Ponctuel"];

  return (
    <>
      <style>{ADMIN_CSS}</style>
      <div className="adm-page">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebar} />
        <main className="adm-main">
          <div className="adm-header">
            <div className="adm-title"><div className="adm-title-icon">◳</div> Gestion des Contrats</div>
            <p className="adm-subtitle">{contrats.length} contrat(s) — {contrats.filter(actif).length} actif(s)</p>
          </div>

          {showForm && (
            <div className="adm-card" style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc", marginBottom: 16 }}>{editing ? "Modifier le contrat" : "Nouveau contrat"}</p>
              <div className="adm-form">
                <div className="adm-form-row">
                  <div>
                    <label style={{ fontSize: 11, color: "#64748b", display: "block", marginBottom: 4 }}>Date début *</label>
                    <input type="date" className="adm-input" style={{ width: "100%" }} value={form.dateDebut} onChange={e => setForm(p => ({ ...p, dateDebut: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: "#64748b", display: "block", marginBottom: 4 }}>Date fin</label>
                    <input type="date" className="adm-input" style={{ width: "100%" }} value={form.dateFin} onChange={e => setForm(p => ({ ...p, dateFin: e.target.value }))} />
                  </div>
                </div>
                <div className="adm-form-row">
                  <select className="adm-input" value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
                    <option value="">Type de contrat</option>
                    {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <input className="adm-input" type="number" placeholder="Montant (€)" value={form.montant} onChange={e => setForm(p => ({ ...p, montant: e.target.value }))} />
                </div>
                <select className="adm-input" value={form.clientId} onChange={e => setForm(p => ({ ...p, clientId: e.target.value }))}>
                  <option value="">Sélectionner un client *</option>
                  {clients.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
                </select>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="adm-btn-primary" onClick={save}>{editing ? "Enregistrer" : "Ajouter"}</button>
                  <button className="adm-btn-primary" style={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)" }} onClick={resetForm}>Annuler</button>
                </div>
              </div>
            </div>
          )}

          <div className="adm-filters">
            <input className="adm-input" style={{ flex: 1, minWidth: 220 }} placeholder="🔍 Rechercher..." value={search} onChange={e => setSearch(e.target.value)} />
            {!showForm && <button className="adm-btn-primary" onClick={() => setShowForm(true)}>+ Nouveau contrat</button>}
          </div>

          <div className="adm-table">
            {filtered.length === 0 && <div className="adm-empty">Aucun contrat trouvé</div>}
            {filtered.map(c => (
              <div key={c.id} className="adm-row">
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{c.client?.nom || "Client inconnu"}</div>
                  <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>
                    {c.dateDebut} → {c.dateFin || "Indéfini"}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {c.type && <span className="adm-badge" style={{ background: "rgba(99,102,241,0.12)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }}>{c.type}</span>}
                  {c.montant && <span style={{ fontSize: 13, fontWeight: 700, color: "#4ade80" }}>{c.montant} €</span>}
                  <span className="adm-badge" style={actif(c) ? { background: "rgba(34,197,94,0.12)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.2)" } : { background: "rgba(100,116,139,0.12)", color: "#64748b", border: "1px solid rgba(100,116,139,0.2)" }}>
                    {actif(c) ? "Actif" : "Expiré"}
                  </span>
                  <button className="adm-btn-sm adm-btn-edit" onClick={() => edit(c)}>✎</button>
                  <button className="adm-btn-sm adm-btn-del" onClick={() => del(c.id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
