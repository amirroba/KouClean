import { useState } from "react";
import axios from "axios";

const styles = `
.devis-page {
  min-height: 100vh;
  background: linear-gradient(135deg, var(--marine-deep), var(--marine));
  padding: 120px 20px 60px;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.devis-card {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 600px;
  color: white;
}

.devis-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 10px;
}

.devis-sub {
  opacity: 0.7;
  margin-bottom: 30px;
}

.devis-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.devis-form input,
.devis-form textarea,
.devis-form select {
  padding: 12px;
  border-radius: 8px;
  border: none;
  outline: none;
  font-size: 14px;
}

.devis-form textarea {
  min-height: 100px;
}

.devis-btn {
  background: var(--blue);
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s;
}

.devis-btn:hover {
  transform: translateY(-2px);
}
`;

export default function Devis() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    service: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  // ✅ SAFE UPDATE (corrige 100% le bug service vide)
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    try {
      const payload = {
        nom: form.nom.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.message.trim()
      };

      await axios.post("http://localhost:8080/devis", payload);

      setSuccess("✅ Demande envoyée avec succès !");

      setForm({
        nom: "",
        email: "",
        service: "",
        message: ""
      });

    } catch (err) {
      console.error(err);
      setSuccess("❌ Erreur lors de l'envoi");
    }

    setLoading(false);
  };

  return (
    <>
      <style>{styles}</style>

      <div className="devis-page">
        <div className="devis-card">
          <div className="devis-title">Demande de devis</div>
          <div className="devis-sub">
            Remplissez ce formulaire, réponse sous 24h.
          </div>

          <form className="devis-form" onSubmit={handleSubmit}>

            <input
              type="text"
              name="nom"
              placeholder="Votre nom"
              value={form.nom}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Votre email"
              value={form.email}
              onChange={handleChange}
              required
            />

            {/* ✅ FIX IMPORTANT ICI */}
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              required
            >
              <option value="">Choisir un service</option>
              <option value="Bureaux">Bureaux</option>
              <option value="Industrie">Industrie</option>
              <option value="Remise en état">Remise en état</option>
              <option value="Résidentiel">Résidentiel</option>
            </select>

            <textarea
              name="message"
              placeholder="Décrivez votre besoin..."
              value={form.message}
              onChange={handleChange}
            />

            <button className="devis-btn" disabled={loading}>
              {loading ? "Envoi..." : "Envoyer la demande"}
            </button>

            {success && <p>{success}</p>}
          </form>
        </div>
      </div>
    </>
  );
}