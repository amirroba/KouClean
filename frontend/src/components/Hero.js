import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <div className="h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1581578731548-c64695cc6952')] bg-cover bg-center">
      
      <div className="bg-black/60 p-10 rounded-2xl text-center text-white max-w-2xl">
        <h1 className="text-4xl font-bold mb-4 animate-pulse">
          Service de Nettoyage Professionnel
        </h1>

        <p className="text-lg mb-6">
          Entreprise fiable pour bureaux, maisons et locaux professionnels
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
  
  <Link
    to="/devis"
    className="bg-blue-500 px-6 py-3 rounded-lg hover:scale-105 transition"
  >
    📋 Demander un devis
  </Link>

  <Link
    to="/services"
    className="bg-white/20 px-6 py-3 rounded-lg hover:scale-105 transition"
  >
    Nos services →
  </Link>

  <Link
    to="/admin"
    className="bg-white/10 px-6 py-3 rounded-lg hover:scale-105 transition border border-white/20"
  >
    ⚙️ Admin
  </Link>

</div>

      </div>
    </div>
  );
}