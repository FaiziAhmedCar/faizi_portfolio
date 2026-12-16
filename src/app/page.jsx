import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Projects from "../sections/Projects";
// import Clients from "../sections/Clients";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import Experience from "../sections/Experience";
import { getPortfolioData } from "../lib/portfolioData";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { projects, experiences } = await getPortfolioData();

  return (
    <div className="max-w-7xl mx-auto">
      <Navbar />
      <Hero />
      <About />
      <Projects projects={projects} />
      {/* <Clients /> */}
      <Experience experiences={experiences} />
      <Contact />
      <Footer />
    </div>
  );
}
