import { Link } from "react-router-dom";

const styles = `
/* ══════════════════════════════════════
   SERVICES PAGE — KouClean
   Inspiré de Veralis Propreté
══════════════════════════════════════ */

/* ── PAGE HERO BANNER ── */
.srv-hero {
  background: linear-gradient(135deg, var(--marine-deep) 0%, var(--marine) 60%, #1e3a6e 100%);
  padding: 140px 40px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.srv-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(33,150,243,0.07) 1px, transparent 1px);
  background-size: 34px 34px;
}

.srv-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 700px;
  margin: 0 auto;
}

.srv-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(33,150,243,0.15);
  border: 1px solid rgba(33,150,243,0.3);
  color: var(--blue-light);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  padding: 7px 18px;
  border-radius: 40px;
  margin-bottom: 24px;
  animation: fadeUp 0.6s ease both;
}

.srv-hero h1 {
  font-family: var(--font-display);
  font-size: clamp(40px, 5vw, 64px);
  font-weight: 700;
  color: var(--white);
  line-height: 1.1;
  margin-bottom: 20px;
  animation: fadeUp 0.6s ease 0.15s both;
}

.srv-hero p {
  font-size: 17px;
  color: rgba(255,255,255,0.6);
  line-height: 1.8;
  margin-bottom: 36px;
  animation: fadeUp 0.6s ease 0.3s both;
}

.srv-hero-cta {
  animation: fadeUp 0.6s ease 0.45s both;
}

/* ── NAV TABS (Professionnels / Particuliers) ── */
.srv-tabs {
  background: var(--white);
  border-bottom: 2px solid var(--off-white);
  position: sticky;
  top: 76px;
  z-index: 50;
  box-shadow: 0 2px 16px rgba(26,39,68,0.06);
}

.srv-tabs-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  gap: 0;
}

.srv-tab {
  padding: 20px 36px;
  font-size: 15px;
  font-weight: 600;
  color: var(--gray);
  cursor: pointer;
  border: none;
  background: transparent;
  font-family: var(--font-body);
  border-bottom: 3px solid transparent;
  margin-bottom: -2px;
  transition: all 0.25s;
  display: flex;
  align-items: center;
  gap: 10px;
}

.srv-tab:hover { color: var(--marine); }

.srv-tab.active {
  color: var(--blue);
  border-bottom-color: var(--blue);
}

.srv-tab-icon { font-size: 18px; }

/* ── INTRO SECTION ── */
.srv-intro {
  background: var(--off-white);
  padding: 64px 40px;
  text-align: center;
}

.srv-intro-inner {
  max-width: 680px;
  margin: 0 auto;
}

.srv-intro h2 {
  font-family: var(--font-display);
  font-size: clamp(26px, 3vw, 38px);
  font-weight: 700;
  color: var(--marine);
  margin-bottom: 16px;
  line-height: 1.2;
}

.srv-intro h2 em { font-style: italic; color: var(--blue); }

.srv-intro p {
  font-size: 16px;
  color: var(--gray);
  line-height: 1.8;
  margin-bottom: 32px;
}

/* ── SECTION LABEL ── */
.srv-section-label {
  max-width: 1200px;
  margin: 0 auto;
  padding: 64px 40px 40px;
}

.srv-section-label h2 {
  font-family: var(--font-display);
  font-size: clamp(24px, 2.5vw, 34px);
  font-weight: 700;
  color: var(--marine);
  margin-bottom: 8px;
}

.srv-section-label p {
  font-size: 15px;
  color: var(--gray);
}

.srv-section-divider {
  width: 48px; height: 4px;
  background: var(--blue);
  border-radius: 2px;
  margin-bottom: 16px;
}

/* ── CARDS GRID ── */
.srv-cards {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px 80px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

/* ── CARD ── */
.srv-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(26,39,68,0.07);
  transition: var(--transition);
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
}

.srv-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-md);
  border-color: rgba(33,150,243,0.2);
}

/* Photo area */
.srv-card-photo {
  position: relative;
  height: 220px;
  background: linear-gradient(135deg, var(--marine) 0%, #1e3a6e 100%);
  overflow: hidden;
  flex-shrink: 0;
}

.srv-card-photo-bg {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a2f5e 0%, #0d1f3c 100%);
}

.srv-card-photo-icon {
  font-size: 72px;
  opacity: 0.35;
  transition: all 0.4s;
}

.srv-card:hover .srv-card-photo-icon {
  opacity: 0.55;
  transform: scale(1.08);
}

.srv-card-photo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 40%, rgba(10,18,40,0.6) 100%);
}

.srv-card-photo-tag {
  position: absolute;
  bottom: 16px; left: 16px;
  background: var(--blue);
  color: var(--white);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 4px;
}

/* Card body */
.srv-card-body {
  padding: 28px 28px 24px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.srv-card-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 700;
  color: var(--marine);
  margin-bottom: 12px;
  line-height: 1.2;
}

.srv-card-desc {
  font-size: 14px;
  color: var(--gray);
  line-height: 1.75;
  flex: 1;
  margin-bottom: 24px;
}

.srv-card-desc strong {
  color: var(--marine);
  font-weight: 600;
}

.srv-card-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--blue);
  text-decoration: none;
  transition: gap 0.3s;
  padding: 10px 0;
  border-top: 1px solid var(--off-white);
}

.srv-card:hover .srv-card-link { gap: 14px; }

/* ── PARTICULIERS SECTION ── */
.srv-particuliers-bg {
  background: var(--off-white);
  padding-bottom: 80px;
}

/* ── WIDE CARD (pleine largeur pour particuliers) ── */
.srv-cards-wide {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}

.srv-card-wide {
  background: var(--white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(26,39,68,0.07);
  transition: var(--transition);
  display: grid;
  grid-template-columns: 280px 1fr;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
}

.srv-card-wide:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: rgba(33,150,243,0.2);
}

.srv-card-wide .srv-card-photo {
  height: auto;
  min-height: 220px;
}

.srv-card-wide .srv-card-body { padding: 32px; }

/* ── CTA BAND ── */
.srv-cta-band {
  background: linear-gradient(135deg, var(--marine) 0%, #1e3a6e 100%);
  padding: 80px 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.srv-cta-band::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(33,150,243,0.1) 1px, transparent 1px);
  background-size: 30px 30px;
}

.srv-cta-inner {
  position: relative;
  z-index: 2;
  max-width: 620px;
  margin: 0 auto;
}

.srv-cta-inner h2 {
  font-family: var(--font-display);
  font-size: clamp(28px, 3.5vw, 44px);
  font-weight: 700;
  color: var(--white);
  margin-bottom: 14px;
  line-height: 1.2;
}

.srv-cta-inner p {
  font-size: 16px;
  color: rgba(255,255,255,0.6);
  margin-bottom: 36px;
  line-height: 1.7;
}

/* ── RESPONSIVE ── */
@media (max-width: 960px) {
  .srv-cards { grid-template-columns: 1fr 1fr; padding: 0 20px 60px; }
  .srv-cards-wide { grid-template-columns: 1fr; padding: 0 20px; }
  .srv-card-wide { grid-template-columns: 1fr; }
  .srv-card-wide .srv-card-photo { height: 200px; }
  .srv-tabs-inner { padding: 0 20px; overflow-x: auto; }
  .srv-tab { padding: 16px 24px; white-space: nowrap; }
  .srv-section-label { padding: 48px 20px 32px; }
}

@media (max-width: 640px) {
  .srv-hero { padding: 120px 20px 60px; }
  .srv-cards { grid-template-columns: 1fr; }
  .srv-intro { padding: 48px 20px; }
  .srv-cta-band { padding: 60px 20px; }
}
`;

