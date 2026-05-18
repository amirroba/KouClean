import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminSidebar, { ADMIN_CSS } from "../../components/AdminSidebar";

const API = "http://localhost:8080/agents";

export default function AdminAgents() {
  const [agents, setAgents]       = useState([]);
  const [search, setSearch]       = useState("");
  const [sidebarOpen, setSidebar] = useState(false);
  const [showForm, setShowForm]   = useState(false);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState({ nom: "", prenom: "", email: "", telephone: "", poste: "" });
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") navigate("/login");
    axios.get(API).then(r => setAgents(Array.isArray(r.data) ? r.data : [])).catch(() => setAgents([]));
  }, [navigate]);

  const save = async () => {
    if (!form.nom || !form.prenom) return;
    if (editing) {
      const r = await axios.put(`${API}/${editing}`, form);
      setAgents(prev => prev.map(a => a.id === editing ? r.data : a));
    } else {
      const r = await axios.post(API, form);
      setAgents(prev => [...prev, r.data]);
    }
    resetForm();
  };

  const del = async (id) => {
    await axios.delete(`${API}/${id}`);
    setAgents(prev => prev.filter(a => a.id !== id));
  };

  const edit = (a) => {
    setEditing(a.id);
    setForm({ nom: a.nom, prenom: a.prenom, email: a.email || "", telephone: a.telephone || "", poste: a.poste || "" });
    setShowForm(true);
  };

  const resetForm = () => {
    setShowForm(false); setEditing(null);
    setForm({ nom: "", prenom: "", email: "", telephone: "", poste: "" });
  };

  const filtered = agents.filter(a =>
    `${a.nom} ${a.prenom} ${a.email} ${a.poste}`.toLowerCase().includes(search.toLowerCase())
  );

  const POSTES = ["Agent de nettoyage", "Chef d'équipe", "Superviseur", "Technicien", "Coordinateur"];

  return (
    <>
      <style>{ADMIN_CSS}</style>
      <div className="adm-page">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebar} />

        <main className="adm-main">
          <div className="adm-header">
            <div className="adm-title">
              <div className="adm-title-icon">◉</div> Gestion des Agents
            </div>
            <p className="adm-subtitle">{agents.length} agent(s) enregistré(s)</p>
          </div>

          {/* FORMULAIRE */}
          {showForm && (
            <div className="adm-card" style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc", marginBottom: 16 }}>
                {editing ? "Modifier l'agent" : "Nouvel agent"}
              </p>
              <div className="adm-form">
                <div className="adm-form-row">
                  <input className="adm-input" placeholder="Nom *" value={form.nom} onChange={e => setForm(p => ({ ...p, nom: e.target.value }))} />
                  <input className="adm-input" placeholder="Prénom *" value={form.prenom} onChange={e => setForm(p => ({ ...p, prenom: e.target.value }))} />
                </div>
                <div className="adm-form-row">
                  <input className="adm-input" placeholder="Email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                  <input className="adm-input" placeholder="Téléphone" value={form.telephone} onChange={e => setForm(p => ({ ...p, telephone: e.target.value }))} />
                </div>
                <select className="adm-input" value={form.poste} onChange={e => setForm(p => ({ ...p, poste: e.target.value }))}>
                  <option value="">Sélectionner un poste</option>
                  {POSTES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="adm-btn-primary" onClick={save}>{editing ? "Enregistrer" : "Ajouter"}</button>
                  <button className="adm-btn-primary" style={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)" }} onClick={resetForm}>Annuler</button>
                </div>
              </div>
            </div>
          )}

          {/* FILTRES */}
          <div className="adm-filters">
            <input className="adm-input" style={{ flex: 1, minWidth: 220 }} placeholder="🔍 Rechercher un agent..." value={search} onChange={e => setSearch(e.target.value)} />
            {!showForm && <button className="adm-btn-primary" onClick={() => setShowForm(true)}>+ Nouvel agent</button>}
          </div>

          {/* LISTE */}
          <div className="adm-table">
            {filtered.length === 0 && <div className="adm-empty">Aucun agent trouvé</div>}
            {filtered.map(a => (
              <div key={a.id} className="adm-row">
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne", fontWeight: 800, fontSize: 15, color: "#fff", flexShrink: 0 }}>
                    {(a.nom?.[0] || "?").toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{a.nom} {a.prenom}</div>
                    <div style={{ fontSize: 12, color: "#475569" }}>{a.email}</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  {a.poste && <span className="adm-badge" style={{ background: "rgba(99,102,241,0.12)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }}>{a.poste}</span>}
                  {a.telephone && <span style={{ fontSize: 12, color: "#64748b" }}>📞 {a.telephone}</span>}
                  <button className="adm-btn-sm adm-btn-edit" onClick={() => edit(a)}>✎</button>
                  <button className="adm-btn-sm adm-btn-del" onClick={() => del(a.id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
