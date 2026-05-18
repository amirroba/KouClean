import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminSidebar, { ADMIN_CSS } from "../../components/AdminSidebar";

const API      = "http://localhost:8080/sites";
const API_CLI  = "http://localhost:8080/clients";

export default function AdminSites() {
  const [sites, setSites]         = useState([]);
  const [clients, setClients]     = useState([]);
  const [search, setSearch]       = useState("");
  const [sidebarOpen, setSidebar] = useState(false);
  const [showForm, setShowForm]   = useState(false);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState({ nom: "", adresse: "", client: null });
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") navigate("/login");
    axios.get(API).then(r => setSites(Array.isArray(r.data) ? r.data : [])).catch(() => setSites([]));
    axios.get(API_CLI).then(r => setClients(Array.isArray(r.data) ? r.data : [])).catch(() => setClients([]));
  }, [navigate]);

  const save = async () => {
    if (!form.nom) return;
    const payload = { ...form, client: form.clientId ? { id: Number(form.clientId) } : null };
    if (editing) {
      const r = await axios.put(`${API}/${editing}`, payload);
      setSites(prev => prev.map(s => s.id === editing ? r.data : s));
    } else {
      const r = await axios.post(API, payload);
      setSites(prev => [...prev, r.data]);
    }
    resetForm();
  };

  const del = async (id) => {
    await axios.delete(`${API}/${id}`);
    setSites(prev => prev.filter(s => s.id !== id));
  };

  const edit = (s) => {
    setEditing(s.id);
    setForm({ nom: s.nom, adresse: s.adresse || "", clientId: s.client?.id || "" });
    setShowForm(true);
  };

  const resetForm = () => { setShowForm(false); setEditing(null); setForm({ nom: "", adresse: "", clientId: "" }); };

  const filtered = sites.filter(s =>
    `${s.nom} ${s.adresse} ${s.client?.nom || ""}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{ADMIN_CSS}</style>
      <div className="adm-page">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebar} />
        <main className="adm-main">
          <div className="adm-header">
            <div className="adm-title"><div className="adm-title-icon">◫</div> Gestion des Sites</div>
            <p className="adm-subtitle">{sites.length} site(s) d'intervention</p>
          </div>

          {showForm && (
            <div className="adm-card" style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc", marginBottom: 16 }}>{editing ? "Modifier le site" : "Nouveau site"}</p>
              <div className="adm-form">
                <div className="adm-form-row">
                  <input className="adm-input" placeholder="Nom du site *" value={form.nom || ""} onChange={e => setForm(p => ({ ...p, nom: e.target.value }))} />
                  <input className="adm-input" placeholder="Adresse" value={form.adresse || ""} onChange={e => setForm(p => ({ ...p, adresse: e.target.value }))} />
                </div>
                <select className="adm-input" value={form.clientId || ""} onChange={e => setForm(p => ({ ...p, clientId: e.target.value }))}>
                  <option value="">Associer un client (optionnel)</option>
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
            <input className="adm-input" style={{ flex: 1, minWidth: 220 }} placeholder="🔍 Rechercher un site..." value={search} onChange={e => setSearch(e.target.value)} />
            {!showForm && <button className="adm-btn-primary" onClick={() => setShowForm(true)}>+ Nouveau site</button>}
          </div>

          <div className="adm-table">
            {filtered.length === 0 && <div className="adm-empty">Aucun site trouvé</div>}
            {filtered.map(s => (
              <div key={s.id} className="adm-row">
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>📍 {s.nom}</div>
                  <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>{s.adresse || "—"}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {s.client && <span className="adm-badge" style={{ background: "rgba(34,197,94,0.12)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.2)" }}>Client : {s.client.nom}</span>}
                  <button className="adm-btn-sm adm-btn-edit" onClick={() => edit(s)}>✎</button>
                  <button className="adm-btn-sm adm-btn-del" onClick={() => del(s.id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
