import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import BenefitsSection from "./components/BenefitsSection";
import Experience from "./components/Experience";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import backgroundImg from "./assets/background.jpg";

function App() {
  return (
    <div
      className="relative"
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: "cover",
        backgroundAttachment: "fixed",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay to dim the background and keep content readable */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Main content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <ProductsSection />
        <BenefitsSection />
        <Experience />
        <ContactUs />
        <Footer />
      </div>
    </div>
  );
}

export default App;
