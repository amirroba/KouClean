import { Link, useLocation } from "react-router-dom";

const NAV = [
  { icon: "▤", label: "Dashboard",     path: "/admin" },
  { icon: "◈", label: "Devis",         path: "/admin/devis" },
  { icon: "◎", label: "Clients",       path: "/admin/clients" },
  { icon: "◉", label: "Agents",        path: "/admin/agents" },
  { icon: "◫", label: "Sites",         path: "/admin/sites" },
  { icon: "◰", label: "Interventions", path: "/admin/interventions" },
  { icon: "◳", label: "Contrats",      path: "/admin/contrats" },
  { icon: "◷", label: "Factures",      path: "/admin/factures" },
  { icon: "◑", label: "Stocks",        path: "/admin/produits" },
  { icon: "◐", label: "Reporting",     path: "/admin/reporting" },
];

export const ADMIN_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #080c14; }
  .adm-page { min-height: 100vh; background: #080c14; font-family: 'DM Sans', sans-serif; color: #e2e8f0; }
  .adm-overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 99; backdrop-filter: blur(2px); }
  .adm-overlay.open { display: block; }
  .adm-sidebar { position: fixed; top: 0; left: 0; width: 220px; height: 100vh; background: #0d1117; border-right: 1px solid rgba(255,255,255,0.06); display: flex; flex-direction: column; padding: 28px 16px; gap: 2px; z-index: 100; transition: transform 0.28s cubic-bezier(.4,0,.2,1); overflow-y: auto; }
  .adm-logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; color: #fff; margin-bottom: 24px; letter-spacing: -0.5px; display: flex; align-items: center; gap: 10px; padding: 0 4px; }
  .adm-logo-dot { width: 8px; height: 8px; background: #6366f1; border-radius: 50%; box-shadow: 0 0 10px #6366f1aa; flex-shrink: 0; }
  .adm-nav-link { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 10px; text-decoration: none; color: #64748b; font-size: 13px; font-weight: 500; transition: background 0.2s, color 0.2s; }
  .adm-nav-link:hover { background: rgba(99,102,241,0.1); color: #c7d2fe; }
  .adm-nav-link.active { background: rgba(99,102,241,0.15); color: #a5b4fc; }
  .adm-nav-icon { font-size: 15px; width: 18px; text-align: center; }
  .adm-topbar { display: none; position: sticky; top: 0; z-index: 98; background: #0d1117; border-bottom: 1px solid rgba(255,255,255,0.06); padding: 14px 20px; align-items: center; justify-content: space-between; }
  .adm-hamburger { background: none; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; gap: 5px; padding: 8px; }
  .adm-hamburger span { display: block; width: 18px; height: 2px; background: #94a3b8; border-radius: 2px; }
  .adm-topbar-logo { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 17px; color: #fff; display: flex; align-items: center; gap: 8px; }
  .adm-main { margin-left: 220px; padding: 40px 48px; min-height: 100vh; }
  .adm-header { margin-bottom: 32px; }
  .adm-title { font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800; color: #f1f5f9; letter-spacing: -0.5px; display: flex; align-items: center; gap: 12px; }
  .adm-title-icon { width: 36px; height: 36px; background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; box-shadow: 0 4px 16px rgba(99,102,241,0.4); flex-shrink: 0; }
  .adm-subtitle { color: #64748b; font-size: 14px; margin-top: 4px; }
  .adm-card { background: #0d1117; border: 1px solid rgba(255,255,255,0.06); border-radius: 14px; padding: 20px 24px; }
  .adm-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 18px; background: #0d1117; border: 1px solid rgba(255,255,255,0.05); border-radius: 12px; transition: border-color 0.2s; }
  .adm-row:hover { border-color: rgba(99,102,241,0.2); }
  .adm-table { display: flex; flex-direction: column; gap: 8px; }
  .adm-empty { text-align: center; padding: 60px; color: #334155; font-size: 14px; }
  .adm-input { padding: 9px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.08); background: #0d1117; color: #e2e8f0; font-size: 13px; font-family: 'DM Sans', sans-serif; outline: none; transition: border-color 0.2s; }
  .adm-input:focus { border-color: rgba(99,102,241,0.5); }
  .adm-btn-primary { padding: 9px 18px; background: linear-gradient(135deg, #6366f1, #8b5cf6); border: none; border-radius: 10px; color: white; font-size: 13px; font-weight: 600; cursor: pointer; transition: opacity 0.2s, transform 0.1s; }
  .adm-btn-primary:hover { opacity: 0.9; transform: translateY(-1px); }
  .adm-btn-sm { width: 32px; height: 32px; border-radius: 8px; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 13px; transition: opacity 0.15s; }
  .adm-btn-sm:hover { opacity: 0.8; }
  .adm-btn-del { background: rgba(239,68,68,0.12); color: #f87171; border: 1px solid rgba(239,68,68,0.2); }
  .adm-btn-edit { background: rgba(99,102,241,0.12); color: #a5b4fc; border: 1px solid rgba(99,102,241,0.2); }
  .adm-badge { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border-radius: 8px; font-size: 11px; font-weight: 600; }
  .adm-filters { display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
  .adm-form { display: flex; flex-direction: column; gap: 12px; }
  .adm-form-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
  @media (max-width: 1024px) {
    .adm-sidebar { transform: translateX(-100%); }
    .adm-sidebar.open { transform: translateX(0); }
    .adm-topbar { display: flex; }
    .adm-main { margin-left: 0; padding: 24px; }
  }
  @media (max-width: 640px) {
    .adm-main { padding: 16px; }
  }
`;

export default function AdminSidebar({ open, setOpen }) {
  const location = useLocation();

  return (
    <>
      <div className={`adm-overlay ${open ? "open" : ""}`} onClick={() => setOpen(false)} />

      {/* TOPBAR mobile */}
      <div className="adm-topbar">
        <button className="adm-hamburger" onClick={() => setOpen(true)}>
          <span /><span /><span />
        </button>
        <div className="adm-topbar-logo">
          <div className="adm-logo-dot" /> AdminPanel
        </div>
        <div style={{ width: 38 }} />
      </div>

      {/* SIDEBAR */}
      <aside className={`adm-sidebar ${open ? "open" : ""}`}>
        <div className="adm-logo">
          <div className="adm-logo-dot" /> AdminPanel
        </div>
        {NAV.map(({ icon, label, path }) => (
          <Link
            key={path}
            to={path}
            className={`adm-nav-link ${location.pathname === path ? "active" : ""}`}
            onClick={() => setOpen(false)}
          >
            <span className="adm-nav-icon">{icon}</span> {label}
          </Link>
        ))}
      </aside>
    </>
  );
}
