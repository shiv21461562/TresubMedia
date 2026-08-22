import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import AboutPage from "./pages/About";
import ProductPage from "./pages/Product";

import ContactPage from "./pages/Contact";
import ScrollToTop from "./components/common/ScrollToTop";
import WhatsAppButton from "./components/common/WhatsAppButton";
import Events from "./pages/Events";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import BackToTop from "./components/common/BackToTop";

import MagazineCard from "./components/magazine/MagazineCard";



function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <BrowserRouter>


      <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/events" element={<Events />} />

        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

        <Route path="/monthly-magazine" element={<MagazineCard />} />
      </Routes>

      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </BrowserRouter>
  );
}

export default App;
