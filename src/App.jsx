import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import SiteEnhancements from "./components/SiteEnhancements";

const AboutPage = lazy(() => import("./pages/About"));
const ServicesPage = lazy(() => import("./pages/Services"));
const PortfolioPage = lazy(() => import("./pages/Portfolio"));
const IndustryPortfolioPage = lazy(() => import("./pages/IndustryPortfolio"));
const CaseStudiesPage = lazy(() => import("./pages/CaseStudies"));
const ContactPage = lazy(() => import("./pages/Contact"));

function RouteLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#090909] px-4 text-center text-sm font-semibold uppercase tracking-[0.3em] text-red-300">
      Pixel Prodigy
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteEnhancements />
      <ScrollToTop />
      <Navbar />

      <main className="site-shell text-white">
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/:industrySlug" element={<IndustryPortfolioPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </Suspense>

        <Footer />
      </main>
    </BrowserRouter>
  );
}
