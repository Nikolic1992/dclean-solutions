import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import AboutUs from "./components/AboutUs";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollSection from "./components/ScrollSection";

const App = () => {
  return (
    <div>
      <NavBar />

      <Hero />

      <ScrollSection>
        <Services />
      </ScrollSection>

      <ScrollSection>
        <AboutUs />
      </ScrollSection>

      <ScrollSection>
        <Gallery />
      </ScrollSection>

      <ScrollSection>
        <Contact />
      </ScrollSection>

      <ScrollSection>
        <Footer />
      </ScrollSection>
    </div>
  );
};

export default App;
