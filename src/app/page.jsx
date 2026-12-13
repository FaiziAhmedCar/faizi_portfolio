import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
// import Clients from "../sections/Clients";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import Experience from "../sections/Experience";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      {/* <Clients /> */}
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
