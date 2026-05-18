import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminSidebar, { ADMIN_CSS } from "../../components/AdminSidebar";

const API      = "http://localhost:8080/interventions";
const API_AGT  = "http://localhost:8080/agents";
const API_SITE = "http://localhost:8080/sites";

const STATUTS = ["PLANIFIEE", "EN_COURS", "TERMINEE", "ANNULEE"];

const STATUT_STYLE = {
  PLANIFIEE:  { bg: "rgba(99,102,241,0.12)",   color: "#a5b4fc", border: "rgba(99,102,241,0.25)"   },
  EN_COURS:   { bg: "rgba(251,146,60,0.12)",   color: "#fb923c", border: "rgba(251,146,60,0.25)"   },
  TERMINEE:   { bg: "rgba(34,197,94,0.12)",    color: "#4ade80", border: "rgba(34,197,94,0.25)"    },
  ANNULEE:    { bg: "rgba(239,68,68,0.12)",    color: "#f87171", border: "rgba(239,68,68,0.25)"    },
};

export default function AdminInterventions() {
  const [interventions, setInterventions] = useState([]);
  const [agents, setAgents]               = useState([]);
  const [sites, setSites]                 = useState([]);
  const [sidebarOpen, setSidebar]         = useState(false);
  const [showForm, setShowForm]           = useState(false);
  const [editing, setEditing]             = useState(null);
  const [filterStatut, setFilterStatut]   = useState("");
  const [currentMonth, setCurrentMonth]   = useState(new Date());
  const [vue, setVue]                     = useState("calendrier");
  const [form, setForm]                   = useState({ date: "", heure: "", statut: "PLANIFIEE", description: "", agentId: "", siteId: "" });
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") navigate("/login");
    axios.get(API).then(r => setInterventions(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    axios.get(API_AGT).then(r => setAgents(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    axios.get(API_SITE).then(r => setSites(Array.isArray(r.data) ? r.data : [])).catch(() => {});
  }, [navigate]);

  const save = async () => {
    if (!form.date) return;
    const payload = {
      date: form.date, heure: form.heure, statut: form.statut, description: form.description,
      agent: form.agentId ? { id: Number(form.agentId) } : null,
      site:  form.siteId  ? { id: Number(form.siteId)  } : null,
    };
    if (editing) {
      const r = await axios.put(`${API}/${editing}`, payload);
      setInterventions(prev => prev.map(i => i.id === editing ? r.data : i));
    } else {
      const r = await axios.post(API, payload);
      setInterventions(prev => [...prev, r.data]);
    }
    resetForm();
  };

  const del = async (id) => { await axios.delete(`${API}/${id}`); setInterventions(prev => prev.filter(i => i.id !== id)); };

  const updateStatut = async (id, statut) => {
    await axios.put(`${API}/${id}`, { ...interventions.find(i => i.id === id), statut });
    setInterventions(prev => prev.map(i => i.id === id ? { ...i, statut } : i));
  };

  const edit = (i) => {
    setEditing(i.id);
    setForm({ date: i.date || "", heure: i.heure || "", statut: i.statut || "PLANIFIEE", description: i.description || "", agentId: i.agent?.id || "", siteId: i.site?.id || "" });
    setShowForm(true); setVue("liste");
  };

  const resetForm = () => { setShowForm(false); setEditing(null); setForm({ date: "", heure: "", statut: "PLANIFIEE", description: "", agentId: "", siteId: "" }); };

  // ── Calendrier ──
  const calDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const blanks = (firstDay + 6) % 7;
    const days = [];
    for (let i = 0; i < blanks; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(new Date(year, month, d));
    return days;
  }, [currentMonth]);

  const getIntervsForDay = (day) => {
    if (!day) return [];
    const iso = day.toISOString().slice(0, 10);
    return interventions.filter(i => i.date === iso);
  };

  const prevMonth = () => setCurrentMonth(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  const nextMonth = () => setCurrentMonth(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));

  const moisLabel = currentMonth.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const filtered = interventions.filter(i => !filterStatut || i.statut === filterStatut);

  return (
    <>
      <style>{ADMIN_CSS}{`
        .cal-grid { display: grid; grid-template-columns: repeat(7,1fr); gap: 4px; }
        .cal-header { text-align: center; font-size: 11px; font-weight: 700; color: #334155; text-transform: uppercase; padding: 8px 0; letter-spacing: 0.06em; }
        .cal-day { min-height: 80px; background: #0d1117; border: 1px solid rgba(255,255,255,0.04); border-radius: 10px; padding: 8px; cursor: default; transition: border-color 0.2s; }
        .cal-day:hover { border-color: rgba(99,102,241,0.2); }
        .cal-day.today { border-color: rgba(99,102,241,0.5); }
        .cal-day-num { font-size: 12px; font-weight: 700; color: #475569; margin-bottom: 4px; }
        .cal-day.today .cal-day-num { color: #a5b4fc; }
        .cal-dot { font-size: 10px; padding: 2px 5px; border-radius: 4px; margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .vue-btn { padding: 7px 16px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.08); background: transparent; color: #64748b; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
        .vue-btn.active { background: rgba(99,102,241,0.15); color: #a5b4fc; border-color: rgba(99,102,241,0.3); }
      `}</style>
      <div className="adm-page">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebar} />
        <main className="adm-main">
          <div className="adm-header">
            <div className="adm-title"><div className="adm-title-icon">◰</div> Planning des Interventions</div>
            <p className="adm-subtitle">{interventions.length} intervention(s) — {interventions.filter(i => i.statut === "PLANIFIEE").length} planifiée(s)</p>
          </div>

          {/* FORMULAIRE */}
          {showForm && (
            <div className="adm-card" style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc", marginBottom: 16 }}>{editing ? "Modifier l'intervention" : "Nouvelle intervention"}</p>
              <div className="adm-form">
                <div className="adm-form-row">
                  <div>
                    <label style={{ fontSize: 11, color: "#64748b", display: "block", marginBottom: 4 }}>Date *</label>
                    <input type="date" className="adm-input" style={{ width: "100%" }} value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: "#64748b", display: "block", marginBottom: 4 }}>Heure</label>
                    <input type="time" className="adm-input" style={{ width: "100%" }} value={form.heure} onChange={e => setForm(p => ({ ...p, heure: e.target.value }))} />
                  </div>
                </div>
                <div className="adm-form-row">
                  <select className="adm-input" value={form.agentId} onChange={e => setForm(p => ({ ...p, agentId: e.target.value }))}>
                    <option value="">Affecter un agent</option>
                    {agents.map(a => <option key={a.id} value={a.id}>{a.nom} {a.prenom}</option>)}
                  </select>
                  <select className="adm-input" value={form.siteId} onChange={e => setForm(p => ({ ...p, siteId: e.target.value }))}>
                    <option value="">Sélectionner un site</option>
                    {sites.map(s => <option key={s.id} value={s.id}>{s.nom}</option>)}
                  </select>
                </div>
                <select className="adm-input" value={form.statut} onChange={e => setForm(p => ({ ...p, statut: e.target.value }))}>
                  {STATUTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <textarea className="adm-input" placeholder="Description de la mission..." rows={3} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} style={{ resize: "vertical" }} />
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="adm-btn-primary" onClick={save}>{editing ? "Enregistrer" : "Planifier"}</button>
                  <button className="adm-btn-primary" style={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)" }} onClick={resetForm}>Annuler</button>
                </div>
              </div>
            </div>
          )}

          {/* BARRE DE CONTRÔLE */}
          <div className="adm-filters" style={{ justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 8 }}>
              <button className={`vue-btn ${vue === "calendrier" ? "active" : ""}`} onClick={() => setVue("calendrier")}>📅 Calendrier</button>
              <button className={`vue-btn ${vue === "liste" ? "active" : ""}`} onClick={() => setVue("liste")}>☰ Liste</button>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <select className="adm-input" value={filterStatut} onChange={e => setFilterStatut(e.target.value)}>
                <option value="">Tous les statuts</option>
                {STATUTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {!showForm && <button className="adm-btn-primary" onClick={() => { setShowForm(true); setVue("liste"); }}>+ Planifier</button>}
            </div>
          </div>

          {/* VUE CALENDRIER */}
          {vue === "calendrier" && (
            <div className="adm-card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <button className="adm-btn-primary" style={{ padding: "6px 14px" }} onClick={prevMonth}>←</button>
                <span style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, color: "#f1f5f9", textTransform: "capitalize" }}>{moisLabel}</span>
                <button className="adm-btn-primary" style={{ padding: "6px 14px" }} onClick={nextMonth}>→</button>
              </div>
              <div className="cal-grid">
                {JOURS.map(j => <div key={j} className="cal-header">{j}</div>)}
                {calDays.map((day, idx) => {
                  if (!day) return <div key={`blank-${idx}`} />;
                  const today = new Date(); const isToday = day.toDateString() === today.toDateString();
                  const dayIntervs = getIntervsForDay(day);
                  return (
                    <div key={day.toISOString()} className={`cal-day ${isToday ? "today" : ""}`}>
                      <div className="cal-day-num">{day.getDate()}</div>
                      {dayIntervs.slice(0, 3).map(i => {
                        const s = STATUT_STYLE[i.statut] || STATUT_STYLE.PLANIFIEE;
                        return (
                          <div key={i.id} className="cal-dot" style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>
                            {i.heure} {i.site?.nom || "Site ?"}
                          </div>
                        );
                      })}
                      {dayIntervs.length > 3 && <div style={{ fontSize: 10, color: "#475569" }}>+{dayIntervs.length - 3}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* VUE LISTE */}
          {vue === "liste" && (
            <div className="adm-table">
              {filtered.length === 0 && <div className="adm-empty">Aucune intervention trouvée</div>}
              {filtered.map(i => {
                const s = STATUT_STYLE[i.statut] || STATUT_STYLE.PLANIFIEE;
                return (
                  <div key={i.id} className="adm-row">
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>
                        📅 {i.date} {i.heure && `à ${i.heure}`}
                      </div>
                      <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>
                        📍 {i.site?.nom || "Site non défini"} — 👤 {i.agent ? `${i.agent.nom} ${i.agent.prenom}` : "Non assigné"}
                      </div>
                      {i.description && <div style={{ fontSize: 11, color: "#334155", marginTop: 2 }}>{i.description}</div>}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span className="adm-badge" style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}>{i.statut}</span>
                      <select value={i.statut} onChange={e => updateStatut(i.id, e.target.value)}
                        style={{ background: "#0d1117", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8", borderRadius: 8, padding: "5px 8px", fontSize: 12 }}>
                        {STATUTS.map(st => <option key={st} value={st}>{st}</option>)}
                      </select>
                      <button className="adm-btn-sm adm-btn-edit" onClick={() => edit(i)}>✎</button>
                      <button className="adm-btn-sm adm-btn-del" onClick={() => del(i.id)}>🗑</button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </>
  );
}
