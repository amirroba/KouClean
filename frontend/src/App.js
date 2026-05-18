import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

import Home from "./pages/Home";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Devis from "./pages/Devis";
import About from "./pages/About";
import Login from "./pages/Login";

import AdminDashboard    from "./pages/AdminDashboard";
import AdminDevis        from "./pages/admin/devis";
import AdminClients      from "./pages/admin/clients";
import AdminAgents       from "./pages/admin/agents";
import AdminSites        from "./pages/admin/sites";
import AdminInterventions from "./pages/admin/interventions";
import AdminContrats     from "./pages/admin/contrats";
import AdminFactures     from "./pages/admin/factures";
import AdminProduits     from "./pages/admin/produits";
import AdminReporting    from "./pages/admin/reporting";

import "./App.css";

function AppLayout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdmin && <Navbar />}

      <Routes>
        {/* PUBLIC */}
        <Route path="/"        element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/clients"  element={<Clients />} />
        <Route path="/contact"  element={<Contact />} />
        <Route path="/devis"    element={<Devis />} />
        <Route path="/about"    element={<About />} />
        <Route path="/login"    element={<Login />} />

        {/* ADMIN */}
        <Route path="/admin"                element={<AdminDashboard />} />
        <Route path="/admin/devis"          element={<AdminDevis />} />
        <Route path="/admin/clients"        element={<AdminClients />} />
        <Route path="/admin/agents"         element={<AdminAgents />} />
        <Route path="/admin/sites"          element={<AdminSites />} />
        <Route path="/admin/interventions"  element={<AdminInterventions />} />
        <Route path="/admin/contrats"       element={<AdminContrats />} />
        <Route path="/admin/factures"       element={<AdminFactures />} />
        <Route path="/admin/produits"       element={<AdminProduits />} />
        <Route path="/admin/reporting"      element={<AdminReporting />} />
      </Routes>

      {!isAdmin && <Footer />}
      {!isAdmin && <Chatbot />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