const proServices = [
  {
    icon: "🏢",
    tag: "Professionnels",
    title: "Bureaux",
    desc: "Parce qu'un environnement de travail propre est essentiel au <strong>bien-être</strong> et à la <strong>performance</strong> de vos équipes, KouClean vous garantit un entretien <strong>complet</strong> et <strong>discret</strong> de vos bureaux, en s'adaptant à vos horaires pour assurer la continuité de vos activités.",
  },
  {
    icon: "🛒",
    tag: "Professionnels",
    title: "Commerces",
    desc: "Que vous soyez restaurateur, buraliste ou commerçant, KouClean vous accompagne dans la gestion quotidienne ou hebdomadaire de vos locaux pour soutenir l'<strong>attractivité</strong> de votre enseigne et réduire la charge de vos équipes.",
  },
  {
    icon: "🏘️",
    tag: "Professionnels",
    title: "Copropriétés",
    desc: "L'entretien des parties communes reflète l'image et la qualité de vie de votre immeuble. KouClean assure un nettoyage <strong>rigoureux</strong> et régulier des halls, escaliers, ascenseurs et espaces collectifs.",
  },
  {
    icon: "🏥",
    tag: "Professionnels",
    title: "Structures médicales",
    desc: "Parce que l'hygiène de vos locaux ne tolère aucun compromis, KouClean intervient avec <strong>rigueur</strong>, méthode et <strong>discrétion</strong> pour vous garantir un environnement sain, <strong>sécurisé</strong> et conforme aux exigences sanitaires.",
  },
  {
    icon: "🏠",
    tag: "Professionnels",
    title: "Locations courtes durées",
    desc: "Vous recherchez un partenaire <strong>fiable</strong> pour la gestion de vos locations saisonnières ? KouClean vous propose une <strong>solution clé en main</strong> incluant entretien, blanchisserie, fournitures et état des lieux.",
  },
  {
    icon: "🏭",
    tag: "Professionnels",
    title: "Locaux industriels",
    desc: "La propreté des ateliers contribue à la <strong>sécurité</strong>, à l'<strong>efficacité</strong> et à l'<strong>image</strong> de votre activité. KouClean vous propose des prestations adaptées pour maintenir vos espaces conformes à vos exigences.",
  },
];

