import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import CaseStudies from "./components/CaseStudies";
import Process from "./components/Process";
import Clients from "./components/Clients";
import Platforms from "./components/Platforms";
import Testimonials from "./components/Testimonials";
import Results from "./components/Results";
import Founder from "./components/Founder";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />

      <main className="bg-[#080808] text-white">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <CaseStudies />
        <Process />
        <Clients />
        <Platforms />
        <Testimonials />
        <Results />
        <Founder />
        <FAQ />
        <Contact />
        <Footer />
      </main>
    </>
  );
}