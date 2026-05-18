import { useState } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "👋 Bonjour ! Je suis l’assistant KOUCLEAN. Comment puis-je vous aider ?"
    }
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const msg = input.toLowerCase();

    let botReply =
      "Je ne suis pas sûr de comprendre 🤔 Pouvez-vous reformuler ?";

    /* =========================
        👋 SALUTATIONS
    ========================= */
    if (
      msg.includes("bonjour") ||
      msg.includes("salut") ||
      msg.includes("hello") ||
      msg.includes("bonsoir")
    ) {
      const replies = [
        "Bonjour 👋 comment puis-je vous aider ?",
        "Salut 😊 je suis là pour vous aider !",
        "Bonjour ! Posez-moi votre question 🙂"
      ];
      botReply = replies[Math.floor(Math.random() * replies.length)];
    }

    /* =========================
        💰 PRIX / TARIFS
    ========================= */
    else if (
      msg.includes("prix") ||
      msg.includes("tarif") ||
      msg.includes("combien") ||
      msg.includes("coût") ||
      msg.includes("payé")
    ) {
      const replies = [
        "Nos tarifs dépendent du service 📊 et de la surface.",
        "Le prix est personnalisé selon vos besoins 🧼.",
        "Vous pouvez demander un devis gratuit directement 🙂",
        "Chaque prestation est adaptée au client 👍"
      ];
      botReply = replies[Math.floor(Math.random() * replies.length)];
    }

    /* =========================
        📋 DEVIS
    ========================= */
    else if (
      msg.includes("devis") ||
      msg.includes("estimation") ||
      msg.includes("prix devis") ||
      msg.includes("demande devis")
    ) {
      botReply =
        "📋 Vous pouvez faire une demande de devis gratuit sur la page Devis. Réponse rapide ⏱️";
    }

    /* =========================
        🧼 SERVICES
    ========================= */
    else if (
      msg.includes("service") ||
      msg.includes("nettoyage") ||
      msg.includes("vous faites") ||
      msg.includes("activité")
    ) {
      botReply =
        "🧼 Nous proposons : bureaux, maisons, industries, Airbnb, fin de chantier et remise en état.";
    }

    /* =========================
        🚨 URGENCE
    ========================= */
    else if (
      msg.includes("urgence") ||
      msg.includes("urgent") ||
      msg.includes("rapide")
    ) {
      botReply =
        "🚨 Pour une urgence, contactez-nous directement via la page Contact ou téléphone 📞";
    }

    /* =========================
        📞 CONTACT
    ========================= */
    else if (
      msg.includes("contact") ||
      msg.includes("email") ||
      msg.includes("téléphone") ||
      msg.includes("appeler")
    ) {
      botReply =
        "📩 Vous pouvez nous contacter via la page Contact ou par téléphone 📞";
    }

    /* =========================
        📍 LOCALISATION
    ========================= */
    else if (
      msg.includes("où") ||
      msg.includes("ville") ||
      msg.includes("localisation") ||
      msg.includes("zone")
    ) {
      botReply =
        "📍 Nous intervenons principalement à Brest et alentours.";
    }

    /* =========================
        ⏱️ HORAIRES
    ========================= */
    else if (
      msg.includes("horaire") ||
      msg.includes("ouvert") ||
      msg.includes("disponible")
    ) {
      botReply =
        "⏱️ Nous sommes disponibles 7j/7 selon les demandes.";
    }

    /* =========================
        💼 PROFESSIONNALISME
    ========================= */
    else if (
      msg.includes("qualité") ||
      msg.includes("professionnel") ||
      msg.includes("pourquoi") ||
      msg.includes("choisir")
    ) {
      botReply =
        "⭐ KOUCLEAN garantit un service rapide, propre et professionnel avec satisfaction client.";
    }

    /* =========================
        ❤️ LOVE / JE T’AIME
    ========================= */
    else if (
      msg.includes("je t'aime") ||
      msg.includes("i love you") ||
      msg.includes("love you") ||
      msg.includes("amour") ||
      msg.includes("❤️")
    ) {
      const replies = [
        "❤️ KOUCLEAN vous aime aussi et vous souhaite une belle journée 🌟",
        "💙 Merci ! Nous vous souhaitons bonheur et succès ✨",
        "😊 KOUCLEAN est heureux de vous accompagner chaque jour 🌿",
        "💫 Merci pour votre message ❤️ Belle journée à vous 🌞"
      ];
      botReply = replies[Math.floor(Math.random() * replies.length)];
    }

    /* =========================
        😄 MERCI
    ========================= */
    else if (msg.includes("merci")) {
      const replies = [
        "Avec plaisir 😊 !",
        "Ravi de vous aider 👍",
        "Je suis là pour ça 🙂"
      ];
      botReply = replies[Math.floor(Math.random() * replies.length)];
    }

    /* =========================
        ❓ AIDE
    ========================= */
    else if (
      msg.includes("aide") ||
      msg.includes("help") ||
      msg.includes("quoi faire")
    ) {
      botReply =
        "Je peux vous aider sur : prix 💰, devis 📋, services 🧼, contact 📞, horaires ⏱️ et urgence 🚨";
    }

    /* =========================
        🤖 TYPING ANIMATION
    ========================= */
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { from: "bot", text: botReply }]);
    }, 900);

    setInput("");
  };

  return (
    <>
      <div style={styles.fab} onClick={() => setOpen(!open)}>
        💬
      </div>

      {open && (
        <div style={styles.box}>
          <div style={styles.header}>🤖 KOUCLEAN Assistant</div>

          <div style={styles.messages}>
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  ...styles.msg,
                  alignSelf:
                    m.from === "user" ? "flex-end" : "flex-start",
                  background:
                    m.from === "user" ? "#38bdf8" : "#1f2937"
                }}
              >
                {m.text}
              </div>
            ))}

            {typing && (
              <div style={{ ...styles.msg, background: "#1f2937" }}>
                🤖 KOUCLEAN écrit...
              </div>
            )}
          </div>

          <div style={styles.inputBox}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Écris ton message..."
              style={styles.input}
            />
            <button onClick={sendMessage} style={styles.btn}>
              Envoyer
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* 🎨 STYLE */
const styles = {
  fab: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    background: "linear-gradient(90deg,#38bdf8,#a855f7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontSize: "22px",
    cursor: "pointer",
    zIndex: 999
  },

  box: {
    position: "fixed",
    bottom: "90px",
    right: "20px",
    width: "320px",
    height: "420px",
    background: "#0b1220",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: 999
  },

  header: {
    padding: "12px",
    background: "#111827",
    color: "white",
    fontWeight: "bold",
    fontSize: "14px"
  },

  messages: {
    flex: 1,
    padding: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    overflowY: "auto"
  },

  msg: {
    padding: "10px",
    borderRadius: "10px",
    color: "white",
    maxWidth: "80%",
    fontSize: "13px"
  },

  inputBox: {
    display: "flex",
    padding: "10px",
    gap: "8px"
  },

  input: {
    flex: 1,
    padding: "8px",
    borderRadius: "8px",
    border: "none",
    outline: "none"
  },

  btn: {
    background: "#38bdf8",
    border: "none",
    borderRadius: "8px",
    padding: "8px 12px",
    color: "white",
    cursor: "pointer"
  }
};