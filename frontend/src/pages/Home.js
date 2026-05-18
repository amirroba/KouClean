import { Link } from "react-router-dom";

const styles = `
/* ════════════════════════════
   HOME PAGE — KouClean
════════════════════════════ */

/* ── HERO ── */
.hero {
  min-height: 100vh;
  background: linear-gradient(135deg, var(--marine-deep) 0%, var(--marine) 50%, #1e3a6e 100%);
  position: relative;
  display: flex;
  align-items: center;
  overflow: hidden;
  padding-top: 76px;
}

.hero-bg-shapes {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.hero-circle-1 {
  position: absolute;
  top: -120px; right: -120px;
  width: 600px; height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(33,150,243,0.18) 0%, transparent 65%);
}

.hero-circle-2 {
  position: absolute;
  bottom: -80px; left: -100px;
  width: 400px; height: 400px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(33,150,243,0.1) 0%, transparent 65%);
}

.hero-dots {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 36px 36px;
}

.hero-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
  position: relative;
  z-index: 2;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(33,150,243,0.15);
  border: 1px solid rgba(33,150,243,0.3);
  color: var(--blue-light);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 8px 18px;
  border-radius: 40px;
  margin-bottom: 28px;
  animation: fadeUp 0.7s ease 0.1s both;
}

.hero-badge-dot {
  width: 7px; height: 7px;
  background: var(--blue);
  border-radius: 50%;
  animation: pulse-ring 1.8s infinite;
  box-shadow: 0 0 0 0 rgba(33,150,243,0.4);
}

.hero h1 {
  font-family: var(--font-display);
  font-size: clamp(42px, 5vw, 68px);
  font-weight: 700;
  color: var(--white);
  line-height: 1.1;
  margin-bottom: 24px;
  animation: fadeUp 0.7s ease 0.25s both;
}

.hero h1 em {
  font-style: italic;
  color: var(--blue-light);
  display: block;
}

.hero-desc {
  font-size: 17px;
  color: rgba(255,255,255,0.65);
  line-height: 1.8;
  margin-bottom: 40px;
  max-width: 460px;
  animation: fadeUp 0.7s ease 0.4s both;
}

.hero-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  animation: fadeUp 0.7s ease 0.55s both;
}

.hero-trust {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid rgba(255,255,255,0.1);
  animation: fadeUp 0.7s ease 0.7s both;
}

.hero-trust-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: rgba(255,255,255,0.6);
}

.hero-trust-item span:first-child {
  color: var(--blue);
  font-size: 16px;
}

/* Hero right side visual */
.hero-visual {
  position: relative;
  animation: fadeIn 1s ease 0.3s both;
}

.hero-card-main {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: var(--radius-lg);
  padding: 40px;
  backdrop-filter: blur(12px);
  position: relative;
  overflow: hidden;
}

.hero-card-main::before {
  content: '';
  position: absolute;
  top: -50%; left: -50%;
  width: 200%; height: 200%;
  background: radial-gradient(circle, rgba(33,150,243,0.08) 0%, transparent 55%);
  pointer-events: none;
}

.hero-logo-big {
  width: 140px;
  height: 140px;
  object-fit: contain;
  display: block;
  margin: 0 auto 24px;
  
  animation: float 4s ease-in-out infinite;
}

.hero-card-title {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  color: var(--white);
  text-align: center;
  margin-bottom: 8px;
}

.hero-card-sub {
  font-size: 13px;
  color: rgba(255,255,255,0.5);
  text-align: center;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 32px;
}

.hero-stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.hero-stat-box {
  background: rgba(33,150,243,0.12);
  border: 1px solid rgba(33,150,243,0.2);
  border-radius: var(--radius);
  padding: 18px;
  text-align: center;
}

.hero-stat-num {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 700;
  color: var(--white);
  line-height: 1;
}

.hero-stat-label {
  font-size: 11px;
  color: rgba(255,255,255,0.5);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-top: 4px;
}

/* Floating badge */
.hero-float-badge {
  position: absolute;
  bottom: -20px; left: -20px;
  background: var(--blue);
  color: var(--white);
  border-radius: var(--radius);
  padding: 14px 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  box-shadow: var(--shadow-blue);
  animation: float 3.5s ease-in-out 1s infinite;
}

.float-badge-icon { font-size: 24px; }
.float-badge-text strong { display: block; font-size: 14px; font-weight: 700; }
.float-badge-text span { font-size: 11px; opacity: 0.75; }

/* ── TRUST BAR ── */
.trust-bar {
  background: var(--marine-deep);
  border-top: 1px solid rgba(33,150,243,0.15);
  border-bottom: 1px solid rgba(33,150,243,0.15);
  padding: 20px 40px;
}

.trust-bar-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 24px;
  flex-wrap: wrap;
}

.trust-item {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255,255,255,0.6);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
}

.trust-icon { color: var(--blue); font-size: 16px; }

/* ── SERVICES APERÇU ── */
.home-services {
  padding: 100px 0;
  background: var(--off-white);
}

.home-services-header {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 56px;
  gap: 32px;
  flex-wrap: wrap;
}

.services-preview-grid {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.service-prev-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  padding: 36px 32px;
  border: 1px solid rgba(26,39,68,0.07);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

.service-prev-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--blue), var(--blue-light));
  transform: scaleX(0);
  transition: transform 0.4s;
}

.service-prev-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
  border-color: rgba(33,150,243,0.2);
}

.service-prev-card:hover::before { transform: scaleX(1); }

.spc-icon {
  width: 56px; height: 56px;
  background: var(--blue-pale);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  margin-bottom: 22px;
  transition: var(--transition);
}

.service-prev-card:hover .spc-icon {
  background: var(--blue);
  transform: scale(1.05);
}

.spc-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--marine);
  margin-bottom: 12px;
  font-family: var(--font-display);
}

.spc-desc {
  font-size: 14px;
  color: var(--gray);
  line-height: 1.7;
  margin-bottom: 24px;
}

.spc-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--blue);
  display: flex;
  align-items: center;
  gap: 6px;
  transition: gap 0.3s;
  text-decoration: none;
}

.service-prev-card:hover .spc-link { gap: 12px; }

/* ── STATS SECTION ── */
.stats-section {
  background: linear-gradient(135deg, var(--marine) 0%, var(--marine-deep) 100%);
  padding: 80px 0;
  position: relative;
  overflow: hidden;
}

.stats-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(33,150,243,0.08) 1px, transparent 1px);
  background-size: 40px 40px;
}

.stats-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  position: relative;
  z-index: 2;
}

.stat-item {
  text-align: center;
  padding: 32px 20px;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(33,150,243,0.15);
  background: rgba(255,255,255,0.03);
  transition: var(--transition);
}

.stat-item:hover {
  background: rgba(33,150,243,0.08);
  border-color: rgba(33,150,243,0.35);
  transform: translateY(-4px);
}

.stat-num {
  font-family: var(--font-display);
  font-size: 52px;
  font-weight: 700;
  color: var(--white);
  line-height: 1;
  margin-bottom: 8px;
}

.stat-num span {
  color: var(--blue);
}

.stat-label {
  font-size: 13px;
  color: rgba(255,255,255,0.5);
  text-transform: uppercase;
  letter-spacing: 2px;
}

/* ── WHY US ── */
.why-section {
  padding: 100px 0;
  background: var(--white);
}

.why-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.why-visual {
  position: relative;
}

.why-card-bg {
  background: linear-gradient(135deg, var(--marine) 0%, #1e3a6e 100%);
  border-radius: var(--radius-lg);
  height: 460px;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.why-card-bg::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(33,150,243,0.12) 1px, transparent 1px);
  background-size: 28px 28px;
}

.why-center-logo {
  position: relative;
  z-index: 2;
  text-align: center;
}

.why-center-logo img {
  width: 120px;
 
  opacity: 0.9;
  animation: float 4s ease-in-out infinite;
}

.why-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(33,150,243,0.2);
}

.why-ring-1 { width: 200px; height: 200px; top: 50%; left: 50%; transform: translate(-50%,-50%); }
.why-ring-2 { width: 300px; height: 300px; top: 50%; left: 50%; transform: translate(-50%,-50%); }
.why-ring-3 { width: 400px; height: 400px; top: 50%; left: 50%; transform: translate(-50%,-50%); }

.why-float-item {
  position: absolute;
  background: var(--white);
  border-radius: var(--radius);
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: var(--shadow-md);
  font-size: 13px;
  font-weight: 600;
  color: var(--marine);
  z-index: 3;
}

.why-float-item .fi-icon { font-size: 18px; }
.wf1 { top: 40px; left: -10px; animation: float 3.5s ease-in-out infinite; }
.wf2 { top: 40px; right: -10px; animation: float 3.5s ease-in-out 1s infinite; }
.wf3 { bottom: 40px; left: -10px; animation: float 3.5s ease-in-out 0.5s infinite; }
.wf4 { bottom: 40px; right: -10px; animation: float 3.5s ease-in-out 1.5s infinite; }

.why-content .section-title { margin-bottom: 16px; }
.why-content .section-sub { margin-bottom: 40px; }

.why-features {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
}

.why-feature {
  display: flex;
  gap: 18px;
  align-items: flex-start;
}

.wf-icon {
  width: 44px; height: 44px;
  background: var(--blue-pale);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
  margin-top: 2px;
}

.wf-text strong {
  display: block;
  font-size: 15px;
  font-weight: 700;
  color: var(--marine);
  margin-bottom: 4px;
}

.wf-text span {
  font-size: 13px;
  color: var(--gray);
  line-height: 1.6;
}

/* ── CTA BAND ── */
.cta-band {
  background: linear-gradient(135deg, var(--blue) 0%, #1565c0 100%);
  padding: 80px 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.cta-band::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px);
  background-size: 32px 32px;
}

.cta-band-inner {
  position: relative;
  z-index: 2;
  max-width: 700px;
  margin: 0 auto;
}

.cta-band h2 {
  font-family: var(--font-display);
  font-size: clamp(32px, 4vw, 52px);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 16px;
  line-height: 1.15;
}

.cta-band p {
  font-size: 17px;
  color: rgba(255,255,255,0.75);
  margin-bottom: 40px;
}

.cta-band-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-white {
  background: var(--white);
  color: var(--blue);
  border: none;
  padding: 14px 32px;
  border-radius: 8px;
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.15);
}

.btn-white:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 36px rgba(0,0,0,0.2);
}

/* ── RESPONSIVE ── */
@media (max-width: 960px) {
  .hero-inner { grid-template-columns: 1fr; gap: 48px; padding: 60px 20px; }
  .hero-visual { max-width: 440px; margin: 0 auto; }
  .services-preview-grid { grid-template-columns: 1fr 1fr; }
  .stats-inner { grid-template-columns: 1fr 1fr; }
  .why-inner { grid-template-columns: 1fr; gap: 48px; }
  .why-card-bg { height: 300px; }
  .why-ring-3 { display: none; }
}

@media (max-width: 600px) {
  .services-preview-grid { grid-template-columns: 1fr; padding: 0 20px; }
  .stats-inner { grid-template-columns: 1fr 1fr; padding: 0 20px; }
  .trust-bar { padding: 16px 20px; }
  .hero-trust { flex-wrap: wrap; gap: 12px; }
  .home-services-header { padding: 0 20px; }
  .why-inner { padding: 0 20px; }
  .wf1, .wf2, .wf3, .wf4 { display: none; }
}
`;

