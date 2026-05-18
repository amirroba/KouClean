import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminSidebar, { ADMIN_CSS } from "../../components/AdminSidebar";

const API     = "http://localhost:8080/interventions";
const API_PHO = "http://localhost:8080/photos";

export default function AdminReporting() {
  const [interventions, setInterventions] = useState([]);
  const [search, setSearch]               = useState("");
  const [sidebarOpen, setSidebar]         = useState(false);
  const [uploading, setUploading]         = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("role") !== "admin") navigate("/login");
    axios.get(API).then(r => setInterventions(Array.isArray(r.data) ? r.data : [])).catch(() => {});
  }, [navigate]);

  const uploadPhoto = async (interventionId, file, type) => {
    const key = `${interventionId}-${type}`;
    setUploading(p => ({ ...p, [key]: true }));
    const formData = new FormData();
    formData.append("file", file);
    try {
      const r = await axios.post(`${API_PHO}/${interventionId}/${type}`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const url = r.data.url;
      setInterventions(prev => prev.map(i =>
        i.id === interventionId
          ? { ...i, [type === "avant" ? "photoAvant" : "photoApres"]: url }
          : i
      ));
    } catch (e) {
      alert("Erreur upload : " + (e.response?.data || e.message));
    } finally {
      setUploading(p => ({ ...p, [key]: false }));
    }
  };

  const filtered = interventions.filter(i =>
    `${i.date || ""} ${i.site?.nom || ""} ${i.agent?.nom || ""}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{ADMIN_CSS}{`
        .photo-box { width: 100%; aspect-ratio: 4/3; border-radius: 10px; border: 2px dashed rgba(255,255,255,0.1); display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; transition: border-color 0.2s; position: relative; overflow: hidden; background: #080c14; }
        .photo-box:hover { border-color: rgba(99,102,241,0.4); }
        .photo-box img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 8px; }
        .photo-box input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
        .photo-label { font-size: 11px; color: #475569; text-align: center; padding: 8px; z-index: 1; pointer-events: none; }
        .photo-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 2; border-radius: 8px; }
        .photo-section { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
      `}</style>
      <div className="adm-page">
        <AdminSidebar open={sidebarOpen} setOpen={setSidebar} />
        <main className="adm-main">
          <div className="adm-header">
            <div className="adm-title"><div className="adm-title-icon">◐</div> Reporting Qualité</div>
            <p className="adm-subtitle">Upload photos avant/après intervention</p>
          </div>

          <div className="adm-filters">
            <input className="adm-input" style={{ flex: 1 }} placeholder="🔍 Rechercher par date, site ou agent..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {filtered.length === 0 && <div className="adm-empty">Aucune intervention trouvée</div>}
            {filtered.map(i => (
              <div key={i.id} className="adm-card">
                {/* EN-TÊTE */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0" }}>
                      📅 {i.date} {i.heure && `à ${i.heure}`}
                    </div>
                    <div style={{ fontSize: 13, color: "#64748b", marginTop: 3 }}>
                      📍 {i.site?.nom || "Site non défini"} — 👤 {i.agent ? `${i.agent.nom} ${i.agent.prenom}` : "Non assigné"}
                    </div>
                    {i.description && <div style={{ fontSize: 12, color: "#475569", marginTop: 3 }}>{i.description}</div>}
                  </div>
                  <span style={{ fontSize: 11, padding: "4px 10px", borderRadius: 8, background: "rgba(99,102,241,0.12)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)", fontWeight: 600 }}>
                    {i.statut}
                  </span>
                </div>

                {/* PHOTOS */}
                <div className="photo-section">
                  {/* AVANT */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#fb923c", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>📷 Avant</div>
                    <label className="photo-box">
                      {i.photoAvant && <img src={i.photoAvant} alt="avant" />}
                      <input type="file" accept="image/*" onChange={e => e.target.files[0] && uploadPhoto(i.id, e.target.files[0], "avant")} />
                      {uploading[`${i.id}-avant`]
                        ? <div className="photo-overlay"><span style={{ color: "#fb923c", fontSize: 13 }}>Upload...</span></div>
                        : !i.photoAvant && <div className="photo-label">Cliquer pour uploader<br />la photo AVANT</div>
                      }
                    </label>
                  </div>
                  {/* APRÈS */}
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#4ade80", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>📷 Après</div>
                    <label className="photo-box">
                      {i.photoApres && <img src={i.photoApres} alt="après" />}
                      <input type="file" accept="image/*" onChange={e => e.target.files[0] && uploadPhoto(i.id, e.target.files[0], "apres")} />
                      {uploading[`${i.id}-apres`]
                        ? <div className="photo-overlay"><span style={{ color: "#4ade80", fontSize: 13 }}>Upload...</span></div>
                        : !i.photoApres && <div className="photo-label">Cliquer pour uploader<br />la photo APRÈS</div>
                      }
                    </label>
                  </div>
                </div>

                {/* STATUT PHOTOS */}
                <div style={{ marginTop: 10, fontSize: 11, color: "#334155", display: "flex", gap: 12 }}>
                  <span style={{ color: i.photoAvant ? "#4ade80" : "#475569" }}>{i.photoAvant ? "✓ Photo avant" : "○ Photo avant manquante"}</span>
                  <span style={{ color: i.photoApres ? "#4ade80" : "#475569" }}>{i.photoApres ? "✓ Photo après" : "○ Photo après manquante"}</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