const partServices = [
  {
    icon: "🛋️",
    tag: "Particuliers",
    title: "Nettoyage de canapés & tapis",
    desc: "Vos canapés, tapis et matelas méritent un traitement spécialisé. Grâce à des <strong>techniques adaptées</strong> et un matériel professionnel, KouClean redonne propreté, fraîcheur et <strong>hygiène</strong> à vos textiles d'intérieur.",
  },
  {
    icon: "🚗",
    tag: "Particuliers",
    title: "Intérieurs de voitures",
    desc: "Un habitacle propre, c'est un trajet plus agréable. KouClean intervient pour un nettoyage <strong>complet</strong> de l'intérieur de votre véhicule : sièges, moquettes, tableau de bord et vitres, avec un résultat <strong>impeccable</strong>.",
  },
  {
    icon: "🪟",
    tag: "Particuliers",
    title: "Nettoyage de vitres",
    desc: "Des vitres propres apportent luminosité et propreté à votre espace. KouClean intervient pour le nettoyage de vos fenêtres et surfaces vitrées, intérieur comme extérieur, pour un résultat <strong>sans traces</strong>.",
  },
  {
    icon: "🏡",
    tag: "Particuliers",
    title: "Nettoyage de terrasses",
    desc: "Débarrassez vos terrasses et espaces extérieurs des mousses, salissures et dépôts. KouClean utilise des équipements <strong>haute pression</strong> pour redonner à vos extérieurs un aspect <strong>neuf</strong> et soigné.",
  },
];