const services = [
  { icon: "🏢", title: "Bureaux & Locaux",       desc: "Entretien régulier de vos espaces professionnels. Planning flexible, intervention matin ou soir." },
  { icon: "🏭", title: "Sites Industriels",       desc: "Nettoyage technique adapté aux contraintes industrielles avec équipements homologués." },
  { icon: "🧴", title: "Remise en État",           desc: "Nettoyage profond après travaux, sinistre ou déménagement. Résultat garanti." },
  { icon: "🌿", title: "Produits Éco-responsables", desc: "Gamme de produits certifiés écologiques pour votre santé et l'environnement." },
  { icon: "🪟", title: "Vitrerie & Façades",       desc: "Nettoyage de vitres, façades et surfaces extérieures, même en hauteur." },
  { icon: "🏠", title: "Résidentiel",              desc: "Ménage, repassage et services à domicile pour particuliers. Sur rendez-vous." },
];

const whyFeatures = [
  { icon: "⚡", title: "Réactivité 24h",         desc: "Devis envoyé sous 24h, intervention rapide selon vos urgences." },
  { icon: "✅", title: "Qualité certifiée",       desc: "Protocoles rigoureux, contrôles réguliers et responsable de secteur dédié." },
  { icon: "🔒", title: "Personnels formés",        desc: "Agents sélectionnés, formés aux techniques et aux règles d'hygiène." },
  { icon: "🌱", title: "Engagement écologique",   desc: "Produits biodégradables, dosages optimisés, démarche ISO 14001." },
];

