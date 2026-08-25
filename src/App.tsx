import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { CustomCursor } from "./components/layout/CustomCursor";
import { Hero } from "./components/sections/Hero";
import { Credibility } from "./components/sections/Credibility";
import { About } from "./components/sections/About";
import { Services } from "./components/sections/Services";
import { Solutions } from "./components/sections/Solutions";
import { Process } from "./components/sections/Process";
import { Projects } from "./components/sections/Projects";
import { WhyAli } from "./components/sections/WhyAli";
import { FinalCTA } from "./components/sections/FinalCTA";
import { Contact } from "./components/sections/Contact";

function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Credibility />
        <About />
        <Services />
        <Solutions />
        <Process />
        <Projects />
        <WhyAli />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
