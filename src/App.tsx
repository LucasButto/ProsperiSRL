import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import ProjectsSection from "./components/ProjectsSection/ProjectsSection";
import PhilosophySection from "./components/PhilosophySection/PhilosophySection";
import ContactSection from "./components/ContactSection/ContactSection";
import Footer from "./components/Footer/Footer";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton";
import "./App.scss";

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <ProjectsSection />
      <PhilosophySection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