export default function Home() {
  return (
    <>
      <style>{styles}</style>

      {/* ═══ HERO ═══ */}
      <section className="hero">
        <div className="hero-bg-shapes">
          <div className="hero-circle-1" />
          <div className="hero-circle-2" />
          <div className="hero-dots" />
        </div>

        <div className="hero-inner">
          {/* Left */}
          <div>
            <div className="hero-badge">
              <div className="hero-badge-dot" />
              Propreté & Confort depuis 2010
            </div>

            <h1>
              La propreté,<br />
              <em>notre passion.</em>
              Votre confort.
            </h1>

            <p className="hero-desc">
              KouClean accompagne les entreprises et particuliers avec des prestations de nettoyage professionnel sur mesure. Discrétion, fiabilité et excellence à chaque intervention.
            </p>

            <div className="hero-actions">
              <Link to="/devis" className="btn-blue">📋 Devis gratuit</Link>
              <Link to="/services" className="btn-outline-white">Nos services →</Link>
              
            </div>

            <div className="hero-trust">
              {["✓ Sans engagement","✓ Réponse sous 24h","✓ Équipe certifiée"].map(t => (
                <div className="hero-trust-item" key={t}>
                  <span>{t.split(" ")[0]}</span>
                  <span>{t.slice(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual card */}
          <div className="hero-visual">
            <div className="hero-card-main">
              <img
                src="/logoKouceila.png"
                alt="KouClean"
                className="hero-logo-big"
                onError={e => { e.target.style.display = "none"; }}
              />
              <div className="hero-card-title">KouClean</div>
              <div className="hero-card-sub">Propreté & Confort</div>
              <div className="hero-stat-grid">
                {[["500+","Clients"],["98%","Satisfaction"],["10+","Années"],["7j/7","Disponible"]].map(([n,l]) => (
                  <div className="hero-stat-box" key={l}>
                    <div className="hero-stat-num">{n}</div>
                    <div className="hero-stat-label">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-float-badge">
              <span className="float-badge-icon">⭐</span>
              <div className="float-badge-text">
                <strong>4.9/5 avis clients</strong>
                <span>+200 avis vérifiés</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ TRUST BAR ═══ */}
      <div className="trust-bar">
        <div className="trust-bar-inner">
          {[
            ["✓","Assurance RC Pro"],
            ["✓","Matériel professionnel"],
            ["✓","Produits éco-certifiés"],
            ["✓","Personnels formés"],
            ["✓","Intervention 7j/7"],
          ].map(([ico, txt]) => (
            <div className="trust-item" key={txt}>
              <span className="trust-icon">{ico}</span>
              <span>{txt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ SERVICES APERÇU ═══ */}
      <section className="home-services">
        <div className="home-services-header">
          <div>
            <div className="section-tag">Nos Prestations</div>
            <h2 className="section-title">Ce que nous faisons,<br />nous le faisons <em>bien</em></h2>
          </div>
          <Link to="/services" className="btn-outline">Voir tout →</Link>
        </div>

        <div className="services-preview-grid">
          {services.map((s, i) => (
            <div className="service-prev-card" key={i}>
              <div className="spc-icon">{s.icon}</div>
              <div className="spc-title">{s.title}</div>
              <p className="spc-desc">{s.desc}</p>
              <Link to="/services" className="spc-link">En savoir plus <span>→</span></Link>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className="stats-section">
        <div className="stats-inner">
          {[
            ["500", "+", "Clients satisfaits"],
            ["10",  "+", "Années d'expérience"],
            ["98",  "%", "Taux de satisfaction"],
            ["8",   "h", "Réponse garantie"],
          ].map(([n, s, l]) => (
            <div className="stat-item" key={l}>
              <div className="stat-num">{n}<span>{s}</span></div>
              <div className="stat-label">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ WHY US ═══ */}
      <section className="why-section">
        <div className="why-inner">
          <div className="why-visual">
            <div className="why-card-bg">
              <div className="why-ring why-ring-1" />
              <div className="why-ring why-ring-2" />
              <div className="why-ring why-ring-3" />
              <div className="why-center-logo">
                <img src="/logoKouceila.png" alt="KouClean" onError={e => { e.target.style.display = "none"; }} />
              </div>
            </div>
            <div className="why-float-item wf1"><span className="fi-icon">🏆</span> Certifié pro</div>
            <div className="why-float-item wf2"><span className="fi-icon">🌿</span> Éco-responsable</div>
            <div className="why-float-item wf3"><span className="fi-icon">⚡</span> Réactif</div>
            <div className="why-float-item wf4"><span className="fi-icon">🔒</span> Assuré</div>
          </div>

          <div className="why-content">
            <div className="section-tag">Pourquoi KouClean</div>
            <h2 className="section-title">Une entreprise de<br />confiance, <em>humaine</em><br />et professionnelle</h2>
            <p className="section-sub">
              Depuis notre création, nous mettons un point d'honneur à offrir un service irréprochable tout en restant à l'écoute de chaque client.
            </p>

            <div className="why-features">
              {whyFeatures.map((f, i) => (
                <div className="why-feature" key={i}>
                  <div className="wf-icon">{f.icon}</div>
                  <div className="wf-text">
                    <strong>{f.title}</strong>
                    <span>{f.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/about" className="btn-outline">En savoir plus sur nous →</Link>
          </div>
        </div>
      </section>

      {/* ═══ CTA BAND ═══ */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <h2>Prêt à confier votre propreté à des experts ?</h2>
          <p>Devis gratuit et sans engagement sous 24h. Nos équipes sont disponibles 7j/7.</p>
          <div className="cta-band-actions">
            <Link to="/devis" className="btn-white">📋 Demander un devis</Link>
            <Link to="/contact" className="btn-outline-white">📞 Nous contacter</Link>
          </div>
        </div>
      </section>
    </>
  );
}