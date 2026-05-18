import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const styles = `

  .navbar {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 1000;
    transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
    padding: 0 40px;
  }

  .navbar.top { background: transparent; }

  .navbar.scrolled {
    background: var(--marine-deep);
    box-shadow: 0 4px 30px rgba(17,28,51,0.5);
    border-bottom: 1px solid rgba(33,150,243,0.15);
  }

  .navbar-inner {
    max-width: 1200px;
    margin: 0 auto;
    height: 76px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
    list-style: none;
    flex: 1;
    justify-content: center;
  }

  .nav-links a {
    color: rgba(255,255,255,0.72);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 8px;
  }

  .nav-links a:hover {
    color: white;
    background: rgba(33,150,243,0.14);
  }

  .nav-links a.active {
    color: #2196f3;
    background: rgba(33,150,243,0.14);
  }

  .nav-cta {
    background: var(--blue);
    color: white;
    border: none;
    padding: 10px 22px;
    border-radius: 8px;
    text-decoration: none;
  }

  .admin-btn {
    background: #ef4444;
    color: white;
    padding: 8px 14px;
    border-radius: 8px;
    text-decoration: none;
    font-size: 13px;
    font-weight: bold;
    margin-left: 10px;
  }

  .nav-mobile {
    display: none;
    position: fixed;
    top: 76px;
    left: 0;
    right: 0;
    background: var(--marine-deep);
    padding: 16px;
    flex-direction: column;
    gap: 10px;
  }

  .nav-mobile.open { display: flex; }

  .nav-mobile a {
    color: white;
    text-decoration: none;
    padding: 10px;
  }

  .nav-mobile .admin {
    background: #ef4444;
    border-radius: 8px;
  }
`;

const navItems = [
  { label: "Accueil", path: "/" },
  { label: "Services", path: "/services" },
  { label: "À propos", path: "/about" },
  { label: "Clients", path: "/clients" },
  { label: "Contact", path: "/contact" },
  { label: "Admin",    path: "/login" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const role = localStorage.getItem("role"); // 🔐 ADMIN CHECK

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <style>{styles}</style>

      <nav className={`navbar ${scrolled ? "scrolled" : "top"}`}>
        <div className="navbar-inner">

          {/* LOGO */}
          <Link to="/" className="nav-logo">
            <span style={{ color: "white", fontWeight: "bold" }}>
              KOUCLEAN
            </span>
          </Link>

          {/* MENU */}
          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={location.pathname === item.path ? "active" : ""}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA + ADMIN BUTTON */}
          <div style={{ display: "flex", alignItems: "center" }}>

            <Link to="/devis" className="nav-cta">
              📋 Devis gratuit
            </Link>

            
          </div>

        </div>
      </nav>

      {/* MOBILE */}
      <div className={`nav-mobile ${menuOpen ? "open" : ""}`}>
        {navItems.map(item => (
          <Link key={item.path} to={item.path}>
            {item.label}
          </Link>
        ))}

        <Link to="/devis">📋 Devis gratuit</Link>

        {/* 🔥 ADMIN MOBILE */}
        {role === "admin" && (
          <Link to="/admin" className="admin">
            ⚙ Admin
          </Link>
        )}
      </div>
    </>
  );
}