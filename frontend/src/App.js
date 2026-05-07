import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Devis from "./pages/Devis";
import About from "./pages/About";
import Login from "./pages/Login";


import AdminDashboard from "./pages/AdminDashboard";
import AdminDevis from "./pages/admin/devis";
import AdminClients from "./pages/admin/clients";

import "./App.css";

function AppLayout() {
  const location = useLocation();

  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {/* ❌ cacher site public sur admin */}
      {!isAdmin && <Navbar />}

      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/devis" element={<Devis />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/devis" element={<AdminDevis />} />
        <Route path="/admin/clients" element={<AdminClients />} />
      </Routes>

      {/* ❌ cacher footer sur admin */}
      {!isAdmin && <Footer />}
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