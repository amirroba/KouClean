import { Link } from "react-router-dom";

const styles = `
  .footer {
    background: var(--marine-deep);
    border-top: 1px solid rgba(33,150,243,0.12);
    padding: 70px 40px 0;
  }

  .footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 60px;
  }

  .footer-brand .footer-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    text-decoration: none;
    margin-bottom: 18px;
  }

  .footer-brand .footer-logo img {
    height: 44px;
    width: auto;
    
    opacity: 0.9;
  }

  .footer-logo-text-name {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 1px;
    color: var(--white);
  }

  .footer-logo-text-name span { color: var(--blue); }
  .footer-logo-text-sub {
    font-size: 9px;
    letter-spacing: 2.5px;
    text-transform: uppercase;
    color: rgba(255,255,255,0.4);
  }

  .footer-desc {
    font-size: 13px;
    color: rgba(255,255,255,0.5);
    line-height: 1.8;
    max-width: 280px;
    margin-bottom: 24px;
  }

  .footer-socials {
    display: flex;
    gap: 10px;
  }

  .footer-social-btn {
    width: 36px; height: 36px;
    border-radius: 8px;
    background: rgba(33,150,243,0.12);
    border: 1px solid rgba(33,150,243,0.2);
    display: flex; align-items: center; justify-content: center;
    color: rgba(255,255,255,0.6);
    font-size: 15px;
    transition: all 0.25s;
    text-decoration: none;
    cursor: pointer;
  }

  .footer-social-btn:hover {
    background: var(--blue);
    border-color: var(--blue);
    color: var(--white);
  }

  .footer-col h4 {
    font-size: 11px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: var(--blue-light);
    margin-bottom: 22px;
    font-weight: 600;
  }

  .footer-col ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .footer-col ul li a {
    font-size: 13px;
    color: rgba(255,255,255,0.5);
    text-decoration: none;
    transition: color 0.25s;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .footer-col ul li a:hover { color: var(--white); }

  .footer-contact-item {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin-bottom: 12px;
  }

  .fci-icon { color: var(--blue); font-size: 14px; margin-top: 1px; flex-shrink: 0; }
  .fci-text { font-size: 13px; color: rgba(255,255,255,0.5); line-height: 1.5; }

  .footer-bottom {
    max-width: 1200px;
    margin: 48px auto 0;
    padding: 22px 0;
    border-top: 1px solid rgba(255,255,255,0.06);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
  }

  .footer-bottom-left { font-size: 12px; color: rgba(255,255,255,0.35); }
  .footer-bottom-right { display: flex; gap: 24px; }
  .footer-bottom-right a { font-size: 12px; color: rgba(255,255,255,0.35); text-decoration: none; transition: color 0.2s; }
  .footer-bottom-right a:hover { color: var(--white); }

  @media (max-width: 900px) {
    .footer-inner { grid-template-columns: 1fr 1fr; gap: 40px; }
    .footer { padding: 50px 20px 0; }
    .footer-bottom { flex-direction: column; text-align: center; padding-bottom: 24px; }
  }

  @media (max-width: 500px) {
    .footer-inner { grid-template-columns: 1fr; }
  }
`;

export default function Footer() {
  return (
    <>
      <style>{styles}</style>
      <footer className="footer">
        <div className="footer-inner">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/logoKouceila.png" alt="KouClean" onError={e => { e.target.style.display = "none"; }} />
              <div>
                <div className="footer-logo-text-name">KOU<span>CLEAN</span></div>
                <div className="footer-logo-text-sub">Propreté &amp; Confort</div>
              </div>
            </Link>
            <p className="footer-desc">
              Votre partenaire propreté depuis plus de 10 ans. Interventions professionnelles pour entreprises et particuliers.
            </p>
            <div className="footer-socials">
              {["f","in","📷","🐦"].map((s, i) => (
                <a className="footer-social-btn" key={i} href="#" aria-label="Réseau social">{s}</a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h4>Navigation</h4>
            <ul>
              {[["Accueil","/"],["Services","/services"],["À propos","/about"],["Clients","/clients"],["Devis","/devis"]].map(([l,p]) => (
                <li key={p}><Link to={p}>→ {l}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Prestations</h4>
            <ul>
              {["Bureaux & Locaux","Sites industriels","Remise en état","Vitrerie","Résidentiel","Événementiel"].map(s => (
                <li key={s}><Link to="/services">→ {s}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <div className="footer-contact-item">
              <span className="fci-icon">📍</span>
              <span className="fci-text">Paris & Île-de-France</span>
            </div>
            <div className="footer-contact-item">
              <span className="fci-icon">📞</span>
              <span className="fci-text">01 23 45 67 89</span>
            </div>
            <div className="footer-contact-item">
              <span className="fci-icon">✉</span>
              <span className="fci-text">contact@kouclean.fr</span>
            </div>
            <div className="footer-contact-item">
              <span className="fci-icon">🕐</span>
              <span className="fci-text">Lun–Sam 8h–19h<br />Urgences 7j/7</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="footer-bottom-left">© 2024 KouClean — Propreté &amp; Confort. Tous droits réservés.</span>
          <div className="footer-bottom-right">
            <a href="#">Mentions légales</a>
            <a href="#">CGV</a>
            <a href="#">Confidentialité</a>
          </div>
        </div>
      </footer>
    </>
  );
}