export default function Services() {
  return (
    <>
      <style>{styles}</style>

      {/* ═══ HERO ═══ */}
      <section className="srv-hero">
        <div className="srv-hero-inner">
          <div className="srv-hero-tag">✦ KouClean</div>
          <h1>Nos prestations</h1>
          <p>
            Que vous soyez une entreprise ou un particulier, nous avons une solution adaptée à vos besoins et vos contraintes.
          </p>
          <div className="srv-hero-cta">
            <Link to="/contact" className="btn-blue">Nous contacter →</Link>
          </div>
        </div>
      </section>

      {/* ═══ TABS ═══ */}
      <div className="srv-tabs">
        <div className="srv-tabs-inner">
          <a href="#professionnels" className="srv-tab active">
            <span className="srv-tab-icon">🏢</span> Professionnels
          </a>
          <a href="#particuliers" className="srv-tab">
            <span className="srv-tab-icon">🏠</span> Particuliers
          </a>
        </div>
      </div>

      {/* ═══ INTRO ═══ */}
      <section className="srv-intro">
        <div className="srv-intro-inner">
          <h2>Choisissez votre <em>solution</em></h2>
          <p>
            Que vous soyez une entreprise ou un particulier, nous aurons une solution adaptée à vos besoins et vos contraintes. Devis gratuit et sans engagement sous 48h.
          </p>
          <Link to="/contact" className="btn-blue">Contactez-nous</Link>
        </div>
      </section>

      {/* ═══ PROFESSIONNELS ═══ */}
      <div id="professionnels">
        <div className="srv-section-label">
          <div className="srv-section-divider" />
          <h2>Nos solutions pour professionnels</h2>
          <p>Entreprises, commerces, copropriétés, structures de santé…</p>
        </div>

        <div className="srv-cards">
          {proServices.map((s, i) => (
            <div className="srv-card" key={i}>
              <div className="srv-card-photo">
                <div className="srv-card-photo-bg">
                  <span className="srv-card-photo-icon">{s.icon}</span>
                </div>
                <div className="srv-card-photo-overlay" />
                <div className="srv-card-photo-tag">{s.tag}</div>
              </div>
              <div className="srv-card-body">
                <div className="srv-card-title">{s.title}</div>
                <p
                  className="srv-card-desc"
                  dangerouslySetInnerHTML={{ __html: s.desc }}
                />
                <Link to="/contact" className="srv-card-link">
                  Demander un devis <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px 80px", display: "flex", justifyContent: "center" }}>
          <Link to="/contact" className="btn-blue" style={{ fontSize: 15, padding: "14px 40px" }}>
            Voir toutes nos interventions pro →
          </Link>
        </div>
      </div>

      {/* ═══ PARTICULIERS ═══ */}
      <div id="particuliers" className="srv-particuliers-bg">
        <div className="srv-section-label">
          <div className="srv-section-divider" />
          <h2>Nos solutions pour particuliers</h2>
          <p>Nettoyage ciblé à domicile pour vos textiles, vitrages et extérieurs.</p>
        </div>

        <div className="srv-cards-wide">
          {partServices.map((s, i) => (
            <div className="srv-card-wide" key={i}>
              <div className="srv-card-photo">
                <div className="srv-card-photo-bg">
                  <span className="srv-card-photo-icon">{s.icon}</span>
                </div>
                <div className="srv-card-photo-overlay" />
                <div className="srv-card-photo-tag">{s.tag}</div>
              </div>
              <div className="srv-card-body">
                <div className="srv-card-title">{s.title}</div>
                <p
                  className="srv-card-desc"
                  dangerouslySetInnerHTML={{ __html: s.desc }}
                />
                <Link to="/contact" className="srv-card-link">
                  En savoir plus <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 40px 0", display: "flex", justifyContent: "center" }}>
          <Link to="/contact" className="btn-outline">
            Voir toutes nos interventions particuliers →
          </Link>
        </div>
      </div>

      {/* ═══ CTA FINAL ═══ */}
      <section className="srv-cta-band">
        <div className="srv-cta-inner">
          <h2>Faites le choix de la qualité dès aujourd'hui</h2>
          <p>Contactez-nous et obtenez votre devis gratuit et sans engagement sous 48h.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/devis" className="btn-blue">📋 Devis gratuit</Link>
            <Link to="/contact" className="btn-outline-white">📞 Nous contacter</Link>
          </div>
        </div>
      </section>
    </>
  );
}