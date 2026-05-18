import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminSidebar, { ADMIN_CSS } from "../../components/AdminSidebar";

const API = "http://localhost:8080/produits";

export default function AdminProduits() {
  const [produits, setProduits]   = useState([]);
  const [search, setSearch]       = useState("");
  const [sidebarOpen, setSidebar] = useState(false);
  const [showForm, setShowForm]   = useState(false);
  const [editing, setEditing]     = useState(null);
  const [form, setForm]           = useState({ nom: "", stock: "", prix: "", stockMin: "" });
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") navigate("/login");
    axios.get(API).then(r => setProduits(Array.isArray(r.data) ? r.data : [])).catch(() => {});
  }, [navigate]);

  const save = async () => {
    if (!form.nom) return;
    const payload = { nom: form.nom, stock: Number(form.stock), prix: Number(form.prix), stockMin: Number(form.stockMin) };
    if (editing) {
      const r = await axios.put(`${API}/${editing}`, payload);
      setProduits(prev => prev.map(p => p.id === editing ? r.data : p));
    } else {
      const r = await axios.post(API, payload);
      setProduits(prev => [...prev, r.data]);
    }
    resetForm();
  };

  const ajusterStock = async (id, delta) => {
    const r = await axios.put(`${API}/${id}/stock?quantite=${delta}`);
    setProduits(prev => prev.map(p => p.id === id ? r.data : p));
  };

  const del = async (id) => { await axios.delete(`${API}/${id}`); setProduits(prev => prev.filter(p => p.id !== id)); };

  const edit = (p) => {
    setEditing(p.id);
    setForm({ nom: p.nom, stock: p.stock, prix: p.prix, stockMin: p.stockMin });
    setShowForm(true);
  };

  const resetForm = () => { setShowForm(false); setEditing(null); setForm({ nom: "", stock: "", prix: "", stockMin: "" }); };

  const filtered = produits.filter(p => p.nom?.toLowerCase().includes(search.toLowerCase()));
  const alertes = produits.filter(p => p.stock <= p.stockMin).length;

  return (
    <>
      <style>{ADMIN_CSS}</style>
      <div className="adm-page">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebar} />
        <main className="adm-main">
          <div className="adm-header">
            <div className="adm-title"><div className="adm-title-icon">◑</div> Gestion des Stocks</div>
            <p className="adm-subtitle">{produits.length} produit(s) {alertes > 0 && <span style={{ color: "#f87171" }}>— ⚠️ {alertes} alerte(s) stock</span>}</p>
          </div>

          {showForm && (
            <div className="adm-card" style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#a5b4fc", marginBottom: 16 }}>{editing ? "Modifier le produit" : "Nouveau produit"}</p>
              <div className="adm-form">
                <input className="adm-input" placeholder="Nom du produit *" value={form.nom} onChange={e => setForm(p => ({ ...p, nom: e.target.value }))} />
                <div className="adm-form-row">
                  <input className="adm-input" type="number" placeholder="Stock actuel" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} />
                  <input className="adm-input" type="number" placeholder="Stock minimum (alerte)" value={form.stockMin} onChange={e => setForm(p => ({ ...p, stockMin: e.target.value }))} />
                  <input className="adm-input" type="number" step="0.01" placeholder="Prix unitaire (€)" value={form.prix} onChange={e => setForm(p => ({ ...p, prix: e.target.value }))} />
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button className="adm-btn-primary" onClick={save}>{editing ? "Enregistrer" : "Ajouter"}</button>
                  <button className="adm-btn-primary" style={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)" }} onClick={resetForm}>Annuler</button>
                </div>
              </div>
            </div>
          )}

          <div className="adm-filters">
            <input className="adm-input" style={{ flex: 1 }} placeholder="🔍 Rechercher un produit..." value={search} onChange={e => setSearch(e.target.value)} />
            {!showForm && <button className="adm-btn-primary" onClick={() => setShowForm(true)}>+ Nouveau produit</button>}
          </div>

          <div className="adm-table">
            {filtered.length === 0 && <div className="adm-empty">Aucun produit trouvé</div>}
            {filtered.map(p => {
              const enAlerte = p.stock <= p.stockMin;
              return (
                <div key={p.id} className="adm-row" style={{ borderColor: enAlerte ? "rgba(239,68,68,0.2)" : undefined }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{p.nom}</div>
                    <div style={{ fontSize: 12, color: "#475569", marginTop: 2 }}>
                      Prix : {p.prix?.toFixed(2)} € · Seuil min : {p.stockMin}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    {enAlerte && <span className="adm-badge" style={{ background: "rgba(239,68,68,0.12)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)" }}>⚠️ Stock bas</span>}
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button className="adm-btn-sm" style={{ background: "rgba(239,68,68,0.12)", color: "#f87171", border: "1px solid rgba(239,68,68,0.2)" }} onClick={() => ajusterStock(p.id, -1)}>−</button>
                      <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 18, color: enAlerte ? "#f87171" : "#f1f5f9", minWidth: 32, textAlign: "center" }}>{p.stock}</span>
                      <button className="adm-btn-sm" style={{ background: "rgba(34,197,94,0.12)", color: "#4ade80", border: "1px solid rgba(34,197,94,0.2)" }} onClick={() => ajusterStock(p.id, 1)}>+</button>
                    </div>
                    <button className="adm-btn-sm adm-btn-edit" onClick={() => edit(p)}>✎</button>
                    <button className="adm-btn-sm adm-btn-del" onClick={() => del(p.id)}>🗑</button>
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
