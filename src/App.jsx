import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import AboutPage from "./pages/About";
import ProductPage from "./pages/Product";

import ContactPage from "./pages/Contact";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/common/WhatsAppButton";
import Events from "./pages/Events";

function App() {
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
      </Routes>

      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
