import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/about";
import SolutionConsultancy from "./pages/SolnCunsult";
import ASD from "./pages/ASD";
import ProjectKnowledgehub from "./pages/projectKnowledgehub";
import Contact from "./pages/contact";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToHash from "./components/ScrollToHash";
import PrivacyPolicy from "./pages/privacy";
import AcademyDetail from "./pages/AcademyDetail";
import ArticleDetail from "./pages/ArticleDetail";
import { ConsultationProvider } from "./context/ConsultationContext";

function App() {
  return (
    <BrowserRouter>
      <ConsultationProvider>
      <ScrollToHash />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/solutions" element={<SolutionConsultancy />} />
        <Route path="/ASD" element={<ASD />} />
        <Route path="/academy/:type/:slug" element={<AcademyDetail />} />
        <Route path="/articles/:slug" element={<ArticleDetail />} />
        <Route path="/projectKnowledgehub" element={<ProjectKnowledgehub />} />
        <Route path="/contact" element={<Contact />} />
        <Route
  path="/privacy-policy"
  element={<PrivacyPolicy />}
/>
      </Routes>
      <WhatsAppFloat />
      <Footer />
          </ConsultationProvider>
    </BrowserRouter>
  );
}

export default App;
